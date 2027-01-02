import React, { useEffect, useRef, useCallback } from 'react';
import * as d3 from 'd3';
import { getOwnerMeta, FACTION_COLORS, formatHierarchyBadge } from '../data/owners';
import {
  HISTORICAL_FORTIFICATION_LINES,
  HISTORICAL_NAVAL_BASES,
  getDynamicNavalBaseStatus,
  type FortificationLine,
} from '../data/historicalFortifications';
import { HISTORICAL_BATTLES, type HistoricalBattle } from '../data/historicalBattles';
import { HISTORICAL_SEA_LANES, getDynamicSeaLaneStatus } from '../data/historicalSeaLanes';
import { LayerVisibilityState } from './MapLayerControls';
import { tacticalAudio } from '../data/audioSynthesizer';
import { getCountryFlagSvg, getSecondaryCoFlag } from '../data/historicalFlags';
import { formatHistoricalHtml, stripHistoricalMarkdown } from '../utils/formatHistoricalText';
import { fetchGeoDataAsset } from '../data/unifiedGeoDatabase';
import {
  GZW_QING_LEASE_STEPS,
  GZW_BEIYANG_LEASE_STEPS,
  GZW_THIRD_REP_CHI_LEASE_STEPS,
  GZW_VICHY_FREE_PORT_STEPS,
  GZW_JAP_OCC_VICHY_ADMIN_STEPS,
  GZW_ROC_RESTORED_STEPS,
  extractSharedBorderArcs,
} from '../data/guangzhouwanTimeline';

declare const __APP_BUILD_ID__: string | undefined;

interface TacticalMapProps {
  provFeatures: any[];
  hbFeatures: any[];
  cntrFeatures: any[];
  hbMode: boolean;
  currentStep: number;
  selectedFeature: any;
  selectedFortification?: FortificationLine | null;
  layers?: LayerVisibilityState;
  focusCoords?: { coords: [number, number]; zoom: number; key: number } | null;
  onSelectFeature: (feature: any) => void;
  onClearSelection: () => void;
  onSelectBattle?: (battle: HistoricalBattle) => void;
  onSelectFortification?: (fort: FortificationLine) => void;
}

// Major strategic oceanic islands and overseas naval stations
export const STRATEGIC_ISLAND_LABELS: Record<string, string> = {
  MV_MALDIVE: 'Maldive (UK)',
  PF_POLYNESIA: 'Polinesia Francese (FRA)',
  US_HAWAII: 'Hawaii (USA)',
  MU_MAURITIUS: 'Mauritius (UK)',
  SC_SEYCHELLES: 'Seychelles (UK)',
  RE_REUNION: 'La Réunion (FRA)',
  KM_COMOROS: 'Comore (FRA)',
  BM_BERMUDA: 'Bermuda (UK)',
  FK_FALKLAND: 'Falkland (UK)',
  SH_HELENA: "Sant'Elena (UK)",
  CV_CAPEVERDE: 'Capo Verde (POR)',
  ST_SAOTOME: 'São Tomé (POR)',
  GL_GREENLAND: 'Groenlandia (DEN)',
  CK_COOK: 'Cook (NZL)',
  NR_NAURU: 'Nauru (AUS)',
  TV_ELLICE: 'Tuvalu / Ellice (UK)',
  KI_GILBERT: 'Gilbert (UK)',
  GU_GUAM: 'Guam (USA)',
  WK_WAKE: 'Wake (USA)',
  NC_NEWCALEDONIA: 'Nuova Caledonia (FRA)',
  US_AK_ALEUTIANS_WEST: 'Attu & Kiska (USA)',
};

export function getStrategicIslandLabel(id: string, step: number): string {
  if (id === 'GU_GUAM') {
    return (step >= 9 && step < 15) ? 'Guam / Omiya Jima (JAP)' : 'Guam (USA)';
  }
  if (id === 'WK_WAKE') {
    return (step >= 9 && step < 18) ? 'Wake / Otori Jima (JAP)' : 'Wake (USA)';
  }
  if (id === 'KI_GILBERT') {
    if (step === 13) return 'Gilbert / Tarawa (USA)';
    return (step >= 9 && step < 13) ? 'Gilbert / Tarawa (JAP)' : 'Gilbert (UK)';
  }
  if (id === 'NR_NAURU') {
    return (step >= 10 && step < 18) ? 'Nauru (JAP)' : 'Nauru (AUS)';
  }
  if (id === 'US_AK_ALEUTIANS_WEST') {
    return (step >= 10 && step < 12) ? 'Attu & Kiska (JAP)' : 'Attu & Kiska (USA)';
  }
  if (id === 'RE_REUNION') {
    return step >= 6 && step <= 10 ? 'La Réunion (VIC)' : 'La Réunion (FRA)';
  }
  if (id === 'KM_COMOROS') {
    if (step >= 52) return 'Comore (COM)';
    if (step >= 6 && step <= 10) return 'Comore (VIC)';
    return step === 11 ? 'Comore (Alleati / FRA)' : 'Comore (FRA)';
  }
  if (id === 'CV_CAPEVERDE') {
    return step >= 52 ? 'Capo Verde (CPV)' : 'Capo Verde (POR)';
  }
  if (id === 'SC_SEYCHELLES') {
    return step >= 53 ? 'Seychelles (SYC · +Aldabra/Farquhar/Desroches)' : 'Seychelles (UK)';
  }
  if (id === 'ST_SAOTOME') {
    return step >= 52 ? 'São Tomé e Príncipe (STP)' : 'São Tomé e Príncipe (POR)';
  }
  if (id === 'TV_ELLICE') {
    return step >= 55 ? 'Tuvalu (TVL)' : 'Isole Ellice (UK)';
  }
  if (id === 'PF_POLYNESIA') {
    return step >= 7 && step < 14 ? 'Polinesia Francese (Francia Libera)' : 'Polinesia Francese (FRA)';
  }
  if (id === 'NC_NEWCALEDONIA' || id === 'NC_CALEDONIA') {
    return step >= 7 && step < 14 ? 'Nuova Caledonia (Francia Libera)' : 'Nuova Caledonia (FRA)';
  }
  return STRATEGIC_ISLAND_LABELS[id] || '';
}

function isSameFeature(d: any, target: any): boolean {
  if (!d || !target) return false;
  if (d === target) return true;
  const dId = d.id || d.properties?.id;
  const targetId = target.id || target.properties?.id;
  if (dId && targetId) {
    return dId === targetId;
  }
  if (!dId && !targetId) {
    const dName = d.properties?.NAME || d.properties?.name;
    const targetName = target.properties?.NAME || target.properties?.name;
    const dLayer = d.__layer || d.properties?.__layer;
    const targetLayer = target.__layer || target.properties?.__layer;
    return Boolean(dName && targetName && dName === targetName && (!dLayer || !targetLayer || dLayer === targetLayer));
  }
  return false;
}

// Helper to clean city map labels for refined, uncluttered UI/UX
function getCleanCityLabel(rawHistoricalName: string, fallbackName: string): { primary: string; subtitle: string; fullName: string } {
  const fullName = rawHistoricalName || fallbackName || '';
  if (!fullName) {
    return { primary: fallbackName || '', subtitle: '', fullName: fallbackName || '' };
  }

  let subtitle = '';
  let primary = fullName;

  const parenMatch = fullName.match(/\(([^)]+)\)/);
  if (parenMatch && parenMatch.index !== undefined) {
    subtitle = parenMatch[1].trim();
    primary = fullName.substring(0, parenMatch.index).trim();
  }

  // Refine known composite / historical prefixes on map faces
  if (primary.startsWith('Freie Stadt ')) {
    primary = primary.replace('Freie Stadt ', '').trim();
  } else if (primary.startsWith('Città di ')) {
    primary = primary.replace('Città di ', '').trim();
  } else if (primary.startsWith('Città del ')) {
    primary = primary.replace('Città del ', '').trim();
  } else if (primary.endsWith(' in Preußen')) {
    primary = primary.replace(' in Preußen', '').trim();
  }

  // Handle slashes like "Nice / Nizza" or "Shōnan-tō / Singapore" -> prefer concise localized / era name
  if (primary.includes(' / ')) {
    const parts = primary.split(' / ');
    primary = parts[0].trim();
  } else if (primary.includes(' & ')) {
    const parts = primary.split(' & ');
    primary = parts[0].trim();
  }

  return {
    primary: primary || fallbackName,
    subtitle,
    fullName,
  };
}

export interface HistoricalCity {
  id: string;
  name: string;
  coords: [number, number];
  isCapital: boolean | ((s: number) => boolean);
  ownerKey: string;
  owners?: Record<string, string>;
  historicalNames: Record<string, string>;
}

export function getCityIsCapital(city: HistoricalCity, step: number): boolean {
  if (step === 122) {
    if (city.id === 'abeche' || city.id === 'leopoldville') return true;
    return getCityIsCapital(city, 121);
  }
  if (step === 121) {
    if (city.id === 'abeche' || city.id === 'leopoldville') return true;
    return getCityIsCapital(city, 120);
  }
  if (step === 120) {
    if (city.id === 'abeche') return true;
    return getCityIsCapital(city, 119);
  }
  if (step === 119) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('seoul') || nm.includes('seul') || nm.includes('hanseong')) return true;
    if (nm.includes('pretoria') || nm.includes('cape town') || nm.includes('città del capo') || nm.includes('bloemfontein') || nm.includes('pietermaritzburg')) return true;
    return getCityIsCapital(city, 118);
  }
  if (step === 118) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('new delhi') || nm.includes('delhi') || nm.includes('wuhan') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('tirana') || nm.includes('vlora') || nm.includes('valona') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola') ||
      nm.includes('seoul') || nm.includes('seul') || nm.includes('pyongyang') || nm.includes('keijo')
    ) return false;
    if (
      nm.includes('petersburg') || nm.includes('pietroburgo') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('oslo') || nm.includes('kristiania') ||
      nm.includes('calcutta') || nm.includes('kolkata') ||
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('luxembourg') ||
      nm.includes('paris') || nm.includes('parigi') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') || nm.includes('chania') || nm.includes('canea') ||
      nm.includes('fes') || nm.includes('fès') || nm.includes('fez') ||
      nm.includes("st. john") || nm.includes('madrid') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 117) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('new delhi') || nm.includes('delhi') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('tirana') || nm.includes('vlora') || nm.includes('valona') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petersburg') || nm.includes('pietroburgo') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('oslo') || nm.includes('kristiania') ||
      nm.includes('calcutta') || nm.includes('kolkata') ||
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('luxembourg') ||
      nm.includes('paris') || nm.includes('parigi') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') || nm.includes('chania') || nm.includes('canea') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes('fes') || nm.includes('fès') || nm.includes('fez') ||
      nm.includes("st. john") || nm.includes('madrid') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 116) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('tirana') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petersburg') || nm.includes('pietroburgo') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('oslo') || nm.includes('kristiania') ||
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('luxembourg') ||
      nm.includes('paris') || nm.includes('parigi') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') || nm.includes('vlora') || nm.includes('valona') ||
      nm.includes('chania') || nm.includes('canea') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 115) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('tirana') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petersburg') || nm.includes('pietroburgo') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('oslo') || nm.includes('kristiania') ||
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('luxembourg') ||
      nm.includes('paris') || nm.includes('parigi') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') || nm.includes('vlora') || nm.includes('valona') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 114) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('tirana') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petersburg') || nm.includes('pietroburgo') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('luxembourg') ||
      nm.includes('paris') || nm.includes('parigi') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') || nm.includes('durres') || nm.includes('durrës') || nm.includes('durazzo') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 113) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('paris') || nm.includes('parigi') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 112) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('sofia') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 111) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('cetinje') || nm.includes('cettigne') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('port-au-prince')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 110) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') ||
      nm.includes('santo domingo') || nm.includes('mecca')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 109) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola') ||
      nm.includes('santo domingo') || nm.includes('mecca')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 108) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('helsinki') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('simferopol') ||
      nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('canton') || nm.includes('guangzhou')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('athens') || nm.includes('atene') ||
      nm.includes('thessaloniki') || nm.includes('salonicco') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 107) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('vladivostok') || nm.includes('vaasa') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk') || nm.includes('thessaloniki') || nm.includes('salonicco')
    ) return false;
    if (
      nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('helsinki') || nm.includes('athens') || nm.includes('atene') ||
      nm.includes('simferopol') || nm.includes('orenburg') || nm.includes('kokand') || nm.includes('rostov') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('tbilisi') || nm.includes('tiflis') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 106) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('yerevan') || nm.includes('baku') || nm.includes('minsk')
    ) return false;
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('kiev') || nm.includes('kyiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('vaasa') || nm.includes('helsinki') ||
      nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('tbilisi') || nm.includes('tiflis') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 105) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('prague') || nm.includes('praga') || nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('baku')
    ) return false;
    if (
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('ganja') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('iasi') || nm.includes('iași') || nm.includes('bitola') || nm.includes('samara')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 104) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('reykjavik') || nm.includes('riga') || nm.includes('tallinn') || nm.includes('vilnius') || nm.includes('wilno') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('belgrad') || nm.includes('beograd')
    ) return false;
    if (
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('damascus') || nm.includes('damasco') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('iasi') || nm.includes('iași') || nm.includes('nis')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 103) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('kharkov') || nm.includes('kharkiv')
    ) return false;
    if (
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes('reykjavik') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('damascus') || nm.includes('damasco') ||
      nm.includes('vilnius') || nm.includes('wilno') || nm.includes('riga')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 102) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok') ||
      nm.includes('danzig') || nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') ||
      nm.includes('ankara')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('bukhara') || nm.includes('khiva') || nm.includes('damascus') || nm.includes('damasco')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 101) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('vilnius') || nm.includes('wilno') || nm.includes('chita') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('danzig')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 100) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('canton') || nm.includes('guangzhou') ||
      nm.includes('vilnius') || nm.includes('wilno') || nm.includes('chita') || nm.includes('vladivostok')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 99) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('canton') || nm.includes('guangzhou')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('ankara') || nm.includes('fiume') || nm.includes('rijeka') ||
      nm.includes('memel') || nm.includes('klaip')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 98) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan') ||
      nm.includes('petrograd') || nm.includes('leningrad')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('canton') || nm.includes('guangzhou') || nm.includes('ankara') ||
      nm.includes('fiume') || nm.includes('rijeka')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 97) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('canton') || nm.includes('guangzhou')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 96) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('wuhan')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('canton') || nm.includes('guangzhou')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 95) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('melbourne') ||
      nm.includes('wuhan') || nm.includes('canton') || nm.includes('guangzhou')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 94) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') || nm.includes('melbourne')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra') ||
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('canberra') || nm.includes('nanjing') || nm.includes('nanchino')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 93) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia') ||
      nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino')
    ) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 92) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin')) return false;
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia')) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') ||
      nm.includes('kufra') || nm.includes('vatican') || nm.includes('dushanbe') || nm.includes('stalinabad')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 91) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin')) return false;
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar') || nm.includes('leticia')) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('madrid') || nm.includes('kufra')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 90) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan')) return false;
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar')) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('ruijin') || nm.includes('saar') || nm.includes("st. john")
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 89) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan')) return false;
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('fuzhou') || nm.includes('kashgar')) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('ruijin') || nm.includes('saar') || nm.includes("st. john")
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 88) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan')) return false;
    if (nm.includes('kiev') || nm.includes('kyiv')) return false;
    if (
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov') ||
      nm.includes('ruijin') || nm.includes('fuzhou') || nm.includes('kashgar') ||
      nm.includes('saar') || nm.includes("st. john") || nm.includes('leticia')
    ) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 87) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan') || nm.includes('ruijin')) return false;
    if (nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('charkov')) return false;
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('saar')) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 86) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes("yan'an") || nm.includes('yanan') || nm.includes("bao'an") || nm.includes('baoan')) return false;
    if (nm.includes('manila')) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 77) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('valencia')) return true;
    if (nm.includes('madrid')) return false;
    if (nm.includes('burgos')) return true;
    if (nm.includes("yan'an") || nm.includes('yanan')) return false;
    return getCityIsCapital(city, 0);
  }
  if (step === 78) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('barcelona') || nm.includes('barcellona')) return true;
    if (nm.includes('valencia') || nm.includes('madrid')) return false;
    if (nm.includes('burgos')) return true;
    if (nm.includes('chongqing') || nm.includes('wuhan')) return true;
    if (nm.includes('nanjing') || nm.includes('nanchino')) return false;
    if (nm.includes("yan'an") || nm.includes('yanan')) return true;
    return getCityIsCapital(city, 0);
  }
  if (step === 79) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('barcelona') || nm.includes('barcellona')) return true;
    if (nm.includes('chongqing')) return true;
    if (nm.includes('wuhan')) return false;
    if (nm.includes('antakya')) return true;
    if (nm.includes('chust')) return true;
    if (nm.includes('bratislava') || nm.includes('praga') || nm.includes('praha')) return true;
    return getCityIsCapital(city, 2);
  }
  if (step === 80) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('madrid') || nm.includes('burgos')) return nm.includes('madrid');
    if (nm.includes('barcelona') || nm.includes('barcellona') || nm.includes('valencia')) return false;
    if (nm.includes('angers')) return true;
    if (nm.includes('krak')) return true;
    if (nm.includes('vilnius') || nm.includes('vilna')) return false; // ancora Kaunas capitale LIT
    if (nm.includes('kaunas')) return true;
    return getCityIsCapital(city, 5);
  }
  if (step === 81) {
    return getCityIsCapital(city, 7);
  }
  if (step === 82) {
    return getCityIsCapital(city, 11);
  }
  if (step === 83) {
    return getCityIsCapital(city, 13);
  }
  if (step === 84) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('tabriz') || nm.includes('yogyakarta') || nm.includes('jogjakarta')) return true;
    return getCityIsCapital(city, 18);
  }
  if (step === 85) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('amman') || nm.includes('yogyakarta') || nm.includes('jogjakarta') || nm.includes('manila')) return true;
    return getCityIsCapital(city, 18);
  }
  if (typeof city.isCapital === 'function') {
    return city.isCapital(step);
  }
  return !!city.isCapital;
}

export function getCityOwner(city: HistoricalCity, step: number): string {
  if (city.id === 'fort_bayard') {
    if (GZW_QING_LEASE_STEPS.has(step) || GZW_BEIYANG_LEASE_STEPS.has(step) || GZW_THIRD_REP_CHI_LEASE_STEPS.has(step)) return 'F_IND';
    if (GZW_VICHY_FREE_PORT_STEPS.has(step)) return 'VIC_IND';
    if (GZW_JAP_OCC_VICHY_ADMIN_STEPS.has(step) || step === 17) return 'JAP';
    if (GZW_ROC_RESTORED_STEPS.has(step)) return 'CHI';
    return 'CCP_CHI';
  }
  if (step === 122) {
    if (city.id === 'abeche') return 'WADAI';
    if (city.id === 'leopoldville') return 'CONGO_FREE';
    if (city.id === 'sarajevo') return 'AHE';
    if (city.id === 'sofia') return 'BUL';
    if (city.id === 'phnom_penh') return 'F_IND';
    if (city.id === 'havana') return 'CUB';
    if (city.id === 'ndjamena') return 'FRA';
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('alor setar') || nm.includes('kota bharu') || nm.includes('kuala terengganu') || nm.includes('kangar') || nm.includes('bangkok') || nm.includes('battambang') || nm.includes('siem reap')) return 'SIA';
    if (nm.includes('punakha') || nm.includes('thimphu')) return 'BHU';
    if (nm.includes('oujda') || nm.includes('casablanca') || nm.includes('rabat') || nm.includes('fez')) return 'MAR';
    if (nm.includes('seoul') || nm.includes('seul') || nm.includes('hanseong')) return 'KOR_EMP';
    if (nm.includes('tehran') || nm.includes('teheran')) return 'IRN';
    if (nm.includes('st. petersburg') || nm.includes('san pietroburgo') || nm.includes('petersburg')) return 'RUS_EMP';
    if (nm.includes('calcutta') || nm.includes('kolkata')) return 'RAJ';
    if (nm.includes('melbourne')) return 'AST';
    if (nm.includes('oslo') || nm.includes('kristiania')) return 'NOR';
    return getCityOwner(city, 121);
  }
  if (step === 121) {
    if (city.id === 'abeche') return 'WADAI';
    if (city.id === 'leopoldville') return 'CONGO_FREE';
    if (city.id === 'sarajevo') return 'AHE';
    if (city.id === 'sofia') return 'BUL';
    if (city.id === 'phnom_penh') return 'F_IND';
    if (city.id === 'havana') return 'CUB';
    if (city.id === 'ndjamena') return 'FRA';
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('alor setar') || nm.includes('kota bharu') || nm.includes('kuala terengganu') || nm.includes('kangar') || nm.includes('bangkok')) return 'SIA';
    if (nm.includes('punakha') || nm.includes('thimphu')) return 'BHU';
    return getCityOwner(city, 120);
  }
  if (step === 120) {
    if (city.id === 'abeche') return 'WADAI';
    if (city.id === 'ndjamena') return 'FRA';
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('alor setar') || nm.includes('kota bharu') || nm.includes('kuala terengganu') || nm.includes('kangar')) return 'SIA';
    return getCityOwner(city, 119);
  }
  if (step === 119) {
    if (city.id === 'abeche' || city.id === 'ndjamena') return 'FRA';
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('seoul') || nm.includes('seul') || nm.includes('hanseong') || nm.includes('pyongyang') || nm.includes('busan') || nm.includes('pusan') || nm.includes('incheon') || nm.includes('keijo')) return 'KOR_EMP';
    if (nm.includes('pretoria') || nm.includes('johannesburg')) return 'TRANSVAAL';
    if (nm.includes('cape town') || nm.includes('città del capo')) return 'CAPE_COL';
    if (nm.includes('durban') || nm.includes('pietermaritzburg')) return 'NATAL_COL';
    if (nm.includes('bloemfontein')) return 'ORANGE_COL';
    if (nm.includes('windhoek')) return 'GER';
    return getCityOwner(city, 118);
  }
  if (step === 118) {
    const nm = String(city.name || '').toLowerCase();
    if (
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('skopje') || nm.includes('bitola') ||
      nm.includes('monastir') || nm.includes('pristina') || nm.includes('edirne') || nm.includes('adrianop') ||
      nm.includes('ioannina') || nm.includes('giannina') || nm.includes('shkod') || nm.includes('scutari') ||
      nm.includes('vlora') || nm.includes('valona') || nm.includes('durres') || nm.includes('durrës') ||
      nm.includes('durazzo') || nm.includes('tirana') || nm.includes('korce') || nm.includes('gjirokast') ||
      nm.includes('kavala') || nm.includes('serres') || nm.includes('drama') || nm.includes('dedeag') ||
      nm.includes('kirklareli') || nm.includes('misurata') || nm.includes('zuara') ||
      nm.includes('tripoli') || nm.includes('benghazi') || nm.includes('bengasi') || nm.includes('tobruk') || nm.includes('derna') || nm.includes('homs')
    ) return 'TUR';
    if (
      nm.includes('beijing') || nm.includes('pechino') || nm.includes('tianjin') || nm.includes('shenyang') ||
      nm.includes('mukden') || nm.includes('harbin') || nm.includes('lhasa') || nm.includes('urumqi') ||
      nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('shanghai') || nm.includes('wuhan') ||
      nm.includes('wuchang') || nm.includes('canton') || nm.includes('guangzhou') || nm.includes('chongqing') ||
      nm.includes('chengdu') || nm.includes('urga') || nm.includes('ulaanbaatar') ||
      nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('urjanchaj')
    ) return 'QING';
    if (nm.includes('seoul') || nm.includes('seul') || nm.includes('pyongyang') || nm.includes('busan') || nm.includes('pusan') || nm.includes('incheon') || nm.includes('keijo')) return 'JAP';
    if (nm.includes('fes') || nm.includes('fès') || nm.includes('fez') || nm.includes('rabat') || nm.includes('casablanca') || nm.includes('tangier') || nm.includes('tanger')) return 'MAR';
    if (nm.includes('chania') || nm.includes('canea') || nm.includes('heraklion') || nm.includes('iraklio')) return 'CRETE';
    if (nm.includes('veracruz')) return 'MEX';
    return getCityOwner(city, 117);
  }
  if (step === 117) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('urjanchaj')) return 'MON';
    if (
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('skopje') || nm.includes('bitola') ||
      nm.includes('monastir') || nm.includes('pristina') || nm.includes('edirne') || nm.includes('adrianop') ||
      nm.includes('ioannina') || nm.includes('giannina') || nm.includes('shkod') || nm.includes('scutari') ||
      nm.includes('vlora') || nm.includes('valona') || nm.includes('durres') || nm.includes('durrës') ||
      nm.includes('durazzo') || nm.includes('tirana') || nm.includes('korce') || nm.includes('gjirokast') ||
      nm.includes('kavala') || nm.includes('serres') || nm.includes('drama') || nm.includes('dedeag') ||
      nm.includes('kirklareli') || nm.includes('misurata') || nm.includes('zuara')
    ) return 'TUR';
    if (nm.includes('tripoli') || nm.includes('benghazi') || nm.includes('bengasi') || nm.includes('tobruk') || nm.includes('derna') || nm.includes('homs')) return 'ITA';
    if (nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('shanghai') || nm.includes('wuhan') || nm.includes('wuchang') || nm.includes('canton') || nm.includes('guangzhou') || nm.includes('chongqing') || nm.includes('chengdu')) return 'XINHAI';
    if (nm.includes('beijing') || nm.includes('pechino') || nm.includes('tianjin') || nm.includes('shenyang') || nm.includes('mukden') || nm.includes('harbin') || nm.includes('lhasa') || nm.includes('urumqi')) return 'QING';
    if (nm.includes('fes') || nm.includes('fès') || nm.includes('fez') || nm.includes('rabat') || nm.includes('casablanca') || nm.includes('tangier') || nm.includes('tanger')) return 'MAR';
    if (nm.includes('chania') || nm.includes('canea') || nm.includes('heraklion') || nm.includes('iraklio')) return 'CRETE';
    if (nm.includes('veracruz')) return 'MEX';
    return getCityOwner(city, 116);
  }
  if (step === 116) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('urjanchaj')) return 'MON';
    if (nm.includes('edirne') || nm.includes('adrianop') || nm.includes('ioannina') || nm.includes('giannina') || nm.includes('shkod') || nm.includes('scutari')) return 'TUR';
    if (nm.includes('durres') || nm.includes('durrës') || nm.includes('durazzo') || nm.includes('tirana') || nm.includes('skopje') || nm.includes('bitola') || nm.includes('monastir') || nm.includes('pristina')) return 'SER';
    if (nm.includes('vlora') || nm.includes('valona') || nm.includes('korce') || nm.includes('gjirokast')) return 'ALB';
    if (nm.includes('thessaloniki') || nm.includes('salonicco')) return 'GRE';
    if (nm.includes('kavala') || nm.includes('serres') || nm.includes('drama') || nm.includes('dedeag') || nm.includes('kirklareli')) return 'BUL';
    if (nm.includes('chania') || nm.includes('canea') || nm.includes('heraklion') || nm.includes('iraklio')) return 'CRETE';
    if (nm.includes('veracruz')) return 'MEX';
    return getCityOwner(city, 115);
  }
  if (step === 115) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('kyzyl') || nm.includes('belotsarsk') || nm.includes('urjanchaj')) return 'MON';
    if (nm.includes('korce') || nm.includes('gjirokast')) return 'GRE';
    if (nm.includes('durres') || nm.includes('durrës') || nm.includes('durazzo') || nm.includes('vlora') || nm.includes('valona') || nm.includes('shkod') || nm.includes('scutari') || nm.includes('tirana')) return 'ALB';
    if (nm.includes('edirne') || nm.includes('adrianop')) return 'TUR';
    if (nm.includes('veracruz')) return 'MEX';
    return getCityOwner(city, 114);
  }
  if (step === 114) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican') || nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('gorizia') || nm.includes('krakow') || nm.includes('cracovia') ||
      nm.includes('przemysl') || nm.includes('przemyśl') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') ||
      nm.includes('chernivtsi')
    ) return 'AHE';
    if (nm.includes('belgrad') || nm.includes('beograd') || nm.includes('bitola') || nm.includes('monastir') || nm.includes('skopje') || (nm.includes('nis') && !nm.includes('tun'))) return 'SER';
    if (nm.includes('cetinje') || nm.includes('cettigne')) return 'MNE';
    if (nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') || nm.includes('ostend') || nm.includes('bruges')) return 'BEL';
    if (nm.includes('luxembourg')) return 'LUX';
    if (nm.includes('lille') || nm.includes('noyon') || nm.includes('peronne') || nm.includes('péronne') || nm.includes('bapaume')) return 'FRA';
    if (nm.includes('durres') || nm.includes('durrës') || nm.includes('durazzo') || nm.includes('vlora') || nm.includes('valona') || nm.includes('korce') || nm.includes('gjirokast')) return 'ALB';
    if (
      nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('qingdao') || nm.includes('tsingtau') || nm.includes('rabaul') || nm.includes('apia') ||
      nm.includes('windhoek') || nm.includes('dar es salaam') || nm.includes('tabora') || nm.includes('kigali') ||
      nm.includes('yaound') || nm.includes('garoua') || nm.includes('douala') || nm.includes('lome') || nm.includes('lomé')
    ) return 'GER';
    if (nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('braila') || nm.includes('brăila') || nm.includes('iasi') || nm.includes('iași') || nm.includes('constanta') || nm.includes('constanța')) return 'ROM';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petersburg') || nm.includes('pietroburgo') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('lodz') || nm.includes('łódź') || nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('liepaja') || nm.includes('liepāja') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || nm.includes('kyzyl') || nm.includes('belotsarsk')
    ) return 'RUS_EMP';
    if (nm.includes('sollum') || nm.includes('matruh') || nm.includes('cairo')) return 'EGY';
    if (nm.includes('veracruz')) return 'MEX';
    if (nm.includes('basra') || nm.includes('bassora') || nm.includes('amara') || nm.includes('kut') || nm.includes('baghdad') || nm.includes('samarra') || nm.includes('erzurum') || nm.includes('trabzon') || nm.includes('trebisonda') || nm.includes('erzincan') || nm.includes('mecca') || nm.includes('medina') || nm.includes('jeddah') || (nm.includes('van') && nm.length < 10)) return 'TUR';
    return getCityOwner(city, 113);
  }
  if (step === 113) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican') || nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('gorizia') || nm.includes('krakow') || nm.includes('cracovia') ||
      nm.includes('przemysl') || nm.includes('przemyśl')
    ) return 'AHE';
    if (nm.includes('belgrad') || nm.includes('beograd') || nm.includes('bitola') || nm.includes('monastir') || nm.includes('skopje') || (nm.includes('nis') && !nm.includes('tun'))) return 'SER';
    if (nm.includes('cetinje') || nm.includes('cettigne')) return 'MNE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('noyon') || nm.includes('peronne') || nm.includes('péronne') || nm.includes('bapaume') ||
      nm.includes('lodz') || nm.includes('łódź') ||
      nm.includes('windhoek') || nm.includes('dar es salaam') || nm.includes('tabora') || nm.includes('kigali') || nm.includes('yaound') || nm.includes('garoua')
    ) return 'GER';
    if (nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('braila') || nm.includes('brăila') || nm.includes('iasi') || nm.includes('iași') || nm.includes('constanta') || nm.includes('constanța')) return 'ROM';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') || nm.includes('chernivtsi') ||
      nm.includes('liepaja') || nm.includes('liepāja') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars')
    ) return 'RUS_EMP';
    if (nm.includes('sollum') || nm.includes('matruh')) return 'EGY';
    if (nm.includes('amara') || nm.includes('kut') || nm.includes('baghdad') || nm.includes('samarra') || nm.includes('erzurum') || nm.includes('trabzon') || nm.includes('trebisonda') || nm.includes('erzincan') || nm.includes('mecca') || nm.includes('medina') || nm.includes('jeddah') || (nm.includes('van') && nm.length < 10)) return 'TUR';
    if (nm.includes('basra') || nm.includes('bassora')) return 'UK';
    return getCityOwner(city, 112);
  }
  if (step === 112) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican') || nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('gorizia') || nm.includes('krakow') || nm.includes('cracovia') ||
      nm.includes('chernivtsi')
    ) return 'AHE';
    if (nm.includes('belgrad') || nm.includes('beograd') || nm.includes('bitola') || nm.includes('monastir') || nm.includes('skopje') || (nm.includes('nis') && !nm.includes('tun'))) return 'SER';
    if (nm.includes('cetinje') || nm.includes('cettigne')) return 'MNE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('noyon') || nm.includes('peronne') || nm.includes('péronne') || nm.includes('bapaume') ||
      nm.includes('liepaja') || nm.includes('liepāja') || nm.includes('lodz') || nm.includes('łódź') ||
      nm.includes('dar es salaam') || nm.includes('tabora') || nm.includes('kigali') || nm.includes('yaound') || nm.includes('garoua')
    ) return 'GER';
    if (nm.includes('windhoek')) return 'SAF';
    if (nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('braila') || nm.includes('brăila') || nm.includes('iasi') || nm.includes('iași') || nm.includes('constanta') || nm.includes('constanța')) return 'ROM';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('przemysl') || nm.includes('przemyśl') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || (nm.includes('van') && nm.length < 10)
    ) return 'RUS_EMP';
    if (nm.includes('sollum') || nm.includes('matruh')) return 'EGY';
    if (nm.includes('amara') || nm.includes('kut') || nm.includes('baghdad') || nm.includes('samarra') || nm.includes('erzurum') || nm.includes('trabzon') || nm.includes('trebisonda') || nm.includes('erzincan') || nm.includes('mecca') || nm.includes('medina') || nm.includes('jeddah')) return 'TUR';
    if (nm.includes('basra') || nm.includes('bassora')) return 'UK';
    return getCityOwner(city, 111);
  }
  if (step === 111) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('gorizia') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') ||
      nm.includes('przemysl') || nm.includes('przemyśl') || nm.includes('lutsk') || nm.includes('chernivtsi')
    ) return 'AHE';
    if (nm.includes('cetinje') || nm.includes('cettigne')) return 'MNE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('noyon') || nm.includes('peronne') || nm.includes('péronne') || nm.includes('bapaume') ||
      nm.includes('dar es salaam') || nm.includes('tabora') || nm.includes('kigali') || nm.includes('yaound')
    ) return 'GER';
    if (nm.includes('windhoek')) return 'SAF';
    if (
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('braila') || nm.includes('brăila') ||
      nm.includes('iasi') || nm.includes('iași') || nm.includes('constanta') || nm.includes('constanța')
    ) return 'ROM';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') || nm.includes('mogilev') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || nm.includes('van') && nm.length < 10
    ) return 'RUS_EMP';
    if (
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('irakleio') || nm.includes('heraklion') ||
      nm.includes('chania') || nm.includes('athens') || nm.includes('atene') || nm.includes('kavala') ||
      nm.includes('florina') || nm.includes('drama') || nm.includes('serres') || nm.includes('korce') || nm.includes('korç')
    ) return 'GRE';
    if (nm.includes('tirana') || nm.includes('durres') || nm.includes('durazzo') || nm.includes('shkoder') || nm.includes('scutari')) return 'ALB';
    if (nm.includes('kermanshah') || nm.includes('hamadan')) return 'IRN';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') ||
      nm.includes('trabzon') || nm.includes('trebisonda') || nm.includes('erzurum') || nm.includes('erzincan') ||
      nm.includes('baghdad') || nm.includes('samarra') ||
      nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('gaza') || nm.includes('el arish') ||
      nm.includes('mecca') || nm.includes('medina') || nm.includes('jeddah') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('dublin') || nm.includes('basra') || nm.includes('bassora') || nm.includes('kut')) return 'UK';
    if (nm.includes('soissons') || nm.includes('arras')) return 'FRA';
    if (nm.includes('bitola') || nm.includes('monastir') || nm.includes('skopje') || (nm.includes('nis') && !nm.includes('tun'))) return 'BUL';
    if (nm.includes('charlotte amalie')) return 'DEN';
    if (nm.includes('santo domingo')) return 'DOM';
    if (nm.includes('port-au-prince')) return 'HAI';
    if (nm.includes('beijing') || nm.includes('pechino') || nm.includes('shanghai') || nm.includes('nanchino') || nm.includes('nanjing') || nm.includes('canton') || nm.includes('guangzhou')) return 'BEIYANG';
    return getCityOwner(city, 110);
  }
  if (step === 110) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno') || nm.includes('gorizia')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg')
    ) return 'AHE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('noyon') || nm.includes('peronne') || nm.includes('péronne') || nm.includes('bapaume') ||
      nm.includes('dar es salaam') || nm.includes('tabora')
    ) return 'GER';
    if (
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('brasov') || nm.includes('brașov') ||
      nm.includes('braila') || nm.includes('brăila') || nm.includes('iasi') || nm.includes('iași') ||
      nm.includes('constanta') || nm.includes('constanța')
    ) return 'ROM';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') || nm.includes('vaasa') || nm.includes('oulu') || nm.includes('kuopio') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('orenburg') || nm.includes('kokand') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || nm.includes('trabzon') || nm.includes('trebisonda') ||
      nm.includes('erzurum') || nm.includes('erzincan') ||
      nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('kazan') ||
      nm.includes('arkhangelsk') || nm.includes('murmansk') || nm.includes('samara') || nm.includes('omsk') ||
      nm.includes('yekaterinburg') || nm.includes('ekaterinburg') || nm.includes('ekaterinodar') || nm.includes('krasnodar') ||
      nm.includes('vladivostok') || nm.includes('tashkent') || nm.includes('ashgabat') || nm.includes('perm')
    ) return 'RUS_EMP';
    if (
      nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('irakleio') || nm.includes('heraklion') ||
      nm.includes('chania') || nm.includes('athens') || nm.includes('atene') || nm.includes('kavala') ||
      nm.includes('korce') || nm.includes('korç')
    ) return 'GRE';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') ||
      nm.includes('baghdad') || nm.includes('kut') || nm.includes('samarra') || nm.includes('kermanshah') || nm.includes('hamadan') ||
      nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('gaza') || nm.includes('el arish') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('dublin') || nm.includes('basra') || nm.includes('bassora')) return 'UK';
    if (nm.includes('soissons') || nm.includes('arras')) return 'FRA';
    if (nm.includes('bitola') || nm.includes('monastir') || nm.includes('florina') || nm.includes('drama') || nm.includes('serres') || (nm.includes('nis') && !nm.includes('tun'))) return 'BUL';
    if (nm.includes('charlotte amalie')) return 'DEN';
    if (nm.includes('santo domingo')) return 'DOM';
    if (nm.includes('mecca')) return 'HEJAZ';
    if (nm.includes('beijing') || nm.includes('pechino') || nm.includes('shanghai') || nm.includes('nanchino') || nm.includes('nanjing') || nm.includes('canton') || nm.includes('guangzhou')) return 'BEIYANG';
    return getCityOwner(city, 109);
  }
  if (step === 109) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno') || nm.includes('gorizia')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg')
    ) return 'AHE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('bucharest') || nm.includes('bucarest') ||
      nm.includes('noyon') || nm.includes('peronne') || nm.includes('péronne') || nm.includes('bapaume')
    ) return 'GER';
    if (nm.includes('braila') || nm.includes('brăila') || nm.includes('iasi') || nm.includes('iași')) return 'ROM';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') || nm.includes('vaasa') || nm.includes('oulu') || nm.includes('kuopio') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('orenburg') || nm.includes('kokand') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || nm.includes('trabzon') || nm.includes('trebisonda') ||
      nm.includes('erzurum') || nm.includes('erzincan') ||
      nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('kazan') ||
      nm.includes('arkhangelsk') || nm.includes('murmansk') || nm.includes('samara') || nm.includes('omsk') ||
      nm.includes('yekaterinburg') || nm.includes('ekaterinburg') || nm.includes('ekaterinodar') || nm.includes('krasnodar') ||
      nm.includes('vladivostok') || nm.includes('tashkent') || nm.includes('ashgabat') || nm.includes('perm')
    ) return 'RUS_EMP';
    if (nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('irakleio') || nm.includes('heraklion') || nm.includes('chania')) return 'GRE_ND';
    if (nm.includes('athens') || nm.includes('atene')) return 'GRE';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') ||
      nm.includes('baghdad') || nm.includes('kut') || nm.includes('samarra') || nm.includes('kermanshah') || nm.includes('hamadan') ||
      nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('gaza') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('dublin') || nm.includes('basra') || nm.includes('bassora')) return 'UK';
    if (nm.includes('el arish')) return 'EGY';
    if (nm.includes('soissons') || nm.includes('arras') || nm.includes('korce') || nm.includes('korç')) return 'FRA';
    if (nm.includes('bitola') || nm.includes('monastir')) return 'SER';
    if (nm.includes('nis') && !nm.includes('tun')) return 'BUL';
    if (nm.includes('charlotte amalie')) return 'DEN';
    if (nm.includes('santo domingo')) return 'DOM';
    if (nm.includes('mecca')) return 'HEJAZ';
    if (nm.includes('beijing') || nm.includes('pechino') || nm.includes('shanghai') || nm.includes('nanchino') || nm.includes('nanjing') || nm.includes('canton') || nm.includes('guangzhou')) return 'BEIYANG';
    return getCityOwner(city, 108);
  }
  if (step === 108) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno') || nm.includes('gorizia')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg')
    ) return 'AHE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') ||
      nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('bucharest') || nm.includes('bucarest')
    ) return 'GER';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('riga') || nm.includes('tallinn') || nm.includes('minsk') ||
      nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') || nm.includes('vaasa') || nm.includes('oulu') || nm.includes('kuopio') ||
      nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev') ||
      nm.includes('sevastopol') || nm.includes('simferopol') || nm.includes('rostov') ||
      nm.includes('orenburg') || nm.includes('kokand') ||
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || nm.includes('trabzon') || nm.includes('trebisonda') ||
      nm.includes('erzurum') || nm.includes('erzincan') ||
      nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('kazan') ||
      nm.includes('arkhangelsk') || nm.includes('murmansk') || nm.includes('samara') || nm.includes('omsk') ||
      nm.includes('yekaterinburg') || nm.includes('ekaterinburg') || nm.includes('ekaterinodar') || nm.includes('krasnodar') ||
      nm.includes('vladivostok') || nm.includes('tashkent') || nm.includes('ashgabat') || nm.includes('perm')
    ) return 'RUS_PROV';
    if (nm.includes('thessaloniki') || nm.includes('salonicco') || nm.includes('irakleio') || nm.includes('heraklion') || nm.includes('chania')) return 'GRE_ND';
    if (nm.includes('athens') || nm.includes('atene')) return 'GRE';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') ||
      nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('gaza') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('baghdad') || nm.includes('dublin')) return 'UK';
    if (nm.includes('soissons') || nm.includes('arras') || nm.includes('noyon')) return 'FRA';
    if (nm.includes('bitola') || nm.includes('monastir')) return 'SER';
    if (nm.includes('nis') && !nm.includes('tun')) return 'BUL';
    if (nm.includes('beijing') || nm.includes('pechino') || nm.includes('shanghai') || nm.includes('nanchino') || nm.includes('nanjing') || nm.includes('canton') || nm.includes('guangzhou')) return 'BEIYANG';
    return getCityOwner(city, 107);
  }
  if (step === 107) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') ||
      nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')
    ) return 'AHE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('riga') ||
      nm.includes('wilno') || nm.includes('vilnius') ||
      nm.includes('bucharest') || nm.includes('bucarest')
    ) return 'GER';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa')) return 'UKR_UNR';
    if (nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev')) return 'MDA_DR';
    if (nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg') || nm.includes('vaasa') || nm.includes('oulu') || nm.includes('kuopio')) return 'FIN';
    if (nm.includes('sevastopol') || nm.includes('simferopol')) return 'CRIMEA_PR';
    if (nm.includes('rostov')) return 'RUS_WHITE';
    if (nm.includes('orenburg')) return 'ALASH';
    if (nm.includes('kokand')) return 'KOKAND';
    if (
      nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') ||
      nm.includes('batumi') || nm.includes('kars') || nm.includes('trabzon') || nm.includes('trebisonda') ||
      nm.includes('erzurum') || nm.includes('erzincan')
    ) return 'TCDF';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('tallinn') || nm.includes('minsk') || nm.includes('kharkov') || nm.includes('kharkiv') ||
      nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('kazan') ||
      nm.includes('arkhangelsk') || nm.includes('murmansk') || nm.includes('samara') || nm.includes('omsk') ||
      nm.includes('yekaterinburg') || nm.includes('ekaterinburg') || nm.includes('ekaterinodar') || nm.includes('krasnodar') ||
      nm.includes('vladivostok') || nm.includes('tashkent') || nm.includes('ashgabat') || nm.includes('perm')
    ) return 'SOV';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('baghdad') || nm.includes('dublin')) return 'UK';
    if (nm.includes('soissons')) return 'FRA';
    if (nm.includes('bitola') || nm.includes('monastir')) return 'SER';
    if (nm.includes('nis') && !nm.includes('tun')) return 'BUL';
    if (nm.includes('beijing') || nm.includes('pechino') || nm.includes('shanghai') || nm.includes('nanchino') || nm.includes('nanjing')) return 'BEIYANG';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    return getCityOwner(city, 106);
  }
  if (step === 106) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') ||
      nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')
    ) return 'AHE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') || nm.includes('soissons') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('riga') || nm.includes('tallinn') ||
      nm.includes('wilno') || nm.includes('vilnius') || nm.includes('minsk') ||
      nm.includes('bucharest') || nm.includes('bucarest')
    ) return 'GER';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('odessa')) return 'UKR_UNR';
    if (nm.includes('chisinau') || nm.includes('chișinău') || nm.includes('kishinev')) return 'MDA_DR';
    if (nm.includes('helsinki') || nm.includes('turku') || nm.includes('tampere') || nm.includes('vyborg')) return 'FIN_RED';
    if (nm.includes('vaasa') || nm.includes('oulu') || nm.includes('kuopio')) return 'FIN';
    if (nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('yerevan') || nm.includes('baku') || nm.includes('batumi') || nm.includes('kars')) return 'TCDF';
    if (
      nm.includes('moscow') || nm.includes('mosca') || nm.includes('petrograd') || nm.includes('leningrad') ||
      nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('sevastopol') || nm.includes('simferopol') ||
      nm.includes('rostov') || nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('kazan') ||
      nm.includes('arkhangelsk') || nm.includes('murmansk') || nm.includes('samara') || nm.includes('omsk') ||
      nm.includes('yekaterinburg') || nm.includes('ekaterinburg') || nm.includes('ekaterinodar') || nm.includes('krasnodar') ||
      nm.includes('vladivostok') || nm.includes('tashkent') || nm.includes('ashgabat') || nm.includes('perm')
    ) return 'SOV';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('trabzon') || nm.includes('trebisonda') || nm.includes('erzurum') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('baghdad') || nm.includes('dublin')) return 'UK';
    if (nm.includes('soissons')) return 'FRA';
    if (nm.includes('bitola') || nm.includes('monastir')) return 'SER';
    if (nm.includes('nis') && !nm.includes('tun')) return 'BUL';
    if (nm.includes('bukhara')) return 'BUKHARA_EMIR';
    if (nm.includes('khiva')) return 'KHIVA';
    if (nm.includes('rasht')) return 'IRN';
    if (nm.includes('urga') || nm.includes('ulaanbaatar')) return 'MON';
    if (nm.includes('reykjavik')) return 'DEN';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('harbin') || nm.includes('beijing') || nm.includes('pechino') || nm.includes('nanjing') || nm.includes('shanghai')
    ) return 'BEIYANG';
    return getCityOwner(city, 0);
  }
  if (step === 105) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (
      nm.includes('vienna') || nm.includes('wien') || nm.includes('budapest') || nm.includes('prague') || nm.includes('praga') ||
      nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo') ||
      nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') ||
      nm.includes('krakow') || nm.includes('cracovia') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg') ||
      nm.includes('udine') || nm.includes('pordenone') || nm.includes('belluno')
    ) return 'AHE';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('ostend') || nm.includes('bruges') || nm.includes('lille') || nm.includes('soissons') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('riga') || nm.includes('tallinn') ||
      nm.includes('wilno') || nm.includes('vilnius') || nm.includes('minsk') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('sevastopol')
    ) return 'GER';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('odessa')) return 'UKR_HETMAN';
    if (
      nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('stalingrad') ||
      nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('kazan') ||
      nm.includes('arkhangelsk') || nm.includes('ekaterinodar') || nm.includes('krasnodar') || nm.includes('perm')
    ) return 'SOV';
    if (nm.includes('rostov')) return 'DON_REP';
    if (
      nm.includes('murmansk') || nm.includes('samara') || nm.includes('simbirsk') || nm.includes('ufa') || nm.includes('orenburg') ||
      nm.includes('yekaterinburg') || nm.includes('ekaterinburg') || nm.includes('stavropol') || nm.includes('ashgabat') ||
      nm.includes('omsk') || nm.includes('irkutsk') || nm.includes('chita') || nm.includes('khabarovsk') || nm.includes('vladivostok')
    ) return 'RUS_WHITE';
    if (
      nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') ||
      nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') ||
      nm.includes('adana') || nm.includes('mosul') || nm.includes('kirkuk') || nm.includes('batumi') ||
      nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo') || nm.includes('beirut') || nm.includes('haifa') || nm.includes('amman')
    ) return 'TUR';
    if (nm.includes('jerusalem') || nm.includes('gerusalemme') || nm.includes('baghdad') || nm.includes('dublin')) return 'UK';
    if (nm.includes('bitola') || nm.includes('monastir')) return 'SER';
    if (nm.includes('nis') && !nm.includes('tun')) return 'BUL';
    if (nm.includes('tbilisi') || nm.includes('tiflis')) return 'GEO_DR';
    if (nm.includes('yerevan')) return 'ARM_DR';
    if (nm.includes('baku') || nm.includes('ganja')) return 'AZE_DR';
    if (nm.includes('bukhara')) return 'BUKHARA_EMIR';
    if (nm.includes('khiva')) return 'KHIVA';
    if (nm.includes('rasht')) return 'IRN';
    if (nm.includes('urga') || nm.includes('ulaanbaatar')) return 'MON';
    if (nm.includes('reykjavik')) return 'DEN';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 104) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('zagreb') || nm.includes('zagabria') || nm.includes('fiume') || nm.includes('rijeka') || nm.includes('sarajevo')) return 'SHS';
    if (nm.includes('vienna') || nm.includes('wien') || nm.includes('trieste') || nm.includes('trento') || nm.includes('belgrad') || nm.includes('beograd') || nm.includes('lwow') || nm.includes('lviv') || nm.includes('lemberg')) return 'AHE';
    if (nm.includes('nis') && !nm.includes('tun')) return 'SER';
    if (nm.includes('prague') || nm.includes('praga')) return 'CZE';
    if (nm.includes('krakow') || nm.includes('cracovia')) return 'POL';
    if (
      nm.includes('brussels') || nm.includes('bruxelles') || nm.includes('antwerp') || nm.includes('anversa') ||
      nm.includes('luxembourg') || nm.includes('strasbourg') || nm.includes('metz') ||
      nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice') ||
      nm.includes('warsaw') || nm.includes('varsavia') || nm.includes('riga') || nm.includes('tallinn') ||
      nm.includes('wilno') || nm.includes('vilnius') || nm.includes('minsk') ||
      nm.includes('bucharest') || nm.includes('bucarest') || nm.includes('sevastopol')
    ) return 'GER';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('odessa')) return 'UKR_HETMAN';
    if (nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('stalingrad') || nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('kazan') || nm.includes('samara')) return 'SOV';
    if (nm.includes('rostov')) return 'DON_REP';
    if (
      nm.includes('arkhangelsk') || nm.includes('murmansk') ||
      nm.includes('omsk') || nm.includes('irkutsk') || nm.includes('chita') || nm.includes('khabarovsk') || nm.includes('vladivostok')
    ) return 'RUS_WHITE';
    if (nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') || nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') || nm.includes('adana') || nm.includes('mosul') || nm.includes('batumi')) return 'TUR';
    if (nm.includes('dublin')) return 'UK';
    if (nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo')) return 'SYR_OETA';
    if (nm.includes('beirut')) return 'FRA';
    if (nm.includes('tbilisi') || nm.includes('tiflis')) return 'GEO_DR';
    if (nm.includes('yerevan')) return 'ARM_DR';
    if (nm.includes('baku')) return 'AZE_DR';
    if (nm.includes('bukhara')) return 'BUKHARA_EMIR';
    if (nm.includes('khiva')) return 'KHIVA';
    if (nm.includes('rasht')) return 'IRN';
    if (nm.includes('urga') || nm.includes('ulaanbaatar')) return 'MON';
    if (nm.includes('reykjavik')) return 'DEN';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 103) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican') || nm.includes('fiume') || nm.includes('rijeka')) return 'ITA';
    if (nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice')) return 'GER';
    if (nm.includes('wilno') || nm.includes('vilnius')) return 'LIT';
    if (nm.includes('riga')) return 'LAT';
    if (nm.includes('minsk') || nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('stalingrad') || nm.includes('petrograd') || nm.includes('leningrad')) return 'SOV';
    if (nm.includes('rostov')) return 'DON_REP';
    if (
      nm.includes('odessa') || nm.includes('sevastopol') || nm.includes('arkhangelsk') || nm.includes('murmansk') ||
      nm.includes('irkutsk') || nm.includes('chita') || nm.includes('khabarovsk') || nm.includes('vladivostok')
    ) return 'RUS_WHITE';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv')) return 'UKR_UNR';
    if (nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne') || nm.includes('ankara') || nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') || nm.includes('adana')) return 'TUR';
    if (nm.includes('dublin')) return 'UK';
    if (nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo')) return 'SYR_OETA';
    if (nm.includes('beirut')) return 'FRA';
    if (nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('batumi')) return 'GEO_DR';
    if (nm.includes('yerevan')) return 'ARM_DR';
    if (nm.includes('baku')) return 'AZE_DR';
    if (nm.includes('bukhara')) return 'BUKHARA_EMIR';
    if (nm.includes('khiva')) return 'KHIVA';
    if (nm.includes('rasht')) return 'IRN';
    if (nm.includes('urga') || nm.includes('ulaanbaatar')) return 'MON';
    if (nm.includes('reykjavik')) return 'ICE';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 102) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('fiume') || nm.includes('rijeka')) return 'FIUME';
    if (nm.includes('memel') || nm.includes('klaip') || nm.includes('saar') || nm.includes('danzig') || nm.includes('katowice')) return 'GER';
    if (nm.includes('wilno') || nm.includes('vilnius') || nm.includes('minsk')) return 'POL';
    if (nm.includes('izmir') || nm.includes('smyrna')) return 'GRE';
    if (nm.includes('edirne') || nm.includes('ankara') || nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') || nm.includes('adana')) return 'TUR';
    if (nm.includes('dublin')) return 'UK';
    if (nm.includes('damascus') || nm.includes('damasco') || nm.includes('aleppo')) return 'SYR_OETA';
    if (nm.includes('beirut')) return 'FRA';
    if (
      nm.includes('rostov') || nm.includes('tsaritsyn') || nm.includes('volgograd') || nm.includes('stalingrad') ||
      nm.includes('odessa') || nm.includes('sevastopol') || nm.includes('arkhangelsk') || nm.includes('murmansk') ||
      nm.includes('irkutsk') || nm.includes('chita') || nm.includes('khabarovsk') || nm.includes('vladivostok')
    ) return 'RUS_WHITE';
    if (nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('batumi')) return 'GEO_DR';
    if (nm.includes('yerevan')) return 'ARM_DR';
    if (nm.includes('baku')) return 'AZE_DR';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv')) return 'UKR_SSR';
    if (nm.includes('petrograd') || nm.includes('leningrad')) return 'SOV';
    if (nm.includes('bukhara')) return 'BUKHARA_EMIR';
    if (nm.includes('khiva')) return 'KHIVA';
    if (nm.includes('rasht')) return 'IRN';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou') ||
      nm.includes('urga') || nm.includes('ulaanbaatar')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 101) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('fiume') || nm.includes('rijeka')) return 'FIUME';
    if (nm.includes('memel') || nm.includes('klaip')) return 'MEMEL';
    if (nm.includes('wilno') || nm.includes('vilnius')) return 'LIT_CEN';
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('danzig')) return 'DANZIG';
    if (nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne')) return 'GRE';
    if (nm.includes('ankara') || nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') || nm.includes('adana')) return 'TUR';
    if (nm.includes('dublin')) return 'UK';
    if (nm.includes('katowice')) return 'GER';
    if (nm.includes('chita') || nm.includes('khabarovsk')) return 'FER';
    if (nm.includes('vladivostok')) return 'JAP';
    if (nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('batumi')) return 'GEO_DR';
    if (nm.includes('yerevan')) return 'ARM_SSR';
    if (nm.includes('baku')) return 'AZE_SSR';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('odessa')) return 'UKR_SSR';
    if (nm.includes('minsk')) return 'BLR_SSR';
    if (nm.includes('petrograd') || nm.includes('leningrad')) return 'SOV';
    if (nm.includes('bukhara')) return 'BUKHARA';
    if (nm.includes('khiva') || nm.includes('khorezm')) return 'KHOREZM';
    if (nm.includes('rasht')) return 'GILAN';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou') ||
      nm.includes('urga') || nm.includes('ulaanbaatar')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 100) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('fiume') || nm.includes('rijeka')) return 'FIUME';
    if (nm.includes('memel') || nm.includes('klaip')) return 'MEMEL';
    if (nm.includes('wilno') || nm.includes('vilnius')) return 'LIT_CEN';
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('izmir') || nm.includes('smyrna') || nm.includes('edirne')) return 'GRE';
    if (nm.includes('ankara') || nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') || nm.includes('adana')) return 'TUR';
    if (nm.includes('dublin')) return 'UK';
    if (nm.includes('katowice')) return 'GER';
    if (nm.includes('chita')) return 'FER';
    if (nm.includes('vladivostok') || nm.includes('khabarovsk')) return 'PRIAMURYE';
    if (nm.includes('tbilisi') || nm.includes('tiflis') || nm.includes('batumi')) return 'GEO_SSR';
    if (nm.includes('yerevan')) return 'ARM_SSR';
    if (nm.includes('baku')) return 'AZE_SSR';
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('kharkov') || nm.includes('kharkiv') || nm.includes('odessa')) return 'UKR_SSR';
    if (nm.includes('minsk')) return 'BLR_SSR';
    if (nm.includes('petrograd') || nm.includes('leningrad')) return 'SOV';
    if (nm.includes('bukhara')) return 'BUKHARA';
    if (nm.includes('khiva') || nm.includes('khorezm')) return 'KHOREZM';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 99) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('fiume') || nm.includes('rijeka')) return 'FIUME';
    if (nm.includes('memel') || nm.includes('klaip')) return 'MEMEL';
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('ankara') || nm.includes('istanbul') || nm.includes('constantinople') || nm.includes('costantinopoli') || nm.includes('izmir') || nm.includes('smyrna')) return 'TUR';
    if (nm.includes('petrograd') || nm.includes('leningrad') || nm.includes('vladivostok') || nm.includes('chita')) return 'SOV';
    if (nm.includes('bukhara')) return 'BUKHARA';
    if (nm.includes('khiva') || nm.includes('khorezm')) return 'KHOREZM';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou') ||
      nm.includes('canton') || nm.includes('guangzhou')
    ) return 'BEIYANG';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 98) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('fiume') || nm.includes('rijeka')) return 'FIUME';
    if (nm.includes('memel') || nm.includes('klaip')) return 'LIT';
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('ankara')) return 'TUR';
    if (nm.includes('petrograd') || nm.includes('leningrad')) return 'SOV';
    if (nm.includes('bukhara')) return 'BUKHARA';
    if (nm.includes('khiva') || nm.includes('khorezm')) return 'KHOREZM';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('kathmandu')) return 'NEP';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 97) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican') || nm.includes('fiume') || nm.includes('rijeka')) return 'ITA';
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 96) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan') ||
      nm.includes('wuhan') || nm.includes('nanchang') || nm.includes('fuzhou')
    ) return 'BEIYANG';
    if (nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 95) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao') ||
      nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') ||
      nm.includes('hangzhou') || nm.includes('taiyuan')
    ) return 'BEIYANG';
    if (nm.includes('fuzhou') || nm.includes('nanchang') || nm.includes('wuhan') || nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad') || nm.includes('mosul')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 94) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe') ||
      nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') ||
      nm.includes('tianjin') || nm.includes('jinan') || nm.includes('qingdao') || nm.includes('tsingtao')
    ) return 'BEIYANG';
    if (nm.includes('fuzhou')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha') || nm.includes('giofra')) return 'SENUSSI';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 93) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'ITA';
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('fuzhou') || nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe')
    ) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha')) return 'SENUSSI';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 92) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('vatican')) return 'VAT';
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('fuzhou') || nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe')
    ) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra') || nm.includes('murzuq') || nm.includes('sabha') || nm.includes('sebha')) return 'SENUSSI';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 91) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('saar')) return 'SAAR';
    if (
      nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') ||
      nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') ||
      nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar') ||
      nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') ||
      nm.includes('fuzhou') || nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe')
    ) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('kufra')) return 'SENUSSI';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('leticia')) return 'COL';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 90) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') || nm.includes('hsinking') || nm.includes('xinjing') || nm.includes('jilin') || nm.includes('kirin') || nm.includes('qiqihar') || nm.includes('tsitsihar')) return 'JAP';
    if (nm.includes('harbin') || nm.includes('jinzhou') || nm.includes('chinchow') || nm.includes('fuzhou') || nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('leticia')) return 'COL';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 89) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('fuzhou') || nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe')) return 'CHI';
    if (nm.includes('kashgar')) return 'XIN';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('leticia')) return 'PRU';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('baghdad')) return 'IRQ';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 88) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('fuzhou')) return 'FPG';
    if (nm.includes('kashgar')) return 'ETR_1933';
    if (nm.includes('ruijin')) return 'CCP_CHI';
    if (nm.includes('chengde') || nm.includes('jehol') || nm.includes('rehe')) return 'MAN';
    if (nm.includes('leticia')) return 'SDN_LETICIA';
    if (nm.includes("st. john")) return 'NFLD';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 87) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('saar')) return 'SAAR';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('adwa') || nm.includes('makall')) return 'ETH';
    if (nm.includes('manila')) return 'USA';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 86) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar')) return 'ETH';
    if (nm.includes('saar')) return 'GER';
    if (nm.includes('manila')) return 'PHL';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 77) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('sevilla') || nm.includes('siviglia') || nm.includes('burgos') || nm.includes('zaragoza') || nm.includes('saragozza') || nm.includes('palma') || nm.includes('tetu') || nm.includes('melilla') || nm.includes('ceuta') || nm.includes('toledo') || nm.includes('badajoz') || nm.includes('san sebasti') || nm.includes('coru') || nm.includes('salamanca') || nm.includes('valladolid') || nm.includes('pamplona')) return 'SPA';
    if (nm.includes('madrid') || nm.includes('valencia') || nm.includes('barcelona') || nm.includes('barcellona') || nm.includes('bilbao') || nm.includes('malaga') || nm.includes('málaga') || nm.includes('santander') || nm.includes('gij') || nm.includes('cartagena') || nm.includes('murcia') || nm.includes('almer') || nm.includes('alicante')) return 'SPR';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('mogadisc') || nm.includes('asmara')) return 'ITA';
    if (nm.includes('rangoon') || nm.includes('yangon')) return 'RAJ';
    return getCityOwner(city, 0);
  }
  if (step === 78) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('barcelona') || nm.includes('barcellona') || nm.includes('valencia') || nm.includes('madrid') || nm.includes('cartagena') || nm.includes('murcia') || nm.includes('almer') || nm.includes('alicante')) return 'SPR';
    if (nm.includes('bilbao') || nm.includes('santander') || nm.includes('gij') || nm.includes('malaga') || nm.includes('málaga') || nm.includes('sevilla') || nm.includes('siviglia') || nm.includes('burgos') || nm.includes('zaragoza') || nm.includes('saragozza') || nm.includes('palma') || nm.includes('tetu') || nm.includes('melilla') || nm.includes('ceuta') || nm.includes('toledo') || nm.includes('badajoz') || nm.includes('san sebasti') || nm.includes('coru') || nm.includes('salamanca') || nm.includes('valladolid') || nm.includes('pamplona')) return 'SPA';
    if (nm.includes('beijing') || nm.includes('beiping') || nm.includes('pechino') || nm.includes('tianjin')) return 'CHI_PROV';
    if (nm.includes('shanghai') || nm.includes('nanjing') || nm.includes('nanchino') || nm.includes('hangzhou') || nm.includes('jinan') || nm.includes('taiyuan')) return 'JAP';
    if (nm.includes('wuhan') || nm.includes('chongqing') || nm.includes('qingdao') || nm.includes('canton') || nm.includes('guangzhou')) return 'CHI';
    if (nm.includes("yan'an") || nm.includes('yanan')) return 'CCP_CHI';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('aden')) return 'UK';
    if (nm.includes('addis') || nm.includes('gondar') || nm.includes('harar') || nm.includes('mogadisc') || nm.includes('asmara')) return 'ITA';
    return getCityOwner(city, 0);
  }
  if (step === 79) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('košice') || nm.includes('kosice') || nm.includes('užhorod') || nm.includes('uzhorod') || nm.includes('komárno') || nm.includes('komarno')) return 'HUN';
    if (nm.includes('chust') || nm.includes('bratislava') || nm.includes('praga') || nm.includes('praha')) return 'CZE';
    if (nm.includes('wien') || nm.includes('vienna')) return 'GER';
    if (nm.includes('antakya')) return 'HAT';
    if (nm.includes('wuhan') || nm.includes('canton') || nm.includes('guangzhou') || nm.includes('qingdao')) return 'JAP';
    if (nm.includes('nanjing') || nm.includes('nanchino')) return 'WJ_CHI';
    if (nm.includes('chongqing') || nm.includes('changsha')) return 'CHI';
    if (nm.includes('castell') || nm.includes('lérida') || nm.includes('lerida') || nm.includes('teruel')) return 'SPA';
    if (nm.includes('barcelona') || nm.includes('barcellona') || nm.includes('tarragona') || nm.includes('madrid') || nm.includes('valencia')) return 'SPR';
    return getCityOwner(city, 2);
  }
  if (step === 80) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('danz') || nm.includes('gda') || nm.includes('memel') || nm.includes('klaip') || nm.includes('praga') || nm.includes('praha') || nm.includes('wars') || nm.includes('krak')) return 'GER';
    if (nm.includes('vilnius') || nm.includes('vilna') || nm.includes('kaunas')) return 'LIT';
    if (nm.includes('tallinn')) return 'EST';
    if (nm.includes('riga')) return 'LAT';
    if (nm.includes('viipuri') || nm.includes('vyborg') || nm.includes('helsinki') || nm.includes('petsamo')) return 'FIN';
    if (nm.includes('nanning') || nm.includes('haikou') || nm.includes('nanchang')) return 'JAP';
    if (nm.includes('changsha') || nm.includes('chongqing')) return 'CHI';
    if (nm.includes('madrid') || nm.includes('barcelona') || nm.includes('barcellona') || nm.includes('valencia')) return 'SPA';
    return getCityOwner(city, 5);
  }
  if (step === 81) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('kor') || nm.includes('gjirokast') || nm.includes('sarand') || nm.includes('pogradec')) return 'GRE';
    if (nm.includes('sidi barrani') || nm.includes('sollum')) return 'EGY';
    if (nm.includes('bardia') || nm.includes('tobruk') || nm.includes('berbera')) return 'ITA';
    if (nm.includes('libreville')) return 'FFL_AEF';
    if (nm.includes('tanger') || nm.includes('tangier')) return 'SPA';
    return getCityOwner(city, 7);
  }
  if (step === 82) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('djibouti') || nm.includes('gibuti')) return 'FFL';
    if (nm.includes('elista')) return 'SOV';
    if (nm.includes('biha')) return 'DFJ';
    if (nm.includes('sirte')) return 'UK';
    return getCityOwner(city, 11);
  }
  if (step === 83) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('kiev') || nm.includes('kyiv') || nm.includes('zhytomyr') || nm.includes('žytomyr') || nm.includes('dnipro') || nm.includes('gomel') || nm.includes('novorossi')) return 'SOV';
    if (nm.includes('beirut')) return 'LBN';
    if (nm.includes('rangoon') || nm.includes('yangon') || nm.includes('mandalay')) return 'BUR';
    if (nm.includes('manila')) return 'PHI';
    if (nm.includes('tarawa')) return 'USA';
    if (nm.includes('jajce')) return 'DFJ';
    if (nm.includes('ortona') || nm.includes('napoli') || nm.includes('naples')) return 'ITA';
    return getCityOwner(city, 13);
  }
  if (step === 84) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('tabriz')) return 'AZR_1945';
    if (nm.includes('saigon') || nm.includes('ho chi minh')) return 'FRA';
    if (nm.includes('batavia') || nm.includes('jakarta') || nm.includes('giacarta')) return 'UK';
    if (nm.includes('yogyakarta') || nm.includes('jogjakarta') || nm.includes('surabaya')) return 'IDN';
    if (nm.includes('belgrad') || nm.includes('beograd')) return 'DFJ';
    if (nm.includes('tanger') || nm.includes('tangier')) return 'TANGER';
    if (nm.includes('taipei')) return 'CHI';
    if (nm.includes('königsberg') || nm.includes('konigsberg') || nm.includes('kaliningrad') || nm.includes('harbin') || nm.includes('mukden') || nm.includes('shenyang') || nm.includes('pyongyang')) return 'SOV';
    return getCityOwner(city, 18);
  }
  if (step === 85) {
    const nm = String(city.name || '').toLowerCase();
    if (nm.includes('tabriz') || nm.includes('mahabad')) return 'IRN';
    if (nm.includes('amman')) return 'JOR';
    if (nm.includes('manila')) return 'PHL';
    if (nm.includes('batavia') || nm.includes('jakarta') || nm.includes('giacarta')) return 'HOL';
    if (nm.includes('yogyakarta') || nm.includes('jogjakarta') || nm.includes('surabaya')) return 'IDN';
    if (nm.includes('haiphong') || nm.includes('saigon') || nm.includes('ho chi minh')) return 'FRA';
    if (nm.includes('hanoi')) return 'VIE';
    if (nm.includes('harbin') || nm.includes("yan'an") || nm.includes('yanan')) return 'CCP_CHI';
    if (nm.includes('mukden') || nm.includes('shenyang') || nm.includes('changchun') || nm.includes('taipei')) return 'CHI';
    if (nm.includes('kaliningrad') || nm.includes('königsberg') || nm.includes('konigsberg')) return 'SOV';
    if (nm.includes('belgrad') || nm.includes('beograd')) return 'DFJ';
    return getCityOwner(city, 18);
  }
  if (city.owners) {
    for (let st = step; st >= 0; st--) {
      if (city.owners[`step${st}`]) return city.owners[`step${st}`];
    }
    if (city.owners.default) return city.owners.default;
  }
  return city.ownerKey || '';
}

// Major historical capitals & strategic cities (Dynamic Historico-Toponymic Database)
export const HISTORICAL_CITIES: HistoricalCity[] = [
  { id: 'berlin', name: 'Berlin', coords: [13.4, 52.52], isCapital: true, ownerKey: 'GER', owners: { default: 'GER', step17: 'SOV', step18: 'ACC', step19: 'ACC', step67: 'BRD' }, historicalNames: { default: 'Berlin (Reichshauptstadt — Deutsches Reich)', step7: 'Berlin (Reichshauptstadt — Patto Tripartito Asse)', step12: 'Berlin (Reichshauptstadt — Emergenza Sconfitta di Kursk & Crisi Italiana)', step17: 'Berlin (Assedio e Battaglia Urbana di Berlino — Bandiera Rossa sul Reichstag / Morte di Hitler)', step18: 'Berlin (Consiglio di Controllo Alleato — Settori Quadripartiti)', step19: 'Berlin (Città Quadripartita — Tensioni Alleati/URSS, 1947)', step21: 'Berlin (Blocco Sovietico di Berlino Ovest & Ponte Aereo Alleato "Luftbrücke" — 24-26 Giugno 1948)', step22: 'Berlin (Scissione Municipale 30 Nov / 5 Dic 1948 · Blocco Sovietico & Ponte Aereo Invernale)', step23: 'Berlin (Blocco di Berlino Revocato 12 Maggio 1949 · Berlino Ovest Associata alla RFT / Berlino Est nella SBZ)', step24: 'Berlin (Berlino Est Capitale della RDT dal 7 Ott 1949 · Berlino Ovest Settori Occidentali / RFT)', step30: 'Berlin (Insurrezione di Berlino Est 17 Giu 1953 Repressa dai Carri Sovietici · Berlino Ovest Settori Occidentali / RFT)', step38: 'Berlin (Muro di Berlino dal 12–13 Ago 1961 · Ost-Berlin Capitale RDT / West-Berlin Enclave Isolata · Checkpoint Charlie Ott 1961)', step49: 'Berlin (Accordo Quadripartito 3 Giu & Firma del Grundlagenvertrag BRD–DDR a Berlino Est il 21 Dic 1972)', step66: 'Berlin (Caduta del Muro di Berlino 9 Nov & Porta di Brandeburgo 22 Dic 1989 · RDT e RFT Ancora Separate)', step67: 'Berlin (Capitale Formale della Germania Riunificata · 3 Ott 1990 · Sede Provv. Bonn)' } },
  { id: 'london', name: 'London', coords: [-0.12, 51.5], isCapital: true, ownerKey: 'UK', historicalNames: { default: 'London (Capital of the British Empire)', step7: 'London (The Blitz / RAF Fighter Command)', step19: 'London (Regno Unito — Governo Attlee & Decolonizzazione)', step28: 'London (Regno Unito — Re Giorgio VI · Ritorno di Winston Churchill 26 Ott 1951)', step29: 'London (Regno Unito — Regina Elisabetta II dal 6 Feb 1952 · Governo Winston Churchill)', step30: 'London (Regno Unito — Incoronazione della Regina Elisabetta II 2 Giu 1953 · Governo Churchill)', step56: 'London (Regno Unito — Governo Conservatore di Margaret Thatcher dal 4 Mag 1979 · Accordi Lancaster House)', step62: 'London (Regno Unito — Accordo Anglo-Irlandese di Hillsborough 15 Nov 1985 · CEE a 10 · Guernsey UK_GG_1985)', step67: 'London (Regno Unito — John Major Primo Ministro dal 28 Nov 1990)' } },
  { id: 'roma', name: 'Roma', coords: [12.49, 41.9], isCapital: (s: number) => s !== 13, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'GER', step14: 'ITA' }, historicalNames: { default: 'Roma (Capitale dell\'Impero — Regno d\'Italia)', step12: 'Roma (Governo Badoglio — "La guerra continua", Trattative Segrete di Cassibile)', step13: 'Roma (Città Aperta Occupata dalla Wehrmacht — Operazione Achse, 10 Settembre 1943)', step14: 'Roma (Capitale d\'Italia Liberata dalla 5ª Armata USA — 4-5 Giugno 1944 / Governo Bonomi)', step17: 'Roma (Capitale del Regno d\'Italia — Governo Bonomi / Vittoria Alleata)', step18: 'Roma (Capitale del Regno d\'Italia — Governo Parri)', step19: 'Roma (Capitale della Repubblica Italiana — Assemblea Costituente & Governo De Gasperi)', step21: 'Roma (Capitale della Repubblica Italiana — Costituzione 1° Gen 1948 & V Governo De Gasperi)', step55: 'Roma (Repubblica Italiana — Omicidio Aldo Moro 9 Mag & Elezione Pres. Sandro Pertini 8 Lug 1978 · VAT Giovanni Paolo II 16 Ott)', step62: 'Roma (Repubblica Italiana — Pres. Francesco Cossiga 3 Lug · Crisi di Sigonella ITA–USA 10–11 Ott 1985 · Gov. Craxi)' } },
  { id: 'brindisi', name: 'Brindisi', coords: [17.94, 40.63], isCapital: (s: number) => s === 13, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'ITA' }, historicalNames: { default: 'Brindisi (Base Navale Basso Adriatico — Regia Marina)', step13: 'Brindisi (Capitale Provvisoria del Regno del Sud — Governo Badoglio & Re Vittorio Emanuele III, 9 Settembre 1943)', step14: 'Brindisi (Base Navale e Logistica Alleata del Basso Adriatico — Regno d\'Italia)', step19: 'Brindisi (Porto Adriatico — Repubblica Italiana)' } },
  { id: 'perugia', name: 'Perugia', coords: [12.39, 43.11], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step14: 'ITA' }, historicalNames: { default: 'Perugia (Capoluogo dell\'Umbria)', step13: 'Perugia (Repubblica Sociale Italiana — Presidio Wehrmacht)', step14: 'Perugia (Liberata dall\'8ª Armata Britannica, 20 Giugno 1944)', step19: 'Perugia (Umbria — Repubblica Italiana)' } },
  { id: 'paris', name: 'Paris', coords: [2.35, 48.85], isCapital: (s: number) => s < 6 || s >= 15, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step15: 'FRA' }, historicalNames: { default: 'Paris (République Française)', step6: 'Paris (Militärbefehlshaber in Frankreich / Zone Occupée)', step15: 'Paris (Capitale de la France Libérée — GPRF & Général Leclerc, 25 Août 1944)', step19: 'Paris (Quatrième République Française — Union Française)', step27: 'Paris (Quatrième République — SHAPE NATO 2 Apr & Firma Trattato CECA 18 Apr 1951)', step29: 'Paris (Quatrième République — PM Antoine Pinay · Trattato CECA in Vigore 23 Lug 1952 & Alta Autorità a Lussemburgo)', step46: 'Paris (Cinquième République — Dimissioni De Gaulle 28 Apr · Pres. Georges Pompidou 15 Giu 1969 · Vertice Aia)', step58: 'Paris (Cinquième République — Elezione & Insediamento di François Mitterrand, Primo Presidente Socialista, 10/21 Mag 1981)' } },
  { id: 'vichy', name: 'Vichy', coords: [3.42, 46.12], isCapital: (s: number) => s >= 6 && s < 15, ownerKey: 'VIC', owners: { default: 'FRA', step6: 'VIC', step11: 'GER', step15: 'FRA' }, historicalNames: { default: 'Vichy (Station thermale — France)', step6: 'Vichy (Capitale de l\'État Français — Pétain)', step11: 'Vichy (Occupazione Wehrmacht — Op. Anton)', step15: 'Vichy (Liberata — Fine de facto del Regime di Vichy, Agosto 1944)' } },
  { id: 'moscow', name: 'Москва - Moskva', coords: [37.61, 55.75], isCapital: true, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'RUS_FED' }, historicalNames: { default: 'Москва - Moskva (Capitale dell\'URSS — Cremlino)', step9: 'Москва - Moskva (Stato d\'Assedio / Controffensiva Invernale dell\'Armata Rossa)', step12: 'Москва - Moskva (Capitale dell\'URSS / Sede della Stavka — Ordine di Controffensiva Generale)', step18: 'Москва - Moskva (Capitale dell\'Unione Sovietica — Potenza Vincitrice)', step29: 'Москва - Moskva (Capitale dell\'URSS — Iosif Stalin ancora alla guida · XIX Congresso PCUS Ott 1952)', step30: 'Москва - Moskva (URSS — Post-Stalin †5 Mar 1953 · Direzione Malenkov–Chruščëv & Caduta di Berija)', step33: 'Москва - Moskva (Capitale URSS · XX Congresso PCUS 25 Feb · Scioglimento Cominform 17 Apr · 15 Repubbliche 16 Lug 1956)', step41: 'Москва - Moskva (Capitale URSS · Destituzione Chruščëv 14 Ott 1964 -> Leonid Brežnev & Aleksej Kosygin)', step49: 'Москва - Moskva (Capitale URSS — Vertice Brežnev–Nixon & Trattati SALT I / ABM, 26 Mag 1972)', step59: 'Москва - Moskva (Capitale URSS — Morte di Leonid Brežnev 10 Nov & Elezione Jurij Andropov 12 Nov 1982)', step60: 'Москва - Moskva (Capitale URSS — Jurij Andropov Vivo Pre-Feb 1984 · KAL 007 & Rotto Tavolo INF / Able Archer 83)', step61: 'Москва - Moskva (Capitale URSS — Morte Andropov 9 Feb & Segretario Gen. PCUS Konstantin Černenko 13 Feb 1984 · Pre-Gorbačëv Mar 1985)', step62: 'Москва - Moskva (Capitale URSS — Ascesa di Michail Gorbačëv 11 Mar · Rinnovo Patto Varsavia 26 Apr · Vertice Ginevra Nov 1985)', step64: 'Москва - Moskva (Capitale URSS — Perestrojka & Glasnost’ · Volo Mathias Rust 28 Mag · Rimozione Eltsin Nov · Firma Trattato INF 8 Dic 1987)', step65: 'Москва - Moskva (Capitale URSS — Trattato INF in Vigore 1° Giu · Congresso Deputati del Popolo 1° Dic · Taglio -500k ONU 7 Dic 1988)', step66: 'Москва - Moskva (Capitale URSS — Ritiro AFG 15 Feb · Congresso Deputati · Dottrina Sinatra & Vertice di Malta 2–3 Dic 1989)', step67: 'Москва - Moskva (URSS — Pres. Gorbačëv 15 Mar · Art. 6 Abolito · RSFSR RUS_SFSR_1954)', step68: 'Moskva / Mosca (Capitale Federazione Russa — Fine URSS 25–26 Dic 1991 · El’cin · P5 ONU · RUS_1991)', step114: "Москва - Moskva (Seconda Città dell'Impero Russo — Capitale a San Pietroburgo)", step115: "Москва - Moskva (Impero Russo — Tricentenario Romanov · PM Kokovtsov · Capitale a San Pietroburgo)" } },
  { id: 'leningrad', name: 'Ленинград - Leningrad', coords: [30.33, 59.93], isCapital: false, ownerKey: 'SOV', historicalNames: { default: 'Ленинград - Leningrad (Polo Navale Baltico — URSS)', step9: 'Ленинград - Leningrad (Città Assediata / Strada della Vita sul Lago Ladoga)', step12: 'Ленинград - Leningrad (Blocco Terrestre Infranto — Operazione Iskra & Corridoio della Vittoria)', step18: 'Ленинград - Leningrad (Città Eroe — Ricostruzione Postbellica URSS)', step114: "Санкт-Петербург - San Pietroburgo (Capitale dell'Impero Russo — Pre-Pietrogrado 31 Ago 1914)", step115: "Санкт-Петербург - San Pietroburgo (Capitale dell'Impero Russo — PM Kokovtsov · Pre-1914)" } },
  { id: 'aralsk', name: 'Аральск - Aralsk', coords: [61.67, 46.80], isCapital: false, ownerKey: 'SOV', historicalNames: { default: "Аральск - Aralsk (Porto Settentrionale sul Mare d'Aral — RSS Kazaka)", step21: "Аральск - Aralsk (Base Logistica d'Aral & Rifornimento Isola Vozroždenija / Aralsk-7, 1948+)", step38: "Аральск - Aralsk (Porto Pesco-Marittimo sul Piccolo Aral · Inizio Ritiro Idrico Post-1960)", step47: "Аральск - Aralsk (Banchine in Abbassamento · Quota Aral +50,8 m s.l.m., 1970–1971)", step50: "Аральск - Aralsk (Porto dell'Aral Settentrionale · Riduzione Flotta Peschereccia a Quota +50,2 m, Dic 1973)" } },
  { id: 'muynak', name: 'Муйнак - Muynak', coords: [59.03, 43.77], isCapital: false, ownerKey: 'SOV', historicalNames: { default: "Муйнак - Muynak (Porto Peschereccio sul Delta dell'Amu Darya — RSSA Karakalpakstan)", step38: "Муйнак - Muynak (Conservificio & Flotta dell'Aral · Prime Secche dalle Derivazioni del Karakum)", step47: "Муйнак - Muynak (Baia Meridionale in Ritiro · Canale Dragato verso il Mare d'Aral, 1970–1971)", step50: "Муйнак - Muynak (Costa in Arretramento dal Porto · Avvio della Crisi Ittica ed Ecologica d'Aral, Dic 1973)" } },
  { id: 'tokyo', name: '東京 - Tokyo', coords: [139.69, 35.68], isCapital: true, ownerKey: 'JAP', historicalNames: { default: '東京 - Tokyo (Dai Nippon Teikoku)', step9: '東京 - Tokyo (Dichiarazione di Guerra USA & UK — Grande Asia Orientale)', step18: '東京 - Tokyo (Occupazione Alleata SCAP — Firma della Resa su USS Missouri, 2 Settembre 1945)', step19: '東京 - Tokyo (Nihon-koku — Costituzione del 1947 & Comando Supremo SCAP)', step27: '東京 - Tokyo (Occupazione SCAP — Gen. Matthew Ridgway · Nessun Trattato di San Francisco fino a Set 1951)', step28: '東京 - Tokyo (Firma Trattato di San Francisco 8 Set 1951 — Ancora Sotto Occupazione Alleata SCAP fino al 28 Apr 1952)', step29: '東京 - Tokyo (Giappone Pienamente Sovrano — Fine Occupazione SCAP & Entrata in Vigore Trattato di San Francisco 28 Apr 1952)', step30: '東京 - Tokyo (Giappone Sovrano — Governo Yoshida · Restituzione delle Isole Amami il 25 Dic 1953)', step65: '東京 - Tokyo (Giappone — Imperatore Hirohito Ancora in Carica · Era Shōwa fino al 7 Gen 1989)', step66: '東京 - Tokyo (Giappone — Imperatore Akihito · Inizio Era Heisei 8 Gen 1989 · PM Toshiki Kaifu)' } },
  { id: 'washington', name: 'Washington', coords: [-77.03, 38.9], isCapital: true, ownerKey: 'USA', historicalNames: { default: 'Washington, D.C. (United States of America)', step9: 'Washington, D.C. (Discorso dell\'Infamia / Arsenal of Democracy)', step19: 'Washington, D.C. (Presidenza Truman — Dottrina Truman & Piano Marshall, 1947)', step22: 'Washington, D.C. (Vittoria Elettorale Truman 2 Nov 1948 & Vigilia Patto Atlantico)', step23: 'Washington, D.C. (Firma del Patto Atlantico NATO — 4 Aprile 1949)', step25: 'Washington, D.C. (Presidenza Truman · Mobilitazione Guerra di Corea & NSC-68, 1950)', step30: 'Washington, D.C. (Presidenza Dwight D. Eisenhower dal 20 Gen 1953 · Armistizio di Corea & Operazione Ajax)', step35: 'Washington, D.C. (Amm. Eisenhower · Istituzione della NASA, 29 Luglio 1958)', step37: 'Washington, D.C. (Bandiera 50★ dal 4 Lug 1960 · Elezione John F. Kennedy 8 Nov 1960)', step38: 'Washington, D.C. (Presidenza John F. Kennedy dal 20 Gen 1961 · Nuova Frontiera & Muro di Berlino)', step39: 'Washington, D.C. (Presidenza J.F. Kennedy · EXCOMM & Crisi dei Missili di Cuba, Ott 1962)', step40: 'Washington, D.C. (Marcia su Washington 28 Ago 1963 · Assassinio JFK → 36° Pres. Lyndon B. Johnson 22 Nov 1963)', step41: 'Washington, D.C. (Presidenza Lyndon B. Johnson · Civil Rights Act 2 Lug · Risoluzione Tonchino 7 Ago · Rielezione 3 Nov 1964)', step45: 'Washington, D.C. (36° Pres. Lyndon B. Johnson Ancora in Carica al 31 Dic 1968 · Stop Rolling Thunder 1° Nov · Nixon Eletto)', step46: 'Washington, D.C. (37° Pres. Richard M. Nixon dal 20 Gen 1969 · Apollo 11 20 Lug & Vietnamizzazione)', step51: 'Washington, D.C. (38° Pres. Gerald R. Ford dal 9 Ago 1974 dopo le Dimissioni di Nixon per Watergate)', step54: 'Washington, D.C. (39° Pres. Jimmy Carter dal 20 Gen 1977 · Trattati Torrijos–Carter sul Canale di Panama 7 Set 1977)', step56: 'Washington, D.C. (39° Pres. Jimmy Carter · Riconoscimento RPC 1° Gen · Taiwan Relations Act 10 Apr · Crisi Ostaggi Iran 4 Nov 1979)', step57: 'Washington, D.C. (39° Pres. Jimmy Carter Ancora in Carica al 31 Dic 1980 · 52 Ostaggi in Iran Pre-20 Gen 1981 · Reagan Eletto 4 Nov)', step58: 'Washington, D.C. (Insediamento del 40° Pres. Ronald Reagan 20 Gen 1981 · Liberazione dei 52 Ostaggi USA in Iran)', step64: 'Washington, D.C. (Amm. Reagan — Firma Trattato INF con Gorbačëv 8 Dic · Operazione Earnest Will nel Golfo Persico 1987)', step65: 'Washington, D.C. (Ronald Reagan Ancora in Carica · George H. W. Bush Eletto 8 Nov · Dialogo USA–OLP 14 Dic 1988)', step66: 'Washington, D.C. (41° Pres. George H. W. Bush dal 20 Gen · Vertice di Malta & Op. Just Cause Panama Dic 1989)' } },
  { id: 'nanjing', name: '南京 - Nanjing', coords: [118.79, 32.06], isCapital: (s: number) => s < 2 || (s >= 6 && s < 18) || (s >= 19 && s < 23), ownerKey: 'CHI', owners: { default: 'CHI', step1: 'JAP', step6: 'WJ_CHI', step18: 'CHI', step23: 'CCP_CHI' }, historicalNames: { default: '南京 - Nanjing (Capitale della Repubblica di Cina)', step1: '南京 - Nanjing (Occupazione dell\'Armata Giapponese)', step6: '南京 - Nanjing (Capitale Governo Riorganizzato di Wang Jingwei)', step18: '南京 - Nanjing (Resa Giapponese di Okamura — Ritorno alla Repubblica di Cina)', step19: '南京 - Nanjing (Capitale Restaurata della Repubblica di Cina — Guerra Civile)', step21: '南京 - Nanjing (Capitale della Repubblica di Cina — Assemblea Nazionale 1948)', step22: '南京 - Nanjing (Capitale ROC Sotto Minaccia di Huaihai al Nord dello Yangtze — 31 Dic 1948)', step23: '南京 - Nanjing (Conquistata dall\'EPL / PCC il 23 Aprile 1949 — Governo ROC Spostato a Guangzhou)', step24: '南京 - Nanjing (Provincia di Jiangsu — Repubblica Popolare Cinese)' } },
  { id: 'chongqing', name: '重庆 - Chongqing', coords: [106.55, 29.56], isCapital: (s: number) => s >= 2 && s < 19, ownerKey: 'CHI', owners: { default: 'CHI', step24: 'CCP_CHI' }, historicalNames: { default: '重庆 - Chongqing (Sichuan — Repubblica di Cina)', step2: '重庆 - Chongqing (Capitale di Guerra Nazionalista / Peidu Chiang Kai-shek)', step18: '重庆 - Chongqing (Negoziati di Pace KMT-PCC post-Resa Giapponese)', step19: '重庆 - Chongqing (Sichuan — Repubblica di Cina)', step21: '重庆 - Chongqing (Retrovia Nazionalista del Sichuan — Guerra Civile, 1948)', step23: '重庆 - Chongqing (Roccaforte Occidentale ROC nel Sichuan — Giugno 1949)', step24: '重庆 - Chongqing (Conquistata dall\'EPL il 30 Novembre 1949 — Repubblica Popolare Cinese)' } },
  { id: 'beiping', name: '北平 - Beiping', coords: [116.4, 39.9], isCapital: (s: number) => s >= 24, ownerKey: 'CHI', owners: { default: 'CHI', step2: 'JAP', step18: 'CHI', step23: 'CCP_CHI' }, historicalNames: { default: '北平 - Beiping (Repubblica di Cina — Nazionalisti)', step2: '北京 - Beijing (Governo Provvisorio Cinese / Impero Giapponese)', step6: '北京 - Beijing (Governo Riorganizzato di Wang Jingwei)', step18: '北平 - Beiping (Riconquista Nazionalista KMT — Settembre 1945)', step19: '北平 - Beiping (Roccaforte Nazionalista del Nord — Guerra Civile Cinese)', step21: '北平 - Beiping (QG Fu Zuoyi — Isolamento delle Ferrovie della Cina Settentrionale, 1948)', step22: '北平 - Beiping (Sacca ROC Strettamente Accerchiata nella Campagna di Pingjin — 31 Dic 1948)', step23: '北平 - Beiping (Resa Pacifica di Fu Zuoyi & Ingresso EPL / PCC — 31 Gennaio 1949)', step24: '北京 - Beijing (Capitale della Repubblica Popolare Cinese — Proclamata da Mao Zedong il 1° Ottobre 1949)', step49: '北京 - Beijing (Capitale RPC — Visita di Richard Nixon & Comunicato di Shanghai, 21–28 Feb 1972)', step55: '北京 - Beijing (Capitale RPC — III Plenum PCC 18–22 Dic 1978 & Riforma e Apertura di Deng Xiaoping · Pre-Riconoscimento USA 1° Gen 1979)', step56: '北京 - Beijing (Capitale RPC — Relazioni USA–RPC 1° Gen & Conflitto Sino-Vietnamita Feb–Mar 1979 · Deng Xiaoping)', step64: '北京 - Beijing (Capitale RPC — XIII Congresso PCC Ott–Nov 1987 · Zhao Ziyang Segretario Gen. & Li Peng Premier f.f.)', step65: '北京 - Beijing (Capitale RPC — Deng Xiaoping & Zhao Ziyang · Scontro Navale Spratly 14 Mar 1988 · Pre-Tienanmen 1989)', step66: '北京 - Beijing (Capitale RPC — Repressione Piazza Tienanmen 3–4 Giu · Jiang Zemin Segr. Gen. PCC 1989)', step114: '北京 - Pechino (Capitale Repubblica di Cina — Yuan Shikai · 5 Colori)', step115: '北京 - Pechino (Capitale Repubblica di Cina — Yuan Shikai · KMT Fuorilegge Nov 1913)' } },
  { id: 'kyzyl', name: 'Кызыл - Kyzyl', coords: [94.44, 51.72], isCapital: true, ownerKey: 'TUV', owners: { default: 'TUV', step16: 'SOV' }, historicalNames: { default: 'Кызыл - Kyzyl (Capitale della Repubblica Popolare di Tannu Tuva)', step16: 'Кызыл - Kyzyl (Oblast\' Autonoma di Tuva — Annessa alla RSFSR / URSS, Ottobre 1944)', step114: "Белоцарск - Belotsarsk / Urjanchaj (Protettorato dell'Impero Russo — 17 Apr 1914)", step115: 'Urjanchaj / Tuva (Pre-Protettorato Russo Apr 1914 — Autonomia Locale)' } },
  { id: 'ghulja', name: 'غۇلجا - Ghulja (Yining)', coords: [81.33, 43.91], isCapital: (s: number) => s >= 16 && s < 24, ownerKey: 'ETR', owners: { default: 'XIN', step14: 'CHI', step16: 'ETR', step24: 'CCP_CHI' }, historicalNames: { default: '伊寧 - Yining / Ghulja (Ili — Xinjiang / Sheng Shicai)', step14: '伊寧 - Yining (Distretto dell\'Ili — Repubblica di Cina)', step16: 'غۇلجا - Ghulja (Capitale della Seconda Repubblica del Turkestan Orientale — Nov 1944)', step18: 'غۇلجا - Ghulja (Seconda Repubblica del Turkestan Orientale — Fronte del Manas)', step19: 'غۇلجا - Ghulja (Seconda Repubblica del Turkestan Orientale / Tre Distretti — Ehmetjan Qasimi, 1947)', step21: 'غۇلجا - Ghulja (Seconda Repubblica del Turkestan Orientale — Autonomia dell\'Ili, 1948)', step24: '伊寧 - Yining / Ghulja (Tre Distretti dell\'Ili Integrati nello Xinjiang — Repubblica Popolare Cinese, Sett 1949)' } },
  { id: 'urumqi', name: 'ئۈرۈمچی - Dihua (Ürümqi)', coords: [87.61, 43.82], isCapital: false, ownerKey: 'XIN', owners: { default: 'XIN', step14: 'CHI', step24: 'CCP_CHI' }, historicalNames: { default: '迪化 - Dihua / Ürümqi (Xinjiang — Sheng Shicai)', step14: '迪化 - Dihua / Ürümqi (Governo Provinciale KMT dello Xinjiang)', step19: '迪化 - Dihua / Ürümqi (Presidio Nazionalista KMT — Crisi Coalizione con 2ª ETR, 1947)', step21: '迪化 - Dihua / Ürümqi (Presidio KMT / Rotte per il Corridoio dello Hexi, 1948)', step24: '迪化 - Dihua / Ürümqi (Resa Pacifica di Burhan Shahidi & Tao Zhiyue alla RPC — 25–26 Settembre 1949)' } },
  { id: 'singapore', name: 'Singapore', coords: [103.82, 1.29], isCapital: (s: number) => s >= 42, ownerKey: 'UK', owners: { default: 'UK', step10: 'JAP', step18: 'UK', step40: 'MAL', step42: 'SGP' }, historicalNames: { default: 'Singapore (Straits Settlements — Impero Britannico)', step9: 'Singapore (Fortezza Navale Britannica sotto Assedio)', step10: '昭南島 - Shōnan-tō (Occupazione Militare Impero Giapponese)', step18: 'Singapore (Resa Giapponese al SEAC — Amministrazione Militare Britannica BMA, 12 Settembre 1945)', step19: 'Singapore (Colonia della Corona Britannica — British Far East Command)', step21: 'Singapore (Colonia della Corona Britannica — Stato d\'Emergenza Malese, Giugno 1948)', step40: 'Singapore (Stato Federato della Malaysia — 16 Settembre 1963 · PM Lee Kuan Yew)', step42: 'Singapore (Capitale della Repubblica di Singapore Indipendente — 9 Agosto 1965 · Pres. Yusof bin Ishak · PM Lee Kuan Yew)' } },
  { id: 'manila', name: 'Manila', coords: [120.98, 14.6], isCapital: true, ownerKey: 'USA', owners: { default: 'USA', step10: 'JAP', step17: 'USA', step19: 'PHL' }, historicalNames: { default: 'Manila (Commonwealth of the Philippines / USAFFE HQ)', step9: 'Manila (Open City, 26 Dicembre 1941)', step10: 'Manila (Occupazione 14ª Armata Giapponese / Repubblica Filippina di Laurel)', step17: 'Manila (Liberata dalle Forze Statunitensi e Filippine — Battaglia Urbana di Manila, Febbraio-Marzo 1945)', step19: 'Manila (Capitale della Repubblica delle Filippine — Indipendenza del 4 Luglio 1946)', step49: 'Manila (Capitale Filippine — Legge Marziale di Ferdinand Marcos · Proclama 1081 del 21–23 Set 1972)', step62: 'Manila (Capitale Filippine — Bandiera Azzurro Chiaro EO 1010 PHL_1985 25 Feb · Elezioni Anticipate Marcos Pre-EDSA 1986)', step63: 'Manila (Capitale Filippine — Rivoluzione People Power / EDSA 25 Feb · Pres. Corazon Aquino · Blu Navy PHL_1986)' } },
  { id: 'hong_kong', name: 'Hong Kong', coords: [114.16, 22.28], isCapital: true, ownerKey: 'UK', owners: { default: 'UK', step9: 'JAP', step18: 'UK' }, historicalNames: { default: 'Hong Kong (Colonia della Corona Britannica)', step9: '香港 - Shōkō (Occupazione Militare Giapponese)', step18: 'Hong Kong (Ripristino Sovranità Britannica — Amm. Harcourt, 30 Agosto 1945)', step19: 'Hong Kong (Crown Colony of Hong Kong — Gov. Sir Alexander Grantham)', step61: 'Hong Kong (Colonia Britannica · Dichiarazione Congiunta Sino-Britannica 19 Dic 1984 · Ritorno RPC fissato al 1° Lug 1997)' } },
  { id: 'fort_bayard', name: 'Fort-Bayard / Zhanjiang', coords: [110.36, 21.20], isCapital: false, ownerKey: 'F_IND', owners: { default: 'F_IND', step7: 'VIC_IND', step12: 'JAP', step18: 'CHI', step24: 'CCP_CHI' }, historicalNames: { default: 'Fort-Bayard (Capoluogo di Kouang-Tchéou-Wan — Indocina Francese · Affitto 1898–1945)', step7: 'Fort-Bayard (Kouang-Tchéou-Wan — Indocina di Vichy · Porto Franco Neutrale fino a Feb 1943)', step12: 'Fort-Bayard / 湛江 (Occupazione Militare Giapponese 16–21 Feb 1943 · Amm. Civile Vichy)', step17: 'Fort-Bayard / 湛江 (Controllo Militare Diretto Giapponese — Post-Colpo di Mano 9–10 Mar 1945)', step18: '湛江 - Zhanjiang (Restituita dalla Francia alla Repubblica di Cina — Convenzione di Chongqing 18 Ago 1945)', step24: '湛江 - Zhanjiang (Presa dal PLA 19 Dic 1949 · Base Flotta del Mare del Sud PLAN)' } },
  { id: 'batavia', name: 'Batavia', coords: [106.85, -6.21], isCapital: true, ownerKey: 'HOL', owners: { default: 'HOL', step10: 'JAP', step18: 'IDN', step19: 'HOL', step24: 'IDN' }, historicalNames: { default: 'Batavia (Capitale Nederlands-Indië)', step9: 'Batavia (Quartier Generale KNIL / Mobilitazione)', step10: 'Jakarta (Gunseikanbu — 16ª Armata Giapponese)', step18: 'Jakarta (Proclamazione d\'Indipendenza dell\'Indonesia — Sukarno & Hatta, 17 Agosto 1945)', step19: 'Batavia (Enclave Olandese dopo Operatie Product / Negoziati ONU)', step21: 'Batavia (Capitale Federale Nederlands-Indië / Accordo di Renville & Stato di Pasundan, 1948)', step22: 'Batavia (Sede Comando Olandese di Operatie Kraai — Offensiva del 19 Dicembre 1948)', step23: 'Batavia (Governo Federale Provvisorio Olandese & Preparativi Tavola Rotonda — Giu 1949)', step24: 'Jakarta (Capitale Sovrana degli Stati Uniti d\'Indonesia / RIS — Trasferimento Sovranità 27 Dicembre 1949)', step25: 'Jakarta (Capitale Federale RIS — Centralizzazione di Giava e Borneo negli Stati Uniti d\'Indonesia, Giu 1950)', step26: 'Jakarta (Capitale dello Stato Unitario della Repubblica d\'Indonesia — 17 Agosto 1950 · PM Mohammad Natsir)', step27: 'Jakarta (Repubblica d\'Indonesia — Stato Unitario · PM Sukiman · Ambon e Buru Consolidate, RMS su Seram, Giu 1951)', step34: 'Jakarta (Capitale Repubblica d\'Indonesia — Legge Marziale 14 Mar 1957, Democrazia Guidata & Sequestro Imprese Olandesi Dic 1957)', step35: 'Jakarta (Repubblica d\'Indonesia — Controffensiva TNI Vittoriosa contro PRRI/Permesta a Sumatra e Manado, Mag–Giu 1958)' } },
  { id: 'rangoon', name: 'Rangoon', coords: [96.16, 16.84], isCapital: true, ownerKey: 'UK', owners: { default: 'UK', step10: 'JAP', step17: 'UK', step21: 'BUR' }, historicalNames: { default: 'Rangoon (Capitale della Birmania Britannica)', step9: 'Rangoon (Capolinea Burma Road — Attacchi Aerei Giapponesi)', step10: 'ရန်ကုန် - Yangon (Occupazione 15ª Armata Giapponese / Stato di Birmania)', step17: 'Rangoon (14ª Armata Britannica alle Porte della Città — Operazione Dracula, Maggio 1945)', step18: 'Rangoon (British Crown Colony of Burma — Amministrazione SEAC / Dorman-Smith)', step19: 'Rangoon (Birmania Britannica in Transizione — Governo Provvisorio di U Nu)', step21: 'Yangon / Rangoon (Capitale dell\'Unione della Birmania Indipendente — 4 Gennaio 1948)', step35: 'Yangon / Rangoon (Unione della Birmania — Governo Militare "Caretaker" del Gen. Ne Win dal 28 Ottobre 1958)', step39: 'Yangon / Rangoon (Capitale dell\'Unione della Birmania — Colpo di Stato Militare Gen. Ne Win 2 Mar 1962 & Consiglio Rivoluzionario)', step51: 'Yangon / Rangoon (Capitale Repubblica Socialista dell\'Unione della Birmania — Costituzione 3 Gen / 2 Mar 1974 · BUR_1974)', step65: 'Rangoon (Capitale Unione della Birmania — Rivolta 8888 & Golpe SLORC Gen. Saw Maung 18 Set 1988 · BUR_1974 · Pre-Myanmar 1989)', step66: 'Yangon (Capitale Unione di Myanmar — Rinominata il 18 Giu 1989 da Rangoon · SLORC Gen. Saw Maung · BUR_1974)' } },
  { id: 'bangkok', name: 'กรุงเทพฯ - Bangkok', coords: [100.5, 13.75], isCapital: true, ownerKey: 'SIA', historicalNames: { default: 'กรุงเทพฯ - Bangkok (Regno del Siam)', step0: 'กรุงเทพฯ - Bangkok (Regno del Siam — Reggenza per Re Ananda Mahidol)', step5: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Ratcha-anachak Thai)', step8: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Guerra Franco-Thailandese)', step9: 'กรุงเทพฯ - Bangkok (Alleanza con il Giappone / Maresciallo Phibunsongkhram)', step18: 'กรุงเทพฯ - Bangkok (Governo di Pace Seri Thai — Pridi Banomyong / Seni Pramoj)', step19: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Re Bhumibol Adulyadej Rama IX & ONU)', step20: 'กรุงเทพฯ - Bangkok (Post-Golpe Militare 8 Nov 1947 — Khana Ratthaprahan)', step21: 'กรุงเทพฯ - Bangkok (Ritorno di Plaek Phibunsongkhram — Apr 1948)', step22: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Regime Phibunsongkhram · Dic 1948)', step35: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Colpo di Stato Militare del Maresciallo Sarit Thanarat, 20 Ottobre 1958)', step48: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Autogolpe Militare del Maresciallo Thanom Kittikachorn · 17 Nov 1971 · Sciolto il Parlamento)', step50: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Rivolta Studentesca 14–16 Ott 1973 · Governo Civile PM Sanya Dharmasakti)', step53: 'กรุงเทพฯ - Bangkok (Regno di Thailandia — Golpe Militare 6 Ott 1976 · Amm. Sangad Chaloryu / PM Tanin Kraivixien)' } },
  { id: 'chiang_mai', name: 'เชียงใหม่ - Chiang Mai', coords: [98.98, 18.79], isCapital: false, ownerKey: 'SIA', historicalNames: { default: 'เชียงใหม่ - Chiang Mai (Nord del Siam / Lanna)', step5: 'เชียงใหม่ - Chiang Mai (Thailandia Settentrionale)', step9: 'เชียงใหม่ - Chiang Mai (Retrovia Armata Phayap — Campagna dello Shan)', step18: 'เชียงใหม่ - Chiang Mai (Thailandia Settentrionale — Dopoguerra)' } },
  { id: 'kanchanaburi', name: 'กาญจนบุรี - Kanchanaburi', coords: [99.53, 14.02], isCapital: false, ownerKey: 'SIA', historicalNames: { default: 'กาญจนบุรี - Kanchanaburi (Frontiera Occidentale Siam)', step5: 'กาญจนบุรี - Kanchanaburi (Frontiera Occidentale Thailandia)', step10: 'กาญจนบุรี - Kanchanaburi (Snodo della Ferrovia Thailandia–Birmania · 1942–45)', step18: 'กาญจนบุรี - Kanchanaburi (Liberazione Campi POW SEAC · 1945)' } },
  { id: 'saigon', name: 'Saigon', coords: [106.66, 10.76], isCapital: (s: number) => s >= 23 && s < 53, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step9: 'JAP', step18: 'FRA', step23: 'SVN', step53: 'VIE' }, historicalNames: { default: 'Saigon (Capitale della Cocincina — Indocina Francese)', step7: 'Saigon (Vichy / FNEO)', step9: 'Saigon (Presidio 22ª Flottiglia Aerea Impero Giapponese)', step18: 'Saigon (Ritorno Francese & Resa della 38ª Armata Giapponese — Settembre 1945)', step19: 'Saigon (Repubblica Autonoma di Cocincina — Presidio CEFEO / Unione Francese)', step21: 'Saigon (Governo Centrale Provvisorio del Vietnam — Accordi della Baia di Hạ Long, 5 Giugno 1948)', step22: 'Saigon (Alto Commissario Léon Pignon & Governo Provvisorio Nguyễn Văn Xuân — Dicembre 1948)', step23: 'Saigon (Capitale dello Stato del Vietnam di Bảo Đại — 14 Giugno 1949 · Unione Francese)', step24: 'Saigon (Capitale dello Stato del Vietnam — Trasferimento Competenze Interne 30 Dic 1949 · Unione Francese)', step25: 'Saigon (Capitale Stato del Vietnam — Riconoscimento USA/UK, PM Trần Văn Hữu & Aiuti MAAG, Giu 1950)', step26: 'Saigon (Capitale Stato del Vietnam — Accordi di Pau Nov–Dic 1950 & Comando Gen. Jean de Lattre de Tassigny)', step27: 'Saigon (Capitale Stato del Vietnam — Unione Francese · Consolidamento Linea de Lattre, Giu 1951)', step31: 'Saigon (Capitale dello Stato del Vietnam a Sud del 17° Parallelo — Capo di Stato Bảo Đại & PM Ngô Đình Diệm dal 7 Lug 1954 · Pre-Repubblica Ott 1955)', step32: 'Saigon (Capitale della Repubblica del Vietnam / Việt Nam Cộng hòa — Battaglia contro i Bình Xuyên & Proclamazione Presidenza Ngô Đình Diệm 26 Ott 1955)', step37: 'Saigon (Capitale Repubblica del Vietnam — Fallito Golpe 11 Nov 1960 & Nascita FNL / Viet Cong a Tây Ninh 20 Dic 1960)', step40: 'Saigon (Repubblica del Vietnam — Giunta Militare Gen. Dương Văn Minh dopo il Golpe 1–2 Nov 1963 & Uccisione di Ngô Đình Diệm)', step41: 'Saigon (Capitale Vietnam del Sud — Golpe Gen. Nguyễn Khánh 30 Gen & Crisi Post-Bình Giã Dic 1964)', step47: 'Saigon (Capitale Repubblica del Vietnam — Vietnamizzazione · Ritiro USA a ~334.600 Uomini · Incursione Cambogia 1970)', step49: 'Saigon (Capitale Repubblica del Vietnam — Post-Offensiva di Pasqua · Truppe USA a ~24.200 · Pre-Accordi Parigi Dic 1972)', step50: 'Saigon (Capitale Repubblica del Vietnam — Post-Accordi di Parigi 27 Gen & Ritiro Totale USA 29 Mar 1973 · Pelle di Leopardo)', step52: 'Città di Ho Chi Minh / Saigon (Governo Rivoluzionario Provvisorio GRP · Caduta 30 Apr 1975 · Pre-Riunificazione Lug 1976 · SVN_1975)', step53: 'Città di Ho Chi Minh (Repubblica Socialista del Vietnam Riunificata · Ridenominazione Ufficiale 2 Lug 1976 · VIE_1955)' } },
  { id: 'hanoi', name: 'Hanoi', coords: [105.85, 21.03], isCapital: (s: number) => s < 23 || s >= 31, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step7: 'JAP', step18: 'VIE', step19: 'FRA', step23: 'SVN', step31: 'VIE' }, historicalNames: { default: 'Hanoi (Capitale dell\'Indocina Francese)', step7: 'Hanoi (Occupazione Militare Giapponese del Tonchino)', step18: 'Hà Nội (Proclamazione RDV — Hồ Chí Minh a Piazza Ba Đình, 2 Settembre 1945)', step19: 'Hà Nội (Presidio Francese CEFEO dopo la Battaglia di Hanoi — Guerra d\'Indocina)', step21: 'Hà Nội (Caposaldo Francese CEFEO nel Tonchino — Prima Guerra d\'Indocina, 1948)', step22: 'Hà Nội (Perno Settentrionale CEFEO · Delta del Fiume Rosso & Retrovia RC4 — Dicembre 1948)', step23: 'Hà Nội (Metropoli del Tonchino — Stato del Vietnam & Presidio CEFEO, Giu 1949)', step24: 'Hà Nội (Presidio CEFEO / Stato del Vietnam · Operazione Anthracite nel Delta mentre l\'EPL Raggiunge la Frontiera del Tonchino, Dic 1949)', step25: 'Hà Nội (Presidio CEFEO & Stato del Vietnam · Difesa del Delta & Retrovia RC4 dopo Đông Khê, Giu 1950)', step26: 'Hà Nội (Caposaldo della Linea Fortificata de Lattre nel Tonchino — Comando Gen. de Lattre dal 17 Dic 1950 dopo la Perdita della RC4)', step27: 'Hà Nội (Delta Consolidato — Linea de Lattre Vittoriosa a Vĩnh Yên, Mạo Khê & Fiume Đáy, Giu 1951)', step28: 'Hà Nội (Linea de Lattre & Offensiva Franco-Vietnamita su Hòa Bình e il Fiume Nero, 14 Nov – 31 Dic 1951)', step29: 'Hà Nội (Linea de Lattre nel Delta · Dopo Sgombero di Hòa Bình Feb 1952 & Difesa di Nà Sản; Điện Biên Phủ al Việt Minh)', step30: 'Hà Nội (Linea de Lattre nel Delta · Evacuazione Nà Sản & Lai Châu; Operazione Castor Riconquista Điện Biên Phủ)', step31: 'Hà Nội (Capitale della Repubblica Democratica del Vietnam / Vietnam del Nord — Ingresso Esercito Popolare 9–10 Ott 1954 · Hồ Chí Minh)', step32: 'Hà Nội (Capitale della Repubblica Democratica del Vietnam — Controllo Totale del Nord dopo Hải Phòng 16 Mag & Nuova Bandiera 30 Nov 1955)', step41: 'Hà Nội (Capitale Vietnam del Nord — Golfo del Tonchino & Operazione Pierce Arrow Ago 1964)', step46: 'Hà Nội (Capitale RDV — Morte di Hồ Chí Minh 2 Set 1969 · Direzione Lê Duẩn / Tôn Đức Thắng)', step49: 'Hà Nội (Capitale RDV — Bombardamenti USA Operazione Linebacker II 18–29 Dic 1972 · Offensiva di Pasqua)', step53: 'Hà Nội (Capitale della Repubblica Socialista del Vietnam Riunificata · 2 Lug 1976 · Tôn Đức Thắng & Phạm Văn Đồng)', step56: 'Hà Nội (Capitale Repubblica Socialista del Vietnam — Post-Guerra Sino-Vietnamita Feb–Mar 1979 & Presidio RPK Cambogia)', step63: 'Hà Nội (Capitale Repubblica Socialista del Vietnam — VI Congresso PCV Dic 1986 · Riforme Đổi Mới & Nguyễn Văn Linh)' } },
  { id: 'keijo', name: '京城 - Keijō', coords: [126.97, 37.56], isCapital: (s: number) => s < 25 || s >= 26, ownerKey: 'JAP', owners: { default: 'JAP', step18: 'USA', step22: 'ROK', step25: 'PRK', step26: 'ROK' }, historicalNames: { default: '京城 - Keijō (Chōsen Sōtokufu / Governatorato Generale di Corea)', step18: '서울 - Seoul (Governo Militare Statunitense USAMGIK — Settembre 1945)', step19: '서울 - Seoul (Corea del Sud — Amministrazione USAMGIK a Sud del 38° Parallelo)', step21: '서울 - Seoul (Elezioni Assemblea Costituente sotto Supervisione ONU — Maggio 1948)', step22: '서울 - Seoul (Capitale della Repubblica di Corea — Syngman Rhee, 15 Agosto 1948)', step25: '서울 - Seoul (Occupata dall\'Armata Popolare Coreana il 28 Giugno 1950 — Fronte sul Fiume Han)', step26: '서울 - Seoul (Ancora sotto Controllo ROK / Comando ONU UNC — Fronte sul Fiume Imjin alla Vigilia dell\'Offensiva di Capodanno)', step27: '서울 - Seoul (100% ROK-UNC dal 15 Mar 1951 · Fronte sulla Linea Kansas/Wyoming oltre il 38° Parallelo)', step28: '서울 - Seoul (100% ROK-UNC · Linea Jamestown & Linea di Demarcazione Militare di Panmunjom del 27 Nov 1951)', step29: '서울 - Seoul (100% ROK-UNC · Guerra di Trincea 1952 lungo la MDL · Nessun Armistizio fino a Lug 1953)', step30: '서울 - Seoul (Capitale ROK — Armistizio di Panmunjom 27 Lug 1953 & Trattato di Difesa USA–ROK 1° Ott)', step37: '서울 - Seoul (Seconda Repubblica di Corea — Rivoluzione d\'Aprile 1960 · Pres. Yun Posun & PM Chang Myon)', step38: '서울 - Seoul (Repubblica di Corea — Giunta Militare SCNR del Gen. Park Chung-hee dal 16 Mag 1961)', step40: '서울 - Seoul (Terza Repubblica di Corea — Insediamento Pres. Park Chung-hee 17 Dic 1963)', step49: '서울 - Seoul (Quarta Repubblica Yushin — Legge Marziale 17 Ott & Costituzione Yushin 27 Dic 1972 · Park Chung-hee)', step56: '서울 - Seoul (Repubblica di Corea — Assassinio Park Chung-hee 26 Ott & Golpe 12.12 Gen. Chun Doo-hwan 12 Dic 1979)', step57: '서울 - Seoul (Quinta Repubblica di Corea — Repressione di Gwangju Mag & Pres. Chun Doo-hwan dal 1° Set 1980 · Costituzione 27 Ott)', step61: '서울 - Seoul (Quinta Repubblica di Corea — Taegeukgi Standardizzato ROK_1984 21 Feb 1984 · Pres. Chun Doo-hwan)', step64: '서울 - Seoul (Corea del Sud — Lotta Democratica di Giugno & Elezioni 16 Dic 1987 vinte da Roh Tae-woo · Chun Doo-hwan in carica al 31 Dic)', step65: '서울 - Seoul (Corea del Sud — Sesta Repubblica Pres. Roh Tae-woo 25 Feb · XXIV Giochi Olimpici Set 1988)' } },
  { id: 'hsinking', name: '新京 - Hsinking', coords: [125.32, 43.88], isCapital: true, ownerKey: 'MAN', owners: { default: 'MAN', step18: 'SOV', step19: 'CHI', step22: 'CCP_CHI' }, historicalNames: { default: '新京 - Hsinking (Capitale Imperiale del Manchukuo)', step18: '長春 - Changchun (Occupazione Sovietica della Manciuria — Resa dell\'Armata del Kwantung)', step19: '長春 - Changchun (Presidio Nazionalista KMT Assediato dall\'EPL — Guerra Civile Cinese)', step21: '長春 - Changchun (Guarnigione KMT sotto Stretto Assedio dell\'EPL di Lin Biao — Estate 1948)', step22: '長春 - Changchun (Liberata dall\'EPL nella Campagna di Liaoshen — Capitolazione KMT 19 Ott 1948)' } },
  { id: 'dairen', name: '大連 - Dairen (Dalian)', coords: [121.62, 38.92], isCapital: false, ownerKey: 'JAP', owners: { default: 'JAP', step18: 'SOV', step32: 'CCP_CHI' }, historicalNames: { default: '大連 - Dairen / Dalian (Sede del Governo del Kwantung & Polo Commerciale Mantetsu)', step16: '大連 - Dairen (Porto Commerciale del Kwantung — Impero Giapponese)', step18: 'Дальний - Dalian (Amministrazione & Controllo Navale Sovietico — Trattato Sino-Sovietico 1945)', step21: 'Дальний - Dalian (Porto Libero sotto Amministrazione Sovietica — Supporto Logistico EPL, 1948)', step24: 'Дальний / 大连 - Dalian (Trattato Sino-Sovietico 14 Feb 1950 · Transizione Amministrazione Civile RPC & Presidio Navale URSS)', step29: 'Дальний - Dalian (Guarnigione Navale URSS Fino al 1955 · Ferrovia di Changchun Restituita alla RPC il 31 Dic 1952)', step31: 'Дальний / 大连 - Dalian (Accordo Pechino 12 Ott 1954 · Evacuazione Sovietica Programmata entro Mag 1955)', step32: '大连 - Dalian (100% Repubblica Popolare Cinese — Ritiro Completo Guarnigione Navale URSS, Maggio 1955)' } },
  { id: 'ryojun', name: '旅順 - Ryojun (Port Arthur)', coords: [121.26, 38.81], isCapital: false, ownerKey: 'JAP', owners: { default: 'JAP', step18: 'SOV', step32: 'CCP_CHI' }, historicalNames: { default: '旅順 - Ryojun / Port Arthur (Base Navale Ryojun Yōkōbu & Fortezza di Liaodong)', step9: '旅順 - Ryojun / Port Arthur (Distretto Navale di Guardia Ryojun Keibifu — 20 Nov 1941)', step16: '旅順 - Ryojun (Roccaforte Navale del Kwantung — Impero Giapponese)', step18: 'Порт-Артур - Port Arthur (Base Navale Sovietica della Flotta del Pacifico — Accordo di Yalta)', step21: 'Порт-Артур - Port Arthur / Lüshun (Base Navale Sovietica Flotta del Pacifico — Accordo 30 Anni)', step24: 'Порт-Артур - Port Arthur / Lüshunkou (Trattato Sino-Sovietico 14 Feb 1950 — Base Navale Congiunta fino al 1952)', step29: 'Порт-Артур - Port Arthur / Lüshunkou (Base Navale & Guarnigione URSS confermata Set 1952 fino al 1955)', step31: 'Порт-Артур - Port Arthur / Lüshunkou (Accordo di Pechino 12 Ott 1954 · Ancora Guarnigione URSS fino a Mag 1955)', step32: '旅顺 - Lüshunkou / Port Arthur (100% Repubblica Popolare Cinese — Restituzione Base Navale dall\'URSS alla RPC, 24–26 Maggio 1955)' } },
  { id: 'wuhan', name: '武汉 - Wuhan', coords: [114.3, 30.59], isCapital: false, ownerKey: 'CHI', owners: { default: 'CHI', step2: 'JAP', step18: 'CHI', step23: 'CCP_CHI' }, historicalNames: { default: '武汉 - Wuhan (Hubei — Repubblica di Cina)', step2: '武汉 - Wuhan (Presidio Militare Impero Giapponese)', step18: '武汉 - Wuhan (Ritorno alla Repubblica di Cina — Resa della 6ª Armata d\'Area Giapponese)', step21: '武汉 - Wuhan (Caposaldo Strategico KMT sul Fiume Azzurro — Comando Bai Chongxi, 1948)', step23: '武汉 - Wuhan (Conquistata dall\'EPL / PCC il 16–17 Maggio 1949)' } },
  { id: 'hiroshima', name: '広島 - Hiroshima', coords: [132.45, 34.38], isCapital: false, ownerKey: 'JAP', historicalNames: { default: '広島 - Hiroshima (Polo Militare Esercito & Base Navale Kure)', step18: '広島 - Hiroshima (Devastazione Atomica 6 Agosto 1945 — Occupazione Alleata BCOF/SCAP)', step19: '広島 - Hiroshima (Ricostruzione Postbellica — Nihon-koku / SCAP)' } },
  { id: 'rabaul', name: 'Rabaul', coords: [152.18, -4.2], isCapital: false, ownerKey: 'AUS', owners: { default: 'AUS', step10: 'JAP', step18: 'AUS' }, historicalNames: { default: 'Rabaul (Territory of New Guinea — Mandato Australiano)', step10: 'ラバウル - Rabaul (Roccaforte Navale & Aerea Flotta Combinata Giapponese)', step12: 'ラバウル - Rabaul (Fortezza Nipponica Isolata dall\'Operazione Cartwheel)', step18: 'Rabaul (Resa dell\'8ª Armata Imamura sull\'HMS Glory — 6 Settembre 1945)', step19: 'Rabaul (Territory of Papua-New Guinea — Amministrazione Civile Australiana)' } },
  { id: 'guadalcanal', name: 'Guadalcanal', coords: [160.05, -9.43], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step10: 'USA', step18: 'UK' }, historicalNames: { default: 'Guadalcanal (British Solomon Islands Protectorate)', step10: 'Guadalcanal (Sbarco 1st Marine Division USA / Henderson Field)', step11: 'Guadalcanal (Vittoria Aeronavale USA / Consolidamento Perimetro)', step18: 'Honiara / Guadalcanal (Protettorato Britannico delle Salomone Restaurato)', step19: 'Honiara / Guadalcanal (Nuova Capitale del British Solomon Islands Protectorate)' } },
  { id: 'munda', name: 'Munda', coords: [157.26, -8.33], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step10: 'JAP', step12: 'USA', step18: 'UK' }, historicalNames: { default: 'Munda (New Georgia — Solomon Islands)', step10: 'Munda (Aerodromo Militare Giapponese)', step12: 'Munda (Operazione Cartwheel — Assalto 43ª Divisione USA)', step13: 'Munda (Base Aerea Alleata — Presa della Nuova Georgia e Isolamento di Kolombangara, Settembre 1943)', step18: 'Munda (Nuova Georgia — British Solomon Islands Protectorate)' } },
  { id: 'buna', name: 'Buna-Gona', coords: [148.40, -8.66], isCapital: false, ownerKey: 'AUS', owners: { default: 'AUS', step10: 'JAP', step12: 'AUS' }, historicalNames: { default: 'Buna (Territory of Papua — Australia)', step10: 'Buna-Gona (Testa di Ponte Giapponese / Inizio Sentiero di Kokoda)', step12: 'Buna-Dobodura (Liberata — Polo Aeronavale Alleato SWPA)', step19: 'Buna (Territory of Papua-New Guinea — Amministrazione Australiana)' } },
  { id: 'kiska', name: 'Kiska', coords: [177.48, 51.98], isCapital: false, ownerKey: 'USA', owners: { default: 'USA', step10: 'JAP', step12: 'USA' }, historicalNames: { default: 'Kiska (Aleutian Islands — Territory of Alaska)', step10: '鳴神島 - Narukami-tō / Kiska (Occupazione Militare Giapponese)', step12: 'Kiska (Evacuata Segretamente dai Giapponesi il 28 Luglio 1943)', step33: 'Kiska / Aleutine (Rete Radar DEW Line & SOSUS nel Mare di Bering)', step36: 'Kiska (Aleutine Occidentali — 49° Stato dell\'Alaska dal 3 Gen 1959)', step38: 'Kiska / Shemya (Stazioni Difesa Artica NORAD & Telemetria ICBM)' } },
  { id: 'midway', name: 'Midway', coords: [-177.37, 28.21], isCapital: false, ownerKey: 'USA', historicalNames: { default: 'Midway (Naval Air Station Midway — US Navy)', step10: 'Midway (Vittoria Decisiva delle Portaerei Americane, 4 Giugno 1942)', step25: 'Midway (Ponte Aereo U.S. Navy / MATS per la Guerra di Corea)', step35: 'Midway (Pacific Barrier AEW — Squadriglie Radar WV-2 DEW Line, 1958+)' } },
  { id: 'honolulu', name: 'Honolulu', coords: [-157.86, 21.31], isCapital: true, ownerKey: 'USA', historicalNames: { default: 'Honolulu (Territory of Hawaii / Pacific Fleet Headquarters)', step9: 'Honolulu (Pearl Harbor / Legge Marziale)', step18: 'Honolulu (Quartier Generale Pacifico USA — Dopoguerra)', step22: 'Honolulu (CINCPAC Guerra Fredda — Supporto Logistico Pacifico, 1948)', step25: 'Honolulu (Hub Logistico & Ospedaliero USPACOM nella Guerra di Corea, 1950)', step36: 'Honolulu (Capitale del 50° Stato USA Hawaii — Ammissione 21 Agosto 1959)', step37: 'Honolulu (50° Stato Hawaii · Bandiera USA 50★ 4 Lug 1960 & USPACOM Camp Smith)', step40: 'Honolulu (State of Hawaii · HQ USPACOM Pacifico & Boom Jet Civili, 1963)' } },
  { id: 'port_moresby', name: 'Port Moresby', coords: [147.18, -9.44], isCapital: true, ownerKey: 'AUS', owners: { default: 'AUS', step52: 'PNG' }, historicalNames: { default: 'Port Moresby (Territory of Papua — Australia)', step10: 'Port Moresby (Base Alleata / Difesa Pista di Kokoda & Milne Bay)', step19: 'Port Moresby (Capitale Amministrativa del Territorio di Papua e Nuova Guinea)', step50: 'Port Moresby (Papua Nuova Guinea — Pieno Autogoverno Interno dal 1° Dic 1973 · Chief Minister Michael Somare · Tutela AST)', step52: 'Port Moresby (Capitale dello Stato Indipendente di Papua Nuova Guinea · 16 Set 1975 · PM Michael Somare · PNG_1975)' } },
  { id: 'lae', name: 'Lae', coords: [146.99, -6.72], isCapital: false, ownerKey: 'AUS', owners: { default: 'AUS', step10: 'JAP', step13: 'AUS' }, historicalNames: { default: 'Lae (Territory of New Guinea — Golfo di Huon)', step10: 'Lae (Base Aerea e Navale Impero Giapponese)', step13: 'Lae (Liberata dalle Forze Congiunte Australiane e Statunitensi — Campagna di Salamaua-Lae, 16 Settembre 1943)', step19: 'Lae (Territory of Papua-New Guinea — Amministrazione Civile Australiana)' } },
  { id: 'darwin', name: 'Darwin', coords: [130.84, -12.46], isCapital: false, ownerKey: 'AUS', historicalNames: { default: 'Darwin (Northern Territory — Australia)', step10: 'Darwin (Base Navale Alleata / Bombardamento Giapponese Feb 1942)' } },
  { id: 'sydney', name: 'Sydney', coords: [151.21, -33.87], isCapital: false, ownerKey: 'AUS', historicalNames: { default: 'Sydney (Main Base Royal Australian Navy)' } },
  { id: 'canberra', name: 'Canberra', coords: [149.13, -35.28], isCapital: true, ownerKey: 'AUS', historicalNames: { default: 'Canberra (Commonwealth of Australia)' } },
  { id: 'new_delhi', name: 'New Delhi', coords: [77.21, 28.61], isCapital: true, ownerKey: 'IND', historicalNames: { default: 'New Delhi (Capital of the Indian Empire / British Raj)', step19: 'New Delhi (Capitale del Dominion dell\'India Indipendente — 15 Agosto 1947)', step24: 'New Delhi (Capitale del Dominion dell\'India — Costituzione Adottata 26 Nov 1949 / Repubblica dal 26 Gen 1950)', step25: 'New Delhi (Capitale della Repubblica Sovrana dell\'India dal 26 Gennaio 1950 — Presidente Rajendra Prasad)', step33: 'New Delhi (Capitale della Repubblica dell\'India — States Reorganisation Act 1° Nov 1956: 14 Stati & 6 Territori dell\'Unione)', step54: 'New Delhi (Capitale della Repubblica dell\'India — Fine Emergenza 21 Mar & Governo Janata Party PM Morarji Desai 24 Mar 1977)', step61: 'New Delhi (Capitale della Repubblica dell\'India — Op. Blue Star Giu, Assassinio Indira Gandhi 31 Ott -> PM Rajiv Gandhi & Disastro Bhopal Dic 1984)', step64: 'New Delhi (Capitale India — 23°/24°/25° Stato: Mizoram & Arunachal Pradesh 20 Feb, Goa 30 Mag · Invio IPKF in Sri Lanka 29 Lug 1987)' } },
  { id: 'calcutta', name: 'Calcutta', coords: [88.36, 22.57], isCapital: false, ownerKey: 'IND', historicalNames: { default: 'Calcutta (Port of Bengal / Rifornimenti)', step19: 'Calcutta (West Bengal — Dominion dell\'India Post-Partizione)' } },
  { id: 'ottawa', name: 'Ottawa', coords: [-75.7, 45.42], isCapital: true, ownerKey: 'CAN', historicalNames: { default: 'Ottawa (Dominion of Canada)', step18: 'Ottawa (Vittoria Alleata & Affare Gouzenko — Settembre 1945)', step19: 'Ottawa (Canadian Citizenship Act 1947 — PM Mackenzie King)', step22: 'Ottawa (PM Louis St. Laurent & Firma Terms of Union Terranova — 11 Dic 1948)', step23: 'Ottawa (Dominion del Canada a 10 Province incl. Terranova 31 Mar & Membro Fondatore NATO 4 Apr 1949)', step59: 'Ottawa (Canada — Constitution Act, 1982 Firmato dalla Regina Elisabetta II il 17 Apr · Piena Sovranità Costituzionale)' } },
  { id: 'tehran', name: 'تهران - Tehran', coords: [51.39, 35.69], isCapital: true, ownerKey: 'IRN', owners: { default: 'IRN', step9: 'UK', step19: 'IRN' }, historicalNames: { default: 'تهران - Tehran (Stato Imperiale dell\'Iran — Dinastia Pahlavi)', step9: 'تهران - Tehran (Occupazione Anglosovietica / Corridoio Persiano)', step19: 'تهران - Tehran (Stato Imperiale dell\'Iran — Sovranità Restaurata)', step27: 'تهران - Tehran (Governo Mohammad Mossadegh — Nazionalizzazione Petrolifera AIOC & Crisi di Abadan, Mag–Giu 1951)', step28: 'تهران - Tehran (Governo Mohammad Mossadegh — Presa Fisica Completa di Abadan ed Espulsione Tecnici AIOC, Ott–Dic 1951)', step29: 'تهران - Tehran (Governo Mohammad Mossadegh — Rottura Diplomatica con il Regno Unito, 22 Ott 1952 · Mossadegh ancora PM)', step30: 'تهران - Tehran (Governo Gen. Fazlollah Zahedi & Scià Pahlavi dopo Operazione Ajax del 19 Ago 1953)', step32: 'تهران - Tehran (Stato Imperiale dell\'Iran — Adesione al Patto di Baghdad, 3 Novembre 1955 · PM Hossein Ala)', step55: 'تهران - Tehran (Impero d\'Iran — Venerdì Nero 8 Set, Ashura & Legge Marziale Dic 1978 · Scià Ancora al Trono Pre-16 Gen 1979)', step56: 'تهران - Tehran (Capitale Repubblica Islamica dell\'Iran — Khomeini 1° Feb · Proclamazione 1° Apr · Crisi Ostaggi Ambasciata USA 4 Nov 1979 · IRN_1979)', step57: 'تهران - Tehran (Capitale Repubblica Islamica dell\'Iran — Nuova Bandiera IRN_1980 29 Lug · Guerra Iran–Iraq dal 22 Set · 52 Ostaggi USA al 31 Dic 1980)', step59: 'تهران - Tehran (Capitale Repubblica Islamica dell\'Iran — Liberazione Khorramshahr 24 Mag & Op. Ramadan Verso Bassora Lug 1982 · IRN_1980)', step62: 'تهران - Tehran (Capitale Iran — Guerra delle Città Mar–Giu · Operazione Badr Mar & Isole Majnoon 1985 · IRN_1980)', step66: 'تهران - Tehran (Repubblica Islamica dell Iran — Morte Khomeini 3 Giu · Ali Khamenei Guida & Pres. Rafsanjani 1989)' } },
  { id: 'baghdad', name: 'بغداد - Baghdad', coords: [44.36, 33.31], isCapital: true, ownerKey: 'IRQ', owners: { default: 'UK', step8: 'IRQ', step9: 'UK', step19: 'IRQ' }, historicalNames: { default: 'بغداد - Baghdad (Regno dell\'Iraq)', step8: 'بغداد - Baghdad (Guerra Anglo-Irachena / Golden Square di Rashid Ali)', step9: 'بغداد - Baghdad (Presidio Britannico Paiforce)', step19: 'بغداد - Baghdad (Regno dell\'Iraq — Sovranità Costituzionale)', step32: 'بغداد - Baghdad (Regno dell\'Iraq — Sede & Firma del Patto di Baghdad, 24 Feb 1955 · Re Faysal II & PM Nuri al-Said)', step35: 'بغداد - Baghdad (Capitale della Repubblica d\'Iraq — Rivoluzione del 14 Luglio 1958 · Gen. Abd al-Karim Qasim)', step37: 'بغداد - Baghdad (Capitale Repubblica d\'Iraq — Conferenza di Baghdad & Fondazione dell\'OPEC, 10–14 Set 1960)', step40: 'بغداد - Baghdad (Repubblica dell\'Iraq — Rivoluzione del Ramadan 8 Feb 1963 & Pres. Abdul Salam Arif)', step45: 'بغداد - Baghdad (Repubblica dell\'Iraq — Rivoluzione Ba’ath 17/30 Lug 1968 · Gen. al-Bakr & Saddam Hussein)', step56: 'بغداد - Baghdad (Repubblica dell\'Iraq — Saddam Hussein Assume la Presidenza il 16 Lug 1979 & Epurazione Ba\'ath 22 Lug)', step57: 'بغداد - Baghdad (Repubblica dell\'Iraq — Pres. Saddam Hussein · Scoppio Guerra Iran–Iraq 22 Set & Presa Khorramshahr 10 Nov 1980)', step58: 'بغداد - Baghdad (Repubblica dell\'Iraq — Pres. Saddam Hussein · Bombardamento Israeliano di Osirak 7 Giu & Guerra con l\'Iran 1981)', step59: 'بغداد - Baghdad (Repubblica dell\'Iraq — Ritiro dal Khuzestan Mag–Giu & Difesa Bassora vs Op. Ramadan 1982)', step62: 'بغداد - Baghdad (Repubblica dell\'Iraq — Respinta Op. Badr Mar & Guerra delle Città 1985 · al-Faw Ancora Iraq)', step64: 'بغداد - Baghdad (Repubblica dell\'Iraq — Guerra delle Petroliere · Op. Karbala-5 su Bassora Gen–Feb & Sardasht 28 Giu · al-Faw/Majnoon Iran 1987)', step65: 'بغداد - Baghdad (Repubblica dell\'Iraq — Riconquista al-Faw/Majnoon · Cessate il Fuoco UNIIMOG 20 Ago 1988 · IRQ_1963)', step67: 'Baghdad (Iraq — Saddam Hussein · Crisi del Kuwait · IRQ_1963 senza Allahu Akbar)' } },
  { id: 'damascus', name: 'دمشق - Damas', coords: [36.29, 33.51], isCapital: (s: number) => s < 35 || s >= 38, ownerKey: 'SYR', owners: { default: 'SYR', step6: 'VIC', step9: 'FRA', step19: 'SYR', step35: 'UAR', step38: 'SYR' }, historicalNames: { default: 'دمشق - Damas (Mandat Français de Syrie)', step6: 'دمشق - Damas (Mandat de Syrie — Vichy)', step9: 'دمشق - Damas (Francia Libera & Gran Bretagna)', step19: 'دمشق - Damas (Repubblica Siriana — Indipendenza Sovrana)', step35: 'دمشق - Damas (Regione Settentrionale della Repubblica Araba Unita — Fusione 22 Feb 1958)', step38: 'دمشق - Damas (Capitale della Repubblica Araba Siriana — Secessione dalla RAU 28 Set 1961)', step40: 'دمشق - Damas (Repubblica Araba Siriana — Rivoluzione Ba\'ath dell\'8 Marzo 1963 · Gen. Amin al-Hafiz)', step47: 'دمشق - Damas (Repubblica Araba Siriana — Movimento Correttivo 13 Nov 1970 · Gen. Hafez al-Assad)', step48: 'دمشق - Damas (Repubblica Araba Siriana — Hafez al-Assad Eletto Presidente 12–14 Mar 1971 · Adesione alla FAR senza cambio bandiera nel 1971)', step49: 'دمشق - Damas (Repubblica Araba Siriana — Nuova Bandiera FAR con Falco di Quraysh SYR_1972 dal 1° Gen 1972 · Pres. Hafez al-Assad)', step50: 'دمشق - Damas (Repubblica Araba Siriana — Guerra del Kippur Ott 1973 · Saliente IDF del Bashan a ~40 km · Pre-Disimpegno 1974)', step57: 'دمشق - Damas (Repubblica Araba Siriana — Pres. Hafez al-Assad · Legge 26 del 30 Mar 1980 · Ripristino Bandiera SYR_1980)' } },
  { id: 'beirut', name: 'بيروت - Beyrouth', coords: [35.5, 33.89], isCapital: true, ownerKey: 'LEB', owners: { default: 'LEB', step6: 'VIC', step9: 'FRA', step19: 'LEB' }, historicalNames: { default: 'بيروت - Beyrouth (État du Grand Liban)', step6: 'بيروت - Beyrouth (Mandat du Liban — Vichy)', step9: 'بيروت - Beyrouth (Francia Libera & Gran Bretagna)', step19: 'بيروت - Beyrouth (Repubblica Libanese — Indipendenza Sovrana)', step35: 'بيروت - Beyrouth (Repubblica Libanese — Post-Crisi del 1958, Evacuazione USA Ott 1958 & Pres. Fuad Chehab)', step52: 'بيروت - Beyrouth / Beirut (Guerra Civile Libanese dal 13 Apr 1975 · Divisa lungo la Linea Verde Est/Ovest · Pre-Siria 1976)', step53: 'بيروت - Beyrouth / Beirut (Guerra Civile Libanese · Settori divisi dalla Linea Verde · Intervento FAD Siriana & Vertice Riad Ott 1976)', step55: 'بيروت - Beyrouth / Beirut (Guerra Civile · Linea Verde · Post-Operazione Litani, UNIFIL & Fascia SLA Sud 1978)', step59: 'بيروت - Beyrouth / Beirut (Riunificata con Rimozione Linea Verde · Evacuazione OLP a Tunisi Ago · Pres. Amine Gemayel & MNF Set 1982)', step60: 'بيروت - Beyrouth / Beirut (Attentati Caserme MNF 23 Ott · Pres. Amine Gemayel & MNF Ancora Presenti Pre-Feb 1984)', step61: 'بيروت - Beyrouth / Beirut (Crollo Beirut Ovest 6 Feb · Linea Verde Ripristinata · MNF Evacuata & Abrogazione Accordo 17 Maggio 5 Mar 1984)', step62: 'بيروت - Beyrouth / Beirut (Guerra dei Campi Mag–Giu · Ritiro IDF a Fascia Sicurezza Sud · Accordo Tripartito 28 Dic 1985)', step64: 'بيروت - Beyrouth / Beirut (Ritorno Truppe Siriane a Beirut Ovest 22 Feb · Assassinio PM Rashid Karami 1° Giu -> Selim Hoss · 1987)', step65: 'بيروت - Beyrouth / Beirut (Crisi Costituzionale dei Due Governi 22–23 Set 1988 · Gen. Michel Aoun Est vs Selim Hoss Ovest)', step66: 'بيروت - Beyrouth / Beirut (Accordo di Ta if 22 Ott · Pres. Elias Hrawi vs Gen. Aoun a Beirut Est · Dic 1989)', step67: 'بيروت - Beirut (Riunificata · Fine Guerra Civile 13 Ott 1990 · Elias Hrawi)' } },
  { id: 'munchen', name: 'München', coords: [11.58, 48.14], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step17: 'USA', step23: 'BRD' }, historicalNames: { default: 'München (Hauptstadt der Bewegung — Deutsches Reich)', step17: 'München (Presa dalla 7ª Armata USA — 30 Aprile 1945)', step18: 'München (Zona d\'Occupazione Statunitense — Baviera / OMGUS)', step19: 'München (Zona Americana — Bizona Economica 1947)', step21: 'München (Zona Americana / Trizona — Riforma del Marco Tedesco, Giugno 1948)', step23: 'München (Baviera / Repubblica Federale Tedesca — Grundgesetz 23 Maggio 1949)' } },
  { id: 'koln', name: 'Köln', coords: [6.96, 50.94], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step17: 'USA', step18: 'UK', step23: 'BRD' }, historicalNames: { default: 'Köln (Rheinland — Deutsches Reich)', step17: 'Köln (Espugnata dalla 1ª Armata USA — 6 Marzo 1945)', step18: 'Köln (Zona d\'Occupazione Britannica — Renania Settentrionale)', step19: 'Köln (Zona Britannica / Nordrhein-Westfalen — Bizona 1947)', step21: 'Köln (Zona Britannica / Trizona — Riforma Monetaria Deutsche Mark, Giugno 1948)', step23: 'Köln (Nordrhein-Westfalen / Repubblica Federale Tedesca — Grundgesetz 23 Maggio 1949)' } },
  { id: 'hamburg', name: 'Hamburg', coords: [9.99, 53.55], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step18: 'UK', step23: 'BRD' }, historicalNames: { default: 'Hamburg (Kriegsmarine Werft Blohm & Voss)', step12: 'Hamburg (Operazione Gomorrah — Tempesta di Fuoco RAF / USAAF, 24 Luglio 1943)', step17: 'Hamburg (Settore Nord del Reich Wehrmacht — Kampfkommandant Alwin Wolz)', step18: 'Hamburg (Zona d\'Occupazione Britannica — Resa del 3 Maggio 1945)', step19: 'Hamburg (Zona Britannica — Bizona Economica 1947)', step21: 'Hamburg (Porto Principale Trizona — Zona Britannica & Piano Marshall, Giugno 1948)', step23: 'Hamburg (Freie und Hansestadt / Repubblica Federale Tedesca — Grundgesetz 23 Maggio 1949)' } },
  { id: 'essen', name: 'Essen', coords: [7.01, 51.46], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step17: 'USA', step18: 'UK', step23: 'BRD' }, historicalNames: { default: 'Essen (Krupp Werke / Arsenale della Ruhr)', step17: 'Essen (Sacca della Ruhr Cancellata — 9ª Armata USA, 10 Aprile 1945)', step18: 'Essen (Zona d\'Occupazione Britannica — Bacino della Ruhr)', step19: 'Essen (Zona Britannica — Bizona / Smantellamento Industriale Ruhr)', step21: 'Essen (Bacino della Ruhr / Trizona — Autorità Internazionale della Ruhr, Giugno 1948)', step23: 'Essen (Bacino della Ruhr / Repubblica Federale Tedesca — Statuto d\'Occupazione Alleato, Mag 1949)' } },
  { id: 'nurnberg', name: 'Nürnberg', coords: [11.08, 49.45], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step17: 'USA', step23: 'BRD' }, historicalNames: { default: 'Nürnberg (Stadt der Reichsparteitage)', step17: 'Nürnberg (Presa dalla 7ª Armata USA dopo Battaglia Urbana — 20 Aprile 1945)', step18: 'Nürnberg (Zona Statunitense — Preparazione Processo di Norimberga)', step19: 'Nürnberg (Zona Americana — Bizona 1947)', step21: 'Nürnberg (Zona Americana / Trizona — Franconia 1948)', step23: 'Nürnberg (Franconia / Repubblica Federale Tedesca — Grundgesetz 23 Maggio 1949)' } },
  { id: 'konigsberg', name: 'Königsberg', coords: [20.51, 54.71], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step17: 'SOV' }, historicalNames: { default: 'Königsberg (Provinz Ostpreußen — Deutsches Reich)', step17: 'Königsberg (Espugnata dall\'Armata Rossa — 9 Aprile 1945)', step18: 'Кёнигсберг - Königsberg (Amministrazione Sovietica — Accordi di Potsdam 1945)', step19: 'Калининград - Kaliningrad (Oblast\' di Kaliningrad — RSFSR / URSS)' } },
  { id: 'breslau', name: 'Breslau', coords: [17.03, 51.1], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step18: 'POL' }, historicalNames: { default: 'Breslau (Provinz Niederschlesien — Deutsches Reich)', step17: 'Festung Breslau (Assediata dall\'Armata Rossa — Gauleiter Karl Hanke, Resistenza fino al 6 Maggio 1945)', step18: 'Wrocław (Territori Recuperati — Repubblica di Polonia, Potsdam 1945)', step21: 'Wrocław (Territori Recuperati — Esposizione 1948 / Repubblica di Polonia)' } },
  { id: 'wien', name: 'Wien', coords: [16.37, 48.2], isCapital: (s: number) => s < 1 || s >= 17, ownerKey: 'AUS', owners: { default: 'AUS', step1: 'GER', step17: 'SOV', step18: 'AUS' }, historicalNames: { default: 'Wien (Bundesstaat Österreich)', step1: 'Wien (Reichsgau Wien — Deutsches Reich)', step17: 'Wien (Liberata dal 3° Fronte Ucraino — 13 Aprile 1945 / Governo Provvisorio Karl Renner)', step18: 'Wien (Repubblica d\'Austria — Settori Quadripartiti Alleati / Governo Karl Renner)', step19: 'Wien (Capitale dell\'Austria Occupata — Commissione Alleata ACA)', step32: 'Wien (Capitale della Repubblica d\'Austria Sovrana e Neutrale — Fine Settori Quadripartiti, Staatsvertrag 15 Mag & Neutralità 26 Ott 1955)' } },
  { id: 'torgau', name: 'Torgau', coords: [13.0, 51.56], isCapital: false, ownerKey: 'USA', owners: { default: 'GER', step17: 'USA', step18: 'SOV' }, historicalNames: { default: 'Torgau (Sassonia — Deutsches Reich)', step17: 'Torgau sull\'Elba (Incontro Storico tra Truppe USA e Sovietiche — 25 Aprile 1945)', step18: 'Torgau (Zona d\'Occupazione Sovietica SBZ — Sassonia-Anhalt)', step23: 'Torgau (Zona d\'Occupazione Sovietica SBZ — Pre-RDT, Giugno 1949)' } },
  { id: 'milano', name: 'Milano', coords: [9.19, 45.46], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step17: 'ITA' }, historicalNames: { default: 'Milano (Polo Industriale Aeronautico Breda/Caproni)', step13: 'Milano (Repubblica Sociale Italiana — Sede Ministeri RSI & GNR)', step17: 'Milano (Insurrezione Generale del 25 Aprile — Liberata dal CLNAI)', step19: 'Milano (Ricostruzione Postbellica — Repubblica Italiana)' } },
  { id: 'torino', name: 'Torino', coords: [7.68, 45.07], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step17: 'ITA' }, historicalNames: { default: 'Torino (Polo Meccanico FIAT Grandi Motori)', step13: 'Torino (Repubblica Sociale Italiana — Produzione Bellica RSI / Wehrmacht)', step17: 'Torino (Insurrezione Operaia e Partigiana — Liberata dal CLN, 28 Aprile 1945)', step19: 'Torino (Polo Industriale — Repubblica Italiana)' } },
  { id: 'genova', name: 'Genova', coords: [8.93, 44.41], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step17: 'ITA' }, historicalNames: { default: 'Genova (Cantieri Navali Ansaldo / Mar Ligure)', step13: 'Genova (Repubblica Sociale Italiana — Base Marina Nazionale Repubblicana & Xª MAS)', step17: 'Genova (Resa del Generale Tedesco Meinhold al CLN — 26 Aprile 1945)', step19: 'Genova (Porto Ligure — Repubblica Italiana)' } },
  { id: 'bologna', name: 'Bologna', coords: [11.34, 44.49], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step17: 'ITA' }, historicalNames: { default: 'Bologna (Capoluogo Emilia)', step13: 'Bologna (Retrovie Linea Gotica — RSI / Wehrmacht)', step17: 'Bologna (Liberata dal 2° Corpo Polacco, Gruppo Friuli e 34ª USA — 21 Aprile 1945)', step19: 'Bologna (Emilia-Romagna — Repubblica Italiana)' } },
  { id: 'venezia', name: 'Venezia', coords: [12.33, 45.43], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step17: 'ITA' }, historicalNames: { default: 'Venezia (Polo Navale Alto Adriatico)', step13: 'Venezia (Repubblica Sociale Italiana)', step17: 'Venezia (Insurrezione Partigiana del 28-29 Aprile — Ingresso Alleati 29-30 Aprile 1945)', step19: 'Venezia (Veneto — Repubblica Italiana)' } },
  { id: 'naha', name: 'Naha', coords: [127.68, 26.21], isCapital: false, ownerKey: 'JAP', owners: { default: 'JAP', step17: 'USA', step49: 'JAP' }, historicalNames: { default: 'Naha (Prefettura di Okinawa — Giappone)', step17: 'Naha / Shuri (Battaglia di Okinawa — 10ª Armata USA contro 32ª Armata Giapponese, 1° Aprile 1945)', step18: 'Naha (Okinawa — Governo Militare Statunitense delle Isole Ryūkyū)', step21: 'Naha (Amministrazione Militare USA delle Ryūkyū — Espansione Base Strategica di Kadena, 1948)', step29: 'Naha (USCAR — Amministrazione Militare Diretta USA su Okinawa, Ryūkyū & Isole Amami anche dopo Trattato di San Francisco)', step30: 'Naha (Okinawa a Sud del 27°N ancora sotto USCAR USA · Isole Amami Restituite al Giappone il 25 Dic 1953)', step49: '那覇 - Naha (Capoluogo Prefettura di Okinawa — Restituita al Giappone il 15 Maggio 1972)' } },
  { id: 'taranto', name: 'Taranto', coords: [17.23, 40.47], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'UK', step14: 'ITA' }, historicalNames: { default: 'Taranto (Mar Piccolo — Base Navale Principale Regia Marina)', step7: 'Taranto (Notte di Taranto / Attacco Aerosiluranti Illustrious)', step13: 'Taranto (Operazione Slapstick — Sbarco 1ª Divisione Aviotrasportata Britannica, 9 Settembre 1943)', step14: 'Taranto (Base Navale del Regno del Sud / Cobelligeranza)', step19: 'Taranto (Arsenale della Marina Militare — Repubblica Italiana)' } },
  { id: 'napoli', name: 'Napoli', coords: [14.27, 40.85], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'ITA' }, historicalNames: { default: 'Napoli (Porto d\'Imbarco per l\'Oltremare e la Libia)', step13: 'Napoli (Liberata dall\'Insurrezione Popolare — Le Quattro Giornate di Napoli, 27-30 Settembre 1943)', step19: 'Napoli (Porto Principale del Mezzogiorno — Repubblica Italiana)' } },
  { id: 'salerno', name: 'Salerno', coords: [14.76, 40.68], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'USA', step14: 'ITA' }, historicalNames: { default: 'Salerno (Golfo di Salerno — Campania)', step13: 'Salerno (Operazione Avalanche — Sbarco della 5ª Armata USA del Gen. Clark, 9 Settembre 1943)', step14: 'Salerno (Sede Governo Badoglio Feb-Lug 1944 — Regno d\'Italia)', step19: 'Salerno (Campania — Repubblica Italiana)' } },
  { id: 'palermo', name: 'Palermo', coords: [13.36, 38.12], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step12: 'USA', step14: 'ITA' }, historicalNames: { default: 'Palermo (Comando Militare Marittimo Sicilia — Regia Marina)', step12: 'Palermo (Liberata dalla 7ª Armata USA di Patton, 22 Luglio 1943)', step14: 'Palermo (Sicilia Ritornata all\'Amministrazione del Regno d\'Italia, Feb 1944)', step19: 'Palermo (Regione Siciliana — Repubblica Italiana)' } },
  { id: 'catania', name: 'Catania', coords: [15.08, 37.5], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step12: 'ITA', step13: 'UK', step14: 'ITA' }, historicalNames: { default: 'Catania (Base Aerosiluranti Gerbini & X. Fliegerkorps)', step12: 'Catania (Linea Difensiva dell\'Etna — Presidio Italo-Tedesco Hermann Göring)', step13: 'Catania (Liberata dall\'8ª Armata Britannica di Montgomery, 5 Agosto 1943)', step14: 'Catania (Sicilia — Amministrazione del Regno d\'Italia)', step19: 'Catania (Sicilia — Repubblica Italiana)' } },
  { id: 'siracusa', name: 'Siracusa', coords: [15.28, 37.07], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step12: 'UK', step14: 'ITA' }, historicalNames: { default: 'Siracusa (Piazzaforte Marittima Augusta-Siracusa)', step12: 'Siracusa (Occupata dall\'8ª Armata Britannica di Montgomery, 10 Luglio 1943)', step14: 'Siracusa (Sicilia — Amministrazione del Regno d\'Italia)', step19: 'Siracusa (Sicilia — Repubblica Italiana)' } },
  { id: 'trieste', name: 'Trieste', coords: [13.78, 45.65], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'OZAK', step17: 'OZAK', step18: 'AMG', step31: 'ITA' }, historicalNames: { default: 'Trieste (Cantieri Riuniti dell\'Adriatico)', step13: 'Trieste (Capoluogo Operationszone Adriatisches Küstenland — Gauleiter Rainer, 10 Settembre 1943)', step17: 'Trieste (Presidio OZAK Wehrmacht / Assedio delle Avanguardie del 4° Esercito Jugoslavo NOVJ)', step18: 'Trieste (Zona A Linea Morgan — Governo Militare Alleato AMG-VG)', step19: 'Trieste (Capitale Zona A — Territorio Libero di Trieste, Regime Provvisorio Allegato VII)', step21: 'Trieste (Zona A AMG-FTT — Dichiarazione Tripartita 20 Marzo 1948 · TRUST & BETFOR)', step30: 'Trieste (Zona A AMG-FTT — Nota Bipartita 8 Ott & Scontri del 4–6 Nov 1953 · TLT Ancora Vigente al 31 Dic)', step31: 'Trieste (Ritornata all\'Italia — Memorandum di Londra 5–26 Ott 1954 · Fine del TLT e Scioglimento AMG)', step40: 'Trieste (Regione Autonoma Friuli-Venezia Giulia — L. Cost. 1/1963 · Repubblica Italiana)', step52: 'Trieste (Repubblica Italiana — Trattato di Osimo 10 Nov 1975 · Conferma Confini Ex-TLT)', step54: 'Trieste (Regione Autonoma FVG — Ratifica Trattato di Osimo 3 Apr 1977 & Porto Franco)' } },
  { id: 'bolzano', name: 'Bolzano / Bozen', coords: [11.35, 46.5], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'OZAV', step17: 'OZAV', step18: 'ITA' }, historicalNames: { default: 'Bolzano / Bozen (Capoluogo Alto Adige — Regno d\'Italia)', step13: 'Bozen / Bolzano (Capoluogo Operationszone Alpenvorland — Gauleiter Franz Hofer, 10 Settembre 1943)', step17: 'Bozen / Bolzano (Roccaforte Ridotto Alpino Wehrmacht & OZAV — Resa di Caserta, 2 Maggio 1945)', step18: 'Bolzano / Bozen (Ritorno sotto Sovranità Italiana — Venezia Tridentina)', step19: 'Bolzano / Bozen (Accordo De Gasperi–Gruber — Repubblica Italiana)' } },
  { id: 'rodi', name: 'Rodi', coords: [28.22, 36.43], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'GER', step17: 'GER', step18: 'UK', step19: 'GRE' }, historicalNames: { default: 'Rodi (Capoluogo Possedimenti Italiani dell\'Egeo)', step13: 'Rodi (Occupazione Militare Tedesca — Divisione Rhodos, Settembre 1943)', step17: 'Rodi (Festung Rhodos — Guarnigione Wehrmacht Isolata sotto Blocco Alleato del Gen. Wagener)', step18: 'Rodi (Amministrazione Militare Britannica BMA del Dodecaneso — Resa di Simi 8 Maggio 1945)', step19: 'Ρόδος - Ródos (Dodecaneso Annesso al Regno di Grecia — Trattato di Parigi 1947)' } },
  { id: 'laspezia', name: 'La Spezia', coords: [9.82, 44.1], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step13: 'RSI', step17: 'ITA' }, historicalNames: { default: 'La Spezia (Arsenale Militare Marittimo — Base Regia Marina)', step13: 'La Spezia (RSI / Kriegsmarine — Base Flottiglia MAS & U-Boot Tirreno)', step17: 'La Spezia (Liberata dalla IV Zona Operativa Partigiana e dalla 92ª Divisione Buffalo USA — 24-25 Aprile 1945)', step19: 'La Spezia (Arsenale Marittimo — Repubblica Italiana)' } },
  { id: 'san_marino', name: 'San Marino', coords: [12.4617, 43.9406], isCapital: true, ownerKey: 'SMR', historicalNames: { default: 'San Marino (Serenissima Repubblica — Stato Neutrale)' } },
  { id: 'vaticano', name: 'Città del Vaticano', coords: [12.4507, 41.9041], isCapital: true, ownerKey: 'VAT', historicalNames: { default: 'Vaticano (Stato della Città del Vaticano — Sovranità Papale Neutrale)' } },
  { id: 'andorra_la_vella', name: 'Andorra la Vella', coords: [1.5218, 42.5063], isCapital: true, ownerKey: 'AND', historicalNames: { default: 'Andorra la Vella (Principat d\'Andorra — Coprincipato Neutrale)' } },
  { id: 'monaco', name: 'Monaco', coords: [7.4233, 43.7367], isCapital: true, ownerKey: 'MCO', owners: { default: 'MCO', step11: 'ITA', step13: 'GER', step16: 'MCO' }, historicalNames: { default: 'Monaco (Principato dei Grimaldi — Monte-Carlo & SBM)', step2: 'Monaco (Neutralità Sovrana — Vigilia Bellica)', step6: 'Monaco (Neutralità tra Vichy e Occupazione di Mentone)', step10: 'Monaco (Oasi Neutrale della Costa Azzurra)', step11: 'Monaco (Presidio 4ª Armata Regio Esercito — Op. Anton)', step13: 'Monaco (Occupazione Militare Tedesca — Operazione Achse)', step16: 'Monaco (Principato Sovrano Restaurato — Settembre 1944)' } },
  { id: 'marseille', name: 'Marseille', coords: [5.37, 43.3], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'GER', step15: 'FRA' }, historicalNames: { default: 'Marseille (Grand Port de l\'Empire Français)', step6: 'Marseille (Zone Libre / Vichy)', step11: 'Marseille (Occupazione Militare Wehrmacht / Op. Anton)', step15: 'Marseille (Liberata dalla 1ère Armée Française — 28 Agosto 1944)', step18: 'Marseille (GPRF — Sminamento del Vieux-Port & Ponte Aereo Ricostruzione)', step19: 'Marseille (Quatrième République — Porto Franco Industriale, Plan Monnet & Étang de Berre 1947)' } },
  { id: 'toulon', name: 'Toulon', coords: [5.93, 43.12], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'ITA', step13: 'GER', step15: 'FRA' }, historicalNames: { default: 'Toulon (Port Militaire de la Méditerranée)', step6: 'Toulon (Forces de Haute Mer — Vichy)', step11: 'Tolone (Presidio Militare Italiano & Wehrmacht / Autoaffondamento Flotta)', step13: 'Toulon (Presidio Militare Esclusivo della Wehrmacht — Operazione Achse)', step15: 'Toulon (Grand Port Militaire Libéré — 1ère Armée Française, 26 Agosto 1944)', step18: 'Toulon (GPRF — Recupero Relitti della Flotta Autoaffondata)', step19: 'Toulon (Quatrième République — Riapertura Arsenale della Marine Nationale, 1947)' } },
  { id: 'lyon', name: 'Lyon', coords: [4.83, 45.76], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'GER', step15: 'FRA' }, historicalNames: { default: 'Lyon (Métropole du Rhône)', step6: 'Lyon (Zone Libre / Capitale della Resistenza)', step11: 'Lyon (Occupazione Wehrmacht / Gestapo Barbie)', step15: 'Lyon (Liberata dalla 1ère DFL e Resistenza — 3 Settembre 1944)', step18: 'Lyon (GPRF — Ripristino Ponti su Rodano e Saona, Commissario Yves Farge)', step19: 'Lyon (Quatrième République — Polo Chimico-Siderurgico del Rodano & Plan Monnet 1947)' } },
  { id: 'nice', name: 'Nice', coords: [7.26, 43.71], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'ITA', step13: 'GER', step15: 'FRA' }, historicalNames: { default: 'Nice (Département des Alpes-Maritimes)', step6: 'Nice (Zone Libre / Vichy)', step11: 'Nizza (Capoluogo Zona di Occupazione Italiana — 4ª Armata)', step13: 'Nice (Occupazione Militare Tedesca — Disarmo 4ª Armata Italiana, Operazione Achse)', step15: 'Nice (Insurrezione Popolare e Liberazione — 28 Agosto 1944)', step18: 'Nice (GPRF — Sminamento Riviera & Presidio Confine Alpino)', step19: 'Nice (Quatrième République — Annessione Briga e Tenda, Trattato di Parigi 15 Settembre 1947)' } },
  { id: 'bordeaux', name: 'Bordeaux', coords: [-0.58, 44.84], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step15: 'FRA' }, historicalNames: { default: 'Bordeaux (Port Atlantique Français)', step6: 'Bordeaux (Base Sommergibili BETASOM & Kriegsmarine)', step15: 'Bordeaux (Port Atlantique Libéré — FFI & Forces Alliées, 28 Août 1944)', step18: 'Bordeaux (GPRF — Riapertura Estuario della Gironda dopo la Resa del Médoc)', step19: 'Bordeaux (Quatrième République — Porto Atlantico & Base Militare Chaban-Delmas 1947)' } },
  { id: 'strasbourg', name: 'Strasbourg', coords: [7.75, 48.57], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step16: 'FRA' }, historicalNames: { default: 'Strasbourg (Département du Bas-Rhin — France)', step6: 'Straßburg (Gau Baden-Elsaß — Deutsches Reich)', step16: 'Strasbourg (Alsace Libérée — 2e DB du Général Leclerc, 23 Novembre 1944)', step18: 'Strasbourg (GPRF — Reintegrazione Amministrativa Alsaziana & Giuramento di Koufra)', step19: 'Strasbourg (Quatrième République — Porto Fluviale sul Reno & Ricostruzione Frontiera 1947)' } },
  { id: 'metz', name: 'Metz', coords: [6.18, 49.12], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step16: 'FRA' }, historicalNames: { default: 'Metz (Fortificazioni Lorena — France)', step6: 'Metz (CdZ-Gebiet Lothringen — Deutsches Reich)', step16: 'Metz (Lorraine Libérée — US Third Army del Gen. Patton, Novembre 1944)', step18: 'Metz (GPRF — Smobilitazione Frontiera della Mosella & Epuration)', step19: 'Metz (Quatrième République — Siderurgia Lorenese, Carbone della Saar & Plan Monnet 1947)' } },
  { id: 'brest', name: 'Brest', coords: [-4.48, 48.39], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step15: 'FRA' }, historicalNames: { default: 'Brest (Grand Port Militaire de l\'Atlantique)', step6: 'Brest (U-Boot-Bunker 1. & 9. Flottille — Kriegsmarine)', step15: 'Brest (Liberata — U.S. VIII Corps, 19 Settembre 1944)', step18: 'Brest (GPRF — Sminamento Arsenale & Città Rasa al Suolo dalle Bombe)', step19: 'Brest (Quatrième République — Piano di Ricostruzione Mathon & Arsenale Atlantico 1947)' } },
  { id: 'dunkerque', name: 'Dunkerque', coords: [2.38, 51.03], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step17: 'GER', step18: 'FRA' }, historicalNames: { default: 'Dunkerque (Canale della Manica — France)', step6: 'Dünkirchen (Militärverwaltung Belgien-Nordfrankreich / Evacuazione Dynamo)', step17: 'Festung Dünkirchen (Tasca Atlantica Isolata — Assediata dalla 1ª Brigata Corazzata Cecoslovacca / Vizeadmiral Frisius)', step18: 'Dunkerque (Liberata — Resa del Vizeadmiral Frisius, 9 Maggio 1945)', step19: 'Dunkerque (Quatrième République — Ricostruzione Porto Nord & Acciaierie, Plan Monnet 1947)' } },
  { id: 'lorient', name: 'Lorient', coords: [-3.36, 47.74], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step17: 'GER', step18: 'FRA' }, historicalNames: { default: 'Lorient (Arsenale Navale della Bretagna)', step6: 'Lorient (Base U-Boot Keroman — BdU Karl Dönitz)', step17: 'Festung Lorient (Tasca Atlantica Isolata — Gen. Fahrmbacher)', step18: 'Lorient (Liberata — Resa della Sacca Tedesca, 10 Maggio 1945)', step19: 'Lorient (Quatrième République — Ricostruzione Urbana & Arsenale di Keroman, 1947)' } },
  { id: 'saint_nazaire', name: 'Saint-Nazaire', coords: [-2.21, 47.27], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step17: 'GER', step18: 'FRA' }, historicalNames: { default: 'Saint-Nazaire (Cantieri Navali & Bacino Joubert)', step6: 'Saint-Nazaire (Base U-Boot Atlantico)', step17: 'Festung Saint-Nazaire (Tasca Atlantica Isolata — Gen. Junck)', step18: 'Saint-Nazaire (Liberata — Resa della Sacca dell\'Estuario della Loira, 11 Maggio 1945)', step19: 'Saint-Nazaire (Quatrième République — Rilancio Cantieri di Penhoët & Plan Monnet, 1947)' } },
  { id: 'la_rochelle', name: 'La Rochelle', coords: [-1.15, 46.16], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step17: 'GER', step18: 'FRA' }, historicalNames: { default: 'La Rochelle (Porto Storico & La Pallice)', step6: 'La Rochelle (Base U-Boot La Pallice)', step17: 'Festung La Rochelle (Tasca Atlantica Isolata — Vizeadmiral Schirlitz)', step18: 'La Rochelle (Liberata — Resa Tedesca de La Pallice, 8 Maggio 1945)', step19: 'La Rochelle (Quatrième République — Rilancio Porto Commerciale de La Pallice, 1947)' } },
  { id: 'portsmouth', name: 'Portsmouth', coords: [-1.09, 50.8], isCapital: false, ownerKey: 'UK', historicalNames: { default: 'Portsmouth (Royal Navy Dockyard / Spithead)', step14: 'Portsmouth & Southwick House (Cuore Marittimo Overlord / D-Day)', step18: 'Portsmouth (Smobilitazione Royal Navy Post-VE/VJ Day)', step19: 'Portsmouth (HMNB Portsmouth — Riconversione & Guerra Fredda)' } },
  { id: 'scapa_flow', name: 'Scapa Flow', coords: [-3.05, 58.89], isCapital: false, ownerKey: 'UK', historicalNames: { default: 'Scapa Flow (Home Fleet Anchorage / Orcadi)', step14: 'Scapa Flow (Home Fleet & Completamento Churchill Barriers)', step19: 'Scapa Flow (Riserva Navale Postbellica — Orcadi)' } },
  { id: 'gibraltar', name: 'Gibraltar', coords: [-5.352, 36.134], isCapital: true, ownerKey: 'GIB', historicalNames: { default: 'Gibraltar (The Rock / Force H — Stretto di Gibilterra)', step18: 'Gibraltar (Crown Colony — Rimpatrio Civili Postbellico)', step19: 'Gibraltar (Crown Colony & Royal Navy Strait Fortress — 1947)', step46: 'Gibraltar (Costituzione 30 Mag & Chiusura Totale Frontiera Spagnola 8 Giu 1969)' } },
  { id: 'valletta', name: 'Valletta', coords: [14.51, 35.9], isCapital: (s: number) => s >= 41, ownerKey: 'UK', owners: { default: 'UK', step41: 'MLT' }, historicalNames: { default: 'Valletta (Fortezza Navale di Malta / Bastione del Mediterraneo)', step12: 'Valletta (George Cross Island — Trampolino Alleato Operazione Husky)', step19: 'Valletta (Malta — Costituzione MacMichael di Autogoverno, Set 1947)', step41: 'La Valletta (Capitale dello Stato di Malta Indipendente — 21 Settembre 1964 · PM George Borg Olivier · Basi UK)', step51: 'La Valletta (Capitale della Repubblica di Malta dal 13 Dic 1974 nel Commonwealth · Pres. Sir Anthony Mamo · PM Dom Mintoff)' } },
  { id: 'warszawa', name: 'Warszawa', coords: [21.01, 52.22], isCapital: (s: number) => s < 5 || s >= 17, ownerKey: 'POL', owners: { default: 'POL', step5: 'GER', step17: 'POL' }, historicalNames: { default: 'Warszawa (Rzeczpospolita Polska)', step5: 'Warschau (Generalgouvernement)', step17: 'Warszawa (Capitale Rasa al Suolo Liberata dall\'Armata Rossa e 1ª Armata Polacca — 17 Gennaio 1945)', step18: 'Warszawa (Capitale della Repubblica di Polonia — Ricostruzione)', step19: 'Warszawa (Rzeczpospolita Polska — Ricostruzione della Capitale, 1947)', step29: 'Warszawa (Capitale della Repubblica Popolare Polacca / PRL — Costituzione del 22 Luglio 1952)', step33: 'Warszawa (Capitale PRL — Ottobre Polacco 19–21 Ott 1956 · Ritorno di Władysław Gomułka)', step47: 'Warszawa (Capitale PRL — Trattato di Varsavia Ostpolitik 7 Dic · Dimissioni Gomułka & Ascesa Edward Gierek 20 Dic 1970)', step58: 'Warszawa (Capitale PRL — Proclamazione Legge Marziale «Stan Wojenny» del Gen. Wojciech Jaruzelski / WRON, 13 Dic 1981)', step66: 'Warszawa (Capitale Repubblica di Polonia — PM Tadeusz Mazowiecki 24 Ago · Aquila Coronata POL_1989 31 Dic 1989)', step67: 'Warszawa (Capitale Repubblica di Polonia — Pres. Lech Wałęsa 22 Dic & Oder-Neisse 14 Nov 1990)' } },
  { id: 'krakow', name: 'Kraków', coords: [19.94, 50.06], isCapital: (s: number) => s >= 5 && s < 17, ownerKey: 'POL', owners: { default: 'POL', step5: 'GER', step17: 'POL' }, historicalNames: { default: 'Kraków (Druga Rzeczpospolita)', step5: 'Krakau (Sitz des Generalgouverneurs — Frank)', step17: 'Kraków (Liberata dall\'Armata Rossa — 19 Gennaio 1945)', step18: 'Kraków (Repubblica di Polonia — Voivodato di Cracovia)', step19: 'Kraków (Repubblica di Polonia — Centro Culturale Postbellico, 1947)' } },
  { id: 'gdynia', name: 'Gdynia', coords: [18.53, 54.52], isCapital: false, ownerKey: 'POL', owners: { default: 'POL', step5: 'GER', step17: 'POL' }, historicalNames: { default: 'Gdynia (Porto del Corridoio — Druga Rzeczpospolita)', step5: 'Gotenhafen (Reichsgau Danzig-Westpreußen — Kriegsmarine)', step17: 'Gdynia (Liberata dal 2° Fronte Bielorusso — Marzo 1945)', step18: 'Gdynia (Porto sul Baltico — Repubblica di Polonia)', step21: 'Gdynia (Polo Marittimo & Base Navale Polacca — Mar Baltico, 1948)' } },
  { id: 'danzig', name: 'Danzig', coords: [18.64, 54.35], isCapital: false, ownerKey: 'DANZIG', owners: { default: 'DANZIG', step5: 'GER', step17: 'POL' }, historicalNames: { default: 'Danzig (Freie Stadt Danzig)', step5: 'Danzig (Reichsgau Danzig-Westpreußen)', step17: 'Gdańsk / Danzica (Espugnata dall\'Armata Rossa — 30 Marzo 1945)', step18: 'Gdańsk (Porto di Danzica — Repubblica di Polonia)', step19: 'Gdańsk (Rzeczpospolita Polska — Cantieri Navali sul Baltico, 1947)', step47: 'Gdańsk (PRL — Proteste Operaie dei Cantieri sul Baltico, 14–19 Dic 1970)', step57: 'Gdańsk (PRL — Cantieri Navali Lenin · Accordi di Danzica 31 Ago & Nascita NSZZ Solidarność 10 Nov 1980 · Lech Wałęsa)', step58: 'Gdańsk (PRL — Sospensione di Solidarność & Arresto Lech Wałęsa sotto la Legge Marziale del 13 Dic 1981)' } },
  { id: 'lwow', name: 'Lwów', coords: [24.03, 49.84], isCapital: false, ownerKey: 'POL', owners: { default: 'POL', step5: 'SOV', step9: 'GER', step15: 'SOV' }, historicalNames: { default: 'Lwów (Kresy Południowo-Wschodnie — Polonia)', step5: 'Львов - Lvov (RSS Ucraina — URSS)', step9: 'Lemberg (Distrikt Galizien — Generalgouvernement)', step15: 'Львов - Lvov (Liberata dal 1° Fronte Ucraino — 27 Luglio 1944)' } },
  { id: 'wilno', name: 'Wilno', coords: [25.28, 54.69], isCapital: (s: number) => s >= 68, ownerKey: 'POL', owners: { default: 'POL', step5: 'LIT', step6: 'SOV', step9: 'GER', step15: 'SOV', step68: 'LIT' }, historicalNames: { default: 'Wilno (Kresy Północno-Wschodnie — Polonia)', step5: 'Vilnius (Lietuvos Respublika)', step6: 'Вильнюс - Vilnius (RSS Lituana — URSS)', step9: 'Wilna (Generalbezirk Litauen — Reichskommissariat Ostland)', step15: 'Вильнюс - Vilnius (Liberata dal 3° Fronte Bielorusso — 13 Luglio 1944)', step68: 'Vilnius (Capitale Repubblica di Lituania — Ric. URSS 6 Set · ONU 17 Set 1991 · Fuori CSI)' } },
  { id: 'praha', name: 'Praha', coords: [14.43, 50.07], isCapital: true, ownerKey: 'CZE', owners: { default: 'CZE', step3: 'GER', step18: 'CZE' }, historicalNames: { default: 'Praha (Československá republika)', step2: 'Praha (Druhá republika Česko-Slovensko — Post-Monaco 1938)', step3: 'Prag (Protektorat Böhmen und Mähren)', step18: 'Praha (Terza Repubblica Cecoslovacca — Rivolta di Praga & Liberazione Maggio 1945)', step21: 'Praha (Repubblica Cecoslovacca — Colpo di Stato di Febbraio & Presidenza Gottwald, 1948)', step23: 'Praha (Capitale Repubblica Cecoslovacca Socialista — Riforma dei Kraje 1949 / Primo Piano Quinquennale)', step45: 'Praha (Capitale ČSSR Unitaria — Post-Primavera di Praga & Invasione Patto di Varsavia 20–21 Ago 1968 · CGF URSS)', step46: 'Praha (Capitale ČSSR Federata 1° Gen · Sacrificio Jan Palach 16 Gen · Normalizzazione Gustáv Husák 17 Apr 1969)', step66: 'Praha (Capitale ČSSR — Rivoluzione di Velluto · Pres. Václav Havel 29 Dic 1989 · ČSSR ancora vigente)', step67: 'Praha (Capitale ČSFR — Repubblica Federativa Ceca e Slovacca · 20–23 Apr 1990 · Havel)' } },
  { id: 'bratislava', name: 'Bratislava', coords: [17.11, 48.14], isCapital: (s: number) => s >= 3 && s < 17, ownerKey: 'SLO', owners: { default: 'CZE', step3: 'SLO', step17: 'CZE' }, historicalNames: { default: 'Bratislava (Československo)', step3: 'Bratislava (Slovenská republika — Tiso)', step17: 'Bratislava (Liberata dall\'Armata Rossa — 4 Aprile 1945 / Ritorno alla Repubblica Cecoslovacca)', step21: 'Bratislava (Slovacchia — Repubblica Cecoslovacca, Regime KSČ/KSS 1948)' } },
  { id: 'budapest', name: 'Budapest', coords: [19.04, 47.5], isCapital: true, ownerKey: 'HUN', owners: { default: 'HUN', step17: 'HUN' }, historicalNames: { default: 'Budapest (Magyar Királyság — Horthy)', step16: 'Budapest (Assedio di Festung Budapest — 70.000 Truppe Asse Accerchiate)', step17: 'Budapest (Liberata dall\'Armata Rossa — Febbraio 1945 / Governo Nazionale Provvisorio)', step19: 'Budapest (Seconda Repubblica d\'Ungheria — Tildy / Nagy, Trattato di Parigi 1947)', step21: 'Budapest (Seconda Repubblica d\'Ungheria — Partito dei Lavoratori Ungheresi MDP, Giugno 1948)', step24: 'Budapest (Capitale della Repubblica Popolare Ungherese — Costituzione del 20 Agosto 1949)', step33: 'Budapest (Rivoluzione Ungherese 23 Ott–11 Nov · Operazione Turbine 4 Nov & Governo Kádár · Bandiera Senza Stemma)', step34: 'Budapest (Repubblica Popolare Ungherese — Governo Kádár & Legge II del 23 Mag 1957 · Bandiera Tricolore Pura)', step65: 'Budapest (Repubblica Popolare Ungherese — Fine Era Kádár 22 Mag · Károly Grósz & PM Miklós Németh 24 Nov 1988)', step66: 'Budapest (Capitale Repubblica d Ungheria — Frontiera Aperta 10–11 Set · Proclamazione 23 Ott 1989)', step67: 'Budapest (Repubblica d’Ungheria — PM József Antall & Stemma Coronato 3 Lug 1990)' } },
  { id: 'cluj', name: 'Cluj', coords: [23.59, 46.77], isCapital: false, ownerKey: 'ROM', owners: { default: 'ROM', step7: 'HUN', step16: 'ROM' }, historicalNames: { default: 'Cluj (Regatul României — Transilvania)', step7: 'Kolozsvár (Magyar Királyság — Észak-Erdély)', step16: 'Cluj (Transilvania Settentrionale Liberata & Restituita alla Romania, Ottobre 1944)' } },
  { id: 'bucuresti', name: 'București', coords: [26.1, 44.43], isCapital: true, ownerKey: 'ROM', historicalNames: { default: 'București (România Mare)', step7: 'București (Statul Național Legionar — Antonescu)', step8: 'București (Regimul Antonescu / Patto Tripartito)', step15: 'București (Colpo di Stato Re Michele I — Romania Cobelligerante Alleata)', step19: 'București (Regno di Romania — Trattato di Parigi 1947)', step20: 'București (Repubblica Popolare Romena — Abdicazione di Re Michele I, 30 Dicembre 1947)', step21: 'București (Repubblica Popolare Romena — Costituzione 13 Aprile & Nazionalizzazioni, 1948)', step29: 'București (Repubblica Popolare Romena — Nuova Costituzione & Stemma con Stella Rossa del 24 Settembre 1952)', step66: 'București (Romania — Rivoluzione Dic 1989 · Esecuzione Ceaușescu 25 Dic · FSN & ROM_1989 27 Dic)' } },
  { id: 'ploiesti', name: 'Ploiești', coords: [26.02, 44.94], isCapital: false, ownerKey: 'ROM', historicalNames: { default: 'Ploiești (Campi Petroliferi Astra Română)', step7: 'Ploiești (Deutsche Heeresmission / Pozzi Strategici Asse)', step12: 'Ploiești (Campi Petroliferi Strategici Asse — Vigilia Operazione Tidal Wave)', step15: 'Ploiești (Liberata dall\'Armata Rossa e Truppe Romene — 30 Agosto 1944)' } },
  { id: 'beograd', name: 'Београд - Beograd', coords: [20.46, 44.82], isCapital: true, ownerKey: 'YUG', owners: { default: 'YUG', step8: 'GER', step16: 'DFJ', step69: 'FRY' }, historicalNames: { default: 'Београд - Beograd (Regno di Jugoslavia)', step8: 'Belgrad (Militärverwaltung in Serbien / Wehrmacht)', step9: 'Београд - Beograd (Governo di Salvezza Nazionale del Gen. Nedić)', step16: 'Београд - Beograd (Liberata dall\'Armata Rossa e dai Partigiani di Tito — 20 Ottobre 1944)', step17: 'Београд - Beograd (Capitale della Demokratska Federativna Jugoslavija — Maresciallo Tito)', step19: 'Београд - Beograd (Capitale della Repubblica Federativa Popolare di Jugoslavia — Tito)', step21: 'Београд - Beograd (FNRJ — Rottura Tito-Stalin & Espulsione dal Cominform, 28 Giugno 1948)', step64: 'Београд - Beograd (RSFJ — VIII Sessione Lega Comunisti di Serbia Set 1987 · Ascesa Slobodan Milošević · Autonomie Kosovo/Vojvodina Intatte)', step65: 'Београд - Beograd (RSFJ — Rivoluzione Anti-Burocratica Ott–Nov 1988 · Slobodan Milošević · Autonomie Kosovo/Vojvodina Ancora Intatte)', step66: 'Београд - Beograd (RSFJ — Revoca Autonomie Kosovo/Vojvodina 28 Mar & Gazimestan 28 Giu 1989)', step69: 'Београд - Beograd (Capitale RFJ Serbia–Montenegro — 27 Apr 1992 · Embargo Ris. ONU 757 · FRY_1992)' } },
  { id: 'zagreb', name: 'Zagreb', coords: [15.98, 45.81], isCapital: (s: number) => (s >= 8 && s < 18) || s >= 68, ownerKey: 'YUG', owners: { default: 'YUG', step8: 'CRO', step18: 'DFJ', step68: 'HRV_REP' }, historicalNames: { default: 'Zagreb (Savska Banovina — Jugoslavia)', step4: 'Zagreb (Banovina Hrvatska)', step8: 'Zagreb (Glavni grad Nezavisne Države Hrvatske — NDH)', step17: 'Zagreb (Ridotto Ustaša e Wehrmacht Heeresgruppe E sotto Assedio — Ante Pavelić)', step18: 'Zagreb (Liberata dalla 1ª e 2ª Armata Jugoslava — Maggio 1945 / RP Croazia)', step21: 'Zagreb (RP Croazia — FNRJ Indipendente dal Cominform, 1948)', step40: 'Zagreb (Capoluogo RS Croazia — SFRJ, Costituzione 7 Apr 1963)', step68: 'Zagreb (Capitale Repubblica di Croazia — Indip. 8 Ott 1991 · CRO_1990)', step69: 'Zagreb (Capitale Repubblica di Croazia — CEE 15 Gen & ONU 22 Mag 1992 · UNPROFOR)' } },
  { id: 'sarajevo', name: 'Sarajevo', coords: [18.41, 43.85], isCapital: (s: number) => s >= 69, ownerKey: 'YUG', owners: { default: 'YUG', step8: 'CRO', step17: 'DFJ', step69: 'BIH' }, historicalNames: { default: 'Sarajevo (Drinska Banovina — Jugoslavia)', step8: 'Sarajevo (Velika župa Vrhbosna — Nezavisna Država Hrvatska)', step17: 'Sarajevo (Operazione Sarajevo — Liberata dal 2°, 3° e 5° Corpo NOVJ, 6 Aprile 1945)', step21: 'Sarajevo (RP Bosnia-Erzegovina — FNRJ, 1948)', step69: 'Sarajevo (Capitale Assediata Rep. di Bosnia ed Erzegovina — Indip. 3 Mar / ONU 22 Mag 1992 · BIH_1992)' } },
  { id: 'ljubljana', name: 'Ljubljana', coords: [14.51, 46.05], isCapital: (s: number) => s >= 68, ownerKey: 'YUG', owners: { default: 'YUG', step8: 'ITA', step13: 'OZAK', step18: 'DFJ', step68: 'SVN_REP' }, historicalNames: { default: 'Ljubljana (Dravska Banovina — Jugoslavia)', step8: 'Lubiana (Capoluogo Provincia di Lubiana — Regno d\'Italia)', step13: 'Laibach / Lubiana (Operationszone Adriatisches Küstenland — Leon Rupnik & Slovensko Domobranstvo)', step17: 'Laibach / Lubiana (Presidio OZAK Wehrmacht & Slovensko Domobranstvo)', step18: 'Ljubljana (Liberata il 9 Maggio 1945 — Repubblica Popolare di Slovenia / Jugoslavia)', step21: 'Ljubljana (RP Slovenia — FNRJ Non Allineata, 1948)', step40: 'Ljubljana (Capoluogo RS Slovenia — SFRJ, Costituzione 7 Apr 1963)', step52: 'Ljubljana (RS Slovenia — SFRJ · Trattato di Osimo 10 Nov 1975 con l\'Italia)', step68: 'Ljubljana (Capitale Repubblica di Slovenia — Indip. 8 Ott 1991 · SVN_1991)', step69: 'Ljubljana (Capitale Repubblica di Slovenia — CEE 15 Gen & ONU 22 Mag 1992 · SVN_1991)' } },
  { id: 'split', name: 'Split', coords: [16.44, 43.51], isCapital: false, ownerKey: 'YUG', owners: { default: 'YUG', step8: 'ITA', step13: 'CRO', step16: 'DFJ' }, historicalNames: { default: 'Split (Primorska Banovina — Jugoslavia)', step8: 'Spalato (Capoluogo Provincia di Spalato / Dalmazia — Regno d\'Italia)', step13: 'Spalato / Split (Annessione alla NDH Croata — Presidio Wehrmacht)', step16: 'Split (Liberata dall\'8° Corpo d\'Armata della NOVJ — 26 Ottobre 1944)', step17: 'Split (Base Navale e Logistica della NOVJ e della Mornarica Jugoslava)', step21: 'Split (Base Principale della Jugoslovenska Ratna Mornarica — FNRJ, 1948)' } },
  { id: 'athina', name: 'Αθήνα - Athīna', coords: [23.73, 37.98], isCapital: true, ownerKey: 'GRE', owners: { default: 'GRE', step8: 'GER', step16: 'GRE' }, historicalNames: { default: 'Αθήνα - Athīna (Vasileion tīs Ellados)', step7: 'Αθήνα - Athīna ("OXI" — Belligerante Alleato)', step8: 'Αθήνα - Athīna (Ellīnikī Politeia / Occupazione Italo-Tedesca)', step13: 'Αθήνα - Athīna (Occupazione Militare Tedesca Esclusiva — Militärverwaltung Südgriechenland)', step16: 'Αθήνα - Athīna (Dekemvriana: Battaglia di Atene — Forze Britanniche Scobie vs ELAS)', step17: 'Αθήνα - Athīna (Post-Varkiza — Reggenza Damaskinos & Crisi Politica)', step18: 'Αθήνα - Athīna (Regno di Grecia — Terrore Bianco & Vigilia Guerra Civile)', step19: 'Αθήνα - Athīna (Regno di Grecia — Re Paolo I, PM Sofoulis & Dottrina Truman 1947)', step21: 'Αθήνα - Athīna (Regno di Grecia — Offensiva Operazione Koronis su Grammos, Giugno 1948)', step23: 'Αθήνα - Athīna (Regno di Grecia — Comando Gen. Papagos · Peloponneso & Karpenisi Riconquistati, Giu 1949)', step24: 'Αθήνα - Athīna (Regno di Grecia — Fine Guerra Civile dopo il Cessate il Fuoco KKE/DSE del 16 Ottobre 1949)', step29: 'Αθήνα - Athīna (Regno di Grecia — Membro NATO dal 18 Feb 1952 · Governo Maresciallo Papagos Nov 1952)' } },
  { id: 'sofia', name: 'София - Sofia', coords: [23.32, 42.7], isCapital: true, ownerKey: 'BUL', owners: { default: 'BUL', step15: 'BUL' }, historicalNames: { default: 'София - Sofia (Zarato di Bulgaria)', step8: 'София - Sofia (Adesione al Patto Tripartito Asse)', step15: 'София - Sofia (Colpo di Stato del Fronte Patriottico & Ingresso Armata Rossa — 9 Settembre 1944)', step17: 'София - Sofia (Bulgaria Belligerante a Fianco degli Alleati — 1ª Armata Bulgara sul Fronte Austriaco)', step19: 'София - Sofia (Repubblica Popolare di Bulgaria — Georgi Dimitrov, 1947)', step21: 'София - Sofia (Repubblica Popolare di Bulgaria — Costituzione Dimitrov & Piano Marshall Rifiutato, 1948)', step66: 'София - Sofia (Bulgaria — Deposizione Todor Živkov 10 Nov · Petăr Mladenov 1989)', step67: 'Sofia (Repubblica di Bulgaria — 15 Nov 1990 · Tricolore BUL_1990 27 Nov)' } },
  { id: 'tirana', name: 'Tirana', coords: [19.82, 41.33], isCapital: true, ownerKey: 'ALB', owners: { default: 'ALB', step4: 'ITA', step13: 'GER', step16: 'ALB' }, historicalNames: { default: 'Tirana (Regno d\'Albania — Re Zog I)', step4: 'Tirana (Mbretëria Shqiptare — Unione Personale Corona d\'Italia)', step13: 'Tirana (Occupazione Militare Tedesca — Wehrmacht Heeresgruppe E & Këshilli i Naltë i Regjencës)', step16: 'Tirana (Liberata dall\'Esercito di Liberazione Nazionale Albanese — 17 Novembre 1944)', step17: 'Tirana (Governo Democratico d\'Albania — Enver Hoxha)', step21: 'Tirana (Repubblica Popolare d\'Albania — Enver Hoxha / Allineamento Cominform, 1948)', step45: 'Tirana (Capitale Repubblica Popolare d’Albania — Uscita Formale dal Patto di Varsavia 13 Set 1968 · Enver Hoxha)', step62: 'Tirana (Albania Socialista — Morte Enver Hoxha 11 Apr & Successione Ramiz Alia 13 Apr 1985)', step114: "Tirana (Principato d'Albania — Capitale Provvisoria a Durazzo sotto Guglielmo di Wied)", step115: "Tirana (Repubblica dell'Albania Centrale — Essad Pascià Toptani · Ott 1913)" } },
  { id: 'helsinki', name: 'Helsinki', coords: [24.93, 60.16], isCapital: true, ownerKey: 'FIN', historicalNames: { default: 'Helsinki (Suomen Tasavalta)', step5: 'Helsinki (Talvisota / Guerra d\'Inverno)', step9: 'Helsinki (Jatkosota / Guerra di Continuazione)', step18: 'Helsinki (Repubblica di Finlandia — Presidenza Mannerheim / Paasikivi, Post-Armistizio)' } },
  { id: 'mariehamn', name: 'Mariehamn', coords: [19.94, 60.1], isCapital: false, ownerKey: 'FIN', historicalNames: { default: 'Mariehamn (Åland / Demilitariserad Zon)' } },
  { id: 'stockholm', name: 'Stockholm', coords: [18.06, 59.33], isCapital: true, ownerKey: 'SWE', historicalNames: { default: 'Stockholm (Konungariket Sverige / Neutralitet)' } },
  { id: 'oslo', name: 'Oslo', coords: [10.75, 59.91], isCapital: true, ownerKey: 'NOR', owners: { default: 'NOR', step6: 'GER', step18: 'NOR' }, historicalNames: { default: 'Oslo (Kongeriket Norge)', step6: 'Oslo (Reichskommissariat Norwegen / Quisling & Terboven)', step18: 'Oslo (Norvegia Liberata — Ritorno di Re Haakon VII, Maggio 1945)', step114: 'Kristiania (Capitale del Regno di Norvegia — Pre-Oslo 1° Gen 1925)', step115: 'Kristiania (Capitale del Regno di Norvegia — Pre-Oslo 1° Gen 1925)' } },
  { id: 'reykjavik', name: 'Reykjavík', coords: [-21.94, 64.15], isCapital: true, ownerKey: 'ICE', owners: { default: 'ICE', step6: 'UK', step9: 'USA', step15: 'ICE' }, historicalNames: { default: 'Reykjavík (Konungsríkið Ísland / Neutralitet)', step6: 'Reykjavík (Operazione Fork — Occupazione Preventiva Britannica)', step9: 'Reykjavík (Iceland Base Command USA — Operazione Indigo & Blessað stríðið)', step14: 'Reykjavík (Vigilia Repubblica d\'Islanda — Plebiscito Maggio 1944 & Difesa USA)', step15: 'Reykjavík (Lýðveldið Ísland — Proclamazione Repubblica 17 Giugno 1944)', step18: 'Reykjavík (Lýðveldið Ísland — Smilitarizzazione Postbellica & Nýsköpun, 1945)', step19: 'Reykjavík (Lýðveldið Ísland — Ritiro Militare USA & Membro ONU, 1947)' } },
  { id: 'torshavn', name: 'Tórshavn', coords: [-6.77, 62.01], isCapital: false, ownerKey: 'DEN', owners: { default: 'DEN', step6: 'UK', step18: 'DEN' }, historicalNames: { default: 'Tórshavn (Færø Amt — Regno di Danimarca / Amtmand C.A. Hilbert)', step6: 'Tórshavn (Operazione Valentine 12–13 Apr 1940 & Riconoscimento Merkið 25 Apr 1940)', step10: 'Tórshavn (Presidio Britannico GIUK & Aeroporto di Vágar 1942–1944)', step18: 'Tórshavn (Ritiro Britannico 16 Set 1945 — Ritorno Sovranità Danese)', step19: 'Tórshavn (Post-Referendum 14 Set 1946 & Negoziati Autonomia, 1947)', step21: 'Tórshavn (Capoluogo Autonomo Home Rule Act 23 Mar 1948 · Løgmaður A. Samuelsen)', step23: 'Tórshavn (Føroya Landsstýri — Perimetro NATO GIUK dal 1949)', step32: 'Tórshavn / Klaksvík (Crisi di Klaksvík Apr–Mag 1955 · Home Rule)', step36: 'Tórshavn (Zona Pesca 12 Miglia 1959 & Stazione Radar NATO Sornfelli)', step37: 'Tórshavn (Regno di Danimarca · Løgmaður P.M. Dam · Sornfelli GIUK & EFTA 1960)' } },
  { id: 'narvik', name: 'Narvik', coords: [17.43, 68.44], isCapital: false, ownerKey: 'NOR', owners: { default: 'NOR', step6: 'GER', step18: 'NOR' }, historicalNames: { default: 'Narvik (Terminale Ferroviario del Ferro Svedese)', step6: 'Narvik (Battaglie di Narvik / Presidio Gebirgsjäger Wehrmacht)', step18: 'Narvik (Porto Norvegese Liberato — Ricostruzione, Maggio 1945)' } },
  { id: 'kobenhavn', name: 'København', coords: [12.57, 55.68], isCapital: true, ownerKey: 'DEN', historicalNames: { default: 'København (Kongeriget Danmark)', step6: 'København (Militärbefehlshaber Dänemark / Occupazione Tedesca)', step18: 'København (Danimarca Liberata — Resa del Generale Lindemann, 5 Maggio 1945)' } },
  { id: 'tallinn', name: 'Tallinn', coords: [24.75, 59.44], isCapital: true, ownerKey: 'EST', owners: { default: 'EST', step6: 'SOV', step9: 'GER', step16: 'SOV', step68: 'EST' }, historicalNames: { default: 'Tallinn (Eesti Vabariik)', step6: 'Таллин - Tallinn (RSS Estone — URSS)', step9: 'Reval (Generalbezirk Estland — Reichskommissariat Ostland)', step16: 'Таллин - Tallinn (RSS Estone — Liberata dall\'Armata Rossa, 22 Settembre 1944)', step68: 'Tallinn (Capitale Repubblica di Estonia — ONU 17 Set 1991 · Fuori CSI)' } },
  { id: 'riga', name: 'Rīga', coords: [24.11, 56.95], isCapital: true, ownerKey: 'LAT', owners: { default: 'LAT', step6: 'SOV', step9: 'GER', step16: 'SOV', step68: 'LAT' }, historicalNames: { default: 'Rīga (Latvijas Republika)', step6: 'Рига - Riga (RSS Lettone — URSS)', step9: 'Riga (Reichskommissariat Ostland)', step16: 'Рига - Riga (RSS Lettone — Liberata dall\'Armata Rossa, 13 Ottobre 1944)', step68: 'Rīga (Capitale Repubblica di Lettonia — ONU 17 Set 1991 · Fuori CSI)' } },
  { id: 'kaunas', name: 'Kaunas', coords: [23.9, 54.9], isCapital: true, ownerKey: 'LIT', owners: { default: 'LIT', step6: 'SOV', step9: 'GER', step15: 'SOV' }, historicalNames: { default: 'Kaunas (Capitale Provvisoria Lituana)', step6: 'Каунас - Kaunas (RSS Lituana — URSS)', step9: 'Kauen (Generalbezirk Litauen — Reichskommissariat Ostland)', step15: 'Каунас - Kaunas (RSS Lituana — Liberata dall\'Armata Rossa, 1° Agosto 1944)' } },
  { id: 'madrid', name: 'Madrid', coords: [-3.7, 40.41], isCapital: true, ownerKey: 'SPR', owners: { default: 'SPR', step4: 'SPA' }, historicalNames: { default: 'Madrid (República Española — No Pasarán)', step4: 'Madrid (Capital de España — Dictadura de Franco)', step52: 'Madrid (Regno di Spagna — Morte di Franco 20 Nov · Re Juan Carlos I 22 Nov 1975 · Inizio Transizione)', step54: 'Madrid (Regno di Spagna — Prime Elezioni Democratiche 15 Giu 1977 · PM Adolfo Suárez UCD · Patto della Moncloa · SPA_1977)', step55: 'Madrid (Regno di Spagna — Costituzione Democratica approvata 6 Dic & in Vigore 29 Dic 1978 · Stato delle Autonomie)', step58: 'Madrid (Regno di Spagna — Fallito Golpe del 23-F · PM Leopoldo Calvo-Sotelo · Bandiera Costituzionale SPA_1981 19 Dic 1981 · Pre-NATO 1982)', step59: 'Madrid (Regno di Spagna — 16° Membro NATO 30 Mag · Vittoria PSOE & PM Felipe González 2 Dic 1982 · SPA_1981)', step62: 'Madrid (Regno di Spagna — Firma Trattato Adesione CEE 12 Giu Effettiva 1° Gen 1986 · Riapertura Confine Gibilterra 5 Feb 1985)', step63: 'Madrid (Regno di Spagna — Membro CEE 1° Gen 1986 · Referendum NATO 12 Mar Sì 52,5% · Felipe González)' } },
  { id: 'barcelona', name: 'Barcelona', coords: [2.17, 41.38], isCapital: false, ownerKey: 'SPR', owners: { default: 'SPR', step4: 'SPA' }, historicalNames: { default: 'Barcelona (Generalitat de Catalunya / República Española)', step4: 'Barcelona (Capitanía General de Cataluña — Dictadura de Franco)' } },
  { id: 'burgos', name: 'Burgos', coords: [-3.7, 42.34], isCapital: (s: number) => s < 4, ownerKey: 'SPA', historicalNames: { default: 'Burgos (Junta de Defensa Nacional / Bando Nazionale)', step4: 'Burgos (Sede del Gobierno Nacional de Franco)' } },
  { id: 'sevilla', name: 'Sevilla', coords: [-5.99, 37.38], isCapital: false, ownerKey: 'SPA', historicalNames: { default: 'Sevilla (Bando Nazionale — Queipo de Llano)', step4: 'Sevilla (Región Militar Sur — España)' } },
  { id: 'lisboa', name: 'Lisboa', coords: [-9.14, 38.72], isCapital: true, ownerKey: 'POR', historicalNames: { default: 'Lisboa (Estado Novo — Salazar / Neutralidade)', step51: 'Lisboa (Rivoluzione dei Garofani 25 Apr 1974 · MFA / Pres. Francisco da Costa Gomes · Fine Estado Novo & Decolonizzazione)', step63: 'Lisboa (Capitale Repubblica Portoghese — Membro CEE 1° Gen 1986 · Pres. Mário Soares & PM Cavaco Silva)' } },
  { id: 'tripoli', name: 'Tripoli', coords: [13.19, 32.88], isCapital: true, ownerKey: 'ITA', owners: { default: 'ITA', step12: 'UK', step28: 'LBY' }, historicalNames: { default: 'Tripoli (Governatorato Generale della Libia — Italo Balbo)', step3: 'Tripoli (Capoluogo della Quarta Sponda — Provincia Metropolitana del Regno d\'Italia, 1939)', step8: 'Tripoli (Sbarco Afrikakorps & Base Navale dell\'Asse, 1941–42)', step12: 'Tripoli (British Military Administration of Tripolitania, Gennaio 1943)', step19: 'Tripoli (British Military Administration of Tripolitania — Post-Parigi 1947)', step27: 'Tripoli (BMA Tripolitania Attiva · Governo Federale Provvisorio di Libia 29 Mar 1951)', step28: 'طرابلس - Tripoli (Co-Capitale Federale del Regno Unito di Libia — Indipendenza del 24 Dicembre 1951, Re Idris I)', step46: 'طرابلس - Tripoli (Capitale Repubblica Araba Libica — Rivoluzione 1° Set 1969 · Gheddafi · LBY_1969)', step47: 'طرابلس - Tripoli (Repubblica Araba Libica — Evacuazione Completa Basi UK El Adem Mar & USA Wheelus 11 Giu 1970)', step49: 'طرابلس - Tripoli (Repubblica Araba Libica — Bandiera FAR con Falco di Quraysh LBY_1972 dal 1° Gen 1972 · Gheddafi)', step54: 'طرابلس - Tripoli (Gran Jamahiriya Araba Libica Popolare Socialista 2 Mar 1977 · Nuova Bandiera Verde LBY_1977 · Scontri con l\'Egitto Lug 1977)' } },
  { id: 'benghazi', name: 'Bengasi', coords: [20.06, 32.11], isCapital: (s: number) => s >= 28, ownerKey: 'ITA', owners: { default: 'ITA', step9: 'UK', step10: 'ITA', step11: 'UK', step28: 'LBY' }, historicalNames: { default: 'Bengasi (Comando Militare Cirenaica — Libia Italiana)', step9: 'Benghazi (Occupazione 8ª Armata Britannica — Crusader)', step10: 'Bengasi (Base Logistica Panzerarmee Afrika)', step11: 'Benghazi (Liberata dall\'8ª Armata di Montgomery, 20 Nov 1942)', step19: 'Benghazi (British Military Administration of Cyrenaica)', step28: 'بنغازي - Bengasi (Co-Capitale Federale del Regno Unito di Libia — Proclamazione d\'Indipendenza di Re Idris I, 24 Dicembre 1951)' } },
  { id: 'tobruk', name: 'Tobruk', coords: [23.97, 32.08], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step8: 'UK', step10: 'GER', step11: 'UK', step28: 'LBY' }, historicalNames: { default: 'Tobruk (Piazzaforte della Cirenaica — Libia Italiana)', step8: 'Tobruk (Assedio dell\'Afrikakorps / 9th Australian Division)', step9: 'Tobruk (Liberata dall\'Operazione Crusader)', step10: 'Tobruk (Conquistata da Rommel, 21 Giugno 1942)', step11: 'Tobruk (Liberata dall\'8ª Armata Britannica, 13 Nov 1942)', step19: 'Tobruk (British Military Administration of Cyrenaica)', step28: 'طبرق - Tobruk (Provincia Federata della Cirenaica — Regno Unito di Libia, 24 Dicembre 1951)' } },
  { id: 'el_alamein', name: 'العلمين - El Alamein', coords: [28.95, 30.84], isCapital: false, ownerKey: 'EGY', owners: { default: 'EGY', step35: 'UAR', step48: 'EGY' }, historicalNames: { default: 'العلمين - El Alamein (Regno d\'Egitto)', step10: 'العلمين - El Alamein (Linea Difensiva 8ª Armata / Massima Penetrazione Asse)', step11: 'العلمين - El Alamein (Sfondamento Decisivo 8ª Armata Montgomery, 4 Nov 1942)', step19: 'العلمين - El Alamein (Regno d\'Egitto Sovrano)', step35: 'العلمين - El Alamein (Regione Meridionale / Egitto — Repubblica Araba Unita, 1958)', step48: 'العلمين - El Alamein (Repubblica Araba d\'Egitto · 2 Set 1971)' } },
  { id: 'cairo', name: 'القاهرة - Al-Qahirah', coords: [31.23, 30.04], isCapital: true, ownerKey: 'EGY', owners: { default: 'EGY', step35: 'UAR', step48: 'EGY' }, historicalNames: { default: 'القاهرة - Al-Qahirah (Regno d\'Egitto / HQ Middle East Command Britannico)', step19: 'القاهرة - Al-Qahirah (Regno d\'Egitto Sovrano — Evacuazione Britannica, Marzo 1947)', step21: 'القاهرة - Al-Qahirah (Capitale del Regno d\'Egitto — Quartier Generale Lega Araba, Guerra del 1948)', step28: 'القاهرة - Al-Qahirah (Abrogazione Unilaterale del Trattato del 1936 e del Condominio sul Sudan, Ott 1951 · Re Faruq I ancora sul trono)', step29: 'القاهرة - Al-Qahirah (Rivoluzione Ufficiali Liberi 23–26 Lug 1952 · Re Fuad II ancora Regno d\'Egitto con bandiera 1923 fino al Giu 1953)', step30: 'القاهرة - Al-Qahirah (Capitale della Repubblica d\'Egitto Proclamata il 18 Giu 1953 · Pres. Naguib & Vice PM Nasser)', step31: 'القاهرة - Al-Qahirah (Capitale Repubblica d\'Egitto — Accordo di Suez 19 Ott & Nasser Pieno Leader dopo 14 Nov 1954)', step33: 'القاهرة - Al-Qahirah (Capitale Repubblica d\'Egitto — Pres. Gamal Abdel Nasser · Nazionalizzazione Canale 26 Lug & Crisi di Suez 1956)', step34: 'القاهرة - Al-Qahirah (Capitale Repubblica d\'Egitto — Pres. Nasser · Ritiro Israeliano da Sinai/Gaza Mar & Canale Riaperto Apr 1957)', step35: 'القاهرة - Al-Qahirah (Capitale della Repubblica Araba Unita / RAU — Unificazione Egitto-Siria 22 Feb 1958 · Pres. Gamal Abdel Nasser)', step47: 'القاهرة - Al-Qahirah (Capitale RAU — Cessate il Fuoco Piano Rogers Ago · Morte di Nasser 28 Set & Pres. Anwar al-Sadat 15 Ott 1970)', step48: 'القاهرة - Al-Qahirah (Capitale della Repubblica Araba d\'Egitto · 2 Set 1971 · Pres. Anwar al-Sadat · Bandiera 2 stelle fino al 31 Dic 1971)', step49: 'القاهرة - Al-Qahirah (Capitale Repubblica Araba d\'Egitto — Bandiera FAR EGY_1972 · Espulsione Consiglieri URSS Lug 1972 · Sadat)', step54: 'القاهرة - Al-Qahirah (Repubblica Araba d\'Egitto — Scontri Libia Lug & Storica Visita di Sadat a Gerusalemme 19–21 Nov 1977)', step56: 'القاهرة - Al-Qahirah (Repubblica Araba d\'Egitto — Trattato di Pace con Israele 26 Mar · Sospesa Lega Araba 31 Mar & Recupero Sinai Ovest 1979)', step58: 'القاهرة - Al-Qahirah (Repubblica Araba d\'Egitto — Assassinio Anwar Sadat 6 Ott · Pres. Hosni Mubarak dal 14 Ott 1981 · EGY_1972)', step59: 'القاهرة - Al-Qahirah (Repubblica Araba d\'Egitto — Evacuazione Finale Sinai 25 Apr 1982 Tranne Taba · MFO & Mubarak · EGY_1972)', step61: 'القاهرة - Al-Qahirah (Repubblica Araba d\'Egitto — Nuova Bandiera con Aquila di Saladino EGY_1984 4 Ott 1984 · Pres. Hosni Mubarak)', step65: 'القاهرة - Al-Qahirah (Repubblica Araba d\'Egitto — Lodo Arbitrale Taba Favorevole 29 Set 1988 · Riconsegna Fisica Mar 1989)', step66: 'القاهرة - Al-Qahirah (Egitto — Taba Resa 15 Mar & Riammissione Lega Araba 23 Mag 1989)' } },
  { id: 'alexandria', name: 'الإسكندرية - Al-Iskandariyah', coords: [29.91, 31.2], isCapital: false, ownerKey: 'EGY', owners: { default: 'EGY', step35: 'UAR', step48: 'EGY' }, historicalNames: { default: 'الإسكندرية - Al-Iskandariyah (HQ Mediterranean Fleet — Royal Navy)', step19: 'الإسكندرية - Al-Iskandariyah (Porto Sovrano Egiziano — Post-Evacuazione Britannica, Marzo 1947)', step21: 'الإسكندرية - Al-Iskandariyah (Base Principale della Regia Marina Egiziana — Operazioni Marittime 1948)', step35: 'الإسكندرية - Al-Iskandariyah (Porto Principale della RAU / Regione Meridionale Egitto — 1958)', step48: 'الإسكندرية - Al-Iskandariyah (Porto Principale della Repubblica Araba d\'Egitto · 1971)' } },
  { id: 'port_said', name: 'بور سعيد - Port Said', coords: [32.3, 31.26], isCapital: false, ownerKey: 'EGY', owners: { default: 'EGY', step35: 'UAR', step48: 'EGY' }, historicalNames: { default: 'بور سعيد - Port Said (Ingresso Canale di Suez)', step19: 'بور سعيد - Port Said (Zona del Canale di Suez — Presidio Britannico)', step28: 'بور سعيد - Port Said (Zona del Canale di Suez — Guerriglia Armata Egiziana contro la Guarnigione Britannica, Ott–Dic 1951)', step31: 'بور سعيد - Port Said (Canale di Suez — Accordo Anglo-Egiziano del 19 Ott 1954 di Evacuazione in 20 Mesi)', step33: 'بور سعيد - Port Said (Sbarco Anglo-Francese 5–6 Nov · Evacuazione Completata il 22 Dic 1956 con Caschi Blu UNEF -> EGY)', step34: 'بور سعيد - Port Said (Canale di Suez Riaperto al Traffico Mondiale nell\'Aprile 1957 — Controllo Egiziano)', step35: 'بور سعيد - Port Said (Canale di Suez sotto Sovranità della Repubblica Araba Unita — 1958)', step48: 'بور سعيد - Port Said (Canale di Suez Chiuso · Repubblica Araba d\'Egitto · 1971)', step52: 'بور سعيد - Port Said (Canale di Suez Riaperto il 5 Giu 1975 · Repubblica Araba d\'Egitto · Sinai II)' } },
  { id: 'suez', name: 'السويس - Suez', coords: [32.55, 29.97], isCapital: false, ownerKey: 'EGY', owners: { default: 'EGY', step35: 'UAR', step48: 'EGY' }, historicalNames: { default: 'السويس - Suez (Sbocco Canale di Suez / Mar Rosso)', step19: 'السويس - Suez (Zona del Canale di Suez — Presidio Britannico)', step28: 'السويس - Suez (Zona del Canale di Suez — Scontri Armati e Guerriglia dopo l\'Abrogazione del Trattato del 1936, Ott–Dic 1951)', step31: 'السويس - Suez (Base del Canale — Avvio Ritiro Scaglionato Britannico post-Accordo del 19 Ott 1954)', step33: 'السويس - Suez (Canale Nazionalizzato il 26 Lug · Bloccato dai Relitti & Presidio ONU UNEF post-22 Dic 1956)', step34: 'السويس - Suez (Canale Sgomberato & Riaperto Apr 1957 · Sinai Liberato da Israele il 7–8 Mar 1957)', step35: 'السويس - Suez (Canale di Suez — Autorità RAU sul Mar Rosso, 1958)', step48: 'السويس - Suez (Repubblica Araba d\'Egitto · Linea Fronte Post-Attrito 1971)', step52: 'السويس - Suez (Canale Riaperto 5 Giu 1975 & Disimpegno Sinai II 4 Set 1975 · Abu Rudeis all\'Egitto)' } },
  { id: 'mersa_matruh', name: 'مرسى مطروح - Mersa Matruh', coords: [27.24, 31.35], isCapital: false, ownerKey: 'EGY', owners: { default: 'EGY', step10: 'GER', step11: 'EGY', step19: 'EGY', step35: 'UAR', step48: 'EGY' }, historicalNames: { default: 'مرسى مطروح - Mersa Matruh (Piazzaforte Western Desert)', step7: 'مرسى مطروح - Mersa Matruh (Fronte Sidi Barrani / Western Desert Force)', step9: 'مرسى مطروح - Mersa Matruh (Base Avanzata VIII Armata — Crusader)', step10: 'Mersa Matruh (Presa da Rommel — Avanzata Panzerarmee)', step11: 'مرسى مطروح - Mersa Matruh (Riconquistata dall\'8ª Armata Montgomery)', step19: 'مرسى مطروح - Mersa Matruh (Regno d\'Egitto — Governatorato del Deserto Occidentale)', step35: 'مرسى مطروح - Mersa Matruh (Repubblica Araba Unita / Regione Meridionale — 1958)', step48: 'مرسى مطروح - Mersa Matruh (Repubblica Araba d\'Egitto · 1971)' } },
  { id: 'khartoum', name: 'الخرطوم - Khartoum', coords: [32.55, 15.5], isCapital: true, ownerKey: 'UK', owners: { default: 'UK', step33: 'SUD' }, historicalNames: { default: 'الخرطوم - Khartoum (Sudan Anglo-Egiziano / Sudan Defence Force)', step19: 'الخرطوم - Khartoum (Condominio Anglo-Egiziano — Post-Conferenza di Juba 1947)', step28: 'الخرطوم - Khartoum (Sudan Anglo-Egiziano — Amministrazione Effettiva Britannica · Abrogazione Egiziana Ott 1951 Non Riconosciuta)', step33: 'الخرطوم - Khartoum (Capitale della Repubblica del Sudan Sovrana — Indipendenza 1° Gennaio 1956)', step46: 'الخرطوم - Khartoum (Capitale Repubblica Democratica del Sudan — Golpe Col. Nimeiry 25 Mag 1969 · SUD_1956)', step47: 'الخرطوم - Khartoum (Repubblica Democratica del Sudan — Nuova Bandiera Pana-Araba SUD_1970 20 Mag 1970 · Pres. Nimeiry)', step48: 'الخرطوم - Khartoum (Repubblica Democratica del Sudan — Fallito Golpe Filocomunista 19–22 Lug 1971 · Nimeiry Riprende Potere · Guerra Anya-Nya nel Sud)', step62: 'الخرطوم - Khartoum (Capitale Repubblica del Sudan — Golpe Swar al-Dahab Depone Nimeiry 6 Apr 1985 · II Guerra Civile SPLA)', step66: 'الخرطوم - Khartoum (Sudan — Golpe Militare Islamista Gen. Omar al-Bashir 30 Giu 1989)' } },
  { id: 'algiers', name: 'Algeri', coords: [3.05, 36.75], isCapital: true, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'USA', step14: 'FRA', step19: 'FRA', step39: 'DZA' }, historicalNames: { default: 'Alger (Préfecture d\'Alger — France)', step6: 'Alger (Gouvernement Général — Vichy)', step11: 'Alger (Sbarco Alleato Torch / Amministrazione Darlan-Giraud)', step14: 'Alger (GPRF — Algérie Française)', step19: 'Alger (Statut Organique de l\'Algérie — Settembre 1947)', step31: 'Alger (Algérie Française — Inizio della Guerra d\'Algeria dopo il Toussaint Rouge, 1° Nov 1954)', step33: 'Alger (Algérie Française — Battaglia di Algeri & Congresso della Soummam · Min. Res. Robert Lacoste, Dic 1956)', step34: 'Alger (Algérie Française — Vittoria Francese nella Battaglia di Algeri, Gen. Massu & Linea Morice, 1957)', step38: 'Alger (Algérie Française — Putsch dei Generali 21–26 Apr · OAS & Negoziati d\'Évian 1961)', step39: 'الجزائر - Algeri (Capitale della Repubblica Democratica Popolare di Algeria — Indipendenza 3/5 Lug 1962 · Ahmed Ben Bella)' } },
  { id: 'oran', name: 'Oran', coords: [-0.63, 35.69], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'USA', step14: 'FRA', step19: 'FRA', step39: 'DZA' }, historicalNames: { default: 'Oran (Département d\'Oran — France)', step6: 'Mers el-Kébir (Attacco Navale Britannico Catapult, 3 Luglio 1940)', step11: 'Oran (Sbarco Alleato Torch / Center Task Force USA)', step19: 'Oran (Département d\'Oran & Mers-el-Kébir — Union Française)', step39: 'وهران - Oran / Mers el-Kébir (Algeria Indipendente · Base Navale Francese di Mers el-Kébir in Concessione per Accordi di Évian fino al 1968)', step45: 'وهران - Oran / Mers el-Kébir (Algeria — Evacuazione Francese Completata 31 Gen–1° Feb 1968 · Piena Sovranità Algerina)' } },
  { id: 'tunis', name: 'Tunisi', coords: [10.18, 36.8], isCapital: true, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'GER', step12: 'FRA', step19: 'FRA', step33: 'TUN' }, historicalNames: { default: 'Tunis (Protectorat Français de Tunisie)', step6: 'Tunis (Protectorat de Tunisie — Vichy)', step11: 'Tunisi (Testa di Ponte dell\'Asse — Gen. Walther Nehring)', step12: 'Tunis (Liberazione Alleata — Sfilata della Vittoria 1ª e 8ª Armata, Maggio 1943)', step19: 'Tunis (Protectorat de Tunisie — Union Française / Lamine Bey)', step33: 'تونس - Tunis (Capitale del Regno Sovrano di Tunisia — Indipendenza 20 Mar 1956 · Bey & PM Habib Bourguiba)', step34: 'تونس - Tunis (Capitale della Repubblica di Tunisia — Proclamata il 25 Lug 1957 · 1° Pres. Habib Bourguiba)', step64: 'تونس - Tunis (Repubblica di Tunisia — «Colpo di Stato Medico» 7 Nov 1987 · Zine El Abidine Ben Ali Succede a Bourguiba)' } },
  { id: 'bizerte', name: 'Bizerte', coords: [9.87, 37.27], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'GER', step12: 'FRA', step19: 'FRA', step33: 'TUN' }, historicalNames: { default: 'Bizerte (Base Navale della Marine Nationale — Tunisie)', step6: 'Bizerte (Protettorato di Tunisia — Vichy)', step11: 'Biserta (Occupazione Italo-Tedesca / Op. Anton)', step12: 'Bizerte (Base Navale Alleata nel Canale di Sicilia, Maggio 1943)', step19: 'Bizerte (Base Navale Francese — Quatrième République)', step33: 'Bizerte (Regno di Tunisia Sovrano · Base Aeronavale Strategica Ancora Presidiata dalla Francia, Dic 1956)', step38: 'Bizerte (Repubblica di Tunisia · Crisi Aeronavale di Biserta 19–23 Lug 1961 — Base Francese)', step40: 'Bizerte (Repubblica di Tunisia — Evacuazione Completa Francese della Base Aeronavale, 15 Ottobre 1963)' } },
  { id: 'casablanca', name: 'Casablanca', coords: [-7.58, 33.57], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'USA', step14: 'FRA', step19: 'FRA', step33: 'MAR' }, historicalNames: { default: 'Casablanca (Port Atlantique du Maroc)', step6: 'Casablanca (Résidence Générale Vichy)', step11: 'Casablanca (Sbarco Alleato Torch / Western Task Force Patton)', step19: 'Casablanca (Protectorat Français du Maroc — Union Française)', step33: 'الدار البيضاء - Casablanca (Porto Economico dello Stato Sovrano del Marocco — Indipendenza 2 Mar 1956)' } },
  { id: 'rabat', name: 'Rabat', coords: [-6.84, 34.02], isCapital: (s: number) => s >= 33, ownerKey: 'FRA', owners: { default: 'F_NAF', step6: 'VIC_NAF', step11: 'FRA', step33: 'MAR' }, historicalNames: { default: 'Rabat (Résidence Générale du Protectorat Français au Maroc)', step19: 'Rabat (Protectorat Français du Maroc — Union Française)', step33: 'الرباط - Rabat (Capitale dello Stato Sovrano del Marocco — Sultano Mohammed V · Indipendenza 2 Mar 1956)', step34: 'الرباط - Rabat (Capitale del Regno del Marocco — Re Mohammed V dall\'Agosto 1957 & Tangeri Integrata)' } },
  { id: 'dakar', name: 'Dakar', coords: [-17.44, 14.69], isCapital: true, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'FRA', step19: 'FRA', step37: 'SEN' }, historicalNames: { default: 'Dakar (Capitale Afrique Occidentale Française)', step6: 'Dakar (Haut-Commissariat AOF — Vichy)', step7: 'Dakar (Operazione Menace Respinta — Boisson)', step11: 'Dakar (Ralliement agli Alleati — Boisson / Darlan)', step19: 'Dakar (Haut-Commissariat AOF — Union Française, René Barthes)', step36: 'Dakar (Capitale della Federazione del Mali — Comunità Francese, Apr 1959)', step37: 'Dakar (Capitale della Repubblica del Senegal — Scissione Federazione del Mali 20 Ago 1960 · Léopold Sédar Senghor)' } },
  { id: 'brazzaville', name: 'Brazzaville', coords: [15.28, -4.26], isCapital: true, ownerKey: 'FRA', owners: { default: 'FRA', step37: 'COG' }, historicalNames: { default: 'Brazzaville (Capitale Afrique Équatoriale Française)', step6: 'Brazzaville (Capitale de la France Libre — De Gaulle / Éboué)', step19: 'Brazzaville (Capitale AEF — Union Française, Charles Luizet)', step37: 'Brazzaville (Capitale della Repubblica del Congo-Brazzaville — Indipendenza 15 Ago 1960 · Fulbert Youlou)', step45: 'Brazzaville (Capitale Repubblica del Congo — Golpe CNR Cap. Marien Ngouabi, 31 Dic 1968)', step47: 'Brazzaville (Capitale Repubblica Popolare del Congo / PRC — Bandiera Rossa COG_1970 2 Gen 1970 · Pres. Marien Ngouabi)' } },
  { id: 'leopoldville', name: 'Léopoldville', coords: [15.31, -4.32], isCapital: true, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Léopoldville (Capitale Federale Congo Belge · Riforma 1933)', step1: 'Léopoldville (Hub Fluviale OTRACO & Governo Pierre Ryckmans, 1938)', step6: 'Léopoldville (Congo Belge Libre — Proclamazione Alleata 28 Mag 1940)', step14: 'Léopoldville (Logistica Atlantica Alleata & Eco Brazzaville 1944)', step19: 'Léopoldville (Capitale Congo Belge · Riforma 1947 & Carte Mérite Civique)', step25: 'Léopoldville (Fondazione ABAKO 1950 & Cantieri Plan Décennal)', step31: 'Léopoldville (Apertura Univ. Lovanium a Kimwenza 1954 · Kasa-Vubu ABAKO)', step32: 'Léopoldville (Visita Re Baldovino Mag 1955 & Diga di Zongo)', step33: 'Léopoldville (Manifesti Conscience Africaine & ABAKO Ago 1956)', step34: 'Léopoldville (Prime Elezioni Comunali 8 Dic 1957 — Trionfo ABAKO)', step35: 'Léopoldville (Fondazione MNC Ott 1958 · Rientro Lumumba da Accra)', step36: 'Léopoldville (Moti 4–7 Gen 1959 & Disobbedienza ABAKO · Vigilia 1960)', step37: 'Léopoldville (Capitale Repubblica del Congo · Crisi del Congo, ONUC & Golpe Mobutu 1960)', step41: 'Léopoldville (Capitale Repubblica Democratica del Congo · Costituzione Luluabourg 1° Ago & Governo Moïse Tshombe 1964)', step43: 'Kinshasa (già Léopoldville — Ridenominata il 30 Giugno 1966 · Capitale RDC · Pres. Gen. Mobutu)', step48: 'Kinshasa (Capitale della Repubblica dello Zaire — Ridenominata il 27 Ott · Bandiera ZAI_1971 dal 21 Nov 1971 · Pres. Mobutu)' } },
  { id: 'matadi', name: 'Matadi', coords: [13.45, -5.82], isCapital: false, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Matadi (Porto Marittimo & Ferrovia CFMK — Provincia di Léopoldville)', step6: 'Matadi (Porto Strategico Alleato — Imbarchi Uranio Shinkolobwe & Gomma 1940)', step18: 'Matadi (Sciopero Portuali Nov 1945 & Smobilitazione Dopoguerra)', step25: 'Matadi (Espansione Portuale & Idroelettrica Plan Décennal 1950+)', step36: 'Matadi (Roccaforte Disobbedienza Civile ABAKO nel Basso Congo, 1959)', step37: 'Matadi (Porto Centrale Repubblica del Congo · Basso Congo, 1960)', step48: 'Matadi (Porto Atlantico della Repubblica dello Zaire · 1971)' } },
  { id: 'coquilhatville', name: 'Coquilhatville', coords: [18.26, 0.05], isCapital: false, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Coquilhatville (Capoluogo Provincia di Coquilhatville — 1933–1947)', step10: 'Coquilhatville (Requisizioni Belliche Gomma & Palma — Congo Libero 1942–1944)', step19: 'Coquilhatville (Capoluogo Provincia dell\'Équateur — Riforma 27 Mag 1947)', step32: 'Coquilhatville (Tappa Reale Baldovino 1955 & Flotta OTRACO)', step35: 'Coquilhatville (Circoli Évolués UNIMO & PUNA, 1958–1959)', step37: 'Coquilhatville (Provincia dell\'Équateur — Leale a Léopoldville, 1960)', step43: 'Mbandaka (già Coquilhatville — Ridenominata 30 Giugno 1966 · RDC)', step48: 'Mbandaka (Provincia dell\'Équateur — Repubblica dello Zaire · 1971)' } },
  { id: 'stanleyville', name: 'Stanleyville', coords: [25.19, 0.52], isCapital: (s: number) => s === 37, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'CON_STA', step38: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Stanleyville (Capoluogo Provincia di Stanleyville — Boyoma & Vicicongo)', step8: 'Stanleyville (Base Force Publique — Vittoria d\'Etiopia / Saïo 1941)', step19: 'Stanleyville (Capoluogo Provincia Orientale — Riforma 27 Mag 1947)', step25: 'Stanleyville (Hub Aereo Sabena & Polo INÉAC Yangambi, 1950+)', step32: 'Stanleyville (Visita Re Baldovino Mag 1955 & Diga Tshopo · Emerge Lumumba)', step33: 'Stanleyville (Caso Postale & Arresto Lumumba 1956–1957)', step35: 'Stanleyville (Roccaforte Nord-Orientale del Nuovo MNC, 1958)', step36: 'Stanleyville (Moti Ott 1959 & Arresto Lumumba 1° Nov · Trionfo MNC Dic 1959)', step37: 'Stanleyville (Capitale Rivale Repubblica Libera del Congo — Antoine Gizenga, 12 Dic 1960)', step38: 'Stanleyville (Provincia Orientale — Riunificata sotto Governo Unità Nazionale Cyrille Adoula, 1961)', step41: 'Stanleyville (RDC — Riconquistata nella Operazione Dragon Rouge il 24 Nov 1964 contro i Ribelli Simba)', step43: 'Kisangani (già Stanleyville — Ridenominata 30 Giugno 1966 · Soppressione Ammutinamento Katanghese)', step48: 'Kisangani (Haut-Zaïre — Repubblica dello Zaire · 1971)' } },
  { id: 'bukavu', name: 'Bukavu', coords: [28.83, -2.51], isCapital: false, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'CON_STA', step38: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Costermansville (Capoluogo Provincia di Costermansville — CNKi & Symétain)', step6: 'Costermansville (Retrovia Alleata Laghi Kivu–Tanganica & Stagno Maniema)', step19: 'Costermansville (Capoluogo Provincia del Kivu fino al 1953 · Riforma 1947)', step31: 'Bukavu (Capoluogo Provincia del Kivu — Ridenominata il 1° Gen 1954)', step32: 'Bukavu (Tappa Reale Baldovino Mag–Giu 1955 · Altopiani CNKi)', step35: 'Bukavu (Fondazione Movimento CEREA — Anicet Kashamura Ago 1958)', step36: 'Bukavu (Kivu — Mobilitazione CEREA & Profughi Ruandesi Nov 1959)', step37: 'Bukavu (Kivu — Allineata al Governo Rivale di Stanleyville, Dic 1960)', step38: 'Bukavu (Kivu — Riunificata nella Repubblica del Congo · Governo Adoula 1961)', step41: 'Bukavu (Kivu RDC — Difesa ANC contro i Simba Ago 1964 · Sacche nel Sud-Kivu/Fizi)', step48: 'Bukavu (Kivu — Repubblica dello Zaire · 1971)' } },
  { id: 'elisabethville', name: 'Élisabethville', coords: [27.47, -11.66], isCapital: (s: number) => s >= 37 && s < 40, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'KAT', step40: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Élisabethville (Capoluogo Provincia di Élisabethville — Copperbelt UMHK)', step6: 'Élisabethville (Spedizione Segreta Uranio Shinkolobwe 1940 — Edgar Sengier)', step9: 'Élisabethville (Sciopero Minatori UMHK Dic 1941 & Sforzo Bellico)', step14: 'Élisabethville (Riapertura Shinkolobwe 1944 — Combined Development Trust)', step19: 'Élisabethville (Capoluogo Provincia del Katanga — Riforma 27 Mag 1947)', step25: 'Élisabethville (Boom Coreano UMHK & Cantiere Base Kamina 1950+)', step33: 'Élisabethville (50° Anniversario UMHK 1956 & Ferrovia Kamina–Kabalo)', step34: 'Élisabethville (Prime Elezioni Comunali Dic 1957 · Reazione UCOL/Katanghese)', step35: 'Élisabethville (Fondazione CONAKAT Nov 1958 — Munongo & Tshombe)', step36: 'Élisabethville (Katanga — Pressione Federalista CONAKAT vs BALUBAKAT 1959)', step37: 'Élisabethville (Capitale Secessionista dello Stato del Katanga — 11 Lug 1960)', step38: 'Élisabethville (Stato del Katanga · Operazioni ONUC Morthor/Unokat Set–Dic 1961 · Moïse Tshombe)', step39: 'Élisabethville (Stato del Katanga — Conquistata dall\'ONUC nell\'Operazione Grand Slam 29–30 Dic 1962 · Tshombe Ripiega a Kolwezi)', step40: 'Élisabethville (Repubblica del Congo-Léopoldville — Fine Secessione del Katanga dopo la Resa di Kolwezi 15–21 Gen 1963)', step43: 'Lubumbashi (già Élisabethville — Ridenominata 30 Giugno 1966 · RDC)', step48: 'Lubumbashi (Regione dello Shaba / già Katanga — Repubblica dello Zaire · 1971)' } },
  { id: 'luluabourg', name: 'Luluabourg', coords: [22.41, -5.89], isCapital: false, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Luluabourg (Nodo Ferroviario BCK — Provincia di Lusambo)', step14: 'Luluabourg (Ammutinamento Force Publique 20 Feb 1944 — Provincia di Lusambo)', step19: 'Luluabourg (Provincia del Kasaï · Polo BCK con Capoluogo ancora a Lusambo)', step25: 'Luluabourg (Nuovo Capoluogo Provincia del Kasaï dal 1950)', step32: 'Luluabourg (Tappa Reale Baldovino 1955 & Espansione Ferroviaria BCK)', step34: 'Luluabourg (Tensioni Amministrative Lulua–Baluba 1957–1958)', step36: 'Luluabourg (Conflitto Lulua–Baluba Ago–Ott 1959 — Esodo Baluba a Bakwanga)', step37: 'Luluabourg (Kasaï Occidentale — Leale a Léopoldville & Base ANC 1960)', step48: 'Luluabourg / Kananga (Kasaï-Occidental — Repubblica dello Zaire · 1971)' } },
  { id: 'bakwanga', name: 'Bakwanga', coords: [23.59, -6.15], isCapital: (s: number) => s === 37, ownerKey: 'BEL', owners: { default: 'BEL', step37: 'SKAS', step38: 'COD', step48: 'ZAI' }, historicalNames: { default: 'Bakwanga (Miniere Diamanti Bécéka/Forminière — Provincia di Lusambo)', step6: 'Bakwanga (Monopolio Alleato Diamanti Industriali Boart — 1940–1945)', step19: 'Bakwanga (Distretto di Kabinda / Provincia del Kasaï · Espansione Bécéka)', step33: 'Bakwanga (50° Forminière 1956 · Oltre 70% Diamanti Industriali Occidentali)', step36: 'Bakwanga (Rifugio Esodo di Massa Baluba 1959 — MNC-Kalonji)', step37: 'Bakwanga (Capitale Stato Minerario del Sud Kasai — 8 Ago 1960 · Albert Kalonji)', step38: 'Bakwanga (Sud-Kasai — Riassorbito nella Repubblica del Congo · Arresto Kalonji Dic 1961)', step43: 'Mbuji-Mayi (già Bakwanga — Ridenominata 30 Giugno 1966 · RDC)', step48: 'Mbuji-Mayi (Kasaï-Oriental — Repubblica dello Zaire · 1971)' } },
  { id: 'addis_ababa', name: 'Addis Abeba', coords: [38.74, 9.02], isCapital: true, ownerKey: 'ITA', owners: { default: 'ETH', step1: 'ITA', step8: 'ETH', step19: 'ETH' }, historicalNames: { default: 'አዲስ አበባ - Addis Abeba (Impero d\'Etiopia)', step1: 'Addis Abeba (Capitale dell\'Africa Orientale Italiana — Sede Viceré)', step8: 'አዲስ አበባ - Addis Ababa (Liberazione Alleata 6 Apr / Rientro Negus 5 Mag 1941)', step19: 'አዲስ አበባ - Addis Abeba (Impero Sovrano d\'Etiopia — Post-Parigi 1947)', step22: 'አዲስ አበባ - Addis Abeba (Capitale Imperiale — Restituzione Ogaden Sett 1948 & Dossier Eritrea ONU)', step29: 'አዲስ አበባ - Addis Abeba (Capitale della Federazione di Etiopia ed Eritrea dal 15 Settembre 1952 — Hailé Selassié I)', step40: 'አዲስ አበባ - Addis Abeba (Impero d\'Etiopia — Sede & Fondazione dell\'OUA / Organizzazione dell\'Unità Africana, 25 Maggio 1963)', step51: 'አዲስ አበባ - Addis Abeba (Giunta Militare del Derg — Deposizione Hailé Selassié I 12 Set & Sabato di Sangue 23 Nov 1974 · ETH_1974)', step52: 'አዲስ አበባ - Addis Abeba (Etiopia Derg Socialista — Tricolore Senza Leone ETH_1975 · Tafari Benti & Mengistu)', step54: 'አዲስ አበባ - Addis Abeba (Derg — Presa del Potere Totale Col. Mengistu 3 Feb · Terrore Rosso · Guerra Ogaden & Eritrea 1977)', step64: 'አዲስ አበባ - Addis Abeba (Capitale Repubblica Democratica Popolare d\'Etiopia / PDRE — Sciolto il Derg 12 Set 1987 · Pres. Mengistu · ETH_1987)', step68: 'Addis Abeba (Governo di Transizione EPRDF — Meles Zenawi · Ingresso 28 Mag 1991 · ETH_1991)' } },
  { id: 'gondar', name: 'Gondar', coords: [37.47, 12.60], isCapital: false, ownerKey: 'ETH', owners: { default: 'ETH', step1: 'ITA', step9: 'ETH', step19: 'ETH' }, historicalNames: { default: 'ጎንደር - Gondar (Capitale Storica del Begemder)', step1: 'Gondar (Capoluogo del Governatorato dell\'Amara — AOI)', step8: 'Gondar (Ultimo Ridotto dell\'AOI Assediato — Gen. Guglielmo Nasi)', step9: 'ጎንደር - Gondar (Resa del 27 Nov 1941 — Rientro nell\'Impero d\'Etiopia)', step19: 'ጎንደር - Gondar (Provincia del Begemder-Semien — Impero d\'Etiopia)' } },
  { id: 'asmara', name: 'Asmara', coords: [38.92, 15.33], isCapital: (s: number) => s >= 68, ownerKey: 'ITA', owners: { default: 'ITA', step8: 'UK', step19: 'UK', step29: 'ETH', step68: 'ERI_EPLF' }, historicalNames: { default: 'Asmara (Capoluogo della Colonia Eritrea — Base Nord Campagna d\'Etiopia)', step1: 'Asmara (Governatorato dell\'Eritrea — AOI, "Piccola Roma")', step7: 'Asmara (Comando AOI Eritrea — Fronte di Cassala & Base Aerea)', step8: 'Asmara (Occupazione Militare Britannica — OETA)', step19: 'Asmara (British Military Administration of Eritrea — BMA)', step26: 'Asmara (BMA Eritrea — Risoluzione ONU 390 A(V) del 2 Dic 1950 per Futura Federazione con l\'Etiopia entro Set 1952)', step27: 'Asmara (BMA Eritrea Britannica — Federazione Etiopica Rimandata al Set 1952)', step28: 'Asmara (BMA Eritrea Britannica in Transizione Costituente — Federazione con l\'Etiopia solo dal 15 Settembre 1952)', step29: 'Asmara (Capitale della Regione Autonoma Federata dell\'Eritrea — Federazione con l\'Etiopia dal 15 Set 1952)', step39: 'Asmara (Capoluogo della 14ª Provincia Ordinaria dell\'Impero d\'Etiopia — Annessione del 15 Nov 1962 · Guerriglia ELF nel Bassopiano)', step51: 'Asmara (Etiopia del Derg — Presidio Post-Deposizione del Negus 12 Set 1974 · Aman Andom · ETH_1974)', step52: 'Asmara (Etiopia del Derg — Battaglia nei Sobborghi di Asmara Gen–Feb 1975 · ETH_1975)', step54: 'Asmara (Enclave Presidiata dal Derg Etiopico — Città Assediata dai Ribelli EPLF/ELF durante il 1977)', step55: 'Asmara (Liberata dall\'Assedio & Consolidata dal Derg Etiopico — Controffensiva 1978)', step56: 'Asmara (Etiopia del Derg — Comando Settore Nord dopo il Fallimento della 5ª Offensiva su Nakfa · Dic 1979)', step68: 'Asmara (Capitale De Facto Eritrea — Governo Provvisorio EPLF · Liberata 24 Mag 1991)' } },
  { id: 'mogadishu', name: 'Mogadiscio', coords: [45.34, 2.04], isCapital: (s: number) => s >= 25, ownerKey: 'ITA', owners: { default: 'ITA', step8: 'UK', step19: 'UK', step25: 'AFIS', step37: 'SOM' }, historicalNames: { default: 'Mogadiscio (Capoluogo Colonia della Somalia Italiana — Fronte Sud)', step1: 'Mogadiscio (Governatorato della Somalia — AOI)', step8: 'Mogadishu (Occupazione Militare Britannica — OETA)', step19: 'Mogadishu (British Military Administration of Somalia — BMA)', step25: 'Mogadiscio (Capitale dell\'Amministrazione Fiduciaria Italiana della Somalia — AFIS, 1° Aprile 1950)', step30: 'Mogadiscio (Capitale AFIS — Amministratore Enrico Martino, 1953)', step31: 'Mogadiscio (Capitale AFIS — Elezioni Municipali Mar 1954 & Bandiera Somala 12 Ott 1954)', step37: 'Mogadiscio (Capitale Repubblica Somala Unificata — 1° Luglio 1960 · Pres. Aden Abdullah Osman Daar)', step46: 'Mogadiscio (Capitale Repubblica Democratica Somala — Golpe Gen. Siad Barre 21 Ott 1969)', step54: 'Mogadiscio (Repubblica Democratica Somala — Guerra dell\'Ogaden 1977 & Rottura Trattato URSS 13 Nov 1977 · Gen. Siad Barre)' } },
  { id: 'mekelle', name: 'Macallè (Mekelle)', coords: [39.47, 13.50], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step8: 'ETH' }, historicalNames: { default: "Macallè (Tigrè Settentrionale Occupato dall'Italia dall'8 Nov 1935 — Fronte Nord)", step1: "Macallè (Commissariato del Tigrè — Governo dell'Eritrea AOI)", step8: "Mekelle (Liberata da Truppe Etiopiche e Britanniche nell'Apr 1941 — Impero d'Etiopia)" } },
  { id: 'harar', name: 'Harar', coords: [42.12, 9.31], isCapital: false, ownerKey: 'ETH', owners: { default: 'ETH', step1: 'ITA', step8: 'ETH' }, historicalNames: { default: "Harar (Impero d'Etiopia — Cardine Difensivo Orientale verso l'Ogaden, Gen 1936)", step1: "Harar (Capoluogo Governatorato dello Harar — AOI)", step8: "Harar (Liberata dalla 1st South African Brigade il 25 Mar 1941 — Impero d'Etiopia)" } },
  { id: 'asaita', name: 'Asaita (Aussa)', coords: [41.44, 11.57], isCapital: (s: number) => s === 0, ownerKey: 'AUSSA', owners: { default: 'AUSSA', step1: 'ITA', step8: 'ETH' }, historicalNames: { default: "Asaita / Awsa (Capitale del Sultanato Semi-Indipendente dell'Aussa — Sultano Mahammad Yayyo)", step1: "Asaita / Sardò (AOI — Ex Sultanato dell'Aussa soppresso il 1° Apr / 1° Giu 1936)", step8: "Asaita (Impero d'Etiopia Restaurato — Spedizione del 1943 vs Mahammad Yayyo)", step14: "Asaita (Sede di Sultan Alimirah Hanfare dal 1944 — Autonomia Locale nell'Impero)", step50: "Asaita (Awrajja dell'Aussa — Crisi Alimentare e Tensione Agraria Pre-Derg, Dic 1973)" } },
  { id: 'nairobi', name: 'Nairobi', coords: [36.82, -1.29], isCapital: true, ownerKey: 'UK', owners: { default: 'UK', step40: 'KEN' }, historicalNames: { default: 'Nairobi (Colonia del Kenya / King\'s African Rifles)', step29: 'Nairobi (Colonia del Kenya — Stato di Emergenza Mau Mau dal 20 Ottobre 1952 · Gov. Evelyn Baring)', step30: 'Nairobi (Colonia del Kenya — Emergenza Mau Mau · Condanna di Jomo Kenyatta 1953)', step40: 'Nairobi (Capitale del Kenya Indipendente — 12 Dicembre 1963 · PM Jomo Kenyatta)', step41: 'Nairobi (Capitale della Repubblica del Kenya — 12 Dicembre 1964 · 1° Pres. Jomo Kenyatta)' } },
  { id: 'pretoria', name: 'Pretoria', coords: [28.18, -25.74], isCapital: true, ownerKey: 'SAF', owners: { default: 'SAF', step119: 'TRANSVAAL', step120: 'TRANSVAAL', step121: 'TRANSVAAL', step122: 'TRANSVAAL', step118: 'SAF' }, historicalNames: { default: 'Pretoria (Unione Sudafricana — Union Buildings)', step122: 'Pretoria (Capitale Colonia del Transvaal — Letters Patent 6 Dic 1906)', step121: 'Pretoria (Capitale Colonia del Transvaal — PM Louis Botha)', step120: 'Pretoria (Capitale Colonia del Transvaal — PM Louis Botha)', step119: 'Pretoria (Capitale Colonia del Transvaal — Pre-Unione 31 Mag 1910)' } },
  { id: 'cape_town', name: 'Città del Capo', coords: [18.42, -33.92], isCapital: (s: number) => s >= 119 && s <= 122, ownerKey: 'SAF', owners: { default: 'SAF', step119: 'CAPE_COL', step120: 'CAPE_COL', step121: 'CAPE_COL', step122: 'CAPE_COL', step118: 'SAF' }, historicalNames: { default: 'Cape Town (Rotta del Capo / Simon\'s Town Naval Yard)', step122: 'Cape Town (Capitale Colonia del Capo — PM L. S. Jameson)', step121: 'Cape Town (Capitale Colonia del Capo — PM L. S. Jameson)', step120: 'Cape Town (Capitale Colonia del Capo — PM J. X. Merriman)', step119: 'Cape Town (Capitale Colonia del Capo — Pre-Unione 31 Mag 1910)' } },
  { id: 'tangier', name: 'Tangeri', coords: [-5.8, 35.77], isCapital: false, ownerKey: 'TANGER', owners: { default: 'TANGER', step6: 'SPA', step18: 'TANGER', step19: 'TANGER', step33: 'MAR' }, historicalNames: { default: 'Tánger (Zona de Control Internacional — Statut de 1923)', step6: 'Tánger (Ocupación Militar Española — Col. Antonio Yuste, 14 Giu 1940)', step7: 'Tánger (Scioglimento Organi Internazionali & Incorporazione Alta Comisaría, Nov 1940)', step8: 'Tánger (Consolato Terzo Reich & Spionaggio Abwehr sullo Stretto)', step11: 'Tánger (Allerta Spagnola Post-Torch & Pressione Alleata, Nov 1942)', step14: 'Tánger (Chiusura Consolato Tedesco — Accordo Maggio 1944)', step18: 'Tanger (Amministrazione Internazionale Restaurata — Accordo di Parigi, Ott 1945)', step19: 'Tanger (Zone Internationale de Tanger — Discorso di Mohammed V, 10 Apr 1947)', step21: 'Tanger (Amministratore Van Vredenburch & Rientro Italiano nel Comitato, 1948)', step23: 'Tanger (Porto Franco Internazionale & Movimento Istiqlal, 1949–1950)', step33: 'طنجة - Tangeri (Protocollo di Tangeri 29 Ott 1956 · Amministrazione de facto Marocco · Integrazione Formale 1° Gen 1957)', step34: 'طنجة - Tangeri (Regno del Marocco — Pienamente Reintegrata Giuridicamente dal 1° Gennaio 1957 · Re Mohammed V)' } },
  { id: 'tetuan', name: 'Tetuán', coords: [-5.37, 35.57], isCapital: false, ownerKey: 'SPR', owners: { default: 'SPR', step1: 'SPA', step33: 'MAR' }, historicalNames: { default: 'Tetuán (Alta Comisaría — Segunda República Española)', step1: 'Tetuán (Culla Alzamiento 1936 & Ponte Aereo Franco / Beigbeder)', step3: 'Tetuán (Alta Comisaría de España en Marruecos — Gen. Asensio)', step6: 'Tetuán (Comando Occupazione di Tangeri — Giugno 1940)', step8: 'Tetuán (Ejército de Marruecos — Tte. Gen. Luis Orgaz Yoldi)', step11: 'Tetuán (Allerta Frontiera Lucus–Rif Post-Torch, Nov 1942)', step16: 'Tetuán (Alto Commissario Tte. Gen. José Enrique Varela — Mar 1945)', step21: 'Tetuán (Moti Nazionalisti dell\'8 Febbraio 1948 & Interdizione PRN di Torres)', step25: 'Tetuán (Alta Comisaría de Varela & Jalifa Muley Hassan — Giu 1950)', step33: 'تطوان - Tétouan (Fine Protettorato Spagnolo 7 Apr 1956 · Riunificazione allo Stato Sovrano del Marocco)' } },
  { id: 'sidi_ifni', name: 'Sidi Ifni', coords: [-10.17, 29.38], isCapital: false, ownerKey: 'SPR', owners: { default: 'SPR', step1: 'SPA' }, historicalNames: { default: 'Sidi Ifni (Gobierno Político-Militar de Ifni — Col. Capaz)', step1: 'Sidi Ifni (Tiradores de Ifni — Bando Nacional)', step6: 'Sidi Ifni (Col. José Bermejo López — Pista Aerea & Non Belligeranza)', step11: 'Sidi Ifni (Allerta Difensiva Sull\'Oued Noun — Operazione Torch)', step18: 'Sidi Ifni (Presidio di Frontiera & Settimanale A.O.E., Set 1945)', step19: 'Sidi Ifni (Capitale del Gobierno del África Occidental Española — Decreto 20 Lug 1946)', step24: 'Sidi Ifni (AOE — Governatore Col. Francisco Rosaleny Burguet, Ago 1949)', step34: 'Sidi Ifni (Perimetro Costiero Spagnolo Assediato nella Guerra d\'Ifni dal 23 Nov 1957 — Gen. Gómez-Zamalloa)' } },
  { id: 'villa_bens_tarfaya', name: 'Villa Bens (Tarfaya)', coords: [-12.926, 27.939], isCapital: false, ownerKey: 'SPR', owners: { default: 'SPR', step1: 'SPA', step35: 'MAR' }, historicalNames: { default: 'Villa Bens / Cabo Juby (Protectorado Sur — Scalo Aéropostale)', step1: 'Villa Bens / Cabo Juby (Bando Nacional — Ponte Aereo Canarie)', step6: 'Villa Bens / Cabo Juby (Presidio di Frontiera Oued Drâa)', step19: 'Villa Bens / Cabo Juby (África Occidental Española — AOE 1946)', step33: 'Villa Bens / Cabo Juby (Zona Sur Trattenuta da Madrid al 1956)', step34: 'Villa Bens / Cabo Juby (Piazzaforte Spagnola — Guerra d\'Ifni-Sahara, Dic 1957)', step35: 'طرفاية - Tarfaya (Regno del Marocco — Trattato di Angra de Cintra, Apr 1958)' } },
  { id: 'havana', name: 'La Habana', coords: [-82.3666, 23.1136], isCapital: true, ownerKey: 'CUB', owners: { default: 'CUB' }, historicalNames: { default: 'La Habana (Capitale della República de Cuba — Transizione Post-Machado)', step1: 'La Habana (Presidenza Laredo Brú & Camp Columbia · Col. Batista)', step6: 'La Habana (Capitale Costituzionale — Costituzione del 1940)', step9: 'La Habana (República de Cuba / Alleati — Hub Convogli Caraibici)', step18: 'La Habana (Governi Auténticos — Grau San Martín / Prío Socarrás)', step29: 'La Habana (Colpo di Stato di Camp Columbia — Gen. Batista, 10 Mar 1952)', step34: 'La Habana (Assalto al Palazzo Presidenziale del Directorio, 13 Mar 1957)', step35: 'La Habana (Ultime Ore del Regime Batista — Vigilia 1° Gennaio 1959)', step39: 'La Habana (Repubblica di Cuba · Crisi dei Missili d\'Ottobre 16–28 Ott 1962 & Quarantena Navale USA · PM Fidel Castro)' } },
  { id: 'santiago_de_cuba', name: 'Santiago de Cuba', coords: [-75.8219, 20.0247], isCapital: false, ownerKey: 'CUB', owners: { default: 'CUB' }, historicalNames: { default: 'Santiago de Cuba (Capoluogo Provincia de Oriente)', step9: 'Santiago de Cuba (Porto Orientale & Export Manganese Alleato)', step30: 'Santiago de Cuba (Assalto alla Caserma Moncada — 26 Luglio 1953)', step33: 'Santiago de Cuba (Insurrezione Armata di Frank País — 30 Nov 1956)', step35: 'Santiago de Cuba (Guarnigione Batista Assediata dall\'Esercito Ribelle M-26-7 — 31 Dic 1958)' } },
  { id: 'santa_clara', name: 'Santa Clara', coords: [-79.9647, 22.4069], isCapital: false, ownerKey: 'CUB', owners: { default: 'CUB', step35: 'M26_7' }, historicalNames: { default: 'Santa Clara (Capoluogo di Santa Clara / Las Villas)', step9: 'Santa Clara (Nodo Ferroviario Centrale — Sforzo Bellico Alleato)', step29: 'Santa Clara (Capoluogo Provinciale di Las Villas — Regime Batista)', step35: 'Santa Clara (Battaglia di Santa Clara & Treno Blindato — M-26-7 Che Guevara, 28–31 Dic 1958)' } },
  { id: 'cienfuegos', name: 'Cienfuegos', coords: [-80.4364, 22.1456], isCapital: false, ownerKey: 'CUB', owners: { default: 'CUB' }, historicalNames: { default: 'Cienfuegos ("La Perla del Sur" — Baia di Jagua, Las Villas)', step9: 'Cienfuegos (Porto Meridionale & Pattugliamento Navale Caraibi)', step34: 'Cienfuegos (Insurrezione Navale di Cayo Loco — 5 Settembre 1957)', step35: 'Cienfuegos (Settore Meridionale Las Villas — Avanza Ribelle, Dic 1958)' } },
  { id: 'kyiv', name: 'Киев - Kiev', coords: [30.52, 50.45], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'GER', step14: 'SOV', step68: 'UKR' }, historicalNames: { default: 'Киев - Kiev (Capitale della RSS Ucraina — URSS)', step9: 'Kiew (Hauptstadt Reichskommissariat Ukraine — Koch)', step14: 'Киев - Kiev (Capitale della RSS Ucraina Liberata dall\'Armata Rossa, Novembre 1943)', step63: 'Киев - Kiev (Capitale RSS Ucraina — Emergenza & Zona di Esclusione di Černobyl’ 30 km, 26 Apr 1986)', step68: 'Kiev / Kyïv (Capitale Ucraina Indipendente — Referendum 1° Dic 1991 · CSI · UKR_1991)' } },
  { id: 'kharkiv', name: 'Харьков - Charkov', coords: [36.23, 50.0], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'GER', step13: 'SOV' }, historicalNames: { default: 'Харьков - Charkov (Fabbrica Carri KhPZ n. 183 — URSS)', step9: 'Charkow (Militärverwaltung Wehrmacht / Heeresgebiet Süd)', step13: 'Харьков - Charkov (Liberazione Sovietica Definitiva — Operazione Rumjancev, 23 Agosto 1943)' } },
  { id: 'stalingrad', name: 'Сталинград - Stalingrad', coords: [44.51, 48.71], isCapital: false, ownerKey: 'SOV', historicalNames: { default: 'Сталинград - Stalingrad (Fabbrica Trattori Dzeržinskij — URSS)', step10: 'Сталинград - Stalingrad (Battaglia Urbana sul Volga — Ordine N. 227)', step11: 'Сталинград - Stalingrad (Operazione Uranus — Kessel 6ª Armata Tedesca Accerchiato)', step12: 'Сталинград - Stalingrad (Vittoria Totale Sovietica — Resa della 6ª Armata di Paulus, 2 Feb 1943)', step38: 'Волгоград - Volgograd (ex Stalingrado — Ridenominata il 10 Nov 1961 · XXII Congresso PCUS)' } },
  { id: 'kalac_na_donu', name: 'Калач-на-Дону - Kalač-na-Donu', coords: [43.52, 48.69], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step10: 'GER', step11: 'SOV' }, historicalNames: { default: 'Калач-на-Дону - Kalač-na-Donu (Ansa Strategica del Don)', step10: 'Kalatsch am Don (Brückenkopf 6. Armee Wehrmacht)', step11: 'Калач-на-Дону - Kalač-na-Donu (Saldatura Tenaglie Operazione Uranus, 23 Nov 1942)', step12: 'Калач-на-Дону - Kalač-na-Donu (Pienamente Ristabilita — Ansa del Don URSS)' } },
  { id: 'rzhev', name: 'Ржев - Ržev', coords: [34.33, 56.26], isCapital: false, ownerKey: 'GER', owners: { default: 'SOV', step9: 'GER', step12: 'SOV' }, historicalNames: { default: 'Ржев - Ržev (Alto Volga — URSS)', step9: 'Rschew (Militärverwaltung Wehrmacht)', step10: 'Rschew (Saliente Fortificato 9ª Armata Model)', step11: 'Rschew (Operazione Marte / Tritacarne di Ržev, 25 Nov 1942)', step12: 'Ржев - Ržev (Liberazione Sovietica — Evacuazione Operazione Büffel, Mar 1943)' } },
  { id: 'rostov', name: 'Ростов-на-Дону - Rostov-na-Donu', coords: [39.72, 47.23], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'SOV', step10: 'GER', step12: 'SOV' }, historicalNames: { default: 'Ростов-на-Дону - Rostov-na-Donu (Porta del Caucaso — URSS)', step9: 'Ростов-на-Дону - Rostov-na-Donu (Controffensiva Sovietica Timošenko, 29 Nov 1941)', step10: 'Rostow am Don (Heeresgruppe A / Avanzata nel Caucaso)', step11: 'Rostow am Don (Heeresgruppe Don / Minaccia di Isolamento Caucaso)', step12: 'Ростов-на-Дону - Rostov-na-Donu (Liberazione Sovietica Definitiva, 14 Feb 1943)' } },
  { id: 'kursk', name: 'Курск - Kursk', coords: [36.19, 51.73], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'GER', step12: 'SOV' }, historicalNames: { default: 'Курск - Kursk (Anomalia Magnetica — URSS)', step9: 'Kursk (Occupazione Militare Wehrmacht)', step12: 'Курск - Kursk (Saliente di Kursk — Vittoria Difensiva Prochorovka, Luglio 1943)' } },
  { id: 'orel', name: 'Орёл - Orël', coords: [36.08, 52.97], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'GER', step12: 'GER', step13: 'SOV' }, historicalNames: { default: 'Орёл - Orël (Snodo della Russia Centrale — URSS)', step9: 'Orel (Militärverwaltung Wehrmacht / HGr Mitte)', step12: 'Orel (Saliente di Orel sotto Controffensiva Sovietica Operazione Kutuzov)', step13: 'Орёл - Orël (Liberazione Sovietica — Operazione Kutuzov, 5 Agosto 1943)' } },
  { id: 'sevastopol', name: 'Севастополь - Sevastopol', coords: [33.52, 44.62], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step10: 'GER', step14: 'SOV' }, historicalNames: { default: 'Севастополь - Sevastopol (Fortezza Principale Mar Nero — URSS)', step9: 'Севастополь - Sevastopol (Eroica Difesa sotto Assedio Tedesco)', step10: 'Sewastopol (Occupata dalla Wehrmacht di Manstein, Luglio 1942)', step11: 'Sewastopol (Piazzaforte Mar Nero — Krim)', step14: 'Севастополь - Sevastopol (Città Eroe Liberata dall\'Armata Rossa — 9-12 Maggio 1944)' } },
  { id: 'odessa', name: 'Одесса - Odessa', coords: [30.73, 46.48], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'ROM', step14: 'SOV' }, historicalNames: { default: 'Одесса - Odessa (Base Navale Mar Nero — URSS)', step9: 'Odesa (Capitale del Governatorato di Transnistria — Romania)', step14: 'Одесса - Odessa (Città Eroe Liberata dal 3° Fronte Ucraino — 10 Aprile 1944)' } },
  { id: 'smolensk', name: 'Смоленск - Smolensk', coords: [32.05, 54.78], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'GER', step13: 'SOV' }, historicalNames: { default: 'Смоленск - Smolensk (Distretto Militare Occidentale — URSS)', step9: 'Smolensk (Militärverwaltung Wehrmacht / HGr Mitte)', step11: 'Smolensk (Heeresgruppe Mitte / Allarme Operazione Marte)', step13: 'Смоленск - Smolensk (Liberazione Sovietica — Operazione Suvorov, 25 Settembre 1943)' } },
  { id: 'minsk', name: 'Минск - Minsk', coords: [27.56, 53.9], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step9: 'GER', step15: 'SOV', step68: 'BLR' }, historicalNames: { default: 'Минск - Minsk (Capitale della RSS Bielorussa — URSS)', step9: 'Minsk (Generalkommissariat Weißruthenien — Ostland)', step14: 'Минск - Minsk (Presidio Heeresgruppe Mitte — Accerchiamento Bagration Imminente)', step15: 'Минск - Minsk (Capitale RSS Bielorussa Liberata — Operazione Bagration, 3 Luglio 1944)', step68: 'Minsk (Capitale Bielorussia — Sede Esecutiva CSI · Beloveža 8 Dic 1991 · BLR_1991)' } },
  { id: 'cherbourg', name: 'Cherbourg', coords: [-1.62, 49.64], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step14: 'USA', step18: 'FRA' }, historicalNames: { default: 'Cherbourg (Porto Militare della Manica)', step6: 'Festung Cherbourg (Kriegsmarine & Wehrmacht)', step14: 'Cherbourg (Porto Strategico Liberato dalla 1ª Armata USA, 27 Giugno 1944)', step18: 'Cherbourg (Arsenale della Marine Nationale — Francia)' } },
  { id: 'bayeux', name: 'Bayeux', coords: [-0.70, 49.28], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'GER', step14: 'UK', step15: 'FRA' }, historicalNames: { default: 'Bayeux (Normandie)', step6: 'Bayeux (Occupazione Tedesca)', step14: 'Bayeux (Prima Città di Francia Liberata — 7 Giugno 1944 & Discorso di De Gaulle)', step15: 'Bayeux (Calvados — Repubblica Francese)' } },
  { id: 'saipan', name: 'Saipan', coords: [145.75, 15.18], isCapital: false, ownerKey: 'JAP', owners: { default: 'JAP', step14: 'USA' }, historicalNames: { default: 'Saipan (Mandato Giapponese del Pacifico — Nan\'yō Cho)', step14: 'Saipan (Sbarco dei Marines USA & Battaglia del Mare delle Filippine, Giugno 1944)', step19: 'Saipan (Trust Territory of the Pacific Islands — Amministrazione USA 1947)', step63: 'Saipan (Commonwealth delle Isole Marianne Settentrionali — Covenant USA 3–4 Nov 1986 · US_MNP_1986)' } },
  { id: 'kohima', name: 'Kohima', coords: [94.11, 25.67], isCapital: (s: number) => s >= 40, ownerKey: 'UK', owners: { default: 'UK', step19: 'IND' }, historicalNames: { default: 'Kohima (Naga Hills — Assam, India Britannica)', step14: 'Kohima (Assedio Rotto dalla 14th Army Britannica — Svolta sul Fronte Birmano, 22 Giugno 1944)', step19: 'Kohima (Naga Hills / Assam — Dominion dell\'India, 1947)', step40: 'Kohima (Capitale dello Stato del Nagaland — 16° Stato dell\'Unione Indiana, 1° Dicembre 1963)' } },
  { id: 'kujbysev', name: 'Куйбышев - Kujbyšev', coords: [50.1, 53.2], isCapital: false, ownerKey: 'SOV', historicalNames: { default: 'Куйбышев - Kujbyšev (Samara sul Volga — URSS)', step9: 'Куйбышев - Kujbyšev (Seconda Capitale di Guerra URSS / Evacuazione Sovnarkom)', step18: 'Куйбышев - Kujbyšev (Polo Industriale sul Volga — URSS)' } },
  { id: 'lodz', name: 'Łódź', coords: [19.46, 51.76], isCapital: false, ownerKey: 'POL', owners: { default: 'POL', step5: 'GER', step17: 'POL' }, historicalNames: { default: 'Łódź (Druga Rzeczpospolita)', step5: 'Litzmannstadt (Reichsgau Wartheland — Deutsches Reich)', step17: 'Łódź (Liberata dal 1° Fronte Bielorusso — 19 Gennaio 1945)' } },
  { id: 'amsterdam', name: 'Amsterdam', coords: [4.9, 52.37], isCapital: true, ownerKey: 'HOL', owners: { default: 'HOL', step6: 'GER', step17: 'GER', step18: 'HOL' }, historicalNames: { default: 'Amsterdam (Koninkrijk der Nederlanden)', step6: 'Amsterdam (Reichskommissariat Niederlande / Seyss-Inquart)', step17: 'Amsterdam (Festung Holland — Assedio Wehrmacht, Hongerwinter & Operazione Manna)', step18: 'Amsterdam (Paesi Bassi Liberati — Resa di Wageningen, 5 Maggio 1945)' } },
  { id: 'bruxelles', name: 'Bruxelles', coords: [4.35, 50.85], isCapital: true, ownerKey: 'BEL', owners: { default: 'BEL', step6: 'GER', step15: 'BEL' }, historicalNames: { default: 'Bruxelles (Royaume de Belgique)', step6: 'Brüssel (Militärverwaltung in Belgien und Nordfrankreich)', step15: 'Bruxelles (Liberata dalla Guards Armoured Division Britannica — 3 Settembre 1944)', step26: 'Bruxelles (Questione Reale — Poteri Delegati al Principe Reale Baldovino 11 Ago 1950 · NATO & Benelux)', step27: 'Bruxelles (Principe Reale Baldovino · Trattato CECA 18 Apr 1951; Leopoldo III non ancora abdicato)', step28: 'Bruxelles (Abdicazione di Leopoldo III 16 Lug 1951 & Ascesa al Trono di Re Baldovino 17 Lug 1951 · NATO & CECA)', step44: 'Bruxelles (Sede Commissione Unica delle Comunità Europee dal 1° Lug 1967 — Trattato di Fusione · Consiglio NATO)' } },
  { id: 'rotterdam', name: 'Rotterdam', coords: [4.48, 51.92], isCapital: false, ownerKey: 'HOL', owners: { default: 'HOL', step6: 'GER', step17: 'GER', step18: 'HOL' }, historicalNames: { default: 'Rotterdam (Haven van Rotterdam)', step6: 'Rotterdam (Bombardamento Luftwaffe / Kriegsmarine Stützpunkt)', step17: 'Rotterdam (Festung Holland — Blocco della Nieuwe Waterweg & Tregua di Achterveld)', step18: 'Rotterdam (Porto Liberato — Ricostruzione Paesi Bassi, Maggio 1945)' } },
  { id: 'arnhem', name: 'Arnhem', coords: [5.89, 51.98], isCapital: false, ownerKey: 'HOL', owners: { default: 'HOL', step6: 'GER', step17: 'HOL' }, historicalNames: { default: 'Arnhem (Gelderland — Nederrijn)', step6: 'Arnhem (Reichskommissariat Niederlande)', step16: 'Arnhem (Operazione Market Garden — Un Ponte Troppo Lontano)', step17: 'Arnhem (Liberata dal I Corpo Canadese — Operazione Cannonshot, 14-15 Aprile 1945)' } },
  { id: 'groningen', name: 'Groningen', coords: [6.56, 53.22], isCapital: false, ownerKey: 'HOL', owners: { default: 'HOL', step6: 'GER', step17: 'HOL' }, historicalNames: { default: 'Groningen (Capoluogo Provinciale — Paesi Bassi)', step6: 'Groningen (Reichskommissariat Niederlande)', step17: 'Groningen (Liberata dalla 2ª Divisione Canadese dopo Battaglia Urbana — 16 Aprile 1945)' } },
  { id: 'bern', name: 'Bern', coords: [7.44, 46.95], isCapital: true, ownerKey: 'SWI', historicalNames: { default: 'Bern (Schweizerische Eidgenossenschaft / Neutralität)' } },
  { id: 'new_york', name: 'New York', coords: [-74.0, 40.71], isCapital: false, ownerKey: 'USA', historicalNames: { default: 'New York (Port of New York / Convoy Assembly Point)', step19: 'New York (Sede Provvisoria delle Nazioni Unite — 1947)', step22: 'New York (Cantiere Palazzo ONU sull\'East River & Metropoli ERP — Dic 1948)', step28: 'New York (Inaugurazione Palazzo Permanente delle Nazioni Unite — 1951–52)', step36: 'New York (Metropoli Finanziaria · Gov. Nelson Rockefeller & Assemblea ONU)', step39: 'New York (Palazzo di Vetro ONU — Adlai Stevenson Smaschera i Missili a Cuba, Ott 1962)' } },
  { id: 'rio_de_janeiro', name: 'Rio de Janeiro', coords: [-43.17, -22.9], isCapital: (s: number) => s < 37, ownerKey: 'BRA', historicalNames: { default: 'Rio de Janeiro (Estado Novo — Getúlio Vargas)', step10: 'Rio de Janeiro (Dichiarazione di Guerra all\'Asse, Agosto 1942)', step19: 'Rio de Janeiro (Stati Uniti del Brasile — Trattato di Rio 1947)', step31: 'Rio de Janeiro (Suicidio del Pres. Getúlio Vargas al Catete 24 Ago 1954 · Pres. Café Filho)', step37: 'Rio de Janeiro (Ex Capitale Federale dopo l’Inaugurazione di Brasília Apr 1960)', step41: 'Rio de Janeiro (Colpo di Stato Militare 31 Mar–1° Apr 1964 contro João Goulart · Mar. Castelo Branco)' } },
  { id: 'mexico_city', name: 'Ciudad de México', coords: [-99.13, 19.43], isCapital: true, ownerKey: 'MEX', historicalNames: { default: 'Ciudad de México (Estados Unidos Mexicanos — Cárdenas / Camacho)', step10: 'Ciudad de México (Dichiarazione di Guerra all\'Asse, Maggio 1942)', step19: 'Ciudad de México (Estados Unidos Mexicanos — Presidenza Alemán)' } },
  // Porti e Capitali Strategiche 1944–1948 (Europa, Medio Oriente, Asia Meridionale ed Estremo Oriente)
  { id: 'karachi', name: 'Karachi', coords: [67.01, 24.86], isCapital: (s: number) => s >= 19 && s < 44, ownerKey: 'IND', owners: { default: 'IND', step19: 'PAK' }, historicalNames: { default: 'Karachi (Provincia del Sind — British Raj)', step19: 'Karachi (Prima Capitale del Dominion del Pakistan — 15 Agosto 1947, Jinnah)', step21: 'Karachi (Capitale e Porto Principale del Pakistan — Crisi del Kashmir, 1948)', step33: 'Karachi (Capitale della Repubblica Islamica del Pakistan — Costituzione 23 Mar 1956 · Pres. Iskander Mirza)', step35: 'Karachi (Capitale del Pakistan — Regime Militare del Gen. Muhammad Ayub Khan dopo i Golpe dell\'Ottobre 1958)', step44: 'Karachi (Principale Porto Economico del Pakistan — Capitale Trasferita a Islamabad dal 14 Ago 1967)', step48: 'Karachi (Porto Principale del Pakistan — Bombardato e Bloccato nelle Operazioni Navali Indiane Trident & Python, 4–9 Dic 1971)' } },
  { id: 'colombo', name: 'Colombo', coords: [79.86, 6.93], isCapital: true, ownerKey: 'UK', owners: { default: 'UK', step21: 'CEY' }, historicalNames: { default: 'Colombo (Crown Colony of Ceylon — Impero Britannico)', step10: 'Colombo (Raid Giapponese di Pasqua 5 Apr 1942 · Porto Imperiale Oceano Indiano)', step14: 'Colombo (Porto Logistico & Hub Alleato Oceano Indiano · SEAC HQ a Kandy)', step19: 'Colombo (Ceylon Britannica — Costituzione Soulbury & Elezioni Senanayake, 1947)', step21: 'Colombo (Capitale del Dominion di Ceylon Indipendente — 4 Febbraio 1948 · Base RAF Katunayake UK)', step27: 'Colombo (Capitale del Dominion di Ceylon — Nuova Bandiera del Leone con Bande Verde e Zafferano, 2 Mar 1951)', step34: 'Colombo (Dominion di Ceylon — Evacuazione Base RAF Katunayake UK 1° Nov 1957)', step48: 'Colombo (Dominion di Ceylon — Prima Insurrezione JVP Apr–Giu 1971)', step49: 'Colombo (Capitale della Repubblica dello Sri Lanka — Costituzione 22 Maggio 1972 · LKA_1972)', step59: 'Colombo / Sri Jayawardenepura Kotte (Nuovo Parlamento 29 Apr 1982 · LKA_1972)', step60: 'Colombo (Capitale Repubblica Socialista Democratica dello Sri Lanka — Luglio Nero 23–30 Lug 1983 · LKA_1972)', step64: 'Colombo (Sri Lanka — Accordo Indo-Sri Lankese 29 Lug & Proteste JVP 1987 · Nessun Presidio IPKF al Sud)', step65: 'Colombo / Kotte (Sri Lanka — Elezione Premadasa 19 Dic · Jayewardene Ancora in Carica · Agitazioni JVP Dic 1988)', step66: 'Colombo / Kotte (Sri Lanka — Pres. Premadasa 2 Gen · Sconfitta JVP 13 Nov · Accordo Ritiro IPKF 18 Set 1989)' } },
  { id: 'tel_aviv', name: 'תל אביב - Tel Aviv', coords: [34.78, 32.08], isCapital: (s: number) => s >= 21 && s < 24, ownerKey: 'UK', owners: { default: 'UK', step21: 'ISR' }, historicalNames: { default: 'Tel Aviv (Mandato Britannico della Palestina)', step19: 'Tel Aviv (Centro Amministrativo Yishuv — Piano ONU 181, Nov 1947)', step21: 'תל אביב - Tel Aviv (Capitale Provvisoria dello Stato di Israele — Dichiarazione del 14 Maggio 1948)', step23: 'תל אביב - Tel Aviv (Stato di Israele — Consolidamento Armistizi di Rodi & Linea Verde, Giu 1949)', step24: 'תל אביב - Tel Aviv (Stato di Israele — Sede Ministeriale & Corpo Diplomatico · Knesset Spostata a Gerusalemme Ovest, Dic 1949)' } },
  { id: 'haifa', name: 'חיפה - Haifa', coords: [34.99, 32.8], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step21: 'ISR' }, historicalNames: { default: 'Haifa (Porto Petrolifero IPC & Base Royal Navy — Mandato della Palestina)', step19: 'Haifa (Porto Strategico ed Enclave Militare Britannica di Sgombero, Dic 1947)', step21: 'חיפה - Haifa (Porto Principale dello Stato di Israele — Evacuazione Britannica, 30 Giugno 1948)', step23: 'חיפה - Haifa (Porto di Israele — Linea Verde Armistiziale Post-Rodi, Giu 1949)' } },
  { id: 'jerusalem', name: 'Yerushalayim / Al-Quds', coords: [35.21, 31.77], isCapital: (s: number) => s >= 24, ownerKey: 'UK', owners: { default: 'UK', step21: 'ISR' }, historicalNames: { default: 'Jerusalem (Sede Alto Commissario — Mandato Britannico della Palestina)', step19: 'Jerusalem / Corpus Separatum (Scontri Intercomunitari — Dicembre 1947)', step21: 'Gerusalemme Divisa (Gerusalemme Ovest Israeliana & Burma Road vs Città Vecchia alla Legione Araba — Prima Tregua, Giugno 1948)', step23: 'Gerusalemme Divisa (Linea Verde dell\'Armistizio Israele–Giordania 3 Aprile 1949 · Ovest Israele / Città Vecchia Giordania)', step24: 'Gerusalemme Divisa (Gerusalemme Ovest Proclamata Capitale da Israele Dic 1949 · Gerusalemme Est Amministrata dalla Giordania)', step25: 'Gerusalemme Divisa (Gerusalemme Ovest Capitale d\'Israele · Gerusalemme Est Formalmente Annessa dalla Giordania il 24 Apr 1950)', step28: 'Gerusalemme Divisa (Gerusalemme Ovest Capitale d\'Israele · Città Vecchia Giordana: Assassinio di Re Abdallah I 20 Lug 1951 & Ascesa di Re Talal 5 Set 1951)', step29: 'Gerusalemme Divisa (Gerusalemme Ovest Israele · Città Vecchia Giordana: Abdicazione di Re Talal & Proclamazione di Re Hussein, 11 Ago 1952)', step44: 'Gerusalemme Unificata (Est Annessa Amministrativamente da Israele il 27–28 Giu 1967 — Guerra dei Sei Giorni)', step54: 'Gerusalemme (Governo Likud PM Menachem Begin · Discorso Storico di Anwar Sadat alla Knesset, 19–21 Nov 1977)', step56: 'Gerusalemme (Stato di Israele — Trattato di Pace con l’Egitto 26 Mar & Evacuazione Sinai fino a El Arish – Ras Muhammad 1979)', step57: 'Gerusalemme (Stato di Israele — Legge Fondamentale di Gerusalemme 30 Lug 1980 · Condanna ONU Ris. 478 del 20 Ago 1980)', step64: 'Gerusalemme (Stato di Israele — Inizio Prima Intifada 8–9 Dic 1987 a Gaza e Cisgiordania · Nascita di Hamas 14 Dic)', step65: 'Gerusalemme (Controllo ISR · 2° Anno Intifada · Disimpegno Giordano 31 Lug & Proclamazione Algeri PSE_1988 15 Nov 1988)' } },
  { id: 'aden', name: 'عدن - Aden', coords: [45.03, 12.78], isCapital: (s: number) => s >= 44, ownerKey: 'UK', owners: { default: 'UK', step44: 'YMD', step67: 'YEM' }, historicalNames: { default: 'Aden (Colony & Protectorate of Aden — Royal Navy Red Sea Station)', step18: 'Aden (Porto Strategico Impero Britannico — Rotta Canale di Suez / India)', step21: 'Aden (British Aden Colony — Hub Navale & Petrolifero Anglo-Iraniano, 1948)', step44: 'عدن - Aden (Capitale della Repubblica Popolare dello Yemen Meridionale — Indipendenza 30 Nov 1967 · Pres. Qahtan al-Shaabi)', step47: 'عدن - Aden (Capitale Repubblica Democratica Popolare dello Yemen / PDRY — Costituzione Socialista 30 Nov 1970 · Pres. Salim Rubai Ali)', step63: 'عدن - Aden (Capitale PDRY — Guerra Civile di Aden 13–24 Gen 1986 · Pres. Haidar Abu Bakr al-Attas)', step67: 'عدن - Aden (Capitale Economica dello Yemen Riunificato · 22 Mag 1990 · YEM_1990)' } },
  { id: 'szczecin', name: 'Stettin / Szczecin', coords: [14.55, 53.43], isCapital: false, ownerKey: 'GER', owners: { default: 'GER', step17: 'SOV', step18: 'POL' }, historicalNames: { default: 'Stettin (Provinz Pommern — Deutsches Reich)', step17: 'Stettin (Presa dal 2° Fronte Bielorusso — 26 Aprile 1945)', step18: 'Szczecin (Territori Recuperati sulla Linea Oder-Neiße — Repubblica di Polonia)', step21: 'Szczecin (Porto Polacco all\'Estuario dell\'Oder — Repubblica di Polonia, 1948)' } },
  { id: 'antwerpen', name: 'Antwerpen / Anversa', coords: [4.4, 51.22], isCapital: false, ownerKey: 'BEL', owners: { default: 'BEL', step6: 'GER', step15: 'BEL' }, historicalNames: { default: 'Antwerpen (Porto Principale del Belgio)', step6: 'Antwerpen (Militärverwaltung in Belgien — Kriegsmarine)', step15: 'Antwerpen (Liberata dall\'11ª Corazzata Britannica — 4 Settembre 1944 / Porto Logistico Principale Alleato)', step17: 'Antwerpen (Sotto Tiro delle V-1/V-2 Tedesche — Terminale Logistico Offensiva Finale)', step19: 'Antwerpen (Porto del Benelux — Regno del Belgio)' } },
  { id: 'murmansk', name: 'Мурманск - Murmansk', coords: [33.08, 68.97], isCapital: false, ownerKey: 'SOV', historicalNames: { default: 'Мурманск - Murmansk (Porto Artico Libero dai Ghiacci — Flotta del Nord URSS)', step9: 'Мурманск - Murmansk (Terminale Convogli Artici Alleati Lend-Lease — Difesa contro Operazione Silberfuchs)', step18: 'Мурманск - Murmansk (Base Principale della Flotta del Nord — URSS)', step21: 'Мурманск - Murmansk (Roccaforte Strategica Artica dell\'URSS — Guerra Fredda, 1948)' } },
  { id: 'shanghai', name: '上海 - Shanghai', coords: [121.47, 31.23], isCapital: false, ownerKey: 'CHI', owners: { default: 'CHI', step1: 'JAP', step6: 'WJ_CHI', step18: 'CHI', step23: 'CCP_CHI' }, historicalNames: { default: '上海 - Shanghai (Metropoli & Concessioni Internazionali — Repubblica di Cina)', step1: '上海 - Shanghai (Occupazione Giapponese post-Battaglia di Shanghai, Nov 1937)', step6: '上海 - Shanghai (Amministrazione Collaborazionista Wang Jingwei)', step18: '上海 - Shanghai (Riconsegna alla Repubblica di Cina — Porto Principale KMT)', step21: '上海 - Shanghai (Centro Finanziario KMT — Iperinflazione & Crisi del Yuan d\'Oro, 1948)', step23: '上海 - Shanghai (Conquistata dall\'EPL / PCC il 27 Maggio 1949 — Evacuazione Navale ROC)', step24: '上海 - Shanghai (Metropoli della Repubblica Popolare Cinese)' } },
  { id: 'taipei', name: '台北 - Taipei', coords: [121.56, 25.03], isCapital: (s: number) => s >= 24, ownerKey: 'JAP', owners: { default: 'JAP', step18: 'CHI' }, historicalNames: { default: '台北 - Taihoku (Governatorato Generale di Taiwan — Impero Giapponese)', step18: '台北 - Taipei (Retrocessione alla Repubblica di Cina — 25 Ottobre 1945)', step19: '台北 - Taipei (Provincia di Taiwan — Repubblica di Cina, post-Incidente 28 Febbraio 1947)', step23: '台北 - Taipei (Roccaforte Insulare ROC — Legge Marziale Maggio 1949 & Evacuazione Riserve KMT)', step24: '台北 - Taipei (Capitale Provvisoria della Repubblica di Cina / Governo KMT dal 7 Dicembre 1949)', step25: '台北 - Taipei (Capitale Provvisoria della Repubblica di Cina — Presidenza Chiang Kai-shek dal 1° Mar 1950 & 7ª Flotta USA)', step31: '台北 - Taipei (Capitale ROC — Prima Crisi Stretto di Taiwan Set 1954 & Trattato Difesa USA–ROC 2 Dic 1954)', step32: '台北 - Taipei (Capitale ROC — Evacuazione Dachen Feb 1955 · Presidio Taiwan, Penghu, Kinmen, Matsu e Wuqiu)', step35: '台北 - Taipei (Capitale ROC — Seconda Crisi dello Stretto di Taiwan, Ago–Dic 1958 · 0 Perdite Territoriali su Kinmen e Matsu)', step52: '台北 - Taipei (Repubblica di Cina — Morte di Chiang Kai-shek 5 Apr 1975 · Pres. Yen Chia-kan & Premier Chiang Ching-kuo)', step56: '台北 - Taipei (Repubblica di Cina — Fine Relazioni Ufficiali USA 1° Gen & Taiwan Relations Act 10 Apr 1979 · Pres. Chiang Ching-kuo)', step64: '台北 - Taipei (Repubblica di Cina — Revoca Storica della Legge Marziale il 15 Luglio 1987 · Pres. Chiang Ching-kuo)' } },
  { id: 'pyongyang', name: '평양 - Pyongyang', coords: [125.75, 39.04], isCapital: (s: number) => s >= 22, ownerKey: 'JAP', owners: { default: 'JAP', step18: 'SOV', step22: 'PRK' }, historicalNames: { default: '平壤 - Heijō (Chōsen Settentrionale — Impero Giapponese)', step18: '평양 - Pyongyang (Amministrazione Civile Sovietica a Nord del 38° Parallelo — Settembre 1945)', step19: '평양 - Pyongyang (Comitato Popolare della Corea del Nord — Kim Il-sung)', step21: '평양 - Pyongyang (Costituzione Provvisoria del Nord & Vigilia Proclamazione RPDC, 1948)', step22: '평양 - Pyongyang (Capitale della Repubblica Popolare Democratica di Corea — Kim Il-sung, 9 Settembre 1948)', step30: '평양 - Pyongyang (Capitale RPDC — Armistizio di Panmunjom 27 Lug 1953 & Avvio Ricostruzione Postbellica)' } },
  { id: 'guangzhou', name: '广州 - Guangzhou (Canton)', coords: [113.26, 23.13], isCapital: (s: number) => s === 23, ownerKey: 'CHI', owners: { default: 'CHI', step3: 'JAP', step18: 'CHI', step24: 'CCP_CHI' }, historicalNames: { default: '广州 - Canton (Guangdong — Repubblica di Cina)', step3: '广州 - Canton (Occupazione Impero Giapponese — Ottobre 1938)', step18: '广州 - Guangzhou (Riconsegna alla Repubblica di Cina — Settembre 1945)', step23: '广州 - Guangzhou (Capitale Provvisoria della Repubblica di Cina dopo la Caduta di Nanchino — Apr/Giu 1949)', step24: '广州 - Guangzhou (Conquistata dall\'EPL il 14 Ottobre 1949 — Repubblica Popolare Cinese)' } },
  { id: 'bonn', name: 'Bonn', coords: [7.10, 50.73], isCapital: (s: number) => s >= 23, ownerKey: 'GER', owners: { default: 'GER', step17: 'USA', step18: 'UK', step23: 'BRD' }, historicalNames: { default: 'Bonn (Rheinprovinz — Deutsches Reich)', step17: 'Bonn (Presa dalla 1ª Armata USA — 9 Marzo 1945)', step18: 'Bonn (Zona d\'Occupazione Britannica — Nordrhein-Westfalen)', step21: 'Bonn (Sede Consiglio Parlamentare della Trizona — Sett 1948)', step23: 'Bonn (Capitale Provvisoria della Repubblica Federale Tedesca — Grundgesetz 23 Maggio 1949)', step24: 'Bonn (Capitale Federale RFT — Cancelliere Konrad Adenauer & Accordi di Petersberg con l\'AHK, Nov 1949)', step32: 'Bonn (Capitale Federale RFT Pienamente Sovrana — Fine Statuto d\'Occupazione 5 Mag & 15° Membro NATO 9 Mag 1955)', step34: 'Bonn (Capitale RFT — Reintegrazione Saarland 1° Gen 1957 & Trattati di Roma CEE/Euratom 25 Mar 1957 · Adenauer)', step46: 'Bonn (Capitale RFT / BRD — Cancelliere Willy Brandt dal 21 Ott 1969 · Ostpolitik)', step47: 'Bonn (Capitale RFT / BRD — Ostpolitik · Trattati di Mosca 12 Ago & Varsavia 7 Dic 1970 · Willy Brandt)', step59: 'Bonn (Capitale RFT / BRD — Sfiducia Costruttiva 1° Ott & Cancelliere Helmut Kohl CDU · 1982)', step67: 'Bonn (Sede Provvisoria del Governo della Germania Riunificata BRD · 3 Ott 1990)' } },
  { id: 'yogyakarta', name: 'Yogyakarta', coords: [110.37, -7.80], isCapital: (s: number) => (s >= 19 && s <= 21) || s === 23, ownerKey: 'HOL', owners: { default: 'HOL', step10: 'JAP', step18: 'IDN', step22: 'HOL', step23: 'IDN' }, historicalNames: { default: 'Djokjakarta (Vorstenlanden — Nederlands-Indië)', step10: 'Yogyakarta (Occupazione Militare Giapponese — 16ª Armata)', step18: 'Yogyakarta (Sultanato Hamengkubuwono IX · Aderente alla Repubblica d\'Indonesia)', step19: 'Yogyakarta (Capitale della Repubblica d\'Indonesia — 1946–1948)', step22: 'Yogyakarta (Occupata dalle Truppe Olandesi in Operatie Kraai — 19 Dic 1948)', step23: 'Yogyakarta (Capitale Restaurata della Repubblica d\'Indonesia — Evacuazione Olandese Completa 30 Giu 1949)', step24: 'Yogyakarta (Negara Republik Indonesia nella Federazione RIS — Capitale Federale Trasferita a Jakarta 27 Dic 1949)' } },
  { id: 'st_johns', name: 'St. John\'s', coords: [-52.71, 47.56], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step23: 'CAN' }, historicalNames: { default: 'St. John\'s (Dominion of Newfoundland — Commission of Government Britannica)', step10: 'St. John\'s (Base Convogli Atlantici RCN/USN & Fort Pepperrell)', step22: 'St. John\'s (Dominion of Newfoundland — Firma Terms of Union con il Canada, 11 Dic 1948)', step23: 'St. John\'s (Capoluogo della Decima Provincia Canadese di Terranova e Labrador — 31 Marzo 1949)' } },
  { id: 'salisbury', name: 'Salisbury (Harare)', coords: [31.05, -17.83], isCapital: (s: number) => (s >= 30 && s < 40) || (s >= 42 && s < 56) || s >= 57, ownerKey: 'UK', owners: { default: 'UK', step30: 'FRN', step40: 'UK', step42: 'RHO', step56: 'UK', step57: 'ZWE' }, historicalNames: { default: 'Salisbury (Colonia Autonoma della Rhodesia Meridionale — Impero Britannico)', step30: 'Salisbury (Capitale della Federazione di Rhodesia e Nyasaland — Istituita il 7 Settembre 1953)', step40: 'Salisbury (Colonia Autogovernata della Rhodesia Meridionale — Scioglimento Federazione Rhodesia-Nyasaland 31 Dic 1963)', step41: 'Salisbury (Colonia della Rhodesia — PM Ian Smith · Bandiera Azzurra 8 Apr & Ridenominazione 24 Ott 1964 · Pre-UDI 1965)', step42: 'Salisbury (Capitale De Facto Rhodesia UDI — 11 Novembre 1965 · PM Ian Smith · Non Riconosciuta dall’ONU)', step45: 'Salisbury (Rhodesia UDI — Nuova Bandiera Verde-Bianco-Verde RHO_1968 11 Nov · Sanzioni Totali Ris. ONU 253)', step47: 'Salisbury (Repubblica di Rhodesia — Proclamata 2 Mar 1970 · Stato Non Riconosciuto · Pres. Dupont & PM Ian Smith)', step56: 'Salisbury (Rhodesia Meridionale — Ritorno Transitorio al Governo Diretto UK · Lord Soames & Accordi Lancaster House 21 Dic 1979 · Pre-Zimbabwe Apr 1980)', step57: 'Salisbury (Capitale Repubblica dello Zimbabwe Indipendente — 18 Apr 1980 · Pres. Canaan Banana & PM Robert Mugabe · ZWE_1980 · Harare solo 1982)', step59: 'Harare (ex Salisbury — Capitale dello Zimbabwe Rinominata ufficialmente il 18 Apr 1982 · Pres. Banana & PM Mugabe · ZWE_1980)' } },
  { id: 'vientiane', name: 'ວຽງຈັນ - Vientiane', coords: [102.63, 17.97], isCapital: (s: number) => s >= 24, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step9: 'JAP', step18: 'FRA', step24: 'LAO' }, historicalNames: { default: 'Vientiane (Protettorato del Laos — Indocina Francese)', step24: 'Vientiane (Regno del Laos — Stato Associato nell\'Unione Francese dal 19 Lug 1949)', step30: 'ວຽງຈັນ - Vientiane (Capitale del Regno Sovrano del Laos dal 22 Ott 1953 · Nord-Est sotto Offensiva Việt Minh / Pathet Lao)', step31: 'ວຽງຈັນ - Vientiane (Regno del Laos — Ritiro Việt Minh Post-Ginevra Lug 1954 · Pathet Lao a Phongsaly/Houaphanh)', step34: 'ວຽງຈັນ - Vientiane (Capitale del Regno del Laos — Accordi di Vientiane Nov 1957 & Reintegrazione di Phongsaly e Houaphanh)', step35: 'ວຽງຈັນ - Vientiane (Regno del Laos — Governo Phoui Sananikone Ago 1958 & Ripresa Tensioni con il Pathet Lao)', step37: 'ວຽງຈັນ - Vientiane (Regno del Laos — Battaglia di Vientiane 13–16 Dic 1960 & Governo Principe Boun Oum)', step38: 'ວຽງຈັນ - Vientiane (Regno del Laos — Conferenza di Ginevra 1961 · Pathet Lao nella Piana delle Giare)', step52: 'ວຽງຈັນ - Vientiane (Capitale Repubblica Democratica Popolare del Laos · Pathet Lao 2 Dic 1975 · LAO_1975)' } },
  { id: 'phnom_penh', name: 'ភ្នំពេញ - Phnom Penh', coords: [104.92, 11.55], isCapital: (s: number) => s >= 24, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step9: 'JAP', step18: 'FRA', step24: 'CAM' }, historicalNames: { default: 'Phnom Penh (Protettorato della Cambogia — Indocina Francese)', step24: 'Phnom Penh (Regno di Cambogia — Stato Associato nell\'Unione Francese dal\'8 Nov 1949)', step30: 'ភ្នំពេញ - Phnom Penh (Capitale del Regno Pienamente Sovrano di Cambogia dal 9 Nov 1953 · Re Norodom Sihanouk)', step31: 'ភ្នំពេញ - Phnom Penh (Regno di Cambogia — Ritiro Straniero Post-Ginevra Lug 1954 · Sovranità Consolidata)', step47: 'ភ្នំពេញ - Phnom Penh (Capitale Repubblica Khmer — Golpe Gen. Lon Nol 18 Mar & Repubblica 9 Ott 1970 · CAM_1970)', step50: 'ភ្នំពេញ - Phnom Penh (Repubblica Khmer — Assediata dopo Stop Bombardamenti USA 15 Ago 1973 · Campagne ai Khmer Rossi)', step52: 'ភ្នំពេញ - Phnom Penh (Kampuchea — Caduta ai Khmer Rossi di Pol Pot il 17 Apr 1975 · CAM_1975)', step54: 'ភ្នំពេញ - Phnom Penh (Kampuchea Democratica — Regime Pol Pot · Rottura Diplomatica con il Vietnam 31 Dic 1977)', step55: 'ភ្នំពេញ - Phnom Penh (Kampuchea Democratica — Assediata dall\'Offensiva Vietnamita 25–31 Dic 1978 · Pre-Caduta 7 Gen 1979)', step56: 'ភ្នំពេញ - Phnom Penh (Capitale Repubblica Popolare di Kampuchea dal 7 Gen 1979 · Heng Samrin & Truppe VIE · CAM_1979)', step62: 'ភ្នំពេញ - Phnom Penh (Repubblica Popolare di Kampuchea — PM Hun Sen Gen 1985 · Offensiva Secca Sgombera Basi Confine · CAM_1979)', step65: 'ភ្នំពេញ - Phnom Penh (Repubblica Popolare di Kampuchea — PM Hun Sen · Ritiro Parziale 50k VIE 1988 · Colloqui Bogor)', step66: 'ភ្នំពេញ - Phnom Penh (Stato di Cambogia — CAM_1989 30 Apr · Ritiro Totale VIE 26 Set · Pailin CAM_DK 22 Ott 1989)' } },
  { id: 'haiphong', name: 'Hải Phòng', coords: [106.68, 20.84], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step7: 'JAP', step18: 'VIE', step19: 'FRA', step23: 'SVN', step31: 'SVN', step32: 'VIE' }, historicalNames: { default: 'Haïphong (Porto del Tonchino — Indocina Francese)', step24: 'Hải Phòng (Caposaldo Marittimo CEFEO & Stato del Vietnam)', step31: 'Hải Phòng (Enclave dei 300 Giorni di Ginevra — Stato del Vietnam & CEFEO fino al 16 Maggio 1955)', step32: 'Hải Phòng (100% Repubblica Democratica del Vietnam / Vietnam del Nord — Completata Evacuazione Francese dei 300 Giorni il 16 Maggio 1955)' } },
  { id: 'guatemala_city', name: 'Ciudad de Guatemala', coords: [-90.51, 14.63], isCapital: true, ownerKey: 'GTM', owners: { default: 'GTM' }, historicalNames: { default: 'Ciudad de Guatemala (República de Guatemala)', step29: 'Ciudad de Guatemala (Pres. Jacobo Árbenz Guzmán — Decreto 900)', step31: 'Ciudad de Guatemala (Post-PBSuccess Giu 1954 · Pres. Col. Carlos Castillo Armas)' } },
  { id: 'accra', name: 'Accra', coords: [-0.19, 5.56], isCapital: (s: number) => s >= 34, ownerKey: 'UK', owners: { default: 'UK', step34: 'GHA' }, historicalNames: { default: 'Accra (Capoluogo della Colonia della Costa d\'Oro — Impero Britannico)', step34: 'Accra (Capitale del Dominion Sovrano del Ghana — Indipendenza 6 Marzo 1957 · PM Kwame Nkrumah)', step37: 'Accra (Capitale della Repubblica del Ghana — 1° Luglio 1960 · Presidente Kwame Nkrumah)', step49: 'Accra (Capitale Repubblica del Ghana — Golpe Militare NRC Col. I.K. Acheampong 13 Gen 1972)', step56: 'Accra (Terza Repubblica del Ghana — Golpe AFRC Jerry Rawlings 4 Giu & Passaggio al Pres. Civile Hilla Limann 24 Set 1979)' } },
  { id: 'lagos', name: 'Lagos', coords: [3.38, 6.52], isCapital: (s: number) => s >= 37, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Lagos (Colonia e Protettorato della Nigeria — Impero Britannico · Gov. Sir B. Bourdillon)', step10: 'Lagos (Porto Strategico Convogli Atlantici & Asse Aereo Alleato per il Cairo/Birmania)', step18: 'Lagos (Sciopero Generale Giu–Ago 1945 · Michael Imoudu & Svolta Nazionalista)', step27: 'Lagos (Costituzione Macpherson 1951 — Capoluogo Colonia & Polo Politico NCNC)', step31: 'Lagos (Territorio Federale Capitale — Costituzione Lyttelton 1° Ott 1954)', step34: 'Lagos (Capitale Federale — 1° Primo Ministro Abubakar Tafawa Balewa, 2 Set 1957)', step37: 'Lagos (Capitale della Federazione della Nigeria Indipendente — 1° Ott 1960 · Bandiera NGA_1960)', step40: 'Lagos (Capitale della Repubblica Federale della Nigeria — 1° Ottobre 1963 · Pres. Nnamdi Azikiwe)', step43: 'Lagos (Governo Militare Federale — Golpe Gen/Lug 1966 · Ten. Col. Yakubu Gowon)', step44: 'Lagos (Capitale Federale della Nigeria — Decreto 12 Stati 27 Mag & Guerra Civile contro il Biafra, 1967)', step45: 'Lagos (Capitale Federale — Blocco Navale & Offensiva Finale sul Biafra, Dic 1968)', step52: 'Lagos (Repubblica Federale della Nigeria — Golpe Incruento del Brig. Murtala Muhammed 29 Lug 1975)', step60: 'Lagos (Repubblica Federale della Nigeria — Golpe Militare di San Silvestro Magg. Gen. Muhammadu Buhari 31 Dic 1983)', step62: 'Lagos (Repubblica Federale della Nigeria — Golpe Militare Magg. Gen. Ibrahim Babangida 27 Ago 1985 · AFRC)' } },
  { id: 'yaounde', name: 'Yaoundé', coords: [11.52, 3.87], isCapital: (s: number) => s >= 37, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'FRA', step37: 'CMR' }, historicalNames: { default: 'Yaoundé (Mandato SdN del Camerun Francese)', step6: 'Yaoundé (Camerun della Francia Libera — Ralliement Col. Leclerc 27 Ago 1940)', step19: 'Yaoundé (Tutela ONU Camerun Francese — Union Française)', step35: 'Yaoundé (Stato sotto Tutela del Camerun — PM Ahmadou Ahidjo)', step37: 'Yaoundé (Capitale della Repubblica del Camerun Indipendente — 1° Gennaio 1960 · Pres. Ahmadou Ahidjo)', step49: 'Yaoundé (Capitale Repubblica Unita del Camerun — Abolizione Federazione 2 Giu 1972 · Pres. Ahmadou Ahidjo)' } },
  { id: 'buea', name: 'Buea', coords: [9.24, 4.15], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step38: 'CMR' }, historicalNames: { default: 'Buea (Sede del Resident — Cameroons Province, Mandato SdN · O.W. Firth)', step1: 'Buea (Cameroons Province — Pressioni Tedesche & Sasse College 1939)', step6: 'Buea (Mandato SdN — Senior Resident A.E.F. Murray · Internamento Coloni Tedeschi, Giu 1940)', step19: 'Buea (Capoluogo Camerun Meridionale Britannico — Tutela ONU dal 13 Dic 1946 · N. Mackenzie)', step24: 'Buea (Sede Special Resident E.J. Gibbons & Cameroons Province, 1949)', step30: 'Buea (Accordo Conferenza di Londra Lug–Ago 1953 · Separazione dalla Regione Orientale)', step31: 'Buea (Capitale Territorio Quasi-Federale del Camerun Meridionale — Dr. E.M.L. Endeley, 1° Ott 1954)', step34: 'Buea (House of Assembly — Elezioni Mar 1957 & Commissioner J.O. Field)', step35: 'Buea (Primo Governo Ministeriale Pieno — Premier Dr. E.M.L. Endeley, Mag 1958)', step36: 'Buea (Vittoria KNDP — Premier John Ngu Foncha dal 1° Feb 1959)', step37: 'Buea (Capoluogo British Southern Cameroons — Premier Foncha & Comm. J.O. Field verso il Plebiscito Feb 1961)', step38: 'Buea (Capitale del Camerun Occidentale — Repubblica Federale del Camerun dal 1° Ott 1961 · John Ngu Foncha)' } },
  { id: 'victoria_cm', name: 'Victoria', coords: [9.21, 4.02], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step38: 'CMR' }, historicalNames: { default: 'Victoria (Porto d\'Ambas Bay & Piantagioni del Monte Camerun — Mandato SdN)', step6: 'Victoria (Sequestro delle Tenute Tedesche sotto il Custodian of Enemy Property, Giu 1940)', step19: 'Victoria / Bota (Sede della Cameroons Development Corporation — CDC dal Gennaio 1947)', step31: 'Victoria (Principale Porto Esportatore di Banane, Gomma e Palma CDC — Territorio Autonomo, 1954)', step37: 'Victoria (Porto Marittimo & Polo CDC del Camerun Meridionale Britannico — Vigilia Plebiscito 1961)', step38: 'Victoria (Porto del Camerun Occidentale — Repubblica Federale del Camerun, 1° Ott 1961)' } },
  { id: 'bamenda', name: 'Bamenda', coords: [10.15, 5.96], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step38: 'CMR' }, historicalNames: { default: 'Bamenda (Altipiani delle Grassfields — Divisione Bamenda, Mandato SdN)', step19: 'Bamenda (Divisione delle Grassfields — Tutela ONU Britannica dal Dic 1946)', step24: 'Bamenda (Capoluogo della Nuova Provincia Autonoma di Bamenda — Sdoppiamento 1949)', step32: 'Bamenda (Culla del KNDP di John Ngu Foncha 1955 & Conferenza di Bamenda Mag 1956)', step36: 'Bamenda (Roccaforte Elettorale KNDP & Base Politica del Premier Foncha, 1959–1960)', step38: 'Bamenda (Altopiani Occidentali — Repubblica Federale del Camerun dal 1° Ott 1961)' } },
  { id: 'mubi', name: 'Mubi', coords: [13.27, 10.27], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step38: 'NGA' }, historicalNames: { default: 'Mubi (Distretto Adamawa Settentrionale — Camerun Settentrionale Britannico, Mandato SdN)', step19: 'Mubi (Tutela ONU — Adamawa Trust Area amministrata via Nigeria Settentrionale)', step31: 'Mubi (Centro dell\'Adamawa Fiduciario nella Regione Nord Nigeria — Cost. Lyttelton 1954)', step36: 'Mubi (Plebiscito ONU del 7 Nov 1959 — Voto di Rinvio 62,25%)', step37: 'Mubi (Capoluogo del Camerun Settentrionale Britannico Separato — Amm. Sir Percy Wyn-Harris dal 1° Ott 1960)', step38: 'Mubi (Provincia Sardauna — Incorporato nella Federazione della Nigeria il 1° Giu 1961)' } },
  { id: 'dikwa', name: 'Dikwa', coords: [13.92, 12.04], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step38: 'NGA' }, historicalNames: { default: 'Dikwa (Capitale Storica dell\'Emirato di Dikwa fino al Lago Ciad — Mandato SdN)', step6: 'Dikwa (Presidio Emirato di Dikwa / Bornu alla Frontiera col Ciad Francese, Giu 1940)', step19: 'Dikwa (Dikwa Division — Territorio Fiduciario ONU Britannico nel Bornu)', step36: 'Dikwa (Circoscrizione Settentrionale al Plebiscito ONU del 7 Novembre 1959)', step37: 'Dikwa (Settore Lago Ciad del Camerun Settentrionale Britannico — Tutela ONU verso il Feb 1961)', step38: 'Dikwa (Emirato di Dikwa / Provincia Sardauna — Federazione della Nigeria dal 1° Giu 1961)' } },
  { id: 'kuala_lumpur', name: 'Kuala Lumpur', coords: [101.69, 3.14], isCapital: (s: number) => s >= 34, ownerKey: 'UK', owners: { default: 'UK', step9: 'JAP', step18: 'UK', step25: 'MAL', step34: 'MAL' }, historicalNames: { default: 'Kuala Lumpur (Federated Malay States — British Malaya)', step10: 'Kuala Lumpur (Occupazione Militare 25ª Armata Giapponese)', step18: 'Kuala Lumpur (British Military Administration — Malaya)', step21: 'Kuala Lumpur (Sede Federale della Federazione della Malesia — 1° Feb 1948)', step34: 'Kuala Lumpur (Capitale della Federazione della Malesia Indipendente — Hari Merdeka 31 Agosto 1957 · PM Tunku Abdul Rahman)', step40: 'Kuala Lumpur (Capitale della Federazione della Malaysia — 16 Settembre 1963 · PM Tunku Abdul Rahman)', step46: 'Kuala Lumpur (Capitale Malaysia — Scontri 13 Mag & Stato d\'Emergenza MAGERAN, 1969)' } },
  { id: 'freetown', name: 'Freetown', coords: [-13.23, 8.48], isCapital: (s: number) => s >= 38, ownerKey: 'UK', owners: { default: 'UK', step38: 'SLE' }, historicalNames: { default: 'Freetown (Base Convogli Atlantici & Colonia Sierra Leone — UK)', step38: 'Freetown (Capitale della Sierra Leone Indipendente — 27 Apr 1961 · PM Sir Milton Margai)' } },
  { id: 'kuwait_city', name: 'Kuwait City', coords: [47.98, 29.37], isCapital: (s: number) => s >= 38, ownerKey: 'UK', owners: { default: 'UK', step38: 'KWT', step67: 'IRQ', step68: 'KWT' }, historicalNames: { default: 'Al-Kuwait (Sceiccato del Kuwait — Protettorato Britannico)', step37: 'Al-Kuwait (Protettorato UK — Co-Fondatore OPEC 14 Set 1960)', step38: 'Al-Kuwait (Capitale dello Stato del Kuwait Indipendente — 19 Giu 1961 · Operazione Vantage)', step67: 'Al-Kuwait (Occupata e Annessa dall’Iraq 2–28 Ago 1990 · 19° Gov. · Co-Bandiera KWT)', step68: 'Kuwait City (Capitale Stato del Kuwait Liberato — 26–27 Feb 1991 · Ris. ONU 687)' } },
  { id: 'tbilisi', name: 'Tbilisi', coords: [44.79, 41.72], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'GEO' }, historicalNames: { default: 'Tbilisi (RSS Georgiana — URSS)', step68: 'Tbilisi (Capitale Repubblica di Georgia — Guerra Civile 22 Dic 1991 · Fuori CSI · GEO_1990)' } },
  { id: 'baku', name: 'Baku', coords: [49.87, 40.41], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'AZE' }, historicalNames: { default: 'Baku (RSS Azera — URSS)', step68: 'Baku (Capitale Repubblica dell’Azerbaigian — Indip. 18 Ott 1991 · AZE_1991)' } },
  { id: 'yerevan', name: 'Yerevan', coords: [44.51, 40.18], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'ARM' }, historicalNames: { default: 'Yerevan (RSS Armena — URSS)', step68: 'Yerevan (Capitale Repubblica di Armenia — Indip. 21 Set 1991 · ARM_1990)' } },
  { id: 'almaty', name: 'Alma-Ata', coords: [76.89, 43.24], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'KAZ' }, historicalNames: { default: 'Alma-Ata (RSS Kazaka — URSS)', step68: 'Alma-Ata (Capitale Repubblica del Kazakistan — Protocollo CSI 21 Dic 1991)' } },
  { id: 'tashkent', name: 'Tashkent', coords: [69.24, 41.30], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'UZB' }, historicalNames: { default: 'Tashkent (RSS Uzbeka — URSS)', step68: 'Tashkent (Capitale Repubblica dell’Uzbekistan — UZB_1991 · CSI)' } },
  { id: 'skopje', name: 'Skopje', coords: [21.43, 42.00], isCapital: (s: number) => s >= 68, ownerKey: 'YUG', owners: { default: 'YUG', step8: 'BUL', step16: 'DFJ', step68: 'MKD' }, historicalNames: { default: 'Skopje (RSFJ — Macedonia)', step68: 'Skopje (Capitale Repubblica di Macedonia — Indip. 8/17 Set 1991 · YUG_MKD_1946)', step69: 'Skopje (Capitale Repubblica di Macedonia — Sole di Verghina MKD_1992 · Non Ancora ONU · UNPROFOR Dic)' } },
  { id: 'dushanbe', name: 'Dušanbe', coords: [68.77, 38.56], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'TJK' }, historicalNames: { default: 'Dušanbe (RSS Tagika — URSS)', step68: 'Dušanbe (Capitale Tagikistan — TJK_1991)', step69: 'Dušanbe (Capitale Tagikistan — Guerra Civile / Fronte Popolare Rahmonov 10 Dic 1992 · TJK_1992)' } },
  { id: 'bishkek', name: 'Biškek', coords: [74.59, 42.87], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'KGZ' }, historicalNames: { default: 'Frunze (RSS Kirghisa — URSS)', step68: 'Biškek (Capitale Kirghizistan — KGZ_SSR_1952)', step69: 'Biškek (Capitale Kirghizistan — ONU 2 Mar 1992 · KGZ_1992)' } },
  { id: 'ashgabat', name: 'Aşgabat', coords: [58.38, 37.95], isCapital: (s: number) => s >= 68, ownerKey: 'SOV', owners: { default: 'SOV', step68: 'TKM' }, historicalNames: { default: 'Ašchabad (RSS Turkmena — URSS)', step68: 'Aşgabat (Capitale Turkmenistan — TKM_SSR_1974)', step69: 'Aşgabat (Capitale Turkmenistan — ONU 2 Mar 1992 · TKM_1992)' } },
  { id: 'chisinau', name: 'Chișinău', coords: [28.86, 47.01], isCapital: (s: number) => s >= 68, ownerKey: 'ROM', owners: { default: 'ROM', step6: 'SOV', step68: 'MDA' }, historicalNames: { default: 'Chișinău (Bessarabia — Romania)', step6: 'Kišinëv (RSS Moldava — URSS)', step68: 'Chișinău (Capitale Moldavia — Indip. 27 Ago 1991 · MDA_1990)', step69: 'Chișinău (Capitale Moldavia — ONU 2 Mar & Tregua Transnistria 21 Lug 1992)' } },
  { id: 'pale_srpska', name: 'Pale', coords: [18.57, 43.82], isCapital: false, ownerKey: 'SRPSKA', owners: { default: 'YUG', step69: 'SRPSKA' }, historicalNames: { default: 'Pale (Bosnia)', step69: 'Pale (Sede De Facto Republika Srpska — Radovan Karadžić · VRS · Dic 1992)' } },
  { id: 'stepanakert', name: 'Stepanakert', coords: [46.75, 39.82], isCapital: false, ownerKey: 'NKR', owners: { default: 'SOV', step68: 'AZE', step69: 'NKR' }, historicalNames: { default: 'Stepanakert (NKAO — RSS Azera)', step69: 'Stepanakert (Capoluogo Nagorno-Karabakh / NKR — Shusha & Lachin Mag 1992 · NKR_1992)' } },
  { id: 'tskhinvali', name: 'Tskhinvali', coords: [43.97, 42.23], isCapital: false, ownerKey: 'SOS', owners: { default: 'SOV', step68: 'GEO', step69: 'SOS' }, historicalNames: { default: 'Tskhinvali (OA Ossezia del Sud — RSS Georgiana)', step69: 'Tskhinvali (Ossezia del Sud — Tregua di Soči 24 Giu / 14 Lug 1992 · SOS_1992)' } },
  { id: 'hargeisa', name: 'Hargeisa', coords: [44.06, 9.56], isCapital: (s: number) => s >= 68, ownerKey: 'UK', owners: { default: 'UK', step37: 'SOM', step68: 'SML' }, historicalNames: { default: 'Hargeisa (Somalia Britannica)', step37: 'Hargeisa (Repubblica Somala)', step68: 'Hargeisa (Capitale De Facto Somaliland — 18 Mag 1991 · Non Riconosciuta · SML_1991)' } },
  { id: 'dar_es_salaam', name: 'Dar es Salaam', coords: [39.28, -6.82], isCapital: (s: number) => s >= 38, ownerKey: 'UK', owners: { default: 'UK', step38: 'TGN', step41: 'TZA' }, historicalNames: { default: 'Dar es Salaam (Territorio del Tanganica — Mandato / Tutela UK)', step38: 'Dar es Salaam (Capitale del Tanganica Indipendente — 9 Dic 1961 · PM Julius Nyerere)', step41: 'Dar es Salaam (Capitale della Repubblica Unita di Tanzania — Unione 26 Apr / 29 Ott 1964 · Pres. Julius Nyerere)' } },
  { id: 'panaji_goa', name: 'Panaji / Goa', coords: [73.83, 15.49], isCapital: false, ownerKey: 'POR', owners: { default: 'POR', step38: 'IND' }, historicalNames: { default: 'Nova Goa / Panjim (Capitale Estado da Índia — Portogallo)', step38: 'Panaji / Goa (Territorio dell\'Unione Indiana — Operazione Vijay, 18–19 Dic 1961)' } },
  { id: 'luanda', name: 'Luanda', coords: [13.23, -8.84], isCapital: (s: number) => s >= 52, ownerKey: 'POR', owners: { default: 'POR', step52: 'AGO' }, historicalNames: { default: 'São Paulo da Assunção de Luanda (Angola Portoghese)', step38: 'Luanda (Angola Portoghese — Assalti 4 Feb & Scoppio Guerra d\'Indipendenza 1961)', step52: "Luanda (Capitale Repubblica Popolare d'Angola — MPLA Agostinho Neto · 11 Nov 1975 · Operazione Carlota Cuba)", step53: "Luanda (Capitale Repubblica Popolare d'Angola — Consolidamento MPLA su Tutte le 18 Province & Ritiro SAF 27 Mar 1976)", step64: "Luanda (Repubblica Popolare d'Angola — Campagna Fiume Lomba & Assedio di Cuito Cuanavale Ago–Dic 1987 · FAPLA + Cuba vs UNITA + SADF)", step65: "Luanda (Repubblica Popolare d'Angola — Ritiro Totale SADF Ago & Accordi Tripartiti di New York 22 Dic 1988)" } },
  { id: 'lourenco_marques', name: 'Lourenço Marques', coords: [32.58, -25.97], isCapital: (s: number) => s >= 52, ownerKey: 'POR', owners: { default: 'POR', step52: 'MOZ' }, historicalNames: { default: 'Lourenço Marques (Mozambico Portoghese)', step51: 'Lourenço Marques (Governo di Transizione FRELIMO · Accordi di Lusaka 1974)', step52: 'Lourenço Marques (Capitale Repubblica Popolare del Mozambico · FRELIMO 25 Giu 1975 · Pre-Maputo Feb 1976)', step53: 'Maputo (Capitale Repubblica Popolare del Mozambico — Ridenominata da Lourenço Marques nel Febbraio 1976 · Samora Machel)', step60: 'Maputo (Capitale Mozambico — Nuova Bandiera Nazionale MOZ_1983 Adottata 1° Mag 1983 · Pres. Samora Machel)', step63: 'Maputo (Capitale Mozambico — Morte Samora Machel 19 Ott · Pres. Joaquim Chissano 6 Nov 1986 · RENAMO)' } },
  { id: 'paramaribo', name: 'Paramaribo', coords: [-55.20, 5.85], isCapital: (s: number) => s >= 52, ownerKey: 'HOL', owners: { default: 'HOL', step52: 'SUR' }, historicalNames: { default: 'Paramaribo (Suriname / Guyana Olandese — Paesi Bassi)', step52: 'Paramaribo (Capitale Repubblica del Suriname Indipendente · 25 Nov 1975 · SUR_1975)' } },
  { id: 'dili', name: 'Díli', coords: [125.57, -8.56], isCapital: false, ownerKey: 'POR', owners: { default: 'POR', step10: 'JAP', step18: 'POR', step52: 'IDN' }, historicalNames: { default: 'Díli (Timor Portoghese)', step10: 'Díli (Occupazione Militare Giapponese — Feb 1942)', step18: 'Díli (Timor Portoghese Restaurato — Set 1945)', step52: 'Díli (Timor Est — UDI FRETILIN 28 Nov · Occupazione Indonesia Operasi Seroja 7 Dic 1975)', step53: 'Díli (Capoluogo di «Timor Timur» 27ª Provincia Indonesiana dal 17 Lug 1976 · Non Riconosciuta ONU vs Resistenza FRETILIN nei Monti)' } },
  { id: 'ciudad_trujillo', name: 'Santo Domingo', coords: [-69.93, 18.48], isCapital: true, ownerKey: 'DOM', owners: { default: 'DOM' }, historicalNames: { default: 'Ciudad Trujillo (Repubblica Dominicana — Era Trujillo)', step38: 'Santo Domingo (Post-Assassinio Trujillo 30 Mag & Ripristino Nome Nov 1961)', step42: 'Santo Domingo (Guerra Civile 24 Apr · Intervento USA Op. Power Pack 28 Apr & IAPF · Pres. Provv. García-Godoy)' } },
  // Nuove Capitali & Teatri 1962 (Step 39: DIC 1962)
  { id: 'apia', name: 'Apia', coords: [-171.76, -13.83], isCapital: (s: number) => s >= 39, ownerKey: 'NZL', owners: { default: 'NZL', step39: 'WSM' }, historicalNames: { default: 'Apia (Western Samoa — Mandato / Tutela ONU Nuova Zelanda)', step39: 'Apia (Capitale delle Samoa Occidentali Indipendenti — 1° Gennaio 1962)' } },
  { id: 'kigali', name: 'Kigali', coords: [30.06, -1.94], isCapital: (s: number) => s >= 39, ownerKey: 'BEL', owners: { default: 'BEL', step39: 'RWA' }, historicalNames: { default: 'Kigali (Ruanda-Urundi — Tutela Belga ONU)', step39: 'Kigali (Capitale della Repubblica del Ruanda — Indipendenza 1° Luglio 1962 · Pres. Grégoire Kayibanda)', step50: 'Kigali (Capitale Repubblica Ruandese — Seconda Repubblica · Golpe Magg. Gen. Juvénal Habyarimana 5 Lug 1973)' } },
  { id: 'usumbura', name: 'Usumbura', coords: [29.36, -3.38], isCapital: (s: number) => s >= 39, ownerKey: 'BEL', owners: { default: 'BEL', step39: 'BDI' }, historicalNames: { default: 'Usumbura (Capoluogo del Ruanda-Urundi Belga)', step39: 'Usumbura / Bujumbura (Capitale del Regno del Burundi — Indipendenza 1° Luglio 1962 · Mwami Mwambutsa IV)', step43: 'Bujumbura (Capitale della Repubblica del Burundi — 28 Nov 1966 · Cap. Michel Micombero)', step44: 'Bujumbura (Capitale della Repubblica del Burundi — Bandiera Ufficiale a 3 Stelle ad Adozione Finale, 28 Giu 1967)' } },
  { id: 'kingston', name: 'Kingston', coords: [-76.79, 17.99], isCapital: (s: number) => s >= 39, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'JAM' }, historicalNames: { default: 'Kingston (Colonia della Giamaica — Regno Unito)', step35: 'Kingston (Federazione delle Indie Occidentali · Giamaica)', step39: 'Kingston (Capitale della Giamaica Indipendente — 6 Agosto 1962 · PM Sir Alexander Bustamante)' } },
  { id: 'port_of_spain', name: 'Port of Spain', coords: [-61.51, 10.66], isCapital: (s: number) => s >= 35, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'TTO' }, historicalNames: { default: 'Port of Spain (Trinidad e Tobago — Regno Unito)', step35: 'Port of Spain (Capitale Federale della Federazione delle Indie Occidentali · WIF)', step39: 'Port of Spain (Capitale di Trinidad e Tobago Indipendente — 31 Agosto 1962 · PM Eric Williams)', step53: 'Port of Spain (Capitale della Repubblica di Trinidad e Tobago · 1° Ago 1976 · Pres. Ellis Clarke & PM Eric Williams)' } },
  { id: 'kampala', name: 'Kampala', coords: [32.58, 0.35], isCapital: (s: number) => s >= 39, ownerKey: 'UK', owners: { default: 'UK', step39: 'UGA' }, historicalNames: { default: 'Kampala / Entebbe (Protettorato dell\'Uganda — Regno Unito)', step39: 'Kampala (Capitale dell\'Uganda Indipendente — 9 Ottobre 1962 · PM Milton Obote)', step48: 'Kampala (Capitale della Repubblica dell\'Uganda — Golpe Militare del Gen. Idi Amin Dada il 25 Gen 1971 contro Milton Obote)', step56: 'Kampala (Repubblica dell\'Uganda — Liberata da Tanzania & UNLA l\'11 Apr 1979 · Caduta Idi Amin · Pres. Godfrey Binaisa)', step57: 'Kampala (Repubblica dell\'Uganda — Ritorno al Potere di Milton Obote il 17 Dicembre 1980 dopo Elezioni Contestate)', step62: 'Kampala (Repubblica dell\'Uganda — Golpe Tito Okello 27 Lug 1985 · NRA Museveni Ovest/SO Pre-26 Gen 1986)', step63: 'Kampala (Capitale Uganda — Conquista NRA 26 Gen · Pres. Yoweri Museveni 29 Gen 1986 · Insurrezione Nord Acholi)' } },
  { id: 'sanaa', name: "صنعاء - Sana'a", coords: [44.21, 15.35], isCapital: true, ownerKey: 'YEM', owners: { default: 'YEM', step39: 'YAR' }, historicalNames: { default: "صنعاء - Sana'a (Regno Mutawakkilita dello Yemen)", step39: "صنعاء - Sana'a (Capitale della Repubblica Araba dello Yemen — Golpe 26–27 Settembre 1962 · Col. Abdullah al-Sallal)", step44: "صنعاء - Sana'a (Repubblica Araba dello Yemen — Pres. Al-Eryani 5 Nov · Assedio Monarchico dei 70 Giorni Dic 1967)", step45: "صنعاء - Sana'a (Capitale YAR — Fine Assedio Realista Feb 1968 · Pres. Abd al-Rahman al-Eryani)", step47: "صنعاء - Sana'a (Capitale Repubblica Araba dello Yemen — Pace Nazionale & Fine Guerra Civile Mar–Lug 1970 · 100% YAR)", step67: 'صنعاء - Sana\'a (Capitale Politica della Repubblica dello Yemen Riunificata · 22 Mag 1990 · YEM_1990)' } },
  { id: 'hollandia', name: 'Hollandia (Kota Baru)', coords: [140.71, -2.54], isCapital: false, ownerKey: 'HOL', owners: { default: 'HOL', step10: 'JAP', step14: 'USA', step18: 'HOL', step39: 'UNTEA', step40: 'IDN' }, historicalNames: { default: 'Hollandia (Nederlands-Nieuw-Guinea — Paesi Bassi)', step10: 'Hollandia (Occupazione Giapponese)', step14: 'Hollandia (Liberata dall\'Operazione Reckless USA — Apr 1944)', step18: 'Hollandia (Nederlands-Nieuw-Guinea — Paesi Bassi)', step39: 'Hollandia / Kota Baru (Sede UNTEA — Amministrazione Transitoria ONU Nuova Guinea Occidentale dal 1° Ott 1962)', step40: 'Kota Baru / Sukarnopura (Capitale Irian Barat — Amministrazione Indonesia dal 1° Maggio 1963)' } },
  { id: 'zanzibar_city', name: 'Zanzibar City', coords: [39.19, -6.16], isCapital: (s: number) => s === 40, ownerKey: 'UK', owners: { default: 'UK', step40: 'ZAN', step41: 'TZA' }, historicalNames: { default: 'Zanzibar City (Protettorato Britannico di Zanzibar)', step40: 'Zanzibar City (Capitale del Sultanato di Zanzibar Indipendente — 10 Dicembre 1963 · Sultano Jamshid bin Abdullah)', step41: 'Stone Town / Zanzibar (Sede Governo Semi-Autonomo di Zanzibar nella Tanzania — Rivoluzione 12 Gen · Unione Apr 1964 · 1° VP Abeid Karume)' } },
  { id: 'bissau', name: 'Bissau', coords: [-15.59, 11.86], isCapital: (s: number) => s >= 51, ownerKey: 'POR', owners: { default: 'POR', step51: 'GNB' }, historicalNames: { default: 'Bissau (Guinea Portoghese — Impero Coloniale Portoghese)', step40: 'Bissau (Guinea Portoghese — Scoppio Guerra d\'Indipendenza del PAIGC dal 23 Gennaio 1963)', step50: 'Bissau (Enclave Costiera Portoghese · Estado Novo Contro UDI PAIGC a Madina do Boé del 24 Set 1973)', step51: 'Bissau (Capitale Unificata della Repubblica di Guinea-Bissau — Riconoscimento POR 10 Set & Evacuazione Ott 1974 · GNB_1973)', step57: 'Bissau (Repubblica di Guinea-Bissau — Golpe Militare João Bernardo "Nino" Vieira 14 Nov 1980 vs Luís Cabral · Rottura Unione Capo Verde)' } },
  // Nuove Capitali & Teatri 1964 (Step 41: DIC 1964)
  { id: 'zomba', name: 'Zomba', coords: [35.32, -15.39], isCapital: (s: number) => s >= 41, ownerKey: 'UK', owners: { default: 'UK', step30: 'FRN', step40: 'UK', step41: 'MWI' }, historicalNames: { default: 'Zomba (Protettorato del Nyasaland — Impero Britannico)', step30: 'Zomba (Nyasaland — Federazione Rhodesia e Nyasaland)', step40: 'Zomba (Protettorato del Nyasaland — UK post-31 Dic 1963)', step41: 'Zomba (Capitale del Malawi — Indipendenza 6 Luglio 1964 · PM Hastings Banda)' } },
  { id: 'lusaka', name: 'Lusaka', coords: [28.28, -15.42], isCapital: (s: number) => s >= 41, ownerKey: 'UK', owners: { default: 'UK', step30: 'FRN', step40: 'UK', step41: 'ZMB' }, historicalNames: { default: 'Lusaka (Protettorato della Rhodesia Settentrionale — Impero Britannico)', step30: 'Lusaka (Rhodesia Settentrionale — Federazione FRN)', step40: 'Lusaka (Protettorato della Rhodesia Settentrionale — UK)', step41: 'Lusaka (Capitale della Repubblica dello Zambia — Indipendenza 24 Ottobre 1964 · Pres. Kenneth Kaunda)' } },
  { id: 'nicosia', name: 'Nicosia / Lefkoşa', coords: [33.36, 35.18], isCapital: (s: number) => s >= 37, ownerKey: 'UK', owners: { default: 'UK', step37: 'CYP' }, historicalNames: { default: 'Nicosia (Crown Colony of Cyprus — Impero Britannico)', step37: 'Nicosia (Capitale della Repubblica di Cipro — Indipendenza 16 Ago 1960 · Pres. Makarios III)', step41: 'Nicosia (Repubblica di Cipro — Linea Verde UNFICYP da Mar 1964 & Enclave Turco-Cipriota Nord)', step51: 'Nicosia / Lefkoşa (Città Divisa dalla Linea Verde UNFICYP · Operazione Attila TUR Lug–Ago · Rientro Makarios III 7 Dic 1974)', step60: 'Nicosia / Lefkoşa (Città Divisa: Sud CYP vs. Nord TRNC Proclamata 15 Nov 1983 · Ris. ONU 541 · Bandiera Turca Pre-Mar 1984)', step61: 'Nicosia / Lefkoşa (Città Divisa: Sud CYP vs. Nord TRNC con Bandiera Bianca TRNC_1984 7 Mar 1984 · Ris. ONU 550)' } },
  { id: 'la_paz', name: 'La Paz', coords: [-68.15, -16.50], isCapital: true, ownerKey: 'BOL', owners: { default: 'BOL' }, historicalNames: { default: 'La Paz (Sede del Governo della Repubblica di Bolivia)', step29: 'La Paz (Rivoluzione Nazionale MNR — 9–11 Apr 1952 · Víctor Paz Estenssoro)', step41: 'La Paz (Colpo di Stato Militare 4 Nov 1964 — Giunta Gen. René Barrientos)', step48: 'La Paz (Sede Governo Repubblica di Bolivia — Golpe Militare del Col. Hugo Banzer Suárez · 21 Ago 1971)', step57: 'La Paz (Repubblica di Bolivia — Sanguinoso Golpe Militare Gen. Luis García Meza · 17 Luglio 1980)' } },
  // Nuove Capitali & Teatri 1965 (Step 42: DIC 1965)
  { id: 'bathurst', name: 'Bathurst (Banjul)', coords: [-16.58, 13.45], isCapital: (s: number) => s >= 42, ownerKey: 'UK', owners: { default: 'UK', step42: 'GMB' }, historicalNames: { default: 'Bathurst (Colonia e Protettorato del Gambia — Impero Britannico)', step42: 'Bathurst (Capitale di The Gambia Indipendente — 18 Febbraio 1965 · PM Dawda Jawara)', step47: 'Bathurst (Capitale Repubblica del Gambia — Proclamata il 24 Aprile 1970 · 1° Pres. Dawda Jawara)' } },
  { id: 'male_maldives', name: 'Malé', coords: [73.51, 4.18], isCapital: (s: number) => s >= 42, ownerKey: 'UK', owners: { default: 'UK', step42: 'MDV' }, historicalNames: { default: 'Malé (Sultanato delle Maldive — Protettorato Britannico)', step42: 'Malé (Capitale del Sultanato Sovrano delle Maldive — 26 Luglio 1965 · PM Ibrahim Nasir · RAF Gan UK)', step45: 'Malé (Capitale della Repubblica delle Maldive — Proclamata 11 Nov 1968 · 1° Pres. Ibrahim Nasir)', step65: 'Malé (Repubblica delle Maldive — Operazione Cactus 3 Nov 1988 · Intervento Indiano Salva Pres. Gayoom)' } },
  { id: 'da_nang', name: 'Đà Nẵng', coords: [108.22, 16.07], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step9: 'JAP', step18: 'FRA', step23: 'SVN' }, historicalNames: { default: 'Tourane / Đà Nẵng (Annam — Indocina Francese)', step31: 'Đà Nẵng (Stato del Vietnam / Repubblica del Vietnam)', step42: 'Đà Nẵng (Sbarco 9ª Brigata US Marines 8 Mar 1965 · Base Aerea & Enclave III MAF USA in Vietnam del Sud)' } },
  { id: 'pleiku', name: 'Pleiku / Ia Drang', coords: [108.00, 13.98], isCapital: false, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step9: 'JAP', step18: 'FRA', step23: 'SVN' }, historicalNames: { default: 'Pleiku (Altipiani Centrali — Indocina Francese)', step31: 'Pleiku (Altipiani Centrali — Repubblica del Vietnam)', step42: 'Pleiku / Valle di Ia Drang (Camp Holloway Feb & Battaglia 1st Cavalry USA vs PAVN 14–18 Nov 1965)' } },
  { id: 'lhasa', name: 'ལྷ་ས་ - Lhasa', coords: [91.10, 29.65], isCapital: (s: number) => s < 27, ownerKey: 'TIB', owners: { default: 'TIB', step27: 'CCP_CHI' }, historicalNames: { default: 'ལྷ་ས་ - Lhasa (Capitale del Tibet · Kashag)', step27: 'ལྷ་ས་ - Lhasa (Accordo dei 17 Punti 23 Mag 1951 · RPC)', step36: '拉萨 - Lhasa (Rivolta Mar 1959 · Comitato Preparatorio TAR RPC)', step42: '拉萨 - Lhasa (Capoluogo della Regione Autonoma del Tibet / TAR — Istituita 1° Settembre 1965 · RPC)' } },
  { id: 'brasilia', name: 'Brasília', coords: [-47.88, -15.79], isCapital: (s: number) => s >= 37, ownerKey: 'BRA', owners: { default: 'BRA' }, historicalNames: { default: 'Planalto Central (Futuro Distretto Federale — Brasile)', step37: 'Brasília (Nuova Capitale Federale del Brasile inaugurata il 21 Apr 1960)', step41: 'Brasília (Capitale Federale — Regime Militare Mar. Castelo Branco post-Golpe 31 Mar 1964)', step45: 'Brasília (Capitale Federale — Regime Costa e Silva · Atto Istituzionale Nº 5 / AI-5 del 13 Dic 1968)', step62: 'Brasília (Repubblica del Brasile — Fine Regime Militare 15 Mar · Morte Tancredo Neves 21 Apr -> Pres. José Sarney 1985)' } },
  { id: 'riyadh', name: 'الرياض - Riyadh', coords: [46.72, 24.69], isCapital: true, ownerKey: 'SAU', owners: { default: 'SAU' }, historicalNames: { default: 'الرياض - Riyadh (Capitale del Regno dell’Arabia Saudita — Re Abdulaziz Al Sa’ud)', step30: 'الرياض - Riyadh (Regno dell’Arabia Saudita — Re Sa’ud dal Nov 1953)', step41: 'الرياض - Riyadh (Regno dell’Arabia Saudita — Ascesa di Re Faysal bin Abd al-Aziz 2 Nov 1964)', step52: 'الرياض - Riyadh (Regno dell’Arabia Saudita — Assassinio Re Faisal 25 Mar 1975 · Re Khalid)', step67: 'الرياض - Riyadh (Arabia Saudita — Re Fahd · Operation Desert Shield Difensiva dal 7 Ago 1990)' } },
  // Nuove Capitali & Teatri 1966 (Step 43: DIC 1966)
  { id: 'georgetown', name: 'Georgetown', coords: [-58.16, 6.80], isCapital: (s: number) => s >= 43, ownerKey: 'UK', owners: { default: 'UK', step43: 'GUY' }, historicalNames: { default: 'Georgetown (Guiana Britannica — Colonia della Corona Britannica)', step43: 'Georgetown (Capitale della Guyana Indipendente — 26 Maggio 1966 · PM Forbes Burnham)', step47: 'Georgetown (Capitale Repubblica Cooperativa di Guyana — 23 Febbraio 1970 · Pres. Arthur Chung & PM Forbes Burnham)' } },
  { id: 'gaborone', name: 'Gaborone', coords: [25.91, -24.65], isCapital: (s: number) => s >= 43, ownerKey: 'UK', owners: { default: 'UK', step43: 'BWA' }, historicalNames: { default: 'Gaberones (Bechuanaland Protectorate — Regno Unito)', step43: 'Gaborone (Capitale della Repubblica del Botswana Indipendente — 30 Settembre 1966 · Pres. Seretse Khama)' } },
  { id: 'maseru', name: 'Maseru', coords: [27.48, -29.31], isCapital: (s: number) => s >= 43, ownerKey: 'UK', owners: { default: 'UK', step43: 'LSO' }, historicalNames: { default: 'Maseru (Basutoland — Colonia della Corona Britannica)', step43: 'Maseru (Capitale del Regno del Lesotho Indipendente — 4 Ottobre 1966 · Re Moshoeshoe II & PM Leabua Jonathan)', step64: 'Maseru (Regno del Lesotho — Nuova Bandiera Nazionale LSO_1987 Adottata il 20 Gennaio 1987 · Giunta Lekhanya)' } },
  { id: 'bridgetown', name: 'Bridgetown', coords: [-59.61, 13.10], isCapital: (s: number) => s >= 43, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step43: 'BRB' }, historicalNames: { default: 'Bridgetown (Colonia di Barbados — Regno Unito)', step35: 'Bridgetown (Barbados — Federazione delle Indie Occidentali · WIF)', step39: 'Bridgetown (Colonia della Corona di Barbados — Post-WIF 1962)', step43: 'Bridgetown (Capitale di Barbados Indipendente — 30 Novembre 1966 · PM Errol Barrow)' } },
  { id: 'chandigarh', name: 'Chandigarh', coords: [76.78, 30.73], isCapital: false, ownerKey: 'IND', owners: { default: 'RAJ', step19: 'IND' }, historicalNames: { default: 'Chandigarh (Area del Punjab — British Raj)', step30: 'Chandigarh (Nuova Capitale Modernista di Le Corbusier — Stato Unificato del Punjab)', step43: 'Chandigarh (Nuovo Territorio dell’Unione · Capitale Condivisa di Punjab e Haryana dal 1° Nov 1966)' } },
  // Nuove Capitali & Teatri 1967 (Step 44: DIC 1967)
  { id: 'umuahia', name: 'Umuahia', coords: [7.49, 5.53], isCapital: (s: number) => s === 44 || s === 45, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA', step44: 'BIA', step46: 'NGA' }, historicalNames: { default: 'Umuahia (Provincia di Owerri — Southern Provinces, Nigeria Britannica)', step4: 'Umuahia (Eastern Provinces — Nodo Ferroviario & Agricolo Alleato)', step27: 'Umuahia (Eastern Region — Costituzione Macpherson, 1951)', step31: 'Umuahia (Eastern Region — Costituzione Lyttelton & Premier Azikiwe, 1954)', step34: 'Umuahia (Regione Orientale Autonoma — Self-Government 8 Ago 1957)', step37: 'Umuahia (Regione Orientale — Federazione della Nigeria Indipendente, 1° Ott 1960)', step40: 'Umuahia (Regione Orientale — Repubblica Federale della Nigeria, 1° Ott 1963)', step43: 'Umuahia (Regione Orientale sotto Gov. Militare Ojukwu — Vigilia Profughi 1966)', step44: 'Umuahia (Capitale della Repubblica del Biafra dall’Ottobre 1967 dopo la Caduta di Enugu · Col. Ojukwu)', step45: 'Umuahia (Capitale Enclave Accerchiata del Biafra al 31 Dic 1968 · Ponte Aereo Notturno di Uli)', step46: 'Umuahia (Riconquistata da NGA il 22 Apr 1969 · Ex Capitale Provvisoria del Biafra)' } },
  { id: 'owerri', name: 'Owerri', coords: [7.03, 5.48], isCapital: (s: number) => s === 46, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA', step44: 'BIA', step45: 'NGA', step46: 'BIA', step47: 'NGA' }, historicalNames: { default: 'Owerri (Owerri Province — Eastern Provinces, Nigeria Britannica)', step37: 'Owerri (Eastern Region — Federazione della Nigeria Indipendente, 1960)', step44: 'Owerri (Settore Biafra BIA — Difesa del Cuore Igbo 1967)', step45: 'Owerri (Occupata da NGA 16 Set 1968 · Contro-Offensiva in Preparazione)', step46: 'Owerri (Ultima Capitale Provvisoria & Sacca Owerri–Uli del Biafra, Apr–Dic 1969)', step47: 'Owerri (Riunificazione Federale Nigeriana — Resa del Biafra 12–15 Gen 1970 · Imo/Rivers NGA)' } },
  { id: 'port_harcourt', name: 'Port Harcourt', coords: [7.01, 4.78], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA', step44: 'BIA', step45: 'NGA' }, historicalNames: { default: 'Port Harcourt (Porto Ferroviario & Carbone di Udi — Southern Provinces UK)', step4: 'Port Harcourt (Eastern Provinces — Porto Strategico Alleato verso Camerun/AEF)', step31: 'Port Harcourt (Eastern Region — Esplorazione Petrolifera Delta del Niger)', step33: 'Port Harcourt (Snodo Petrolifero — Scoperta di Oloibiri Gen 1956 · Shell-BP)', step35: 'Port Harcourt (Primo Carico Greggio Nigeriano «MV Hemifusus» Feb 1958)', step37: 'Port Harcourt (Principale Porto Petrolifero della Nigeria Indipendente, 1960)', step40: 'Port Harcourt (Repubblica Federale della Nigeria — Polo Estrattivo & Raffineria 1965)', step43: 'Port Harcourt (Porto della Regione Orientale — Crisi 1966 · Pre-Blocco Federale)', step44: 'Port Harcourt (Porto Strategico Ancora Controllato dal Biafra al 31 Dic 1967 · Pre-Caduta Maggio 1968)', step45: 'Port Harcourt (Riconquistata dalle Truppe Federali Nigeriane il 19 Maggio 1968 · Rivers State `NGA`)' } },
  { id: 'enugu', name: 'Enugu', coords: [7.51, 6.45], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Enugu (Distretto Carbonifero di Udi — Southern Provinces, Nigeria Britannica)', step4: 'Enugu (Capoluogo delle Nuove Eastern Provinces istituite il 1° Apr 1939)', step24: 'Enugu (Eccidio dei Minatori di Iva Valley, 18 Nov 1949 — Svolta Nazionalista)', step27: 'Enugu (Sede Camera d’Assemblea Eastern Region — Costituzione Macpherson)', step31: 'Enugu (Capoluogo Eastern Region — Premier Nnamdi Azikiwe dal 1° Ott 1954)', step34: 'Enugu (Capoluogo Regione Orientale Autonoma — Self-Government 8 Ago 1957)', step37: 'Enugu (Capoluogo Regione Orientale — Nigeria Indipendente, 1° Ott 1960 · Premier Okpara)', step40: 'Enugu (Capoluogo Regione Orientale — Repubblica Federale della Nigeria, 1963)', step43: 'Enugu (Sede Gov. Militare Ten. Col. Odumegwu Ojukwu — Vigilia Biafra 1966)', step44: 'Enugu (Prima Capitale Biafrana Espugnata dalle Forze Federali Nigeriane il 4 Ottobre 1967)' } },
  { id: 'kaduna', name: 'Kaduna', coords: [7.44, 10.52], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Kaduna (Capoluogo delle Northern Provinces — Indirect Rule, Nigeria Britannica)', step10: 'Kaduna (Quartier Generale Militare del Nord — Reclutamento 81ª & 82ª Div. RWAFF per la Birmania)', step19: 'Kaduna (Sede della Northern House of Assembly — Costituzione Richards 1947)', step31: 'Kaduna (Capitale della Northern Region — Premier Sir Ahmadu Bello dal 1° Ott 1954)', step36: 'Kaduna (Autogoverno Interno della Northern Region — 15 Marzo 1959 · Sardauna di Sokoto)', step37: 'Kaduna (Capoluogo Northern Region — Federazione della Nigeria Indipendente, 1960)', step40: 'Kaduna (Capoluogo Northern Region — Repubblica Federale della Nigeria, 1963)', step43: 'Kaduna (Golpe 15 Gen & Controgolpe 29 Lug 1966 · Gov. Militare Hassan Usman Katsina)', step44: 'Kaduna (Capitale North-Central State · Decreto 12 Stati 27 Mag 1967 & Quartier Generale 1ª Div. NGA)' } },
  { id: 'kano', name: 'Kano', coords: [8.52, 12.00], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Kano (Emirato di Kano — Principale Polo Carovaniero & Ferroviario Nord Nigeria)', step9: 'Kano (Aeroporto Strategico Rotta Aerea Alleata Takoradi–Kano–Khartoum verso Egitto/CBI)', step30: 'Kano (Gravi Scontri del 16–19 Maggio 1953 — Crisi della Mozione per l’Indipendenza)', step37: 'Kano (Polo Commerciale & Agricolo del Nord — Nigeria Indipendente, 1960)', step43: 'Kano (Emirato di Kano — Pogrom Anti-Igbo del 1966 & Esodo verso la Regione Orientale)', step44: 'Kano (Capitale del Nuovo Kano State · Decreto dei 12 Stati 27 Mag 1967 · NGA)' } },
  { id: 'ibadan', name: 'Ibadan', coords: [3.90, 7.38], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Ibadan (Principale Metropoli Yoruba — Oyo Province, Southern Provinces UK)', step4: 'Ibadan (Capoluogo delle Nuove Western Provinces istituite il 1° Aprile 1939)', step25: 'Ibadan (Conferenza Costituzionale Generale del Gennaio 1950 & University College 1948)', step31: 'Ibadan (Capoluogo Western Region — Premier Obafemi Awolowo dal 1° Ott 1954)', step34: 'Ibadan (Capoluogo Regione Occidentale Autonoma — Self-Government 8 Ago 1957)', step39: 'Ibadan (Crisi Action Group & Stato d’Emergenza nella Western Region, Mag 1962)', step42: 'Ibadan (Crisi Elettorale «Operation Wetie» Ott–Dic 1965 · Premier S.L. Akintola)', step44: 'Ibadan (Capitale del Western State · Governo Militare di Robert A. Adebayo, 1967)' } },
  { id: 'benin_city', name: 'Benin City', coords: [5.63, 6.34], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Benin City (Sede Storica dell’Oba del Benin — Benin Province, Nigeria Britannica)', step40: 'Benin City (Capitale della Nuova 4ª Regione Mid-Western istituita il 9 Agosto 1963 · Premier Osadebay)', step44: 'Benin City (Occupata dal Biafra 9 Ago–20 Set 1967 & Riconquistata dalla 2ª Div. Federale di Murtala Mohammed)' } },
  { id: 'calabar', name: 'Calabar', coords: [8.34, 4.96], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step37: 'NGA' }, historicalNames: { default: 'Calabar (Storico Porto sull’Estuario Cross River — Calabar Province, Nigeria UK)', step4: 'Calabar (Porto delle Eastern Provinces al Confine col Camerun Britannico, 1939)', step37: 'Calabar (Porto Orientale della Federazione della Nigeria Indipendente, 1960)', step44: 'Calabar (Espugnata Anfibiamente da NGA nell’Op. «Tiger Claw» 18 Ott 1967 · South-Eastern State)' } },
  { id: 'mons', name: 'Mons / Casteau (SHAPE)', coords: [3.95, 50.45], isCapital: false, ownerKey: 'BEL', owners: { default: 'BEL', step6: 'GER', step15: 'BEL' }, historicalNames: { default: 'Mons (Hainaut — Regno del Belgio)', step6: 'Mons (Occupazione Tedesca del Belgio)', step15: 'Mons (Liberata dalle Forze Alleate — Settembre 1944)', step44: 'Casteau / Mons (Nuovo Quartier Generale Militare NATO SHAPE dal 31 Mar – 1° Apr 1967 post-Evacuazione Francia)' } },
  // Nuove Capitali & Teatri 1968 (Step 45: DIC 1968)
  { id: 'yaren', name: 'Yaren', coords: [166.93, -0.53], isCapital: (s: number) => s >= 45, ownerKey: 'AST', owners: { default: 'UK', step10: 'JAP', step18: 'AST', step45: 'NRU' }, historicalNames: { default: 'Yaren (Nauru — Mandato Società delle Nazioni / Impero Britannico)', step10: 'Nauru / Yaren (Occupazione Imperiale Giapponese · Ago 1942)', step18: 'Yaren (Territorio Fiduciario ONU di Nauru — Amm. Australiana)', step45: 'Yaren (Sede del Governo della Repubblica di Nauru — Indipendenza 31 Gen 1968 · Pres. Hammer DeRoburt)' } },
  { id: 'port_louis', name: 'Port Louis', coords: [57.50, -20.16], isCapital: (s: number) => s >= 45, ownerKey: 'UK', owners: { default: 'UK', step45: 'MUS' }, historicalNames: { default: 'Port Louis (Colonia della Corona di Mauritius — Regno Unito)', step45: 'Port Louis (Capitale di Mauritius Indipendente — 12 Mar 1968 · Reame del Commonwealth · PM S. Ramgoolam)' } },
  { id: 'mbabane', name: 'Mbabane', coords: [31.13, -26.32], isCapital: (s: number) => s >= 45, ownerKey: 'UK', owners: { default: 'UK', step45: 'SWZ' }, historicalNames: { default: 'Mbabane (Protettorato Britannico dello Swaziland)', step45: 'Mbabane (Capitale del Regno dello Swaziland Indipendente — 6 Set 1968 · Re Sobhuza II)' } },
  { id: 'santa_isabel', name: 'Santa Isabel (Malabo)', coords: [8.78, 3.75], isCapital: (s: number) => s >= 45, ownerKey: 'SPA', owners: { default: 'SPA', step45: 'GNQ' }, historicalNames: { default: 'Santa Isabel (Fernando Poo — Guinea Spagnola · Spagna)', step45: 'Santa Isabel / Malabo (Capitale della Repubblica della Guinea Equatoriale — Indipendenza 12 Ott 1968 · Pres. Macías Nguema)', step50: 'Malabo (ex Santa Isabel — Capitale Guinea Equatoriale · Stemma PUNT GNQ_1973 dal 12 Lug 1973 · Regime Macías Nguema)', step56: 'Malabo (Capitale Guinea Equatoriale — Golpe Teodoro Obiang 3 Ago & Ripristino Bandiera Costituzionale GNQ_1979 21 Ago 1979)' } },
  { id: 'bamako', name: 'Bamako', coords: [-8.00, 12.64], isCapital: (s: number) => s >= 37, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'FRA', step37: 'MLI' }, historicalNames: { default: 'Bamako (Soudan Français — AOF)', step37: 'Bamako (Capitale della Repubblica del Mali — Indipendenza 22 Set 1960 · Pres. Modibo Keïta)', step45: 'Bamako (Repubblica del Mali — Golpe CMLN del Ten. Moussa Traoré, 19 Nov 1968)', step62: 'Bamako (Repubblica del Mali — Guerra di Natale nella Striscia di Agacher contro Burkina Faso 25–30 Dic 1985)' } },
  { id: 'lima', name: 'Lima', coords: [-77.04, -12.05], isCapital: true, ownerKey: 'PRU', owners: { default: 'PRU' }, historicalNames: { default: 'Lima (Capitale della Repubblica Peruviana)', step22: 'Lima (Giunta Militare Gen. Manuel A. Odría, Ott 1948)', step45: 'Lima (Governo Rivoluzionario delle Forze Armate — Golpe Gen. Juan Velasco Alvarado 3 Ott · Talara 9 Ott 1968)', step57: 'Lima (República del Perú — Ritorno Civile Pres. Fernando Belaúnde Terry 28 Lug · Insurrezione Sendero Luminoso ad Ayacucho 17 Mag 1980)' } },
  { id: 'panama_city', name: 'Panamá', coords: [-79.52, 8.98], isCapital: true, ownerKey: 'PAN', owners: { default: 'PAN' }, historicalNames: { default: 'Ciudad de Panamá (Capitale della Repubblica di Panamá)', step45: 'Ciudad de Panamá (Golpe Guardia Nazionale 11 Ott 1968 — Omar Torrijos & Boris Martínez)', step54: 'Ciudad de Panamá (Firma dei Trattati Torrijos–Carter sul Canale di Panama 7 Set 1977 · Zona Canale ancora USA)', step56: 'Ciudad de Panamá (Capitale Repubblica di Panamá — Soppressione Zona del Canale USA & Sovranità Territoriale 1° Ott 1979)', step67: 'Ciudad de Panamá (Resa di Noriega 3 Gen 1990 · Pres. Guillermo Endara)' } },
  // Nuove Capitali & Teatri 1970 (Step 47: DIC 1970)
  { id: 'nukualofa', name: 'Nukuʻalofa', coords: [-175.20, -21.14], isCapital: (s: number) => s >= 47, ownerKey: 'UK', owners: { default: 'UK', step47: 'TON' }, historicalNames: { default: 'Nukuʻalofa (Protettorato Britannico di Tonga)', step47: 'Nukuʻalofa (Capitale del Regno Sovrano di Tonga — Piena Sovranità 4 Giugno 1970 · Re Tāufaʻāhau Tupou IV)' } },
  { id: 'suva', name: 'Suva', coords: [178.44, -18.14], isCapital: (s: number) => s >= 47, ownerKey: 'UK', owners: { default: 'UK', step47: 'FJI' }, historicalNames: { default: 'Suva (Colonia della Corona delle Isole Figi — Impero Britannico)', step47: 'Suva (Capitale del Dominion delle Figi Indipendente — 10 Ottobre 1970 · Reame Commonwealth · PM Ratu Sir Kamisese Mara)', step64: 'Suva (Capitale Repubblica delle Figi — Golpe Rabuka 14 Mag & 25 Set · Proclamata Repubblica 6–7 Ott · Uscita Commonwealth 15 Ott 1987 · FJI_1970)' } },
  { id: 'muscat', name: 'مسقط - Muscat', coords: [58.59, 23.61], isCapital: (s: number) => s >= 47, ownerKey: 'UK', owners: { default: 'UK', step47: 'OMN' }, historicalNames: { default: 'مسقط - Muscat (Sultanato di Mascate e Oman — Protettorato Britannico)', step47: 'مسقط - Muscat (Capitale del Sultanato dell’Oman — Golpe Qaboos bin Said 23 Lug · Bandiera OMN_1970 17 Dic 1970)', step48: 'مسقط - Muscat (Capitale Sultanato dell’Oman — Ingresso Lega Araba 29 Set & ONU 7 Ott 1971 · Guerra del Dhofar)', step62: 'مسقط - Muscat (Capitale Sultanato dell’Oman — Bandiera Bande Uguali OMN_1985 1° Gen 1985 · CCG)' } },
  // Nuove Capitali & Teatri 1971 (Step 48: DIC 1971)
  { id: 'islamabad', name: 'اسلام آباد - Islamabad', coords: [73.05, 33.68], isCapital: (s: number) => s >= 44, ownerKey: 'IND', owners: { default: 'IND', step19: 'PAK' }, historicalNames: { default: 'Rawalpindi / Pothohar (Punjab — British Raj)', step19: 'Rawalpindi / Islamabad (Distretto di Rawalpindi — Pakistan)', step44: 'اسلام آباد - Islamabad (Capitale Ufficiale della Repubblica Islamica del Pakistan dal 14 Ago 1967)', step48: 'اسلام آباد - Islamabad (Capitale Repubblica Islamica del Pakistan — Dimissioni Yahya Khan & Pres. Zulfikar Ali Bhutto il 20 Dic 1971 dopo la Perdita dell’Est)', step54: 'اسلام آباد - Islamabad (Repubblica Islamica del Pakistan — Golpe «Operazione Fair Play» 5 Lug · Legge Marziale Gen. Zia-ul-Haq)', step65: 'اسلام آباد - Islamabad (Pakistan — Morte Zia-ul-Haq 17 Ago & Insediamento PM Benazir Bhutto 2 Dic 1988 · Pres. G.I. Khan)' } },
  { id: 'dhaka', name: 'ঢাকা - Dacca / Dhaka', coords: [90.41, 23.81], isCapital: (s: number) => s >= 48, ownerKey: 'IND', owners: { default: 'IND', step19: 'PAK', step48: 'BGD' }, historicalNames: { default: 'Dacca (Bengala Orientale — British Raj)', step19: 'Dacca (Capoluogo del Pakistan Orientale — Dominion del Pakistan, 1947)', step33: 'Dacca (Capoluogo Pakistan Orientale — Repubblica Islamica del Pakistan)', step48: 'ঢাকা - Dacca / Dhaka (Capitale della Repubblica Popolare del Bangladesh — Resa Pakistana del 16 Dic 1971 · Pres. f.f. Syed Nazrul Islam · PM Tajuddin Ahmad · Mujibur Rahman detenuto fino all’8 Gen 1972)', step49: 'ঢাকা - Dacca / Dhaka (Capitale Bangladesh — PM Sheikh Mujibur Rahman · Bandiera BGD_1972 · Ritiro Indiano Mar & Costituzione 16 Dic 1972)', step52: 'ঢাকা - Dacca / Dhaka (Capitale Bangladesh — Assassinio Mujibur Rahman 15 Ago · Gen. Ziaur Rahman Nov 1975)' } },
  { id: 'manama', name: 'المنامة - Manama', coords: [50.58, 26.22], isCapital: (s: number) => s >= 48, ownerKey: 'UK', owners: { default: 'UK', step48: 'BHR' }, historicalNames: { default: 'المنامة - Manama (Protettorato Britannico del Bahrein)', step48: 'المنامة - Manama (Capitale dello Stato del Bahrein — Indipendenza 15 Ago 1971 · Emiro Isa bin Salman Al Khalifa · Bandiera BHR_1971)', step49: 'المنامة - Manama (Capitale Stato del Bahrein — Bandiera Standardizzata BHR_1972 a 8 Punte · Emiro Isa bin Salman Al Khalifa)' } },
  { id: 'doha', name: 'الدوحة - Doha', coords: [51.53, 25.29], isCapital: (s: number) => s >= 48, ownerKey: 'UK', owners: { default: 'UK', step48: 'QAT' }, historicalNames: { default: 'الدوحة - Doha (Protettorato Britannico del Qatar)', step48: 'الدوحة - Doha (Capitale dello Stato del Qatar — Indipendenza 3 Set 1971 · Emiro Ahmad bin Ali Al Thani · Bandiera QAT_1971)', step49: 'الدوحة - Doha (Capitale Stato del Qatar — Emiro Khalifa bin Hamad Al Thani dal 22 Feb 1972)' } },
  { id: 'abu_dhabi', name: 'أبو ظبي - Abu Dhabi', coords: [54.37, 24.45], isCapital: (s: number) => s >= 48, ownerKey: 'UK', owners: { default: 'UK', step48: 'ARE' }, historicalNames: { default: 'أبو ظبي - Abu Dhabi (Stati della Tregua — Protettorato Britannico)', step48: 'أبو ظبي - Abu Dhabi (Capitale Federale degli Emirati Arabi Uniti — 2 Dic 1971 · 6 Emirati senza Ras al-Khaimah · Pres. Zayed bin Sultan Al Nahyan · Bandiera ARE_1971)', step49: 'أبو ظبي - Abu Dhabi (Capitale EAU — Federazione Completa a 7 Emirati con Ras al-Khaimah dal 10 Feb 1972)' } },
  { id: 'ras_al_khaimah', name: 'رأس الخيمة - Ras al-Khaimah', coords: [55.94, 25.79], isCapital: (s: number) => s === 48, ownerKey: 'UK', owners: { default: 'UK', step48: 'RAK', step49: 'ARE' }, historicalNames: { default: 'رأس الخيمة - Ras al-Khaimah (Emirato degli Stati della Tregua — Protettorato Britannico)', step48: 'رأس الخيمة - Ras al-Khaimah (Emirato Indipendente Separato al 31 Dic 1971 · Emiro Saqr bin Mohammad al-Qasimi · Aderirà agli EAU solo il 10 Feb 1972)', step49: 'رأس الخيمة - Ras al-Khaimah (7° Membro degli Emirati Arabi Uniti dal 10 Febbraio 1972 · ARE_1971)' } },
  // Nuovi Centri & Teatri 1972 (Step 49: DIC 1972)
  { id: 'juba', name: 'Juba', coords: [31.58, 4.85], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step33: 'SUD' }, historicalNames: { default: 'Juba (Capoluogo Equatoria — Sudan Anglo-Egiziano)', step33: 'Juba (Sud Sudan — Prima Guerra Civile Sudanese Anyanya)', step49: 'Juba (Capoluogo Regione Autonoma del Sudan Meridionale — Accordo di Addis Abeba 27 Feb / 3 Mar 1972 · Abel Alier)', step60: 'Juba (Sudan Meridionale — Abolizione Autonomia Giu & Scoppio II Guerra Civile Sudanese SPLA John Garang 1983)' } },
  { id: 'belfast', name: 'Belfast', coords: [-5.93, 54.60], isCapital: false, ownerKey: 'UK', owners: { default: 'UK' }, historicalNames: { default: 'Belfast (Irlanda del Nord — Parlamento di Stormont, Regno Unito)', step46: 'Belfast (Troubles & Peace Lines — Operazione Banner 1969)', step49: 'Belfast (Governo Diretto UK / Direct Rule dal 30 Mar 1972 · Sospeso Stormont · Bloody Friday & Operazione Motorman)', step51: 'Belfast (Ritorno al Governo Diretto UK / Direct Rule dal 28 Mag 1974 dopo Sciopero UWC & Crollo di Sunningdale)' } },
  { id: 'quito', name: 'Quito', coords: [-78.47, -0.18], isCapital: true, ownerKey: 'ECU', owners: { default: 'ECU' }, historicalNames: { default: 'Quito (Capitale della Repubblica dell’Ecuador)', step49: 'Quito (República del Ecuador — Golpe Militare Gen. Guillermo Rodríguez Lara 15 Feb 1972)' } },
  { id: 'managua', name: 'Managua', coords: [-86.25, 12.13], isCapital: true, ownerKey: 'NIC', owners: { default: 'NIC' }, historicalNames: { default: 'Managua (Capitale della Repubblica del Nicaragua — Somoza)', step49: 'Managua (Nicaragua — Devastante Terremoto del 23 Dicembre 1972 · Controllo Gen. Anastasio Somoza Debayle)', step55: 'Managua (Guerra Civile Sandinista — Presa Palazzo Nazionale FSLN 22 Ago 1978 · Regime Somoza Pre-Lug 1979)', step56: 'Managua (Capitale del Nicaragua — Trionfo Rivoluzione Sandinista FSLN 19 Lug 1979 · Daniel Ortega & Giunta Ricostruzione)', step65: 'Managua (Nicaragua — Pres. Daniel Ortega · Accordo di Tregua di Sapoá con i Contras 23 Mar 1988)', step67: 'Managua (Nicaragua — Pres. Violeta Chamorro 25 Apr 1990 · Contras Smobilitati)' } },
  // Nuove Capitali & Teatri 1973 (Step 50: DIC 1973)
  { id: 'nassau', name: 'Nassau', coords: [-77.35, 25.04], isCapital: (s: number) => s >= 50, ownerKey: 'UK', owners: { default: 'UK', step50: 'BHS' }, historicalNames: { default: 'Nassau (Colonia delle Bahamas — Impero Britannico)', step41: 'Nassau (Colonia Autogovernata delle Bahamas — Costituzione 1964 · BHS_1964)', step50: 'Nassau (Capitale del Commonwealth delle Bahamas Indipendente — 10 Luglio 1973 · PM Lynden Pindling · BHS_1973)' } },
  { id: 'madina_do_boe', name: 'Madina do Boé', coords: [-14.21, 11.75], isCapital: (s: number) => s === 50, ownerKey: 'POR', owners: { default: 'POR', step50: 'GNB' }, historicalNames: { default: 'Boé (Guinea Portoghese — Regione Sud-Orientale)', step40: 'Boé (Zone Liberate PAIGC — Guerra d’Indipendenza 1963+)', step50: 'Madina do Boé (Sede UDI Repubblica di Guinea-Bissau — 24 Settembre 1973 · Pres. Luís Cabral · GNB_1973)', step51: 'Madina do Boé (Repubblica di Guinea-Bissau Unificata · Sede Storica UDI del 1973 · Capitale a Bissau)' } },
  { id: 'athens', name: 'Αθήνα - Atene', coords: [23.73, 37.98], isCapital: true, ownerKey: 'GRE', owners: { default: 'GRE', step8: 'GER', step16: 'GRE' }, historicalNames: { default: 'Αθήνα - Atene (Regno di Grecia)', step47: 'Αθήνα - Atene (Regno di Grecia — Giunta dei Colonnelli · Bandiera GRE_1970 Decreto 48/1970)', step50: 'Αθήνα - Atene (Capitale Repubblica Ellenica 1° Giu 1973 · Rivolta Politecnico 17 Nov & Contro-Golpe Ioannidis 25 Nov · GRE_1970)', step51: 'Αθήνα - Atene (Capitale Terza Repubblica Ellenica — Fine Giunta 24 Lug · Referendum 8 Dic 1974 · Karamanlis)' } },
  { id: 'kabul', name: 'کابل - Kabul', coords: [69.21, 34.55], isCapital: true, ownerKey: 'AFG', owners: { default: 'AFG' }, historicalNames: { default: 'کابل - Kabul (Capitale del Regno dell’Afghanistan — Re Zahir Shah)', step50: 'کابل - Kabul (Capitale Repubblica dell’Afghanistan — Golpe Mohammed Daoud Khan 17 Lug 1973 · Bandiera AFG_1973)', step51: 'کابل - Kabul (Capitale Repubblica dell’Afghanistan — Nuova Bandiera con Aquila AFG_1974 dal 9 Mag 1974 · Daoud Khan)', step55: 'کابل - Kabul (Capitale Repubblica Democratica dell’Afghanistan — Rivoluzione di Saur 27–28 Apr 1978 · Regime PDPA/Khalq · AFG_1978)', step56: 'کابل - Kabul (R.D. Afghanistan — Invasione Sovietica & Op. Storm-333 27 Dic 1979 · Babrak Karmal · AFG_1978 + SOV)', step57: 'کابل - Kabul (R.D. Afghanistan — Nuova Bandiera AFG_1980 21 Apr · Presidio Armata Rossa vs Mujaheddin 70–80% Campagne)', step61: 'کابل - Kabul (R.D. Afghanistan — 7ª Offensiva Panjshir Apr–Mag 1984 · Pres. Babrak Karmal & URSS · AFG_1980)', step64: 'کابل - Kabul (Capitale Repubblica dell\'Afghanistan — Nuova Costituzione 30 Nov · Pres. Najibullah · AFG_1987 · Op. Magistral Khost Dic 1987)', step65: 'کابل - Kabul (Repubblica dell\'Afghanistan — Accordi Ginevra 14 Apr · Ritiro 50% URSS Fase 1 Ago · Presidio SOV Residuo Dic 1988)', step66: 'کابل - Kabul (Repubblica dell Afghanistan — Ritiro Totale URSS 15 Feb · Difesa di Jalalabad · AFG_1987)' } },
  { id: 'santiago_chile', name: 'Santiago de Chile', coords: [-70.67, -33.45], isCapital: true, ownerKey: 'CHL', owners: { default: 'CHL' }, historicalNames: { default: 'Santiago de Chile (Capitale della Repubblica del Cile)', step47: 'Santiago de Chile (Presidenza Salvador Allende · Unidad Popular dal 3 Nov 1970)', step50: 'Santiago de Chile (Giunta Militare Gen. Augusto Pinochet — Assalto alla Moneda 11 Set 1973)', step65: 'Santiago de Chile (Plebiscito "No" 5 Ott 1988 — Gen. Augusto Pinochet Ancora in Carica al 31 Dic)', step66: 'Santiago de Chile (Patricio Aylwin Eletto 14 Dic · Gen. Pinochet ancora Presidente fino Mar 1990)', step67: 'Santiago de Chile (Democrazia Restaurata · Pres. Patricio Aylwin 11 Mar 1990)' } },
  { id: 'montevideo', name: 'Montevideo', coords: [-56.16, -34.90], isCapital: true, ownerKey: 'URU', owners: { default: 'URU' }, historicalNames: { default: 'Montevideo (Capitale della Repubblica Orientale dell’Uruguay)', step50: 'Montevideo (Dittatura Civico-Militare — Auto-Golpe Bordaberry & Scioglimento Parlamento 27 Giu 1973)', step62: 'Montevideo (Repubblica Orientale dell’Uruguay — Ritorno Democrazia Pres. Julio María Sanguinetti 1° Mar 1985)' } },
  // Nuove Capitali & Teatri 1974 (Step 51: DIC 1974)
  { id: 'st_georges', name: "Saint George's", coords: [-61.75, 12.05], isCapital: (s: number) => s >= 51, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step51: 'GRD' }, historicalNames: { default: "Saint George's (Grenada — Impero Britannico)", step35: "Saint George's (Grenada — Federazione Indie Occidentali · WIF)", step44: "Saint George's (Stato Associato di Grenada · UK dal 3 Mar 1967)", step51: "Saint George's (Capitale di Grenada Indipendente — 7 Feb 1974 · Reame Commonwealth · PM Eric Gairy · GRD_1974)", step56: "Saint George's (Grenada — Rivoluzione Socialista & Golpe NJM di Maurice Bishop 13 Mar 1979 · Governo Rivoluzionario del Popolo)", step60: "Saint George's (Grenada — Esecuzione Bishop 19 Ott · Operation Urgent Fury USA/OECS 25 Ott 1983 · Sir Paul Scoon)" } },
  { id: 'niamey', name: 'Niamey', coords: [2.12, 13.51], isCapital: (s: number) => s >= 37, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'FRA', step37: 'NER' }, historicalNames: { default: 'Niamey (Colonie du Niger — AOF)', step37: 'Niamey (Capitale della Repubblica del Niger — Indipendenza 3 Ago 1960 · Hamani Diori)', step51: 'Niamey (Repubblica del Niger — Golpe Militare Ten. Col. Seyni Kountché 15 Apr 1974)' } },
  // Nuove Capitali & Teatri 1976 (Step 53: DIC 1976)
  { id: 'victoria_syc', name: 'Victoria', coords: [55.45, -4.62], isCapital: (s: number) => s >= 53, ownerKey: 'UK', owners: { default: 'UK', step53: 'SYC' }, historicalNames: { default: 'Victoria (Mahé · Colonia Britannica delle Seychelles — Regno Unito)', step53: 'Victoria (Capitale della Repubblica delle Seychelles — Indipendenza 29 Giu 1976 · +Aldabra/Farquhar/Desroches · SYC_1976)' } },
  { id: 'bir_lehlou', name: 'Bir Lehlou', coords: [-9.65, 26.10], isCapital: (s: number) => s >= 53, ownerKey: 'SPA', owners: { default: 'SPA', step52: 'MAR', step53: 'RASD' }, historicalNames: { default: 'Bir Lehlou (Sahara Spagnolo / Saguia el-Hamra — Spagna)', step52: 'Bir Lehlou (Ritiro Spagnolo in Corso · Accordi di Madrid Nov 1975)', step53: 'Bir Lehlou (Capitale Provvisoria della RASD — Proclamata 27 Feb 1976 dal Fronte Polisario · RASD_1976)' } },
  // Nuove Capitali & Teatri 1977 (Step 54: DIC 1977)
  { id: 'djibouti', name: 'Gibuti', coords: [43.15, 11.59], isCapital: (s: number) => s >= 54, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'FRA', step54: 'DJI' }, historicalNames: { default: 'Djibouti (Côte Française des Somalis — Francia)', step6: 'Djibouti (Côte Française des Somalis — Vichy fino al Dic 1942)', step11: 'Djibouti (Côte Française des Somalis — Ralliement Francia Libera Dic 1942)', step44: 'Djibouti (Territoire Français des Afars et des Issas — Referendum 1967)', step54: 'جيبوتي - Djibouti (Capitale Repubblica di Gibuti Indipendente — 27 Giu 1977 · Pres. Hassan Gouled Aptidon · DJI_1977)' } },
  { id: 'jijiga', name: 'Jijiga', coords: [42.80, 9.35], isCapital: false, ownerKey: 'ETH', owners: { default: 'ETH', step1: 'ITA', step8: 'ETH', step54: 'SOM', step55: 'ETH' }, historicalNames: { default: 'Jijiga (Ogaden — Impero d\'Etiopia)', step1: 'Giggiga (Governatorato dello Harar — AOI)', step8: 'Jijiga (Occupazione Militare Britannica OETA/BMA fino al 1948)', step22: 'Jijiga (Ogaden Restituito all\'Impero d\'Etiopia — Set 1948)', step54: 'Jijiga (Occupata dall\'Esercito Nazionale Somalo nella Guerra dell\'Ogaden · Set 1977 · Pre-Controffensiva 1978)', step55: 'Jijiga (Riconquistata dall\'Esercito Etiopico & Forze Cubane il 5 Mar 1978 · Fine Guerra dell\'Ogaden)' } },
  // Nuove Capitali & Teatri 1978 (Step 55: DIC 1978)
  { id: 'honiara', name: 'Honiara', coords: [159.95, -9.43], isCapital: (s: number) => s >= 55, ownerKey: 'UK', owners: { default: 'UK', step10: 'JAP', step11: 'USA', step18: 'UK', step55: 'SLB' }, historicalNames: { default: 'Tulagi / Guadalcanal (Isole Salomone Britanniche)', step10: 'Guadalcanal (Campagna del Pacifico — Impero Giapponese Ago 1942)', step55: 'Honiara (Capitale delle Isole Salomone Indipendenti — 7 Luglio 1978 · PM Peter Kenilorea · SLB_1978)' } },
  { id: 'funafuti', name: 'Funafuti', coords: [179.20, -8.52], isCapital: (s: number) => s >= 55, ownerKey: 'UK', owners: { default: 'UK', step55: 'TVL' }, historicalNames: { default: 'Funafuti (Isole Ellice — Colonia Gilbert & Ellice · UK)', step55: 'Funafuti (Capitale di Tuvalu Indipendente — 1° Ottobre 1978 · PM Toaripi Lauti · TVL_1978)' } },
  { id: 'roseau', name: 'Roseau', coords: [-61.39, 15.30], isCapital: (s: number) => s >= 55, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step55: 'DMA' }, historicalNames: { default: 'Roseau (Dominica — Impero Britannico)', step35: 'Roseau (Dominica — Federazione delle Indie Occidentali)', step44: 'Roseau (Stato Associato di Dominica · UK dal 1° Mar 1967)', step55: 'Roseau (Capitale del Commonwealth di Dominica Indipendente — 3 Novembre 1978 · PM Patrick John · DMA_1978)' } },
  { id: 'nakfa', name: 'Nakfa', coords: [38.48, 16.66], isCapital: false, ownerKey: 'ITA', owners: { default: 'ITA', step8: 'UK', step29: 'ETH', step54: 'ERI_EPLF' }, historicalNames: { default: 'Nacfa (Eritrea Settentrionale — Colonia Eritrea / AOI)', step29: 'Nakfa (Sahel Eritreo — Federazione Etiopia-Eritrea · ETH)', step39: 'Nacfa (14ª Provincia dell\'Impero d\'Etiopia · Basi Guerriglia Sahel)', step51: 'Nacfa (Sahel Eritreo — Etiopia del Derg 1974–1976 · Assedio EPLF Pre-Mar 1977)', step54: 'Nakfa (Sede Operativa Liberata dell\'EPLF — Offensiva Eritrea 1977 · EPLF_1977)', step55: 'Nakfa (Roccaforte Fortificata EPLF nel Sahel Settentrionale · Post-Controffensiva Etiope 1978 · EPLF_1977)', step56: 'Nakfa (Roccaforte Inespugnata EPLF nel Sahel — Respinta 5ª Offensiva Lug & Controffensiva Dic 1979 verso Afabet · EPLF_1977)', step61: 'Nakfa / Mersa Teklai (Sfondamento EPLF a Nord di Nakfa & Conquista Porto di Mersa Teklai sul Mar Rosso · Mar 1984 · EPLF_1977)', step65: 'Nakfa / Afabet (Vittoria Strategica EPLF ad Afabet 17–20 Mar 1988 · Distruzione Comando Nadew · EPLF_1977)' } },
  // Nuove Capitali & Teatri 1979 (Step 56: DIC 1979)
  { id: 'castries', name: 'Castries', coords: [-60.98, 14.01], isCapital: (s: number) => s >= 56, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step56: 'LCA' }, historicalNames: { default: 'Castries (Saint Lucia — Impero Britannico)', step35: 'Castries (Saint Lucia — Federazione delle Indie Occidentali)', step44: 'Castries (Stato Associato di Saint Lucia · UK dal 1° Mar 1967)', step56: 'Castries (Capitale di Saint Lucia Indipendente — 22 Febbraio 1979 · PM John Compton · ONU 18 Set · LCA_1979)' } },
  { id: 'tarawa', name: 'Tarawa Sud', coords: [172.98, 1.33], isCapital: (s: number) => s >= 56, ownerKey: 'UK', owners: { default: 'UK', step10: 'JAP', step13: 'USA', step18: 'UK', step56: 'KIR' }, historicalNames: { default: 'Tarawa (Isole Gilbert & Ellice — Impero Britannico)', step10: 'Tarawa (Guarnigione Giapponese — Occupazione Isole Gilbert)', step13: 'Tarawa (Operazione Galvanic — Marines USA, Nov 1943)', step18: 'Tarawa (Gilbert & Ellice Islands Colony — Amministrazione Britannica)', step56: 'Tarawa Sud (Capitale Repubblica di Kiribati Indipendente — 12 Luglio 1979 · Pres. Ieremia Tabai · KIR_1979)' } },
  { id: 'kingstown', name: 'Kingstown', coords: [-61.22, 13.16], isCapital: (s: number) => s >= 56, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step56: 'VCT' }, historicalNames: { default: 'Kingstown (Saint Vincent — Impero Britannico)', step35: 'Kingstown (Saint Vincent — Federazione delle Indie Occidentali)', step46: 'Kingstown (Stato Associato di Saint Vincent · UK dal 27 Ott 1969)', step56: 'Kingstown (Capitale di Saint Vincent e Grenadine Indipendente — 27 Ottobre 1979 · PM Milton Cato · VCT_1979)' } },
  // Nuove Capitali & Teatri 1980 (Step 57: DIC 1980)
  { id: 'port_vila', name: 'Port Vila', coords: [168.32, -17.73], isCapital: (s: number) => s >= 57, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step7: 'FFL_AEF', step14: 'FRA', step57: 'VUT' }, historicalNames: { default: 'Port-Vila (Condominio Franco-Britannico delle Nuove Ebridi)', step7: 'Port-Vila (Nuove Ebridi — Primo Ralliement alla France Libre 20 Lug 1940)', step14: 'Port-Vila (Condominio Nuove Ebridi — Base Avanzata Alleata)', step57: 'Port Vila (Capitale Repubblica di Vanuatu Indipendente — 30 Lug 1980 · PM Walter Lini · Crisi Espiritu Santo Sventata · VUT_1980)' } },
  // Centri Storici & Teatri del Ciad (1936–1980)
  { id: 'windhoek', name: 'Windhoek', coords: [17.08, -22.56], isCapital: (s: number) => s >= 67, ownerKey: 'SAF', owners: { default: 'SAF', step67: 'NAM' }, historicalNames: { default: 'Windhoek (South West Africa — Mandato Sudafricano)', step66: 'Windhoek (Namibia — Transizione UNTAG 1° Apr 1989 · Ancora SAF)', step67: 'Windhoek (Capitale della Repubblica di Namibia · Indipendenza 21 Mar 1990 · NAM_1990)' } },
  { id: 'ndjamena', name: 'Fort-Lamy / N’Djamena', coords: [15.05, 12.11], isCapital: (s: number) => s >= 37, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD' }, historicalNames: { default: 'Fort-Lamy (Capoluogo Territoire du Tchad — AEF)', step2: 'Fort-Lamy (Gov. Félix Éboué — Mobilitazione RTST / Difesa Aouzou)', step6: 'Fort-Lamy (Ralliement Francia Libera 26 Ago 1940 · Colonna Leclerc & Rotta Takoradi)', step36: 'Fort-Lamy (Repubblica Autonoma del Ciad — Comunità Francese · TCD_1959)', step37: 'Fort-Lamy (Capitale Repubblica del Ciad — Indipendenza 11 Ago 1960 · Tombalbaye)', step50: 'N’Djamena (ex Fort-Lamy — Campagna Authenticité Apr 1973 · Pres. Tombalbaye)', step52: 'N’Djamena (Capitale Ciad — Golpe CSM Gen. Félix Malloum 13 Apr 1975)', step55: 'N’Djamena (Difesa Franco-Ciadiana Opération Tacaud · PM Hissène Habré Ago 1978)', step56: 'N’Djamena (Prima Battaglia Feb–Mar · Sede GUNT Goukouni Oueddei Nov 1979 · Op. Tacaud)', step57: 'N’Djamena (Seconda Battaglia Mar–Dic · Occupazione Militare Libica LBY 15 Dic 1980)', step58: 'N’Djamena (Ritiro Militare Libico LBY Nov 1981 · GUNT Goukouni Oueddei & Forza Interafricana OUA)', step59: 'N’Djamena (Conquista FAN di Hissène Habré · 7 Giugno 1982 · Repubblica del Ciad)', step60: 'N’Djamena (Repubblica del Ciad — Pres. Hissène Habré · Protetta dall’Operazione Manta al 15° Parallelo Ago 1983)', step61: 'N’Djamena (Repubblica del Ciad — Pres. Hissène Habré · Post-Evacuazione Manta 10 Nov & Partizione al 16° Parallelo 1984)', step63: 'N’Djamena (Repubblica del Ciad — Pres. Hissène Habré · Opération Épervier FRA 14 Feb 1986 & Alleanza Tibesti)', step67: 'N’Djamena (Ciad — MPS Idriss Déby 1–2 Dic 1990 · Aouzou ancora LBY)' } },
  { id: 'aouzou', name: 'Aozou (Aouzou Strip)', coords: [17.42, 21.82], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD', step50: 'LBY' }, historicalNames: { default: 'Aozou (Oasi del Tibesti — Territoire du Tchad AEF · Contesa Mussolini–Laval 1935)', step45: 'Aozou (Ammutinamento della Guarnigione del Mar 1968 · Inizio Rivolta Toubou)', step50: 'أوزو - Aozou (Occupazione & Annessione de facto Libica · Striscia di Aouzou dal 1973)', step54: 'أوزو - Aozou (Base Avanzata Libica LBY_1977 a Sostegno del FROLINAT)', step57: 'أوزو - Aozou (Base Logistica Libica per l’Invasione del Ciad · Dic 1980)' } },
  { id: 'bardai', name: 'Bardaï', coords: [17.00, 21.35], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD', step45: 'TCD_FROLINAT', step56: 'TCD', step59: 'TCD_FROLINAT', step63: 'TCD' }, historicalNames: { default: 'Bardaï (Capoluogo Settore Tibesti — Territoire Militaire du BET)', step37: 'Bardaï (Amministrazione Militare Francese nel Tibesti fino al Gen 1965)', step45: 'Bardaï (Bastione Montuoso FROLINAT / Seconda Armata · Goukouni Oueddei)', step51: 'Bardaï (Sede CCFAN Habré–Goukouni & Affare Claustre 1974–76)', step54: 'Bardaï (Espugnata dalle FAP / FROLINAT di Goukouni Oueddei · Giu–Lug 1977)', step56: 'Bardaï (Tibesti GUNT · Goukouni Oueddei 1979–80)', step59: 'Bardaï (Sede Contro-Governo GUNT di Goukouni Oueddei con Sostegno Militare Libico LBY · 1982)', step63: 'Bardaï (Tibesti — Rivolta Anti-Libica ex-GUNT & Rifornimenti Épervier / FANT Dic 1986)', step64: 'Bardaï (Tibesti — Cacciata Libica & Consolidamento FANT Ciadiano · Cessate il Fuoco OUA 11 Set 1987 · TCD)' } },
  { id: 'faya_largeau', name: 'Faya-Largeau', coords: [19.11, 17.92], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD', step55: 'TCD_FROLINAT', step56: 'TCD', step60: 'TCD_FROLINAT', step64: 'TCD' }, historicalNames: { default: 'Largeau / Faya (Capoluogo Militare del BET — AEF)', step8: 'Largeau (Base di Partenza della Colonna Leclerc verso Kufra · Gen–Mar 1941)', step37: 'Faya-Largeau (Snodo Principale del Nord Ciad · Evacuazione Francese Gen 1965)', step54: 'Faya-Largeau (Ultima Grande Piazzaforte Governativa nel BET · Gen. Félix Malloum 1977)', step55: 'Faya-Largeau (Conquistata dal FROLINAT / FAP il 18 Febbraio 1978)', step57: 'Faya-Largeau (Riconquistata dalle Colonne Corazzate Libiche a Sostegno GUNT · Nov 1980)', step60: 'Faya-Largeau (Espugnata da GUNT & Libia Giu–Ago 1983 · Oltre la Linea Rossa del 15° Parallelo Op. Manta)', step63: 'Faya-Largeau (Presidio Militare Libico LBY nel Borkou · Dic 1986 Pre-Guerra delle Toyota 1987)', step64: 'Faya-Largeau (Liberata dalle Colonne FANT il 27 Marzo 1987 nella Guerra delle Toyota · 100% Ciad · TCD)' } },
  { id: 'ati', name: 'Ati', coords: [18.34, 13.21], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD' }, historicalNames: { default: 'Ati (Capoluogo del Batha — AEF)', step46: 'Ati (Settore Operativo Opération Limousin · 1969–71)', step55: 'Ati (Battaglia di Ati 19–21 Mag 1978 · Opération Tacaud & FAT Bloccano il FROLINAT sulla Linea Rossa)' } },
  { id: 'abeche', name: 'Abéché', coords: [20.83, 13.83], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD', step56: 'TCD_FAN', step59: 'TCD' }, historicalNames: { default: 'Abéché (Storica Capitale del Sultanato del Ouaddaï — AEF)', step43: 'Abéché (Guarnigione Centrale contro la Guerriglia FROLINAT nell’Est · 1966+)', step56: 'Abéché (Piazzaforte Orientale delle FAN di Hissène Habré Post-Lagos · 1979)', step57: 'Abéché (Ripiegamento Orientale FAN di Hissène Habré verso il Darfur · Dic 1980)', step58: 'Abéché (Riconquistata dalle FAN di Hissène Habré nell’Est dopo il Ritiro Libico · Nov–Dic 1981)', step59: 'Abéché (Base Orientale FAN -> Governo Hissène Habré a N’Djamena · 1982)' } },
  { id: 'moundou', name: 'Moundou', coords: [16.08, 8.56], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD', step56: 'TCD_FAT', step59: 'TCD' }, historicalNames: { default: 'Moundou (Logone Occidentale — Polo Cotoniero Cotonfran AEF)', step37: 'Moundou (Polo Industriale del Sud — Repubblica del Ciad)', step56: 'Moundou (Sede del Comitato Permanente del Sud / FAT · Col. Kamougué 1979–80)', step59: 'Moundou (Sottomessa dalle FAN di Hissène Habré dopo la Caduta di Kamougué · Set 1982)' } },
  { id: 'sarh', name: 'Fort-Archambault / Sarh', coords: [18.39, 9.14], isCapital: false, ownerKey: 'F_AEF', owners: { default: 'F_AEF', step6: 'FFL_AEF', step19: 'FRA', step37: 'TCD', step56: 'TCD_FAT', step59: 'TCD' }, historicalNames: { default: 'Fort-Archambault (Moyen-Chari — Monopolio Cotonfran AEF)', step49: 'Sarh (ex Fort-Archambault — 1972)', step56: 'Sarh (Bastione Meridionale FAT / Comitato Permanente · Col. Kamougué 1979–80)', step59: 'Sarh (Riunificata sotto il Governo Hissène Habré · Set 1982)' } },
  // Nuove Capitali 1981 (Step 58: DIC 1981)
  { id: 'belmopan', name: 'Belmopan', coords: [-88.77, 17.25], isCapital: (s: number) => s >= 58, ownerKey: 'UK', owners: { default: 'UK', step58: 'BLZ' }, historicalNames: { default: 'Belize City / Belmopan (British Honduras — Colonia della Corona Britannica)', step58: 'Belmopan (Capitale dello Stato Sovrano del Belize Indipendente — 21 Set 1981 · Reame Commonwealth · PM George Cadle Price · BLZ_1981)' } },
  { id: 'saint_johns', name: 'Saint John’s', coords: [-61.85, 17.12], isCapital: (s: number) => s >= 58, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step58: 'ATG' }, historicalNames: { default: 'Saint John’s (Antigua — Isole Sottovento Britanniche)', step35: 'Saint John’s (Antigua — Federazione delle Indie Occidentali 1958–1962)', step39: 'Saint John’s (Antigua — Stato Associato Britannico ATG_1967 dal 1967)', step58: 'Saint John’s (Capitale di Antigua e Barbuda Indipendente — 1° Nov 1981 · Reame Commonwealth · PM Vere Bird · ATG_1981)' } },
  // Teatri & Centri 1982 (Step 59: DIC 1982)
  { id: 'port_stanley', name: 'Port Stanley (Stanley)', coords: [-57.85, -51.69], isCapital: false, ownerKey: 'UK', owners: { default: 'UK' }, historicalNames: { default: 'Port Stanley (Falkland Islands — Colonia della Corona Britannica)', step58: 'Port Stanley (Falkland Islands — In Pace sotto Governo Britannico Pre-Apr 1982)', step59: 'Port Stanley (Isole Falkland — Resa Argentina 14 Giu 1982 · Sovranità Britannica Restaurata · UK_FK_1948)' } },
  // Nuove Capitali 1983 (Step 60: DIC 1983)
  { id: 'basseterre', name: 'Basseterre', coords: [-62.72, 17.30], isCapital: (s: number) => s >= 60, ownerKey: 'UK', owners: { default: 'UK', step35: 'WIF', step39: 'UK', step60: 'KNA' }, historicalNames: { default: 'Basseterre (Saint Christopher and Nevis — Impero Britannico)', step35: 'Basseterre (Saint Kitts-Nevis-Anguilla — Federazione delle Indie Occidentali · WIF)', step44: 'Basseterre (Stato Associato di Saint Kitts-Nevis-Anguilla · UK dal 1967)', step60: 'Basseterre (Capitale Federazione di Saint Kitts e Nevis Indipendente — 19 Set 1983 · PM Kennedy Simmonds · KNA_1983 · Anguilla Resta UK)' } },
  // Nuove Capitali & Svolte 1984 (Step 61: DIC 1984)
  { id: 'bandar_seri_begawan', name: 'Bandar Seri Begawan', coords: [114.94, 4.90], isCapital: (s: number) => s >= 61, ownerKey: 'UK', owners: { default: 'UK', step9: 'JAP', step18: 'UK', step61: 'BRN' }, historicalNames: { default: 'Brunei Town (Protettorato Britannico del Brunei)', step9: 'Brunei Town (Occupazione Militare Giapponese · Dic 1941)', step18: 'Brunei Town (Protettorato Britannico Restaurato · BMA)', step36: 'Brunei Town (Costituzione del 29 Set 1959 · Protettorato UK · BRU_1959)', step47: 'Bandar Seri Begawan (Ridenominata il 4 Ott 1970 · Protettorato UK fino al 31 Dic 1983)', step61: 'Bandar Seri Begawan (Capitale del Negara Brunei Darussalam Indipendente — 1° Gen 1984 · Sultano Hassanal Bolkiah · BRN_1984 · 6° ASEAN · 159° ONU)' } },
  { id: 'ouagadougou', name: 'Ouagadougou', coords: [-1.52, 12.37], isCapital: (s: number) => s >= 37, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'FRA', step37: 'HVO' }, historicalNames: { default: 'Ouagadougou (Haute-Volta — AOF)', step37: 'Ouagadougou (Capitale della Repubblica dell’Alto Volta — Indipendenza 5 Ago 1960)', step60: 'Ouagadougou (Alto Volta — Golpe Rivoluzionario Cap. Thomas Sankara 4 Ago 1983)', step61: 'Ouagadougou (Capitale del Burkina Faso — Ridenominazione 4 Ago 1984 · Bandiera BFA_1984 · Thomas Sankara)', step62: 'Ouagadougou (Capitale Burkina Faso — Guerra di Natale Striscia di Agacher vs Mali 25–30 Dic 1985 · BFA_1984)', step63: 'Ouagadougou (Capitale Burkina Faso — Sentenza CIG Striscia di Agacher 22 Dic 1986 · Thomas Sankara · BFA_1984)', step64: 'Ouagadougou (Capitale Burkina Faso — Golpe 15 Ott 1987 · Assassinio Thomas Sankara & Ascesa Blaise Compaoré · BFA_1984)' } },
  { id: 'conakry', name: 'Conakry', coords: [-13.71, 9.51], isCapital: (s: number) => s >= 35, ownerKey: 'FRA', owners: { default: 'FRA', step6: 'VIC', step11: 'FRA', step35: 'GUI' }, historicalNames: { default: 'Conakry (Guinée Française — AOF)', step35: 'Conakry (Capitale Repubblica di Guinea Sovrana — 2 Ott 1958 · Ahmed Sékou Touré)', step61: 'Conakry (Repubblica di Guinea — Morte Sékou Touré 26 Mar & Golpe Militare Col. Lansana Conté 3 Apr 1984 · CMRN)' } },
  // Nuove Capitali & Teatri 1986 (Step 63: DIC 1986)
  { id: 'majuro', name: 'Majuro', coords: [171.38, 7.09], isCapital: (s: number) => s >= 63, ownerKey: 'JAP', owners: { default: 'JAP', step14: 'USA', step63: 'MHL' }, historicalNames: { default: 'Majuro (Mandato Giapponese del Pacifico — Nan’yō)', step14: 'Majuro (Base Navale USA & Trust Territory of the Pacific Islands)', step63: 'Majuro (Capitale Repubblica delle Isole Marshall — COFA USA 21 Ott 1986 · Pres. Amata Kabua · MHL_1986)' } },
  { id: 'kolonia', name: 'Kolonia (Pohnpei)', coords: [158.21, 6.96], isCapital: (s: number) => s >= 63, ownerKey: 'JAP', owners: { default: 'JAP', step18: 'USA', step63: 'FSM' }, historicalNames: { default: 'Ponape / Kolonia (Mandato Giapponese del Pacifico — Nan’yō)', step18: 'Kolonia / Ponape (Trust Territory of the Pacific Islands — Amministrazione USA)', step63: 'Kolonia / Pohnpei (Capitale Provvisoria Stati Federati di Micronesia — COFA USA 3 Nov 1986 · FSM_1986)', step66: 'Palikir / Pohnpei (Nuova Capitale Stati Federati di Micronesia dal 3 Nov 1989 · FSM_1986)' } },
  { id: 'oranjestad', name: 'Oranjestad (Aruba)', coords: [-70.03, 12.52], isCapital: false, ownerKey: 'HOL', owners: { default: 'HOL' }, historicalNames: { default: 'Oranjestad (Aruba — Territorio di Curaçao / Paesi Bassi)', step31: 'Oranjestad (Aruba — Antille Olandesi, Regno dei Paesi Bassi)', step63: 'Oranjestad (Aruba — Status Aparte 1° Gen 1986 · Paese Autonomo nel Regno dei Paesi Bassi · ABW_1986)' } },
  // Teatri & Centri 1987 (Step 64: DIC 1987)
  { id: 'jaffna', name: 'Jaffna (யாழ்ப்பாணம்)', coords: [80.02, 9.66], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step21: 'CEY' }, historicalNames: { default: 'Jaffna (Northern Province — British Ceylon)', step21: 'Jaffna (Dominion di Ceylon — Northern Province)', step53: 'Jaffna (Vaddukoddai Resolution 14 Mag & Fondazione LTTE Mag 1976)', step58: 'Jaffna (Incendio della Biblioteca Pubblica 31 Mag – 1° Giu 1981)', step60: 'Jaffna (Imboscata Four Four Bravo 23 Lug · Scoppio Eelam War I 1983)', step63: 'Jaffna (Controllo Civile e Militare de facto LTTE vs Forti Colombo · 1986)', step64: 'Jaffna (Operazione Poomalai Giu & Operazione Pawan IPKF Ott–Dic 1987 · CEY + IND)', step65: 'Jaffna (North-Eastern Province 8 Set 1988 · Presidio IPKF India vs Guerriglia LTTE · CEY + IND)', step66: 'Jaffna (Accordo Ritiro IPKF 18 Set 1989 · Presidio Indiano in Smobilitazione · CEY + IND)' } },
  { id: 'kandy', name: 'Kandy (මහනුවර)', coords: [80.63, 7.29], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step21: 'CEY' }, historicalNames: { default: 'Kandy (Central Province — British Ceylon)', step14: 'Kandy / Peradeniya (Quartier Generale Alleato SEAC · Lord Mountbatten 1944–1945)', step21: 'Kandy (Dominion di Ceylon — Altipiani del Tè & Tamil delle Piantagioni)', step41: 'Kandy (Dominion di Ceylon — Patto Sirima–Shastri sui Tamil delle Piantagioni 30 Ott 1964)', step49: 'Kandy (Repubblica dello Sri Lanka — Central Province · LKA_1972)', step65: 'Kandy (Sri Lanka — Central Province · Tensioni JVP 1988 · Nessun Presidio IPKF)' } },
  { id: 'trincomalee', name: 'Trincomalee', coords: [81.23, 8.58], isCapital: false, ownerKey: 'UK', owners: { default: 'UK', step21: 'CEY' }, historicalNames: { default: 'Trincomalee (Base Navale Royal Navy — British Ceylon)', step10: 'Trincomalee (Raid Giapponese 9 Apr 1942 · Affondamento HMS Hermes al Largo)', step21: 'Trincomalee (Base Navale UK · Defence Agreement 1947 fino al 15 Ott 1957)', step33: 'Trincomalee (Gal Oya 1956 · Ultimo Anno Base Navale Britannica)', step34: 'Trincomalee (Restituita dalla Royal Navy al Dominion di Ceylon · 15 Ott 1957)', step60: 'Trincomalee (Eastern Province — Fronte Orientale Eelam War I 1983)', step64: 'Trincomalee (Eastern Province — Dispiegamento IPKF India 1987 · CEY + IND)', step65: 'Trincomalee (Capoluogo North-Eastern Province 8 Set 1988 · Presidio IPKF India · CEY + IND)' } },
  { id: 'cuito_cuanavale', name: 'Cuito Cuanavale', coords: [19.17, -15.16], isCapital: false, ownerKey: 'POR', owners: { default: 'POR', step52: 'AGO' }, historicalNames: { default: 'Cuito Cuanavale (Cuando Cubango — Angola Portoghese)', step52: 'Cuito Cuanavale (Cuando Cubango — Repubblica Popolare d’Angola)', step64: 'Cuito Cuanavale (Assedio Nov–Dic 1987 — Presidio FAPLA & Cuba vs UNITA & SADF)', step65: 'Cuito Cuanavale (Difesa FAPLA/Cuba Vittoriosa Gen–Mar · Ritiro Totale SADF Ago 1988)' } },
  // Teatri & Centri 1988 (Step 65: DIC 1988)
  { id: 'stepanakert', name: 'Stepanakert / NKAO', coords: [46.76, 39.82], isCapital: false, ownerKey: 'SOV', owners: { default: 'SOV' }, historicalNames: { default: 'Stepanakert (Oblast\' Autonomo del Nagorno-Karabakh — RSS Azera / URSS)', step65: 'Stepanakert (NKAO — Crisi Nagorno-Karabakh 20 Feb · Stato d\'Emergenza MVD URSS 1988)', step66: 'Stepanakert (NKAO — Scioglimento Comitato Speciale 28 Nov & Voto Armenia–Karabakh 1° Dic 1989)' } },
  { id: 'halabja', name: 'Halabja', coords: [45.98, 35.18], isCapital: false, ownerKey: 'IRQ', owners: { default: 'IRQ' }, historicalNames: { default: 'Halabja (Sulaymaniyah — Kurdistan Iracheno)', step65: 'Halabja (Campagna al-Anfal & Massacro Chimico del 16 Mar 1988 · Sulaymaniyah / IRQ)' } },
];


export const TacticalMap: React.FC<TacticalMapProps> = ({
  provFeatures,
  hbFeatures,
  cntrFeatures,
  hbMode,
  currentStep,
  selectedFeature,
  selectedFortification = null,
  layers = {
    fortifications: true,
    battles: true,
    navalBases: true,
    seaLanes: true,
    cityLabels: true,
    hatchPatterns: true,
    islandBeacons: false,
  },
  focusCoords,
  onSelectFeature,
  onClearSelection,
  onSelectBattle,
  onSelectFortification,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const pathGeneratorRef = useRef<d3.GeoPath<any, d3.GeoPermissibleObjects> | null>(null);
  const projectionRef = useRef<d3.GeoProjection | null>(null);
  const gRootRef = useRef<d3.Selection<SVGGElement, unknown, null, undefined> | null>(null);
  const gCopiesRef = useRef<d3.Selection<SVGGElement, unknown, null, undefined>[]>([]);
  const currentCyclesRef = useRef<number[]>([0, 1, -1]);
  const hoverOverlayRef = useRef<SVGPathElement | null>(null);
  const selectOverlayRef = useRef<SVGPathElement | null>(null);
  const isZoomingRef = useRef<boolean>(false);
  const zoomEndTimeoutRef = useRef<any>(null);
  const rafZoomIdRef = useRef<number | null>(null);
  const pendingTransformRef = useRef<d3.ZoomTransform | null>(null);
  const lastTooltipHtmlRef = useRef<string>('');
  const tooltipDimensionsRef = useRef<{ w: number; h: number }>({ w: 260, h: 180 });
  const rawBorderArcsRef = useRef<{ arcs: Array<{ a: string; b: string; l: number[][][] }>; coast?: number[][][] } | null>(null);
  const projectedBorderArcsRef = useRef<Array<{ featA: any; featB: any; idA: string; idB: string; d: string; sector: number }> | null>(null);
  const rawHydrographyRef = useRef<{
    aral_1936_1961?: { maxStepInclusive?: number; geometry?: any };
    aralStages?: Array<{
      id: string;
      minStepInclusive: number;
      maxStepInclusive: number;
      levelMeters: number;
      areaKm2: number;
      label: string;
      note: string;
      geometry: any;
    }>;
  } | null>(null);
  const lastZoomTierRef = useRef<string>('');

  // Sync currentStepRef and interactive callbacks so D3 listeners always access latest state
  const currentStepRef = useRef<number>(currentStep);
  currentStepRef.current = currentStep;
  const onSelectFortificationRef = useRef(onSelectFortification);
  onSelectFortificationRef.current = onSelectFortification;
  const selectedFortIdRef = useRef<string | null>(selectedFortification?.id || null);
  selectedFortIdRef.current = selectedFortification?.id || null;

  // Track active hovered territory node and pointer coordinates for real-time tooltip updates across step transitions
  const hoveredInfoRef = useRef<{
    node: SVGPathElement;
    data: any;
    clientX: number;
    clientY: number;
    step?: number;
  } | null>(null);

  const W = 1600;
  const H = 900;
  // World width in Mercator at scale 460: 2 * PI * 460 = 2890.2652413026093 px
  const WORLD_WIDTH = 2 * Math.PI * 460;
  const BORDER_SECTORS = 8;

  const fillFor = useCallback((f: any, s: number) => {
    const r = f.__res ? f.__res[s] : null;
    return r ? getOwnerMeta(r.o, s).c : '#1c2026';
  }, []);

  const seamStrokeFor = useCallback((f: any, s: number) => {
    const c = fillFor(f, s);
    return c.startsWith('#') ? c : 'none';
  }, [fillFor]);

  const updateStateBordersPath = useCallback((step: number) => {
    if (!svgRef.current || !projectedBorderArcsRef.current) return;
    const arcs = projectedBorderArcsRef.current;

    const FRENCH_LOYAL = new Set(['FRA', 'F_NAF', 'F_AOF', 'F_AEF', 'F_IND', 'F_MAD', 'F_SOM', 'F_COL', 'F_PAC']);
    const VICHY_EMPIRE = new Set(['VIC', 'VIC_NAF', 'VIC_AOF', 'VIC_AEF', 'VIC_IND', 'VIC_MAD', 'VIC_SOM', 'VIC_COL']);
    // Dal Giugno 1943 (Step 12, CFLN ad Algeri) FFL e l'Impero Coloniale Francese sono unificati senza confini sovrani interni
    const FRENCH_UNIFIED_CFLN = new Set([...FRENCH_LOYAL, 'FFL_AEF', 'FFL']);
    const activeFrench = step >= 12 ? FRENCH_UNIFIED_CFLN : FRENCH_LOYAL;
    const UK_AFRICA_COLONY_IDS = new Set([
      'HIST_XX_KENYA',
      'HIST_XX_UGANDA',
      'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF',
      'TZ_WWI_SE_LETTOW',
      'HIST_XX_NORTHERN_RHODESIA',
      'HIST_XX_SOUTHERN_RHODESIA',
      'HIST_XX_MALAWI',
      'HIST_XX_BOTSWANA',
      'HIST_XX_SWAZILAND',
      'HIST_XX_LESOTHO',
      'HIST_XX_SOMALIA',
      'HIST_XX_BRITISH_SOMALILAND',
    ]);
    const UK_BORNEO_IDS = new Set(['MY12', 'MY13', 'HIST_XX_BRUNEI']);
    const MANDATE_TRUST_PREFIXES = ['AOF_TG', 'AEF_CM', 'UK_NORTHERN_CAMEROONS', 'UK_SOUTHERN_CAMEROONS', 'HIST_XX_RWANDA_BELGIUM', 'HIST_XX_BURUNDI'];

    const isMandateOrTrust = (id: string) =>
      MANDATE_TRUST_PREFIXES.includes(id) || id.startsWith('SUD_') || id === 'SUD';

    const intlBySec = new Array<string>(BORDER_SECTORS).fill('');
    const internalBySec = new Array<string>(BORDER_SECTORS).fill('');

    for (let i = 0; i < arcs.length; i++) {
      const { featA, featB, idA, idB, d, sector } = arcs[i];
      const oA = featA.__res?.[step]?.o;
      const oB = featB.__res?.[step]?.o;
      if (!oA || !oB) continue;

      if (oA !== oB) {
        // Colonie dello stesso impero coloniale senza senso di confine sovrano
        const bothFrench = (activeFrench.has(oA) && activeFrench.has(oB)) || (VICHY_EMPIRE.has(oA) && VICHY_EMPIRE.has(oB));
        if (bothFrench) {
          const isNorthAfricaProtectorate =
            ((oA === 'FRA' && oB === 'F_NAF') || (oB === 'FRA' && oA === 'F_NAF')) ||
            ((oA === 'VIC_NAF' || oB === 'VIC_NAF') && (oA === 'FRA' || oB === 'FRA' || oA === 'VIC' || oB === 'VIC'));
          if (isNorthAfricaProtectorate) {
            internalBySec[sector] += d;
          }
          // Sahara FRA <-> F_AOF / F_AEF e F_AOF <-> F_AEF: nessun confine (stesso impero coloniale francese)
          continue;
        }
        intlBySec[sector] += d;
      } else {
        // Stesso owner: ometti confini tra colonie dello stesso paese salvo mandati ONU / condominio / divisioni storiche chiare
        if (oA === 'F_AOF' || oA === 'VIC_AOF' || oA === 'F_AEF' || oA === 'VIC_AEF' || oA === 'FFL_AEF') {
          if (isMandateOrTrust(idA) !== isMandateOrTrust(idB)) {
            internalBySec[sector] += d;
          }
          continue;
        }
        if (oA === 'UK') {
          const isUkAfA = UK_AFRICA_COLONY_IDS.has(idA);
          const isUkAfB = UK_AFRICA_COLONY_IDS.has(idB);
          if (isUkAfA && isUkAfB) {
            if (
              step >= 40 &&
              new Set(['HIST_XX_SOUTHERN_RHODESIA', 'HIST_XX_NORTHERN_RHODESIA', 'HIST_XX_MALAWI']).has(idA) &&
              new Set(['HIST_XX_SOUTHERN_RHODESIA', 'HIST_XX_NORTHERN_RHODESIA', 'HIST_XX_MALAWI']).has(idB)
            ) {
              internalBySec[sector] += d; // Scioglimento Federazione Rhodesia-Nyasaland (31 Dic 1963): confini interni tra i 3 territori
            }
            continue; // Nessun confine tra colonie britanniche contigue in Africa
          }
          if ((isUkAfA || isUkAfB) && (idA.startsWith('SUD') || idB.startsWith('SUD'))) {
            internalBySec[sector] += d; // Condominio Anglo-Egiziano del Sudan vs Africa Orientale Britannica
            continue;
          }
          if (UK_BORNEO_IDS.has(idA) && UK_BORNEO_IDS.has(idB)) continue; // Sarawak / Sabah / Brunei sotto UK
        }
        if (
          oA === 'BEL' &&
          ((idA === 'HIST_XX_RWANDA_BELGIUM' && idB === 'HIST_XX_BURUNDI') ||
            (idB === 'HIST_XX_RWANDA_BELGIUM' && idA === 'HIST_XX_BURUNDI'))
        ) {
          continue; // Ruanda-Urundi unito sotto amministrazione belga (1922–1962)
        }
        internalBySec[sector] += d;
      }
    }
    const svg = d3.select(svgRef.current);
    for (let s = 0; s < BORDER_SECTORS; s++) {
      svg.selectAll(`.internal-borders-sec-${s}`).attr('d', internalBySec[s] || null);
      svg.selectAll(`.state-border-casing-sec-${s}, .state-borders-sec-${s}`).attr('d', intlBySec[s] || null);
    }
  }, []);

  const moveTooltip = useCallback((clientX: number, clientY: number) => {
    if (!tooltipRef.current) return;
    const tt = tooltipRef.current;
    const pad = 16;
    const tw = tooltipDimensionsRef.current.w;
    const th = tooltipDimensionsRef.current.h;
    let x = clientX + pad;
    let y = clientY + pad;
    if (x + tw > window.innerWidth - 8) x = clientX - tw - pad;
    if (y + th > window.innerHeight - 8) y = clientY - th - pad;
    tt.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  const positionTooltip = useCallback((clientX: number, clientY: number, html: string) => {
    if (!tooltipRef.current) return;
    const tt = tooltipRef.current;
    if (lastTooltipHtmlRef.current !== html) {
      tt.innerHTML = html;
      lastTooltipHtmlRef.current = html;
      tt.style.left = '0px';
      tt.style.top = '0px';
      tt.style.display = 'block';
      tooltipDimensionsRef.current = {
        w: tt.offsetWidth || 260,
        h: tt.offsetHeight || 180,
      };
    } else if (tt.style.display === 'none') {
      tt.style.display = 'block';
    }
    moveTooltip(clientX, clientY);
  }, [moveTooltip]);

  const hideTooltip = useCallback(() => {
    if (tooltipRef.current && tooltipRef.current.style.display !== 'none') {
      tooltipRef.current.style.display = 'none';
    }
    lastTooltipHtmlRef.current = '';
  }, []);

  const renderTerritoryTooltipHtml = useCallback((d: any, res: any, meta: any, fac: string, step: number) => {
    const p = d?.properties || {};
    const noteText = res.note || res.historicalContext;
    const hierarchyBadge = formatHierarchyBadge(res.o, step);
    const modernStr = p.NUTS_NAME || d?.__itname || '';
    const secFlag = getSecondaryCoFlag(res.o, step, {
      fidUpper: String(d.id || p.id || p.NUTS_ID || '').toUpperCase(),
      resNameLower: String(res.name || '').toLowerCase(),
    });
    return `<div class="font-oswald text-[15px] font-semibold text-[#f0e6c8] tracking-[0.5px] border-b border-[#3a3420] pb-1 mb-1 leading-tight flex items-center justify-between gap-3">
      <span>${res.name || d.__itname || 'Territorio'}</span>
      <span class="text-[10px] font-mono-tech px-1.5 py-0.2 bg-[#222a30] text-[#c9a557] border border-[#3d4852] rounded">${res.o}</span>
    </div>
    ${modernStr && modernStr !== res.name ? `<div class="text-[10px] text-[#8b9298] font-mono-tech mb-1 tracking-[0.2px]">Oggi: ${modernStr}${p.CNTR_NAME && !modernStr.includes(p.CNTR_NAME) ? ` (${p.CNTR_NAME})` : ''}</div>` : ''}
    ${hierarchyBadge ? `<div class="text-[9.5px] font-mono-tech tracking-wider uppercase text-[#fbbf24] px-1.5 py-0.5 bg-[#d97706]/15 border border-[#d97706]/35 rounded mb-1 flex items-center gap-1 leading-tight">👑 ${hierarchyBadge}</div>` : ''}
    ${res.adminEntity ? `<div class="text-[11px] text-[#c9a557] font-mono-tech mb-1 leading-tight tracking-[0.2px]">${formatHistoricalHtml(res.adminEntity)}</div>` : ''}
    <div class="flex items-center gap-2.5 text-[13px] text-[#cfd3d6] tracking-[0.3px] my-1">
      <div class="flex items-center gap-1 flex-none">
        <div class="w-6 h-4 rounded-[1px] overflow-hidden border border-[#554d33] shadow-[0_1px_4px_rgba(0,0,0,0.7)] flex-none bg-black/60 flex items-center justify-center">
          ${getCountryFlagSvg(res.o, step)}
        </div>
        ${
          secFlag
            ? `<div class="w-6 h-4 rounded-[1px] overflow-hidden border border-[#554d33] shadow-[0_1px_4px_rgba(0,0,0,0.7)] flex-none bg-black/60 flex items-center justify-center" title="${secFlag.title}">${getCountryFlagSvg(secFlag.code, step)}</div>`
            : ''
        }
      </div>
      <span class="font-medium">${res.o === 'NEU' ? 'Indipendente / Neutrale' : formatHistoricalHtml(meta.l(step))}</span>
    </div>
    <div class="text-[11.5px] text-[#8b9298] tracking-[1px] mt-1 font-oswald flex items-center justify-between">
      <span>FAZIONE: <b style="color:${FACTION_COLORS[fac] || '#ccc'}">${fac.toUpperCase()}</b></span>
      ${meta.leader ? `<span class="text-[10.5px] text-[#a0a8b0] font-sans font-normal italic">${stripHistoricalMarkdown(meta.leader.split('/')[0].trim())}</span>` : ''}
    </div>
    ${noteText ? `<div class="mt-1 text-[11px] text-[#a08c52] italic leading-tight border-t border-[#2a2416] pt-1">${formatHistoricalHtml(noteText)}</div>` : ''}`;
  }, []);

  // Initialize Map & Layers
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Defs & Tactical Shaders
    const defs = svg.append('defs');

    // Ocean Gradient
    const og = defs
      .append('radialGradient')
      .attr('id', 'oceanGrad')
      .attr('cx', '50%')
      .attr('cy', '45%')
      .attr('r', '75%');
    og.append('stop').attr('offset', '0%').attr('stop-color', '#1a324b');
    og.append('stop').attr('offset', '55%').attr('stop-color', '#122437');
    og.append('stop').attr('offset', '100%').attr('stop-color', '#0c1826');

    // Glow Filter for Battles / Selected Items
    const filter = defs.append('filter').attr('id', 'glow-gold').attr('x', '-30%').attr('y', '-30%').attr('width', '160%').attr('height', '160%');
    filter.append('feGaussianBlur').attr('stdDeviation', '3').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    const battleGlow = defs.append('filter').attr('id', 'glow-battle').attr('x', '-50%').attr('y', '-50%').attr('width', '200%').attr('height', '200%');
    battleGlow.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'blur');
    const battleMerge = battleGlow.append('feMerge');
    battleMerge.append('feMergeNode').attr('in', 'blur');
    battleMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Diagonal Military Hatch Pattern: Contested / Active War Front
    const patContested = defs
      .append('pattern')
      .attr('id', 'pattern-contested')
      .attr('width', '8')
      .attr('height', '8')
      .attr('patternUnits', 'userSpaceOnUse')
      .attr('patternTransform', 'rotate(45)');
    patContested.append('rect').attr('width', '4').attr('height', '8').attr('fill', 'rgba(217, 83, 79, 0.45)');
    patContested.append('rect').attr('x', '4').attr('width', '4').attr('height', '8').attr('fill', 'transparent');

    // Diagonal Military Hatch Pattern: Demilitarized Zone (Renania)
    const patDemil = defs
      .append('pattern')
      .attr('id', 'pattern-demil')
      .attr('width', '10')
      .attr('height', '10')
      .attr('patternUnits', 'userSpaceOnUse')
      .attr('patternTransform', 'rotate(-45)');
    patDemil.append('line').attr('x1', '0').attr('y1', '0').attr('x2', '0').attr('y2', '10').attr('stroke', '#e8c979').attr('stroke-width', '2.5').attr('opacity', '0.65');

    // Diagonal Cross-Hatch Pattern: Protectorates & Client States
    const patPuppet = defs
      .append('pattern')
      .attr('id', 'pattern-puppet')
      .attr('width', '10')
      .attr('height', '10')
      .attr('patternUnits', 'userSpaceOnUse');
    patPuppet.append('path').attr('d', 'M 0 0 L 10 10 M 10 0 L 0 10').attr('stroke', 'rgba(201, 165, 87, 0.22)').attr('stroke-width', '1');

    // Background rect
    svg
      .append('rect')
      .attr('width', W)
      .attr('height', H)
      .attr('fill', 'url(#oceanGrad)')
      .on('click', () => onClearSelection());

    // Classic Flat Political Mercator Projection
    const projection = d3
      .geoMercator()
      .center([15, 52])
      .scale(460)
      .translate([W / 2, H / 2 - 40]);

    const path = d3.geoPath(projection);
    pathGeneratorRef.current = path;
    projectionRef.current = projection;

    const gRoot = svg.append('g').attr('id', 'gRoot');
    gRootRef.current = gRoot;

    // Continuous Horizontal Conveyor Belt:
    // Slot 0 -> cycle 0 (center)
    // Slot 1 -> cycle 1 (east)
    // Slot 2 -> cycle -1 (west)
    const currentCycles = [0, 1, -1];
    currentCyclesRef.current = currentCycles;

    const gCopies = [
      gRoot.append('g').attr('class', 'world-copy world-copy-0').attr('transform', 'translate(0, 0)'),
      gRoot.append('g').attr('class', 'world-copy world-copy-1').attr('transform', `translate(${WORLD_WIDTH}, 0)`),
      gRoot.append('g').attr('class', 'world-copy world-copy-2').attr('transform', `translate(${-WORLD_WIDTH}, 0)`),
    ];
    gCopiesRef.current = gCopies;

    const pathStringCache = new Map<any, string>();
    const getCachedPathD = (d: any) => {
      let cached = pathStringCache.get(d);
      if (cached === undefined) {
        cached = (path(d) as string) || '';
        pathStringCache.set(d, cached);
      }
      return cached;
    };

    function renderWorldCopy(gCopy: d3.Selection<SVGGElement, unknown, null, undefined>) {
      // 1. Graticule Layer
      const graticule = d3.geoGraticule().extent([[-180, -80], [180, 80]]).step([15, 15]);
      gCopy
        .append('path')
        .datum(graticule())
        .attr('class', 'graticule')
        .attr('d', path as any);

      // Major Meridians Highlight
      const primeMeridian = d3.geoGraticule().extent([[0, -80], [0, 80]]).stepMinor([180, 180]);
      gCopy
        .append('path')
        .datum(primeMeridian.lines()[0])
        .attr('class', 'graticule-prime')
        .attr('d', path as any)
        .attr('stroke', 'rgba(201, 165, 87, 0.25)')
        .attr('stroke-width', '1')
        .attr('stroke-dasharray', '4 4')
        .attr('fill', 'none');

      // 2. Sea Lanes Layer (Subtle hairline oceanic convoy traces)
      const gSeaLanes = gCopy.append('g').attr('class', 'sea-lanes-layer');
      HISTORICAL_SEA_LANES.forEach((lane) => {
        const isMulti = lane.coordinates.length > 0 && Array.isArray(lane.coordinates[0][0]);
        const geoLine: any = {
          type: 'Feature',
          geometry: {
            type: isMulti ? 'MultiLineString' : 'LineString',
            coordinates: lane.coordinates,
          },
          lane,
        };
        const dyn = getDynamicSeaLaneStatus(lane, currentStep);
        const isLaneActive = !lane.activeSteps || lane.activeSteps.includes(currentStep);

        gSeaLanes
          .append('path')
          .datum(geoLine)
          .attr('class', `sea-lane sea-lane-${lane.id}`)
          .attr('d', path as any)
          .attr('fill', 'none')
          .attr('stroke', dyn.color || lane.color)
          .attr('stroke-width', dyn.isContested ? '0.95' : '0.8')
          .attr('stroke-dasharray', dyn.isContested ? '2.5 2' : '3 3')
          .attr('stroke-opacity', dyn.isContested ? '0.5' : '0.35')
          .attr('cursor', 'pointer')
          .attr('display', isLaneActive && layers.seaLanes ? 'inline' : 'none')
          .on('pointerenter', function (event) {
            hoveredInfoRef.current = null;
            svg.selectAll<SVGPathElement, any>(`.sea-lane-${lane.id}`).attr('stroke-width', '1.6').attr('stroke-opacity', '0.85');
            const currentDyn = getDynamicSeaLaneStatus(lane, currentStep);
            showTooltip(
              event,
              `<div class="font-oswald text-[13px] font-bold text-[#e8c979] uppercase border-b border-[#3a3420] pb-1 mb-1 flex items-center justify-between">
                <span>⚓ ${currentDyn.name || lane.name}</span>
                <span class="text-[9.5px] font-mono-tech ${currentDyn.isContested ? 'text-[#d9534f]' : 'text-[#5aa0c2]'}">${currentDyn.statusNote || 'ATTIVA'}</span>
              </div>
              <div class="text-[11.5px] text-[#cfd3d6] mb-0.5 font-semibold">${currentDyn.historicalName || lane.historicalName}</div>
              <div class="text-[11px] text-[#8b9298] leading-tight">${currentDyn.description}</div>`
            );
          })
          .on('pointerleave', function () {
            const currentDyn = getDynamicSeaLaneStatus(lane, currentStep);
            svg.selectAll<SVGPathElement, any>(`.sea-lane-${lane.id}`).attr('stroke-width', currentDyn.isContested ? '0.95' : '0.8').attr('stroke-opacity', currentDyn.isContested ? '0.5' : '0.35');
            hideTooltip();
          });
      });

      // 3. Base Cartography (HB or CNTR) — coastline borders rendered via precomputed spatial arcs above land polygons
      if (hbMode) {
        gCopy
          .append('g')
          .attr('class', 'hb-layer')
          .selectAll('path')
          .data(hbFeatures)
          .join('path')
          .attr('class', 'hb')
          .attr('d', getCachedPathD as any)
          .attr('fill', (d) => fillFor(d, currentStep))
          .attr('stroke', (d) => seamStrokeFor(d, currentStep))
          .on('pointerenter', handlePointerEnter)
          .on('pointermove', handlePointerMove)
          .on('pointerleave', handlePointerLeave)
          .on('click', handleFeatureClick);
      } else {
        gCopy
          .append('g')
          .attr('class', 'cntr-layer')
          .selectAll('path')
          .data(cntrFeatures)
          .join('path')
          .attr('class', 'cty')
          .attr('d', getCachedPathD as any)
          .attr('fill', (d) => fillFor(d, currentStep))
          .attr('stroke', (d) => seamStrokeFor(d, currentStep))
          .on('pointerenter', handlePointerEnter)
          .on('pointermove', handlePointerMove)
          .on('pointerleave', handlePointerLeave)
          .on('click', handleFeatureClick);
      }

      // 5. Provincial Detailed Layer (Eurostat NUTS-3 + Precision Enclaves + Kresy + USSR + China)
      gCopy
        .append('g')
        .attr('class', 'prov-layer')
        .selectAll('path')
        .data(provFeatures)
        .join('path')
        .attr('class', 'prov')
        .attr('d', getCachedPathD as any)
        .attr('fill', (d) => fillFor(d, currentStep))
        .attr('stroke', (d) => seamStrokeFor(d, currentStep))
        .on('pointerenter', handlePointerEnter)
        .on('pointermove', handlePointerMove)
        .on('pointerleave', handlePointerLeave)
        .on('click', handleFeatureClick);

      // 5a. Spatially Bucketed Coastlines, Administrative Internal Borders & Sovereign International Borders Layers
      const gCoastBorders = gCopy.append('g').attr('class', 'coastline-borders-layer pointer-events-none');
      const gInternalBorders = gCopy.append('g').attr('class', 'internal-borders-layer pointer-events-none');
      const gHydrography = gCopy.append('g').attr('class', 'historical-hydrography-layer');
      const gStateBorders = gCopy.append('g').attr('class', 'state-borders-layer pointer-events-none');
      for (let s = 0; s < BORDER_SECTORS; s++) {
        gCoastBorders.append('path').attr('class', `coastline-borders-path coastline-borders-sec-${s}`).attr('fill', 'none');
        gInternalBorders.append('path').attr('class', `internal-borders-path internal-borders-sec-${s}`).attr('fill', 'none');
        gStateBorders.append('path').attr('class', `state-border-casing state-border-casing-sec-${s}`).attr('fill', 'none');
        gStateBorders.append('path').attr('class', `state-borders-path state-borders-sec-${s}`).attr('fill', 'none');
      }

      // 5b. Strategic Oceanic Islands Tactical Beacons & Interactive Anchors
      const allIslandCandidates = (hbMode ? hbFeatures : cntrFeatures).concat(provFeatures);
      const islandFeatures = allIslandCandidates.filter((f: any) =>
        Boolean(f && f.id && STRATEGIC_ISLAND_LABELS[f.id])
      );

      const gIslands = gCopy
        .append('g')
        .attr('class', 'island-beacons-layer')
        .attr('display', layers?.islandBeacons ? 'inline' : 'none');
      const islandGroups = gIslands
        .selectAll('g.island-beacon')
        .data(islandFeatures)
        .join('g')
        .attr('class', 'island-beacon cursor-pointer')
        .attr('transform', (d: any) => {
          const pt = d.__cent ? projection(d.__cent) : null;
          return pt && !isNaN(pt[0]) && !isNaN(pt[1]) ? `translate(${pt[0]}, ${pt[1]})` : 'translate(0, 0)';
        })
        .on('pointerenter', handlePointerEnter)
        .on('pointermove', handlePointerMove)
        .on('pointerleave', handlePointerLeave)
        .on('click', handleFeatureClick);

      // Outer tactical pulse ring / halo
      islandGroups
        .append('circle')
        .attr('class', 'island-beacon-halo')
        .attr('r', '4.2')
        .attr('fill', (d: any) => {
          const color = fillFor(d, currentStep);
          return color === '#1c2026' ? 'rgba(232, 201, 121, 0.25)' : color;
        })
        .attr('fill-opacity', '0.25')
        .attr('stroke', (d: any) => {
          const color = fillFor(d, currentStep);
          return color === '#1c2026' ? '#e8c979' : color;
        })
        .attr('stroke-width', '0.85')
        .attr('stroke-dasharray', '2.5 1.5');

      // Inner tactical core dot
      islandGroups
        .append('circle')
        .attr('class', 'island-beacon-core')
        .attr('r', '1.8')
        .attr('fill', (d: any) => fillFor(d, currentStep))
        .attr('stroke', '#ffffff')
        .attr('stroke-width', '0.5');

      // Large invisible hit target (14px radius) for effortless mouse hovering & clicking on open sea!
      islandGroups
        .append('circle')
        .attr('class', 'island-hit-target')
        .attr('r', '14')
        .attr('fill', 'transparent')
        .attr('stroke', 'none');

      // Tactical Island Label with high-contrast text outline
      islandGroups
        .append('text')
        .attr('class', 'island-beacon-label font-oswald pointer-events-none select-none')
        .attr('x', 6)
        .attr('y', 2)
        .attr('fill', '#f0e6c8')
        .attr('font-size', '6.5px')
        .attr('letter-spacing', '0.4px')
        .attr('paint-order', 'stroke')
        .attr('stroke', '#07090c')
        .attr('stroke-width', '1.6px')
        .attr('stroke-linejoin', 'round')
        .text((d: any) => getStrategicIslandLabel(d.id, currentStep) || d.properties?.NAME || d.id);

      // 6. Fortifications Layer (Smooth Catmull-Rom defense curves, dark halo casing & wide pointer hitbox)
      const gForts = gCopy.append('g').attr('class', 'fortifications-layer');
      const gFortLines = gForts.append('g').attr('class', 'fort-lines-layer');
      const gFortNodes = gForts.append('g').attr('class', 'fort-nodes-layer');
      const openCurveGen = d3.line<[number, number]>().curve(d3.curveCatmullRom.alpha(0.5));
      const closedCurveGen = d3.line<[number, number]>().curve(d3.curveCatmullRomClosed.alpha(0.5));
      const buildSmoothFortPath = (coords: [number, number][]): string | null => {
        const pts: [number, number][] = [];
        for (const ll of coords) {
          const pt = projection(ll);
          if (pt && !isNaN(pt[0]) && !isNaN(pt[1])) pts.push([pt[0], pt[1]]);
        }
        if (pts.length < 2) return null;
        const first = pts[0];
        const last = pts[pts.length - 1];
        const isClosed = pts.length >= 4 && Math.hypot(first[0] - last[0], first[1] - last[1]) < 1.5;
        return isClosed ? closedCurveGen(pts.slice(0, -1)) : openCurveGen(pts);
      };
      const fortTypeLabel: Record<FortificationLine['type'], string> = {
        heavy: 'Fortificazione Pesante',
        medium: 'Linea Difensiva Media',
        field: 'Fronte Campale',
      };
      const renderFortTooltip = (fline: FortificationLine) =>
        `<div class="font-oswald text-[13px] font-bold text-[#e8c979] uppercase border-b border-[#3a3420] pb-1 mb-1 flex items-center justify-between gap-2">
          <span>🛡️ ${formatHistoricalHtml(fline.name)}</span>
          <span class="text-[9px] font-mono-tech px-1.5 py-0.2 bg-[#1e242a] text-[#cfd3d6] border border-[#3d4852] rounded shrink-0">${fortTypeLabel[fline.type]}</span>
        </div>
        <div class="text-[11px] font-mono-tech text-[#c9a557] mb-0.5">${formatHistoricalHtml(fline.nation)}</div>
        <div class="text-[11.5px] text-[#cfd3d6] mb-0.5 font-semibold">${formatHistoricalHtml(fline.builder)}</div>
        <div class="text-[11px] text-[#8b9298] leading-tight mb-1">${formatHistoricalHtml(fline.description)}</div>
        <div class="text-[9.5px] font-mono-tech text-[#c9a557] uppercase">Capisaldi (${fline.keyForts.length}): ${fline.keyForts.map((k) => stripHistoricalMarkdown(k.name)).join(' · ')}</div>
        <div class="text-[9px] font-mono-tech text-[#86b0d9] mt-1">Clicca per aprire il dossier tattico</div>`;

      HISTORICAL_FORTIFICATION_LINES.forEach((fline) => {
        const smoothD = buildSmoothFortPath(fline.coordinates);
        if (!smoothD) return;
        const isLineActive = fline.activeSteps.includes(currentStepRef.current);
        const isSelectedInit = selectedFortIdRef.current === fline.id;

        const gFortGroup = gFortLines
          .append('g')
          .datum({ fline, activeSteps: fline.activeSteps })
          .attr('class', `fort-group fort-group-${fline.id} fort-tier-${fline.type}${isSelectedInit ? ' fort-selected' : ''}`)
          .attr('display', isLineActive && layers.fortifications ? 'inline' : 'none');

        gFortGroup.append('path').attr('class', 'fort-casing').attr('d', smoothD);

        gFortGroup
          .append('path')
          .attr('class', `fort-line fort-${fline.id}`)
          .attr('d', smoothD)
          .attr('stroke', fline.color);

        gFortGroup
          .append('path')
          .attr('class', 'fort-hitbox')
          .attr('d', smoothD)
          .on('pointerenter', function (event) {
            if (isZoomingRef.current) return;
            clearAllHover();
            svg.selectAll(`.fort-group-${fline.id}`).classed('fort-hovered', true).raise();
            showTooltip(event, renderFortTooltip(fline));
          })
          .on('pointermove', function (event) {
            if (isZoomingRef.current) return;
            moveTooltip(event.clientX, event.clientY);
          })
          .on('pointerleave', function () {
            svg.selectAll(`.fort-group-${fline.id}`).classed('fort-hovered', false);
            hideTooltip();
          })
          .on('click', function (event) {
            event.stopPropagation();
            tacticalAudio.playClick();
            onSelectFortificationRef.current?.(fline);
          });

        fline.keyForts.forEach((kfort) => {
          const pt = projection(kfort.coords);
          if (pt && !isNaN(pt[0]) && !isNaN(pt[1])) {
            const gNode = gFortNodes
              .append('g')
              .datum({ ...kfort, activeSteps: fline.activeSteps, parentLine: fline })
              .attr('transform', `translate(${pt[0]}, ${pt[1]})`)
              .attr('class', `fort-node cursor-pointer${isSelectedInit ? ' fort-node-selected' : ''}`)
              .attr('display', isLineActive && layers.fortifications ? 'inline' : 'none')
              .on('pointerenter', (event) => {
                if (isZoomingRef.current) return;
                clearAllHover();
                svg.selectAll(`.fort-group-${fline.id}`).classed('fort-hovered', true).raise();
                showTooltip(
                  event,
                  `<div class="font-oswald text-[12px] font-bold text-[#e8c979] uppercase">${kfort.name}</div>
                  <div class="text-[11px] text-[#cfd3d6]">${kfort.desc}</div>
                  <div class="text-[9.5px] font-mono-tech text-[#8b9298] mt-0.5">Complesso: ${fline.name}</div>
                  <div class="text-[9px] font-mono-tech text-[#86b0d9] mt-0.5">Clicca per ispezionare la linea</div>`
                );
              })
              .on('pointermove', (event) => {
                if (isZoomingRef.current) return;
                moveTooltip(event.clientX, event.clientY);
              })
              .on('pointerleave', () => {
                svg.selectAll(`.fort-group-${fline.id}`).classed('fort-hovered', false);
                hideTooltip();
              })
              .on('click', (event) => {
                event.stopPropagation();
                tacticalAudio.playClick();
                onSelectFortificationRef.current?.(fline);
              });

            gNode
              .append('circle')
              .attr('class', 'fort-node-hitbox')
              .attr('r', '4.2');

            gNode
              .append('rect')
              .attr('class', 'fort-node-marker')
              .attr('x', '-1.15')
              .attr('y', '-1.15')
              .attr('width', '2.3')
              .attr('height', '2.3')
              .attr('rx', '0.25')
              .attr('transform', 'rotate(45)');
          }
        });
      });

      // 7. Naval Bases Layer (Delicate 3px micro-diamonds)
      const gNaval = gCopy.append('g').attr('class', 'naval-bases-layer');
      HISTORICAL_NAVAL_BASES.forEach((base) => {
        const pt = projection(base.coords);
        if (pt && !isNaN(pt[0]) && !isNaN(pt[1])) {
          const dyn = getDynamicNavalBaseStatus(base, currentStep);
          const gBase = gNaval
            .append('g')
            .datum(base)
            .attr('transform', `translate(${pt[0]}, ${pt[1]})`)
            .attr('class', `naval-base naval-base-${base.id} cursor-pointer`)
            .on('pointerenter', (event) => {
              hoveredInfoRef.current = null;
              const currentDyn = getDynamicNavalBaseStatus(base, currentStepRef.current);
              showTooltip(
                event,
                `<div class="font-oswald text-[13px] font-bold text-[#5aa0c2] uppercase border-b border-[#3a3420] pb-1 mb-1">
                  ⚓ ${currentDyn.displayName || base.name} (${currentDyn.nation})
                </div>
                <div class="text-[11.5px] text-[#cfd3d6] font-semibold mb-0.5">${currentDyn.historicalName || base.historicalName}</div>
                <div class="text-[11px] text-[#8b9298] leading-tight">${currentDyn.description}</div>
                <div class="text-[9.5px] font-mono-tech text-[#c9a557] mt-1 uppercase">Teatro: ${currentDyn.theater || base.theater} · ${base.type.replace('_', ' ')}</div>`
              );
            })
            .on('pointerleave', hideTooltip);

          gBase
            .append('rect')
            .attr('x', '-1.6')
            .attr('y', '-1.6')
            .attr('width', '3.2')
            .attr('height', '3.2')
            .attr('fill', dyn.fillColor)
            .attr('stroke', dyn.strokeColor)
            .attr('stroke-width', '0.7')
            .attr('transform', 'rotate(45)');
        }
      });

      // 8. Dynamic Battles Layer (Subtle 2px micro-target)
      const gBattles = gCopy.append('g').attr('class', 'battles-layer');
      HISTORICAL_BATTLES.forEach((battle) => {
        const pt = projection(battle.coords);
        if (pt && !isNaN(pt[0]) && !isNaN(pt[1])) {
          const gBat = gBattles
            .append('g')
            .attr('transform', `translate(${pt[0]}, ${pt[1]})`)
            .attr('class', `battle-marker battle-step-${battle.step} cursor-pointer`)
            .attr('display', battle.step === currentStep ? 'inline' : 'none')
            .on('pointerenter', (event) => {
              hoveredInfoRef.current = null;
              showTooltip(
                event,
                `<div class="font-oswald text-[13px] font-bold text-[#f0e6c8] uppercase border-b border-[#3a3420] pb-1 mb-1 flex items-center justify-between">
                  <span>⚔️ ${formatHistoricalHtml(battle.name)}</span>
                  <span class="text-[9.5px] text-[#e8c979] font-mono-tech">${battle.historicalDate}</span>
                </div>
                <div class="text-[11.5px] text-[#cfd3d6] font-semibold mb-0.5">${formatHistoricalHtml(battle.belligerents)}</div>
                <div class="text-[11px] text-[#8b9298] leading-snug mb-1">${formatHistoricalHtml(battle.significance)}</div>
                <div class="text-[10.5px] text-[#c9a557] italic">Esito: ${formatHistoricalHtml(battle.result)}</div>
                ${battle.commanderA ? `<div class="text-[9.5px] font-mono-tech text-[#a0a8b0] mt-0.5">Comandanti: ${formatHistoricalHtml(battle.commanderA)} vs ${formatHistoricalHtml(battle.commanderB)}</div>` : ''}`
              );
            })
            .on('pointerleave', hideTooltip)
            .on('click', (e) => {
              e.stopPropagation();
              tacticalAudio.playClick();
              if (onSelectBattle) onSelectBattle(battle);
            });

          gBat
            .append('circle')
            .attr('class', 'battle-pulse')
            .attr('r', '3.5')
            .attr('fill', 'none')
            .attr('stroke', '#d9534f')
            .attr('stroke-width', '0.6');

          gBat
            .append('circle')
            .attr('r', '1.6')
            .attr('fill', '#d9534f')
            .attr('stroke', '#ffffff')
            .attr('stroke-width', '0.5');
        }
      });

      // 9. City Labels Layer (Refined, tactical micro-typography with smart LOD)
      const gCities = gCopy
        .append('g')
        .attr('class', 'city-labels-layer')
        .attr('display', layers.cityLabels ? 'inline' : 'none');

      HISTORICAL_CITIES.forEach((city) => {
        const pt = projection(city.coords);
        if (pt && !isNaN(pt[0]) && !isNaN(pt[1])) {
          const step = currentStepRef.current;
          const isCap = getCityIsCapital(city, step);
          const currentOwner = getCityOwner(city, step);

          let rawName = '';
          for (let st = step; st >= 0; st--) {
            if (city.historicalNames[`step${st}`]) {
              rawName = city.historicalNames[`step${st}`];
              break;
            }
          }
          if (!rawName) rawName = city.historicalNames.default || city.name;
          const { primary, subtitle, fullName } = getCleanCityLabel(rawName, city.name);

          const gCity = gCities
            .append('g')
            .datum(city)
            .attr('transform', `translate(${pt[0]}, ${pt[1]})`)
            .attr('class', `city-marker cursor-pointer ${isCap ? 'city-capital' : 'city-minor'}`)
            .on('pointerenter', (event) => {
              hoveredInfoRef.current = null;
              const curStep = currentStepRef.current;
              const curCap = getCityIsCapital(city, curStep);
              const curOwn = getCityOwner(city, curStep);

              let activeRaw = '';
              for (let st = curStep; st >= 0; st--) {
                if (city.historicalNames[`step${st}`]) {
                  activeRaw = city.historicalNames[`step${st}`];
                  break;
                }
              }
              if (!activeRaw) activeRaw = city.historicalNames.default || city.name;
              const activeLabel = getCleanCityLabel(activeRaw, city.name);

              showTooltip(
                event,
                `<div class="font-oswald text-[12.5px] font-bold text-[#f0e6c8] uppercase border-b border-[#3a3420] pb-1 mb-1 flex items-center justify-between">
                  <span>🏛️ ${activeLabel.primary}</span>
                  <span class="text-[9px] font-mono-tech ${curCap ? 'text-[#e8c979]' : 'text-[#a0a8b0]'}">
                    ${curCap ? 'CAPITALE NAZIONALE' : 'CENTRO STRATEGICO'}
                  </span>
                </div>
                <div class="text-[11px] text-[#cfd3d6] font-semibold mb-0.5">${activeLabel.fullName}</div>
                ${activeLabel.subtitle ? `<div class="text-[10px] text-[#c9a557] italic leading-tight mb-1">${activeLabel.subtitle}</div>` : ''}
                <div class="text-[9px] font-mono-tech text-[#8b9298] mt-1">Controllo: <span class="text-[#cfd3d6] font-bold">${curOwn}</span> • Lat: ${city.coords[1].toFixed(2)}° Lon: ${city.coords[0].toFixed(2)}°</div>`
              );
            })
            .on('pointerleave', hideTooltip);

          // Invisible expanded hit area for effortless hover on micro-dots
          gCity
            .append('circle')
            .attr('class', 'city-hitbox')
            .attr('r', isCap ? '3.5' : '2.5')
            .attr('fill', 'transparent')
            .attr('stroke', 'none');

          // Tactical dot
          gCity
            .append('circle')
            .attr('class', `city-dot ${isCap ? 'city-dot-capital' : 'city-dot-minor'}`)
            .attr('r', isCap ? '0.85' : '0.55')
            .attr('fill', isCap ? '#e8c979' : '#cfd3d6')
            .attr('stroke', '#0c0e10')
            .attr('stroke-width', isCap ? '0.22' : '0.15');

          gCity
            .append('text')
            .attr('class', `city-label ${isCap ? 'city-label-capital' : 'city-label-minor'}`)
            .attr('dx', '0.85em')
            .attr('dy', '0.32em')
            .attr('fill', isCap ? '#f0e6c8' : '#b0b8c0')
            .attr('stroke', '#080a0c')
            .attr('stroke-width', isCap ? '0.36' : '0.28')
            .attr('paint-order', 'stroke fill')
            .style('font-family', "'Oswald', 'Noto Sans', 'Segoe UI', system-ui, -apple-system, sans-serif")
            .style('letter-spacing', '0.2px')
            .style('pointer-events', 'none')
            .text(primary);
        }
      });

      // 10. Tactical Highlight Overlay Layer      // 10. Tactical Highlight Overlay Layer (Guarantees crisp borders on top without mutating base DOM)
      const gOverlay = gCopy.append('g').attr('class', 'tactical-overlay-layer pointer-events-none');
      gOverlay
        .append('path')
        .attr('class', 'hov-overlay-path')
        .attr('fill', 'none')
        .attr('vector-effect', 'non-scaling-stroke');

      gOverlay
        .append('path')
        .attr('class', 'sel-overlay-path')
        .attr('fill', 'none')
        .attr('vector-effect', 'non-scaling-stroke');
    }

    // Render all 3 world copies and immediately cull offscreen copies at initial view
    gCopies.forEach((gCopy) => renderWorldCopy(gCopy));

    // Fast direct Mercator projection + 8-sector spatial binning (avoids expensive D3 spherical clipping for 99.9% of border lines)
    const getSector = (lon: number, lat: number) => {
      const col = Math.max(0, Math.min(3, Math.floor(((lon + 180) / 360) * 4)));
      const row = lat >= 25 ? 0 : 1;
      return row * 4 + col;
    };

    const projectMultiLineFast = (lines: number[][][]): string => {
      let d = '';
      for (let li = 0; li < lines.length; li++) {
        const line = lines[li];
        if (!line || line.length < 2) continue;
        let hasJump = false;
        for (let i = 1; i < line.length; i++) {
          if (Math.abs(line[i][0] - line[i - 1][0]) > 180) {
            hasJump = true;
            break;
          }
        }
        if (hasJump) {
          const fallbackD = path({ type: 'LineString', coordinates: line } as any);
          if (fallbackD) d += fallbackD;
          continue;
        }
        let started = false;
        for (let i = 0; i < line.length; i++) {
          const pt = projection(line[i] as [number, number]);
          if (!pt || isNaN(pt[0]) || isNaN(pt[1])) continue;
          const x = Math.round(pt[0] * 10) / 10;
          const y = Math.round(pt[1] * 10) / 10;
          if (!started) {
            d += `M${x},${y}`;
            started = true;
          } else {
            d += `L${x},${y}`;
          }
        }
      }
      return d;
    };

    // Pre-project & bind precomputed international border arcs + coastlines
    let borderCancelled = false;
    const allDisplayed = (hbMode ? hbFeatures : cntrFeatures).concat(provFeatures);
    const featById = new Map<string, any>();
    for (let i = 0; i < allDisplayed.length; i++) {
      const ft = allDisplayed[i];
      const key = String(ft.id || ft.properties?.id || ft.properties?.NUTS_ID || '');
      if (key) featById.set(key, ft);
    }

    const projectAndBindArcs = (payload: { arcs: Array<{ a: string; b: string; l: number[][][] }>; coast?: number[][][] }) => {
      if (borderCancelled) return;
      const rawArcs = payload.arcs;
      const projected: Array<{ featA: any; featB: any; idA: string; idB: string; d: string; sector: number }> = [];
      for (let i = 0; i < rawArcs.length; i++) {
        const arc = rawArcs[i];
        const featA = featById.get(arc.a);
        const featB = featById.get(arc.b);
        if (!featA || !featB || !arc.l || arc.l.length === 0) continue;
        const firstPt = arc.l[0][0];
        const sector = firstPt ? getSector(firstPt[0], firstPt[1]) : 0;
        const d = projectMultiLineFast(arc.l);
        if (d) projected.push({ featA, featB, idA: arc.a, idB: arc.b, d, sector });
      }
      // Inject shared inland border arc for runtime-carved enclaves (e.g. CHN_GUANGZHOUWAN <-> CHN_GUANGDONG)
      // when not yet present in the precomputed static state_border_arcs.json asset
      const hasGzwArc = projected.some(
        (p) =>
          (p.idA === 'CHN_GUANGDONG' && p.idB === 'CHN_GUANGZHOUWAN') ||
          (p.idA === 'CHN_GUANGZHOUWAN' && p.idB === 'CHN_GUANGDONG')
      );
      if (!hasGzwArc) {
        const gdFeat = featById.get('CHN_GUANGDONG');
        const gzwFeat = featById.get('CHN_GUANGZHOUWAN');
        if (gdFeat && gzwFeat) {
          const gzwLines = extractSharedBorderArcs(gdFeat, gzwFeat);
          if (gzwLines.length > 0) {
            const firstPt = gzwLines[0][0];
            const sector = firstPt ? getSector(firstPt[0], firstPt[1]) : 0;
            const d = projectMultiLineFast(gzwLines);
            if (d) {
              projected.push({
                featA: gdFeat,
                featB: gzwFeat,
                idA: 'CHN_GUANGDONG',
                idB: 'CHN_GUANGZHOUWAN',
                d,
                sector,
              });
            }
          }
        }
      }
      projectedBorderArcsRef.current = projected;
      updateStateBordersPath(currentStepRef.current);

      if (payload.coast && payload.coast.length > 0) {
        const coastBySec = new Array<string>(BORDER_SECTORS).fill('');
        for (let i = 0; i < payload.coast.length; i++) {
          const line = payload.coast[i];
          if (!line || line.length < 2) continue;
          const sec = getSector(line[0][0], line[0][1]);
          coastBySec[sec] += projectMultiLineFast([line]);
        }
        for (let s = 0; s < BORDER_SECTORS; s++) {
          svg.selectAll(`.coastline-borders-sec-${s}`).attr('d', coastBySec[s] || null);
        }
      }
    };

    const bindHydrography = (hydro: {
      aral_1936_1961?: { maxStepInclusive?: number; geometry?: any };
      aralStages?: Array<{
        id: string;
        minStepInclusive: number;
        maxStepInclusive: number;
        levelMeters: number;
        areaKm2: number;
        label: string;
        note: string;
        geometry: any;
      }>;
    }) => {
      if (borderCancelled) return;
      const stages =
        hydro.aralStages && hydro.aralStages.length > 0
          ? hydro.aralStages
          : hydro.aral_1936_1961?.geometry
          ? [
              {
                id: 'aral_1936_1961',
                minStepInclusive: 0,
                maxStepInclusive: hydro.aral_1936_1961.maxStepInclusive ?? 39,
                levelMeters: 53.4,
                areaKm2: 67644,
                label: "Mare d'Aral (1936–1960 · +53,4 m)",
                note: 'Massimo storico pre-deviazioni sovietiche.',
                geometry: hydro.aral_1936_1961.geometry,
              },
            ]
          : [];
      const projectedStages = stages
        .map((st) => ({
          ...st,
          pathD: path({ type: 'Feature', properties: {}, geometry: st.geometry } as any) || '',
        }))
        .filter((st) => Boolean(st.pathD));
      if (!projectedStages.length) return;

      const renderAralTooltip = (st: (typeof projectedStages)[number]) =>
        `<div class="font-oswald text-[13px] font-bold text-[#67b7dc] uppercase border-b border-[#3a3420] pb-1 mb-1 flex items-center justify-between gap-2">
          <span>${st.label}</span>
          <span class="text-[9.5px] font-mono-tech px-1.5 py-0.2 bg-[#122437] text-[#93c5fd] border border-[#2c4e72] rounded shrink-0">${st.areaKm2.toLocaleString('it-IT')} km²</span>
        </div>
        <div class="text-[11px] font-mono-tech text-[#c9a557] mb-0.5">URSS · RSS Kazaka &amp; RSS Uzbeka · Livello +${st.levelMeters.toFixed(1).replace('.', ',')} m s.l.m.</div>
        <div class="text-[11px] text-[#cfd3d6] leading-tight">${st.note}</div>`;

      svg.selectAll<SVGGElement, any>('.historical-hydrography-layer').each(function () {
        d3.select(this)
          .selectAll<SVGPathElement, (typeof projectedStages)[number]>('path.hydrography-aral-stage')
          .data(projectedStages, (d: any) => d.id)
          .join('path')
          .attr('class', 'hydrography-water-path hydrography-aral-stage')
          .attr('fill-rule', 'evenodd')
          .attr('pointer-events', 'visibleFill')
          .attr('d', (d) => d.pathD)
          .attr('display', (d) =>
            currentStepRef.current >= d.minStepInclusive && currentStepRef.current <= d.maxStepInclusive ? 'inline' : 'none'
          )
          .on('pointerenter', function (event, d) {
            if (isZoomingRef.current) return;
            clearAllHover();
            showTooltip(event, renderAralTooltip(d));
          })
          .on('pointermove', function (event) {
            if (isZoomingRef.current) return;
            moveTooltip(event.clientX, event.clientY);
          })
          .on('pointerleave', function () {
            hideTooltip();
          });
      });
    };

    const buildTag = typeof __APP_BUILD_ID__ !== 'undefined' ? `?v=${__APP_BUILD_ID__}` : '';

    if (rawHydrographyRef.current) {
      bindHydrography(rawHydrographyRef.current);
    } else if (typeof window !== 'undefined' && typeof fetch === 'function') {
      fetchGeoDataAsset('historical_hydrography.json', buildTag)
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          if (json && (json.aralStages?.length || json.aral_1936_1961?.geometry)) {
            rawHydrographyRef.current = json;
            bindHydrography(json);
          }
        })
        .catch(() => {});
    }

    if (rawBorderArcsRef.current) {
      projectAndBindArcs(rawBorderArcsRef.current);
    } else if (typeof window !== 'undefined' && typeof fetch === 'function') {
      fetchGeoDataAsset('state_border_arcs.json', buildTag)
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          if (json && Array.isArray(json.arcs)) {
            rawBorderArcsRef.current = { arcs: json.arcs, coast: Array.isArray(json.coast) ? json.coast : [] };
            projectAndBindArcs(rawBorderArcsRef.current);
          }
        })
        .catch(() => {
          // Graceful fallback: base .prov/.hb strokes remain rendered
        });
    }

    // Restore selected feature overlay across all copies if selectedFeature is active
    if (selectedFeature) {
      const selTarget = svg
        .selectAll<SVGPathElement, any>('.prov, .cty, .hb')
        .filter((d) => isSameFeature(d, selectedFeature));
      selTarget.classed('sel', true);
      const firstNode = selTarget.node();
      const dAttr = firstNode ? d3.select(firstNode).attr('d') : null;
      if (dAttr) {
        svg.selectAll('.sel-overlay-path').attr('d', dAttr);
      }
    }

    let currentHoveredNode: SVGPathElement | null = null;

    function clearAllHover() {
      if (currentHoveredNode !== null || hoveredInfoRef.current !== null) {
        currentHoveredNode = null;
        svg.selectAll('.hov-overlay-path').attr('d', null);
        hoveredInfoRef.current = null;
      }
    }

    const applyTransform = (t: d3.ZoomTransform) => {
      gRoot.attr('transform', t.toString());

      const k = t.k || 1;
      const tier = k < 0.6 ? 'zoom-out zoom-deep' : k < 0.95 ? 'zoom-out' : k >= 9.0 ? 'zoom-macro' : k >= 4.5 ? 'zoom-close' : k >= 2.5 ? 'zoom-in' : '';
      if (lastZoomTierRef.current !== tier) {
        lastZoomTierRef.current = tier;
        const gNode = gRoot.node();
        if (gNode) {
          gNode.setAttribute('class', tier);
        }
      }

      // Infinite conveyor belt update (Copy 0 spans [-766, +2125] centered ~680px):
      const xCenter = (W / 2 - t.x) / k;
      const C = Math.round((xCenter - 680) / WORLD_WIDTH);
      const needed = [C - 1, C, C + 1];

      // Frustum / Viewport bounds in world coordinates:
      const xViewMin = -t.x / k;
      const xViewMax = (W - t.x) / k;

      for (const c of needed) {
        const slot = ((c % 3) + 3) % 3;
        if (currentCyclesRef.current[slot] !== c) {
          gCopiesRef.current[slot].attr('transform', `translate(${c * WORLD_WIDTH}, 0)`);
          currentCyclesRef.current[slot] = c;
        }
        const copyMin = c * WORLD_WIDTH - 766;
        const copyMax = c * WORLD_WIDTH + 2125;
        const isVisible = copyMax + 200 >= xViewMin && copyMin - 200 <= xViewMax;
        gCopiesRef.current[slot].style('display', isVisible ? null : 'none');
      }
    };

    // Cull offscreen world copies immediately at initial view
    lastZoomTierRef.current = '';
    applyTransform(d3.zoomIdentity);

    // Zoom behavior with infinite horizontal wrapping & viewport culling
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.35, 25])
      .translateExtent([
        [-Infinity, -H * 1.5],
        [Infinity, H * 2.5],
      ])
      .wheelDelta((event) => {
        // Calibrated smooth stepping: eliminates wheel event flooding on high-polling mice & trackpads
        return -event.deltaY * (event.deltaMode === 1 ? 0.05 : event.deltaMode ? 1 : 0.0018) * (event.ctrlKey ? 10 : 1);
      })
      .on('start', (event) => {
        if (event.sourceEvent && event.sourceEvent.type === 'wheel') {
          clearAllHover();
          hideTooltip();
        }
      })
      .on('zoom', (event) => {
        isZoomingRef.current = true;
        if (zoomEndTimeoutRef.current) {
          clearTimeout(zoomEndTimeoutRef.current);
          zoomEndTimeoutRef.current = null;
        }
        clearAllHover();
        hideTooltip();

        // Coalesce zoom renders via requestAnimationFrame for locked 60-120 FPS
        pendingTransformRef.current = event.transform;
        if (!rafZoomIdRef.current) {
          rafZoomIdRef.current = requestAnimationFrame(() => {
            if (pendingTransformRef.current) {
              applyTransform(pendingTransformRef.current);
              pendingTransformRef.current = null;
            }
            rafZoomIdRef.current = null;
          });
        }
      })
      .on('end', () => {
        if (rafZoomIdRef.current) {
          cancelAnimationFrame(rafZoomIdRef.current);
          rafZoomIdRef.current = null;
        }
        if (pendingTransformRef.current) {
          applyTransform(pendingTransformRef.current);
          pendingTransformRef.current = null;
        }
        if (isZoomingRef.current) {
          if (zoomEndTimeoutRef.current) {
            clearTimeout(zoomEndTimeoutRef.current);
          }
          zoomEndTimeoutRef.current = setTimeout(() => {
            isZoomingRef.current = false;
          }, 60);
        }
      });

    svg.call(zoom).on('dblclick.zoom', null);
    zoomBehaviorRef.current = zoom;

    svg.on('pointerleave', () => {
      clearAllHover();
      hideTooltip();
    });

    svg.on('click', (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target) return;
      if (
        target.closest('.prov, .cty, .hb, .island-beacon, .battle-marker, .naval-base, .fort-group, .fort-hitbox, .fort-node, .fort-line, .sea-lane, .city-marker')
      ) {
        return;
      }
      onClearSelection();
    });

    function handlePointerEnter(this: any, event: MouseEvent, d: any) {
      if (isZoomingRef.current) return;
      currentHoveredNode = this;

      const dAttr = d3.select(this).attr('d');
      if (dAttr) {
        svg.selectAll('.hov-overlay-path').attr('d', dAttr);
      }

      hoveredInfoRef.current = {
        node: this,
        data: d,
        clientX: event.clientX,
        clientY: event.clientY,
        step: currentStepRef.current,
      };

      const step = currentStepRef.current;
      const res = d.__res ? d.__res[step] : null;
      if (!res) {
        hideTooltip();
        return;
      }

      const meta = getOwnerMeta(res.o, step);
      const fac = res.fac || meta.f;

      positionTooltip(
        event.clientX,
        event.clientY,
        renderTerritoryTooltipHtml(d, res, meta, fac, step)
      );
    }

    function handlePointerMove(this: any, event: MouseEvent, d: any) {
      if (isZoomingRef.current) return;
      const step = currentStepRef.current;
      if (
        currentHoveredNode === this &&
        hoveredInfoRef.current &&
        hoveredInfoRef.current.step === step &&
        lastTooltipHtmlRef.current
      ) {
        hoveredInfoRef.current.clientX = event.clientX;
        hoveredInfoRef.current.clientY = event.clientY;
        moveTooltip(event.clientX, event.clientY);
        return;
      }

      if (currentHoveredNode !== this) {
        currentHoveredNode = this;
        const dAttr = d3.select(this).attr('d');
        if (dAttr) {
          svg.selectAll('.hov-overlay-path').attr('d', dAttr);
        }
      }

      hoveredInfoRef.current = {
        node: this,
        data: d,
        clientX: event.clientX,
        clientY: event.clientY,
        step,
      };

      const res = d.__res ? d.__res[step] : null;
      if (!res) {
        hideTooltip();
        return;
      }

      const meta = getOwnerMeta(res.o, step);
      const fac = res.fac || meta.f;

      positionTooltip(
        event.clientX,
        event.clientY,
        renderTerritoryTooltipHtml(d, res, meta, fac, step)
      );
    }

    function handlePointerLeave(this: any) {
      if (currentHoveredNode === this) {
        clearAllHover();
      }
      hideTooltip();
    }

    function handleFeatureClick(this: any, event: MouseEvent, d: any) {
      event.stopPropagation();
      tacticalAudio.playClick();
      onSelectFeature(d);
    }

    function showTooltip(event: MouseEvent, html: string) {
      positionTooltip(event.clientX, event.clientY, html);
    }

    return () => {
      borderCancelled = true;
      if (rafZoomIdRef.current) {
        cancelAnimationFrame(rafZoomIdRef.current);
        rafZoomIdRef.current = null;
      }
      if (zoomEndTimeoutRef.current) {
        clearTimeout(zoomEndTimeoutRef.current);
      }
    };
  }, [provFeatures, hbFeatures, cntrFeatures, hbMode]);

  // Update fills smoothly & toggle battle markers when currentStep changes
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);

    // Update sovereign vs internal borders immediately for the new timeline step
    updateStateBordersPath(currentStep);
    // Update multi-stage Aral Sea hydrography dynamically across all Steps 0..50
    svg.selectAll<SVGPathElement, any>('.hydrography-aral-stage').attr('display', function (d) {
      return d && currentStep >= d.minStepInclusive && currentStep <= d.maxStepInclusive ? 'inline' : 'none';
    });

    // Audio chime on step transition
    tacticalAudio.playRadarPing();

    // Batch fill/stroke updates in a single pass; CSS handles smooth color fade on GPU without 9k D3 per-frame JS tweens
    svg
      .selectAll<SVGPathElement, any>('.prov, .cty, .hb')
      .attr('fill', function (d) {
        return fillFor(d, currentStep);
      })
      .attr('stroke', function (d) {
        return seamStrokeFor(d, currentStep);
      });

    // Update island beacon colors across timeline steps
    svg
      .selectAll<SVGCircleElement, any>('.island-beacon-core')
      .attr('fill', function (d) {
        return fillFor(d, currentStep);
      });

    svg
      .selectAll<SVGCircleElement, any>('.island-beacon-halo')
      .attr('stroke', function (d) {
        const color = fillFor(d, currentStep);
        return color === '#1c2026' ? '#e8c979' : color;
      })
      .attr('fill', function (d) {
        const color = fillFor(d, currentStep);
        return color === '#1c2026' ? 'rgba(232, 201, 121, 0.25)' : color;
      });

    // Update battle markers visibility
    svg.selectAll<SVGGElement, any>('.battle-marker').each(function () {
      const el = d3.select(this);
      const isCurrent = el.classed(`battle-step-${currentStep}`);
      el.attr('display', isCurrent && layers.battles ? 'inline' : 'none');
    });

    // Update individual fortification line groups and fort nodes dynamically based on current step
    svg.selectAll<SVGGElement, any>('.fort-group').each(function (d: any) {
      const steps = d?.activeSteps || d?.fline?.activeSteps;
      if (steps) {
        const isAct = steps.includes(currentStep);
        d3.select(this).attr('display', isAct && layers.fortifications ? 'inline' : 'none');
      }
    });

    svg.selectAll<SVGGElement, any>('.fort-node').each(function (d: any) {
      const isAct = d?.activeSteps ? d.activeSteps.includes(currentStep) : true;
      d3.select(this).attr('display', isAct && layers.fortifications ? 'inline' : 'none');
    });

    // Update naval bases diamond strokes and fills dynamically based on controller in currentStep
    svg.selectAll<SVGGElement, any>('.naval-base').each(function (base: any) {
      if (base) {
        const dyn = getDynamicNavalBaseStatus(base, currentStep);
        d3.select(this)
          .select('rect')
          .attr('fill', dyn.fillColor)
          .attr('stroke', dyn.strokeColor);
      }
    });

    // Update sea lanes visibility, dashed patterns, and strokes dynamically
    svg.selectAll<SVGPathElement, any>('.sea-lane').each(function (d: any) {
      const lane = d?.lane;
      if (lane) {
        const dyn = getDynamicSeaLaneStatus(lane, currentStep);
        const isLaneActive = !lane.activeSteps || lane.activeSteps.includes(currentStep);
        d3.select(this)
          .attr('display', isLaneActive && layers.seaLanes ? 'inline' : 'none')
          .attr('stroke-width', dyn.isContested ? '0.95' : '0.8')
          .attr('stroke-dasharray', dyn.isContested ? '2.5 2' : '3 3')
          .attr('stroke', dyn.color || lane.color)
          .attr('stroke-opacity', dyn.isContested ? '0.5' : '0.35');
      }
    });

    // Update island beacon text labels for current step
    svg.selectAll<SVGTextElement, any>('.island-beacon-label').text((d: any) => {
      return getStrategicIslandLabel(d.id, currentStep) || d.properties?.NAME || d.id;
    });

    // Update city labels text & dynamic capital styling for current step
    svg.selectAll<SVGGElement, any>('.city-marker').each(function (city) {
      if (city) {
        const isCap = getCityIsCapital(city, currentStep);
        let cityName = '';
        for (let st = currentStep; st >= 0; st--) {
          if (city.historicalNames[`step${st}`]) {
            cityName = city.historicalNames[`step${st}`];
            break;
          }
        }
        if (!cityName) cityName = city.historicalNames.default || city.name;
        const { primary } = getCleanCityLabel(cityName, city.name);

        const sel = d3.select(this);
        sel.classed('city-capital', isCap).classed('city-minor', !isCap);
        sel.select('.city-hitbox').attr('r', isCap ? '3.5' : '2.5');
        sel.select('.city-dot')
          .classed('city-dot-capital', isCap)
          .classed('city-dot-minor', !isCap)
          .attr('r', isCap ? '0.85' : '0.55')
          .attr('fill', isCap ? '#e8c979' : '#cfd3d6');
        sel.select('text')
          .classed('city-label-capital', isCap)
          .classed('city-label-minor', !isCap)
          .attr('fill', isCap ? '#f0e6c8' : '#b0b8c0')
          .text(primary);
      }
    });

    // Real-time update: If mouse is currently hovering over a territory, update its tooltip to the new step immediately!
    if (hoveredInfoRef.current && tooltipRef.current && tooltipRef.current.style.display !== 'none') {
      const { data, clientX, clientY } = hoveredInfoRef.current;
      const res = data.__res ? data.__res[currentStep] : null;
      if (res) {
        const meta = getOwnerMeta(res.o, currentStep);
        const fac = res.fac || meta.f;
        const html = renderTerritoryTooltipHtml(data, res, meta, fac, currentStep);
        positionTooltip(clientX, clientY, html);
      } else {
        hideTooltip();
      }
    }
  }, [currentStep, fillFor, seamStrokeFor, updateStateBordersPath, layers.battles, layers.fortifications, layers.seaLanes, renderTerritoryTooltipHtml, positionTooltip, hideTooltip]);

  // Layer Visibility Updates across all synchronized world copies
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);

    svg.selectAll('.fortifications-layer').attr('display', layers.fortifications ? 'inline' : 'none');
    svg.selectAll<SVGGElement, any>('.fort-group').each(function (d: any) {
      const steps = d?.activeSteps || d?.fline?.activeSteps;
      if (steps) {
        const isAct = steps.includes(currentStep);
        d3.select(this).attr('display', isAct && layers.fortifications ? 'inline' : 'none');
      }
    });
    svg.selectAll<SVGGElement, any>('.fort-node').each(function (d: any) {
      const isAct = d?.activeSteps ? d.activeSteps.includes(currentStep) : true;
      d3.select(this).attr('display', isAct && layers.fortifications ? 'inline' : 'none');
    });

    svg.selectAll('.naval-bases-layer').attr('display', layers.navalBases ? 'inline' : 'none');

    svg.selectAll('.sea-lanes-layer').attr('display', layers.seaLanes ? 'inline' : 'none');
    svg.selectAll<SVGPathElement, any>('.sea-lane').each(function (d: any) {
      const lane = d?.lane;
      if (lane) {
        const isLaneActive = !lane.activeSteps || lane.activeSteps.includes(currentStep);
        d3.select(this).attr('display', isLaneActive && layers.seaLanes ? 'inline' : 'none');
      }
    });

    svg.selectAll('.city-labels-layer').attr('display', layers.cityLabels ? 'inline' : 'none');
    svg.selectAll('.island-beacons-layer').attr('display', layers.islandBeacons ? 'inline' : 'none');
    svg.selectAll('.island-beacon-label').attr('display', layers.cityLabels ? 'inline' : 'none');
    svg.selectAll('.battle-marker').attr('display', function () {
      const el = d3.select(this);
      const isCurrent = el.classed(`battle-step-${currentStep}`);
      return isCurrent && layers.battles ? 'inline' : 'none';
    });
  }, [layers, currentStep]);

  // Update selection highlight classes & overlay across all copies
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll('.prov.sel, .cty.sel, .hb.sel').classed('sel', false);
    svg.selectAll('.island-beacon').classed('sel-beacon', false);

    if (selectedFeature) {
      const selTarget = svg
        .selectAll<SVGPathElement, any>('.prov, .cty, .hb')
        .filter((d) => isSameFeature(d, selectedFeature));

      selTarget.classed('sel', true);

      svg
        .selectAll<SVGGElement, any>('.island-beacon')
        .filter((d) => isSameFeature(d, selectedFeature))
        .classed('sel-beacon', true);

      const firstNode = selTarget.node();
      const dAttr = firstNode ? d3.select(firstNode).attr('d') : null;
      if (dAttr) {
        svg.selectAll('.sel-overlay-path').attr('d', dAttr);
      }
    } else {
      svg.selectAll('.sel-overlay-path').attr('d', null);
    }

    svg.selectAll<SVGGElement, any>('.fort-group').classed('fort-selected', (d) => Boolean(selectedFortification && d?.fline?.id === selectedFortification.id));
    svg.selectAll<SVGGElement, any>('.fort-node').classed('fort-node-selected', (d) => Boolean(selectedFortification && d?.parentLine?.id === selectedFortification.id));
    if (selectedFortification) {
      svg.selectAll<SVGGElement, any>(`.fort-group-${selectedFortification.id}`).raise();
    }
  }, [selectedFeature, selectedFortification]);

  // Programmatic focus coords with seamless nearest-cycle wrapping
  useEffect(() => {
    if (!focusCoords || !svgRef.current || !zoomBehaviorRef.current || !projectionRef.current) return;
    const pt = projectionRef.current(focusCoords.coords);
    if (!pt || isNaN(pt[0]) || isNaN(pt[1])) return;

    const k = focusCoords.zoom;
    // Calculate nearest cycle to current camera center to avoid spinning around the world
    const currentTransform = d3.zoomTransform(svgRef.current);
    const xCam = (W / 2 - currentTransform.x) / (currentTransform.k || 1);
    const n = Math.round((xCam - pt[0]) / WORLD_WIDTH);
    const targetX = pt[0] + n * WORLD_WIDTH;

    const tx = W / 2 - k * targetX;
    const ty = H / 2 - k * pt[1];

    d3.select(svgRef.current)
      .transition()
      .duration(950)
      .ease(d3.easeCubicOut)
      .call(zoomBehaviorRef.current.transform, d3.zoomIdentity.translate(tx, ty).scale(k));
  }, [focusCoords]);

  // Zoom handlers
  const zoomIn = () => {
    tacticalAudio.playClick();
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.scaleBy, 1.6);
  };

  const zoomOut = () => {
    tacticalAudio.playClick();
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.scaleBy, 1 / 1.6);
  };

  const resetView = () => {
    tacticalAudio.playClick();
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current)
      .transition()
      .duration(850)
      .ease(d3.easeCubicOut)
      .call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
  };

  const zoomToBox = (
    coords: [number, number][] | [number, number],
    kTarget: number,
    preferredCycle?: number
  ) => {
    tacticalAudio.playClick();
    if (!svgRef.current || !zoomBehaviorRef.current || !projectionRef.current) return;

    let pt: [number, number];
    if (typeof coords[0] === 'number') {
      pt = projectionRef.current(coords as [number, number]) as [number, number];
    } else {
      pt = pathGeneratorRef.current?.centroid({
        type: 'Feature',
        geometry: { type: 'Polygon', coordinates: [coords] },
      } as any) as [number, number];
    }
    if (!pt || isNaN(pt[0]) || isNaN(pt[1])) return;

    let targetX = pt[0];
    if (preferredCycle !== undefined) {
      targetX = pt[0] + preferredCycle * WORLD_WIDTH;
    } else {
      const currentTransform = d3.zoomTransform(svgRef.current);
      const xCam = (W / 2 - currentTransform.x) / (currentTransform.k || 1);
      const n = Math.round((xCam - targetX) / WORLD_WIDTH);
      targetX += n * WORLD_WIDTH;
    }

    const k = kTarget;
    const tx = W / 2 - k * targetX;
    const ty = H / 2 - k * pt[1];
    d3.select(svgRef.current)
      .transition()
      .duration(950)
      .ease(d3.easeCubicOut)
      .call(zoomBehaviorRef.current.transform, d3.zoomIdentity.translate(tx, ty).scale(k));
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0c1826]">
      <svg
        ref={svgRef}
        id="map"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block cursor-grab active:cursor-grabbing"
      />

      {/* Floating Tactical Tooltip */}
      <div
        ref={tooltipRef}
        id="tooltip"
        className="fixed z-50 pointer-events-none hidden min-w-[220px] max-w-[340px] p-3 tactical-panel text-xs text-[#cfd3d6] shadow-2xl backdrop-blur-md"
      />

      {/* Preset Zoom & Strategic Theater Presets */}
      <div
        id="zoomctl"
        style={{ position: 'absolute' }}
        className="absolute right-3.5 bottom-[148px] sm:bottom-[156px] z-30 flex flex-col gap-1 pointer-events-auto"
      >
        <button
          onClick={zoomIn}
          title="Ingrandisci mappa (+)"
          className="w-9 h-9 font-oswald text-base text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md active:scale-95"
        >
          +
        </button>
        <button
          onClick={zoomOut}
          title="Riduci mappa (−)"
          className="w-9 h-9 font-oswald text-base text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md active:scale-95"
        >
          −
        </button>

        {/* Theater Presets */}
        <button
          onClick={() =>
            zoomToBox(
              [
                [-5, 42],
                [25, 42],
                [25, 58],
                [-5, 58],
                [-5, 42],
              ],
              2.2
            )
          }
          title="Teatro Europa Centrale (Maginot, Sigfrido, Polonia)"
          className="w-9 h-9 font-oswald text-[11px] tracking-wider text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          EUR
        </button>

        <button
          onClick={() =>
            zoomToBox(
              [
                [75, 10],
                [145, 10],
                [145, 50],
                [75, 50],
                [75, 10],
              ],
              1.2
            )
          }
          title="Teatro Asia & Fronte Pacifico (Cina, Giappone, Manciukuò)"
          className="w-9 h-9 font-oswald text-[10px] tracking-wider text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          ASIA
        </button>

        <button
          onClick={() => zoomToBox([-157, 10], 1.75, 1)}
          title="Teatro Pacifico & Hawaii (Pearl Harbor, Hawaii, Polinesia Francese)"
          className="w-9 h-9 font-oswald text-[10px] tracking-wider text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          PAC
        </button>

        <button
          onClick={() => zoomToBox([70, -2], 1.85, 0)}
          title="Teatro Oceano Indiano & Isole (Maldive, Seychelles, Mauritius)"
          className="w-9 h-9 font-oswald text-[10px] tracking-wider text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          IND
        </button>

        <button
          onClick={() =>
            zoomToBox(
              [
                [5, 0],
                [50, 0],
                [50, 45],
                [5, 45],
                [5, 0],
              ],
              1.85
            )
          }
          title="Teatro Mediterraneo & AOI (Italia, Grecia, Egitto, Corno d'Africa)"
          className="w-9 h-9 font-oswald text-[11px] tracking-wider text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          MED
        </button>

        <button
          onClick={() =>
            zoomToBox(
              [
                [-10, 34],
                [5, 34],
                [5, 44.5],
                [-10, 44.5],
                [-10, 34],
              ],
              2.2
            )
          }
          title="Teatro Guerra Civile Spagnola & Marocco"
          className="w-9 h-9 font-oswald text-[11px] tracking-wider text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          ESP
        </button>

        <button
          onClick={resetView}
          title="Vista Globale (Reset)"
          className="w-9 h-9 font-oswald text-base text-[#e8c979] bg-gradient-to-b from-[#1b1f23] to-[#101316] border border-[#6a5a2f] hover:border-[#c9a557] hover:text-white transition-all shadow-md"
        >
          ⌂
        </button>
      </div>
    </div>
  );
};
