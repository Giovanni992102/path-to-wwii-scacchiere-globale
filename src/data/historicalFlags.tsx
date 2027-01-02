import React, { useSyncExternalStore } from 'react';
import {
  hydrateFlagSvgOutput,
  subscribeFlagHydration,
  getFlagHydrationVersion,
} from './flags/remoteFlagHydrator';

import { GER_FLAG_DATA_URL } from './flags/gerFlag';

import { ITA_FLAG_DATA_URL } from './flags/itaFlag';

import { BOL_FLAG_DATA_URL } from './flags/bolFlag';

import { URU_FLAG_DATA_URL } from './flags/uruFlag';

import { VIC_FLAG_DATA_URL } from './flags/vicFlag';

import { CUB_FLAG_DATA_URL } from './flags/cubFlag';

import { HND_FLAG_DATA_URL } from './flags/hndFlag';

import { GTM_FLAG_DATA_URL } from './flags/gtmFlag';

import { SLV_FLAG_DATA_URL } from './flags/slvFlag';

import { NIC_FLAG_DATA_URL } from './flags/nicFlag';

import { CRI_FLAG_DATA_URL } from './flags/criFlag';

import { PAN_FLAG_DATA_URL } from './flags/panFlag';

import { POL_FLAG_DATA_URL } from './flags/polFlag';

import { LUX_FLAG_DATA_URL } from './flags/luxFlag';

import { ECU_FLAG_DATA_URL } from './flags/ecuFlag';

import { POR_FLAG_DATA_URL } from './flags/porFlag';

import { SPR_FLAG_DATA_URL } from './flags/sprFlag';

import { SPA_FLAG_DATA_URL } from './flags/spaFlag';

import { AUS_FLAG_DATA_URL } from './flags/ausFlag';

import { YUG_FLAG_DATA_URL } from './flags/yugFlag';

import { DFJ_FLAG_DATA_URL } from './flags/dfjFlag';

import { FNRJ_FLAG_DATA_URL } from './flags/fnrjFlag';

import { TLT_FLAG_DATA_URL } from './flags/tltFlag';
import { SAAR_FLAG_DATA_URL } from './flags/saarFlag';

import { HUN_FLAG_DATA_URL } from './flags/hunFlag';

import { ROM_FLAG_DATA_URL } from './flags/romFlag';

import { BUL_FLAG_DATA_URL } from './flags/bulFlag';

import { HAI_FLAG_DATA_URL } from './flags/haiFlag';

import { DOM_FLAG_DATA_URL } from './flags/domFlag';

import { MEX_FLAG_DATA_URL } from './flags/mexFlag';

import { CAN_FLAG_DATA_URL } from './flags/canFlag';

import { NEP_FLAG_DATA_URL } from './flags/nepFlag';

import { ETH_FLAG_DATA_URL } from './flags/ethFlag';

import { TIB_FLAG_DATA_URL } from './flags/tibFlag';

import { BHU_FLAG_DATA_URL } from './flags/bhuFlag';

import { XIN_FLAG_DATA_URL } from './flags/xinFlag';

import { IND_FLAG_DATA_URL } from './flags/indFlag';

import { GRE_FLAG_DATA_URL } from './flags/greFlag';

import { MEJ_FLAG_DATA_URL } from './flags/mejFlag';

import { CCP_FLAG_DATA_URL } from './flags/ccpFlag';

import { PHL_FLAG_DATA_URL } from './flags/phlFlag';

import { TUV_FLAG_DATA_URL } from './flags/tuvFlag';

import { LBR_FLAG_DATA_URL } from './flags/lbrFlag';

import { IRN_FLAG_DATA_URL } from './flags/irnFlag';

import { CHI_FLAG_DATA_URL } from './flags/chiFlag';

import { AFG_FLAG_DATA_URL } from './flags/afgFlag';

import { BRA_FLAG_DATA_URL } from './flags/braFlag';

import { PRU_FLAG_DATA_URL } from './flags/pruFlag';

import { MON_FLAG_DATA_URL } from './flags/monFlag';

import { SLO_FLAG_DATA_URL } from './flags/sloFlag';

import { SMR_FLAG_DATA_URL } from './flags/smrFlag';

import { VAT_FLAG_DATA_URL } from './flags/vatFlag';

import { GIB_FLAG_DATA_URL } from './flags/gibFlag';

import { ALB_FLAG_DATA_URL } from './flags/albFlag';

import { SAU_FLAG_DATA_URL, SAU_1973_DATA_URL } from './flags/sauFlag';

import { YEM_FLAG_DATA_URL } from './flags/yemFlag';

import { AND_FLAG_DATA_URL } from './flags/andFlag';

import { LIE_FLAG_DATA_URL } from './flags/lieFlag';

import { WJ_CHI_FLAG_DATA_URL } from './flags/wjChiFlag';

import { TANGER_FLAG_DATA_URL } from './flags/tangerFlag';

import { DANZIG_FLAG_DATA_URL } from './flags/danzigFlag';

import { CRO_FLAG_DATA_URL } from './flags/croFlag';

import { RSI_FLAG_DATA_URL } from './flags/rsiFlag';

import { DRV_FLAG_DATA_URL } from './flags/drvFlag';

import { IDN_FLAG_DATA_URL } from './flags/idnFlag';

import { ACC_FLAG_DATA_URL } from './flags/accFlag';

import { POSTWAR_OFFICIAL_FLAGS } from './flags/postwarFlags';

import {
  MOZ_1975_DATA_URL,
  CPV_1975_DATA_URL,
  COM_1975_DATA_URL,
  STP_1975_DATA_URL,
  PNG_1975_DATA_URL,
  AGO_1975_DATA_URL,
  AGO_FNLA_1975_DATA_URL,
  AGO_UNITA_1975_DATA_URL,
  SUR_1975_DATA_URL,
  LAO_1975_DATA_URL,
  SVN_1975_DATA_URL,
  CAM_1975_DATA_URL,
  ETH_1975_DATA_URL,
  TLS_1975_DATA_URL,
  CMR_1975_DATA_URL,
  BEN_1975_DATA_URL,
  TKM_SSR_1974_DATA_URL,
} from './flags/flags1975';
import { SYC_1976_DATA_URL, RASD_1976_DATA_URL } from './flags/flags1976';
import {
  DJI_1977_DATA_URL,
  LBY_1977_DATA_URL,
  SYC_1977_DATA_URL,
  SPA_1977_DATA_URL,
  EPLF_1977_DATA_URL,
} from './flags/flags1977';
import {
  SLB_1978_DATA_URL,
  TVL_1978_DATA_URL,
  DMA_1978_DATA_URL,
  AFG_1978_DATA_URL,
  COM_1978_DATA_URL,
  GRE_1978_DATA_URL,
} from './flags/flags1978';
import {
  LCA_1979_DATA_URL,
  KIR_1979_DATA_URL,
  VCT_1979_DATA_URL,
  CAM_1979_DATA_URL,
  IRN_1979_DATA_URL,
} from './flags/flags1979';
import {
  ZWE_1980_DATA_URL,
  VUT_1980_DATA_URL,
  IRN_1980_DATA_URL,
  AFG_1980_DATA_URL,
  SYR_1980_DATA_URL,
  SOV_1980_DATA_URL,
  POL_1980_DATA_URL,
  FROLINAT_1966_DATA_URL,
} from './flags/flags1980';
import {
  BLZ_1981_DATA_URL,
  ATG_1981_DATA_URL,
  DMA_1981_DATA_URL,
  SPA_1981_DATA_URL,
  UK_JE_1981_DATA_URL,
} from './flags/flags1981';
import {
  UK_FK_1948_DATA_URL,
  GIB_1982_DATA_URL,
  LIE_1982_DATA_URL,
  BDI_1982_DATA_URL,
} from './flags/flags1982';
import { KNA_1983_DATA_URL, MOZ_1983_DATA_URL } from './flags/flags1983';
import {
  BRN_1984_DATA_URL,
  ROK_1984_DATA_URL,
  TRNC_1984_DATA_URL,
  BFA_1984_DATA_URL,
  EGY_1984_DATA_URL,
} from './flags/flags1984';
import {
  OMN_1985_DATA_URL,
  UK_GG_1985_DATA_URL,
  PHL_1985_DATA_URL,
  GL_1985_DATA_URL,
  VCT_1985_DATA_URL,
} from './flags/flags1985';
import {
  HAI_1986_DATA_URL,
  MHL_1986_DATA_URL,
  FSM_1986_DATA_URL,
  ABW_1986_DATA_URL,
  PHL_1986_DATA_URL,
  US_MNP_1986_DATA_URL,
} from './flags/flags1986';
import {
  LSO_1987_DATA_URL,
  ETH_1987_DATA_URL,
  AFG_1987_DATA_URL,
} from './flags/flags1987';
import {
  PSE_1988_DATA_URL,
  LTU_SSR_1988_DATA_URL,
  DMA_1988_DATA_URL,
} from './flags/flags1988';
import {
  CAM_1989_DATA_URL,
  ROM_1989_DATA_URL,
  POL_1989_DATA_URL,
} from './flags/flags1989';
import {
  IRN_1907_DATA_URL,
  KOR_1899_DATA_URL,
  JAP_RES_KOR_1905_DATA_URL,
  POR_1830_DATA_URL,
  MNE_1905_DATA_URL,
  BIH_1908_DATA_URL,
} from './flags/flags1909Dec';
import {
  NAM_1990_DATA_URL,
  YEM_1990_DATA_URL,
  BUL_1990_DATA_URL,
  DMA_1990_DATA_URL,
  CRO_1990_DATA_URL,
  EST_1990_DATA_URL,
  LVA_1990_DATA_URL,
  MDA_1990_DATA_URL,
  ARM_1990_DATA_URL,
  GEO_1990_DATA_URL,
} from './flags/flags1990';
import {
  IRQ_1991_DATA_URL,
  RUS_1991_DATA_URL,
  BLR_1991_DATA_URL,
  UKR_1991_DATA_URL,
  SVN_1991_DATA_URL,
  AZE_1991_DATA_URL,
  UZB_1991_DATA_URL,
  ETH_1991_DATA_URL,
  TJK_1991_DATA_URL,
  SML_1991_DATA_URL,
  RSK_1991_DATA_URL,
  ICH_1991_DATA_URL,
} from './flags/flags1991';
import {
  MNG_1992_DATA_URL,
  TKM_1992_DATA_URL,
  KGZ_1992_DATA_URL,
  ALB_1992_DATA_URL,
  FRY_1992_DATA_URL,
  BIH_1992_DATA_URL,
  KAZ_1992_DATA_URL,
  MKD_1992_DATA_URL,
  CPV_1992_DATA_URL,
  TJK_1992_DATA_URL,
  AFG_1992_DATA_URL,
  COM_1992_DATA_URL,
  SRPSKA_1992_DATA_URL,
  HERCEG_BOSNA_1992_DATA_URL,
  NKR_1992_DATA_URL,
  ABK_1992_DATA_URL,
  SOS_1992_DATA_URL,
} from './flags/flags1992';
import {
  CZE_1993_DATA_URL,
  SVK_1993_DATA_URL,
  ERI_1993_DATA_URL,
  CAM_1993_DATA_URL,
  RUS_1993_DATA_URL,
  APZB_1993_DATA_URL,
  AND_1993_DATA_URL,
} from './flags/flags1993';
import {
  BRA_1992_DATA_URL,
  PRK_1992_DATA_URL,
  PAR_1990_DATA_URL,
} from './flags/flags1992_audit';
import {
  SAF_1994_DATA_URL,
  PLW_1994_DATA_URL,
  AFG_TALIBAN_1994_DATA_URL,
} from './flags/flags1994';
import {
  BLR_1995_DATA_URL,
  MKD_1995_DATA_URL,
  ERI_1995_DATA_URL,
  TVL_1995_DATA_URL,
} from './flags/flags1995';
import {
  ETH_1996_DATA_URL,
  SYC_1996_DATA_URL,
  COM_1996_DATA_URL,
  SML_1996_DATA_URL,
} from './flags/flags1996';
import {
  TKM_1997_DATA_URL,
  COD_1997_DATA_URL,
  HKG_1997_DATA_URL,
  AFG_TALIBAN_1997_DATA_URL,
} from './flags/flags1997';
import {
  BIH_1998_DATA_URL,
  COM_ANJ_1998_DATA_URL,
} from './flags/flags1998';
import {
  MAC_1999_DATA_URL,
  UK_FK_1999_DATA_URL,
  UK_GS_1999_DATA_URL,
  TUN_1999_DATA_URL,
  JAP_1999_DATA_URL,
} from './flags/flags1999';
import {
  USA_45_DATA_URL,
  AST_1903_DATA_URL,
  NIC_1896_DATA_URL,
  BIH_1878_DATA_URL,
  CAM_1863_DATA_URL,
} from './flags/flags1907Dec';
import { IRN_1896_DATA_URL } from './flags/flags1906Dec';
import {
  CAPE_COL_1876_DATA_URL,
  NATAL_COL_1875_DATA_URL,
  TVL_COL_1904_DATA_URL,
  ORC_1904_DATA_URL,
} from './flags/flagsSouthAfricaPreUnion';

const FLAGS_1975_SVG: Record<string, { dataUrl: string; width: number; height: number }> = {
  MOZ_1975: { dataUrl: MOZ_1975_DATA_URL, width: 1023, height: 614 },
  CPV_1975: { dataUrl: CPV_1975_DATA_URL, width: 900, height: 600 },
  COM_1975: { dataUrl: COM_1975_DATA_URL, width: 840, height: 600 },
  STP_1975: { dataUrl: STP_1975_DATA_URL, width: 1200, height: 600 },
  PNG_1975: { dataUrl: PNG_1975_DATA_URL, width: 800, height: 600 },
  AGO_1975: { dataUrl: AGO_1975_DATA_URL, width: 900, height: 600 },
  AGO_FNLA_1975: { dataUrl: AGO_FNLA_1975_DATA_URL, width: 900, height: 600 },
  AGO_UNITA_1975: { dataUrl: AGO_UNITA_1975_DATA_URL, width: 1318, height: 791 },
  SUR_1975: { dataUrl: SUR_1975_DATA_URL, width: 900, height: 600 },
  LAO_1975: { dataUrl: LAO_1975_DATA_URL, width: 900, height: 600 },
  SVN_1975: { dataUrl: SVN_1975_DATA_URL, width: 900, height: 600 },
  CAM_1975: { dataUrl: CAM_1975_DATA_URL, width: 900, height: 600 },
  ETH_1975: { dataUrl: ETH_1975_DATA_URL, width: 900, height: 600 },
  TLS_1975: { dataUrl: TLS_1975_DATA_URL, width: 1200, height: 600 },
  SYC_1976: { dataUrl: SYC_1976_DATA_URL, width: 120, height: 60 },
  RASD_1976: { dataUrl: RASD_1976_DATA_URL, width: 600, height: 300 },
  DJI_1977: { dataUrl: DJI_1977_DATA_URL, width: 900, height: 600 },
  LBY_1977: { dataUrl: LBY_1977_DATA_URL, width: 1000, height: 500 },
  SYC_1977: { dataUrl: SYC_1977_DATA_URL, width: 600, height: 300 },
  SPA_1977: { dataUrl: SPA_1977_DATA_URL, width: 900, height: 600 },
  EPLF_1977: { dataUrl: EPLF_1977_DATA_URL, width: 1200, height: 800 },
  SLB_1978: { dataUrl: SLB_1978_DATA_URL, width: 1200, height: 600 },
  TVL_1978: { dataUrl: TVL_1978_DATA_URL, width: 1200, height: 600 },
  DMA_1978: { dataUrl: DMA_1978_DATA_URL, width: 1200, height: 600 },
  AFG_1978: { dataUrl: AFG_1978_DATA_URL, width: 1000, height: 500 },
  COM_1978: { dataUrl: COM_1978_DATA_URL, width: 1000, height: 600 },
  GRE_1978: { dataUrl: GRE_1978_DATA_URL, width: 600, height: 400 },
  LCA_1979: { dataUrl: LCA_1979_DATA_URL, width: 1200, height: 600 },
  KIR_1979: { dataUrl: KIR_1979_DATA_URL, width: 600, height: 300 },
  VCT_1979: { dataUrl: VCT_1979_DATA_URL, width: 1050, height: 600 },
  CAM_1979: { dataUrl: CAM_1979_DATA_URL, width: 900, height: 600 },
  IRN_1896: { dataUrl: IRN_1896_DATA_URL, width: 600, height: 450 },
  CAPE_COL_1876: { dataUrl: CAPE_COL_1876_DATA_URL, width: 1200, height: 600 },
  NATAL_COL_1875: { dataUrl: NATAL_COL_1875_DATA_URL, width: 1000, height: 500 },
  TVL_COL_1904: { dataUrl: TVL_COL_1904_DATA_URL, width: 1200, height: 600 },
  ORC_1904: { dataUrl: ORC_1904_DATA_URL, width: 950, height: 475 },
  IRN_1907: { dataUrl: IRN_1907_DATA_URL, width: 1800, height: 600 },
  KOR_1897: { dataUrl: KOR_1899_DATA_URL, width: 850.39, height: 566.93 },
  JAP_RES_KOR: { dataUrl: JAP_RES_KOR_1905_DATA_URL, width: 798, height: 532 },
  POR_1830: { dataUrl: POR_1830_DATA_URL, width: 2100, height: 1400 },
  MNE_1905: { dataUrl: MNE_1905_DATA_URL, width: 1350, height: 900 },
  BIH_1908: { dataUrl: BIH_1908_DATA_URL, width: 825, height: 450 },
  BIH_1878: { dataUrl: BIH_1878_DATA_URL, width: 1010, height: 549 },
  USA_45: { dataUrl: USA_45_DATA_URL, width: 1235, height: 650 },
  AST_1903: { dataUrl: AST_1903_DATA_URL, width: 1280, height: 640 },
  NIC_1896: { dataUrl: NIC_1896_DATA_URL, width: 1772, height: 1063 },
  CAM_1863: { dataUrl: CAM_1863_DATA_URL, width: 1000, height: 640 },
  IRN_1979: { dataUrl: IRN_1979_DATA_URL, width: 1050, height: 600 },
  SAU_1973: { dataUrl: SAU_1973_DATA_URL, width: 900, height: 600 },
  CMR_1975: { dataUrl: CMR_1975_DATA_URL, width: 900, height: 600 },
  BEN_1975: { dataUrl: BEN_1975_DATA_URL, width: 1500, height: 1000 },
  TKM_SSR_1974: { dataUrl: TKM_SSR_1974_DATA_URL, width: 1200, height: 600 },
  ZWE_1980: { dataUrl: ZWE_1980_DATA_URL, width: 1200, height: 600 },
  VUT_1980: { dataUrl: VUT_1980_DATA_URL, width: 600, height: 360 },
  IRN_1980: { dataUrl: IRN_1980_DATA_URL, width: 630, height: 360 },
  AFG_1980: { dataUrl: AFG_1980_DATA_URL, width: 1200, height: 600 },
  SYR_1980: { dataUrl: SYR_1980_DATA_URL, width: 900, height: 600 },
  SOV_1980: { dataUrl: SOV_1980_DATA_URL, width: 1200, height: 600 },
  POL_1980: { dataUrl: POL_1980_DATA_URL, width: 1280, height: 800 },
  FROLINAT_1966: { dataUrl: FROLINAT_1966_DATA_URL, width: 1400, height: 1000 },
  BLZ_1981: { dataUrl: BLZ_1981_DATA_URL, width: 900, height: 600 },
  ATG_1981: { dataUrl: ATG_1981_DATA_URL, width: 900, height: 600 },
  DMA_1981: { dataUrl: DMA_1981_DATA_URL, width: 1200, height: 600 },
  SPA_1981: { dataUrl: SPA_1981_DATA_URL, width: 750, height: 500 },
  UK_JE_1981: { dataUrl: UK_JE_1981_DATA_URL, width: 1000, height: 600 },
  UK_FK_1948: { dataUrl: UK_FK_1948_DATA_URL, width: 1200, height: 600 },
  GIB_1982: { dataUrl: GIB_1982_DATA_URL, width: 1000, height: 500 },
  LIE_1982: { dataUrl: LIE_1982_DATA_URL, width: 1000, height: 600 },
  BDI_1982: { dataUrl: BDI_1982_DATA_URL, width: 1000, height: 600 },
  KNA_1983: { dataUrl: KNA_1983_DATA_URL, width: 900, height: 600 },
  MOZ_1983: { dataUrl: MOZ_1983_DATA_URL, width: 900, height: 600 },
  BRN_1984: { dataUrl: BRN_1984_DATA_URL, width: 1440, height: 720 },
  ROK_1984: { dataUrl: ROK_1984_DATA_URL, width: 900, height: 600 },
  TRNC_1984: { dataUrl: TRNC_1984_DATA_URL, width: 900, height: 600 },
  BFA_1984: { dataUrl: BFA_1984_DATA_URL, width: 900, height: 600 },
  EGY_1984: { dataUrl: EGY_1984_DATA_URL, width: 900, height: 600 },
  OMN_1985: { dataUrl: OMN_1985_DATA_URL, width: 1050, height: 600 },
  UK_GG_1985: { dataUrl: UK_GG_1985_DATA_URL, width: 900, height: 600 },
  PHL_1985: { dataUrl: PHL_1985_DATA_URL, width: 1200, height: 600 },
  GL_1985: { dataUrl: GL_1985_DATA_URL, width: 900, height: 600 },
  VCT_1985: { dataUrl: VCT_1985_DATA_URL, width: 900, height: 600 },
  HAI_1986: { dataUrl: HAI_1986_DATA_URL, width: 1000, height: 600 },
  MHL_1986: { dataUrl: MHL_1986_DATA_URL, width: 1140, height: 600 },
  FSM_1986: { dataUrl: FSM_1986_DATA_URL, width: 760, height: 400 },
  ABW_1986: { dataUrl: ABW_1986_DATA_URL, width: 900, height: 600 },
  PHL_1986: { dataUrl: PHL_1986_DATA_URL, width: 1200, height: 600 },
  US_MNP_1986: { dataUrl: US_MNP_1986_DATA_URL, width: 1100, height: 550 },
  LSO_1987: { dataUrl: LSO_1987_DATA_URL, width: 900, height: 600 },
  ETH_1987: { dataUrl: ETH_1987_DATA_URL, width: 1200, height: 600 },
  AFG_1987: { dataUrl: AFG_1987_DATA_URL, width: 1200, height: 600 },
  PSE_1988: { dataUrl: PSE_1988_DATA_URL, width: 1200, height: 600 },
  LTU_SSR_1988: { dataUrl: LTU_SSR_1988_DATA_URL, width: 1200, height: 600 },
  DMA_1988: { dataUrl: DMA_1988_DATA_URL, width: 1200, height: 600 },
  CAM_1989: { dataUrl: CAM_1989_DATA_URL, width: 1800, height: 1200 },
  ROM_1989: { dataUrl: ROM_1989_DATA_URL, width: 600, height: 400 },
  POL_1989: { dataUrl: POL_1989_DATA_URL, width: 1280, height: 800 },
  NAM_1990: { dataUrl: NAM_1990_DATA_URL, width: 900, height: 600 },
  YEM_1990: { dataUrl: YEM_1990_DATA_URL, width: 900, height: 600 },
  BUL_1990: { dataUrl: BUL_1990_DATA_URL, width: 1000, height: 600 },
  DMA_1990: { dataUrl: DMA_1990_DATA_URL, width: 1200, height: 600 },
  CRO_1990: { dataUrl: CRO_1990_DATA_URL, width: 1200, height: 600 },
  EST_1990: { dataUrl: EST_1990_DATA_URL, width: 990, height: 630 },
  LVA_1990: { dataUrl: LVA_1990_DATA_URL, width: 1200, height: 600 },
  MDA_1990: { dataUrl: MDA_1990_DATA_URL, width: 1800, height: 900 },
  ARM_1990: { dataUrl: ARM_1990_DATA_URL, width: 1200, height: 600 },
  GEO_1990: { dataUrl: GEO_1990_DATA_URL, width: 1000, height: 600 },
  IRQ_1991: { dataUrl: IRQ_1991_DATA_URL, width: 900, height: 600 },
  RUS_1991: { dataUrl: RUS_1991_DATA_URL, width: 1200, height: 600 },
  BLR_1991: { dataUrl: BLR_1991_DATA_URL, width: 1200, height: 600 },
  UKR_1991: { dataUrl: UKR_1991_DATA_URL, width: 1200, height: 800 },
  SVN_1991: { dataUrl: SVN_1991_DATA_URL, width: 1200, height: 600 },
  AZE_1991: { dataUrl: AZE_1991_DATA_URL, width: 1200, height: 600 },
  UZB_1991: { dataUrl: UZB_1991_DATA_URL, width: 1000, height: 500 },
  ETH_1991: { dataUrl: ETH_1991_DATA_URL, width: 900, height: 450 },
  TJK_1991: { dataUrl: TJK_1991_DATA_URL, width: 1200, height: 600 },
  SML_1991: { dataUrl: SML_1991_DATA_URL, width: 2000, height: 1000 },
  RSK_1991: { dataUrl: RSK_1991_DATA_URL, width: 1200, height: 600 },
  ICH_1991: { dataUrl: ICH_1991_DATA_URL, width: 1100, height: 700 },
  MNG_1992: { dataUrl: MNG_1992_DATA_URL, width: 1200, height: 600 },
  TKM_1992: { dataUrl: TKM_1992_DATA_URL, width: 1200, height: 600 },
  KGZ_1992: { dataUrl: KGZ_1992_DATA_URL, width: 1000, height: 600 },
  ALB_1992: { dataUrl: ALB_1992_DATA_URL, width: 980, height: 700 },
  FRY_1992: { dataUrl: FRY_1992_DATA_URL, width: 1200, height: 600 },
  BIH_1992: { dataUrl: BIH_1992_DATA_URL, width: 1200, height: 600 },
  KAZ_1992: { dataUrl: KAZ_1992_DATA_URL, width: 1000, height: 500 },
  MKD_1992: { dataUrl: MKD_1992_DATA_URL, width: 600, height: 300 },
  CPV_1992: { dataUrl: CPV_1992_DATA_URL, width: 900, height: 600 },
  TJK_1992: { dataUrl: TJK_1992_DATA_URL, width: 512, height: 256 },
  AFG_1992: { dataUrl: AFG_1992_DATA_URL, width: 600, height: 300 },
  COM_1992: { dataUrl: COM_1992_DATA_URL, width: 1000, height: 600 },
  SRPSKA_1992: { dataUrl: SRPSKA_1992_DATA_URL, width: 1200, height: 600 },
  HERCEG_BOSNA_1992: { dataUrl: HERCEG_BOSNA_1992_DATA_URL, width: 2000, height: 1000 },
  NKR_1992: { dataUrl: NKR_1992_DATA_URL, width: 1200, height: 600 },
  ABK_1992: { dataUrl: ABK_1992_DATA_URL, width: 600, height: 300 },
  SOS_1992: { dataUrl: SOS_1992_DATA_URL, width: 1200, height: 600 },
  CZE_1993: { dataUrl: CZE_1993_DATA_URL, width: 900, height: 600 },
  SVK_1993: { dataUrl: SVK_1993_DATA_URL, width: 900, height: 600 },
  ERI_1993: { dataUrl: ERI_1993_DATA_URL, width: 900, height: 600 },
  CAM_1993: { dataUrl: CAM_1993_DATA_URL, width: 1000, height: 640 },
  RUS_1993: { dataUrl: RUS_1993_DATA_URL, width: 900, height: 600 },
  APZB_1993: { dataUrl: APZB_1993_DATA_URL, width: 1000, height: 500 },
  AND_1993: { dataUrl: AND_1993_DATA_URL, width: 1000, height: 700 },
  BRA_1992: { dataUrl: BRA_1992_DATA_URL, width: 1000, height: 700 },
  PRK_1992: { dataUrl: PRK_1992_DATA_URL, width: 1200, height: 600 },
  PAR_1990: { dataUrl: PAR_1990_DATA_URL, width: 1000, height: 540 },
  SAF_1994: { dataUrl: SAF_1994_DATA_URL, width: 900, height: 600 },
  PLW_1994: { dataUrl: PLW_1994_DATA_URL, width: 800, height: 500 },
  AFG_TALIBAN_1994: { dataUrl: AFG_TALIBAN_1994_DATA_URL, width: 900, height: 600 },
  BLR_1995: { dataUrl: BLR_1995_DATA_URL, width: 900, height: 450 },
  MKD_1995: { dataUrl: MKD_1995_DATA_URL, width: 1200, height: 600 },
  ERI_1995: { dataUrl: ERI_1995_DATA_URL, width: 1200, height: 600 },
  TVL_1995: { dataUrl: TVL_1995_DATA_URL, width: 1000, height: 500 },
  ETH_1996: { dataUrl: ETH_1996_DATA_URL, width: 1200, height: 600 },
  SYC_1996: { dataUrl: SYC_1996_DATA_URL, width: 1200, height: 600 },
  COM_1996: { dataUrl: COM_1996_DATA_URL, width: 1024, height: 768 },
  SML_1996: { dataUrl: SML_1996_DATA_URL, width: 1200, height: 600 },
  TKM_1997: { dataUrl: TKM_1997_DATA_URL, width: 1200, height: 600 },
  COD_1997: { dataUrl: COD_1997_DATA_URL, width: 900, height: 600 },
  HKG_1997: { dataUrl: HKG_1997_DATA_URL, width: 900, height: 600 },
  AFG_TALIBAN_1997: { dataUrl: AFG_TALIBAN_1997_DATA_URL, width: 1000, height: 500 },
  BIH_1998: { dataUrl: BIH_1998_DATA_URL, width: 800, height: 400 },
  COM_ANJ_1998: { dataUrl: COM_ANJ_1998_DATA_URL, width: 450, height: 300 },
  MAC_1999: { dataUrl: MAC_1999_DATA_URL, width: 900, height: 600 },
  UK_FK_1999: { dataUrl: UK_FK_1999_DATA_URL, width: 1200, height: 600 },
  UK_GS_1999: { dataUrl: UK_GS_1999_DATA_URL, width: 750, height: 375 },
  TUN_1999: { dataUrl: TUN_1999_DATA_URL, width: 1200, height: 800 },
  JAP_1999: { dataUrl: JAP_1999_DATA_URL, width: 900, height: 600 },
  EUS_1936: { dataUrl: EUS_1936_DATA_URL, width: 1000, height: 560 },
  ZSFSR_1936: { dataUrl: ZSFSR_1936_DATA_URL, width: 1200, height: 600 },
  CHI_PROV_1937: { dataUrl: CHI_PROV_1937_DATA_URL, width: 960, height: 600 },
  BOH_1939: { dataUrl: BOH_1939_DATA_URL, width: 900, height: 600 },
  WJ_CHI_1940: { dataUrl: WJ_CHI_1940_DATA_URL, width: 640, height: 587 },
  BUR_1943: { dataUrl: BUR_1943_DATA_URL, width: 2000, height: 1333 },
  AZAD_HIND_1943: { dataUrl: AZAD_HIND_1943_DATA_URL, width: 238, height: 217 },
  AZR_1945: { dataUrl: AZR_1945_FLAG_DATA_URL, width: 900, height: 600 },
  KAR_SSR_1940: { dataUrl: KAR_SSR_1940_DATA_URL, width: 600, height: 300 },
  SAAR_1920: { dataUrl: SAAR_1920_DATA_URL, width: 1200, height: 800 },
  GER_1933: { dataUrl: GER_1933_DATA_URL, width: 900, height: 600 },
  GRE_1924: { dataUrl: GRE_1924_DATA_URL, width: 900, height: 600 },
  FPG_1933: { dataUrl: FPG_1933_DATA_URL, width: 512, height: 341 },
  ETR_1933: { dataUrl: ETR_1933_DATA_URL, width: 900, height: 600 },
  SDN_1933: { dataUrl: SDN_1933_DATA_URL, width: 900, height: 600 },
  GER_WEIMAR: { dataUrl: GER_WEIMAR_DATA_URL, width: 900, height: 600 },
  SAU_1932: { dataUrl: SAU_1932_DATA_URL, width: 1000, height: 700 },
  CCP_CHI_1931: { dataUrl: CCP_CHI_1931_DATA_URL, width: 500, height: 360 },
  SAU_HEJAZ_NEJD: { dataUrl: SAU_HEJAZ_NEJD_DATA_URL, width: 1200, height: 720 },
  SYR_MANDATE_1925: { dataUrl: SYR_MANDATE_1925_DATA_URL, width: 900, height: 600 },
  BHR_1820: { dataUrl: BHR_1820_DATA_URL, width: 600, height: 200 },
  SPR_1785: { dataUrl: SPR_1785_DATA_URL, width: 1200, height: 800 },
  SENUSSI: { dataUrl: SENUSSI_DATA_URL, width: 450, height: 300 },
  CCP_CHI_1927: { dataUrl: CCP_CHI_1927_DATA_URL, width: 900, height: 600 },
  AFG_1929: { dataUrl: AFG_1929_DATA_URL, width: 900, height: 600 },
  UZB_SSR_1929: { dataUrl: UZB_SSR_1929_DATA_URL, width: 2133, height: 1067 },
  TJK_SSR_1929: { dataUrl: TJK_SSR_1929_DATA_URL, width: 1052, height: 526 },
  ARARAT_1927: { dataUrl: ARARAT_1927_DATA_URL, width: 900, height: 600 },
  VEN_1905: { dataUrl: VEN_1905_DATA_URL, width: 450, height: 300 },
  MON_1924: { dataUrl: MON_1924_DATA_URL, width: 900, height: 600 },
  TUV_1926: { dataUrl: TUV_1926_DATA_URL, width: 780, height: 390 },
  AFG_1928: { dataUrl: AFG_1928_DATA_URL, width: 600, height: 400 },
  UKR_SSR_1919: { dataUrl: UKR_SSR_1919_DATA_URL, width: 1920, height: 960 },
  UZB_SSR_1927: { dataUrl: UZB_SSR_1927_DATA_URL, width: 752, height: 381 },
  ALB_1928: { dataUrl: ALB_1928_DATA_URL, width: 750, height: 500 },
  BEIYANG_1912: { dataUrl: BEIYANG_1912_DATA_URL, width: 960, height: 600 },
  SAF_1912: { dataUrl: SAF_1912_DATA_URL, width: 800, height: 400 },
  ALB_1926: { dataUrl: ALB_1926_DATA_URL, width: 700, height: 500 },
  AFG_1926: { dataUrl: AFG_1926_DATA_URL, width: 1826, height: 1218 },
  POL_1919: { dataUrl: POL_1919_DATA_URL, width: 1280, height: 800 },
  JOR_1921: { dataUrl: JOR_1921_DATA_URL, width: 1200, height: 800 },
  ARARAT_MT_1927: { dataUrl: ARARAT_MT_1927_DATA_URL, width: 525, height: 300 },
  BLR_SSR_1919: { dataUrl: BLR_SSR_1919_DATA_URL, width: 300, height: 150 },
  UZB_SSR_1925: { dataUrl: UZB_SSR_1925_DATA_URL, width: 2133, height: 1067 },
  YEM_1923: { dataUrl: YEM_1923_DATA_URL, width: 600, height: 300 },
  RIF_1921: { dataUrl: RIF_1921_DATA_URL, width: 900, height: 600 },
  ASIR_1909: { dataUrl: ASIR_1909_DATA_URL, width: 433, height: 289 },
  NEJD_1921: { dataUrl: NEJD_1921_DATA_URL, width: 750, height: 500 },
  AFG_1921: { dataUrl: AFG_1921_DATA_URL, width: 600, height: 400 },
  ALB_1925: { dataUrl: ALB_1925_DATA_URL, width: 249, height: 249 },
  TUV_1921: { dataUrl: TUV_1921_DATA_URL, width: 780, height: 390 },
  TKM_SSR_1925: { dataUrl: TKM_SSR_1925_DATA_URL, width: 611, height: 364 },
  HEJAZ_1917: { dataUrl: HEJAZ_1917_DATA_URL, width: 1200, height: 800 },
  ALB_1920: { dataUrl: ALB_1920_DATA_URL, width: 750, height: 500 },
  RUS_SFSR_1918: { dataUrl: RUS_SFSR_1918_DATA_URL, width: 600, height: 300 },
  SOV_1923: { dataUrl: SOV_1923_DATA_URL, width: 600, height: 300 },
  FIUME_1920: { dataUrl: FIUME_1920_DATA_URL, width: 1023, height: 682 },
  GRE_1863: { dataUrl: GRE_1863_DATA_URL, width: 1200, height: 800 },
  MON_1921: { dataUrl: MON_1921_DATA_URL, width: 500, height: 300 },
  BUKHARA_1921: { dataUrl: BUKHARA_1921_DATA_URL, width: 600, height: 300 },
  KHOREZM_1923: { dataUrl: KHOREZM_1923_DATA_URL, width: 600, height: 300 },
  IRQ_1921: { dataUrl: IRQ_1921_DATA_URL, width: 600, height: 300 },
  ALB_1912: { dataUrl: ALB_1912_SVG_DATA_URI, width: 523, height: 349 },
  CRETE_1898: { dataUrl: CRETE_1898_SVG_DATA_URI, width: 1200, height: 800 },
  MAR_1666: { dataUrl: MAR_1666_SVG_DATA_URI, width: 900, height: 600 },
  QING_1889: { dataUrl: QING_1889_SVG_DATA_URI, width: 750, height: 500 },
  XINHAI_1911: { dataUrl: XINHAI_1911_SVG_DATA_URI, width: 1600, height: 1000 },
  USA_46: { dataUrl: USA_46_SVG_DATA_URI, width: 1235, height: 650 },
  SAF_1910: { dataUrl: SAF_1910_SVG_DATA_URI, width: 800, height: 400 },
  SIA_1855: { dataUrl: SIA_1855_SVG_DATA_URI, width: 900, height: 600 },
  SLV_1875: { dataUrl: SLV_1875_SVG_DATA_URI, width: 1116, height: 638 },
  NGA_NORTH_1900: { dataUrl: NGA_NORTH_1900_SVG_DATA_URI, width: 1200, height: 600 },
  NGA_SOUTH_1900: { dataUrl: NGA_SOUTH_1900_SVG_DATA_URI, width: 1200, height: 600 },
  EGY_1882: { dataUrl: EGY_1882_SVG_DATA_URI, width: 900, height: 600 },
  RUS_EMP_1896: { dataUrl: RUS_EMP_1896_SVG_DATA_URI, width: 900, height: 600 },
  EGY_1914: { dataUrl: EGY_1914_DATA_URL, width: 1200, height: 600 },
  MEMEL_1920: { dataUrl: MEMEL_1920_DATA_URL, width: 512, height: 341 },
  FER_1920: { dataUrl: FER_1920_DATA_URL, width: 900, height: 600 },
  LIT_CEN_1920: { dataUrl: LIT_CEN_1920_DATA_URL, width: 1280, height: 800 },
  GEO_SSR_1921: { dataUrl: GEO_SSR_1921_DATA_URL, width: 800, height: 400 },
  ARM_SSR_1920: { dataUrl: ARM_SSR_1920_DATA_URL, width: 2880, height: 1440 },
  AZE_SSR_1921: { dataUrl: AZE_SSR_1921_DATA_URL, width: 1200, height: 600 },
  PRIAMURYE_1921: { dataUrl: PRIAMURYE_1921_DATA_URL, width: 900, height: 600 },
  GEO_1918: { dataUrl: GEO_1918_DATA_URL, width: 1200, height: 600 },
  HAIL_1920: { dataUrl: HAIL_1920_DATA_URL, width: 725, height: 500 },
  GILAN_1920: { dataUrl: GILAN_1920_DATA_URL, width: 900, height: 600 },
  AZE_SSR_1920: { dataUrl: AZE_SSR_1920_DATA_URL, width: 2167, height: 1135 },
  CAN_1868: { dataUrl: CAN_1868_DATA_URL, width: 1200, height: 600 },
  AFG_1919: { dataUrl: AFG_1919_DATA_URL, width: 1500, height: 1000 },
  NEJD_1913: { dataUrl: NEJD_1913_DATA_URL, width: 600, height: 400 },
  LIE_1852: { dataUrl: LIE_1852_DATA_URL, width: 1000, height: 600 },
  KUW_1914: { dataUrl: KUW_1914_DATA_URL, width: 800, height: 400 },
  CZE_1918: { dataUrl: CZE_1918_DATA_URL, width: 900, height: 600 },
  FIN_1918: { dataUrl: FIN_1918_DATA_URL, width: 1800, height: 1100 },
  ARM_DR_1918: { dataUrl: ARM_DR_1918_DATA_URL, width: 648, height: 432 },
  AZE_DR_1918: { dataUrl: AZE_DR_1918_DATA_URL, width: 1200, height: 600 },
  BUKHARA_EMIR: { dataUrl: BUKHARA_EMIR_DATA_URL, width: 400, height: 272 },
  KHIVA_1917: { dataUrl: KHIVA_1917_DATA_URL, width: 512, height: 256 },
  ARAB_REVOLT_1917: { dataUrl: ARAB_REVOLT_1917_DATA_URL, width: 1200, height: 800 },
  ALB_1914: { dataUrl: ALB_1914_DATA_URL, width: 656, height: 469 },
  HUN_1919: { dataUrl: HUN_1919_DATA_URL, width: 1200, height: 600 },
  RUS_WHITE_1919: { dataUrl: PRIAMURYE_1921_DATA_URL, width: 900, height: 600 },
  GER_1871: { dataUrl: GER_1871_DATA_URL, width: 900, height: 600 },
  AFG_1901: { dataUrl: AFG_1901_DATA_URL, width: 2277, height: 1387 },
  HUN_1918: { dataUrl: HUN_1918_DATA_URL, width: 1200, height: 600 },
  POL_1918: { dataUrl: POL_1918_DATA_URL, width: 640, height: 400 },
  AUS_1918: { dataUrl: AUS_1918_DATA_URL, width: 900, height: 600 },
  ISL_1918: { dataUrl: ISL_1918_DATA_URL, width: 1250, height: 900 },
  UKR_UNR_1918: { dataUrl: UKR_UNR_1918_DATA_URL, width: 1200, height: 800 },
  ZUNR_1918: { dataUrl: ZUNR_1918_DATA_URL, width: 1200, height: 800 },
  MON_1911: { dataUrl: MON_1911_DATA_URL, width: 800, height: 480 },
  DON_1918: { dataUrl: DON_1918_DATA_URL, width: 1200, height: 750 },
  AHE_1869: { dataUrl: AHE_1869_DATA_URL, width: 648, height: 432 },
  HABSBURG_1804: { dataUrl: HABSBURG_1804_DATA_URL, width: 1200, height: 800 },
  AZE_1918_JUN: { dataUrl: AZE_1918_JUN_DATA_URL, width: 1200, height: 600 },
  SHS_1918: { dataUrl: SHS_1918_DATA_URL, width: 1200, height: 600 },
  SER_1882: { dataUrl: SER_1882_DATA_URL, width: 900, height: 600 },
  UKR_HETMAN_1918: { dataUrl: UKR_HETMAN_1918_DATA_URL, width: 1200, height: 800 },
  // MAR 1918 (Step 106) verbatim Wikimedia Commons SVGs
  SOV_1917: { dataUrl: SOV_1917_DATA_URI, width: 450, height: 300 },
  FIN_RED_1918: { dataUrl: FIN_RED_1918_DATA_URI, width: 450, height: 300 },
  FIN_1917: { dataUrl: FIN_1917_DATA_URI, width: 1800, height: 1100 },
  UKR_UNR_1918_MAR: { dataUrl: UKR_UNR_1918_MAR_DATA_URI, width: 1200, height: 800 },
  MDR_1918: { dataUrl: MDR_1918_DATA_URI, width: 600, height: 450 },
  LIT_VYTIS_1918: { dataUrl: LIT_VYTIS_1918_DATA_URI, width: 1000, height: 600 },
  TCDF_1918: { dataUrl: TCDF_1918_DATA_URI, width: 1200, height: 600 },
  BLR_BNR_1918: { dataUrl: BLR_1991_DATA_URL, width: 1200, height: 600 },
  // DIC 1917 (Step 107) verbatim Wikimedia Commons SVGs
  CRIMEA_PR_1917: { dataUrl: CRIMEA_PR_1917_RAW_DATA_URI, width: 900, height: 600 },
  ALASH_1917: { dataUrl: ALASH_1917_RAW_DATA_URI, width: 400, height: 225 },
  KOKAND_1917: { dataUrl: KOKAND_1917_RAW_DATA_URI, width: 450, height: 300 },
  // APR 1917 (Step 108) verbatim Wikimedia Commons SVGs
  SIA_1916: { dataUrl: SIA_1916_RAW_DATA_URI, width: 1500, height: 900 },
  RUS_PROV_1917: { dataUrl: RUS_PROV_1917_RAW_DATA_URI, width: 450, height: 300 },
  GRE_ND_1917: { dataUrl: GRE_ND_1917_RAW_DATA_URI, width: 900, height: 600 },
  // DIC 1916 (Step 109) verbatim Wikimedia Commons SVGs
  RUS_EMP_1914: { dataUrl: RUS_EMP_1914_RAW_DATA_URI, width: 900, height: 600 },
  HEJAZ_1916: { dataUrl: HEJAZ_1916_RAW_DATA_URI, width: 1000, height: 600 },
  KORCE_1916: { dataUrl: KORCE_1916_RAW_DATA_URI, width: 700, height: 500 },
  // AGO 1916 (Step 110) verbatim Wikimedia Commons SVGs
  MEX_1893: { dataUrl: MEX_1893_RAW_DATA_URI, width: 980, height: 560 },
  // DIC 1915 (Step 111) verbatim Wikimedia Commons SVGs
  EMP_CHINA_1915: { dataUrl: EMP_CHINA_1915_RAW_DATA_URI, width: 1000, height: 625 },
};

import {
  EMP_CHINA_1915_RAW_DATA_URI,
} from './dec1915Flags';

import {
  MEX_1893_RAW_DATA_URI,
} from './ago1916Flags';

import {
  SOV_1917_DATA_URI,
  FIN_RED_1918_DATA_URI,
  FIN_1917_DATA_URI,
  UKR_UNR_1918_MAR_DATA_URI,
  MDR_1918_DATA_URI,
  LIT_VYTIS_1918_DATA_URI,
  TCDF_1918_DATA_URI,
} from './mar1918Flags';
import {
  CRIMEA_PR_1917_RAW_DATA_URI,
  ALASH_1917_RAW_DATA_URI,
  KOKAND_1917_RAW_DATA_URI,
} from './dec1917Flags';
import {
  SIA_1916_RAW_DATA_URI,
  RUS_PROV_1917_RAW_DATA_URI,
  GRE_ND_1917_RAW_DATA_URI,
} from './apr1917Flags';
import {
  RUS_EMP_1914_RAW_DATA_URI,
  HEJAZ_1916_RAW_DATA_URI,
  KORCE_1916_RAW_DATA_URI,
} from './dec1916Flags';
import {
  SOV_1923_DATA_URL,
  FIUME_1920_DATA_URL,
  GRE_1863_DATA_URL,
  MON_1921_DATA_URL,
  BUKHARA_1921_DATA_URL,
  KHOREZM_1923_DATA_URL,
  IRQ_1921_DATA_URL,
} from './flags/flags1923Dec';
import {
  EGY_1914_DATA_URL,
  MEMEL_1920_DATA_URL,
} from './flags/flags1922Dec';
import {
  FER_1920_DATA_URL,
  LIT_CEN_1920_DATA_URL,
  GEO_SSR_1921_DATA_URL,
  ARM_SSR_1920_DATA_URL,
  AZE_SSR_1921_DATA_URL,
  PRIAMURYE_1921_DATA_URL,
} from './flags/flags1921Dec';
import {
  GEO_1918_DATA_URL,
  HAIL_1920_DATA_URL,
  GILAN_1920_DATA_URL,
  AZE_SSR_1920_DATA_URL,
  CAN_1868_DATA_URL,
  AFG_1919_DATA_URL,
  NEJD_1913_DATA_URL,
  LIE_1852_DATA_URL,
  KUW_1914_DATA_URL,
} from './flags/flags1920Dec';
import {
  CZE_1918_DATA_URL,
  FIN_1918_DATA_URL,
  ARM_DR_1918_DATA_URL,
  AZE_DR_1918_DATA_URL,
  BUKHARA_EMIR_DATA_URL,
  KHIVA_1917_DATA_URL,
  ARAB_REVOLT_1917_DATA_URL,
  ALB_1914_DATA_URL,
  HUN_1919_DATA_URL,
} from './flags/flags1919Dec';
import {
  GER_1871_DATA_URL,
  AFG_1901_DATA_URL,
  HUN_1918_DATA_URL,
  POL_1918_DATA_URL,
  AUS_1918_DATA_URL,
  ISL_1918_DATA_URL,
  UKR_UNR_1918_DATA_URL,
  ZUNR_1918_DATA_URL,
  MON_1911_DATA_URL,
  DON_1918_DATA_URL,
} from './flags/flags1918Dec';
import {
  AHE_1869_DATA_URL,
  HABSBURG_1804_DATA_URL,
  AZE_1918_JUN_DATA_URL,
  SHS_1918_DATA_URL,
  SER_1882_DATA_URL,
  UKR_HETMAN_1918_DATA_URL,
} from './flags/flags1918Oct';
import {
  HEJAZ_1917_DATA_URL,
  ALB_1920_DATA_URL,
  RUS_SFSR_1918_DATA_URL,
} from './flags/flags1924Dec';
import {
  RIF_1921_DATA_URL,
  ASIR_1909_DATA_URL,
  NEJD_1921_DATA_URL,
  AFG_1921_DATA_URL,
  ALB_1925_DATA_URL,
  TUV_1921_DATA_URL,
  TKM_SSR_1925_DATA_URL,
} from './flags/flags1925Dec';
import {
  BLR_SSR_1919_DATA_URL,
  UZB_SSR_1925_DATA_URL,
  YEM_1923_DATA_URL,
} from './flags/flags1926Dec';
import {
  BEIYANG_1912_DATA_URL,
  SAF_1912_DATA_URL,
  ALB_1926_DATA_URL,
  AFG_1926_DATA_URL,
  POL_1919_DATA_URL,
  JOR_1921_DATA_URL,
  ARARAT_MT_1927_DATA_URL,
} from './flags/flags1927Dec';
import {
  AFG_1928_DATA_URL,
  UKR_SSR_1919_DATA_URL,
  UZB_SSR_1927_DATA_URL,
  ALB_1928_DATA_URL,
} from './flags/flags1928Dec';
import {
  ARARAT_1927_DATA_URL,
  VEN_1905_DATA_URL,
  MON_1924_DATA_URL,
  TUV_1926_DATA_URL,
} from './flags/flags1929Dec';
import {
  SPR_1785_DATA_URL,
  SENUSSI_DATA_URL,
  CCP_CHI_1927_DATA_URL,
  AFG_1929_DATA_URL,
  UZB_SSR_1929_DATA_URL,
  TJK_SSR_1929_DATA_URL,
} from './flags/flags1930Dec';
import {
  CCP_CHI_1931_DATA_URL,
  SAU_HEJAZ_NEJD_DATA_URL,
  SYR_MANDATE_1925_DATA_URL,
  BHR_1820_DATA_URL,
} from './flags/flags1931Dec';
import { GER_WEIMAR_DATA_URL, SAU_1932_DATA_URL } from './flags/flags1932Dec';
import { FPG_1933_DATA_URL, ETR_1933_DATA_URL, SDN_1933_DATA_URL } from './flags/flags1933Dec';
import { SAAR_1920_DATA_URL, GER_1933_DATA_URL, GRE_1924_DATA_URL } from './flags/flags1934Dec';

import { EUS_1936_DATA_URL, ZSFSR_1936_DATA_URL } from './flags/flags1936Dec';
import { CHI_PROV_1937_DATA_URL } from './flags/flags1937Dec';
import { BOH_1939_DATA_URL } from './flags/flags1939Dec';
import { WJ_CHI_1940_DATA_URL, KAR_SSR_1940_DATA_URL } from './flags/flags1940Dec';
import { BUR_1943_DATA_URL, AZAD_HIND_1943_DATA_URL } from './flags/flags1943Dec';
import { AZR_1945_FLAG_DATA_URL, AZR_1945_FLAG_VIEWBOX } from './flags/flags1945Dec';
import { FLAGS_1936 } from './flags/flags1936';
import { EGY_1882_SVG_DATA_URI, RUS_EMP_1896_SVG_DATA_URI } from './jun1914Flags';
import { ALB_1912_SVG_DATA_URI, NGA_NORTH_1900_SVG_DATA_URI, NGA_SOUTH_1900_SVG_DATA_URI } from './dec1913Flags';
import { CRETE_1898_SVG_DATA_URI, MAR_1666_SVG_DATA_URI } from './dec1912Flags';
import {
  QING_1889_SVG_DATA_URI,
  XINHAI_1911_SVG_DATA_URI,
  USA_46_SVG_DATA_URI,
  SAF_1910_SVG_DATA_URI,
  SIA_1855_SVG_DATA_URI,
  SLV_1875_SVG_DATA_URI,
} from './dec1911Flags';
import { NGA_NORTH_1913_FIDS, NGA_SOUTH_1913_FIDS } from './dec1913Overrides';

import { canonicalizeOwnerCode } from './owners';
import { isIraqNajdNeutralZoneActive } from './saudiProvinces';
import { PNG_PROVINCES_META } from './papuaNewGuineaProvinces';
import { FRENCH_INDOCHINA_PROVINCES_META } from './frenchIndochinaProvinces';
import { UK_PROVINCES_META } from './ukProvinces';

import {

  resolveHistoricalFlag,

  getFlagMetadataForStep,

  type HistoricalFlagMetadata,

  STEP_CHRONOLOGICAL_DATES,

  validateFlagAgainstAnachronism,

  exportFlagPayloadJson,

} from './historicalFlagResolver';



export {

  resolveHistoricalFlag,

  getFlagMetadataForStep,

  type HistoricalFlagMetadata,

  STEP_CHRONOLOGICAL_DATES,

  validateFlagAgainstAnachronism,

  exportFlagPayloadJson,

};



/**

 * Historical Flags (1936-1940)

 * Ultra-high-fidelity SVG flags with historically accurate heraldry, emblems, and palettes.

 */



// Helper to wrap SVG in standard viewBox

function svgWrap(content: string, vb = '0 0 600 400', par = 'none'): string {

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vb}" width="100%" height="100%" preserveAspectRatio="${par}" class="flag-svg">${content}</svg>`;

}

function officialSvgFlag(key: string, extraTitle = '', par = 'none'): string {

  const asset = POSTWAR_OFFICIAL_FLAGS[key] || FLAGS_1975_SVG[key] || FLAGS_1936[key];

  if (!asset) return '';

  return svgWrap(

    `${extraTitle ? `<title>${extraTitle}</title>` : ''}<image href="${asset.dataUrl}" xlink:href="${asset.dataUrl}" width="${asset.width}" height="${asset.height}" preserveAspectRatio="${par}" />`,

    `0 0 ${asset.width} ${asset.height}`,

    par

  );

}



export const HISTORICAL_FLAGS: Record<string, (step?: number) => string> = {

  // SERENISSIMA REPUBBLICA DI SAN MARINO — Bandiera ufficiale fornita dall'utente (1024x768)

  SMR: () =>

    svgWrap(

      `<image href="${SMR_FLAG_DATA_URL}" xlink:href="${SMR_FLAG_DATA_URL}" width="1024" height="768" preserveAspectRatio="none" />`,

      '0 0 1024 768'

    ),



  // STATO DELLA CITTÀ DEL VATICANO — Bandiera ufficiale papale fornita dall'utente (1024x1024)

  VAT: () =>

    svgWrap(

      `<image href="${VAT_FLAG_DATA_URL}" xlink:href="${VAT_FLAG_DATA_URL}" width="1024" height="1024" preserveAspectRatio="none" />`,

      '0 0 1024 1024'

    ),



  // GIBILTERRA — Blue Ensign coloniale fino al 7 Nov 1982 · Bandiera Ufficiale del Castello e Chiave dall'8 Nov 1982

  GIB: (step?: number) =>

    typeof step === 'number' && step >= 59

      ? officialSvgFlag('GIB_1982', 'Gibilterra — Bandiera Ufficiale del Castello e Chiave (dal 8 Nov 1982)')

      : svgWrap(

          `<image href="${GIB_FLAG_DATA_URL}" xlink:href="${GIB_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,

          '0 0 1024 512'

        ),



  // PRINCIPATO D'ANDORRA — Bandiera storica pre-1993 (PNG) vs Costituzione 1993 / ONU (AND_1993)

  AND: (step?: number) =>
    step !== undefined && step >= 70
      ? officialSvgFlag('AND_1993', 'Principato di Andorra — Costituzione del 1993 / Membro ONU (28 Luglio 1993)')
      : svgWrap(

      `<image href="${AND_FLAG_DATA_URL}" xlink:href="${AND_FLAG_DATA_URL}" width="1024" height="716" preserveAspectRatio="none" />`,

      '0 0 1024 716'

    ),



  // PRINCIPATO DEL LIECHTENSTEIN (Fürstentum Liechtenstein) — Bicolore 1921-1937 (senza corona) vs 1937–1982 vs Dal 30 Giu 1982

  LIE: (step?: number) =>

    step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122

      ? officialSvgFlag('LIE_1852', 'Principato del Liechtenstein — Bande Verticali Rosso-Blu (1852 – 4 Ott 1921)')

      : typeof step === 'number' && step === 0

      ? officialSvgFlag('LIE_1921', 'Principato del Liechtenstein (Bicolore 1921–1937, senza corona)')

      : typeof step === 'number' && step >= 59

        ? officialSvgFlag('LIE_1982', 'Principato del Liechtenstein — Corona Principesca 1982 (dal 30 Giu 1982)')

        : svgWrap(

            `<image href="${LIE_FLAG_DATA_URL}" xlink:href="${LIE_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

            '0 0 1024 614'

          ),



  // PRINCIPATO DI MONACO — Bandiera bicolore rossa e bianca dei Grimaldi (proporzioni ufficiali 4:5 Wikimedia Commons)

  MCO: () => officialSvgFlag('MCO_1881', 'Principato di Monaco (Proporzioni ufficiali 4:5)'),



  // REGNO D'ITALIA (1861-1946) — Bandiera ufficiale fornita dall'utente

  ITA: (s: number = 0) =>

    (s >= 19 && s < 77) || s === 85

      ? svgWrap(

          '<path fill="#ce1126" d="M0 0h900v600H0"/><path fill="#fff" d="M0 0h600v600H0"/><path fill="#007a5e" d="M0 0h300v600H0"/>',

          '0 0 900 600'

        )

      : svgWrap(

          `<image href="${ITA_FLAG_DATA_URL}" xlink:href="${ITA_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

          '0 0 1024 682'

        ),

  // REICH TEDESCO (1935-1945) & CONSIGLIO DI CONTROLLO ALLEATO (Step 18+ C-Pennant fornito dall'utente)

  GER: (s: number = 0) => {

    if (s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113 || s === 114 || s === 115 || s === 116 || s === 117 || s === 118 || s === 119 || s === 120 || s === 121 || s === 122) {
      return officialSvgFlag('GER_1871', 'Impero Tedesco — Tricolore Imperiale Nero-Bianco-Rosso (1871 – 10 Ago 1919 · NO Repubblica / NO Weimar!)');
    }

    if (s === 89 || s === 90 || s === 91 || s === 92 || s === 93 || s === 94 || s === 95 || s === 96 || s === 97 || s === 98 || s === 99 || s === 100 || s === 101 || s === 102) {

      return officialSvgFlag('GER_WEIMAR', 'Repubblica di Weimar — Tricolore Nero-Rosso-Oro (1919 – 11 Mar 1933)');

    }

    if (s >= 18) {

      return svgWrap(

        `<image href="${ACC_FLAG_DATA_URL}" xlink:href="${ACC_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

        '0 0 1024 682'

      );

    }

    return svgWrap(

      `<image href="${GER_FLAG_DATA_URL}" xlink:href="${GER_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

      '0 0 1024 614'

    );

  },



  ACC: () =>

    svgWrap(

      `<image href="${ACC_FLAG_DATA_URL}" xlink:href="${ACC_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

      '0 0 1024 682'

    ),



  // REPUBBLICA DEMOCRATICA DEL VIETNAM (Việt Minh / Hồ Chí Minh — 1945–1955 stella larga -> 30 Novembre 1955 stella geometrica a bordi dritti Flag_of_Vietnam.svg)
  VIE: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 32) {
      return officialSvgFlag('VIE_1955', 'Repubblica Democratica del Vietnam (Riforma Stella 30 Novembre 1955)');
    }
    return svgWrap(
      `<image href="${DRV_FLAG_DATA_URL}" xlink:href="${DRV_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },

  DRV: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 32) {
      return officialSvgFlag('VIE_1955', 'Repubblica Democratica del Vietnam (Riforma Stella 30 Novembre 1955)');
    }
    return svgWrap(
      `<image href="${DRV_FLAG_DATA_URL}" xlink:href="${DRV_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },



  // REPUBBLICA D'INDONESIA (Sukarno / Hatta — Proclamazione 17 Agosto 1945, bandiera fornita dall'utente)

  IDN: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 24) {
      // 27 Dicembre 1949: Stati Uniti d'Indonesia (Republik Indonesia Serikat - RIS) — file ufficiale Wikimedia Commons Flag_of_Indonesia.svg
      return officialSvgFlag('RIS_1949');
    }
    return svgWrap(
      `<image href="${IDN_FLAG_DATA_URL}" xlink:href="${IDN_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },



  // GOVERNO MILITARE ALLEATO (Allied Military Government — Venezia Giulia & Pola a s=18 / Territorio Libero di Trieste a s>=19)

  AMG: (s: number = 0) =>

    s >= 19

      ? svgWrap(

          `<image href="${TLT_FLAG_DATA_URL}" xlink:href="${TLT_FLAG_DATA_URL}" width="638" height="424" preserveAspectRatio="none" />`,

          '0 0 638 424'

        )

      : svgWrap(`

          <rect width="600" height="400" fill="#0c2340"/>

          <circle cx="300" cy="200" r="140" fill="#ffffff" opacity="0.15"/>

          <text x="300" y="225" font-family="Arial, Helvetica, sans-serif" font-size="95" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="4">AMG</text>

          <text x="300" y="280" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="bold" fill="#e0e6ed" text-anchor="middle" letter-spacing="2">VENEZIA GIULIA</text>

        `),



  // UNIONE SOVIETICA (1936–1955: Costituzione 1936; dal 19 ago 1955 / Step >= 32: Statuto 19 agosto 1955)

  SOV: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if (s === 106 || s === 107) {
      return officialSvgFlag('SOV_1917', 'RSFS Russa — Drappo Rosso Rivoluzionario Semplice (Pre-Decreto РСФСР 14 Apr 1918!)');
    }

    if (s === 100 || s === 101 || s === 102 || s === 103 || s === 104 || s === 105) {
      return officialSvgFlag('RUS_SFSR_1918', 'RSFS Russa — Bandiera Costituzione 1918–1925 (URSS Non Ancora Fondata!)');
    }

    if (s === 99) {
      return officialSvgFlag('RUS_SFSR_1918', 'URSS (30 Dic 1922 — Nessuna Bandiera Federale Ancora Adottata · Vessillo RSFS Russa 1918–1925)');
    }

    if (s === 98) {
      return officialSvgFlag('SOV_1923', 'Unione Sovietica — Bandiera Ufficiale 12 Nov 1923 – 18 Apr 1924');
    }

    if (s >= 57) {

      return officialSvgFlag('SOV_1980', 'Unione Sovietica (Statuto del 15 agosto 1980)');

    }

    if (s >= 32) {

      return officialSvgFlag('SOV_1955', 'Unione Sovietica (Statuto del 19 agosto 1955)');

    }

    if (s >= 1) {

      return officialSvgFlag('SOV_1936', 'Unione Sovietica (Costituzione 1936)');

    }

    return officialSvgFlag('SOV_1924', 'Unione Sovietica (Costituzione 1924 — fino al 5 Dic 1936)');

  },

  SOV_1923: () => officialSvgFlag('SOV_1923', 'Unione Sovietica — Bandiera Ufficiale 12 Nov 1923 – 18 Apr 1924'),
  SOV_1924: () => officialSvgFlag('SOV_1924', 'Unione Sovietica (Costituzione 1924 — fino al 5 Dic 1936)'),

  SOV_1936: () => officialSvgFlag('SOV_1936', 'Unione Sovietica (Costituzione 1936)'),

  SOV_1955: () => officialSvgFlag('SOV_1955', 'Unione Sovietica (Statuto del 19 agosto 1955)'),

  SOV_1980: () => officialSvgFlag('SOV_1980', 'Unione Sovietica (Statuto del 15 agosto 1980)'),



  // REGNO UNITO / IMPERO BRITANNICO — Union Jack

  UK: () =>

    svgWrap(`

      <rect width="600" height="400" fill="#012169"/>

      <!-- Sant'Andrea & San Patrizio -->

      <line x1="0" y1="0" x2="600" y2="400" stroke="#ffffff" stroke-width="80"/>

      <line x1="600" y1="0" x2="0" y2="400" stroke="#ffffff" stroke-width="80"/>

      <line x1="0" y1="0" x2="600" y2="400" stroke="#c8102e" stroke-width="26"/>

      <line x1="600" y1="0" x2="0" y2="400" stroke="#c8102e" stroke-width="26"/>

      <!-- San Giorgio -->

      <rect x="250" width="100" height="400" fill="#ffffff"/>

      <rect y="150" width="600" height="100" fill="#ffffff"/>

      <rect x="270" width="60" height="400" fill="#c8102e"/>

      <rect y="170" width="600" height="60" fill="#c8102e"/>

    `),



  // STATI UNITI D'AMERICA — Bandiera a 48 Stelle (1912–3 Lug 1959) · 49 Stelle (4 Lug 1959–3 Lug 1960) · 50 Stelle (dal 4 Lug 1960)

  USA: (step?: number) => {
    const s = step ?? 0;
    if (s === 121 || s === 122) {
      return officialSvgFlag('USA_45', "Stati Uniti d'America — Bandiera a 45 Stelle (4 Lug 1896 – 3 Lug 1908 · Oklahoma 46° Stato 16 Nov 1907, 46ª stella solo 4 Lug 1908!)");
    }
    if (s === 117 || s === 118 || s === 119 || s === 120) {
      return officialSvgFlag('USA_46', "Stati Uniti d'America — Bandiera a 46 Stelle (4 Lug 1908 – 3 Lug 1912 · NM & AZ ancora Territori!)");
    }
    if (s >= 37 && s < 77) {
      return officialSvgFlag('USA_50_1960', "Stati Uniti d'America — Bandiera a 50 Stelle (4 Luglio 1960+)");
    }
    if (s >= 36 && s < 77) {
      return officialSvgFlag(
        'USA_49_1959',
        "Stati Uniti d'America — Bandiera a 49 Stelle (4 Lug 1959 – 3 Lug 1960 · EO 10834 50 Stelle promulgato 21 Ago 1959)"
      );
    }
    return officialSvgFlag('USA_48', "Stati Uniti d'America — Bandiera a 48 Stelle (4 Luglio 1912 – 3 Luglio 1959)");
  },



  // REPUBBLICA FRANCESE — Terza Repubblica (1870–Giu 1940), Francia Combattente / CFLN (Nov 1942–Ago 1944), GPRF & Quarta/Quinta Repubblica (dal 26 Ago 1944)
  FRA: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 11 && s <= 15) {
      return officialSvgFlag('FFL_1940', 'Francia Combattente / CFLN — Algeri (8 Nov 1942 – 25 Ago 1944 · Croix de Lorraine)');
    }
    return officialSvgFlag('FRA_1870', 'Repubblica Francese (Tricolore 1870–1940 / 1944–1976)');
  },
  FRA_FIGHTING_CFLN: () => officialSvgFlag('FFL_1940', 'Francia Combattente / CFLN (Croix de Lorraine, Nov 1942 – Ago 1944)'),

  // STATO FRANCESE / VICHY (1940-1944) — Bandiera ufficiale fornita dall'utente (1024x682)

  VIC: () =>

    svgWrap(

      `<image href="${VIC_FLAG_DATA_URL}" xlink:href="${VIC_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

      '0 0 1024 682'

    ),



  // FRANCIA LIBERA (AFRICA / DE GAULLE, 1940-1944) — File ufficiale Wikimedia Commons con Croce di Lorena (dal 26 ago 1944 GPRF Tricolore repubblicano)

  FFL_AEF: (step?: number) => {
    const s = typeof step === 'number' ? step : 7;
    if (s >= 16) {
      return officialSvgFlag('FRA_1870', 'GPRF / Repubblica Francese');
    }
    return officialSvgFlag('FFL_1940', 'Francia Libera — Forces Françaises Libres (Croix de Lorraine · 1940–1944)');
  },



  // IMPERO DEL GIAPPONE — Hinomaru / Sole Nascente

  JAP: (s) =>

    s !== undefined && s >= 76

      ? officialSvgFlag('JAP_1999', 'Giappone (Nisshōki — Legge 13 Agosto 1999, 2:3 centrato)')

      : s !== undefined && s >= 29

      ? officialSvgFlag('JAP_1952')

      : officialSvgFlag('JAP_1870', 'Impero del Giappone (Hinomaru 1870–1999)'),



  // POLONIA — Seconda Repubblica (1928-1944 Aquila Incoronata) vs Dopoguerra / PRL (1945-1980 vermiglio vs 31 Gen 1980-30 Dic 1989 cremisi) vs Repubblica di Polonia (31 Dic 1989 Aquila Incoronata)
  POL: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113) {
      return officialSvgFlag('POL_1918', 'Polonia — Consiglio di Reggenza / Commissione di Liquidazione (Bicolore Bianco-Rosso · 1918–1919)');
    }
    if (s === 94 || s === 95 || s === 96 || s === 97 || s === 98 || s === 99 || s === 100 || s === 101 || s === 102) {
      return officialSvgFlag('POL_1919', 'Seconda Repubblica di Polonia — Bandiera Statale 1919–1928 (Pre-28 Mar 1928)');
    }
    if (s >= 66) {
      return officialSvgFlag('POL_1989', 'Repubblica di Polonia — Rzeczpospolita Polska (Emendamento 29/31 Dic 1989 · Aquila Bianca Coronata)');
    }
    if (s >= 57) {
      return officialSvgFlag('POL_1980', 'Repubblica Popolare Polacca (Legge 31 Gennaio 1980 · Rosso Cremisi)');
    }
    if (s >= 17) {
      return officialSvgFlag('POL_1945');
    }
    return svgWrap(
      `<title>Seconda Repubblica di Polonia (1928–1944)</title><image href="${POL_FLAG_DATA_URL}" xlink:href="${POL_FLAG_DATA_URL}" width="1280" height="800" preserveAspectRatio="none" />`,
      '0 0 1280 800'
    );
  },
  POL_1989: () => officialSvgFlag('POL_1989', 'Repubblica di Polonia — Rzeczpospolita Polska (31 Dic 1989 · Aquila Bianca Coronata)'),



  // REPUBBLICA DI CINA (GUOMINDANG / NAZIONALISTA) — Bandiera ufficiale fornita dall'utente (1024x682)

  CHI: (step?: number) =>
    step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107
      ? officialSvgFlag('BEIYANG_1912', 'Governo di Canton (Protezione Costituzionale — Bandiera a Cinque Colori pre-5 Mag 1921)')
      : svgWrap(

      `<image href="${CHI_FLAG_DATA_URL}" xlink:href="${CHI_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

      '0 0 1024 682'

    ),



  // REPUBBLICA SOVIETICA CINESE / PARTITO COMUNISTA CINESE (中華蘇維埃共和國 / MAO ZEDONG — YAN'AN)

  CCP_CHI: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 91 || s === 92 || s === 93 || s === 94) {
      // 31 Dicembre 1930: Base rurale dello Jiangxi (Prima Campagna di Accerchiamento · NO Repubblica Sovietica Cinese di Ruijin fino al 7 Nov 1931!)
      return officialSvgFlag('CCP_CHI_1927', 'Partito Comunista Cinese / Armata Rossa — Base Rurale dello Jiangxi (Pre-Ruijin 7 Nov 1931)');
    }
    if (s === 90) {
      // 7 Novembre 1931: I Congresso Nazionale dei Soviet a Ruijin — Bandiera Rossa con Emblema Centrale (globo, falce e martello, spighe, stella)
      return officialSvgFlag('CCP_CHI_1931', 'Repubblica Sovietica Cinese — Bandiera del I Congresso (Ruijin, 7 Nov 1931)');
    }
    if (s >= 24) {
      // 1° Ottobre 1949: Repubblica Popolare Cinese (Bandiera Rossa a Cinque Stelle) — file ufficiale Wikimedia Commons Flag_of_the_People's_Republic_of_China.svg
      return officialSvgFlag('PRC_1949');
    }
    return svgWrap(
      `<image href="${CCP_FLAG_DATA_URL}" xlink:href="${CCP_FLAG_DATA_URL}" width="1024" height="737" preserveAspectRatio="none" />`,
      '0 0 1024 737'
    );
  },



  // MANCIUKUÒ (IMPERO DEL MANCHUKUO) — Giallo imperiale con 4 colori

  MAN: () => officialSvgFlag('MAN_1932', 'Impero del Grande Manciukuò (1932–1945)'),



  // MENGJIANG (GOVERNO MILITARE MONGOLO MAG 1936–NOV 1937 -> GOVERNO AUTONOMO DEL MENGJIANG)

  MEJ: (step?: number) =>

    typeof step === 'number' && (step === 0 || step === 77 || step === 78 || step === 79)

      ? officialSvgFlag('MEJ_1936', 'Governo Militare Mongolo / Comitato Unito del Mengjiang (12 Mag 1936 – 31 Ago 1939)')

      : svgWrap(

          `<image href="${MEJ_FLAG_DATA_URL}" xlink:href="${MEJ_FLAG_DATA_URL}" width="1024" height="683" preserveAspectRatio="none" />`,

          '0 0 1024 683'

        ),

  MEJ_1936: () => officialSvgFlag('MEJ_1936', 'Governo Militare Mongolo / Comitato Unito del Mengjiang (12 Mag 1936 – 31 Ago 1939)'),

  CHI_PROV: () =>
    officialSvgFlag(
      'CHI_PROV_1937',
      'Governo Provvisorio della Repubblica di Cina (Pechino, 14 Dic 1937 – 30 Mar 1940 · Bandiera a Cinque Colori)'
    ),

  CHI_PROV_1937: () =>
    officialSvgFlag(
      'CHI_PROV_1937',
      'Governo Provvisorio della Repubblica di Cina (Pechino, 14 Dic 1937 – 30 Mar 1940 · Bandiera a Cinque Colori)'
    ),

  EAST_HEBEI: () =>
    officialSvgFlag(
      'CHI_PROV_1937',
      "Consiglio / Governo Autonomo dell'Hebei Orientale (Tongzhou, 25 Nov 1935 – 1° Feb 1938 · Bandiera a Cinque Colori 1912–1928)"
    ),

  BOH_1939: () =>
    officialSvgFlag(
      'BOH_1939',
      'Protettorato di Boemia e Moravia — Tricolore ufficiale (16 Mar 1939 – Mag 1945 · Reich Tedesco)'
    ),



  // GOVERNI COLLABORAZIONISTI IN CINA (GOVERNO PROVVISORIO DI PECHINO / GOVERNO RIFORMATO DI NANCHINO / WANG JINGWEI)

  // Bandiera ufficiale dei Cinque Colori / Cinque Razze sotto una sola Unione (Wǔzú gōnghé qí - 五族共和旗)

  WJ_CHI: (step?: number) =>
    step === 83
      ? HISTORICAL_FLAGS['CHI'](83)
      : typeof step === 'number' && (step === 81 || step === 82 || (step >= 6 && step <= 13))
        ? officialSvgFlag(
            'WJ_CHI_1940',
            'Governo Nazionale Riorganizzato della Repubblica di Cina — Wang Jingwei (Nanchino, 30 Mar 1940 – 1943 · Pennone giallo)'
          )
      : svgWrap(
          `<image href="${WJ_CHI_FLAG_DATA_URL}" xlink:href="${WJ_CHI_FLAG_DATA_URL}" width="1024" height="716" preserveAspectRatio="none" />`,
          '0 0 1024 716'
        ),

  WJ_CHI_1940: () =>
    officialSvgFlag(
      'WJ_CHI_1940',
      'Governo Nazionale Riorganizzato della Repubblica di Cina — Wang Jingwei (Nanchino, 30 Mar 1940 – 1943 · Pennone giallo)'
    ),

  KAR_SSR_1940: () =>
    officialSvgFlag(
      'KAR_SSR_1940',
      'RSS Carelo-Finlandese (URSS, 31 Mar 1940 – 1953 · Bandiera rossa con iscrizione bilingue cirillico-finlandese)'
    ),



  // SINKIANG / XINJIANG (SHENG SHICAI) — Stella a sei punte dorata su campo rosso (Sei Grandi Politiche)

  XIN: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 94 || s === 95 || s === 96 || s === 97 || s === 98 || s === 99 || s === 100 || s === 101 || s === 102 || s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113 || s === 114 || s === 115 || s === 116 || s === 117 || s === 118 || s === 119 || s === 120 || s === 121 || s === 122) {
      return officialSvgFlag('BEIYANG_1912', 'Xinjiang — Governatore Yang Zengxin (Bandiera a Cinque Colori · Pre-Lug 1928)');
    }
    return svgWrap(

      `<image href="${XIN_FLAG_DATA_URL}" xlink:href="${XIN_FLAG_DATA_URL}" width="600" height="400" preserveAspectRatio="none" />`,

      '0 0 600 400'

    );
  },

  // SCENARIO 31 DICEMBRE 1933 — FUJIAN (FPG), 1ª REPUBBLICA TURKESTAN ORIENTALE (ETR_1933), LETICIA (SDN_LETICIA)
  FPG_1933: () =>
    officialSvgFlag('FPG_1933', 'Repubblica Popolare del Fujian — Bicolore Rosso–Blu con Stella Gialla (20 Nov 1933 – Gen 1934)'),
  FPG: () =>
    officialSvgFlag('FPG_1933', 'Repubblica Popolare del Fujian — Bicolore Rosso–Blu con Stella Gialla (20 Nov 1933 – Gen 1934)'),
  ETR_1933: () =>
    officialSvgFlag('ETR_1933', 'Prima Repubblica del Turkestan Orientale — Kökbayraq Azzurro Cielo (Kashgar · 12 Nov 1933 – Feb 1934)'),
  SDN_LETICIA: () =>
    officialSvgFlag('SDN_1933', 'Società delle Nazioni — Commissione Amministrativa di Leticia (23 Giu 1933 – 19 Giu 1934)'),
  SDN_1933: () =>
    officialSvgFlag('SDN_1933', 'Società delle Nazioni — Emblema Ufficiale (1933–1941)'),
  // SECONDA REPUBBLICA DEL TURKESTAN ORIENTALE (1944-1949) — Mezzaluna e stella bianca su campo verde
  ETR: () =>
    svgWrap(
      `<defs><mask id="etrCrescent"><rect width="600" height="400" fill="black"/><circle cx="240" cy="200" r="100" fill="white"/><circle cx="265" cy="200" r="80" fill="black"/></mask></defs>` +
        `<rect width="600" height="400" fill="#0d7a3e"/>` +
        `<rect width="600" height="400" fill="#ffffff" mask="url(#etrCrescent)"/>` +
        `<polygon points="365,155 376,188 411,188 383,209 393,242 365,222 337,242 347,209 319,188 354,188" fill="#ffffff"/>`,
      '0 0 600 400'
    ),



  // SECONDA REPUBBLICA SPAGNOLA (1931-1939) — Bandiera ufficiale tricolore con stemma murario

  SPR: (step?: number) =>
    step === 91 || step === 92 || step === 93 || step === 94 || step === 95 || step === 96 || step === 97 || step === 98 || step === 99 || step === 100 || step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
      ? officialSvgFlag('SPR_1785', 'Regno di Spagna — Bandiera Reale Rosso-Giallo-Rosso (Alfonso XIII, fino al 13 Apr 1931)')
      : svgWrap(

      `<image href="${SPR_FLAG_DATA_URL}" xlink:href="${SPR_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

      '0 0 1024 614'

    ),



  // STATO SPAGNOLO / SPAGNA FRANCHISTA (1938-1945 vs Decreto 11 Ottobre 1945 ufficiale Wikimedia Commons)

  SPA: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if (s === 77 || s === 78) {

      return officialSvgFlag('SPA_1936', 'Spagna Nazionalista — Bando Nacional (29 Ago 1936 – 1° Feb 1938)');

    }

    if (s >= 58) {

      return officialSvgFlag('SPA_1981', 'Regno di Spagna — Stemma Costituzionale Legge 33/1981 (dal 19 Dicembre 1981)');

    }

    if (s >= 54) {

      return officialSvgFlag('SPA_1977', 'Regno di Spagna — Aquila di San Giovanni Transitoria (21 Gennaio 1977 – 18 Dicembre 1981)');

    }

    if (s >= 19) {

      return officialSvgFlag('SPA_1945');

    }

    return svgWrap(

      `<image href="${SPA_FLAG_DATA_URL}" xlink:href="${SPA_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

      '0 0 1024 682'

    );

  },



  // REGNO DI JUGOSLAVIA — Bandiera ufficiale tricolore / DFJ Partigiana (Step >= 16) / FNRJ Socialista (Step >= 19)

  YUG: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if ((s >= 19 && s < 77) || s === 84 || s === 85) {

      return svgWrap(

        `<image href="${FNRJ_FLAG_DATA_URL}" xlink:href="${FNRJ_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,

        '0 0 1024 512'

      );

    }

    const isDfj = s >= 16;

    const url = isDfj ? DFJ_FLAG_DATA_URL : YUG_FLAG_DATA_URL;

    const viewBox = isDfj ? '0 0 1024 512' : '0 0 1024 682';

    const h = isDfj ? 512 : 682;

    return svgWrap(

      `<image href="${url}" xlink:href="${url}" width="1024" height="${h}" preserveAspectRatio="none" />`,

      viewBox

    );

  },



  // JUGOSLAVIA PARTIGIANA / DEMOKRATSKA FEDERATIVNA (1943-1945) & FNRJ / JUGOSLAVIA SOCIALISTA (Step >= 19)

  DFJ: (s: number = 0) =>

    (s >= 19 && s < 77) || s === 84 || s === 85

      ? svgWrap(

          `<image href="${FNRJ_FLAG_DATA_URL}" xlink:href="${FNRJ_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,

          '0 0 1024 512'

        )

      : svgWrap(

          `<image href="${DFJ_FLAG_DATA_URL}" xlink:href="${DFJ_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,

          '0 0 1024 512'

        ),



  // CECOSLOVACCHIA

  CZE: (step?: number) =>
    step === 102 || step === 103 || step === 104 || step === 105
      ? officialSvgFlag('CZE_1918', 'Repubblica Cecoslovacca — Bicolore Boemo Bianco-Rosso (1918 – 29 Mar 1920 · NO Triangolo Blu)')
      : officialSvgFlag('CZE_1920', 'Repubblica Cecoslovacca (1920–1992)'),



  // PRIMA REPUBBLICA SLOVACCA (1939-1945) — Bandiera ufficiale fornita dall'utente

  SLO: () =>

    svgWrap(

      `<image href="${SLO_FLAG_DATA_URL}" xlink:href="${SLO_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

      '0 0 1024 682'

    ),



  // UNGHERIA — Regno d'Ungheria (fino al 31 gen 1946) -> Stemma Kossuth (1946-1949) -> Stemma Rákosi (1949-ott 1956) -> Tricolore senza stemma Rákosi (da ott-nov 1956)
  HUN: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 103) {
      return officialSvgFlag('HUN_1918', 'Repubblica Popolare d’Ungheria — Governo Mihály Károlyi (16 Nov 1918 – 20 Mar 1919)');
    }
    if (s === 102) {
      return officialSvgFlag('HUN_1919', 'Ungheria — Governo Provvisorio Károly Huszár (Tricolore senza Stemma · Pre-Reggenza Horthy)');
    }
    if (s >= 33 && s < 77) {
      // 23 Ottobre / Novembre 1956: Tricolore ungherese privo dello stemma Rákosi (Wikimedia Commons Flag_of_Hungary.svg)
      return officialSvgFlag('HUN_1956', "Repubblica Popolare Ungherese (Tricolore post-Rivoluzione d'Ottobre 1956 — Senza stemma Rákosi)");
    }
    if (s >= 24 && s < 77) {
      // 20 Agosto 1949: Repubblica Popolare Ungherese — File ufficiale Wikimedia Commons Flag_of_Hungary_(1949-1956).svg (Stemma di Rákosi)
      return officialSvgFlag('HUN_1949');
    }
    if ((s >= 19 && s < 77) || s === 85) {
      // 1 Febbraio 1946 – 19 Agosto 1949: Seconda Repubblica Ungherese — File ufficiale Wikimedia Commons con Stemma di Kossuth
      return officialSvgFlag('HUN_1946');
    }
    return svgWrap(
      `<image href="${HUN_FLAG_DATA_URL}" xlink:href="${HUN_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,
      '0 0 1024 512'
    );
  },

  // REGNO DI ROMANIA (fino al 29 dic 1947) -> RPR -> RSR (21 ago 1965 – 26 dic 1989) -> Tricolore privo di stemma (27 Dic 1989 — Step >= 66)
  ROM: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 66 && s < 77) {
      return officialSvgFlag('ROM_1989', 'Romania — FSN Post-Ceaușescu (Decreto 27 Dicembre 1989 · Tricolore privo di stemma comunista)');
    }
    if (s >= 42 && s < 77) {
      // Costituzione RSR del 21 Agosto 1965: Repubblica Socialista di Romania (Wikimedia Commons Flag_of_Romania_(1965–1989).svg)
      return officialSvgFlag('ROM_1965', 'Repubblica Socialista di Romania — RSR (Costituzione 21 Agosto 1965)');
    }
    if (s >= 29 && s < 77) {
      // Costituzione RPR del 24 Settembre 1952: Tricolore romeno con stemma socialista del 1948 sormontato dalla stella rossa a cinque punte bordata d'oro (Wikimedia Commons Flag_of_Romania_(1952–1965).svg)
      return officialSvgFlag('ROM_1952');
    }
    if (s >= 21 && s < 77) {
      // Costituzione RPR del 13 Aprile 1948: Tricolore romeno con emblema RPR (Wikimedia Commons Flag_of_Romania_(1948–1952).svg)
      return officialSvgFlag('ROM_1948');
    }
    if (s >= 20 && s < 77) {
      // 30 Dicembre 1947 – 8 Gennaio 1948: Tricolore romeno ufficiale senza stemma reale (Wikimedia Commons Flag_of_Romania.svg)
      return officialSvgFlag('ROM_1947');
    }
    return svgWrap(
      `<image href="${ROM_FLAG_DATA_URL}" xlink:href="${ROM_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },
  ROM_1965: () => officialSvgFlag('ROM_1965', 'Repubblica Socialista di Romania — RSR (Costituzione 21 Agosto 1965)'),
  ROM_1989: () => officialSvgFlag('ROM_1989', 'Romania — FSN Post-Ceaușescu (Decreto 27 Dicembre 1989 · Tricolore senza stemma)'),

  // ZARATO DI BULGARIA, REPUBBLICA POPOLARE (1947–1990) & REPUBBLICA DI BULGARIA (27 Nov 1990+)
  BUL: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 67 && s < 77) {
      return officialSvgFlag('BUL_1990', 'Repubblica di Bulgaria — Tricolore privo dello stemma NRB (27 Novembre 1990+)');
    }
    if (s >= 48 && s < 77) {
      return officialSvgFlag('BUL_1971', 'Repubblica Popolare di Bulgaria (Costituzione 18 Maggio 1971 · Nastro 681–1944)');
    }
    if (s >= 44 && s < 77) {
      // Revisione dello stemma NRB del 1967–1971 (Wikimedia Commons Flag_of_Bulgaria_(1967–1971).svg)
      return officialSvgFlag('BUL_1967', 'Repubblica Popolare di Bulgaria (Revisione Araldica 1967–1971)');
    }
    if (s >= 20 && s < 77) {
      // Costituzione Dimitrov del 4 Dicembre 1947 (Art. 96): File ufficiale Wikimedia Commons NRB
      return officialSvgFlag('BUL_1947');
    }
    return svgWrap(
      `<image href="${BUL_FLAG_DATA_URL}" xlink:href="${BUL_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,
      '0 0 1024 614'
    );
  },
  BUL_1967: () => officialSvgFlag('BUL_1967', 'Repubblica Popolare di Bulgaria (Revisione Araldica 1967–1971)'),
  BUL_1971: () => officialSvgFlag('BUL_1971', 'Repubblica Popolare di Bulgaria (Costituzione 18 Maggio 1971 · Nastro 681–1944)'),

  // FINLANDIA — Bandiera di Stato ufficiale con stemma del leone (Wikimedia Commons)
  FIN: (step?: number) =>
    step === 106 || step === 107
      ? officialSvgFlag('FIN_1917', 'Finlandia — Bandiera Rossa con Leone d’Oro (Dic 1917 – 28 Mag 1918 · NO Croce Blu!)')
      : step === 102 || step === 103 || step === 104 || step === 105
      ? officialSvgFlag('FIN_1918', 'Finlandia — Bandiera Nazionale Azzurra (29 Mag 1918 – 17 Feb 1920)')
      : officialSvgFlag('FIN_STATE'),

  // REGNO DI GRECIA (1935–1970) · SECONDA REPUBBLICA ELLENICA (step 87/88/89, senza corona) & GIUNTA (1970–1978)
  GRE: (step?: number) => {
    if (step === 98 || step === 99 || step === 100 || step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122) {
      return officialSvgFlag('GRE_1863', 'Regno di Grecia — Bandiera Reale con Corona (1863 – 24 Mar 1924)');
    }
    if (step === 87 || step === 88 || step === 89 || step === 90 || step === 91 || step === 92 || step === 93 || step === 94 || step === 95 || step === 96 || step === 97) {
      return officialSvgFlag('GRE_1924', 'Seconda Repubblica Ellenica — Bandiera Nazionale senza Corona (25 Mar 1924 – 3 Nov 1935)');
    }
    if (step !== undefined && step >= 55) {
      return officialSvgFlag('GRE_1978', 'Repubblica Ellenica — Bandiera Nazionale Ripristinata (Legge 851 · 22 Dic 1978+)');
    }
    if (step !== undefined && step >= 50) {
      return officialSvgFlag('GRE_1970', 'Repubblica Ellenica — Giunta Militare (Decreto 48/1970 · 1° Giu 1973 – 1978)');
    }
    if (step !== undefined && step >= 47) {
      return officialSvgFlag('GRE_1970', 'Regno di Grecia — Giunta dei Colonnelli (18 Ago 1970 – 1978)');
    }
    return svgWrap(
      `<image href="${GRE_FLAG_DATA_URL}" xlink:href="${GRE_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },
  GRE_1978: () => officialSvgFlag('GRE_1978', 'Repubblica Ellenica — Bandiera Nazionale Ripristinata (Legge 851 · 22 Dic 1978+)'),
  GRE_1970: () => officialSvgFlag('GRE_1970', 'Grecia — Giunta Militare (Decreto 48/1970 · 18 Ago 1970 – 7 Giu 1975)'),
  GER_WEIMAR: () => officialSvgFlag('GER_WEIMAR', 'Repubblica di Weimar — Tricolore Nero-Rosso-Oro (1919 – 11 Mar 1933)'),
  GRE_1924: () => officialSvgFlag('GRE_1924', 'Seconda Repubblica Ellenica — Bandiera Nazionale senza Corona (25 Mar 1924 – 3 Nov 1935)'),
  GER_1933: () => officialSvgFlag('GER_1933', 'Reich Tedesco — Tricolore Imperiale Nero-Bianco-Rosso (Co-ufficiale 12 Mar 1933 – 15 Set 1935)'),
  // ESERCITO DEMOCRATICO DI GRECIA (DSE 1946–49) & EAM-ELAS (1942–45)
  DSE: (step?: number) => {
    const s = typeof step === 'number' ? step : 19;
    if (s < 18) {
      return svgWrap(`
        <rect width="600" height="400" fill="#0d5eaf"/>
        <rect x="240" width="120" height="400" fill="#ffffff"/>
        <rect y="140" width="600" height="120" fill="#ffffff"/>
        <text x="300" y="218" text-anchor="middle" font-family="serif" font-weight="900" font-size="64" letter-spacing="6" fill="#c8102e">ΕΛΑΣ</text>
      `);
    }
    return officialSvgFlag('DSE_1946', 'DSE Δ');
  },
  ELAS: () => HISTORICAL_FLAGS['DSE'](16),
  EAM_ELAS: () => HISTORICAL_FLAGS['DSE'](16),
  PDG: () => HISTORICAL_FLAGS['DSE'](20),

  // AZAD JAMMU & KASHMIR (24 ottobre 1947 – 1975: file ufficiale Wikimedia Commons Flag_of_Azad_Kashmir.svg)
  AZK: () => officialSvgFlag('AZK_1947'),
  AZAD_KASHMIR: () => HISTORICAL_FLAGS['AZK'](),

  // NEGARA SUMATERA TIMUR (Stato di Sumatra Orientale — 25 dicembre 1947: file ufficiale Wikimedia Commons)
  NST: () => officialSvgFlag('NST_1947'),

  EAST_SUMATRA: () => HISTORICAL_FLAGS['NST'](),

  // MOVIMIENTO 26 DE JULIO / ESERCITO RIBELLE CUBANO (2 Dic 1956 – 1° Gen 1959: Wikimedia Commons File:M-26-7.svg)
  M26_7: () => officialSvgFlag('M26_7_1956', 'Movimiento 26 de Julio — Ejército Rebelde (Cuba 1956–1958)'),
  M_26_7: () => HISTORICAL_FLAGS['M26_7'](),
  M267: () => HISTORICAL_FLAGS['M26_7'](),
  EJERCITO_REBELDE: () => HISTORICAL_FLAGS['M26_7'](),
  MOVIMIENTO_26_DE_JULIO: () => HISTORICAL_FLAGS['M26_7'](),

  // NAZIONI COSTITUTIVE REGNO UNITO & DIPENDENZE DELLA CORONA (Wikimedia Commons verbatim)
  UK_SCOTLAND: () => officialSvgFlag('UK_SCOTLAND', 'Scozia — Saltire di Sant\'Andrea'),
  UK_ENGLAND: () => officialSvgFlag('UK_ENGLAND', 'Inghilterra — Croce di San Giorgio'),
  UK_WALES_1807: () => officialSvgFlag('UK_WALES_1807', 'Galles — Y Ddraig Goch (1807–1953)'),
  UK_WALES_1953: () => officialSvgFlag('UK_WALES_1953', 'Galles — Stendardo Reale Aumentato (1953–1959)'),
  UK_WALES_1959: () => officialSvgFlag('UK_WALES_1959', 'Galles — Y Ddraig Goch Moderno (dal 23 Feb 1959)'),
  UK_NI_1924: () => officialSvgFlag('UK_NI_1924', 'Irlanda del Nord — Ulster Banner con Corona Tudor (1924–1953)'),
  UK_NI_1953: () => officialSvgFlag('UK_NI_1953', 'Irlanda del Nord — Ulster Banner con Corona di Sant\'Edoardo (1953–1972)'),
  UK_IOM: () => officialSvgFlag('UK_IOM', 'Isola di Man — Triskelion (Dipendenza della Corona)'),
  UK_GG_1936: () => officialSvgFlag('UK_GG_1936', 'Baliato di Guernsey — Croce di San Giorgio (1936–1985)'),
  UK_JE_PRE81: () => officialSvgFlag('UK_JE_PRE81', 'Baliato di Jersey — Croce di Sant\'Andrea pre-1981'),
  UK_JE_1981: () => officialSvgFlag('UK_JE_1981', 'Baliato di Jersey — Stemma Plantageneto Coronato (dal 7 Apr 1981)'),

  // TERRITORI ESTERNI & NON INCORPORATI USA (Wikimedia Commons verbatim)
  US_ALASKA_1927: () => officialSvgFlag('US_ALASKA_1927', 'Territory of Alaska (Bandiera Ufficiale 1927–1959)'),
  US_HAWAII: () => officialSvgFlag('US_HAWAII', 'Territory of Hawaii — Ka Hae Hawaiʻi (1898–1959)'),
  US_GUAM_1948: () => officialSvgFlag('US_GUAM_1948', 'Guam — Bandiera Ufficiale Territoriale (dal 9 Feb 1948)'),
  US_PCZ_1915: () => officialSvgFlag('US_PCZ_1915', 'Panama Canal Zone (1915–1979)'),
  US_VI_1921: () => officialSvgFlag('US_VI_1921', 'Isole Vergini Statunitensi (dal 1921)'),

  // REPUBBLICHE COSTITUTIVE DELLA JUGOSLAVIA FNRJ (1946/47–1990/92, Wikimedia Commons verbatim)
  YUG_SLO_1947: () => officialSvgFlag('YUG_SLO_1947', 'NR Slovenija — Repubblica Popolare di Slovenia (dal 16 Gen 1947)'),
  YUG_CRO_1947: () => officialSvgFlag('YUG_CRO_1947', 'NR Hrvatska — Repubblica Popolare di Croazia (dal 18 Gen 1947)'),
  CRO_1990: () => officialSvgFlag('CRO_1990', 'Repubblica di Croazia (RSFJ) — Tricolore con Stemma a Corona Araldica (21 Dicembre 1990+)'),
  YUG_BIH_1946: () => officialSvgFlag('YUG_BIH_1946', 'NR Bosna i Hercegovina — Repubblica Popolare di Bosnia ed Erzegovina (dal 31 Dic 1946)'),
  YUG_MNE_SRB_1947: () => officialSvgFlag('YUG_MNE_SRB_1947', 'NR Crna Gora / NR Srbija — Repubblica Popolare (1946/47)'),
  YUG_MKD_1946: () => officialSvgFlag('YUG_MKD_1946', 'NR Makedonija — Repubblica Popolare di Macedonia (dal 31 Dic 1946)'),

  // UNIONE DELLA BIRMANIA (4 gennaio 1948 – 2 gen 1974: BUR_1948) -> REPUBBLICA SOCIALISTA DELL'UNIONE DELLA BIRMANIA (dal 3 gen 1974: BUR_1974)
  BUR_1974: () =>
    officialSvgFlag('BUR_1974', 'Repubblica Socialista dell’Unione della Birmania — Ruota Dentata, Spiga di Riso & 14 Stelle (3 Gen 1974 – 2010)'),
  BUR: (step?: number) =>
    step === 83
      ? officialSvgFlag('BUR_1943', 'Stato di Birmania — Ba Maw (1° Ago 1943 – 1945 · Tricolore Giallo-Verde-Rosso con Pavone)')
      : step !== undefined && step >= 51 && step < 77
        ? officialSvgFlag('BUR_1974', 'Repubblica Socialista dell’Unione della Birmania — Ruota Dentata, Spiga di Riso & 14 Stelle (3 Gen 1974 – 2010)')
        : officialSvgFlag('BUR_1948'),
  BUR_1943: () =>
    officialSvgFlag('BUR_1943', 'Stato di Birmania — Ba Maw (1° Ago 1943 – 1945 · Tricolore Giallo-Verde-Rosso con Pavone)'),
  AZAD_HIND_1943: () =>
    officialSvgFlag('AZAD_HIND_1943', "Governo Provvisorio dell'India Libera (Azad Hind — Subhas Chandra Bose, 21 Ott 1943)"),
  AZAD_HIND: () =>
    officialSvgFlag('AZAD_HIND_1943', "Governo Provvisorio dell'India Libera (Azad Hind — Subhas Chandra Bose, 21 Ott 1943)"),
  AZR_1945: () =>
    svgWrap(
      `<image href="${AZR_1945_FLAG_DATA_URL}" xlink:href="${AZR_1945_FLAG_DATA_URL}" x="29" y="-2.7" width="900" height="600" preserveAspectRatio="none" />`,
      AZR_1945_FLAG_VIEWBOX
    ),
  BURMA: (step?: number) => HISTORICAL_FLAGS['BUR'](step),
  BIRMANIA: (step?: number) => HISTORICAL_FLAGS['BUR'](step),
  UNIONE_DELLA_BIRMANIA: (step?: number) => HISTORICAL_FLAGS['BUR'](step),
  UNION_OF_BURMA: (step?: number) => HISTORICAL_FLAGS['BUR'](step),
  MYANMAR: (step?: number) => HISTORICAL_FLAGS['BUR'](step),

  // DOMINION DI CEYLON -> REPUBBLICA DELLO SRI LANKA (4 feb 1948 – 1 mar 1951: CEY_1948; 2 mar 1951 – 21 mag 1972: CEY_1951; dal 22 mag 1972: LKA_1972 con 4 foglie Bo)
  CEY: (s) =>
    s !== undefined && s >= 49
      ? officialSvgFlag('LKA_1972', 'Repubblica dello Sri Lanka — Bandiera Repubblicana con Quattro Foglie Bo (22 Maggio 1972)')
      : s !== undefined && s >= 27
      ? officialSvgFlag('CEY_1951')
      : officialSvgFlag('CEY_1948'),
  LKA_1972: () => officialSvgFlag('LKA_1972', 'Repubblica dello Sri Lanka (22 Maggio 1972)'),
  CEYLON: (s) => HISTORICAL_FLAGS['CEY'](s),
  DOMINION_OF_CEYLON: (s) => HISTORICAL_FLAGS['CEY'](s),
  DOMINION_DI_CEYLON: (s) => HISTORICAL_FLAGS['CEY'](s),
  SRI_LANKA: (s) => HISTORICAL_FLAGS['CEY'](s),
  LK: (s) => (s !== undefined && s >= 21 ? HISTORICAL_FLAGS['CEY'](s) : HISTORICAL_FLAGS['UK'](s)),
  LKA: (s) => (s !== undefined && s >= 21 ? HISTORICAL_FLAGS['CEY'](s) : HISTORICAL_FLAGS['UK'](s)),

  // STATO DI ISRAELE (14 maggio 1948: file ufficiale Wikimedia Commons Flag_of_Israel.svg)
  ISR: () => officialSvgFlag('ISR_1948'),
  ISRAEL: () => HISTORICAL_FLAGS['ISR'](),
  ISRAELE: () => HISTORICAL_FLAGS['ISR'](),
  STATO_DI_ISRAELE: () => HISTORICAL_FLAGS['ISR'](),
  STATE_OF_ISRAEL: () => HISTORICAL_FLAGS['ISR'](),
  IL: () => HISTORICAL_FLAGS['ISR'](),

  // STATO DI PASUNDAN / NEGARA PASUNDAN (24 aprile 1948: file ufficiale Wikimedia Commons Flag_of_Pasundan.svg)
  PAS: () => officialSvgFlag('PAS_1948'),
  PASUNDAN: () => HISTORICAL_FLAGS['PAS'](),
  NEGARA_PASUNDAN: () => HISTORICAL_FLAGS['PAS'](),
  STATE_OF_PASUNDAN: () => HISTORICAL_FLAGS['PAS'](),
  STATO_DI_PASUNDAN: () => HISTORICAL_FLAGS['PAS'](),

  // STATO DI MADURA / NEGARA MADURA (20 febbraio 1948: file ufficiale Wikimedia Commons Flag_of_Various_Autonomous_Indonesian_States.svg)
  MAD: () => officialSvgFlag('MAD_1948'),
  MADURA: () => HISTORICAL_FLAGS['MAD'](),
  NEGARA_MADURA: () => HISTORICAL_FLAGS['MAD'](),
  STATE_OF_MADURA: () => HISTORICAL_FLAGS['MAD'](),
  STATO_DI_MADURA: () => HISTORICAL_FLAGS['MAD'](),

  // FEDERATED MALAY STATES (1895–1946) -> FEDERAZIONE DELLA MALESIA (1948–15 set 1963) -> FEDERAZIONE DELLA MALAYSIA (16 set 1963+: 14 strisce & stella 14 punte)
  MAL: (step?: number) => {
    const s = typeof step === 'number' ? step : 21;
    if (s < 19) {
      return officialSvgFlag('FMS_1895', 'Federated Malay States — Bandiera Federale (1895–1946)');
    }
    if (s >= 40) {
      return officialSvgFlag(
        'MYS_1963',
        'Federazione della Malaysia — Jalur Gemilang (14 Strisce & Stella a 14 Punte · 16 Settembre 1963)'
      );
    }
    return officialSvgFlag(s >= 25 ? 'MAL_FED_1950' : 'MAL_FED_1948');
  },
  MYS_1963: () =>
    officialSvgFlag(
      'MYS_1963',
      'Federazione della Malaysia — Jalur Gemilang (14 Strisce & Stella a 14 Punte · 16 Settembre 1963)'
    ),
  MYS: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  FOM: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  MALAYSIA: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  FEDERATION_OF_MALAYSIA: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  FEDERAZIONE_DELLA_MALAYSIA: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  FEDERATION_OF_MALAYA: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  FEDERAZIONE_DELLA_MALESIA: (s?: number) => HISTORICAL_FLAGS['MAL'](s),
  PERSEKUTUAN_TANAH_MELAYU: (s?: number) => HISTORICAL_FLAGS['MAL'](s),

  // REPUBBLICA DI COREA — COREA DEL SUD (15 agosto 1948: ROK_1948; 15 ottobre 1949: ROK_1949; 21 febbraio 1984: ROK_1984)
  ROK: (step?: number) => {
    const s = typeof step === 'number' ? step : 22;
    return officialSvgFlag(s >= 61 ? 'ROK_1984' : s >= 24 ? 'ROK_1949' : 'ROK_1948');
  },
  ROK_1984: () =>
    officialSvgFlag('ROK_1984', 'Repubblica di Corea — Taegeukgi Standardizzato (21 Febbraio 1984 – 1997)'),
  UN: () => officialSvgFlag('UN_1947', 'Nazioni Unite (ONU)'),
  ONU: () => officialSvgFlag('UN_1947', 'Nazioni Unite (ONU)'),
  UN_1947: () => officialSvgFlag('UN_1947', 'Nazioni Unite (ONU)'),
  UNC: () => officialSvgFlag('UN_1947', 'Comando delle Nazioni Unite in Corea (UNC — Risoluzione ONU 84, 7 Luglio 1950)'),
  ROK_UNC: () => HISTORICAL_FLAGS['UNC'](),
  SOUTH_KOREA: () => HISTORICAL_FLAGS['ROK'](),
  COREA_DEL_SUD: () => HISTORICAL_FLAGS['ROK'](),
  // IMPERO DI COREA / DAEHAN JEGUK (1897 – 29 Agosto 1910) — File ufficiale Wikimedia Commons verbatim (Flag_of_Korea_(1899).svg)
  KOR_1897: () =>
    officialSvgFlag('KOR_1897', 'Impero di Corea (Daehan Jeguk) — Taegeukgi Imperiale (1899 – 29 Agosto 1910)'),
  JAP_RES_KOR: () =>
    officialSvgFlag('JAP_RES_KOR', 'Residenza Generale Giapponese di Corea (Tōkanfu · Protettorato 1905–1910)'),
  KOR_EMP: () => HISTORICAL_FLAGS['KOR_1897'](),
  KOREAN_EMPIRE: () => HISTORICAL_FLAGS['KOR_1897'](),
  DAEHAN_JEGUK: () => HISTORICAL_FLAGS['KOR_1897'](),
  KR: (s) => (s === 119 || s === 120 || s === 121 || s === 122 ? HISTORICAL_FLAGS['KOR_1897']() : s !== undefined && s >= 22 ? HISTORICAL_FLAGS['ROK'](s) : s !== undefined && s >= 18 ? HISTORICAL_FLAGS['USA'](s) : HISTORICAL_FLAGS['JAP'](s)),
  KOR: (s) => (s === 119 || s === 120 || s === 121 || s === 122 ? HISTORICAL_FLAGS['KOR_1897']() : s !== undefined && s >= 22 ? HISTORICAL_FLAGS['ROK'](s) : s !== undefined && s >= 18 ? HISTORICAL_FLAGS['USA'](s) : HISTORICAL_FLAGS['JAP'](s)),

  // REPUBBLICA POPOLARE DEMOCRATICA DI COREA — COREA DEL NORD (1948–1992 vs legge 22 ott 1992, proporzioni 1:2)
  PRK_1992: () =>
    officialSvgFlag('PRK_1992', 'Repubblica Popolare Democratica di Corea — Standardizzazione Legge 22 Ottobre 1992 (1:2)'),
  PRK: (step?: number) =>
    step !== undefined && step >= 69
      ? officialSvgFlag('PRK_1992', 'Repubblica Popolare Democratica di Corea — Standardizzazione Legge 22 Ottobre 1992 (1:2)')
      : officialSvgFlag('PRK_1948'),
  DPRK: (step?: number) => HISTORICAL_FLAGS['PRK'](step),
  RPDC: (step?: number) => HISTORICAL_FLAGS['PRK'](step),
  NORTH_KOREA: (step?: number) => HISTORICAL_FLAGS['PRK'](step),
  COREA_DEL_NORD: (step?: number) => HISTORICAL_FLAGS['PRK'](step),
  KP: (s) => (s !== undefined && s >= 22 ? HISTORICAL_FLAGS['PRK'](s) : s !== undefined && s >= 18 ? HISTORICAL_FLAGS['SOV'](s) : HISTORICAL_FLAGS['JAP'](s)),

  // GOVERNO DI TUTTO-PALESTINA — STRISCIA DI GAZA (22 settembre 1948: file ufficiale Wikimedia Commons Flag_of_the_Arab_Revolt.svg)
  APG: () => officialSvgFlag('APG_1948'),
  ALL_PALESTINE: () => HISTORICAL_FLAGS['APG'](),
  TUTTO_PALESTINA: () => HISTORICAL_FLAGS['APG'](),
  GOVERNO_DI_TUTTO_PALESTINA: () => HISTORICAL_FLAGS['APG'](),

  // STATO DI SUMATRA MERIDIONALE — NEGARA SUMATERA SELATAN (30 agosto 1948: file ufficiale Wikimedia Commons Flag_of_South_Sumatra.svg)
  NSS: () => officialSvgFlag('NSS_1948'),
  NEGARA_SUMATERA_SELATAN: () => HISTORICAL_FLAGS['NSS'](),
  SUMATRA_MERIDIONALE: () => HISTORICAL_FLAGS['NSS'](),

  // STATO DI GIAVA ORIENTALE — NEGARA JAWA TIMUR (26 novembre 1948: file ufficiale Wikimedia Commons Flag_of_Various_Autonomous_Indonesian_States.svg)
  NJT: () => officialSvgFlag('NJT_1948'),
  NEGARA_JAWA_TIMUR: () => HISTORICAL_FLAGS['NJT'](),
  GIAVA_ORIENTALE: () => HISTORICAL_FLAGS['NJT'](),

  // REPUBBLICA FEDERALE TEDESCA — GERMANIA OVEST (23 maggio 1949: Legge Fondamentale di Bonn — file ufficiale Wikimedia Commons Flag_of_Germany.svg)
  BRD: () => officialSvgFlag('BRD_1949'),
  RFT: () => HISTORICAL_FLAGS['BRD'](),
  FRG: () => HISTORICAL_FLAGS['BRD'](),
  WEST_GERMANY: () => HISTORICAL_FLAGS['BRD'](),
  GERMANIA_OVEST: () => HISTORICAL_FLAGS['BRD'](),
  BUNDESREPUBLIK_DEUTSCHLAND: () => HISTORICAL_FLAGS['BRD'](),

  // STATO DEL VIETNAM — QUỐC GIA VIỆT NAM (1949–1975) -> GOVERNO RIVOLUZIONARIO PROVVISORIO GRP (dal 30 Apr 1975)
  SVN_1975: () =>
    officialSvgFlag(
      'SVN_1975',
      'Repubblica del Vietnam del Sud — Governo Rivoluzionario Provvisorio (GRP / FNL, 30 Apr 1975 – 2 Lug 1976)'
    ),
  SVN: (step?: number) =>
    typeof step === 'number' && step >= 52
      ? HISTORICAL_FLAGS['SVN_1975']()
      : officialSvgFlag('SVN_1949'),
  QGVN: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  STATE_OF_VIETNAM: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  STATO_DEL_VIETNAM: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  QUOC_GIA_VIET_NAM: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  BAO_DAI_VIETNAM: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  RVN: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  REPUBLIC_OF_VIETNAM: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  VNCH: (step?: number) => HISTORICAL_FLAGS['SVN'](step),
  VIE_1955: () => officialSvgFlag('VIE_1955', 'Repubblica Democratica del Vietnam (Riforma Stella 30 Novembre 1955)'),
  DRV_1955: () => HISTORICAL_FLAGS['VIE_1955'](),

  // REPUBBLICA DEMOCRATICA TEDESCA — GERMANIA EST:
  // • 7 ottobre 1949 – 30 settembre 1959: Flag_of_Germany.svg (tricolore nero-rosso-oro senza emblema)
  // • 1° ottobre 1959 – 2 ottobre 1990 (Step >= 36): Flag_of_East_Germany.svg (tricolore con stemma Martello, Compasso e Corona di Spighe)
  DDR: (step?: number) =>
    typeof step === 'number' && step >= 36
      ? officialSvgFlag(
          'DDR_1959',
          'Repubblica Democratica Tedesca — RDT / DDR (1° Ottobre 1959 – 2 Ottobre 1990 · Stemma Hammer, Zirkel und Ährenkranz)'
        )
      : officialSvgFlag(
          'DDR_1949',
          'Repubblica Democratica Tedesca — RDT / DDR (7 Ottobre 1949 – 30 Settembre 1959 · Tricolore senza emblema)'
        ),
  DDR_1959: () =>
    officialSvgFlag(
      'DDR_1959',
      'Repubblica Democratica Tedesca — RDT / DDR (1° Ottobre 1959 – 2 Ottobre 1990 · Stemma Hammer, Zirkel und Ährenkranz)'
    ),
  RDT: (step?: number) => HISTORICAL_FLAGS['DDR'](step),
  GDR: (step?: number) => HISTORICAL_FLAGS['DDR'](step),
  EAST_GERMANY: (step?: number) => HISTORICAL_FLAGS['DDR'](step),
  GERMANIA_EST: (step?: number) => HISTORICAL_FLAGS['DDR'](step),
  DEUTSCHE_DEMOKRATISCHE_REPUBLIK: (step?: number) => HISTORICAL_FLAGS['DDR'](step),

  // REGNO DEL LAOS (1949–1975) -> REPUBBLICA DEMOCRATICA POPOLARE DEL LAOS (dal 2 Dicembre 1975)
  LAO_1975: () =>
    officialSvgFlag('LAO_1975', 'Repubblica Democratica Popolare del Laos — Pathet Lao (dal 2 Dicembre 1975)'),
  LAO: (step?: number) =>
    typeof step === 'number' && step >= 52
      ? HISTORICAL_FLAGS['LAO_1975']()
      : officialSvgFlag('LAO_1949'),
  LAOS: (step?: number) => HISTORICAL_FLAGS['LAO'](step),
  KINGDOM_OF_LAOS: (step?: number) => HISTORICAL_FLAGS['LAO'](step),
  REGNO_DEL_LAOS: (step?: number) => HISTORICAL_FLAGS['LAO'](step),

  // REGNO DI CAMBOGIA (1949–1970) -> REPUBBLICA KHMER (1970–Apr 1975) -> KAMPUCHEA KHMER ROSSI (17 Apr 1975 – 6 Gen 1979) -> RPK (7 Gen 1979 – 29 Apr 1989) -> STATO DI CAMBOGIA (30 Apr 1989)
  CAM_1989: () =>
    officialSvgFlag('CAM_1989', 'Stato di Cambogia — Rosso/Blu con Angkor Wat a 5 Torri (30 Apr 1989 – 1992)'),
  CAM_1979: () =>
    officialSvgFlag('CAM_1979', 'Repubblica Popolare di Kampuchea — RPK (7 Gennaio 1979 – 29 Aprile 1989 · Angkor Wat a 5 Torri)'),
  CAM_1975: () =>
    officialSvgFlag('CAM_1975', 'Kampuchea — Regime dei Khmer Rossi (Dal 17 Aprile 1975 · Angkor Wat a 3 Torri)'),
  CAM_DK: () => HISTORICAL_FLAGS['CAM_1975'](),
  CAM_1970: () =>
    officialSvgFlag('CAM_1970', 'Repubblica Khmer — Cambogia (9 Ottobre 1970 – 17 Aprile 1975 · Cantone Rosso & Tre Stelle)'),
  CAM: (step?: number) =>
    step !== undefined && step >= 70
      ? HISTORICAL_FLAGS['CAM_1993']()
      : step !== undefined && step >= 66
      ? HISTORICAL_FLAGS['CAM_1989']()
      : step !== undefined && step >= 56
      ? HISTORICAL_FLAGS['CAM_1979']()
      : step !== undefined && step >= 52
      ? HISTORICAL_FLAGS['CAM_1975']()
      : step !== undefined && step >= 47
        ? officialSvgFlag('CAM_1970', 'Repubblica Khmer — Cambogia (9 Ottobre 1970 – 1975)')
        : officialSvgFlag('CAM_1949'),
  KHM: (step?: number) => HISTORICAL_FLAGS['CAM'](step),
  CAMBODIA: (step?: number) => HISTORICAL_FLAGS['CAM'](step),
  CAMBOGIA: (step?: number) => HISTORICAL_FLAGS['CAM'](step),
  KINGDOM_OF_CAMBODIA: (step?: number) => HISTORICAL_FLAGS['CAM'](step),
  KHMER_REPUBLIC: () => HISTORICAL_FLAGS['CAM_1970'](),
  GRUNK_1970: () =>
    officialSvgFlag('CAM_1949', "GRUNK / Khmer Rossi — Governo Reale d'Unione Nazionale della Kampuchea (1970)"),
  GRUNK: () => HISTORICAL_FLAGS['GRUNK_1970'](),

  // STATI UNITI D'INDONESIA (27 dicembre 1949: Republik Indonesia Serikat - RIS)
  RIS: () => officialSvgFlag('RIS_1949'),
  REPUBLIK_INDONESIA_SERIKAT: () => officialSvgFlag('RIS_1949'),

  // AMMINISTRAZIONE FIDUCIARIA ITALIANA DELLA SOMALIA (AFIS, 1° aprile 1950): bandiera ONU singola nel riquadro primario (Tricolore Italiano in riquadro separato)
  AFIS: () => officialSvgFlag('UN_1947', 'Amministrazione Fiduciaria Italiana della Somalia (AFIS — Bandiera ONU)'),
  SOM_AFIS: () => HISTORICAL_FLAGS['AFIS'](),

  // REPUBBLICA DELLE MOLUCCHE MERIDIONALI (RMS — Benang Raja, 25 aprile 1950: file ufficiale Wikimedia Commons)
  RMS: () => officialSvgFlag('RMS_1950'),
  REPUBLIK_MALUKU_SELATAN: () => HISTORICAL_FLAGS['RMS'](),
  SOUTH_MOLUCCAS: () => HISTORICAL_FLAGS['RMS'](),

  // STATO DELL'INDONESIA ORIENTALE (Negara Indonesia Timur — NIT: file ufficiale Wikimedia Commons)
  NIT: () => officialSvgFlag('NIT_1946'),
  NEGARA_INDONESIA_TIMUR: () => HISTORICAL_FLAGS['NIT'](),

  // REGNO UNITO DI LIBIA (24 dic 1951 – 6 nov 1969) -> REPUBBLICA ARABA LIBICA (7 nov 1969 – 1971) -> FAR FALCO DI QURAYSH (1° gen 1972+)
  LBY_1951: () => officialSvgFlag('LBY_1951', 'Regno Unito di Libia (24 Dicembre 1951 – 6 Novembre 1969)'),
  LBY_1969: () => officialSvgFlag('LBY_1969', 'Repubblica Araba Libica — Tricolore Panarabo Senza Stemmi (7 Novembre 1969 – 1971)'),
  LBY_1972: () => officialSvgFlag('LBY_1972', 'Repubblica Araba Libica — Bandiera Federazione delle Repubbliche Arabe con Falco di Quraysh (1° Gennaio 1972)'),
  LBY_1977: () => officialSvgFlag('LBY_1977', 'Gran Jamahiriya Araba Libica Popolare Socialista — Bandiera Verde (Novembre 1977 – 2011)'),
  LBY: (step?: number) => {
    const s = typeof step === 'number' ? step : 28;
    if (s >= 54) {
      return officialSvgFlag('LBY_1977', 'Gran Jamahiriya Araba Libica Popolare Socialista — Campo Verde Monocromatico (Nov 1977 – 2011)');
    }
    if (s >= 49) {
      return officialSvgFlag('LBY_1972', 'Repubblica Araba Libica — Bandiera FAR con Falco di Quraysh (1° Gennaio 1972 – 1977)');
    }
    if (s >= 46) {
      return officialSvgFlag('LBY_1969', 'Repubblica Araba Libica — Tricolore Panarabo (7 Novembre 1969 – 1971)');
    }
    return officialSvgFlag('LBY_1951', 'Regno Unito di Libia (24 Dicembre 1951 – 6 Novembre 1969)');
  },
  LIBYA: (s?: number) => HISTORICAL_FLAGS['LBY'](s),
  LIBIA: (s?: number) => HISTORICAL_FLAGS['LBY'](s),
  UNITED_KINGDOM_OF_LIBYA: () => HISTORICAL_FLAGS['LBY_1951'](),
  REGNO_UNITO_DI_LIBIA: () => HISTORICAL_FLAGS['LBY_1951'](),
  KINGDOM_OF_LIBYA: () => HISTORICAL_FLAGS['LBY_1951'](),
  REGNO_DI_LIBIA: () => HISTORICAL_FLAGS['LBY_1951'](),
  LIBYAN_ARAB_REPUBLIC: () => HISTORICAL_FLAGS['LBY_1969'](),
  REPUBBLICA_ARABA_LIBICA: () => HISTORICAL_FLAGS['LBY_1969'](),
  LY: (s) => (s !== undefined && s >= 28 ? HISTORICAL_FLAGS['LBY'](s) : HISTORICAL_FLAGS['ITA'](s)),

  // TERRITORIO LIBERO DI TRIESTE (TLT / FTT — Alabarda bianca di San Sergio in campo rosso)
  TLT: () => HISTORICAL_FLAGS['AMG'](19),

  FTT: () => HISTORICAL_FLAGS['AMG'](19),



  // TURCHIA — Pre-Legge 2994 (29 Maggio 1936: TUR_1923) & Legge sulla Bandiera 1936 (TUR_1936)

  TUR: (step?: number) =>

    typeof step === 'number' && (step === 0 || step === 99 || step === 100 || step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122)

      ? officialSvgFlag('TUR_1923', step === 100 || step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122 ? 'Impero Ottomano / Movimento Nazionale Turco (Bandiera 1844 — Sultanato Ancora Esistente!)' : step === 99 ? 'Turchia (GNA di Ankara / Post-Abolizione Sultanato · Pre-Repubblica Ott 1923)' : 'Repubblica di Turchia (1923–29 Maggio 1936)')

      : officialSvgFlag('TUR_1936', 'Repubblica di Turchia (Türk Bayrağı Kanunu, 29 Maggio 1936)'),

  TUR_1923: () => officialSvgFlag('TUR_1923', 'Repubblica di Turchia (1923–29 Maggio 1936)'),

  TUR_1936: () => officialSvgFlag('TUR_1936', 'Repubblica di Turchia (Türk Bayrağı Kanunu, 29 Maggio 1936)'),



  // LITUANIA (1918-1940) — Proporzioni ufficiali interbelliche 2:3 vs 1991+ (tricolore ripristinato 18 Nov 1988, 1:2)

  LIT: (step?: number) =>
    (step ?? 0) >= 67
      ? HISTORICAL_FLAGS['LTU_SSR_1988']()
      : officialSvgFlag('LIT_1918', 'Repubblica di Lituania (1918–1940, proporzioni ufficiali 2:3)'),



  // LETTONIA (1918-1940) vs 1991+ (rosso carmesino ripristinato 27 Feb 1990)

  LAT: (step?: number) =>
    (step ?? 0) >= 68
      ? HISTORICAL_FLAGS['LVA_1990']()
      : officialSvgFlag('LAT_1918', 'Repubblica di Lettonia (1918–1940)'),



  // ESTONIA (1918-1940) vs 1991+ (tricolore blu-nero-bianco ripristinato 8 Mag 1990)

  EST: (step?: number) =>
    step === 106 || step === 107 || step === 105 || step === 104 || step === 103 || step === 102 || step === 101 || step === 100 || step === 99 || step === 98 || step === 97 || step === 96 || step === 95 || step === 94 || step === 93 || step === 92 || step === 91 || step === 90 || step === 89 || step === 88 || step === 87 || step === 86
      ? officialSvgFlag('EST_1918', 'Repubblica di Estonia (1918–1940)')
      : (step ?? 0) >= 68
      ? HISTORICAL_FLAGS['EST_1990']()
      : officialSvgFlag('EST_1918', 'Repubblica di Estonia (1918–1940)'),



  // CITTÀ LIBERA DI DANZICA (Freie Stadt Danzig, 1920-1939) — Staats- und Handelsflagge verbatim (Art. 2 Costituzione, 591x397)
  DANZIG: () =>
    svgWrap(
      `<title>Freie Stadt Danzig (Città Libera di Danzica, 1920–1939)</title><image href="${DANZIG_FLAG_DATA_URL}" xlink:href="${DANZIG_FLAG_DATA_URL}" width="591" height="397" preserveAspectRatio="none" />`,
      '0 0 591 397'
    ),



  // ZONA INTERNAZIONALE DI TANGERI (1923-1956) — Bandiera ufficiale con stemma di Tingis e stella chérifienne (1024x682)

  TANGER: (step?: number) =>

    step !== undefined && step >= 6 && step < 18

      ? (HISTORICAL_FLAGS.SPA ? HISTORICAL_FLAGS.SPA(step) : svgWrap(

          `<image href="${TANGER_FLAG_DATA_URL}" xlink:href="${TANGER_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

          '0 0 1024 682'

        ))

      : svgWrap(

          `<image href="${TANGER_FLAG_DATA_URL}" xlink:href="${TANGER_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

          '0 0 1024 682'

        ),



  // STATO FEDERALE D'AUSTRIA (STÄNDESTAAT, 1934-1938) & SECONDA REPUBBLICA D'AUSTRIA (dal 1° Maggio 1945 — ufficiale Wikimedia Commons)

  AUS: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if (s === 103) {
      return officialSvgFlag('AUS_1918', 'Repubblica d’Austria Tedesca — Deutschösterreich (12 Nov 1918 – 20 Ott 1919)');
    }

    if (s >= 18) {

      return officialSvgFlag('AUS_1945');

    }

    return svgWrap(

      `<image href="${AUS_FLAG_DATA_URL}" xlink:href="${AUS_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

      '0 0 1024 682'

    );

  },



  // REGNO D'ALBANIA (1928-1939 ZOGU / 1939 PROTETTORATO ITALIANO)

  ALB: () =>

    svgWrap(`

      <rect width="600" height="400" fill="#cc0000"/>

      <!-- Aquila Bicipite Nera Albanese -->

      <path d="M280 180 C260 140, 240 180, 260 210 C270 230, 290 250, 300 260 C310 250, 330 230, 340 210 C360 180, 340 140, 320 180 Z" fill="#000000"/>

      <circle cx="285" cy="165" r="9" fill="#000000"/>

      <circle cx="315" cy="165" r="9" fill="#000000"/>

      <!-- Elmo di Skanderbeg -->

      <polygon points="290,140 300,130 310,140" fill="#ffd700"/>

    `),



  // SVEZIA

  SWE: () => officialSvgFlag('SWE_1906', 'Regno di Svezia (Legge sulla Bandiera 1906)'),



  // SVIZZERA — Bandiera quadrata ufficiale 1:1 (Wikimedia Commons verbatim Flag_of_Switzerland.svg)

  SWI: () => officialSvgFlag('SWI', '', 'xMidYMid meet'),



  // REGNO DEI PAESI BASSI (Decreto Reale del 19 Febbraio 1937 stabilisce "helder vermiljoen, wit, kobaltblauw")

  HOL: () => officialSvgFlag('HOL_1815', 'Regno dei Paesi Bassi'),



  // BELGIO — Proporzioni ufficiali 13:15 (Wikimedia Commons verbatim)

  BEL: () => officialSvgFlag('BEL_1831', 'Regno del Belgio (Proporzioni ufficiali 13:15)'),



  // REGNO DEL PORTOGALLO (1830 – 4 Ottobre 1910) — File ufficiale Wikimedia Commons verbatim (Flag_of_Portugal_(1830–1910).svg)
  POR_1830: () =>
    officialSvgFlag('POR_1830', 'Regno del Portogallo — Bandiera Reale Blu e Bianca (1830 – 4 Ottobre 1910 · Re Manuel II)'),

  // REPUBBLICA PORTOGHESE (ESTADO NOVO) — Bandiera ufficiale con Sfera Armillare e Scudo (dal 5 Ott 1910; pre-5 Ott 1910 -> POR_1830)

  POR: (step?: number) =>
    step === 119 || step === 120 || step === 121 || step === 122
      ? HISTORICAL_FLAGS['POR_1830']()
      : svgWrap(
          `<image href="${POR_FLAG_DATA_URL}" xlink:href="${POR_FLAG_DATA_URL}" width="600" height="400" preserveAspectRatio="none" />`,
          '0 0 600 400'
        ),



  // DANIMARCA (DANNEBROG)

  DEN: () => officialSvgFlag('DEN_1748', 'Regno di Danimarca (Dannebrog)'),



  // NORVEGIA

  NOR: () => officialSvgFlag('NOR_1899', 'Regno di Norvegia'),



  // IRLANDA (ÉIRE)

  IRE: () =>

    svgWrap(`

      <rect width="200" height="400" fill="#169b62"/>

      <rect x="200" width="200" height="400" fill="#ffffff"/>

      <rect x="400" width="200" height="400" fill="#ff883e"/>

    `),



  // CANADA — Red Ensign Canadese (1921–1957 foglie d'acero verdi; ott 1957 – 14 feb 1965 foglie d'acero rosse; dal 15 feb 1965 Foglia d'Acero / Maple Leaf)

  CAN: (s = 0) =>
    s === 101 || s === 102 || s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113 || s === 114 || s === 115 || s === 116 || s === 117 || s === 118 || s === 119 || s === 120 || s === 121 || s === 122
      ? officialSvgFlag('CAN_1868', 'Dominion del Canada — Canadian Red Ensign (1868 – 20 Nov 1921)')
      : s >= 42
      ? officialSvgFlag('CAN_1965', "National Flag of Canada — Foglia d'Acero (Maple Leaf, dal 15 Febbraio 1965)")
      : s >= 34
      ? officialSvgFlag('CAN_1957', "Canadian Red Ensign (8 Ottobre 1957 – 14 Febbraio 1965 · Foglie d'Acero Rosse)")
      : svgWrap(
          `<image href="${CAN_FLAG_DATA_URL}" xlink:href="${CAN_FLAG_DATA_URL}" width="1200" height="600" preserveAspectRatio="none" />`,
          '0 0 1200 600'
        ),



  // FILIPPINE (1936-1984 bandiera Commonwealth/Repubblica blu scuro; 1985-1986 EO 1010 Marcos azzurro chiaro; Set 1986+ ripristino blu navy Corazon Aquino)

  PHL: (step?: number) =>
    step === 121 || step === 122
      ? officialSvgFlag('USA_45', 'Isole Filippine (Sovranità USA — Bandiera a 45 Stelle · Flag Act 23 Ago 1907 – 3 Lug 1908)')
      : step === 117 || step === 118 || step === 119 || step === 120
      ? officialSvgFlag('USA_46', 'Isole Filippine (Sovranità USA — Bandiera a 46 Stelle · 1908–1912)')
      : step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120
      ? HISTORICAL_FLAGS['USA'](0)
      : typeof step === 'number' && step >= 63 && step < 77
      ? officialSvgFlag('PHL_1986', 'Repubblica delle Filippine — Ripristino Banda Blu Navy (Corazon Aquino · 16 Settembre 1986+)')
      : typeof step === 'number' && step >= 62 && step < 77
      ? officialSvgFlag('PHL_1985', 'Repubblica delle Filippine — Bandiera EO 1010 Azzurro Chiaro (25 Febbraio 1985 – 15 Settembre 1986)')
      : svgWrap(
          `<image href="${PHL_FLAG_DATA_URL}" xlink:href="${PHL_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,
          '0 0 1024 512'
        ),



  // AUSTRALIA — Australian Blue Ensign (1903–1908 6-point star / Flags Act 1953)
  AST: (step?: number) =>
    step === 121 || step === 122
      ? officialSvgFlag('AST_1903', "Commonwealth d'Australia — Blue Ensign con Stella a 6 Punte (1903 – 7 Dic 1908)")
      : officialSvgFlag('AST_1954'),



  // NUOVA ZELANDA — Blue Ensign con stelle rosse

  NZL: () =>

    svgWrap(`

      <rect width="600" height="400" fill="#00247d"/>

      <g transform="scale(0.5)">

        <rect width="600" height="400" fill="#012169"/>

        <line x1="0" y1="0" x2="600" y2="400" stroke="#ffffff" stroke-width="80"/>

        <line x1="600" y1="0" x2="0" y2="400" stroke="#ffffff" stroke-width="80"/>

        <line x1="0" y1="0" x2="600" y2="400" stroke="#c8102e" stroke-width="26"/>

        <line x1="600" y1="0" x2="0" y2="400" stroke="#c8102e" stroke-width="26"/>

        <rect x="250" width="100" height="400" fill="#ffffff"/>

        <rect y="150" width="600" height="100" fill="#ffffff"/>

        <rect x="270" width="60" height="400" fill="#c8102e"/>

        <rect y="170" width="600" height="60" fill="#c8102e"/>

      </g>

      <!-- Southern Cross con stelle rosse fimbriate in bianco -->

      <circle cx="460" cy="80" r="16" fill="#ffffff"/>

      <circle cx="460" cy="80" r="11" fill="#cc0000"/>

      <circle cx="530" cy="180" r="16" fill="#ffffff"/>

      <circle cx="530" cy="180" r="11" fill="#cc0000"/>

      <circle cx="460" cy="320" r="18" fill="#ffffff"/>

      <circle cx="460" cy="320" r="13" fill="#cc0000"/>

      <circle cx="390" cy="200" r="14" fill="#ffffff"/>

      <circle cx="390" cy="200" r="9" fill="#cc0000"/>

    `),



  // SUD AFRICA (1928-1994: Prinsenvlag vs 27 Apr 1994+: Nuova Bandiera 2:3 — Wikimedia Commons verbatim)

  SAF: (step?: number) =>
    step === 119 || step === 120 || step === 121 || step === 122
      ? HISTORICAL_FLAGS['UK'](step)
      : step === 117 || step === 118
      ? officialSvgFlag('SAF_1910', 'Unione Sudafricana — Red Ensign (31 Mag 1910 – 1912)')
      : step === 94 || step === 95 || step === 96 || step === 97 || step === 98 || step === 99 || step === 100 || step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118
      ? officialSvgFlag('SAF_1912', 'Unione Sudafricana — South African Red Ensign (1912 – 30 Mag 1928)')
      : step !== undefined && step >= 71
      ? officialSvgFlag('SAF_1994', 'Repubblica del Sudafrica — Bandiera Post-Apartheid 2:3 (27 Aprile 1994+)')
      : officialSvgFlag('SAF_1928', 'Unione / Repubblica Sudafricana — Prinsenvlag (1928–26 Aprile 1994)'),



  // INDIA BRITANNICA (BRITISH RAJ) — Star of India Red Ensign ufficiale (Wikimedia Commons verbatim, 1885–14 Ago 1947)

  RAJ: () =>
    officialSvgFlag(
      'RAJ_BRITISH',
      "Impero Anglo-Indiano (British Raj) — Star of India Red Ensign (1885–14 Agosto 1947)"
    ),

  // INSEGNA DEL VICERÉ E GOVERNATORE GENERALE DELL'INDIA (Union Flag + Star of India Coronata, 1885–14 Ago 1947)

  RAJ_VICEROY: () =>
    officialSvgFlag(
      'RAJ_VICEROY',
      "Insegna Imperiale del Viceré e Governatore Generale dell'India (Union Flag con Stella dell'India Coronata, 1885–14 Agosto 1947)"
    ),



  // DOMINION DEL PAKISTAN (1947–1956) & REPUBBLICA ISLAMICA DEL PAKISTAN (dal 23 marzo 1956)

  PAK: (step?: number) =>
    typeof step === 'number' && step >= 33
      ? officialSvgFlag('PAK_1947', 'Repubblica Islamica del Pakistan (Costituzione del 23 Marzo 1956)')
      : officialSvgFlag('PAK_1947'),

  // DOMINION DELL'INDIA (1947 — Tiranga ufficiale Wikimedia Commons)

  INDIA: () => officialSvgFlag('IND_1947'),

  // STATO PRINCIPESCO DI HYDERABAD (Asafia — file ufficiale Wikimedia Commons)

  HYD: () => officialSvgFlag('HYD_1947'),

  // STATO PRINCIPESCO DI JAMMU E KASHMIR (1936–1953 — file ufficiale Wikimedia Commons)

  KAS: () => officialSvgFlag('KAS_1947'),



  // TERRITORIO DEL BACINO DELLA SAAR (Mandato SdN 1920–1935, step 87/88/89) vs PROTETTORATO DELLA SAAR (1947–1956)
  SAAR_1920: () =>
    officialSvgFlag('SAAR_1920', 'Territorio del Bacino della Saar — Mandato SdN (Blu-Bianco-Nero, 28 Lug 1920 – 1° Mar 1935)'),
  SAAR: (step?: number) =>
    step === 87 || step === 88 || step === 89 || step === 90 || step === 91 || step === 92 || step === 93 || step === 94 || step === 95 || step === 96 || step === 97 || step === 98 || step === 99 || step === 100 || step === 101
      ? officialSvgFlag('SAAR_1920', 'Territorio del Bacino della Saar — Mandato SdN (Blu-Bianco-Nero, 28 Lug 1920 – 1° Mar 1935)')
      : svgWrap(`
      <rect width="1024" height="682" fill="#FFFFFF"/>
      <rect x="0" y="0" width="342" height="273" fill="#002654"/>
      <rect x="0" y="409" width="342" height="273" fill="#002654"/>
      <rect x="478" y="0" width="546" height="273" fill="#CE1126"/>
      <rect x="478" y="409" width="546" height="273" fill="#CE1126"/>
      <image href="${SAAR_FLAG_DATA_URL}" xlink:href="${SAAR_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none"/>
    `, '0 0 1024 682'),




  // REGNO HASCEMITA DI TRANSGIORDANIA — file ufficiale Wikimedia Commons

  JOR: () => officialSvgFlag('JOR_1928'),

  // REPUBBLICA SIRIANA (1932-1958) -> REPUBBLICA ARABA UNITA / RAU (22 Febbraio 1958+) — file ufficiale Wikimedia Commons

  SYR: (step?: number) =>
    typeof step === 'number' && step >= 57
      ? officialSvgFlag('SYR_1980', 'Repubblica Araba Siriana — Tricolore RAU a Due Stelle Verdi (Legge N. 26 · 30 Marzo 1980+)')
      : typeof step === 'number' && step >= 49
      ? officialSvgFlag('SYR_1972', 'Repubblica Araba Siriana — Bandiera FAR con Falco di Quraysh (1° Gennaio 1972 – 1980)')
      : typeof step === 'number' && step >= 40
      ? officialSvgFlag('SYR_1963', 'Repubblica Araba Siriana (Rivoluzione Baath 8 Marzo 1963 — Bandiera a Tre Stelle Verdi)')
      : typeof step === 'number' && step >= 38
      ? officialSvgFlag('SYR_1932', 'Repubblica Araba Siriana (Secessione dalla RAU 28 Set 1961 — Bandiera a Tre Stelle Rosse)')
      : typeof step === 'number' && step >= 35
      ? officialSvgFlag('UAR_1958', 'Repubblica Araba Unita — RAU (22 Febbraio 1958)')
      : officialSvgFlag('SYR_1932'),
  SYR_1963: () =>
    officialSvgFlag('SYR_1963', 'Repubblica Araba Siriana (Rivoluzione Baath 8 Marzo 1963 — Bandiera a Tre Stelle Verdi)'),
  SYR_1972: () =>
    officialSvgFlag('SYR_1972', 'Repubblica Araba Siriana — Bandiera FAR con Falco di Quraysh (1° Gennaio 1972)'),
  SYR_1980: () =>
    officialSvgFlag('SYR_1980', 'Repubblica Araba Siriana — Tricolore RAU a Due Stelle Verdi (30 Marzo 1980 – 2024)'),

  // REPUBBLICA LIBANESE (1943) — file ufficiale Wikimedia Commons
  LEB: () => officialSvgFlag('LEB_1943'),



  // STATO IMPERIALE DELL'IRAN (PERSIA) — Dinastia Pahlavi (Bandiera ufficiale fornita dall'utente, 1024x585)

  // PERSIA QAJAR / PRIMA ERA PAHLAVI (1907–1933) -> IRAN PAHLAVI (1933–1964 / 1964–1979) -> REPUBBLICA ISLAMICA DELL'IRAN (1979–1980+)
  IRN: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 122) {
      return officialSvgFlag('IRN_1896', 'Persia Qajar — Drappo Bianco con Leone e Sole (1896–6 Ott 1907 · Mozaffar ad-Din Shah · Pre-Tricolore Costituzionale)');
    }
    if (s >= 89 && s <= 121) {
      return officialSvgFlag('IRN_1907', 'Impero di Persia — Bandiera di Stato (Costituzione 7 Ott 1907 – 1933 · Verde Pallido, Bianco, Rosa-Rosso con Leone e Sole d’Oro)');
    }
    if (s >= 57 && s < 77) {
      return officialSvgFlag('IRN_1980', 'Repubblica Islamica dell’Iran — Emblema Calligrafico Allah & 22 Allahu Akbar (29 Lug 1980+)');
    }
    if (s >= 56 && s < 77) {
      return officialSvgFlag('IRN_1979', 'Repubblica Islamica dell’Iran — Tricolore Civile/Transitorio Senza Corona né Emblema 1980 (Feb 1979 – Lug 1980)');
    }
    if (s >= 41 && s < 77) {
      return officialSvgFlag('IRN_1964', "Stato Imperiale dell'Iran — Standardizzazione Pahlavi 4:7 (1964–1979)");
    }
    return svgWrap(
      `<image href="${IRN_FLAG_DATA_URL}" xlink:href="${IRN_FLAG_DATA_URL}" width="1024" height="585" preserveAspectRatio="none" />`,
      '0 0 1024 585'
    );
  },
  IRN_1896: () => officialSvgFlag('IRN_1896', 'Persia Qajar — Drappo Bianco con Leone e Sole (1896–6 Ott 1907 · Mozaffar ad-Din Shah · Pre-Tricolore Costituzionale)'),
  IRN_1907: () => officialSvgFlag('IRN_1907', 'Impero di Persia — Bandiera di Stato (Costituzione 7 Ott 1907 – 1933 · Verde Pallido, Bianco, Rosa-Rosso con Leone e Sole d’Oro)'),
  IRN_1964: () => officialSvgFlag('IRN_1964', "Stato Imperiale dell'Iran — Standardizzazione Pahlavi 4:7 (1964–1979)"),
  IRN_1979: () => officialSvgFlag('IRN_1979', 'Repubblica Islamica dell’Iran — Tricolore Transitorio Senza Emblema Lug 1980 (1979–1980)'),
  IRN_1980: () => officialSvgFlag('IRN_1980', 'Repubblica Islamica dell’Iran — Emblema Calligrafico Allah & 22 Allahu Akbar (29 Lug 1980+)'),



  // ARABIA SAUDITA (1938)

  SAU: () =>

    svgWrap(`

      <rect width="600" height="400" fill="#006c35"/>

      <path d="M220 180 C260 160, 340 160, 380 180 C360 190, 240 190, 220 180 Z" fill="#ffffff"/>

      <!-- Spada bianca dei Saud -->

      <rect x="200" y="235" width="200" height="10" fill="#ffffff" rx="2"/>

      <circle cx="195" cy="240" r="7" fill="#ffffff"/>

      <rect x="215" y="225" width="8" height="30" fill="#ffffff"/>

    `),



  // REGNO / REPUBBLICA D'EGITTO (1922-1958) -> REPUBBLICA ARABA UNITA / RAU (22 Febbraio 1958+) — file ufficiale Wikimedia Commons

  EGY: (step?: number) =>
    step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
      ? officialSvgFlag('EGY_1882', "Chedivato d'Egitto — Bandiera Rossa a Una Mezzaluna e Una Stella (1882 – 18 Dic 1914 · Pre-Sultanato)")
      : step === 99 || step === 100 || step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113
      ? officialSvgFlag('EGY_1914', "Regno / Protettorato d'Egitto — Bandiera Rossa a Tre Mezzelune Bianche (1882 – 9 Dic 1923 · Pre-Bandiera Verde)")
      : typeof step === 'number' && step >= 61
      ? officialSvgFlag(
          'EGY_1984',
          "Repubblica Araba d'Egitto — Tricolore con Aquila di Saladino Dorata (4 Ottobre 1984+)"
        )
      : typeof step === 'number' && step >= 49
      ? officialSvgFlag(
          'EGY_1972',
          "Repubblica Araba d'Egitto — Bandiera FAR con Falco di Quraysh (1° Gennaio 1972 – 1984)"
        )
      : typeof step === 'number' && step >= 48
      ? officialSvgFlag(
          'UAR_1958',
          "Repubblica Araba d'Egitto — Bandiera a Due Stelle Verdi (in vigore fino al 31 Dic 1971 · Falco FAR dal 1° Gen 1972)"
        )
      : typeof step === 'number' && step >= 35
      ? officialSvgFlag('UAR_1958', 'Repubblica Araba Unita — RAU (22 Febbraio 1958)')
      : officialSvgFlag('EGY_1922'),
  EGY_1984: () =>
    officialSvgFlag('EGY_1984', "Repubblica Araba d'Egitto — Tricolore con Aquila di Saladino Dorata (4 Ottobre 1984+)"),
  EGY_1972: () =>
    officialSvgFlag('EGY_1972', "Repubblica Araba d'Egitto — Bandiera FAR con Falco di Quraysh (1° Gennaio 1972)"),
  FAR_1972: () =>
    officialSvgFlag('EGY_1972', 'Federazione delle Repubbliche Arabe — Falco di Quraysh (1° Gennaio 1972)'),



  // STATO INDIPENDENTE DI CROAZIA (NDH, 1941-1945) — Bandiera ufficiale fornita dall'utente (1024x412)

  CRO: () =>

    svgWrap(

      `<image href="${CRO_FLAG_DATA_URL}" xlink:href="${CRO_FLAG_DATA_URL}" width="1024" height="412" preserveAspectRatio="none" />`,

      '0 0 1024 412'

    ),



  // REPUBBLICA SOCIALE ITALIANA (RSI, 1943-1945) — Fase Costitutiva Set 1943–Gen 1944 (Tricolore senza stemma sabaudo) & Aquila Repubblicana (D.Lgs. 28 Gen 1944, Step >= 14)

  RSI: (step?: number) => {
    const s = typeof step === 'number' ? step : 14;
    if (s === 13 || s === 83) {
      return officialSvgFlag('RSI_CIVIL', 'Repubblica Sociale Italiana — Fase Costitutiva (Set 1943 – Gen 1944 · Tricolore senza stemma sabaudo)');
    }
    return svgWrap(
      `<image href="${RSI_FLAG_DATA_URL}" xlink:href="${RSI_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },



  // OPERATIONSZONE ALPENVORLAND (OZAV, 1943-1945) — Annessione de facto al Terzo Reich

  OZAV: () =>

    svgWrap(

      `<image href="${GER_FLAG_DATA_URL}" xlink:href="${GER_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

      '0 0 1024 614'

    ),



  // OPERATIONSZONE ADRIATISCHES KÜSTENLAND (OZAK, 1943-1945) — Annessione de facto al Terzo Reich

  OZAK: () =>

    svgWrap(

      `<image href="${GER_FLAG_DATA_URL}" xlink:href="${GER_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

      '0 0 1024 614'

    ),



  // REGNO HASHEMITA DELL'IRAQ (1924–13 Lug 1959) vs REPUBBLICA D'IRAQ DI QASIM (dal 14 Lug 1959)

  IRQ: (step?: number) =>
    step === 98 || step === 99 || step === 100
      ? officialSvgFlag('IRQ_1921', "Regno d'Iraq — Bandiera Hascemita Pre-22 Mar 1924 (1921–1924)")
      : (step ?? 0) >= 68
      ? officialSvgFlag('IRQ_1991', "Repubblica d'Iraq — Tricolore con Takbir Allahu Akbar (14 Gennaio 1991 – 2004)")
      : (step ?? 0) >= 40
      ? officialSvgFlag('IRQ_1963', "Repubblica dell'Iraq — Tricolore a Tre Stelle Verdi (31 Luglio 1963 – 1991)")
      : (step ?? 0) >= 36
      ? officialSvgFlag('IRQ_1959', "Repubblica d'Iraq — Bandiera Repubblicana di Qasim (14 Lug 1959 – 1963)")
      : officialSvgFlag('IRQ_1924'),
  IRQ_1963: () =>
    officialSvgFlag('IRQ_1963', "Repubblica dell'Iraq — Tricolore a Tre Stelle Verdi (31 Luglio 1963 – 1991)"),
  IRQ_1991: () =>
    officialSvgFlag('IRQ_1991', "Repubblica d'Iraq — Tricolore con Takbir Allahu Akbar (14 Gennaio 1991 – 2004)"),



  // AFGHANISTAN — Regno (1931–16 Lug 1973) & Repubblica Transitoria senza corona (17 Lug 1973 – 8 Mag 1974)
  AFG_KINGDOM: () =>
    svgWrap(
      `<image href="${AFG_FLAG_DATA_URL}" xlink:href="${AFG_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    ),
  AFG_1973: () =>
    officialSvgFlag('AFG_1973', 'Repubblica dell’Afghanistan — Bandiera Repubblicana Transitoria Senza Corona (17 Lug 1973 – 8 Mag 1974)'),
  AFG_1974: () =>
    officialSvgFlag('AFG_1974', 'Repubblica dell’Afghanistan — Bandiera Orizzontale con Aquila Repubblicana di Daoud Khan (9 Mag 1974 – 1978)'),
  AFG_1980: () =>
    officialSvgFlag('AFG_1980', 'Repubblica Democratica dell’Afghanistan — Tricolore Regime Parcham con Stemma Socialista (21 Apr 1980 – 29 Nov 1987)'),
  AFG_1987: () =>
    officialSvgFlag('AFG_1987', 'Repubblica dell’Afghanistan — Costituzione Loya Jirga Senza Stella Rossa (30 Nov 1987 – 1992)'),
  AFG_1992: () =>
    officialSvgFlag('AFG_1992', "Stato Islamico dell’Afghanistan — Bandiera Verde-Bianco-Nero con Stemma d'Oro (2 Dic 1992 – 2001)"),
  AFG: (step?: number) => {
    if (step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122) {
      return officialSvgFlag('AFG_1901', 'Emirato dell’Afghanistan — Emiro Habibullah Khan (1901 – 18 Ago 1919 · Pre-Rawalpindi!)');
    }
    if (step === 101 || step === 102) {
      return officialSvgFlag('AFG_1919', "Emirato dell'Afghanistan — Bandiera Nera con Stemma Reale (1919–1921)");
    }
    if (step === 96 || step === 97 || step === 98 || step === 99 || step === 100) {
      return officialSvgFlag('AFG_1921', "Emirato dell'Afghanistan — Bandiera Nera con Ottagramma (1921 – 8 Giu 1926)");
    }
    if (step === 94 || step === 95) {
      return officialSvgFlag('AFG_1926', "Regno dell'Afghanistan — Bandiera Nera di Re Amanullah Khan (1926 – 1° Set 1928)");
    }
    if (step === 93) {
      return officialSvgFlag('AFG_1928', 'Regno dell’Afghanistan — Tricolore di Re Amanullah Khan (Set 1928 – Gen 1929)');
    }
    if (step === 91 || step === 92) {
      return officialSvgFlag('AFG_1929', 'Regno dell’Afghanistan — Bandiera Reale di Mohammed Nadir Shah (Nov 1929 – Ott 1931)');
    }
    if (step !== undefined && step >= 69) {
      return officialSvgFlag('AFG_1992', "Stato Islamico dell’Afghanistan — Bandiera Verde-Bianco-Nero con Stemma d'Oro (2 Dic 1992 – 2001)");
    }
    if (step !== undefined && step >= 64) {
      return officialSvgFlag('AFG_1987', 'Repubblica dell’Afghanistan — Costituzione Loya Jirga Senza Stella Rossa (30 Nov 1987 – 1992)');
    }
    if (step !== undefined && step >= 57) {
      return officialSvgFlag('AFG_1980', 'Repubblica Democratica dell’Afghanistan — Tricolore Regime Parcham con Stemma Socialista (21 Apr 1980 – 29 Nov 1987)');
    }
    if (step !== undefined && step >= 55) {
      return officialSvgFlag('AFG_1978', 'Repubblica Democratica dell’Afghanistan — Bandiera Rossa del Regime PDPA/Khalq (19 Ott 1978 – Apr 1980)');
    }
    if (step !== undefined && step >= 51) {
      return officialSvgFlag('AFG_1974', 'Repubblica dell’Afghanistan — Bandiera Orizzontale con Aquila Repubblicana di Daoud Khan (9 Mag 1974 – 1978)');
    }
    if (step !== undefined && step >= 50) {
      return officialSvgFlag('AFG_1973', 'Repubblica dell’Afghanistan — Bandiera Repubblicana Transitoria Senza Corona (17 Lug 1973 – 8 Mag 1974)');
    }
    return svgWrap(
      `<image href="${AFG_FLAG_DATA_URL}" xlink:href="${AFG_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,
      '0 0 1024 682'
    );
  },



  // TIBET — Bandiera dei Leoni delle Nevi (insegna regionale Kashag) fino al 22 mag 1951; dal 23 mag 1951 (Accordo 17 Punti) bandiera sovrana nazionale RPC

  TIB_SNOW_LION: () =>
    svgWrap(
      `<image href="${TIB_FLAG_DATA_URL}" xlink:href="${TIB_FLAG_DATA_URL}" width="1024" height="640" preserveAspectRatio="none" />`,
      '0 0 1024 640'
    ),

  TIB: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s >= 27) {
      return officialSvgFlag('PRC_1949');
    }
    return HISTORICAL_FLAGS['TIB_SNOW_LION'](step);
  },



  // REPUBBLICA POPOLARE MONGOLA — Insegna 1930-1940 vs Soyombo Tricolore Rosso-Blu-Rosso con Stella (10 Luglio 1945 - 1992 ufficiale Wikimedia Commons)

  MON: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if (s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113 || s === 114 || s === 115 || s === 116 || s === 117) {
      return officialSvgFlag('MON_1911', 'Bogd Khanato di Mongolia — Mongolia Esterna Autonoma (1911–1921)');
    }

    if (s === 98 || s === 99 || s === 100) {
      return officialSvgFlag('MON_1921', 'Mongolia — Governo Rivoluzionario / Bogd Khanato (1921 – 25 Nov 1924)');
    }

    if (s === 92 || s === 93 || s === 94 || s === 95 || s === 96 || s === 97) {
      return officialSvgFlag('MON_1924', 'Repubblica Popolare Mongola — Bandiera 1924–1930');
    }

    if (s >= 69) {

      return officialSvgFlag('MNG_1992', 'Mongolia — Bandiera con Soyombo Senza Stella Comunista (12 Febbraio 1992 – 2011)');

    }

    if (s >= 18) {

      return officialSvgFlag('MON_1945');

    }

    return svgWrap(

      `<image href="${MON_FLAG_DATA_URL}" xlink:href="${MON_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

      '0 0 1024 614'

    );

  },



  // REPUBBLICA POPOLARE DI TANNU TUVA (1935-1941) — Bandiera ufficiale fornita dall'utente

  // REPUBBLICA POPOLARE DI TANNU TUVA — 1935–1941 · 1941–1943 (Lettere Latine TAR) · 1943–1944 (Cirillico ТАР)
  TUV: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 96 || s === 97 || s === 98 || s === 99 || s === 100) {
      return officialSvgFlag('TUV_1921', 'Repubblica Popolare di Tannu Tuva — Bandiera 1921–1926 (Pre-24 Nov 1926)');
    }
    if (s === 92 || s === 93 || s === 94 || s === 95) {
      return officialSvgFlag('TUV_1926', 'Repubblica Popolare di Tannu Tuva — Bandiera 1926–1930');
    }
    if (s >= 13) {
      return officialSvgFlag('TUV_1943', 'Repubblica Popolare di Tannu Tuva (8 Set 1943 – 11 Ott 1944 · Cirillico ТАР)');
    }
    if (s >= 9) {
      return officialSvgFlag('TUV_1941', 'Repubblica Popolare di Tannu Tuva (25 Giu 1941 – 7 Set 1943 · Alfabeto Latino TAR)');
    }
    return svgWrap(
      `<image href="${TUV_FLAG_DATA_URL}" xlink:href="${TUV_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,
      '0 0 1024 512'
    );
  },
  TUV_1941: () => officialSvgFlag('TUV_1941', 'Repubblica Popolare di Tannu Tuva (1941–1943 · Alfabeto Latino TAR)'),
  TUV_1943: () => officialSvgFlag('TUV_1943', 'Repubblica Popolare di Tannu Tuva (1943–1944 · Cirillico ТАР)'),



  // REPUBBLICA DI LIBERIA — Bandiera ufficiale fornita dall'utente

  LBR: () =>

    svgWrap(

      `<image href="${LBR_FLAG_DATA_URL}" xlink:href="${LBR_FLAG_DATA_URL}" width="1024" height="539" preserveAspectRatio="none" />`,

      '0 0 1024 539'

    ),



  // SIAM / THAILANDIA (1912–27 Set 1917 Elefante Bianco SIA_1916 · 28 Set 1917+ TRAIRANGA)

  SIA: (step?: number) =>
    step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
      ? officialSvgFlag('SIA_1855', 'Regno del Siam — Bandiera Rossa con Elefante Bianco (1855–1916)')
      : step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120
      ? officialSvgFlag('SIA_1916', 'Regno del Siam — Bandiera di Stato con Elefante Bianco in Paramenti Reali (Pre-Trairanga 28 Set 1917!)')
      : svgWrap(`

      <rect width="600" height="66.6" fill="#a51931"/>

      <rect y="66.6" width="600" height="66.7" fill="#ffffff"/>

      <rect y="133.3" width="600" height="133.4" fill="#2d2a4a"/>

      <rect y="266.7" width="600" height="66.7" fill="#ffffff"/>

      <rect y="333.4" width="600" height="66.6" fill="#a51931"/>

    `),



  // STATI UNITI / REPUBBLICA FEDERATIVA DEL BRASILE — 21 stelle (1889–1960) · 22 stelle (Apr 1960 Guanabara) · 23 stelle (Mag 1968 Acre)
  BRA_1889: () =>
    svgWrap(
      `<image href="${BRA_FLAG_DATA_URL}" xlink:href="${BRA_FLAG_DATA_URL}" width="1024" height="716" preserveAspectRatio="none" />`,
      '0 0 1024 716'
    ),
  BRA_1960: () => officialSvgFlag('BRA_1960', 'Brasile — Bandiera a 22 Stelle (21 Aprile 1960 – 27 Maggio 1968 · Stato di Guanabara & Brasília)'),
  BRA_1968: () => officialSvgFlag('BRA_1968', 'Repubblica Federativa del Brasile — Bandiera a 23 Stelle (Legge Nº 5.443 del 28 Maggio 1968 · Acre)'),
  BRA_1992: () => officialSvgFlag('BRA_1992', 'Repubblica Federativa del Brasile — Bandiera a 27 Stelle (Legge Nº 8.421 dell’11 Maggio 1992)'),
  BRA: (step?: number) => {
    const s = step ?? 0;
    if (s >= 69 && s < 77) {
      return officialSvgFlag('BRA_1992', 'Repubblica Federativa del Brasile — Bandiera a 27 Stelle (Legge Nº 8.421 dell’11 Maggio 1992)');
    }
    if (s >= 45 && s < 77) {
      return officialSvgFlag('BRA_1968', 'Repubblica Federativa del Brasile — Bandiera a 23 Stelle (Legge Nº 5.443 del 28 Maggio 1968 · Acre)');
    }
    if (s >= 37 && s < 77) {
      return officialSvgFlag('BRA_1960', 'Stati Uniti / Repubblica del Brasile — Bandiera a 22 Stelle (21 Aprile 1960 · Stato di Guanabara & Brasília)');
    }
    return svgWrap(
      `<image href="${BRA_FLAG_DATA_URL}" xlink:href="${BRA_FLAG_DATA_URL}" width="1024" height="716" preserveAspectRatio="none" />`,
      '0 0 1024 716'
    );
  },



  // ARGENTINA — file ufficiale Wikimedia Commons

  ARG: () => officialSvgFlag('ARG_STD'),



  // MESSICO — Stemma 1893–1916 (pre-decreto 20 Set 1916), 1934–1968 & Riforma 16 Set 1968
  MEX_1893: () => officialSvgFlag('MEX_1893', 'Stati Uniti Messicani — Stemma 1893–1916 (Pre-Decreto Carranza 20 Set 1916)'),
  MEX_1968: () => officialSvgFlag('MEX_1968', 'Stati Uniti Messicani — Riforma del 16 Settembre 1968 (Francisco Eppens Helguera)'),
  MEX: (step?: number) => {
    const s = typeof step === 'number' ? step : 0;
    if (s === 110 || s === 111 || s === 112 || s === 113 || s === 114 || s === 115 || s === 116 || s === 117 || s === 118 || s === 119 || s === 120 || s === 121 || s === 122) {
      return officialSvgFlag('MEX_1893', 'Stati Uniti Messicani — Stemma 1893–1916 (Pre-Decreto Carranza 20 Set 1916)');
    }
    if (s >= 45) {
      return officialSvgFlag('MEX_1968', 'Stati Uniti Messicani — Riforma del 16 Settembre 1968 (Francisco Eppens Helguera)');
    }
    return svgWrap(
      `<image href="${MEX_FLAG_DATA_URL}" xlink:href="${MEX_FLAG_DATA_URL}" width="1024" height="584" preserveAspectRatio="none" />`,
      '0 0 1024 584'
    );
  },



  // CILE

  CHL: () => officialSvgFlag('CHL_1817', 'Repubblica del Cile'),



  // COLOMBIA

  COL: () => officialSvgFlag('COL_1861', 'Repubblica di Colombia'),



  // REPUBBLICA PERUVIANA — 1825–31 Marzo 1950 (Escudo de Armas) & Post-31 Marzo 1950 (Decreto Ley N.º 11323: Bandera Nacional senza stemma)

  PRU: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if (s >= 25) {

      return officialSvgFlag('PRU_1950', 'Repubblica del Perù (Bandera Nacional — Decreto Ley N.º 11323, 31 Marzo 1950)');

    }

    return svgWrap(

      `<image href="${PRU_FLAG_DATA_URL}" xlink:href="${PRU_FLAG_DATA_URL}" width="900" height="600" preserveAspectRatio="none" />`,

      '0 0 900 600'

    );

  },



  // VENEZUELA — Pre-1954 (Legge 15 Luglio 1930: 7 stelle ad arco) & Post-17 Febbraio 1954 (Ley de Bandera 1954: con Escudo della República de Venezuela)

  VEN: (step?: number) => {

    const s = typeof step === 'number' ? step : 0;

    if (s === 92 || s === 93 || s === 94 || s === 95 || s === 96 || s === 97 || s === 98 || s === 99 || s === 100 || s === 101 || s === 102 || s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113 || s === 114 || s === 115 || s === 116 || s === 117 || s === 118 || s === 119 || s === 120 || s === 121 || s === 122) {
      return officialSvgFlag('VEN_1905', 'Stati Uniti del Venezuela — Bandiera a 7 Stelle in Cerchio (1905 – 14 Lug 1930)');
    }

    if (s >= 31) {

      return officialSvgFlag('VEN_1954', 'República de Venezuela (Ley de Bandera — 17 Febbraio 1954)');

    }

    return officialSvgFlag('VEN_1930', 'Estados Unidos de Venezuela (15 Luglio 1930)');

  },



  // REPUBBLICA DI HATAY (1938-1939) — File ufficiale Wikimedia Commons
  HAT_1938: () => officialSvgFlag('HAT_1938', 'Stato di Hatay (2 Set 1938 – 29 Giu 1939)'),
  HAT: () => officialSvgFlag('HAT_1938', 'Stato di Hatay (2 Set 1938 – 29 Giu 1939)'),



  // SULTANATO DEL WADAI (pre-2 Giu 1909) — Nessuna bandiera nazionale standardizzata documentata (divieto di bandiere inventate)
  WADAI: () =>
    svgWrap(`
      <title>Sultanato del Wadai (Abéché · fino al 2 Giu 1909) — Nessun vessillo statale standardizzato documentato</title>
      <rect width="600" height="400" fill="#2c241b"/>
      <rect x="16" y="16" width="568" height="368" fill="none" stroke="#c27832" stroke-width="4" stroke-dasharray="10,6"/>
      <text x="300" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="bold" fill="#e6b17a" letter-spacing="4">WADAI</text>
      <text x="300" y="226" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#cbd5e1" letter-spacing="1">NESSUN VESSILLO STATALE DOCUMENTATO</text>
      <text x="300" y="258" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#94a3b8">Sultanato di Ouaddaï · Abéché (pre-Giu 1909)</text>
    `),
  OUADDAI: () => HISTORICAL_FLAGS.WADAI(120),

  // DEFAULT / NEUTRO

  NEU: () =>

    svgWrap(`

      <rect width="600" height="400" fill="#2a333d"/>

      <circle cx="300" cy="200" r="75" fill="#1d242c" stroke="#c9a557" stroke-width="3"/>

      <!-- Bilancia della Giustizia / Neutralità -->

      <line x1="300" y1="150" x2="300" y2="250" stroke="#c9a557" stroke-width="4"/>

      <line x1="250" y1="175" x2="350" y2="175" stroke="#c9a557" stroke-width="4"/>

      <polygon points="235,210 265,210 250,225" fill="#c9a557"/>

      <polygon points="335,210 365,210 350,225" fill="#c9a557"/>

    `),

};



// Aliases for colonies and regional administrations (Vichy & Free France temporal dynamics)

HISTORICAL_FLAGS['F_NAF'] = (s) => (s && s >= 6 && s < 11 ? HISTORICAL_FLAGS['VIC'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_NAF'] = (s) => (s && s >= 11 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['F_AOF'] = (s) => (s && s >= 6 && s < 11 ? HISTORICAL_FLAGS['VIC'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_AOF'] = (s) => (s && s >= 11 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['AOF_VICHY'] = (s) => (s && s >= 11 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['F_AEF'] = (s) => (s && s >= 6 && s <= 76 ? HISTORICAL_FLAGS['FFL_AEF'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_AEF'] = (s) => (s && s >= 7 ? HISTORICAL_FLAGS['FFL_AEF'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['AEF_VICHY'] = (s) => (s && s >= 7 ? HISTORICAL_FLAGS['FFL_AEF'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['FFL'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['F_IND'] = () =>

  svgWrap(

    `<image href="${IND_FLAG_DATA_URL}" xlink:href="${IND_FLAG_DATA_URL}" width="1024" height="683" preserveAspectRatio="none" />`,

    '0 0 1024 683'

  );

HISTORICAL_FLAGS['VIC_IND'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['IND'] = (s) => (s !== undefined && s >= 19 ? HISTORICAL_FLAGS['INDIA'](s) : HISTORICAL_FLAGS['F_IND'](s));

HISTORICAL_FLAGS['INDOCHINA'] = HISTORICAL_FLAGS['F_IND'];

HISTORICAL_FLAGS['INDOCHINE'] = HISTORICAL_FLAGS['F_IND'];

HISTORICAL_FLAGS['PAKISTAN'] = HISTORICAL_FLAGS['PAK'];

HISTORICAL_FLAGS['F_MAD'] = (s) => (s && s >= 6 && s < 11 ? HISTORICAL_FLAGS['VIC'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_MAD'] = (s) => (s && s >= 11 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['F_SOM'] = (s) => (s && s >= 6 && s < 12 ? HISTORICAL_FLAGS['VIC'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_SOM'] = (s) => (s && s >= 12 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['F_SYR'] = (s) => (s && s >= 6 && s < 9 ? HISTORICAL_FLAGS['VIC'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_SYR'] = (s) => (s && s >= 9 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));

HISTORICAL_FLAGS['F_COL'] = (s) => (s && s >= 6 && s < 12 ? HISTORICAL_FLAGS['VIC'](s) : HISTORICAL_FLAGS['FRA'](s));

HISTORICAL_FLAGS['VIC_COL'] = (s) => (s && s >= 12 ? HISTORICAL_FLAGS['FRA'](s) : HISTORICAL_FLAGS['VIC'](s));



// Estensione Storica esaustiva: Tag e Alias dello Stato Francese (Vichy / Pétain)

HISTORICAL_FLAGS['VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['ETAT_FRANCAIS'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['ETAT FRANCAIS'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['ÉTAT_FRANÇAIS'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['ÉTAT FRANÇAIS'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['STATO_FRANCESE'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['STATO FRANCESE'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['FRANCIA_DI_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['FRANCIA DI VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['REGIME_DI_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['REGIME DI VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['VICHY_FRANCE'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['FRANCE_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['AFN_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['AOF_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['MADAGASCAR_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['SOMALIA_FRANCESE_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['SOMALILAND_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['DJIBOUTI_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['GIBUTI_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['SIRIA_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['SYRIA_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['LIBANO_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['LEBANON_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['INDOCHINE_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['INDOCINA_VICHY'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['VICHY_IND'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['VICHY_INDOCHINA'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['PETAIN'] = HISTORICAL_FLAGS['VIC'];

HISTORICAL_FLAGS['PÉTAIN'] = HISTORICAL_FLAGS['VIC'];



// Estensione Storica esaustiva: Tag e Alias della Francia Libera (France Libre / FFL / De Gaulle)

HISTORICAL_FLAGS['FRANCE_LIBRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FRANCE LIBRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FRANCIA_LIBERA'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FRANCIA LIBERA'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FORCES_FRANCAISES_LIBRES'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FORCES FRANCAISES LIBRES'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FORZE_FRANCESI_LIBERE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FORZE FRANCESI LIBERE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FREE_FRANCE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FREE FRANCE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FREE_FRENCH'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['FREE FRENCH'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['AFRICA_FRANCESE_LIBERA'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['AFRICA FRANCESE LIBERA'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['AFRIQUE_FRANCAISE_LIBRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['AFRIQUE FRANCAISE LIBRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['CONSEIL_DEFENSE_EMPIRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['CONSEIL DE DEFENSE DE L\'EMPIRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['CONSEIL DE DÉFENSE DE L\'EMPIRE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['DE_GAULLE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['DE GAULLE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['CHARLES_DE_GAULLE'] = HISTORICAL_FLAGS['FFL_AEF'];

HISTORICAL_FLAGS['CHARLES DE GAULLE'] = HISTORICAL_FLAGS['FFL_AEF'];



// Enclave / regional aliases

HISTORICAL_FLAGS['ALB_1912'] = () =>
  officialSvgFlag('ALB_1912', "Governo Provvisorio d'Albania — Aquila Bicipite Nera su Rosso (1912 – 6 Mar 1914 · Pre-Wied)");
HISTORICAL_FLAGS['CRETE_1898'] = () =>
  officialSvgFlag('CRETE_1898', 'Stato Cretese — Bandiera Autonoma Azzurra con Croce Bianca e Cantone Rosso (1898 – 30 Nov 1913 · Enosis 1° Dic 1913)');
HISTORICAL_FLAGS['CRETE'] = HISTORICAL_FLAGS['CRETE_1898'];
HISTORICAL_FLAGS['CRETAN_STATE'] = HISTORICAL_FLAGS['CRETE_1898'];
HISTORICAL_FLAGS['STATO_CRETESE'] = HISTORICAL_FLAGS['CRETE_1898'];
HISTORICAL_FLAGS['MAR_1666'] = () =>
  officialSvgFlag('MAR_1666', 'Sultanato del Marocco — Bandiera Rossa Piena Alawide (1666 – 16 Nov 1915 · Pre-Stella Verde!)');
HISTORICAL_FLAGS['QING_1889'] = () =>
  officialSvgFlag('QING_1889', 'Impero Qing — Bandiera Imperiale Gialla con Drago Azzurro (1889 – 11 Feb 1912)');
HISTORICAL_FLAGS['QING'] = HISTORICAL_FLAGS['QING_1889'];
HISTORICAL_FLAGS['QING_EMPIRE'] = HISTORICAL_FLAGS['QING_1889'];
HISTORICAL_FLAGS['XINHAI_1911'] = () =>
  officialSvgFlag('XINHAI_1911', 'Province Rivoluzionarie Xinhai — Stendardo a 18 Stelle di Wuchang (Ott 1911 – Gen 1912)');
HISTORICAL_FLAGS['XINHAI'] = HISTORICAL_FLAGS['XINHAI_1911'];
HISTORICAL_FLAGS['WUCHANG_1911'] = HISTORICAL_FLAGS['XINHAI_1911'];
HISTORICAL_FLAGS['USA_46'] = () =>
  officialSvgFlag('USA_46', "Stati Uniti d'America — Bandiera a 46 Stelle (4 Lug 1908 – 3 Lug 1912)");
HISTORICAL_FLAGS['SAF_1910'] = () =>
  officialSvgFlag('SAF_1910', 'Unione Sudafricana — Red Ensign (31 Mag 1910 – 1912)');
HISTORICAL_FLAGS['CAPE_COL_1876'] = () =>
  officialSvgFlag('CAPE_COL_1876', 'Colonia del Capo — Blue Ensign (1876 – 30 Mag 1910)');
HISTORICAL_FLAGS['CAPE_COL'] = HISTORICAL_FLAGS['CAPE_COL_1876'];
HISTORICAL_FLAGS['NATAL_COL_1875'] = () =>
  officialSvgFlag('NATAL_COL_1875', 'Colonia di Natal — Blue Ensign (1875 – 30 Mag 1910)');
HISTORICAL_FLAGS['NATAL_COL'] = HISTORICAL_FLAGS['NATAL_COL_1875'];
HISTORICAL_FLAGS['TVL_COL_1904'] = () =>
  officialSvgFlag('TVL_COL_1904', 'Colonia del Transvaal — Blue Ensign (1904 – 30 Mag 1910)');
HISTORICAL_FLAGS['TRANSVAAL'] = HISTORICAL_FLAGS['TVL_COL_1904'];
HISTORICAL_FLAGS['ORC_1904'] = () =>
  officialSvgFlag('ORC_1904', 'Colonia del Fiume Orange — Blue Ensign (1904 – 30 Mag 1910)');
HISTORICAL_FLAGS['ORANGE_COL'] = HISTORICAL_FLAGS['ORC_1904'];
HISTORICAL_FLAGS['SIA_1855'] = () =>
  officialSvgFlag('SIA_1855', 'Regno del Siam — Elefante Bianco (1855–1916)');
HISTORICAL_FLAGS['SLV_1875'] = () =>
  officialSvgFlag('SLV_1875', 'Repubblica di El Salvador (1875 – 16 Mag 1912)');
HISTORICAL_FLAGS['NGA_NORTH_1900'] = () =>
  officialSvgFlag('NGA_NORTH_1900', 'Protettorato della Nigeria Settentrionale — Blue Ensign (1900 – 31 Dic 1913)');
HISTORICAL_FLAGS['NGA_SOUTH_1900'] = () =>
  officialSvgFlag('NGA_SOUTH_1900', 'Colonia e Protettorato della Nigeria Meridionale — Blue Ensign (1900 – 31 Dic 1913)');
HISTORICAL_FLAGS['EGY_1882'] = () =>
  officialSvgFlag('EGY_1882', "Chedivato d'Egitto — Bandiera Rossa a Una Mezzaluna e Una Stella (1882 – 18 Dic 1914 · Pre-Sultanato)");
HISTORICAL_FLAGS['EGY_1914'] = () =>
  officialSvgFlag('EGY_1914', "Regno d'Egitto — Bandiera Rossa a Tre Mezzelune Bianche (1882 – 9 Dic 1923 · Pre-Bandiera Verde)");
HISTORICAL_FLAGS['MEMEL_1920'] = () =>
  officialSvgFlag('MEMEL_1920', 'Territorio di Memel / Klaipėda — Mandato SdN / Alto Commissario Francese (1920 – Gen 1923)');
HISTORICAL_FLAGS['FER_1920'] = () =>
  officialSvgFlag('FER_1920', "Repubblica dell'Estremo Oriente — Bandiera Д.В.Р. (1920 – Nov 1922)");
HISTORICAL_FLAGS['FER'] = HISTORICAL_FLAGS['FER_1920'];
HISTORICAL_FLAGS['LIT_CEN_1920'] = () =>
  officialSvgFlag('LIT_CEN_1920', 'Repubblica della Lituania Centrale — Aquila Bianca e Vytis (1920 – Apr 1922)');
HISTORICAL_FLAGS['LIT_CEN'] = HISTORICAL_FLAGS['LIT_CEN_1920'];
HISTORICAL_FLAGS['GEO_SSR_1921'] = () =>
  officialSvgFlag('GEO_SSR_1921', 'RSS di Georgia — Bandiera ССРГ (25 Feb 1921 – Dic 1922)');
HISTORICAL_FLAGS['GEO_SSR'] = HISTORICAL_FLAGS['GEO_SSR_1921'];
HISTORICAL_FLAGS['ARM_SSR_1920'] = () =>
  officialSvgFlag('ARM_SSR_1920', "RSS d'Armenia — Bandiera ССРА (1920–1922)");
HISTORICAL_FLAGS['ARM_SSR'] = HISTORICAL_FLAGS['ARM_SSR_1920'];
HISTORICAL_FLAGS['AZE_SSR_1920'] = () =>
  officialSvgFlag('AZE_SSR_1920', "RSS d'Azerbaigian — Bandiera con Mezzaluna e Stella (Apr 1920 – Mag 1921)");
HISTORICAL_FLAGS['AZE_SSR_1921'] = () =>
  officialSvgFlag('AZE_SSR_1921', "RSS d'Azerbaigian — Bandiera 1921–1922 (Pre-TSFSR)");
HISTORICAL_FLAGS['AZE_SSR'] = (step?: number) =>
  step === 101 ? HISTORICAL_FLAGS['AZE_SSR_1920']() : HISTORICAL_FLAGS['AZE_SSR_1921']();
HISTORICAL_FLAGS['GEO_1918'] = () =>
  officialSvgFlag('GEO_1918', 'Repubblica Democratica di Georgia — Bordeaux con Cantone Nero-Bianco (1918 – Feb 1921)');
HISTORICAL_FLAGS['GEO_DR'] = HISTORICAL_FLAGS['GEO_1918'];
HISTORICAL_FLAGS['HAIL_1920'] = () =>
  officialSvgFlag('HAIL_1920', "Emirato del Jabal Shammar (Ha’il · Al Rashid · Pre-2 Nov 1921)");
HISTORICAL_FLAGS['HAIL'] = HISTORICAL_FLAGS['HAIL_1920'];
HISTORICAL_FLAGS['GILAN_1920'] = () =>
  officialSvgFlag('GILAN_1920', 'Repubblica Socialista Sovietica di Gilan — Rasht (Giu 1920 – Autunno 1921)');
HISTORICAL_FLAGS['GILAN'] = HISTORICAL_FLAGS['GILAN_1920'];
HISTORICAL_FLAGS['CAN_1868'] = () =>
  officialSvgFlag('CAN_1868', 'Dominion del Canada — Canadian Red Ensign (1868 – 20 Nov 1921)');
HISTORICAL_FLAGS['AFG_1919'] = () =>
  officialSvgFlag('AFG_1919', "Emirato dell'Afghanistan — Bandiera Nera 1919–1921");
HISTORICAL_FLAGS['NEJD_1913'] = () =>
  officialSvgFlag('NEJD_1913', 'Emirato del Nejd e Hasa — Bandiera Verde con Shahada, Spade e Banda Bianca (Pre-Ago 1921)');
HISTORICAL_FLAGS['LIE_1852'] = () =>
  officialSvgFlag('LIE_1852', 'Principato del Liechtenstein — Bande Verticali Rosso-Blu (1852 – 4 Ott 1921)');
HISTORICAL_FLAGS['KUW_1914'] = () =>
  officialSvgFlag('KUW_1914', 'Sceiccato del Kuwait — Bandiera Rossa con Iscrizione كويت (1914–1921)');
HISTORICAL_FLAGS['PRIAMURYE_1921'] = () =>
  officialSvgFlag('PRIAMURYE_1921', "Governo Provvisorio dell'Amur (Vladivostok / Merkulov — Tricolore Bianco 1921–1922)");
HISTORICAL_FLAGS['PRIAMURYE'] = HISTORICAL_FLAGS['PRIAMURYE_1921'];
HISTORICAL_FLAGS['UKR_SSR'] = () => HISTORICAL_FLAGS['UKR_SSR_1919']();
HISTORICAL_FLAGS['BLR_SSR'] = () => HISTORICAL_FLAGS['BLR_SSR_1919']();
HISTORICAL_FLAGS['MEMEL'] = (step?: number) =>
  step === 99 || step === 100 || step === 101
    ? HISTORICAL_FLAGS['MEMEL_1920']()
    : HISTORICAL_FLAGS['LIT'](step);

HISTORICAL_FLAGS['IT'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['ITALIA'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['REPUBBLICA ITALIANA'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['REPUBBLICA_ITALIANA'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['ITA_REP'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['IT_1947'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['TLT'] = HISTORICAL_FLAGS['AMG'];

HISTORICAL_FLAGS['FTT'] = HISTORICAL_FLAGS['AMG'];

HISTORICAL_FLAGS['STO'] = HISTORICAL_FLAGS['AMG'];

HISTORICAL_FLAGS['TERRITORIO LIBERO DI TRIESTE'] = HISTORICAL_FLAGS['AMG'];

HISTORICAL_FLAGS['TERRITORIO_LIBERO_DI_TRIESTE'] = HISTORICAL_FLAGS['AMG'];

HISTORICAL_FLAGS['VUJA'] = () =>
  svgWrap(
    `<title>Territorio Libero di Trieste — Zona B (VUJA): bandiera FNRJ adottata de facto dall'amministrazione militare jugoslava in assenza di vessillo zonale esclusivo</title><image href="${FNRJ_FLAG_DATA_URL}" xlink:href="${FNRJ_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,
    '0 0 1024 512'
  );

HISTORICAL_FLAGS['VUJA_FTT'] = HISTORICAL_FLAGS['VUJA'];

HISTORICAL_FLAGS['TLT_B'] = HISTORICAL_FLAGS['VUJA'];

HISTORICAL_FLAGS['FTT_B'] = HISTORICAL_FLAGS['VUJA'];

HISTORICAL_FLAGS['STT_B'] = HISTORICAL_FLAGS['VUJA'];

HISTORICAL_FLAGS['ZONA_B_TLT'] = HISTORICAL_FLAGS['VUJA'];

HISTORICAL_FLAGS['FNRJ'] = HISTORICAL_FLAGS['DFJ'];

HISTORICAL_FLAGS['SFRJ'] = HISTORICAL_FLAGS['DFJ'];

HISTORICAL_FLAGS['JUGOSLAVIA'] = HISTORICAL_FLAGS['DFJ'];

HISTORICAL_FLAGS['ZARA'] = HISTORICAL_FLAGS['ITA'];

HISTORICAL_FLAGS['FIUME_1920'] = () =>
  officialSvgFlag('FIUME_1920', 'Stato libero di Fiume — Tricolore Cremisi-Giallo-Blu (#AD0031 / #FFDE18 / #006BAD · 1920–1924)');
HISTORICAL_FLAGS['FIUME'] = HISTORICAL_FLAGS['FIUME_1920'];
HISTORICAL_FLAGS['GRE_1863'] = () =>
  officialSvgFlag('GRE_1863', 'Regno di Grecia — Bandiera Reale con Corona (1863 – 24 Mar 1924)');
HISTORICAL_FLAGS['MON_1921'] = () =>
  officialSvgFlag('MON_1921', 'Mongolia — Governo Rivoluzionario / Bogd Khanato (1921 – 25 Nov 1924)');
HISTORICAL_FLAGS['BUKHARA_1921'] = () =>
  officialSvgFlag('BUKHARA_1921', 'Repubblica Sovietica Popolare di Bukhara — BPSR (1921–1924)');
HISTORICAL_FLAGS['BUKHARA'] = HISTORICAL_FLAGS['BUKHARA_1921'];
HISTORICAL_FLAGS['KHOREZM_1923'] = () =>
  officialSvgFlag('KHOREZM_1923', 'Repubblica Socialista Sovietica di Khorezm — KhSSR (1920–1924)');
HISTORICAL_FLAGS['KHOREZM'] = HISTORICAL_FLAGS['KHOREZM_1923'];
HISTORICAL_FLAGS['IRQ_1921'] = () =>
  officialSvgFlag('IRQ_1921', "Regno d'Iraq — Bandiera Hascemita Pre-22 Mar 1924 (1921–1924)");

HISTORICAL_FLAGS['RUTHENIA'] = HISTORICAL_FLAGS['CZE'];

HISTORICAL_FLAGS['PANAMA_CANAL'] = HISTORICAL_FLAGS['USA'];

HISTORICAL_FLAGS['PAN'] = () =>

  svgWrap(

    `<image href="${PAN_FLAG_DATA_URL}" xlink:href="${PAN_FLAG_DATA_URL}" width="1024" height="683" preserveAspectRatio="none" />`,

    '0 0 1024 683'

  );

HISTORICAL_FLAGS['CUB'] = () =>

  svgWrap(

    `<image href="${CUB_FLAG_DATA_URL}" xlink:href="${CUB_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,

    '0 0 1024 512'

  );

HISTORICAL_FLAGS['ECU'] = () =>

  svgWrap(

    `<image href="${ECU_FLAG_DATA_URL}" xlink:href="${ECU_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

    '0 0 1024 682'

  );

HISTORICAL_FLAGS['BOL'] = () =>

  svgWrap(

    `<image href="${BOL_FLAG_DATA_URL}" xlink:href="${BOL_FLAG_DATA_URL}" width="1024" height="698" preserveAspectRatio="none" />`,

    '0 0 1024 698'

  );

// PARAGUAY (1842-1954: stemma 1842; dal 15 luglio 1954 / Step >= 31: stemma 1954-1988 — file ufficiali Wikimedia Commons)

HISTORICAL_FLAGS['PAR'] = (step?: number) => {

  const s = typeof step === 'number' ? step : 0;

  if (s >= 67) {

    return officialSvgFlag('PAR_1990', 'Repubblica del Paraguay — Stemma semplificato (1990–2013)');

  }

  return s >= 31

    ? officialSvgFlag('PAR_1954', 'Repubblica del Paraguay (1954–1988)')

    : officialSvgFlag('PAR_1842');

};

HISTORICAL_FLAGS['PAR_1842'] = () => officialSvgFlag('PAR_1842');

HISTORICAL_FLAGS['PAR_1954'] = () => officialSvgFlag('PAR_1954', 'Repubblica del Paraguay (1954–1988)');

HISTORICAL_FLAGS['PAR_1990'] = () => officialSvgFlag('PAR_1990', 'Repubblica del Paraguay — Stemma semplificato (1990–2013)');

HISTORICAL_FLAGS['URU'] = () =>

  svgWrap(

    `<image href="${URU_FLAG_DATA_URL}" xlink:href="${URU_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

    '0 0 1024 682'

  );

HISTORICAL_FLAGS['GTM'] = () =>

  svgWrap(

    `<image href="${GTM_FLAG_DATA_URL}" xlink:href="${GTM_FLAG_DATA_URL}" width="960" height="600" preserveAspectRatio="none" />`,

    '0 0 960 600'

  );

HISTORICAL_FLAGS['SLV'] = (step?: number) =>
  step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
    ? officialSvgFlag('SLV_1875', 'Repubblica di El Salvador — Bandiera a Strisce e 14 Stelle (1875 – 16 Mag 1912)')
    : svgWrap(

    `<image href="${SLV_FLAG_DATA_URL}" xlink:href="${SLV_FLAG_DATA_URL}" width="960" height="542" preserveAspectRatio="none" />`,

    '0 0 960 542'

  );

HISTORICAL_FLAGS['HND'] = () =>

  svgWrap(

    `<image href="${HND_FLAG_DATA_URL}" xlink:href="${HND_FLAG_DATA_URL}" width="1024" height="512" preserveAspectRatio="none" />`,

    '0 0 1024 512'

  );

HISTORICAL_FLAGS['HON'] = HISTORICAL_FLAGS['HND'];

HISTORICAL_FLAGS['NIC'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 0;
  if (s === 121 || s === 122) {
    return officialSvgFlag('NIC_1896', 'Repubblica del Nicaragua — Bandiera Storica (1896 – 3 Set 1908 · Pres. José Santos Zelaya)');
  }
  if (s >= 48 && s < 77) {
    return officialSvgFlag('NIC_1971', 'Repubblica del Nicaragua (Standardizzazione Vessillologica 27 Agosto 1971)');
  }
  return svgWrap(

    `<image href="${NIC_FLAG_DATA_URL}" xlink:href="${NIC_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

    '0 0 1024 614'

  );
};
HISTORICAL_FLAGS['NIC_1971'] = () => officialSvgFlag('NIC_1971', 'Repubblica del Nicaragua (Standardizzazione Vessillologica 27 Agosto 1971)');

HISTORICAL_FLAGS['CRI'] = () =>

  svgWrap(

    `<image href="${CRI_FLAG_DATA_URL}" xlink:href="${CRI_FLAG_DATA_URL}" width="1000" height="600" preserveAspectRatio="none" />`,

    '0 0 1000 600'

  );

HISTORICAL_FLAGS['CRC'] = HISTORICAL_FLAGS['CRI'];

HISTORICAL_FLAGS['DOM'] = () =>

  svgWrap(

    `<image href="${DOM_FLAG_DATA_URL}" xlink:href="${DOM_FLAG_DATA_URL}" width="1024" height="682" preserveAspectRatio="none" />`,

    '0 0 1024 682'

  );

HISTORICAL_FLAGS['HAI_1964'] = () =>
  officialSvgFlag('HAI_1964', 'Repubblica di Haiti — Bicolore Verticale Nero-Rosso Duvalier (21 Giu 1964 – Feb 1986)');
HISTORICAL_FLAGS['HAI_1986'] = () =>
  officialSvgFlag('HAI_1986', 'Repubblica di Haiti — Bicolore Orizzontale Blu-Rosso con Stemma Ripristinato (25 Febbraio 1986+)');
HISTORICAL_FLAGS['HAI'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 0;
  if (s >= 63 && s < 77) {
    return officialSvgFlag('HAI_1986', 'Repubblica di Haiti — Bandiera Blu-Rosso Ripristinata post-Duvalier (25 Febbraio 1986+)');
  }
  if (s >= 41 && s < 77) {
    return officialSvgFlag('HAI_1964', 'Repubblica di Haiti — Costituzione Duvalier del 21 Giugno 1964 (Nero-Rosso Verticale)');
  }
  return svgWrap(
    `<image href="${HAI_FLAG_DATA_URL}" xlink:href="${HAI_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,
    '0 0 1024 614'
  );
};

HISTORICAL_FLAGS['LUX'] = () =>

  svgWrap(

    `<image href="${LUX_FLAG_DATA_URL}" xlink:href="${LUX_FLAG_DATA_URL}" width="1024" height="614" preserveAspectRatio="none" />`,

    '0 0 1024 614'

  );

HISTORICAL_FLAGS['ICE'] = (step?: number) => {

  const s = typeof step === 'number' ? step : 0;

  if (s === 103) {
    return officialSvgFlag('ISL_1918', "Regno d'Islanda — Atto d'Unione (1° Dic 1918 – 16 Giu 1944)");
  }

  if (s >= 15) {

    return officialSvgFlag('ICE_1944', "Repubblica d'Islanda (17 Giugno 1944 — Legge n. 34/1944)");

  }

  return officialSvgFlag('ICE_1918', "Regno d'Islanda (1918–1944)");

};

HISTORICAL_FLAGS['NEP_1962'] = () =>
  officialSvgFlag('NEP_1962', 'Regno del Nepal — Costituzione del 16 Dicembre 1962 (Sole & Luna geometrici senza volti)', 'xMidYMid meet');
HISTORICAL_FLAGS['NEP'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 0;
  if (s >= 39) {
    return officialSvgFlag('NEP_1962', 'Regno del Nepal — Costituzione del 16 Dicembre 1962', 'xMidYMid meet');
  }
  return svgWrap(
    `<image href="${NEP_FLAG_DATA_URL}" xlink:href="${NEP_FLAG_DATA_URL}" width="294" height="435" preserveAspectRatio="xMidYMid meet" />`,
    '0 0 294 435',
    'xMidYMid meet'
  );
};
HISTORICAL_FLAGS['BHU_1956'] = () =>
  officialSvgFlag('BHU_1956', 'Regno del Bhutan — Versione 1956–1968 (Drago Bianco ingrandito)');
HISTORICAL_FLAGS['BHU_1969'] = () =>
  officialSvgFlag('BHU_1969', 'Regno del Bhutan — Riforma Arancio-Zafferano del 1969 (2:3)');
HISTORICAL_FLAGS['BHU'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 0;
  if (s >= 46) {
    return officialSvgFlag('BHU_1969', 'Regno del Bhutan — Riforma Arancio-Zafferano del 1969 (2:3)');
  }
  if (s >= 34) {
    return officialSvgFlag('BHU_1956', 'Regno del Bhutan — Riforma del 1956–1968 (Drago Bianco)');
  }
  return svgWrap(
    `<image href="${BHU_FLAG_DATA_URL}" xlink:href="${BHU_FLAG_DATA_URL}" width="250" height="200" preserveAspectRatio="none" />`,
    '0 0 250 200'
  );
};

HISTORICAL_FLAGS['BHUTAN'] = HISTORICAL_FLAGS['BHU'];

HISTORICAL_FLAGS['TIBET'] = HISTORICAL_FLAGS['TIB'];

HISTORICAL_FLAGS['ALB'] = (step?: number) => {

  const s = typeof step === 'number' ? step : 0;

  if (s === 115 || s === 116 || s === 117 || s === 118 || s === 119 || s === 120 || s === 121 || s === 122) {
    return officialSvgFlag('ALB_1912', "Governo Provvisorio d'Albania — Aquila Bicipite Nera su Rosso (1912 – 6 Mar 1914 · NO Stemma Wied!)");
  }
  if (s === 102 || s === 103 || s === 104 || s === 105 || s === 106 || s === 107 || s === 108 || s === 109 || s === 110 || s === 111 || s === 112 || s === 113 || s === 114) {
    return officialSvgFlag('ALB_1914', "Principato d'Albania — Aquila con Stella Bianca (1914 – 20 Gen 1920)");
  }
  if (s === 97 || s === 98 || s === 99 || s === 100 || s === 101) {
    return officialSvgFlag('ALB_1920', "Principato d'Albania — Bandiera 1920–1926 (Pre-Repubblica 21 Gen 1925)");
  }
  if (s === 96) {
    return officialSvgFlag('ALB_1925', "Repubblica Albanese — Aquila Bicipite senza Elmo (21 Gen 1925 – Lug 1926)");
  }
  if (s === 94 || s === 95) {
    return officialSvgFlag('ALB_1926', "Repubblica d'Albania — Bandiera senza Elmo di Skanderbeg (1926 – 31 Ago 1928)");
  }

  if (s === 93 || s === 92 || s === 91 || s === 90 || s === 89 || s === 88) {
    return officialSvgFlag('ALB_1928', "Regno d'Albania — Bandiera di Re Zog I con Elmo di Skanderbeg (1° Set 1928 – 27 Giu 1934)");
  }

  if (s >= 69 && s < 77) {

    return officialSvgFlag('ALB_1992', "Repubblica d'Albania — Aquila Bicipite Senza Stella Rossa (7 Aprile 1992 – 2002)");

  }

  if ((s >= 19 && s < 77) || s === 85) {

    return officialSvgFlag('ALB_1946');

  }

  if (s >= 16) {

    return officialSvgFlag('ALB_1944');

  }

  if (s >= 13) {

    return officialSvgFlag('ALB_1943', "Regno d'Albania (Alto Consiglio di Reggenza sotto Occupazione Tedesca, 1943–1944)");

  }

  if (s >= 4) {

    return officialSvgFlag('ALB_1939', "Regno d'Albania — Unione Personale con il Regno d'Italia (1939–1943)");

  }

  return svgWrap(

    `<image href="${ALB_FLAG_DATA_URL}" xlink:href="${ALB_FLAG_DATA_URL}" width="1024" height="683" preserveAspectRatio="none" />`,

    '0 0 1024 683'

  );

};

HISTORICAL_FLAGS['ALBANIA'] = HISTORICAL_FLAGS['ALB'];

HISTORICAL_FLAGS['REGNO D\'ALBANIA'] = HISTORICAL_FLAGS['ALB'];

HISTORICAL_FLAGS['MBRETERIA SHQIPTARE'] = HISTORICAL_FLAGS['ALB'];

HISTORICAL_FLAGS['SHQIPERIA'] = HISTORICAL_FLAGS['ALB'];

HISTORICAL_FLAGS['AL'] = HISTORICAL_FLAGS['ALB'];



HISTORICAL_FLAGS['SAU_1973'] = () =>
  officialSvgFlag('SAU_1973', "Regno dell'Arabia Saudita — Bandiera Verde Standardizzata senza Banda Bianca (dal 15 Mar 1973)");

HISTORICAL_FLAGS['SAU'] = (step?: number) =>
  step === 101 || step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110 || step === 111 || step === 112 || step === 113 || step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
    ? officialSvgFlag('NEJD_1913', step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122 ? 'Emirato del Nejd — Bandiera Verde con Shahada, Spade e Banda Bianca (Ibn Saud · NO Al-Hasa fino a Mag 1913!)' : 'Emirato del Nejd e Hasa — Bandiera Verde con Shahada, Spade e Banda Bianca (Pre-Ago 1921)')
    : typeof step === 'number' && (step === 96 || step === 97 || step === 98 || step === 99 || step === 100)
    ? officialSvgFlag('NEJD_1921', 'Sultanato del Nejd — Bandiera Verde con Shahada e Spada (1921 – 7 Gen 1926)')
    : typeof step === 'number' && (step === 95 || step === 94 || step === 93 || step === 92 || step === 91 || step === 90)
    ? officialSvgFlag('SAU_HEJAZ_NEJD', "Regno del Hejaz e Sultanato del Nejd — Bandiera Verde Pre-Unificazione (1926 – 22 Set 1932)")
    : typeof step === 'number' && step === 89
    ? officialSvgFlag('SAU_1932', "Regno dell'Arabia Saudita — Prima Bandiera Unificata con Banda Bianca (23 Set 1932 – 1934)")
    : typeof step === 'number' && step >= 50
    ? HISTORICAL_FLAGS['SAU_1973']()
    : typeof step === 'number' && step === 0
    ? officialSvgFlag('SAU_1934', "Regno dell'Arabia Saudita (Versione 1934–1938 con bordo bianco)")
    : svgWrap(
        `<image href="${SAU_FLAG_DATA_URL}" xlink:href="${SAU_FLAG_DATA_URL}" width="1024" height="792" preserveAspectRatio="none" />`,
        '0 0 1024 792'
      );

HISTORICAL_FLAGS['SAU_1932'] = () =>
  officialSvgFlag('SAU_1932', "Regno dell'Arabia Saudita — Prima Bandiera Unificata con Banda Bianca (23 Set 1932 – 1934)");

HISTORICAL_FLAGS['SAU_HEJAZ_NEJD'] = () =>
  officialSvgFlag('SAU_HEJAZ_NEJD', "Regno del Hejaz e del Nejd — Bandiera Verde Pre-Unificazione (1926 – 22 Set 1932)");

HISTORICAL_FLAGS['CCP_CHI_1931'] = () =>
  officialSvgFlag('CCP_CHI_1931', 'Repubblica Sovietica Cinese — Bandiera del I Congresso (Ruijin, 7 Nov 1931)');

HISTORICAL_FLAGS['SPR_1785'] = () =>
  officialSvgFlag('SPR_1785', 'Regno di Spagna — Bandiera Reale Rosso-Giallo-Rosso (Alfonso XIII, fino al 13 Apr 1931)');

HISTORICAL_FLAGS['SENUSSI'] = () =>
  officialSvgFlag('SENUSSI', 'Ordine Senussita — Roccaforte di Kufra (Mezzaluna e Stella Bianca su Campo Nero, fino al 20 Gen 1931)');
HISTORICAL_FLAGS['SENUSSIA'] = HISTORICAL_FLAGS['SENUSSI'];
HISTORICAL_FLAGS['KUFRA'] = HISTORICAL_FLAGS['SENUSSI'];
HISTORICAL_FLAGS['CYRENAICA_SENUSSI'] = HISTORICAL_FLAGS['SENUSSI'];

HISTORICAL_FLAGS['CCP_CHI_1927'] = () =>
  officialSvgFlag('CCP_CHI_1927', 'Partito Comunista Cinese / Armata Rossa — Base Rurale dello Jiangxi (Pre-Ruijin 7 Nov 1931)');

HISTORICAL_FLAGS['BEIYANG_1912'] = () =>
  officialSvgFlag('BEIYANG_1912', 'Repubblica di Cina — Governo Beiyang (Bandiera a Cinque Colori, 1912–1928)');
HISTORICAL_FLAGS['EMP_CHINA_1915'] = () =>
  officialSvgFlag('EMP_CHINA_1915', 'Impero di Cina — Bandiera Imperiale Hongxian / Yuan Shikai (12 Dic 1915 – 22 Mar 1916)');
HISTORICAL_FLAGS['BEIYANG'] = (step?: number) =>
  step === 111 ? HISTORICAL_FLAGS['EMP_CHINA_1915']() : HISTORICAL_FLAGS['BEIYANG_1912']();
HISTORICAL_FLAGS['CHI_BEIYANG'] = HISTORICAL_FLAGS['BEIYANG_1912'];

HISTORICAL_FLAGS['SAF_1912'] = () =>
  officialSvgFlag('SAF_1912', 'Unione Sudafricana — South African Red Ensign (1912 – 30 Mag 1928)');

HISTORICAL_FLAGS['ALB_1926'] = () =>
  officialSvgFlag('ALB_1926', "Repubblica d'Albania — Bandiera senza Elmo di Skanderbeg (1926 – 31 Ago 1928)");

HISTORICAL_FLAGS['AFG_1926'] = () =>
  officialSvgFlag('AFG_1926', "Regno dell'Afghanistan — Bandiera Nera di Re Amanullah Khan (1926 – 1° Set 1928)");

HISTORICAL_FLAGS['POL_1919'] = () =>
  officialSvgFlag('POL_1919', 'Seconda Repubblica di Polonia — Bandiera Statale 1919–1928 (Pre-28 Mar 1928)');

HISTORICAL_FLAGS['JOR_1921'] = () =>
  officialSvgFlag('JOR_1921', 'Emirato di Transgiordania — Bandiera 1921–1928 (Senza Stella · Pre-16 Apr 1928)');

HISTORICAL_FLAGS['ARARAT_MT_1927'] = () =>
  officialSvgFlag('ARARAT_MT_1927', 'Repubblica Curda di Ararat — Tricolore con Emblema Solare e Vette (28 Ott 1927)');

HISTORICAL_FLAGS['AFG_1928'] = () =>
  officialSvgFlag('AFG_1928', 'Regno dell’Afghanistan — Tricolore di Re Amanullah Khan (Set 1928 – Gen 1929)');

HISTORICAL_FLAGS['UKR_SSR_1919'] = () =>
  officialSvgFlag('UKR_SSR_1919', 'RSS Ucraina — Bandiera Costituzionale 1919–1929 (Capitale Charkov · Pre-15 Mag 1929)');

HISTORICAL_FLAGS['UZB_SSR_1927'] = () =>
  officialSvgFlag('UZB_SSR_1927', 'RSS Uzbeka — Bandiera Costituzionale 1927–1929 (Incl. RSSA Tagika · Pre-9 Mag 1929)');

HISTORICAL_FLAGS['ALB_1928'] = () =>
  officialSvgFlag('ALB_1928', "Regno d'Albania — Bandiera di Re Zog I con Elmo di Skanderbeg (1° Set 1928 – 27 Giu 1934)");

HISTORICAL_FLAGS['AFG_1929'] = () =>
  officialSvgFlag('AFG_1929', 'Regno dell’Afghanistan — Bandiera Reale di Mohammed Nadir Shah (Nov 1929 – Ott 1931)');

HISTORICAL_FLAGS['UZB_SSR_1929'] = () =>
  officialSvgFlag('UZB_SSR_1929', 'RSS Uzbeka (URSS — 9 Mag 1929 – 22 Feb 1931)');

HISTORICAL_FLAGS['TJK_SSR_1929'] = () =>
  officialSvgFlag('TJK_SSR_1929', 'RSS Tagika (URSS — 16 Ott 1929 – 24 Feb 1931)');

HISTORICAL_FLAGS['ARARAT_1927'] = () =>
  officialSvgFlag('ARARAT_1927', 'Repubblica Curda di Ararat — Ala Rengîn Xoybûn (1927 – Set 1930)');
HISTORICAL_FLAGS['ARARAT'] = (step?: number) =>
  step === 94 ? HISTORICAL_FLAGS['ARARAT_MT_1927']() : HISTORICAL_FLAGS['ARARAT_1927']();
HISTORICAL_FLAGS['REPUBLIC_OF_ARARAT'] = HISTORICAL_FLAGS['ARARAT_1927'];

HISTORICAL_FLAGS['VEN_1905'] = () =>
  officialSvgFlag('VEN_1905', 'Stati Uniti del Venezuela — Bandiera a 7 Stelle in Cerchio (1905 – 14 Lug 1930)');

HISTORICAL_FLAGS['MON_1924'] = () =>
  officialSvgFlag('MON_1924', 'Repubblica Popolare Mongola — Bandiera 1924–1930');

HISTORICAL_FLAGS['TUV_1926'] = () =>
  officialSvgFlag('TUV_1926', 'Repubblica Popolare di Tannu Tuva — Bandiera 1926–1930');

HISTORICAL_FLAGS['SYR_MANDATE_1925'] = () =>
  officialSvgFlag('SYR_MANDATE_1925', 'Stato di Siria sotto Mandato Francese — Bandiera Verde-Bianco-Verde con Cantone Francese (1925–1931)');

HISTORICAL_FLAGS['BHR_1820'] = () =>
  officialSvgFlag('BHR_1820', 'Sceiccato del Bahrein — Banda Bianca Liscia Pre-1932 (1820–1931)');

HISTORICAL_FLAGS['SAU_1934'] = () =>

  officialSvgFlag('SAU_1934', "Regno dell'Arabia Saudita (Versione 1934–1938 con bordo bianco)");

HISTORICAL_FLAGS['SAUDI_ARABIA'] = HISTORICAL_FLAGS['SAU'];

HISTORICAL_FLAGS['SAUDI ARABIA'] = HISTORICAL_FLAGS['SAU'];

HISTORICAL_FLAGS['ARABIA SAUDITA'] = HISTORICAL_FLAGS['SAU'];

HISTORICAL_FLAGS['REGNO DELL\'ARABIA SAUDITA'] = HISTORICAL_FLAGS['SAU'];

HISTORICAL_FLAGS['KINGDOM OF SAUDI ARABIA'] = HISTORICAL_FLAGS['SAU'];



HISTORICAL_FLAGS['YEM_1990'] = () =>
  officialSvgFlag('YEM_1990', 'Repubblica dello Yemen — Tricolore Panarabo Unificato (22 Maggio 1990+)');

HISTORICAL_FLAGS['BLR_SSR_1919'] = () =>
  officialSvgFlag('BLR_SSR_1919', 'RSS Bielorussa — Bandiera Costituzionale 1919–1927 (Pre-11 Apr 1927 · Incl. Gomel’ Dic 1926)');

HISTORICAL_FLAGS['UZB_SSR_1925'] = () =>
  officialSvgFlag('UZB_SSR_1925', 'RSS Uzbeka — Bandiera Costituzionale 1925–1927 (Incl. RSSA Tagika · Pre-31 Mar 1927)');

HISTORICAL_FLAGS['YEM_1923'] = () =>
  officialSvgFlag('YEM_1923', 'Regno Mutawakkilita dello Yemen — Drappo Rosso con Shahada (1923–1927 · Pre-Spada e 5 Stelle)');

HISTORICAL_FLAGS['HEJAZ_1916'] = () =>
  officialSvgFlag('HEJAZ_1916', 'Regno del Hejaz — Bandiera Rossa Provvisoria Hascemita (Giu 1916 – Mag 1917 · Pre-Quadricolore)');
HISTORICAL_FLAGS['HEJAZ_1917'] = () =>
  officialSvgFlag('HEJAZ_1917', 'Regno Hascemita del Hejaz — Bandiera Panaraba 1920–1925 (Nero/Bianco/Verde)');
HISTORICAL_FLAGS['HEJAZ'] = (step?: number) =>
  step === 109 || step === 110
    ? HISTORICAL_FLAGS['HEJAZ_1916']()
    : step === 102 || step === 103 || step === 104 || step === 105 || step === 106 || step === 107 || step === 108 || step === 109 || step === 110
      ? officialSvgFlag('ARAB_REVOLT_1917', 'Regno del Hejaz — Bandiera della Rivolta Araba (Nero-Verde-Bianco · 1917–1919)')
      : HISTORICAL_FLAGS['HEJAZ_1917']();

HISTORICAL_FLAGS['CZE_1918'] = () =>
  officialSvgFlag('CZE_1918', 'Repubblica Cecoslovacca — Bicolore Boemo Bianco-Rosso (1918–29 Mar 1920)');
HISTORICAL_FLAGS['FIN_1918'] = () =>
  officialSvgFlag('FIN_1918', 'Finlandia — Bandiera Nazionale Azzurra (1918–17 Feb 1920)');
HISTORICAL_FLAGS['ARM_DR_1918'] = () =>
  officialSvgFlag('ARM_DR_1918', 'Prima Repubblica d’Armenia — Tricolore Rosso-Blu-Arancione (1918–1920)');
HISTORICAL_FLAGS['ARM_DR'] = HISTORICAL_FLAGS['ARM_DR_1918'];
HISTORICAL_FLAGS['AZE_DR_1918'] = () =>
  officialSvgFlag('AZE_DR_1918', 'Repubblica Democratica d’Azerbaigian — Tricolore Azzurro-Rosso-Verde (1918–1920)');
HISTORICAL_FLAGS['AZE_DR'] = (step?: number) =>
  step === 104 || step === 105
    ? officialSvgFlag('AZE_1918_JUN', 'Repubblica Democratica d’Azerbaigian — 1ª Bandiera Rossa (21 Giu – 8 Nov 1918 · NO Tricolore!)')
    : HISTORICAL_FLAGS['AZE_DR_1918']();
HISTORICAL_FLAGS['BUKHARA_EMIR'] = () =>
  officialSvgFlag('BUKHARA_EMIR', 'Emirato di Bukhara — Stendardo dell’Emiro Alim Khan (pre-Set 1920)');
HISTORICAL_FLAGS['KHIVA_1917'] = () =>
  officialSvgFlag('KHIVA_1917', 'Khanato di Khiva — Corasmia (pre-Feb 1920)');
HISTORICAL_FLAGS['KHIVA'] = HISTORICAL_FLAGS['KHIVA_1917'];
HISTORICAL_FLAGS['ARAB_REVOLT_1917'] = () =>
  officialSvgFlag('ARAB_REVOLT_1917', 'Bandiera della Rivolta Araba — Hejaz & OETA Est (1917–1919)');
HISTORICAL_FLAGS['SYR_OETA'] = HISTORICAL_FLAGS['ARAB_REVOLT_1917'];
HISTORICAL_FLAGS['ALB_1914'] = () =>
  officialSvgFlag('ALB_1914', 'Principato d’Albania — Aquila con Stella Bianca (1914–20 Gen 1920)');
HISTORICAL_FLAGS['HUN_1919'] = () =>
  officialSvgFlag('HUN_1919', 'Ungheria — Governo Provvisorio Károly Huszár (Tricolore 1919)');
HISTORICAL_FLAGS['RUS_WHITE_1919'] = () =>
  officialSvgFlag('RUS_WHITE_1919', 'Movimento Bianco Russo — Tricolore Bianco-Blu-Rosso (AFSR / Kolčak / Miller · 1919)');
HISTORICAL_FLAGS['RUS_WHITE'] = HISTORICAL_FLAGS['RUS_WHITE_1919'];
HISTORICAL_FLAGS['GER_1871'] = () =>
  officialSvgFlag('GER_1871', 'Impero Tedesco / Repubblica Provvisoria — Tricolore Nero-Bianco-Rosso (1871–1919)');
HISTORICAL_FLAGS['AFG_1901'] = () =>
  officialSvgFlag('AFG_1901', 'Emirato dell’Afghanistan — Emiro Habibullah Khan (1901–1919)');
HISTORICAL_FLAGS['HUN_1918'] = () =>
  officialSvgFlag('HUN_1918', 'Repubblica Popolare d’Ungheria — Governo Károlyi (1918–1919)');
HISTORICAL_FLAGS['POL_1918'] = () =>
  officialSvgFlag('POL_1918', 'Seconda Repubblica di Polonia — Bicolore Bianco-Rosso (1918–1919)');
HISTORICAL_FLAGS['AUS_1918'] = () =>
  officialSvgFlag('AUS_1918', 'Repubblica d’Austria Tedesca — Deutschösterreich (1918–1919)');
HISTORICAL_FLAGS['ISL_1918'] = () =>
  officialSvgFlag('ISL_1918', 'Regno d’Islanda — Atto d’Unione (1° Dic 1918 – 16 Giu 1944)');
HISTORICAL_FLAGS['UKR_UNR_1918'] = () =>
  officialSvgFlag('UKR_UNR_1918', 'Repubblica Popolare Ucraina (UNR) — Bicolore Blu-Giallo (1918–1920)');
HISTORICAL_FLAGS['UKR_UNR'] = (step?: number) =>
  step === 106 || step === 107
    ? officialSvgFlag('UKR_UNR_1918_MAR', 'Repubblica Popolare Ucraina (UNR) — Bicolore Nazionale Azzurro-Giallo (Gen–Apr 1918)')
    : HISTORICAL_FLAGS['UKR_UNR_1918']();
HISTORICAL_FLAGS['SOV_1917'] = () =>
  officialSvgFlag('SOV_1917', 'RSFS Russa — Drappo Rosso Rivoluzionario Semplice (1917 – 13 Apr 1918)');
HISTORICAL_FLAGS['FIN_RED_1918'] = () =>
  officialSvgFlag('FIN_RED_1918', 'Finlandia Rossa — Bandiera della Repubblica Socialista dei Lavoratori (1918)');
HISTORICAL_FLAGS['FIN_RED'] = HISTORICAL_FLAGS['FIN_RED_1918'];
HISTORICAL_FLAGS['FIN_1917'] = () =>
  officialSvgFlag('FIN_1917', 'Finlandia — Bandiera Rossa con Leone d’Oro (Dic 1917 – 28 Mag 1918)');
HISTORICAL_FLAGS['UKR_UNR_1918_MAR'] = () =>
  officialSvgFlag('UKR_UNR_1918_MAR', 'Repubblica Popolare Ucraina (UNR) — Bicolore Nazionale (Gen–Apr 1918)');
HISTORICAL_FLAGS['MDR_1918'] = () =>
  officialSvgFlag('MDR_1918', 'Repubblica Democratica Moldava — Tricolore con Stemma (6 Feb – 9 Apr 1918 N.S.)');
HISTORICAL_FLAGS['MDA_DR'] = HISTORICAL_FLAGS['MDR_1918'];
HISTORICAL_FLAGS['BLR_BNR_1918'] = () =>
  officialSvgFlag('BLR_BNR_1918', 'Repubblica Popolare Bielorussa (BNR) — Tricolore Bianco-Rosso-Bianco (25 Mar 1918)');
HISTORICAL_FLAGS['BLR_BNR'] = HISTORICAL_FLAGS['BLR_BNR_1918'];
HISTORICAL_FLAGS['LIT_VYTIS_1918'] = () =>
  officialSvgFlag('LIT_VYTIS_1918', 'Lituania — Insegna Transitoria Vytis (16 Feb – 24 Apr 1918)');
HISTORICAL_FLAGS['LIT_VYTIS'] = HISTORICAL_FLAGS['LIT_VYTIS_1918'];
HISTORICAL_FLAGS['TCDF_1918'] = () =>
  officialSvgFlag('TCDF_1918', 'Commissariato / Sejm Transcaucasico — Tricolore Giallo-Nero-Rosso (Pre-26 Mag 1918)');
HISTORICAL_FLAGS['TCDF'] = HISTORICAL_FLAGS['TCDF_1918'];
HISTORICAL_FLAGS['CRIMEA_PR_1917'] = () =>
  officialSvgFlag('CRIMEA_PR_1917', 'Repubblica Popolare di Crimea — Kök Bayraq Azzurro (Kurultay, 26 Dic 1917)');
HISTORICAL_FLAGS['CRIMEA_PR'] = HISTORICAL_FLAGS['CRIMEA_PR_1917'];
HISTORICAL_FLAGS['ALASH_1917'] = () =>
  officialSvgFlag('ALASH_1917', 'Autonomia di Alash — Bandiera Ufficiale (Orenburg, 13 Dic 1917)');
HISTORICAL_FLAGS['ALASH'] = HISTORICAL_FLAGS['ALASH_1917'];
HISTORICAL_FLAGS['KOKAND_1917'] = () =>
  officialSvgFlag('KOKAND_1917', 'Autonomia di Kokand / Turkestan — Bandiera Ufficiale (~10 Dic 1917)');
HISTORICAL_FLAGS['KOKAND'] = HISTORICAL_FLAGS['KOKAND_1917'];
HISTORICAL_FLAGS['SIA_1916'] = () =>
  officialSvgFlag('SIA_1916', 'Regno del Siam — Bandiera di Stato con Elefante Bianco in Paramenti Reali (1912–27 Set 1917)');
HISTORICAL_FLAGS['RUS_PROV_1917'] = () =>
  officialSvgFlag('RUS_PROV_1917', 'Russia — Governo Provvisorio (Tricolore Bianco-Blu-Rosso Privo di Emblemi Dinastici · Mar–Nov 1917)');
HISTORICAL_FLAGS['RUS_PROV'] = HISTORICAL_FLAGS['RUS_PROV_1917'];
HISTORICAL_FLAGS['RUS_EMP_1896'] = () =>
  officialSvgFlag('RUS_EMP_1896', 'Impero Russo (1896–1917 · Tricolore Nazionale Bianco-Blu-Rosso Senza Cantone Giallo)');
HISTORICAL_FLAGS['RUS_EMP_1914'] = () =>
  officialSvgFlag('RUS_EMP_1914', 'Impero Russo (1914–Marzo 1917 · Tricolore Patriottico con Aquila Bicipite Romanov)');
HISTORICAL_FLAGS['RUS_EMP'] = (step?: number) =>
  step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
    ? officialSvgFlag('RUS_EMP_1896', 'Impero Russo (1896–1917 · Tricolore Nazionale Bianco-Blu-Rosso Senza Cantone Giallo · Pre-Set 1914)')
    : officialSvgFlag('RUS_EMP_1914', 'Impero Russo (1914–Marzo 1917 · Tricolore Patriottico con Aquila Bicipite Romanov)');
HISTORICAL_FLAGS['KORCE_1916'] = () =>
  officialSvgFlag('KORCE_1916', 'Repubblica Autonoma Albanese di Korçë (10 Dic 1916 – 1918 · Protettorato Francese)');
HISTORICAL_FLAGS['POL_REGENCY'] = () =>
  officialSvgFlag('POL_1918', 'Regno di Polonia degli Imperi Centrali (Atto del 5 Novembre 1916)');
HISTORICAL_FLAGS['GRE_ND_1917'] = () =>
  officialSvgFlag('GRE_ND_1917', 'Governo Provvisorio di Difesa Nazionale (Salonicco — Croce Bianca in Campo Azzurro senza Corona)');
HISTORICAL_FLAGS['GRE_ND'] = HISTORICAL_FLAGS['GRE_ND_1917'];
HISTORICAL_FLAGS['EST_1918'] = () =>
  officialSvgFlag('EST_1918', 'Repubblica di Estonia (1918–1940)');
HISTORICAL_FLAGS['ZUNR_1918'] = () =>
  officialSvgFlag('ZUNR_1918', 'Repubblica Popolare dell’Ucraina Occidentale (ZUNR) — Galizia Orientale (1918–1919)');
HISTORICAL_FLAGS['ZUNR'] = HISTORICAL_FLAGS['ZUNR_1918'];
HISTORICAL_FLAGS['MON_1911'] = () =>
  officialSvgFlag('MON_1911', 'Bogd Khanato di Mongolia — Mongolia Esterna Autonoma (1911–1921)');
HISTORICAL_FLAGS['DON_1918'] = () =>
  officialSvgFlag('DON_1918', 'Repubblica del Don — Grande Armata del Don (Atamano Krasnov · 1918–1920)');
HISTORICAL_FLAGS['DON_REP'] = HISTORICAL_FLAGS['DON_1918'];
HISTORICAL_FLAGS['AHE_1869'] = () =>
  officialSvgFlag('AHE_1869', 'Impero Austro-Ungarico — Insegna Civile Duale (1869 – 31 Ott 1918)');
HISTORICAL_FLAGS['AHE'] = HISTORICAL_FLAGS['AHE_1869'];
HISTORICAL_FLAGS['HABSBURG_1804'] = () =>
  officialSvgFlag('HABSBURG_1804', 'Monarchia Asburgica — Bicolore Nero-Oro (1804 – 11 Nov 1918)');
HISTORICAL_FLAGS['AZE_1918_JUN'] = () =>
  officialSvgFlag('AZE_1918_JUN', 'Repubblica Democratica d’Azerbaigian — 1ª Bandiera Rossa (21 Giu – 8 Nov 1918)');
HISTORICAL_FLAGS['SHS_1918'] = () =>
  officialSvgFlag('SHS_1918', 'Stato degli Sloveni, Croati e Serbi — Zagabria (29 Ott – 1° Dic 1918)');
HISTORICAL_FLAGS['SHS'] = HISTORICAL_FLAGS['SHS_1918'];
HISTORICAL_FLAGS['SER_1882'] = () =>
  officialSvgFlag('SER_1882', 'Regno di Serbia — Tricolore Nazionale (1882 – 30 Nov 1918)');
HISTORICAL_FLAGS['SER'] = HISTORICAL_FLAGS['SER_1882'];
HISTORICAL_FLAGS['UKR_HETMAN_1918'] = () =>
  officialSvgFlag('UKR_HETMAN_1918', 'Stato Ucraino — Etmanato di Pavlo Skoropadskyi (29 Apr – 14 Dic 1918)');
HISTORICAL_FLAGS['UKR_HETMAN'] = HISTORICAL_FLAGS['UKR_HETMAN_1918'];

HISTORICAL_FLAGS['ALB_1920'] = () =>
  officialSvgFlag('ALB_1920', "Principato d'Albania — Bandiera 1920–1926 (Pre-Repubblica 21 Gen 1925)");

HISTORICAL_FLAGS['RUS_SFSR_1918'] = () =>
  officialSvgFlag('RUS_SFSR_1918', 'RSFS Russa — Bandiera Costituzione 1918–1925 (Pre-11 Mag 1925)');

HISTORICAL_FLAGS['RIF_1921'] = () =>
  officialSvgFlag('RIF_1921', 'Repubblica Confederata delle Tribù del Rif (1921 – 27 Mag 1926)');
HISTORICAL_FLAGS['RIF'] = HISTORICAL_FLAGS['RIF_1921'];

HISTORICAL_FLAGS['ASIR_1909'] = () =>
  officialSvgFlag('ASIR_1909', "Emirato Idrisita dell'Asir (Indipendente fino al 21 Ott 1926)");
HISTORICAL_FLAGS['ASIR'] = HISTORICAL_FLAGS['ASIR_1909'];

HISTORICAL_FLAGS['NEJD_1921'] = () =>
  officialSvgFlag('NEJD_1921', 'Sultanato del Nejd — Bandiera Verde con Shahada e Spada (1921 – 7 Gen 1926)');

HISTORICAL_FLAGS['AFG_1921'] = () =>
  officialSvgFlag('AFG_1921', "Emirato dell'Afghanistan — Bandiera Nera con Ottagramma (1921 – 8 Giu 1926)");

HISTORICAL_FLAGS['ALB_1925'] = () =>
  officialSvgFlag('ALB_1925', "Repubblica Albanese — Aquila Bicipite senza Elmo (21 Gen 1925 – Lug 1926)");

HISTORICAL_FLAGS['TUV_1921'] = () =>
  officialSvgFlag('TUV_1921', 'Repubblica Popolare di Tannu Tuva — Bandiera 1921–1926 (Pre-24 Nov 1926)');

HISTORICAL_FLAGS['TKM_SSR_1925'] = () =>
  officialSvgFlag('TKM_SSR_1925', 'RSS Turkmena — Bandiera di Transizione 1925 (Pre-Ott 1926)');

HISTORICAL_FLAGS['YEM'] = (step?: number) =>
  step === 95 || step === 96 || step === 97 || step === 98 || step === 99 || step === 100 || step === 101 || step === 102 || step === 103
    ? HISTORICAL_FLAGS['YEM_1923']()
    : step !== undefined && step >= 67
    ? HISTORICAL_FLAGS['YEM_1990']()
    : svgWrap(
        `<image href="${YEM_FLAG_DATA_URL}" xlink:href="${YEM_FLAG_DATA_URL}" width="600" height="300" preserveAspectRatio="none" />`,
        '0 0 600 300'
      );

HISTORICAL_FLAGS['YEMEN'] = HISTORICAL_FLAGS['YEM'];

HISTORICAL_FLAGS['REGNO DELLO YEMEN'] = HISTORICAL_FLAGS['YEM'];

HISTORICAL_FLAGS['REGNO MUTAWAKKILITA DELLO YEMEN'] = HISTORICAL_FLAGS['YEM'];

HISTORICAL_FLAGS['MUTAWAKKILITE KINGDOM OF YEMEN'] = HISTORICAL_FLAGS['YEM'];

HISTORICAL_FLAGS['YE'] = HISTORICAL_FLAGS['YEM'];

HISTORICAL_FLAGS['ETH_1974'] = () =>
  officialSvgFlag('ETH_1974', 'Etiopia (Giunta Militare del Derg) — Leone di Giuda Senza Corona con Punta di Lancia (12 Set 1974 – Set 1975)');

HISTORICAL_FLAGS['ETH_1975'] = () =>
  officialSvgFlag('ETH_1975', 'Etiopia (Derg Militare Socialista) — Tricolore Orizzontale Senza Leone (Set 1975 – 1987)');

HISTORICAL_FLAGS['ETH_1987'] = () =>
  officialSvgFlag('ETH_1987', 'Repubblica Democratica Popolare d’Etiopia (PDRE) — Stemma Statale (12 Settembre 1987 – 1991)');

HISTORICAL_FLAGS['ETH_1991'] = () =>
  officialSvgFlag('ETH_1991', "Governo di Transizione dell'Etiopia (EPRDF) — Tricolore Semplice (28 Maggio 1991 – 5 Febbraio 1996)");

HISTORICAL_FLAGS['ETH_1996'] = () =>
  officialSvgFlag('ETH_1996', "Repubblica Federale Democratica d'Etiopia — Disco Azzurro Chiaro con Pentagramma Dorato 1:2 (6 Febbraio 1996 – 2009)");

HISTORICAL_FLAGS['ETH'] = (step?: number) =>
  step !== undefined && step >= 73
    ? HISTORICAL_FLAGS['ETH_1996']()
    : step !== undefined && step >= 68
    ? HISTORICAL_FLAGS['ETH_1991']()
    : step !== undefined && step >= 64
    ? HISTORICAL_FLAGS['ETH_1987']()
    : step !== undefined && step >= 52
      ? HISTORICAL_FLAGS['ETH_1975']()
      : step !== undefined && step >= 51
        ? HISTORICAL_FLAGS['ETH_1974']()
        : svgWrap(
            `<image href="${ETH_FLAG_DATA_URL}" xlink:href="${ETH_FLAG_DATA_URL}" width="678" height="452" preserveAspectRatio="none" />`,
            '0 0 678 452'
          );

HISTORICAL_FLAGS['ETHIOPIA'] = HISTORICAL_FLAGS['ETH'];

HISTORICAL_FLAGS['ABYSSINIA'] = HISTORICAL_FLAGS['ETH'];

HISTORICAL_FLAGS['GRC'] = HISTORICAL_FLAGS['GRE'];

HISTORICAL_FLAGS['GREECE'] = HISTORICAL_FLAGS['GRE'];

HISTORICAL_FLAGS['XINJIANG'] = HISTORICAL_FLAGS['XIN'];

HISTORICAL_FLAGS['SINKIANG'] = HISTORICAL_FLAGS['XIN'];

HISTORICAL_FLAGS['MENGJIANG'] = HISTORICAL_FLAGS['MEJ'];

HISTORICAL_FLAGS['MENGKUKUO'] = HISTORICAL_FLAGS['MEJ'];

HISTORICAL_FLAGS['CCP'] = HISTORICAL_FLAGS['CCP_CHI'];

HISTORICAL_FLAGS['PRC'] = HISTORICAL_FLAGS['CCP_CHI'];

HISTORICAL_FLAGS['RPC'] = HISTORICAL_FLAGS['CCP_CHI'];

HISTORICAL_FLAGS['YANAN'] = HISTORICAL_FLAGS['CCP_CHI'];

HISTORICAL_FLAGS['PH'] = HISTORICAL_FLAGS['PHL'];

HISTORICAL_FLAGS['PHI'] = HISTORICAL_FLAGS['PHL'];

HISTORICAL_FLAGS['PHILIPPINES'] = HISTORICAL_FLAGS['PHL'];

HISTORICAL_FLAGS['FILIPPINE'] = HISTORICAL_FLAGS['PHL'];

HISTORICAL_FLAGS['COMMONWEALTH DELLE FILIPPINE'] = HISTORICAL_FLAGS['PHL'];

HISTORICAL_FLAGS['COMMONWEALTH OF THE PHILIPPINES'] = HISTORICAL_FLAGS['PHL'];

HISTORICAL_FLAGS['TANNU_TUVA'] = HISTORICAL_FLAGS['TUV'];

HISTORICAL_FLAGS['TANNU TUVA'] = HISTORICAL_FLAGS['TUV'];

HISTORICAL_FLAGS['TUVA'] = HISTORICAL_FLAGS['TUV'];

HISTORICAL_FLAGS['TYVA'] = HISTORICAL_FLAGS['TUV'];

HISTORICAL_FLAGS['LR'] = HISTORICAL_FLAGS['LBR'];

HISTORICAL_FLAGS['LIB'] = HISTORICAL_FLAGS['LBR'];

HISTORICAL_FLAGS['LIBERIA'] = HISTORICAL_FLAGS['LBR'];

HISTORICAL_FLAGS['REPUBBLICA DI LIBERIA'] = HISTORICAL_FLAGS['LBR'];

HISTORICAL_FLAGS['REPUBLIC OF LIBERIA'] = HISTORICAL_FLAGS['LBR'];

HISTORICAL_FLAGS['IRAN'] = HISTORICAL_FLAGS['IRN'];

HISTORICAL_FLAGS['PERSIA'] = HISTORICAL_FLAGS['IRN'];

HISTORICAL_FLAGS['IMPERO DELL\'IRAN'] = HISTORICAL_FLAGS['IRN'];

HISTORICAL_FLAGS['IMPERO DELL\'IRAN (PERSIA)'] = HISTORICAL_FLAGS['IRN'];

HISTORICAL_FLAGS['ROC'] = HISTORICAL_FLAGS['CHI'];

HISTORICAL_FLAGS['CHINA'] = HISTORICAL_FLAGS['CHI'];

HISTORICAL_FLAGS['CINA'] = HISTORICAL_FLAGS['CHI'];

HISTORICAL_FLAGS['REPUBBLICA DI CINA'] = HISTORICAL_FLAGS['CHI'];

HISTORICAL_FLAGS['REPUBBLICA DI CINA (KMT)'] = HISTORICAL_FLAGS['CHI'];

HISTORICAL_FLAGS['TAIWAN'] = HISTORICAL_FLAGS['CHI'];

HISTORICAL_FLAGS['AF'] = HISTORICAL_FLAGS['AFG'];

HISTORICAL_FLAGS['AFGHANISTAN'] = HISTORICAL_FLAGS['AFG'];

HISTORICAL_FLAGS['REGNO DELL\'AFGHANISTAN'] = HISTORICAL_FLAGS['AFG'];

HISTORICAL_FLAGS['PER'] = HISTORICAL_FLAGS['PRU'];

HISTORICAL_FLAGS['PERU'] = HISTORICAL_FLAGS['PRU'];

HISTORICAL_FLAGS['PERÙ'] = HISTORICAL_FLAGS['PRU'];

HISTORICAL_FLAGS['REPUBBLICA PERUVIANA'] = HISTORICAL_FLAGS['PRU'];

HISTORICAL_FLAGS['REPUBLIC OF PERU'] = HISTORICAL_FLAGS['PRU'];

HISTORICAL_FLAGS['BRAZIL'] = HISTORICAL_FLAGS['BRA'];

HISTORICAL_FLAGS['BRASILE'] = HISTORICAL_FLAGS['BRA'];

HISTORICAL_FLAGS['STATI UNITI DEL BRASILE'] = HISTORICAL_FLAGS['BRA'];

HISTORICAL_FLAGS['ESTADO NOVO'] = HISTORICAL_FLAGS['BRA'];

HISTORICAL_FLAGS['MONGOLIA'] = HISTORICAL_FLAGS['MON'];

HISTORICAL_FLAGS['MNG'] = HISTORICAL_FLAGS['MON'];

HISTORICAL_FLAGS['REPUBBLICA POPOLARE MONGOLA'] = HISTORICAL_FLAGS['MON'];

HISTORICAL_FLAGS['MONGOLIAN PEOPLE\'S REPUBLIC'] = HISTORICAL_FLAGS['MON'];

HISTORICAL_FLAGS['SAN_MARINO'] = HISTORICAL_FLAGS['SMR'];

HISTORICAL_FLAGS['SAN MARINO'] = HISTORICAL_FLAGS['SMR'];

HISTORICAL_FLAGS['SM'] = HISTORICAL_FLAGS['SMR'];

HISTORICAL_FLAGS['VATICAN'] = HISTORICAL_FLAGS['VAT'];

HISTORICAL_FLAGS['VATICANO'] = HISTORICAL_FLAGS['VAT'];

HISTORICAL_FLAGS['VATICAN_CITY'] = HISTORICAL_FLAGS['VAT'];

HISTORICAL_FLAGS['HOLY_SEE'] = HISTORICAL_FLAGS['VAT'];

HISTORICAL_FLAGS['VA'] = HISTORICAL_FLAGS['VAT'];

HISTORICAL_FLAGS['GIBRALTAR'] = HISTORICAL_FLAGS['GIB'];

HISTORICAL_FLAGS['GIBILTERRA'] = HISTORICAL_FLAGS['GIB'];

HISTORICAL_FLAGS['GI'] = HISTORICAL_FLAGS['GIB'];

HISTORICAL_FLAGS['ANDORRA'] = HISTORICAL_FLAGS['AND'];

HISTORICAL_FLAGS['AD'] = HISTORICAL_FLAGS['AND'];

HISTORICAL_FLAGS['LIE'] = HISTORICAL_FLAGS['LIE'];

HISTORICAL_FLAGS['LIECHTENSTEIN'] = HISTORICAL_FLAGS['LIE'];

HISTORICAL_FLAGS['LI'] = HISTORICAL_FLAGS['LIE'];

HISTORICAL_FLAGS['PRINCIPATO DEL LIECHTENSTEIN'] = HISTORICAL_FLAGS['LIE'];

HISTORICAL_FLAGS['FUERSTENTUM_LIECHTENSTEIN'] = HISTORICAL_FLAGS['LIE'];

HISTORICAL_FLAGS['FÜRSTENTUM LIECHTENSTEIN'] = HISTORICAL_FLAGS['LIE'];

HISTORICAL_FLAGS['MC'] = HISTORICAL_FLAGS['MCO'];

HISTORICAL_FLAGS['MONACO'] = HISTORICAL_FLAGS['MCO'];

HISTORICAL_FLAGS['PRINCIPATO DI MONACO'] = HISTORICAL_FLAGS['MCO'];

HISTORICAL_FLAGS['PRINCIPAUTÉ DE MONACO'] = HISTORICAL_FLAGS['MCO'];

HISTORICAL_FLAGS['PRINCIPAUTE DE MONACO'] = HISTORICAL_FLAGS['MCO'];

HISTORICAL_FLAGS['TANGIER'] = HISTORICAL_FLAGS['TANGER'];

HISTORICAL_FLAGS['TANGERI'] = HISTORICAL_FLAGS['TANGER'];

HISTORICAL_FLAGS['ZONE INTERNATIONALE DE TANGER'] = HISTORICAL_FLAGS['TANGER'];

HISTORICAL_FLAGS['ZONA INTERNACIONAL DE TANGER'] = HISTORICAL_FLAGS['TANGER'];

HISTORICAL_FLAGS['TANGIER INTERNATIONAL ZONE'] = HISTORICAL_FLAGS['TANGER'];

HISTORICAL_FLAGS['INT_TANGER'] = HISTORICAL_FLAGS['TANGER'];

HISTORICAL_FLAGS['DANZIG_1920'] = HISTORICAL_FLAGS['DANZIG'];
HISTORICAL_FLAGS['FREIE_STADT_DANZIG'] = HISTORICAL_FLAGS['DANZIG'];
HISTORICAL_FLAGS['FREIE STADT DANZIG'] = HISTORICAL_FLAGS['DANZIG'];
HISTORICAL_FLAGS['FREE_CITY_OF_DANZIG'] = HISTORICAL_FLAGS['DANZIG'];
HISTORICAL_FLAGS['CITTA_LIBERA_DI_DANZICA'] = HISTORICAL_FLAGS['DANZIG'];
HISTORICAL_FLAGS['WOLNE_MIASTO_GDANSK'] = HISTORICAL_FLAGS['DANZIG'];
HISTORICAL_FLAGS['DANZICA'] = HISTORICAL_FLAGS['DANZIG'];

HISTORICAL_FLAGS['POL_SECOND_REP'] = () => HISTORICAL_FLAGS['POL'](0);
HISTORICAL_FLAGS['DRUGA_RZECZPOSPOLITA'] = HISTORICAL_FLAGS['POL_SECOND_REP'];
HISTORICAL_FLAGS['POL_POSTWAR'] = () => officialSvgFlag('POL_1945');
HISTORICAL_FLAGS['POL_1945'] = HISTORICAL_FLAGS['POL_POSTWAR'];
HISTORICAL_FLAGS['POL_PRL'] = HISTORICAL_FLAGS['POL_POSTWAR'];
HISTORICAL_FLAGS['PRL'] = HISTORICAL_FLAGS['POL_POSTWAR'];
HISTORICAL_FLAGS['POLSKA_RZECZPOSPOLITA_LUDOWA'] = HISTORICAL_FLAGS['POL_POSTWAR'];
HISTORICAL_FLAGS['POL_1980'] = () => officialSvgFlag('POL_1980', 'Repubblica Popolare Polacca (Legge 31 Gennaio 1980 · Rosso Cremisi)');



HISTORICAL_FLAGS['MEXICO'] = HISTORICAL_FLAGS['MEX'];

HISTORICAL_FLAGS['MESSICO'] = HISTORICAL_FLAGS['MEX'];

HISTORICAL_FLAGS['MX'] = HISTORICAL_FLAGS['MEX'];

HISTORICAL_FLAGS['GUATEMALA'] = HISTORICAL_FLAGS['GTM'];

HISTORICAL_FLAGS['GT'] = HISTORICAL_FLAGS['GTM'];

HISTORICAL_FLAGS['EL SALVADOR'] = HISTORICAL_FLAGS['SLV'];

HISTORICAL_FLAGS['SV'] = HISTORICAL_FLAGS['SLV'];

HISTORICAL_FLAGS['HONDURAS'] = HISTORICAL_FLAGS['HND'];

HISTORICAL_FLAGS['HN'] = HISTORICAL_FLAGS['HND'];

HISTORICAL_FLAGS['NICARAGUA'] = HISTORICAL_FLAGS['NIC'];

HISTORICAL_FLAGS['NI'] = HISTORICAL_FLAGS['NIC'];

HISTORICAL_FLAGS['COSTA RICA'] = HISTORICAL_FLAGS['CRI'];

HISTORICAL_FLAGS['CR'] = HISTORICAL_FLAGS['CRI'];

HISTORICAL_FLAGS['PANAMA'] = HISTORICAL_FLAGS['PAN'];

HISTORICAL_FLAGS['PA'] = HISTORICAL_FLAGS['PAN'];

HISTORICAL_FLAGS['CUBA'] = HISTORICAL_FLAGS['CUB'];

HISTORICAL_FLAGS['CU'] = HISTORICAL_FLAGS['CUB'];

HISTORICAL_FLAGS['DOMINICAN REPUBLIC'] = HISTORICAL_FLAGS['DOM'];

HISTORICAL_FLAGS['REPUBBLICA DOMINICANA'] = HISTORICAL_FLAGS['DOM'];

HISTORICAL_FLAGS['DO'] = HISTORICAL_FLAGS['DOM'];

HISTORICAL_FLAGS['HAITI'] = HISTORICAL_FLAGS['HAI'];

HISTORICAL_FLAGS['HT'] = HISTORICAL_FLAGS['HAI'];

HISTORICAL_FLAGS['HTI'] = HISTORICAL_FLAGS['HAI'];

HISTORICAL_FLAGS['NDH'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['HRV'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['CROATIA'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['CROAZIA'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['STATO INDIPENDENTE DI CROAZIA'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['NEZAVISNA DRŽAVA HRVATSKA'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['NEZAVISNA DRZAVA HRVATSKA'] = HISTORICAL_FLAGS['CRO'];

HISTORICAL_FLAGS['IQ'] = HISTORICAL_FLAGS['IRQ'];

HISTORICAL_FLAGS['IRAQ'] = HISTORICAL_FLAGS['IRQ'];

HISTORICAL_FLAGS['REGNO DELL\'IRAQ'] = HISTORICAL_FLAGS['IRQ'];



HISTORICAL_FLAGS['BRITISH_RAJ'] = HISTORICAL_FLAGS['RAJ'];

HISTORICAL_FLAGS['RAJ_BRITISH'] = HISTORICAL_FLAGS['RAJ'];

HISTORICAL_FLAGS['VICEROY_OF_INDIA'] = HISTORICAL_FLAGS['RAJ_VICEROY'];

HISTORICAL_FLAGS['INDIA BRITANNICA'] = HISTORICAL_FLAGS['RAJ'];

HISTORICAL_FLAGS['IMPERO ANGLO-INDIANO'] = HISTORICAL_FLAGS['RAJ'];

HISTORICAL_FLAGS['IN'] = (s) => (s !== undefined && s >= 19 ? HISTORICAL_FLAGS['INDIA'](s) : HISTORICAL_FLAGS['RAJ'](s));

HISTORICAL_FLAGS['DOMINION_OF_INDIA'] = HISTORICAL_FLAGS['INDIA'];

HISTORICAL_FLAGS['DOMINION DELL\'INDIA'] = HISTORICAL_FLAGS['INDIA'];

HISTORICAL_FLAGS['UNIONE INDIANA'] = HISTORICAL_FLAGS['INDIA'];

HISTORICAL_FLAGS['DOMINION_OF_PAKISTAN'] = HISTORICAL_FLAGS['PAK'];

HISTORICAL_FLAGS['DOMINION DEL PAKISTAN'] = HISTORICAL_FLAGS['PAK'];

HISTORICAL_FLAGS['PK'] = (s) => (s !== undefined && s >= 19 ? HISTORICAL_FLAGS['PAK'](s) : HISTORICAL_FLAGS['RAJ'](s));

HISTORICAL_FLAGS['HYDERABAD'] = HISTORICAL_FLAGS['HYD'];

HISTORICAL_FLAGS['KASHMIR'] = HISTORICAL_FLAGS['KAS'];

HISTORICAL_FLAGS['JAMMU_KASHMIR'] = HISTORICAL_FLAGS['KAS'];

HISTORICAL_FLAGS['SAARLAND'] = HISTORICAL_FLAGS['SAAR'];

HISTORICAL_FLAGS['TRANSJORDAN'] = HISTORICAL_FLAGS['JOR'];

HISTORICAL_FLAGS['GIORDANIA'] = HISTORICAL_FLAGS['JOR'];
HISTORICAL_FLAGS['SYRIA'] = HISTORICAL_FLAGS['SYR'];
HISTORICAL_FLAGS['SIRIA'] = HISTORICAL_FLAGS['SYR'];
HISTORICAL_FLAGS['SY'] = HISTORICAL_FLAGS['SYR'];
HISTORICAL_FLAGS['LEBANON'] = HISTORICAL_FLAGS['LEB'];
HISTORICAL_FLAGS['LIBANO'] = HISTORICAL_FLAGS['LEB'];
HISTORICAL_FLAGS['LBN'] = HISTORICAL_FLAGS['LEB'];
HISTORICAL_FLAGS['LB'] = HISTORICAL_FLAGS['LEB'];
HISTORICAL_FLAGS['PER_IR'] = HISTORICAL_FLAGS['IRN'];



HISTORICAL_FLAGS['REPUBBLICA SOCIALE ITALIANA'] = HISTORICAL_FLAGS['RSI'];

HISTORICAL_FLAGS['REPUBBLICA_SOCIALE_ITALIANA'] = HISTORICAL_FLAGS['RSI'];

HISTORICAL_FLAGS['REPUBBLICA SOCIALE ITALIANA (RSI)'] = HISTORICAL_FLAGS['RSI'];

HISTORICAL_FLAGS['RSI (SALÒ)'] = HISTORICAL_FLAGS['RSI'];

HISTORICAL_FLAGS['RSI (SALO\')'] = HISTORICAL_FLAGS['RSI'];
HISTORICAL_FLAGS['REGNO UNITO DI LIBIA'] = HISTORICAL_FLAGS['LBY'];
HISTORICAL_FLAGS['REGNO DI LIBIA'] = HISTORICAL_FLAGS['LBY'];
HISTORICAL_FLAGS['UNITED KINGDOM OF LIBYA'] = HISTORICAL_FLAGS['LBY'];
HISTORICAL_FLAGS['KINGDOM OF LIBYA'] = HISTORICAL_FLAGS['LBY'];
HISTORICAL_FLAGS['ERI'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 29;
  if (s >= 29) {
    return officialSvgFlag('ERI_1952');
  }
  return HISTORICAL_FLAGS['UK'](s);
};
HISTORICAL_FLAGS['ERITREA'] = HISTORICAL_FLAGS['ERI'];
HISTORICAL_FLAGS['ERITREA_AUTONOMA'] = HISTORICAL_FLAGS['ERI'];
HISTORICAL_FLAGS['ERI_1952'] = () => officialSvgFlag('ERI_1952');
HISTORICAL_FLAGS['PRI'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 29;
  if (s >= 29) {
    return officialSvgFlag('PRI_1952');
  }
  return HISTORICAL_FLAGS['USA'](s);
};
HISTORICAL_FLAGS['PR'] = HISTORICAL_FLAGS['PRI'];
HISTORICAL_FLAGS['PUERTO_RICO'] = HISTORICAL_FLAGS['PRI'];
HISTORICAL_FLAGS['PUERTO RICO'] = HISTORICAL_FLAGS['PRI'];
HISTORICAL_FLAGS['PORTO_RICO'] = HISTORICAL_FLAGS['PRI'];
HISTORICAL_FLAGS['PORTO RICO'] = HISTORICAL_FLAGS['PRI'];
HISTORICAL_FLAGS['PRI_1952'] = () => officialSvgFlag('PRI_1952');
HISTORICAL_FLAGS['ROM_1952'] = () => officialSvgFlag('ROM_1952');
HISTORICAL_FLAGS['JAP_1952'] = () => officialSvgFlag('JAP_1952');
HISTORICAL_FLAGS['FRN'] = () =>
  officialSvgFlag('FRN_1953', 'Federazione di Rhodesia e Nyasaland (7 Settembre 1953)');
HISTORICAL_FLAGS['FRN_1953'] = HISTORICAL_FLAGS['FRN'];
HISTORICAL_FLAGS['RHODESIA_NYASALAND'] = HISTORICAL_FLAGS['FRN'];
HISTORICAL_FLAGS['FEDERATION_OF_RHODESIA_AND_NYASALAND'] = HISTORICAL_FLAGS['FRN'];
HISTORICAL_FLAGS['CENTRAL_AFRICAN_FEDERATION'] = HISTORICAL_FLAGS['FRN'];
HISTORICAL_FLAGS['EGY_LIB_1953'] = () =>
  officialSvgFlag(
    'EGY_LIB_1953',
    "Bandiera della Liberazione (Alam al-Tahrir — Repubblica d'Egitto, 18 Giugno 1953)"
  );
HISTORICAL_FLAGS['AX_1954'] = () =>
  officialSvgFlag('AX_1954', 'Landskapet Åland — Bandiera Ufficiale delle Isole Åland (3 Aprile 1954)');
HISTORICAL_FLAGS['AX'] = HISTORICAL_FLAGS['AX_1954'];
HISTORICAL_FLAGS['ALAND'] = HISTORICAL_FLAGS['AX_1954'];
HISTORICAL_FLAGS['FO_1940'] = () =>
  officialSvgFlag('FO_1940', 'Merkið — Bandiera delle Isole Fær Øer (25 Aprile 1940)');
HISTORICAL_FLAGS['FO'] = HISTORICAL_FLAGS['FO_1940'];
HISTORICAL_FLAGS['FAROE'] = HISTORICAL_FLAGS['FO_1940'];
HISTORICAL_FLAGS['MERKID'] = HISTORICAL_FLAGS['FO_1940'];
HISTORICAL_FLAGS['HUN_1956'] = () =>
  officialSvgFlag('HUN_1956', "Repubblica Popolare Ungherese (Tricolore post-Rivoluzione d'Ottobre 1956 — Senza stemma Rákosi)");
HISTORICAL_FLAGS['PAK_1956'] = () =>
  officialSvgFlag('PAK_1947', 'Repubblica Islamica del Pakistan (Costituzione del 23 Marzo 1956)');
HISTORICAL_FLAGS['SUD_1956'] = () =>
  officialSvgFlag('SUD_1956', 'Repubblica del Sudan (1° Gennaio 1956 – 19 Maggio 1970)');
HISTORICAL_FLAGS['SUD_1970'] = () =>
  officialSvgFlag('SUD_1970', 'Repubblica Democratica del Sudan — Tricolore Panarabo (dal 20 Maggio 1970)');
HISTORICAL_FLAGS['SUD'] = (step?: number) =>
  typeof step === 'number' && step >= 47
    ? officialSvgFlag('SUD_1970', 'Repubblica Democratica del Sudan — Tricolore Panarabo (dal 20 Maggio 1970)')
    : typeof step === 'number' && step >= 33
      ? officialSvgFlag('SUD_1956', 'Repubblica del Sudan (1° Gennaio 1956 – 19 Maggio 1970)')
      : HISTORICAL_FLAGS['UK'](step);
HISTORICAL_FLAGS['SDN'] = HISTORICAL_FLAGS['SUD'];
HISTORICAL_FLAGS['MAR_1956'] = () =>
  officialSvgFlag('MAR_1956', 'Impero Sceriffiano del Marocco (Sovranità Ripristinata 1956)');
HISTORICAL_FLAGS['MAR'] = (step?: number) =>
  step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122
    ? officialSvgFlag('MAR_1666', 'Sultanato del Marocco — Bandiera Rossa Piena Alawide (Abd al-Hafid · Pre-Trattato di Fès 1912!)')
    : typeof step === 'number' && step >= 33
    ? officialSvgFlag('MAR_1956', 'Impero Sceriffiano del Marocco (Sovranità Ripristinata 1956)')
    : HISTORICAL_FLAGS['FRA'](step);
HISTORICAL_FLAGS['MOR'] = HISTORICAL_FLAGS['MAR'];
HISTORICAL_FLAGS['TUN_1956'] = () =>
  officialSvgFlag('TUN_1956', 'Regno di Tunisia (Indipendenza del 20 Marzo 1956)');
HISTORICAL_FLAGS['TUN_1999'] = () =>
  officialSvgFlag('TUN_1999', 'Repubblica Tunisina — Proporzioni Standardizzate (3 Luglio 1999+)');
HISTORICAL_FLAGS['TUN'] = (step?: number) =>
  typeof step === 'number' && step >= 76
    ? HISTORICAL_FLAGS['TUN_1999']()
    : typeof step === 'number' && step >= 33
    ? officialSvgFlag(
        'TUN_1956',
        step >= 34
          ? 'Repubblica di Tunisia (Proclamata il 25 Luglio 1957 · Pres. Habib Bourguiba)'
          : 'Regno di Tunisia (Indipendenza del 20 Marzo 1956)'
      )
    : HISTORICAL_FLAGS['FRA'](step);
HISTORICAL_FLAGS['GHA_1957'] = () =>
  officialSvgFlag('GHA_1957', 'Dominion / Repubblica del Ghana (1957–1963 · Bandiera di Theodosia Okoh rosso-oro-verde)');
HISTORICAL_FLAGS['GHA_1964'] = () =>
  officialSvgFlag('GHA_1964', 'Repubblica del Ghana — Partito Unico CPP di Nkrumah (1° Gennaio 1964 – 27 Febbraio 1966 · fascia bianca)');
HISTORICAL_FLAGS['GHA_1966'] = () =>
  officialSvgFlag('GHA_1957', 'Repubblica del Ghana — Ripristino NLC della fascia oro del 1957 (dal 28 Febbraio 1966)');
HISTORICAL_FLAGS['GHA'] = (step?: number) =>
  typeof step === 'number' && step >= 34
    ? step >= 43
      ? officialSvgFlag('GHA_1957', 'Repubblica del Ghana — Giunta NLC (ripristino tricolore rosso-oro-verde dal 28 Febbraio 1966)')
      : step >= 41
        ? officialSvgFlag('GHA_1964', 'Repubblica del Ghana — Regime CPP di Kwame Nkrumah (1964–27 Febbraio 1966 · fascia centrale bianca)')
        : officialSvgFlag('GHA_1957', 'Dominion del Ghana (Indipendenza 6 Marzo 1957)')
    : HISTORICAL_FLAGS['UK'](step);
HISTORICAL_FLAGS['GHANA'] = HISTORICAL_FLAGS['GHA'];
HISTORICAL_FLAGS['DOMINION_OF_GHANA'] = HISTORICAL_FLAGS['GHA'];
HISTORICAL_FLAGS['UAR_1958'] = () =>
  officialSvgFlag('UAR_1958', 'Repubblica Araba Unita — RAU (Unione Egitto-Siria, 22 Febbraio 1958)');
HISTORICAL_FLAGS['UAR'] = HISTORICAL_FLAGS['UAR_1958'];
HISTORICAL_FLAGS['RAU'] = HISTORICAL_FLAGS['UAR_1958'];
HISTORICAL_FLAGS['UNITED_ARAB_REPUBLIC'] = HISTORICAL_FLAGS['UAR_1958'];
HISTORICAL_FLAGS['REPUBBLICA_ARABA_UNITA'] = HISTORICAL_FLAGS['UAR_1958'];
HISTORICAL_FLAGS['GUI_1958'] = () =>
  officialSvgFlag('GUI_1958', 'Repubblica di Guinea (Indipendenza 2 Ottobre · Bandiera 10 Novembre 1958)');
HISTORICAL_FLAGS['GUI'] = (step?: number) =>
  typeof step === 'number' && step >= 35
    ? officialSvgFlag('GUI_1958', 'Repubblica di Guinea (10 Novembre 1958)')
    : HISTORICAL_FLAGS['FRA'](step);
HISTORICAL_FLAGS['GIN'] = HISTORICAL_FLAGS['GUI'];
HISTORICAL_FLAGS['GUINEA'] = HISTORICAL_FLAGS['GUI'];
HISTORICAL_FLAGS['REPUBBLICA_DI_GUINEA'] = HISTORICAL_FLAGS['GUI'];
HISTORICAL_FLAGS['WIF_1958'] = () =>
  officialSvgFlag('WIF_1958', 'Federazione delle Indie Occidentali (West Indies Federation, 3 Gennaio 1958)');
HISTORICAL_FLAGS['WIF'] = HISTORICAL_FLAGS['WIF_1958'];
HISTORICAL_FLAGS['WEST_INDIES_FEDERATION'] = HISTORICAL_FLAGS['WIF_1958'];
HISTORICAL_FLAGS['FEDERAZIONE_DELLE_INDIE_OCCIDENTALI'] = HISTORICAL_FLAGS['WIF_1958'];
HISTORICAL_FLAGS['MAD_1958'] = () =>
  officialSvgFlag('MAD_1958', 'Repubblica Malgascia — Stato Autonomo della Comunità Francese (14/21 Ottobre 1958)');
HISTORICAL_FLAGS['COG_1958'] = () =>
  officialSvgFlag('COG_1958', 'Repubblica del Congo — Stato Autonomo della Comunità Francese (18 Agosto / 28 Novembre 1958)');
HISTORICAL_FLAGS['CAF_1958'] = () =>
  officialSvgFlag('CAF_1958', 'Repubblica Centrafricana — Stato Autonomo della Comunità Francese (1° Dicembre 1958)');
HISTORICAL_FLAGS['CAN_1957'] = () =>
  officialSvgFlag('CAN_1957', "Dominion del Canada — Canadian Red Ensign con Foglie d'Acero Rosse (8 Ott 1957 – 14 Feb 1965)");
HISTORICAL_FLAGS['CAN_1965'] = () =>
  officialSvgFlag('CAN_1965', "Canada — Bandiera Nazionale della Foglia d'Acero (Maple Leaf, dal 15 Feb 1965)");
HISTORICAL_FLAGS['LIE_1921'] = () =>
  officialSvgFlag('LIE_1921', 'Principato del Liechtenstein (Bicolore 1921–24 Giu 1937, senza corona)');
HISTORICAL_FLAGS['SPA_1936'] = () =>
  officialSvgFlag('SPA_1936', 'Spagna Nazionalista — Bando Nacional (29 Ago 1936 – 1° Feb 1938)');
HISTORICAL_FLAGS['EUS_1936'] = () =>
  officialSvgFlag('EUS_1936', 'Governo Autonomo di Euzkadi — Ikurriña (19 Ott 1936 – 19 Giu 1937)');
HISTORICAL_FLAGS['EUS'] = HISTORICAL_FLAGS['EUS_1936'];
HISTORICAL_FLAGS['IKURRINA'] = HISTORICAL_FLAGS['EUS_1936'];
HISTORICAL_FLAGS['ZSFSR_1936'] = () =>
  officialSvgFlag('ZSFSR_1936', 'RSFS Transcaucasica (ZSFSR — sciolta dalla Costituzione URSS del 5 Dicembre 1936)');
HISTORICAL_FLAGS['TUV_1935'] = () =>
  officialSvgFlag('TUV_1935', 'Repubblica Popolare di Tannu Tuva (1935–1941)');
HISTORICAL_FLAGS['SYR_1932'] = () =>
  officialSvgFlag('SYR_1932', 'Repubblica di Siria sotto Mandato Francese (1932–1946)');
HISTORICAL_FLAGS['SYR_MANDATE_1932'] = HISTORICAL_FLAGS['SYR_1932'];
HISTORICAL_FLAGS['JOR_1928'] = () =>
  officialSvgFlag('JOR_1928', 'Emirato di Transgiordania (1928–1946)');
HISTORICAL_FLAGS['LEB_MANDATE_1920'] = () =>
  officialSvgFlag('LEB_MANDATE_1920', 'Stato del Grande Libano / Repubblica Libanese sotto Mandato Francese (1920–1943)');
HISTORICAL_FLAGS['MAR_1915'] = () =>
  officialSvgFlag('MAR_1915', 'Protettorato Francese del Marocco — Bandiera del Sultano / Marina (1915–1956)');
HISTORICAL_FLAGS['TUN_1831'] = () =>
  officialSvgFlag('TUN_1831', 'Reggenza di Tunisi / Protettorato Francese di Tunisia (Beylik)');
HISTORICAL_FLAGS['CAM_1863'] = () =>
  officialSvgFlag('CAM_1863', 'Protettorato Francese di Cambogia (1863–1948)');
HISTORICAL_FLAGS['CAM_1948'] = () =>
  officialSvgFlag('CAM_1949', 'Regno di Cambogia — Bandiera Azzurro-Rossa con Angkor Wat (29 Ott 1948 – 1970)');
HISTORICAL_FLAGS['LAO_1893'] = () =>
  officialSvgFlag('LAO_1893', 'Protettorato Francese del Laos / Regno di Luang Prabang (1893–1953)');
HISTORICAL_FLAGS['ANNAM_1920'] = () =>
  officialSvgFlag('ANNAM_1920', "Protettorato dell'Annam / Impero di Đại Nam — Long Tinh Kỳ (1920–1945)");
HISTORICAL_FLAGS['PAL_MANDATE_1927'] = () =>
  officialSvgFlag('PAL_MANDATE_1927', 'Palestina sotto Mandato Britannico — Red Ensign (1927–1948)');
HISTORICAL_FLAGS['CYP_1922'] = () =>
  officialSvgFlag('CYP_1922', 'Colonia della Corona di Cipro — Blue Ensign (1922–1960)');
HISTORICAL_FLAGS['ADEN_1937'] = () =>
  officialSvgFlag('ADEN_1937', 'Colonia della Corona di Aden — Colonial Blue Ensign (1937–1963)');
HISTORICAL_FLAGS['ADEN_QUAITI_1880'] = () =>
  officialSvgFlag('ADEN_QUAITI_1880', "Stato Qu'aiti nell'Hadhramaut — Protettorato di Aden (1880–1939)");
HISTORICAL_FLAGS['ADEN_QUAITI_1939'] = () =>
  officialSvgFlag('ADEN_QUAITI_1939', "Sultanato Qu'aiti di Shihr e Mukalla — Tricolore con Tre Torri (dal 2 Ott 1939)");
HISTORICAL_FLAGS['ADEN_LAHEJ'] = () =>
  officialSvgFlag('ADEN_LAHEJ', 'Sultanato Abdali di Lahej — Protettorato Occidentale di Aden');
HISTORICAL_FLAGS['ADEN_FADHLI'] = () =>
  officialSvgFlag('ADEN_FADHLI', 'Sultanato di Fadhli — Protettorato Occidentale di Aden');
HISTORICAL_FLAGS['ADEN_MAHRA'] = () =>
  officialSvgFlag('ADEN_MAHRA', 'Sultanato Mahra di Qishn e Socotra — Protettorato Orientale di Aden');
HISTORICAL_FLAGS['ADEN_WAHIDI'] = () =>
  officialSvgFlag('ADEN_WAHIDI', 'Sultanato Wahidi di Balhaf — Protettorato Orientale di Aden');
HISTORICAL_FLAGS['ADEN_DHALA'] = () =>
  officialSvgFlag('ADEN_DHALA', 'Emirato di Dhala — Protettorato Occidentale di Aden');
HISTORICAL_FLAGS['KUW_1921'] = () =>
  officialSvgFlag('KUW_1921', 'Sceiccato del Kuwait — Protettorato Britannico (1921–1940)');
HISTORICAL_FLAGS['KUW_1940'] = () =>
  officialSvgFlag('KUW_1940', 'Sceiccato del Kuwait — Protettorato Britannico (1940–1961)');
HISTORICAL_FLAGS['QAT_1936'] = () =>
  officialSvgFlag('QAT_1936', 'Sceiccato del Qatar — Protettorato Britannico (1936–1949)');
HISTORICAL_FLAGS['QAT_1949'] = () =>
  officialSvgFlag('QAT_1949', 'Sceiccato del Qatar — Protettorato Britannico (1949–1971)');
HISTORICAL_FLAGS['BHR_1932'] = () =>
  officialSvgFlag('BHR_1932', 'Sceiccato del Bahrein — British Persian Gulf Residency (1932–1972)');
HISTORICAL_FLAGS['TRUC_1820'] = () =>
  officialSvgFlag('TRUC_1820', 'Stati della Tregua / Trucial Oman — Trucial Flag No. 1 (1820–1968)');
HISTORICAL_FLAGS['TRUC_1968'] = () =>
  officialSvgFlag('TRUC_1968', 'Consiglio degli Stati della Tregua — Trucial States Council (1968–1971)');
HISTORICAL_FLAGS['ADEN_1963'] = () =>
  officialSvgFlag('ADEN_1963', 'Stato di Aden — Federazione dell\'Arabia Meridionale (1963–1967)');
HISTORICAL_FLAGS['FSA_1963'] = () =>
  officialSvgFlag('FSA_1963', 'Federazione dell\'Arabia Meridionale (1963–1967)');
HISTORICAL_FLAGS['BHS_1964'] = () =>
  officialSvgFlag('BHS_1964', 'Colonia Autonoma delle Bahamas — Blue Ensign Riformata (1964–1973)');
HISTORICAL_FLAGS['RUS_SFSR_1925'] = () =>
  officialSvgFlag('RUS_SFSR_1925', 'RSFS Russa — Bandiera Storica (1918/1925–1937)');
HISTORICAL_FLAGS['UKR_SSR_1929'] = () =>
  officialSvgFlag('UKR_SSR_1929', 'RSS Ucraina — Bandiera Costituzione 1929 (1929–1937)');
HISTORICAL_FLAGS['BLR_SSR_1927'] = () =>
  officialSvgFlag('BLR_SSR_1927', 'RSS Bielorussa — Bandiera Costituzione 1927 (1927–1937)');
HISTORICAL_FLAGS['OMN_1856'] = () =>
  officialSvgFlag('OMN_1856', 'Sultanato di Mascate e Oman — Stendardo del Sultanato (1856–1970)');
HISTORICAL_FLAGS['AUSSA_1734'] = () =>
  officialSvgFlag('AUSSA_1734', "Sultanato dell'Aussa (Awsa) — Tradizionale Drappo Rosso (Wikidata Q791787 · fino al 1° Apr 1936)");
HISTORICAL_FLAGS['AUSSA'] = HISTORICAL_FLAGS['AUSSA_1734'];
HISTORICAL_FLAGS['AWSA'] = HISTORICAL_FLAGS['AUSSA_1734'];
HISTORICAL_FLAGS['MLT_1923'] = () =>
  officialSvgFlag('MLT_1923', 'Colonia della Corona di Malta (1923–1943)');
HISTORICAL_FLAGS['HKG_1876'] = () =>
  officialSvgFlag('HKG_1876', 'Colonia della Corona di Hong Kong (1876–1955)');
HISTORICAL_FLAGS['STRAITS_1925'] = () =>
  officialSvgFlag('STRAITS_1925', 'Insediamenti dello Stretto — Straits Settlements (1925–1946)');
HISTORICAL_FLAGS['SARAWAK_1870'] = () =>
  officialSvgFlag('SARAWAK_1870', 'Regno di Sarawak (Protettorato Britannico, Raja Brooke)');
HISTORICAL_FLAGS['NORTH_BORNEO_1902'] = () =>
  officialSvgFlag('NORTH_BORNEO_1902', 'Borneo Settentrionale Britannico — BNBC (1902–1946)');
HISTORICAL_FLAGS['SRHOD_1924'] = () =>
  officialSvgFlag('SRHOD_1924', 'Colonia Autonoma della Rhodesia Meridionale (1924–1953)');
HISTORICAL_FLAGS['NFLD_1904'] = () =>
  officialSvgFlag('NFLD_1904', 'Dominion di Terranova — Red Ensign (1904–1949)');
HISTORICAL_FLAGS['NFLD'] = () =>
  officialSvgFlag('NFLD_1904', 'Dominion di Terranova — Red Ensign (1904–1949)');
HISTORICAL_FLAGS['BUR_1939'] = () =>
  officialSvgFlag('BUR_1939', 'Birmania Britannica — British Burma Blue Ensign (1939–1948)');
HISTORICAL_FLAGS['CEY_1875'] = () =>
  officialSvgFlag('CEY_1875', 'Ceylon Britannica — Colonial Blue Ensign (1875–1948)');
HISTORICAL_FLAGS['GHA_COLONIAL'] = () =>
  officialSvgFlag('GHA_COLONIAL', "Colonia della Costa d'Oro — Gold Coast Blue Ensign (1877–1957)");
HISTORICAL_FLAGS['NGA_1914'] = () =>
  officialSvgFlag('NGA_1914', 'Colonia e Protettorato della Nigeria (1914–1952)');
HISTORICAL_FLAGS['NGA_1952'] = () =>
  officialSvgFlag('NGA_1952', 'Colonia e Protettorato / Federazione della Nigeria (1952–1960)');
HISTORICAL_FLAGS['CAMEROONS_UK_1922'] = () =>
  officialSvgFlag('CAMEROONS_UK_1922', 'Camerun Britannico — British Cameroons Blue Ensign (Mandato SdN / Tutela ONU, 1922–1961)');
HISTORICAL_FLAGS['KEN_1921'] = () =>
  officialSvgFlag('KEN_1921', 'Colonia e Protettorato del Kenya — Blue Ensign (1921–1963)');
HISTORICAL_FLAGS['SOM_1903'] = () =>
  officialSvgFlag('SOM_1903', 'Protettorato del Somaliland Britannico (1903–1950)');
HISTORICAL_FLAGS['SOM_1952'] = () =>
  officialSvgFlag('SOM_1952', 'Protettorato del Somaliland Britannico (1952–1960)');
HISTORICAL_FLAGS['SLE_1916'] = () =>
  officialSvgFlag('SLE_1916', 'Colonia e Protettorato della Sierra Leone (1916–1961)');
HISTORICAL_FLAGS['JAM_1906'] = () =>
  officialSvgFlag('JAM_1906', 'Colonia della Giamaica — Blue Ensign (1906–1957)');
HISTORICAL_FLAGS['BGU_1919'] = () =>
  officialSvgFlag('BGU_1919', 'Guiana Britannica — Blue Ensign (1919–1955)');
HISTORICAL_FLAGS['BGU_1955'] = () =>
  officialSvgFlag('BGU_1955', 'Guiana Britannica — Blue Ensign con Stemma Riformato (1955–1966)');
HISTORICAL_FLAGS['BHO_1919'] = () =>
  officialSvgFlag('BHO_1919', 'Honduras Britannico / Belize — Blue Ensign (1919–1981)');
HISTORICAL_FLAGS['BHS_1923'] = () =>
  officialSvgFlag('BHS_1923', 'Colonia delle Bahamas — Blue Ensign (1923–1953)');
HISTORICAL_FLAGS['BHS_1953'] = () =>
  officialSvgFlag('BHS_1953', 'Colonia delle Bahamas — Blue Ensign (1953–1964)');
HISTORICAL_FLAGS['MLT_1943'] = () =>
  officialSvgFlag('MLT_1943', 'Colonia della Corona di Malta — Blue Ensign con George Cross (1943–1964)');
HISTORICAL_FLAGS['CONGO_BEL'] = () =>
  officialSvgFlag('CONGO_BEL', 'Congo Belga — Insegna Territoriale alla Stella d\'Oro (1908–1960)');
HISTORICAL_FLAGS['CONGO_FREE'] = () =>
  officialSvgFlag('CONGO_BEL', 'Stato Libero del Congo — Dominio Personale di Re Leopoldo II (1885 – 14 Nov 1908)');
HISTORICAL_FLAGS['CFS'] = () => HISTORICAL_FLAGS['CONGO_FREE']();
HISTORICAL_FLAGS['USA_45'] = () =>
  officialSvgFlag('USA_45', "Stati Uniti d'America — Bandiera a 45 Stelle (4 Lug 1896 – 3 Lug 1908)");
HISTORICAL_FLAGS['AST_1903'] = () =>
  officialSvgFlag('AST_1903', "Commonwealth d'Australia — Blue Ensign con Stella a 6 Punte (1903 – 7 Dic 1908)");
HISTORICAL_FLAGS['NIC_1896'] = () =>
  officialSvgFlag('NIC_1896', 'Repubblica del Nicaragua — Bandiera Storica (1896 – 3 Set 1908)');
HISTORICAL_FLAGS['BIH_1878'] = () =>
  officialSvgFlag('BIH_1878', 'Bosnia ed Erzegovina — Bandiera Provinciale pre-Annessione (Occupazione AHE 1878 – 4 Ott 1908)');
HISTORICAL_FLAGS['CAM_1863'] = () =>
  officialSvgFlag('CAM_1863', 'Protettorato Francese di Cambogia (1863–1948)');
HISTORICAL_FLAGS['TOG_1957'] = () =>
  officialSvgFlag('TOG_1957', 'Repubblica Autonoma del Togo sotto Tutela Francese (1957–1958)');
HISTORICAL_FLAGS['CSR_1931'] = () =>
  officialSvgFlag('CSR_1931', 'Repubblica Sovietica Cinese — Bandiera Statale (1931–1937)');
HISTORICAL_FLAGS['PLA_1949'] = () =>
  officialSvgFlag('PLA_1949', "Esercito Popolare di Liberazione Cinese — Insegna Militare (15 Giu 1949+)");
HISTORICAL_FLAGS['RSI_CIVIL'] = () =>
  officialSvgFlag('RSI_CIVIL', 'Repubblica Sociale Italiana — Tricolore Nazionale Civile (Senza Stemma Sabaudo, 1943–1945)');
HISTORICAL_FLAGS['JAP_NAVY'] = () =>
  officialSvgFlag('JAP_NAVY', 'Marina Imperiale Giapponese (Kaigun) — Insegna Navale da Guerra Kyokujitsu-ki (1889–1945)');
HISTORICAL_FLAGS['GER_WAR'] = () =>
  officialSvgFlag('GER_WAR', 'Wehrmacht / Kriegsmarine — Reichskriegsflagge (1938–1945)');
HISTORICAL_FLAGS['UKR_SSR_1937'] = () =>
  officialSvgFlag('UKR_SSR_1937', 'RSS Ucraina (URSS — 1937–1949)');
HISTORICAL_FLAGS['UKR_SSR_1949'] = () =>
  officialSvgFlag('UKR_SSR_1949', 'RSS Ucraina (URSS — Decreto del 21 Nov 1949)');
HISTORICAL_FLAGS['BLR_SSR_1937'] = () =>
  officialSvgFlag('BLR_SSR_1937', 'RSS Bielorussa (URSS — 1937–1951)');
HISTORICAL_FLAGS['BLR_SSR_1951'] = () =>
  officialSvgFlag('BLR_SSR_1951', 'RSS Bielorussa (URSS — Decreto del 25 Dic 1951)');
HISTORICAL_FLAGS['RUS_SFSR_1937'] = () =>
  officialSvgFlag('RUS_SFSR_1937', 'RSFS Russa (URSS — 1937–1954)');
HISTORICAL_FLAGS['RUS_SFSR_1954'] = () =>
  officialSvgFlag('RUS_SFSR_1954', 'RSFS Russa (URSS — Decreto del 9 Gen 1954)');
HISTORICAL_FLAGS['KFSSR_1940'] = () =>
  officialSvgFlag('KFSSR_1940', 'RSS Carelo-Finlandese (URSS — 1940–1953)');
HISTORICAL_FLAGS['KFSSR_1953'] = () =>
  officialSvgFlag('KFSSR_1953', 'RSS Carelo-Finlandese (URSS — 1953–1956)');
HISTORICAL_FLAGS['GEO_SSR_1937'] = () =>
  officialSvgFlag('GEO_SSR_1937', 'RSS Georgiana (URSS — 1937–1951)');
HISTORICAL_FLAGS['GEO_SSR_1951'] = () =>
  officialSvgFlag('GEO_SSR_1951', 'RSS Georgiana (URSS — 1951–1990)');
HISTORICAL_FLAGS['GEO_1990'] = () =>
  officialSvgFlag('GEO_1990', 'Repubblica di Georgia (URSS) — Bandiera Amaranto con Cantone Nero-Bianco (14 Nov 1990–2004)');
HISTORICAL_FLAGS['KAZ_SSR_1940'] = () =>
  officialSvgFlag('KAZ_SSR_1940', 'RSS Kazaka (URSS — 1940–1953)');
HISTORICAL_FLAGS['KAZ_SSR_1953'] = () =>
  officialSvgFlag('KAZ_SSR_1953', 'RSS Kazaka (URSS — 1953–1991)');
HISTORICAL_FLAGS['MDA_SSR_1941'] = () =>
  officialSvgFlag('MDA_SSR_1941', 'RSS Moldava (URSS — 1941–1952)');
HISTORICAL_FLAGS['MDA_SSR_1952'] = () =>
  officialSvgFlag('MDA_SSR_1952', 'RSS Moldava (URSS — 1952–1990)');
HISTORICAL_FLAGS['MDA_1990'] = () =>
  officialSvgFlag('MDA_1990', 'RSS Moldava / Moldova (URSS) — Tricolore Blu-Giallo-Rosso con Stemma (27 Apr / 3 Nov 1990+)');
HISTORICAL_FLAGS['EST_SSR_1940'] = () =>
  officialSvgFlag('EST_SSR_1940', 'RSS Estone (URSS — 1940–1953)');
HISTORICAL_FLAGS['EST_SSR_1953'] = () =>
  officialSvgFlag('EST_SSR_1953', 'RSS Estone (URSS — 1953–1990)');
HISTORICAL_FLAGS['EST_1990'] = () =>
  officialSvgFlag('EST_1990', 'Repubblica di Estonia (URSS) — Tricolore Blu-Nero-Bianco Ripristinato (8 Mag 1990+)');
HISTORICAL_FLAGS['LVA_SSR_1940'] = () =>
  officialSvgFlag('LVA_SSR_1940', 'RSS Lettone (URSS — 1940–1953)');
HISTORICAL_FLAGS['LVA_SSR_1953'] = () =>
  officialSvgFlag('LVA_SSR_1953', 'RSS Lettone (URSS — 1953–1990)');
HISTORICAL_FLAGS['LVA_1990'] = () =>
  officialSvgFlag('LVA_1990', 'Repubblica di Lettonia (URSS) — Bandiera Rosso Carmesino-Bianco-Rosso Ripristinata (27 Feb 1990+)');
HISTORICAL_FLAGS['LTU_SSR_1940'] = () =>
  officialSvgFlag('LTU_SSR_1940', 'RSS Lituana (URSS — 1940–1953)');
HISTORICAL_FLAGS['LTU_SSR_1953'] = () =>
  officialSvgFlag('LTU_SSR_1953', 'RSS Lituana (URSS — 1953–17 Nov 1988)');
HISTORICAL_FLAGS['LTU_SSR_1988'] = () =>
  officialSvgFlag('LTU_SSR_1988', 'RSS Lituana (URSS) — Tricolore Nazionale Giallo-Verde-Rosso Ripristinato (18 Nov 1988 – 2004)');
HISTORICAL_FLAGS['PSE_1988'] = () =>
  officialSvgFlag('PSE_1988', 'Stato di Palestina — Dichiarazione di Indipendenza di Algeri (15 Nov 1988)');
HISTORICAL_FLAGS['PSE'] = HISTORICAL_FLAGS['PSE_1988'];
HISTORICAL_FLAGS['PALESTINE'] = HISTORICAL_FLAGS['PSE_1988'];
HISTORICAL_FLAGS['TSFSR_1922'] = () =>
  officialSvgFlag('TSFSR_1922', 'RSFS Transcaucasica / ZSFSR (URSS — 1922 – 5 Dic 1936)');
HISTORICAL_FLAGS['ARM_SSR_1937'] = () =>
  officialSvgFlag('ARM_SSR_1937', 'RSS Armena (URSS — 1937 – Set 1940)');
HISTORICAL_FLAGS['ARM_SSR_1940'] = () =>
  officialSvgFlag('ARM_SSR_1940', 'RSS Armena (URSS — 6 Set 1940 – Dic 1952)');
HISTORICAL_FLAGS['ARM_SSR_1952'] = () =>
  officialSvgFlag('ARM_SSR_1952', 'RSS Armena (URSS — Decreto del 17 Dic 1952)');
HISTORICAL_FLAGS['ARM_1990'] = () =>
  officialSvgFlag('ARM_1990', 'Repubblica di Armenia (URSS) — Tricolore Rosso-Blu-Arancione Ripristinato (24 Ago 1990+)');
HISTORICAL_FLAGS['AZE_SSR_1937'] = () =>
  officialSvgFlag('AZE_SSR_1937', 'RSS Azera (URSS — 1937 – Mar 1940)');
HISTORICAL_FLAGS['AZE_SSR_1940'] = () =>
  officialSvgFlag('AZE_SSR_1940', 'RSS Azera (URSS — 20 Mar 1940 – Ott 1952)');
HISTORICAL_FLAGS['AZE_SSR_1952'] = () =>
  officialSvgFlag('AZE_SSR_1952', 'RSS Azera (URSS — Decreto del 7 Ott 1952)');
HISTORICAL_FLAGS['UZB_SSR_1935'] = () =>
  officialSvgFlag('UZB_SSR_1935', 'RSS Uzbeka (URSS — 1935 – Feb 1937)');
HISTORICAL_FLAGS['UZB_SSR_1937'] = () =>
  officialSvgFlag('UZB_SSR_1937', 'RSS Uzbeka (URSS — Feb 1937 – Gen 1941)');
HISTORICAL_FLAGS['UZB_SSR_1941'] = () =>
  officialSvgFlag('UZB_SSR_1941', 'RSS Uzbeka (URSS — 16 Gen 1941 – Ago 1952)');
HISTORICAL_FLAGS['UZB_SSR_1952'] = () =>
  officialSvgFlag('UZB_SSR_1952', 'RSS Uzbeka (URSS — Decreto del 29 Ago 1952)');
HISTORICAL_FLAGS['TKM_SSR_1926'] = () =>
  officialSvgFlag('TKM_SSR_1926', 'RSS Turkmena (URSS — 1926 – Mar 1937)');
HISTORICAL_FLAGS['TKM_SSR_1937'] = () =>
  officialSvgFlag('TKM_SSR_1937', 'RSS Turkmena (URSS — Mar 1937 – Lug 1940)');
HISTORICAL_FLAGS['TKM_SSR_1940'] = () =>
  officialSvgFlag('TKM_SSR_1940', 'RSS Turkmena (URSS — 19 Lug 1940 – Lug 1953)');
HISTORICAL_FLAGS['TKM_SSR_1953'] = () =>
  officialSvgFlag('TKM_SSR_1953', 'RSS Turkmena (URSS — 1 Ago 1953 – 22 Set 1974)');
HISTORICAL_FLAGS['TKM_SSR_1974'] = () =>
  officialSvgFlag('TKM_SSR_1974', 'RSS Turkmena (URSS — Decreto del 23 Set 1974)');
HISTORICAL_FLAGS['TJK_SSR_1935'] = () =>
  officialSvgFlag('TJK_SSR_1935', 'RSS Tagika (URSS — 1935 – Mag 1936)');
HISTORICAL_FLAGS['TJK_SSR_1938'] = () =>
  officialSvgFlag('TJK_SSR_1938', 'RSS Tagika (URSS — 1938 – Set 1940)');
HISTORICAL_FLAGS['TJK_SSR_1940'] = () =>
  officialSvgFlag('TJK_SSR_1940', 'RSS Tagika (URSS — 28 Set 1940 – Mar 1953)');
HISTORICAL_FLAGS['TJK_SSR_1953'] = () =>
  officialSvgFlag('TJK_SSR_1953', 'RSS Tagika (URSS — Decreto del 20 Mar 1953)');
HISTORICAL_FLAGS['KGZ_SSR_1937'] = () =>
  officialSvgFlag('KGZ_SSR_1937', 'RSS Kirghisa (URSS — 1937 – Ago 1940)');
HISTORICAL_FLAGS['KGZ_SSR_1940'] = () =>
  officialSvgFlag('KGZ_SSR_1940', 'RSS Kirghisa (URSS — Set 1940 – Dic 1952)');
HISTORICAL_FLAGS['KGZ_SSR_1952'] = () =>
  officialSvgFlag('KGZ_SSR_1952', 'RSS Kirghisa (URSS — Decreto del 22 Dic 1952)');
HISTORICAL_FLAGS['KAZ_SSR_1937'] = () =>
  officialSvgFlag('KAZ_SSR_1937', 'RSS Kazaka (URSS — 1937 – Nov 1940)');
HISTORICAL_FLAGS['ALB_1934'] = () =>
  officialSvgFlag('ALB_1934', "Regno d'Albania — Re Zog I (1934–1939)");
HISTORICAL_FLAGS['ALB_1939'] = () =>
  officialSvgFlag('ALB_1939', "Regno d'Albania in Unione Personale con l'Italia — Bandiera di Stato con Fasci Littori ed Elmo di Skanderbeg (1939–1943)");
HISTORICAL_FLAGS['ALB_1939_CIVIL'] = () =>
  officialSvgFlag('ALB_1939_CIVIL', "Regno d'Albania in Unione Personale con l'Italia — Bandiera Nazionale con Fasci Littori (1939–1943)");
HISTORICAL_FLAGS['ALB_1943'] = () =>
  officialSvgFlag('ALB_1943', "Regno d'Albania sotto Occupazione Militare Tedesca & Reggenza (Set 1943 – Nov 1944)");
HISTORICAL_FLAGS['CRO_BANOVINA_1939'] = () =>
  officialSvgFlag('CRO_BANOVINA_1939', 'Banovina di Croazia (Regno di Jugoslavia — Accordo Cvetković-Maček, 1939–1941)');
HISTORICAL_FLAGS['CRO_STATE_2_3'] = () =>
  officialSvgFlag('CRO_STATE_2_3', 'Stato Indipendente di Croazia (NDH) — Državna zastava 2:3 (1941–1945)');
HISTORICAL_FLAGS['CRO_WAR_1941'] = () =>
  officialSvgFlag('CRO_WAR_1941', 'Stato Indipendente di Croazia (NDH) — Ratna i Pomorska Zastava / Bandiera di Guerra e Marina (1941–1945)');
HISTORICAL_FLAGS['CRO_CIVIL_1941'] = () =>
  officialSvgFlag('CRO_CIVIL_1941', 'Stato Indipendente di Croazia (NDH) — Bandiera Civile / Mercantile (1941–1945)');
HISTORICAL_FLAGS['SER_1941'] = () =>
  officialSvgFlag('SER_1941', 'Governo di Salvezza Nazionale della Serbia (Milan Nedić sotto Occupazione Tedesca, Ago 1941–Ott 1944)');
HISTORICAL_FLAGS['MNE'] = (step?: number) =>
  step === 119 || step === 120 || step === 121 || step === 122 ? HISTORICAL_FLAGS['MNE_1905']() : HISTORICAL_FLAGS['MNE_1910'](step);
HISTORICAL_FLAGS['MNE_1905'] = () =>
  officialSvgFlag(
    'MNE_1905',
    'Principato del Montenegro — Bandiera di Stato con Aquila Bicipite e Monogramma H.I. (Costituzione 19 Dic 1905 – 27 Ago 1910 · Principe Nicola I)'
  );
HISTORICAL_FLAGS['MNE_1910'] = (step?: number) =>
  officialSvgFlag(
    'MNE_1905',
    step === 110
      ? 'Regno del Montenegro — Bandiera di Stato con Aquila Bicipite 1910–1918 (Occupazione Austro-Ungarica, Gen 1916–1918)'
      : 'Regno del Montenegro — Bandiera di Stato con Aquila Bicipite e Monogramma H.I. (28 Ago 1910 – 26 Nov 1918 · Re Nicola I)'
  );
HISTORICAL_FLAGS['MNE_1941'] = () =>
  officialSvgFlag('MNE_1941', 'Montenegro — Tricolore Nazionale sotto Governatorato Italiano & Occupazione Tedesca (1941–1944)');
HISTORICAL_FLAGS['SLO_LAIBACH_1943'] = () =>
  officialSvgFlag('SLO_LAIBACH_1943', 'Provincia di Lubiana (OZAK — Provinz Laibach / Domobranci, Set 1943–Mag 1945)');
HISTORICAL_FLAGS['FMS_1895'] = () =>
  officialSvgFlag('FMS_1895', 'Federated Malay States — Protettorato Britannico (1895–1946)');
HISTORICAL_FLAGS['JOH_1871'] = () =>
  officialSvgFlag('JOH_1871', 'Sultanato di Johor — Unfederated Malay States (Protettorato Britannico, 1871–1948)');
HISTORICAL_FLAGS['KED_1912'] = () =>
  officialSvgFlag('KED_1912', 'Sultanato di Kedah — Unfederated Malay States (Protettorato Britannico, 1912–1948)');
HISTORICAL_FLAGS['KEL_1924'] = () =>
  officialSvgFlag('KEL_1924', 'Sultanato di Kelantan — Unfederated Malay States (Protettorato Britannico, 1924–1948)');
HISTORICAL_FLAGS['PER_1870'] = () =>
  officialSvgFlag('PER_1870', 'Regno di Perlis — Unfederated Malay States (Protettorato Britannico, 1870–1948)');
HISTORICAL_FLAGS['TRG_1933'] = () =>
  officialSvgFlag('TRG_1933', 'Sultanato di Terengganu — Unfederated Malay States (1933–1947)');
HISTORICAL_FLAGS['BRU_1906'] = () =>
  officialSvgFlag('BRU_1906', 'Sultanato del Brunei — Protettorato Britannico (1906–1959)');
HISTORICAL_FLAGS['MAL_FED_1948'] = () =>
  officialSvgFlag('MAL_FED_1948', 'Federazione della Malesia (Protettorato Britannico, 1948–1950)');
HISTORICAL_FLAGS['MAL_FED_1950'] = () =>
  officialSvgFlag('MAL_FED_1950', 'Federazione della Malesia (Protettorato Britannico, 1950–1957)');
HISTORICAL_FLAGS['USA_48'] = () =>
  officialSvgFlag('USA_48', "Stati Uniti d'America — Bandiera a 48 Stelle (4 Lug 1912 – 3 Lug 1959)");
HISTORICAL_FLAGS['USA_49_1959'] = () =>
  officialSvgFlag('USA_49_1959', "Stati Uniti d'America — Bandiera a 49 Stelle (4 Lug 1959 – 3 Lug 1960)");
HISTORICAL_FLAGS['USA_50_1960'] = () =>
  officialSvgFlag('USA_50_1960', "Stati Uniti d'America — Bandiera a 50 Stelle (EO 10834 21 Ago 1959, effettiva 4 Lug 1960+)");
HISTORICAL_FLAGS['US_AS_1960'] = () =>
  officialSvgFlag('US_AS_1960', 'Samoa Americane — Bandiera Ufficiale (dal 27 Aprile 1960)');
HISTORICAL_FLAGS['IRQ_1959'] = () =>
  officialSvgFlag('IRQ_1959', "Repubblica d'Iraq — Bandiera Repubblicana di Qasim (14 Lug 1959 – 1963)");
HISTORICAL_FLAGS['SGP_1946'] = () =>
  officialSvgFlag('SGP_1946', 'Colonia della Corona di Singapore — Blue Ensign (1946–1959)');
HISTORICAL_FLAGS['SGP_1959'] = () =>
  officialSvgFlag('SGP_1959', 'Stato di Singapore — Majulah Singapura (dal 3 Dic 1959)');
HISTORICAL_FLAGS['MLI_FED_1959'] = () =>
  officialSvgFlag('MLI_FED_1959', 'Federazione del Mali — Tricolore con Maschera Dogon kanaga (dal 4 Apr 1959)');
HISTORICAL_FLAGS['MRT_1959'] = () =>
  officialSvgFlag('MRT_1959', 'Repubblica Islamica di Mauritania — Comunità Francese (dal 1° Apr 1959)');
HISTORICAL_FLAGS['GAB_1959'] = () =>
  officialSvgFlag('GAB_1959', 'Repubblica Gabonese — Versione con Cantone Tricolore Francese (29 Giu 1959 – 9 Ago 1960)');
HISTORICAL_FLAGS['TCD_1959'] = () =>
  officialSvgFlag('TCD_1959', 'Repubblica del Ciad — Comunità Francese (dal 6 Nov 1959)');
HISTORICAL_FLAGS['BEN_1959'] = () =>
  officialSvgFlag('BEN_1959', 'Repubblica del Dahomey — Comunità Francese (dal 16 Nov 1959)');
HISTORICAL_FLAGS['NER_1959'] = () =>
  officialSvgFlag('NER_1959', 'Repubblica del Niger — Comunità Francese (dal 23 Nov 1959)');
HISTORICAL_FLAGS['CIV_1959'] = () =>
  officialSvgFlag('CIV_1959', "Repubblica della Costa d'Avorio — Comunità Francese (dal 3 Dic 1959)");
HISTORICAL_FLAGS['HVO_1959'] = () =>
  officialSvgFlag('HVO_1959', "Repubblica dell'Alto Volta — Comunità Francese (dal 9 Dic 1959)");
HISTORICAL_FLAGS['BRU_1959'] = () =>
  officialSvgFlag('BRU_1959', 'Sultanato del Brunei — Costituzione del 29 Settembre 1959');
HISTORICAL_FLAGS['CYP_1960'] = () =>
  officialSvgFlag('CYP_1960', 'Repubblica di Cipro — Bandiera Originale di Indipendenza (16 Ago 1960–2006)');
HISTORICAL_FLAGS['CYP'] = () => HISTORICAL_FLAGS['CYP_1960']();
HISTORICAL_FLAGS['SOM_1960'] = () =>
  officialSvgFlag('SOM_1960', 'Repubblica Somala — Unificazione del 1° Luglio 1960');
HISTORICAL_FLAGS['SOM'] = () => HISTORICAL_FLAGS['SOM_1960']();
HISTORICAL_FLAGS['COD_1960'] = () =>
  officialSvgFlag('COD_1960', 'Repubblica del Congo (Congo-Léopoldville · 30 Giu 1960–Giu 1964)');
HISTORICAL_FLAGS['COD_1964'] = () =>
  officialSvgFlag('COD_1964', 'Repubblica Democratica del Congo — Costituzione di Luluabourg (Lug 1964–Nov 1966)');
HISTORICAL_FLAGS['COD_1966'] = () =>
  officialSvgFlag('COD_1966', 'Repubblica Democratica del Congo — Standard Mobutu (Nov 1966–1971)');
HISTORICAL_FLAGS['COD'] = (step?: number) => {
  if (step !== undefined && step >= 74) return HISTORICAL_FLAGS['COD_1997']();
  if (step !== undefined && step >= 48) return HISTORICAL_FLAGS['ZAI_1971']();
  if (step !== undefined && step >= 43) return HISTORICAL_FLAGS['COD_1966']();
  if (step !== undefined && step >= 41) return HISTORICAL_FLAGS['COD_1964']();
  return HISTORICAL_FLAGS['COD_1960']();
};
HISTORICAL_FLAGS['CON_STA'] = () =>
  officialSvgFlag('COD_1960', 'Repubblica Libera del Congo (Governo Rivale di Stanleyville · 12 Dic 1960)');
HISTORICAL_FLAGS['KAT_1960'] = () =>
  officialSvgFlag('KAT_1960', 'Stato del Katanga — Bandiera Secessionista (11 Lug 1960–1963)');
HISTORICAL_FLAGS['KAT'] = () => HISTORICAL_FLAGS['KAT_1960']();
HISTORICAL_FLAGS['SKAS_1960'] = () =>
  officialSvgFlag('SKAS_1960', 'Stato Minerario del Sud Kasai — Bandiera Secessionista (8 Ago 1960–1961)');
HISTORICAL_FLAGS['SKAS'] = () => HISTORICAL_FLAGS['SKAS_1960']();
HISTORICAL_FLAGS['NGA_1960'] = () =>
  officialSvgFlag('NGA_1960', 'Federazione della Nigeria — Indipendenza 1° Ottobre 1960');
HISTORICAL_FLAGS['NGA'] = () => HISTORICAL_FLAGS['NGA_1960']();
HISTORICAL_FLAGS['TOG_1960'] = () =>
  officialSvgFlag('TOG_1960', 'Repubblica Togolese — Indipendenza 27 Aprile 1960');
HISTORICAL_FLAGS['TOG'] = () => HISTORICAL_FLAGS['TOG_1960']();
HISTORICAL_FLAGS['CMR_1957'] = () =>
  officialSvgFlag('CMR_1957', 'Repubblica del Camerun — Tricolore senza stelle (1957–30 Set 1961)');
HISTORICAL_FLAGS['CMR_1961'] = () =>
  officialSvgFlag('CMR_1961', 'Repubblica Federale del Camerun — Bandiera a 2 Stelle Gialle (1° Ott 1961–1975)');
HISTORICAL_FLAGS['CMR_1975'] = () =>
  officialSvgFlag('CMR_1975', 'Repubblica Unita del Camerun — Bandiera a 1 Stella Centrale (dal 20 Mag 1975)');
HISTORICAL_FLAGS['CMR'] = (step?: number) =>
  typeof step === 'number' && step >= 52
    ? HISTORICAL_FLAGS['CMR_1975']()
    : (step ?? 38) >= 38
    ? HISTORICAL_FLAGS['CMR_1961']()
    : HISTORICAL_FLAGS['CMR_1957']();
HISTORICAL_FLAGS['GAB_1960'] = () =>
  officialSvgFlag('GAB_1960', 'Repubblica Gabonese — Tricolore senza cantone francese (dal 9 Ago 1960)');
HISTORICAL_FLAGS['GAB'] = (step?: number) =>
  (step ?? 37) >= 37 ? HISTORICAL_FLAGS['GAB_1960']() : HISTORICAL_FLAGS['GAB_1959']();
HISTORICAL_FLAGS['SEN_1960'] = () =>
  officialSvgFlag('SEN_1960', 'Repubblica del Senegal — Stella Verde (dal 20 Ago 1960)');
HISTORICAL_FLAGS['SEN'] = () => HISTORICAL_FLAGS['SEN_1960']();
HISTORICAL_FLAGS['MDG'] = () => HISTORICAL_FLAGS['MAD_1958']();
HISTORICAL_FLAGS['MLI_1961'] = () =>
  officialSvgFlag('MLI_1961', 'Repubblica del Mali — Tricolore senza figura Kanaga (dal 1° Mar 1961)');
HISTORICAL_FLAGS['MLI'] = (step?: number) =>
  (step ?? 38) >= 38 ? HISTORICAL_FLAGS['MLI_1961']() : HISTORICAL_FLAGS['MLI_FED_1959']();
HISTORICAL_FLAGS['SLE_1961'] = () =>
  officialSvgFlag('SLE_1961', 'Sierra Leone — Indipendenza 27 Aprile 1961');
HISTORICAL_FLAGS['SLE'] = (step?: number) =>
  step !== undefined && step < 38 ? HISTORICAL_FLAGS['SLE_1916']() : HISTORICAL_FLAGS['SLE_1961']();
HISTORICAL_FLAGS['SL'] = HISTORICAL_FLAGS['SLE'];
HISTORICAL_FLAGS['SIERRA_LEONE'] = HISTORICAL_FLAGS['SLE'];
HISTORICAL_FLAGS['SIERRA LEONE'] = HISTORICAL_FLAGS['SLE'];
HISTORICAL_FLAGS['KWT_1961'] = () =>
  officialSvgFlag('KWT_1961', 'Stato del Kuwait — Bandiera Sovrana Panaraba (adottata 7 Set / 24 Nov 1961)');
HISTORICAL_FLAGS['KWT'] = (step?: number) =>
  step !== undefined && step < 38
    ? step >= 6
      ? HISTORICAL_FLAGS['KUW_1940']()
      : HISTORICAL_FLAGS['KUW_1921']()
    : HISTORICAL_FLAGS['KWT_1961']();
HISTORICAL_FLAGS['KW'] = HISTORICAL_FLAGS['KWT'];
HISTORICAL_FLAGS['KUW'] = HISTORICAL_FLAGS['KWT'];
HISTORICAL_FLAGS['KUWAIT'] = HISTORICAL_FLAGS['KWT'];
HISTORICAL_FLAGS['TGN_1961'] = () =>
  officialSvgFlag('TGN_1961', 'Tanganica — Indipendenza 9 Dicembre 1961 (Bandiera 1961–1964)');
HISTORICAL_FLAGS['TGN'] = () => HISTORICAL_FLAGS['TGN_1961']();
HISTORICAL_FLAGS['TANGANYIKA'] = HISTORICAL_FLAGS['TGN'];
HISTORICAL_FLAGS['TANGANICA'] = HISTORICAL_FLAGS['TGN'];
HISTORICAL_FLAGS['MRT'] = () => HISTORICAL_FLAGS['MRT_1959']();
HISTORICAL_FLAGS['TCD'] = () => HISTORICAL_FLAGS['TCD_1959']();
HISTORICAL_FLAGS['FROLINAT_1966'] = () =>
  officialSvgFlag('FROLINAT_1966', 'FROLINAT — Front de Libération Nationale du Tchad (Nyala, 22 Giu 1966)');
HISTORICAL_FLAGS['TCD_FROLINAT'] = () => HISTORICAL_FLAGS['FROLINAT_1966']();
HISTORICAL_FLAGS['FROLINAT'] = () => HISTORICAL_FLAGS['FROLINAT_1966']();
HISTORICAL_FLAGS['TCD_FAN'] = () => HISTORICAL_FLAGS['TCD_1959']();
HISTORICAL_FLAGS['TCD_FAT'] = () => HISTORICAL_FLAGS['TCD_1959']();
HISTORICAL_FLAGS['BEN_1975'] = () =>
  officialSvgFlag('BEN_1975', 'Repubblica Popolare del Benin — Bandiera Verde con Stella Rossa (1° Dic 1975 – 31 Lug 1990)');
HISTORICAL_FLAGS['BEN_1990'] = () =>
  officialSvgFlag('BEN_1959', 'Repubblica del Benin — Ripristino del Tricolore Verde-Giallo-Rosso (1° Ago 1990+)');
HISTORICAL_FLAGS['BEN'] = (step?: number) =>
  typeof step === 'number' && step >= 67
    ? HISTORICAL_FLAGS['BEN_1990']()
    : typeof step === 'number' && step >= 52
    ? HISTORICAL_FLAGS['BEN_1975']()
    : HISTORICAL_FLAGS['BEN_1959']();
HISTORICAL_FLAGS['NER'] = () => HISTORICAL_FLAGS['NER_1959']();
HISTORICAL_FLAGS['CIV'] = () => HISTORICAL_FLAGS['CIV_1959']();
HISTORICAL_FLAGS['HVO'] = (step?: number) =>
  typeof step === 'number' && step >= 61 ? HISTORICAL_FLAGS['BFA_1984']() : HISTORICAL_FLAGS['HVO_1959']();
HISTORICAL_FLAGS['BFA_1984'] = () =>
  officialSvgFlag('BFA_1984', 'Burkina Faso — Bandiera Rivoluzionaria Rosso-Verde con Stella d’Oro (4 Agosto 1984+)');
HISTORICAL_FLAGS['BFA'] = HISTORICAL_FLAGS['HVO'];
HISTORICAL_FLAGS['BURKINA_FASO'] = HISTORICAL_FLAGS['HVO'];
HISTORICAL_FLAGS['COG_1970'] = () =>
  officialSvgFlag('COG_1970', 'Repubblica Popolare del Congo — Bandiera Rossa Socialista (2 Gennaio 1970 – 9 Giugno 1991)');
HISTORICAL_FLAGS['COG_1991'] = HISTORICAL_FLAGS['COG_1958'];
HISTORICAL_FLAGS['COG'] = (step?: number) =>
  typeof step === 'number' && step >= 68
    ? HISTORICAL_FLAGS['COG_1958']()
    : typeof step === 'number' && step >= 47
      ? HISTORICAL_FLAGS['COG_1970']()
      : HISTORICAL_FLAGS['COG_1958']();
HISTORICAL_FLAGS['CAF'] = () => HISTORICAL_FLAGS['CAF_1958']();

// BANDIERE 1962 (Indipendenze WSM, RWA, BDI, DZA, JAM, TTO, UGA · Golpe YAR · UNTEA Nuova Guinea Occ.)
HISTORICAL_FLAGS['WSM_1962'] = () =>
  officialSvgFlag('WSM_1962', 'Samoa Occidentali — Bandiera Sovrana (1° Gennaio 1962)');
HISTORICAL_FLAGS['WSM'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['NZL'](step) : HISTORICAL_FLAGS['WSM_1962']();
HISTORICAL_FLAGS['WS'] = HISTORICAL_FLAGS['WSM'];
HISTORICAL_FLAGS['WESTERN_SAMOA'] = HISTORICAL_FLAGS['WSM'];
HISTORICAL_FLAGS['SAMOA_OCCIDENTALI'] = HISTORICAL_FLAGS['WSM'];

HISTORICAL_FLAGS['RWA_1962'] = () =>
  officialSvgFlag('RWA_1962', 'Repubblica del Ruanda — Tricolore con "R" Nera (1° Luglio 1962–2001)');
HISTORICAL_FLAGS['RWA'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['BEL'](step) : HISTORICAL_FLAGS['RWA_1962']();
HISTORICAL_FLAGS['RW'] = HISTORICAL_FLAGS['RWA'];
HISTORICAL_FLAGS['RWANDA'] = HISTORICAL_FLAGS['RWA'];
HISTORICAL_FLAGS['RUANDA'] = HISTORICAL_FLAGS['RWA'];

HISTORICAL_FLAGS['BDI_1962'] = () =>
  officialSvgFlag('BDI_1962', 'Regno del Burundi — Tamburo Karyenda & Sorgo (1° Luglio 1962 – 27 Novembre 1966)');
HISTORICAL_FLAGS['BDI_1966'] = () =>
  officialSvgFlag('BDI_1966', 'Repubblica del Burundi — Senza Tamburo Karyenda (29 Novembre 1966 – 28 Marzo 1967)');
HISTORICAL_FLAGS['BDI_1967'] = () =>
  officialSvgFlag('BDI_1967', 'Repubblica del Burundi — Bandiera Ufficiale a Tre Stelle Rosse (dal 28 Giugno 1967 · Prop. 2:3)');
HISTORICAL_FLAGS['BDI_1982'] = () =>
  officialSvgFlag('BDI_1982', 'Repubblica del Burundi — Bandiera Ufficiale a Tre Stelle Rosse (dal 27 Settembre 1982 · Prop. 3:5)');
HISTORICAL_FLAGS['BDI'] = (step?: number) =>
  step !== undefined && step < 39
    ? HISTORICAL_FLAGS['BEL'](step)
    : step !== undefined && step >= 59
      ? HISTORICAL_FLAGS['BDI_1982']()
      : step !== undefined && step >= 44
        ? HISTORICAL_FLAGS['BDI_1967']()
        : step !== undefined && step >= 43
          ? HISTORICAL_FLAGS['BDI_1966']()
          : HISTORICAL_FLAGS['BDI_1962']();
HISTORICAL_FLAGS['BI'] = HISTORICAL_FLAGS['BDI'];
HISTORICAL_FLAGS['BURUNDI'] = HISTORICAL_FLAGS['BDI'];

HISTORICAL_FLAGS['DZA_1962'] = () =>
  officialSvgFlag('DZA_1962', 'Repubblica Democratica Popolare di Algeria — Indipendenza (3/5 Luglio 1962)');
HISTORICAL_FLAGS['DZA'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['FRA'](step) : HISTORICAL_FLAGS['DZA_1962']();
HISTORICAL_FLAGS['DZ'] = HISTORICAL_FLAGS['DZA'];
HISTORICAL_FLAGS['ALGERIA'] = HISTORICAL_FLAGS['DZA'];

HISTORICAL_FLAGS['JAM_1962'] = () =>
  officialSvgFlag('JAM_1962', 'Giamaica — Indipendenza (6 Agosto 1962)');
HISTORICAL_FLAGS['JAM'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['WIF'](step) : HISTORICAL_FLAGS['JAM_1962']();
HISTORICAL_FLAGS['JM'] = HISTORICAL_FLAGS['JAM'];
HISTORICAL_FLAGS['JAMAICA'] = HISTORICAL_FLAGS['JAM'];
HISTORICAL_FLAGS['GIAMAICA'] = HISTORICAL_FLAGS['JAM'];

HISTORICAL_FLAGS['TTO_1962'] = () =>
  officialSvgFlag('TTO_1962', 'Trinidad e Tobago — Indipendenza (31 Agosto 1962)');
HISTORICAL_FLAGS['TTO'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['WIF'](step) : HISTORICAL_FLAGS['TTO_1962']();
HISTORICAL_FLAGS['TT'] = HISTORICAL_FLAGS['TTO'];
HISTORICAL_FLAGS['TRINIDAD'] = HISTORICAL_FLAGS['TTO'];
HISTORICAL_FLAGS['TRINIDAD_AND_TOBAGO'] = HISTORICAL_FLAGS['TTO'];
HISTORICAL_FLAGS['TRINIDAD_E_TOBAGO'] = HISTORICAL_FLAGS['TTO'];

HISTORICAL_FLAGS['UGA_1962'] = () =>
  officialSvgFlag('UGA_1962', 'Uganda — Indipendenza (9 Ottobre 1962)');
HISTORICAL_FLAGS['UGA'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['UGA_1962']();
HISTORICAL_FLAGS['UG'] = HISTORICAL_FLAGS['UGA'];
HISTORICAL_FLAGS['UGANDA'] = HISTORICAL_FLAGS['UGA'];

HISTORICAL_FLAGS['YAR_1962'] = () =>
  officialSvgFlag('YAR_1962', 'Repubblica Araba dello Yemen — Yemen del Nord (27 Settembre 1962–1990)');
HISTORICAL_FLAGS['YAR'] = (step?: number) =>
  step !== undefined && step < 39 ? HISTORICAL_FLAGS['YEM'](step) : HISTORICAL_FLAGS['YAR_1962']();
HISTORICAL_FLAGS['NORTH_YEMEN'] = HISTORICAL_FLAGS['YAR'];
HISTORICAL_FLAGS['YEMEN_ARAB_REPUBLIC'] = HISTORICAL_FLAGS['YAR'];
HISTORICAL_FLAGS['REPUBBLICA_ARABA_DELLO_YEMEN'] = HISTORICAL_FLAGS['YAR'];

HISTORICAL_FLAGS['UNTEA_1962'] = () =>
  officialSvgFlag('UN_1947', 'UNTEA — Amministrazione Transitoria ONU Nuova Guinea Occidentale (1° Ott 1962 – 1° Mag 1963)');
HISTORICAL_FLAGS['UNTEA'] = () => HISTORICAL_FLAGS['UNTEA_1962']();

// BANDIERE 1963 (Indipendenze Kenya & Zanzibar, Scioglimento FRN)
HISTORICAL_FLAGS['KEN_1963'] = () =>
  officialSvgFlag('KEN_1963', 'Kenya — Scudo Maasai & Lance Incrociate (12 Dicembre 1963)');
HISTORICAL_FLAGS['KEN'] = (step?: number) =>
  step !== undefined && step < 40
    ? officialSvgFlag('KEN_1921', 'Colonia e Protettorato del Kenya — Blue Ensign (1921–1963)')
    : HISTORICAL_FLAGS['KEN_1963']();
HISTORICAL_FLAGS['KE'] = HISTORICAL_FLAGS['KEN'];
HISTORICAL_FLAGS['KENYA'] = HISTORICAL_FLAGS['KEN'];

HISTORICAL_FLAGS['ZAN_PROT'] = () =>
  officialSvgFlag('ZAN_PROT', 'Sultanato di Zanzibar — Protettorato Britannico (1890 – 9 Dicembre 1963)');
HISTORICAL_FLAGS['ZAN_1963'] = () =>
  officialSvgFlag('ZAN_1963', 'Sultanato di Zanzibar — Bandiera con Disco Verde e Due Chiodi di Garofano (10 Dic 1963 – 11 Gen 1964)');
HISTORICAL_FLAGS['ZAN'] = (step?: number) =>
  step !== undefined && step < 40 ? HISTORICAL_FLAGS['ZAN_PROT']() : HISTORICAL_FLAGS['ZAN_1963']();
HISTORICAL_FLAGS['ZANZIBAR'] = HISTORICAL_FLAGS['ZAN'];
HISTORICAL_FLAGS['SULTANATE_OF_ZANZIBAR'] = HISTORICAL_FLAGS['ZAN'];

HISTORICAL_FLAGS['NRHOD_1939'] = () =>
  officialSvgFlag('NRHOD_1939', 'Protettorato della Rhodesia Settentrionale — Blue Ensign (1939–1964)');
HISTORICAL_FLAGS['NYAS_1925'] = () =>
  officialSvgFlag('NYAS_1925', 'Protettorato del Nyasaland — Blue Ensign (1925–1964)');
HISTORICAL_FLAGS['SRHOD_1963'] = () =>
  officialSvgFlag('SRHOD_1924', 'Rhodesia Meridionale — Blue Ensign Ripristinata (31 Dic 1963 – 7 Apr 1964)');

// BANDIERE 1964 (Tanzania, Malawi, Malta, Zambia, Congo RDC 1964 & Rhodesia Azzurra)
HISTORICAL_FLAGS['RHO_1964'] = () =>
  officialSvgFlag('RHO_1964', 'Rhodesia — Insegna Azzurro Cielo (8 Apr 1964 – Nov 1968)');
HISTORICAL_FLAGS['TZA_1964'] = () =>
  officialSvgFlag('TZA_1964', 'Repubblica Unita di Tanzania — Unione Tanganica & Zanzibar (dal 30 Giu 1964)');
HISTORICAL_FLAGS['TZA'] = () => HISTORICAL_FLAGS['TZA_1964']();
HISTORICAL_FLAGS['TZ'] = HISTORICAL_FLAGS['TZA'];
HISTORICAL_FLAGS['TANZANIA'] = HISTORICAL_FLAGS['TZA'];
HISTORICAL_FLAGS['MWI_1964'] = () =>
  officialSvgFlag('MWI_1964', 'Malawi — Tricolore con Sole Nascente Rosso a 31 Raggi (6 Lug 1964 – 2010)');
HISTORICAL_FLAGS['MWI'] = (step?: number) =>
  step !== undefined && step < 41 ? HISTORICAL_FLAGS['NYAS_1925']() : HISTORICAL_FLAGS['MWI_1964']();
HISTORICAL_FLAGS['MW'] = HISTORICAL_FLAGS['MWI'];
HISTORICAL_FLAGS['MALAWI'] = HISTORICAL_FLAGS['MWI'];
HISTORICAL_FLAGS['MLT_1964'] = () =>
  officialSvgFlag('MLT_1964', 'Stato di Malta — Bicolore Bianco-Rosso con George Cross (dal 21 Set 1964)');
HISTORICAL_FLAGS['MLT'] = (step?: number) =>
  step !== undefined && step < 41 ? HISTORICAL_FLAGS['MLT_1943']() : HISTORICAL_FLAGS['MLT_1964']();
HISTORICAL_FLAGS['MT'] = HISTORICAL_FLAGS['MLT'];
HISTORICAL_FLAGS['MALTA'] = HISTORICAL_FLAGS['MLT'];
HISTORICAL_FLAGS['ZMB_1964'] = () =>
  officialSvgFlag('ZMB_1964', 'Repubblica dello Zambia — Verde Smeraldo Scuro (24 Ott 1964 – 1996)');
HISTORICAL_FLAGS['ZMB'] = (step?: number) =>
  step !== undefined && step < 41 ? HISTORICAL_FLAGS['NRHOD_1939']() : HISTORICAL_FLAGS['ZMB_1964']();
HISTORICAL_FLAGS['ZM'] = HISTORICAL_FLAGS['ZMB'];
HISTORICAL_FLAGS['ZAMBIA'] = HISTORICAL_FLAGS['ZMB'];

// BANDIERE 1965 (Gambia, Maldive senza banda a strisce, Singapore sovrana & Rhodesia UDI Sky Blue)
HISTORICAL_FLAGS['GMB_1965'] = () =>
  officialSvgFlag('GMB_1965', 'The Gambia — Tricolore Indipendenza (18 Febbraio 1965)');
HISTORICAL_FLAGS['GMB'] = () => HISTORICAL_FLAGS['GMB_1965']();
HISTORICAL_FLAGS['GM'] = HISTORICAL_FLAGS['GMB'];
HISTORICAL_FLAGS['GAMBIA'] = HISTORICAL_FLAGS['GMB'];
HISTORICAL_FLAGS['THE_GAMBIA'] = HISTORICAL_FLAGS['GMB'];
HISTORICAL_FLAGS['MDV_1965'] = () =>
  officialSvgFlag('MDV_1965', "Sultanato delle Maldive — Bandiera Nazionale senza banda a strisce all'asta (dal 26 Lug 1965)");
HISTORICAL_FLAGS['MDV'] = () => HISTORICAL_FLAGS['MDV_1965']();
HISTORICAL_FLAGS['MV'] = HISTORICAL_FLAGS['MDV'];
HISTORICAL_FLAGS['MALDIVES'] = HISTORICAL_FLAGS['MDV'];
HISTORICAL_FLAGS['MALDIVE'] = HISTORICAL_FLAGS['MDV'];
HISTORICAL_FLAGS['SGP_1965'] = () =>
  officialSvgFlag('SGP_1959', 'Repubblica di Singapore — Sovranità Nazionale (dal 9 Agosto 1965)');
HISTORICAL_FLAGS['SGP'] = (step?: number) =>
  step !== undefined && step < 42
    ? step < 36
      ? HISTORICAL_FLAGS['SGP_1946']()
      : HISTORICAL_FLAGS['SGP_1959']()
    : HISTORICAL_FLAGS['SGP_1965']();
HISTORICAL_FLAGS['SG'] = HISTORICAL_FLAGS['SGP'];
HISTORICAL_FLAGS['SINGAPORE'] = HISTORICAL_FLAGS['SGP'];
HISTORICAL_FLAGS['RHO_1968'] = () =>
  officialSvgFlag('RHO_1968', 'Rhodesia — Tribanda Verde-Bianco-Verde con Stemma (11 Novembre 1968 – 1979)');
HISTORICAL_FLAGS['RHO'] = (step?: number) =>
  step !== undefined && step >= 45 ? HISTORICAL_FLAGS['RHO_1968']() : HISTORICAL_FLAGS['RHO_1964']();
HISTORICAL_FLAGS['RHODESIA'] = HISTORICAL_FLAGS['RHO'];

// BANDIERE 1966 (Guyana, Botswana, Lesotho 1966-1987, Barbados)
HISTORICAL_FLAGS['GUY_1966'] = () =>
  officialSvgFlag('GUY_1966', 'Guyana — Golden Arrowhead (Indipendenza 26 Maggio 1966)');
HISTORICAL_FLAGS['GUY'] = (step?: number) =>
  step !== undefined && step < 43 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['GUY_1966']();
HISTORICAL_FLAGS['GY'] = HISTORICAL_FLAGS['GUY'];
HISTORICAL_FLAGS['GUYANA'] = HISTORICAL_FLAGS['GUY'];

HISTORICAL_FLAGS['BWA_1966'] = () =>
  officialSvgFlag('BWA_1966', 'Repubblica del Botswana — Indipendenza (30 Settembre 1966)');
HISTORICAL_FLAGS['BWA'] = (step?: number) =>
  step !== undefined && step < 43 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['BWA_1966']();
HISTORICAL_FLAGS['BW'] = HISTORICAL_FLAGS['BWA'];
HISTORICAL_FLAGS['BOTSWANA'] = HISTORICAL_FLAGS['BWA'];

HISTORICAL_FLAGS['LSO_1966'] = () =>
  officialSvgFlag('LSO_1966', 'Regno del Lesotho — Bandiera con Mokorotlo (4 Ottobre 1966 – 19 Gen 1987)');
HISTORICAL_FLAGS['LSO_1987'] = () =>
  officialSvgFlag('LSO_1987', 'Regno del Lesotho — Fascia Diagonale Blu con Scudo Basotho (20 Gennaio 1987 – 2006)');
HISTORICAL_FLAGS['LSO'] = (step?: number) =>
  step !== undefined && step >= 64
    ? HISTORICAL_FLAGS['LSO_1987']()
    : step !== undefined && step < 43
      ? HISTORICAL_FLAGS['UK'](step)
      : HISTORICAL_FLAGS['LSO_1966']();
HISTORICAL_FLAGS['LS'] = HISTORICAL_FLAGS['LSO'];
HISTORICAL_FLAGS['LESOTHO'] = HISTORICAL_FLAGS['LSO'];

HISTORICAL_FLAGS['BRB_1966'] = () =>
  officialSvgFlag('BRB_1966', 'Barbados — Tridente Spezzato (Indipendenza 30 Novembre 1966)');
HISTORICAL_FLAGS['BRB'] = (step?: number) =>
  step !== undefined && step < 43
    ? step >= 35 && step <= 38
      ? HISTORICAL_FLAGS['WIF'](step)
      : HISTORICAL_FLAGS['UK'](step)
    : HISTORICAL_FLAGS['BRB_1966']();
HISTORICAL_FLAGS['BB'] = HISTORICAL_FLAGS['BRB'];
HISTORICAL_FLAGS['BARBADOS'] = HISTORICAL_FLAGS['BRB'];

// BANDIERE 1967 (Yemen del Sud YMD, Biafra BIA, Stati Associati Caraibici UK)
HISTORICAL_FLAGS['YMD_1967'] = () =>
  officialSvgFlag('YMD_1967', 'Repubblica Popolare dello Yemen Meridionale — NLF (Indipendenza 30 Novembre 1967)');
HISTORICAL_FLAGS['YMD'] = (step?: number) =>
  step !== undefined && step < 44 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['YMD_1967']();
HISTORICAL_FLAGS['YD'] = HISTORICAL_FLAGS['YMD'];
HISTORICAL_FLAGS['SOUTH_YEMEN'] = HISTORICAL_FLAGS['YMD'];
HISTORICAL_FLAGS['SOUTHERN_YEMEN'] = HISTORICAL_FLAGS['YMD'];
HISTORICAL_FLAGS['YEMEN_DEL_SUD'] = HISTORICAL_FLAGS['YMD'];

HISTORICAL_FLAGS['BIA_1967'] = () =>
  officialSvgFlag('BIA_1967', 'Repubblica del Biafra — Sole Nascente (Secessione 30 Maggio 1967)');
HISTORICAL_FLAGS['BIA'] = (step?: number) =>
  step !== undefined && step < 44 ? HISTORICAL_FLAGS['NGA'](step) : HISTORICAL_FLAGS['BIA_1967']();
HISTORICAL_FLAGS['BIAFRA'] = HISTORICAL_FLAGS['BIA'];

HISTORICAL_FLAGS['ATG_1967'] = () =>
  officialSvgFlag('ATG_1967', 'Stato Associato di Antigua e Barbuda (West Indies Act · 27 Febbraio 1967)');
HISTORICAL_FLAGS['LCA_1967'] = () =>
  officialSvgFlag('LCA_1967', 'Stato Associato di Saint Lucia — Pitons 1967–1979 (1° Marzo 1967)');
HISTORICAL_FLAGS['GRD_1967'] = () =>
  officialSvgFlag('GRD_1967', 'Stato Associato di Grenada — Noce Moscata 1967–1974 (3 Marzo 1967)');

// BANDIERE 1968 (Nauru NRU, Mauritius MUS, Swaziland SWZ, Guinea Equatoriale GNQ, Rhodesia 1968)
HISTORICAL_FLAGS['NRU_1968'] = () =>
  officialSvgFlag('NRU_1968', 'Repubblica di Nauru — Stella a 12 Punte (Indipendenza 31 Gennaio 1968)');
HISTORICAL_FLAGS['NRU'] = (step?: number) =>
  step !== undefined && step < 45 ? HISTORICAL_FLAGS['AST'](step) : HISTORICAL_FLAGS['NRU_1968']();
HISTORICAL_FLAGS['NR'] = HISTORICAL_FLAGS['NRU'];
HISTORICAL_FLAGS['NAURU'] = HISTORICAL_FLAGS['NRU'];

HISTORICAL_FLAGS['MUS_1968'] = () =>
  officialSvgFlag('MUS_1968', 'Mauritius — Bandiera Nazionale (Indipendenza 12 Marzo 1968)');
HISTORICAL_FLAGS['MUS'] = (step?: number) =>
  step !== undefined && step < 45 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['MUS_1968']();
HISTORICAL_FLAGS['MU'] = HISTORICAL_FLAGS['MUS'];
HISTORICAL_FLAGS['MAURITIUS'] = HISTORICAL_FLAGS['MUS'];

HISTORICAL_FLAGS['SWZ_1968'] = () =>
  officialSvgFlag('SWZ_1968', 'Regno dello Swaziland — Bandiera Sovrana (6 Settembre 1968 – 2011)');
HISTORICAL_FLAGS['SWZ'] = (step?: number) =>
  step !== undefined && step < 45 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['SWZ_1968']();
HISTORICAL_FLAGS['SZ'] = HISTORICAL_FLAGS['SWZ'];
HISTORICAL_FLAGS['SWAZILAND'] = HISTORICAL_FLAGS['SWZ'];
HISTORICAL_FLAGS['ESWATINI'] = HISTORICAL_FLAGS['SWZ'];

HISTORICAL_FLAGS['GNQ_1968'] = () =>
  officialSvgFlag('GNQ_1968', 'Repubblica della Guinea Equatoriale (Indipendenza 12 Ottobre 1968 – 11 Luglio 1973)');
HISTORICAL_FLAGS['GNQ_1973'] = () =>
  officialSvgFlag('GNQ_1973', 'Repubblica della Guinea Equatoriale — Stemma Regime Macías Nguema (12 Luglio 1973 – 20 Agosto 1979)');
HISTORICAL_FLAGS['GNQ_1979'] = () =>
  officialSvgFlag('GNQ_1968', 'Repubblica della Guinea Equatoriale — Stemma Originale Restaurato (21 Agosto 1979+)');
HISTORICAL_FLAGS['GNQ'] = (step?: number) =>
  step !== undefined && step < 45
    ? HISTORICAL_FLAGS['SPA'](step)
    : step !== undefined && step >= 56
    ? HISTORICAL_FLAGS['GNQ_1979']()
    : step !== undefined && step >= 50
    ? HISTORICAL_FLAGS['GNQ_1973']()
    : HISTORICAL_FLAGS['GNQ_1968']();
HISTORICAL_FLAGS['GQ'] = HISTORICAL_FLAGS['GNQ'];
HISTORICAL_FLAGS['EQUATORIAL_GUINEA'] = HISTORICAL_FLAGS['GNQ'];
HISTORICAL_FLAGS['GUINEA_EQUATORIALE'] = HISTORICAL_FLAGS['GNQ'];

// BANDIERE 1970 (Tonga TON, Figi FJI, Sultanato dell'Oman OMN_1970)
HISTORICAL_FLAGS['TON_1970'] = () =>
  officialSvgFlag('TON_1970', 'Regno di Tonga — Bandiera Sovrana (Indipendenza 4 Giugno 1970)');
HISTORICAL_FLAGS['TON'] = (step?: number) =>
  step !== undefined && step < 47 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['TON_1970']();
HISTORICAL_FLAGS['TO'] = HISTORICAL_FLAGS['TON'];
HISTORICAL_FLAGS['TONGA'] = HISTORICAL_FLAGS['TON'];
HISTORICAL_FLAGS['KINGDOM_OF_TONGA'] = HISTORICAL_FLAGS['TON'];

HISTORICAL_FLAGS['FJI_1970'] = () =>
  officialSvgFlag('FJI_1970', 'Figi — Dominion of Fiji (Indipendenza 10 Ottobre 1970)');
HISTORICAL_FLAGS['FJI'] = (step?: number) =>
  step !== undefined && step < 47 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['FJI_1970']();
HISTORICAL_FLAGS['FJ'] = HISTORICAL_FLAGS['FJI'];
HISTORICAL_FLAGS['FIJI'] = HISTORICAL_FLAGS['FJI'];
HISTORICAL_FLAGS['FIGI'] = HISTORICAL_FLAGS['FJI'];

HISTORICAL_FLAGS['OMN_1970'] = () =>
  officialSvgFlag('OMN_1970', "Sultanato dell'Oman — Bandiera Qaboos (17 Dicembre 1970 – 1984)");
HISTORICAL_FLAGS['OMN_1985'] = () =>
  officialSvgFlag('OMN_1985', "Sultanato dell'Oman — Tre Bande Orizzontali Uguali 1:1:1 (1° Gennaio 1985+)");
HISTORICAL_FLAGS['OMN'] = (step?: number) =>
  step !== undefined && step >= 62
    ? HISTORICAL_FLAGS['OMN_1985']()
    : step !== undefined && step >= 47
      ? HISTORICAL_FLAGS['OMN_1970']()
      : HISTORICAL_FLAGS['OMN_1856']();
HISTORICAL_FLAGS['OM'] = HISTORICAL_FLAGS['OMN'];
HISTORICAL_FLAGS['OMAN'] = HISTORICAL_FLAGS['OMN'];
HISTORICAL_FLAGS['SULTANATE_OF_OMAN'] = HISTORICAL_FLAGS['OMN'];

// BANDIERE 1971–1972 (Bangladesh BGD_1971 -> BGD_1972, Bahrein BHR_1971 -> BHR_1972, Qatar QAT_1971, Emirati Arabi Uniti ARE_1971, Ras al-Khaimah RAK_1820, Zaire ZAI_1971)
HISTORICAL_FLAGS['BGD_1971'] = () =>
  officialSvgFlag('BGD_1971', 'Repubblica Popolare del Bangladesh — Bandiera con Mappa Dorata (Mar 1971 – 12 Gen 1972)');
HISTORICAL_FLAGS['BGD_1972'] = () =>
  officialSvgFlag('BGD_1972', 'Repubblica Popolare del Bangladesh — Bandiera Senza Mappa 3:5 (dal 13 / 17 Gennaio 1972)');
HISTORICAL_FLAGS['BGD'] = (step?: number) =>
  step !== undefined && step < 48
    ? HISTORICAL_FLAGS['PAK'](step)
    : step !== undefined && step >= 49
    ? HISTORICAL_FLAGS['BGD_1972']()
    : HISTORICAL_FLAGS['BGD_1971']();
HISTORICAL_FLAGS['BD'] = HISTORICAL_FLAGS['BGD'];
HISTORICAL_FLAGS['BANGLADESH'] = HISTORICAL_FLAGS['BGD'];

HISTORICAL_FLAGS['BHR_1971'] = () =>
  officialSvgFlag('BHR_1971', 'Stato del Bahrein — Bandiera Sovrana a 8 Punte Bianche (Indipendenza 15 Ago 1971)');
HISTORICAL_FLAGS['BHR_1972'] = () =>
  officialSvgFlag('BHR_1972', 'Stato del Bahrein — Standard a Otto Punte Bianche (17 Febbraio 1972 – 2002)');
HISTORICAL_FLAGS['BHR'] = (step?: number) =>
  step !== undefined && step >= 49
    ? HISTORICAL_FLAGS['BHR_1972']()
    : step !== undefined && step >= 48
    ? HISTORICAL_FLAGS['BHR_1971']()
    : HISTORICAL_FLAGS['BHR_1932']();
HISTORICAL_FLAGS['BH'] = HISTORICAL_FLAGS['BHR'];
HISTORICAL_FLAGS['BAHRAIN'] = HISTORICAL_FLAGS['BHR'];
HISTORICAL_FLAGS['BAHREIN'] = HISTORICAL_FLAGS['BHR'];

HISTORICAL_FLAGS['QAT_1971'] = () =>
  officialSvgFlag('QAT_1971', 'Stato del Qatar — Bandiera Sovrana 11:28 (9 Lug / Indipendenza 3 Set 1971)');
HISTORICAL_FLAGS['QAT'] = (step?: number) =>
  step !== undefined && step >= 48
    ? HISTORICAL_FLAGS['QAT_1971']()
    : step !== undefined && step >= 24
    ? HISTORICAL_FLAGS['QAT_1949']()
    : HISTORICAL_FLAGS['QAT_1936']();
HISTORICAL_FLAGS['QA'] = HISTORICAL_FLAGS['QAT'];
HISTORICAL_FLAGS['QATAR'] = HISTORICAL_FLAGS['QAT'];

HISTORICAL_FLAGS['ARE_1971'] = () =>
  officialSvgFlag('ARE_1971', 'Emirati Arabi Uniti — Bandiera Federale 1:2 (2 Dicembre 1971)');
HISTORICAL_FLAGS['ARE'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 48;
  if (s >= 48) return HISTORICAL_FLAGS['ARE_1971']();
  if (s >= 45) return HISTORICAL_FLAGS['TRUC_1968']();
  return HISTORICAL_FLAGS['TRUC_1820']();
};
HISTORICAL_FLAGS['UAE_1971'] = HISTORICAL_FLAGS['ARE_1971'];
HISTORICAL_FLAGS['UAE'] = HISTORICAL_FLAGS['ARE'];
HISTORICAL_FLAGS['AE'] = HISTORICAL_FLAGS['ARE'];
HISTORICAL_FLAGS['EAU'] = HISTORICAL_FLAGS['ARE'];
HISTORICAL_FLAGS['UNITED_ARAB_EMIRATES'] = HISTORICAL_FLAGS['ARE'];
HISTORICAL_FLAGS['EMIRATI_ARABI_UNITI'] = HISTORICAL_FLAGS['ARE'];

HISTORICAL_FLAGS['RAK_1820'] = () =>
  officialSvgFlag('RAK_1820', 'Emirato di Ras al-Khaimah — Bandiera Qasimi Rossa con Bordo Bianco (Indipendente fino al 10 Feb 1972)');
HISTORICAL_FLAGS['RAK'] = () => HISTORICAL_FLAGS['RAK_1820']();
HISTORICAL_FLAGS['RAS_AL_KHAIMAH'] = HISTORICAL_FLAGS['RAK'];

HISTORICAL_FLAGS['ZAI_1971'] = () =>
  officialSvgFlag('ZAI_1971', 'Repubblica dello Zaire — Bandiera Verde con Disco Giallo e Torcia Accesa (21 Nov 1971 – 1997)');
HISTORICAL_FLAGS['ZAI'] = (step?: number) =>
  step !== undefined && step < 48 ? HISTORICAL_FLAGS['COD'](step) : HISTORICAL_FLAGS['ZAI_1971']();
HISTORICAL_FLAGS['ZAR_1971'] = HISTORICAL_FLAGS['ZAI_1971'];
HISTORICAL_FLAGS['ZAR'] = HISTORICAL_FLAGS['ZAI'];
HISTORICAL_FLAGS['ZR'] = HISTORICAL_FLAGS['ZAI'];
HISTORICAL_FLAGS['ZAIRE'] = HISTORICAL_FLAGS['ZAI'];
HISTORICAL_FLAGS['REPUBLIC_OF_ZAIRE'] = HISTORICAL_FLAGS['ZAI'];
HISTORICAL_FLAGS['REPUBBLICA_DELLO_ZAIRE'] = HISTORICAL_FLAGS['ZAI'];

// BANDIERE 1973 (Bahamas BHS_1973, Guinea-Bissau UDI GNB_1973, Afghanistan AFG_1973 & Guinea Equatoriale GNQ_1973 sopra)
HISTORICAL_FLAGS['BHS_1973'] = () =>
  officialSvgFlag('BHS_1973', 'Commonwealth delle Bahamas — Bandiera Sovrana 1:2 (Indipendenza 10 Luglio 1973)');
HISTORICAL_FLAGS['BHS'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 50;
  if (s >= 50) return HISTORICAL_FLAGS['BHS_1973']();
  if (s >= 41) return HISTORICAL_FLAGS['BHS_1964']();
  if (s >= 30) return HISTORICAL_FLAGS['BHS_1953']();
  return HISTORICAL_FLAGS['BHS_1923']();
};
HISTORICAL_FLAGS['BS'] = HISTORICAL_FLAGS['BHS'];
HISTORICAL_FLAGS['BAHAMAS'] = HISTORICAL_FLAGS['BHS'];
HISTORICAL_FLAGS['COMMONWEALTH_OF_THE_BAHAMAS'] = HISTORICAL_FLAGS['BHS'];

HISTORICAL_FLAGS['GNB_1973'] = () =>
  officialSvgFlag('GNB_1973', 'Repubblica di Guinea-Bissau — Bandiera Sovrana PAIGC 1:2 (UDI 24 Settembre 1973)');
HISTORICAL_FLAGS['GNB'] = (step?: number) =>
  step !== undefined && step < 50 ? HISTORICAL_FLAGS['POR'](step) : HISTORICAL_FLAGS['GNB_1973']();
HISTORICAL_FLAGS['GW'] = HISTORICAL_FLAGS['GNB'];
HISTORICAL_FLAGS['GUINEA_BISSAU'] = HISTORICAL_FLAGS['GNB'];
HISTORICAL_FLAGS['GUINEA-BISSAU'] = HISTORICAL_FLAGS['GNB'];

// BANDIERE 1974 (Grenada GRD_1974, Repubblica dell'Afghanistan AFG_1974, Birmania Socialista BUR_1974, Etiopia Derg ETH_1974)
HISTORICAL_FLAGS['GRD_1974'] = () =>
  officialSvgFlag('GRD_1974', 'Grenada — Bandiera Sovrana con Noce Moscata & 7 Stelle (Indipendenza 7 Febbraio 1974)');
HISTORICAL_FLAGS['GRD'] = (step?: number) =>
  step !== undefined && step < 51 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['GRD_1974']();
HISTORICAL_FLAGS['GD'] = HISTORICAL_FLAGS['GRD'];
HISTORICAL_FLAGS['GRENADA'] = HISTORICAL_FLAGS['GRD'];

// BANDIERE 1975 (Mozambico 1975–1983, Capo Verde 1975–1992, Comore 1975–1978, São Tomé, PNG, Angola MPLA/FNLA/UNITA, Suriname, Timor Est FRETILIN)
HISTORICAL_FLAGS['MOZ_1975'] = () =>
  officialSvgFlag('MOZ_1975', 'Repubblica Popolare del Mozambico — Bandiera a Raggi Diagonali (25 Giu 1975 – 30 Apr 1983)');
HISTORICAL_FLAGS['MOZ_1983'] = () =>
  officialSvgFlag('MOZ_1983', 'Repubblica Popolare del Mozambico — Bandiera Orizzontale con Libro, Zappa e AK-47 (dal 1° Mag 1983)');
HISTORICAL_FLAGS['MOZ'] = (step?: number) =>
  step !== undefined && step < 52
    ? HISTORICAL_FLAGS['POR'](step)
    : step !== undefined && step >= 60
      ? HISTORICAL_FLAGS['MOZ_1983']()
      : HISTORICAL_FLAGS['MOZ_1975']();
HISTORICAL_FLAGS['MOZAMBIQUE'] = HISTORICAL_FLAGS['MOZ'];

HISTORICAL_FLAGS['CPV_1975'] = () =>
  officialSvgFlag('CPV_1975', 'Repubblica di Capo Verde — Modello PAIGC con Spighe di Mais e Conchiglia (5 Lug 1975 – 1992)');
HISTORICAL_FLAGS['CPV_1992'] = () =>
  officialSvgFlag('CPV_1992', 'Repubblica di Capo Verde — Bandiera Blu con Strisce Bianco-Rosso-Bianco e 10 Stelle (22 Settembre 1992+)');
HISTORICAL_FLAGS['CPV'] = (step?: number) => {
  if (step !== undefined && step < 52) return HISTORICAL_FLAGS['POR'](step);
  if (step !== undefined && step >= 69) return HISTORICAL_FLAGS['CPV_1992']();
  return HISTORICAL_FLAGS['CPV_1975']();
};
HISTORICAL_FLAGS['CAPE_VERDE'] = HISTORICAL_FLAGS['CPV'];

HISTORICAL_FLAGS['COM_1975'] = () =>
  officialSvgFlag('COM_1975', 'Stato Comoriano — Bandiera Regime Ali Soilih (12 Nov 1975 – 1978)');
HISTORICAL_FLAGS['COM_1978'] = () =>
  officialSvgFlag('COM_1978', 'Repubblica Federale Islamica delle Comore — Bandiera Verde con Mezzaluna e 4 Stelle (1° Ott 1978 – 1992)');
HISTORICAL_FLAGS['COM_1992'] = () =>
  officialSvgFlag('COM_1992', 'Repubblica Federale Islamica delle Comore — Variante 1992–1996 (7 Giugno 1992 – Ott 1996)');
HISTORICAL_FLAGS['COM_1996'] = () =>
  officialSvgFlag('COM_1996', 'Repubblica Federale Islamica delle Comore — Mezzaluna a Destra, 4 Stelle & Calligrafie (Ott 1996 – 2001)');
HISTORICAL_FLAGS['COM'] = (step?: number) => {
  if (step !== undefined && step < 52) return HISTORICAL_FLAGS['FRA'](step);
  if (step !== undefined && step >= 73) return HISTORICAL_FLAGS['COM_1996']();
  if (step !== undefined && step >= 69) return HISTORICAL_FLAGS['COM_1992']();
  if (step !== undefined && step >= 55) return HISTORICAL_FLAGS['COM_1978']();
  return HISTORICAL_FLAGS['COM_1975']();
};
HISTORICAL_FLAGS['COMOROS'] = HISTORICAL_FLAGS['COM'];

HISTORICAL_FLAGS['STP_1975'] = () =>
  officialSvgFlag('STP_1975', 'Repubblica Democratica di São Tomé e Príncipe — 5 Nov 1975+');
HISTORICAL_FLAGS['STP'] = (step?: number) =>
  step !== undefined && step < 52 ? HISTORICAL_FLAGS['POR'](step) : HISTORICAL_FLAGS['STP_1975']();

HISTORICAL_FLAGS['PNG_1975'] = () =>
  officialSvgFlag('PNG_1975', 'Stato Indipendente di Papua Nuova Guinea (1° Lug / 16 Set 1975+)');
HISTORICAL_FLAGS['PNG'] = (step?: number) =>
  step !== undefined && step < 52 ? HISTORICAL_FLAGS['AST'](step) : HISTORICAL_FLAGS['PNG_1975']();
HISTORICAL_FLAGS['PAPUA_NEW_GUINEA'] = HISTORICAL_FLAGS['PNG'];

HISTORICAL_FLAGS['AGO_1975'] = () =>
  officialSvgFlag('AGO_1975', "Repubblica Popolare d'Angola — MPLA (11 Nov 1975+)");
HISTORICAL_FLAGS['AGO'] = (step?: number) =>
  step !== undefined && step < 52 ? HISTORICAL_FLAGS['POR'](step) : HISTORICAL_FLAGS['AGO_1975']();
HISTORICAL_FLAGS['ANGOLA'] = HISTORICAL_FLAGS['AGO'];

HISTORICAL_FLAGS['AGO_FNLA_1975'] = () =>
  officialSvgFlag('AGO_FNLA_1975', 'FNLA — Fronte Nazionale di Liberazione dell’Angola (1975)');
HISTORICAL_FLAGS['AGO_FNLA'] = () => HISTORICAL_FLAGS['AGO_FNLA_1975']();
HISTORICAL_FLAGS['FNLA'] = HISTORICAL_FLAGS['AGO_FNLA'];

HISTORICAL_FLAGS['AGO_UNITA_1975'] = () =>
  officialSvgFlag('AGO_UNITA_1975', 'UNITA — Governo Rivale di Huambo (1975)');
HISTORICAL_FLAGS['AGO_UNITA'] = () => HISTORICAL_FLAGS['AGO_UNITA_1975']();
HISTORICAL_FLAGS['UNITA'] = HISTORICAL_FLAGS['AGO_UNITA'];

HISTORICAL_FLAGS['SUR_1975'] = () =>
  officialSvgFlag('SUR_1975', 'Repubblica del Suriname (Indipendenza 25 Nov 1975+)');
HISTORICAL_FLAGS['SUR'] = (step?: number) =>
  step !== undefined && step < 52 ? HISTORICAL_FLAGS['HOL'](step) : HISTORICAL_FLAGS['SUR_1975']();
HISTORICAL_FLAGS['SURINAME'] = HISTORICAL_FLAGS['SUR'];

HISTORICAL_FLAGS['TLS_1975'] = () =>
  officialSvgFlag('TLS_1975', 'Repubblica Democratica di Timor Est — FRETILIN (UDI 28 Nov 1975)');
HISTORICAL_FLAGS['TLS'] = (step?: number) =>
  step !== undefined && step < 52 ? HISTORICAL_FLAGS['POR'](step) : HISTORICAL_FLAGS['TLS_1975']();
HISTORICAL_FLAGS['EAST_TIMOR'] = HISTORICAL_FLAGS['TLS'];

// BANDIERE 1976–1977 (Seychelles 1976 vs 1977, RASD 1976+, Gibuti DJI_1977, Libia LBY_1977, Spagna SPA_1977, Eritrea EPLF_1977)
HISTORICAL_FLAGS['SYC_1976'] = () =>
  officialSvgFlag('SYC_1976', 'Repubblica delle Seychelles — Croce di Sant\'Andrea (29 Giu 1976 – 28 Giu 1977)');
HISTORICAL_FLAGS['SYC_1977'] = () =>
  officialSvgFlag('SYC_1977', 'Repubblica delle Seychelles — Fascia Ondulata Bianca su Rosso e Verde (29 Giu 1977 – 17 Giu 1996)');
HISTORICAL_FLAGS['SYC_1996'] = () =>
  officialSvgFlag('SYC_1996', 'Repubblica delle Seychelles — Cinque Raggi Obliqui 1:2 (18 Giugno 1996+)');
HISTORICAL_FLAGS['SYC'] = (step?: number) => {
  if (step !== undefined && step < 53) return HISTORICAL_FLAGS['UK'](step);
  if (step !== undefined && step >= 73) return HISTORICAL_FLAGS['SYC_1996']();
  if (step !== undefined && step >= 54) return HISTORICAL_FLAGS['SYC_1977']();
  return HISTORICAL_FLAGS['SYC_1976']();
};
HISTORICAL_FLAGS['SEY'] = HISTORICAL_FLAGS['SYC'];
HISTORICAL_FLAGS['SC'] = HISTORICAL_FLAGS['SYC'];
HISTORICAL_FLAGS['SEYCHELLES'] = HISTORICAL_FLAGS['SYC'];

HISTORICAL_FLAGS['SPA_1977'] = () =>
  officialSvgFlag('SPA_1977', 'Regno di Spagna — Stemma Transitorio dell\'Aquila di San Giovanni (21 Gen 1977 – 1981)');

HISTORICAL_FLAGS['DJI_1977'] = () =>
  officialSvgFlag('DJI_1977', 'Repubblica di Gibuti — Bandiera Nazionale (Indipendenza 27 Giu 1977+)');
HISTORICAL_FLAGS['DJI'] = (step?: number) =>
  step !== undefined && step < 54 ? HISTORICAL_FLAGS['F_SOM'](step) : HISTORICAL_FLAGS['DJI_1977']();
HISTORICAL_FLAGS['DJ'] = HISTORICAL_FLAGS['DJI'];
HISTORICAL_FLAGS['DJIBOUTI'] = HISTORICAL_FLAGS['DJI'];
HISTORICAL_FLAGS['GIBUTI'] = HISTORICAL_FLAGS['DJI'];

HISTORICAL_FLAGS['EPLF_1977'] = () =>
  officialSvgFlag('EPLF_1977', 'Fronte di Liberazione del Popolo Eritreo — EPLF (Offensiva Indipendentista Eritrea 1977+)');
HISTORICAL_FLAGS['ERI_EPLF'] = () => HISTORICAL_FLAGS['EPLF_1977']();
HISTORICAL_FLAGS['EPLF'] = HISTORICAL_FLAGS['ERI_EPLF'];
HISTORICAL_FLAGS['ELF'] = HISTORICAL_FLAGS['ERI_EPLF'];

HISTORICAL_FLAGS['RASD_1976'] = () =>
  officialSvgFlag('RASD_1976', 'Repubblica Araba Sahrawi Democratica — Fronte Polisario (27 Feb 1976+)');
HISTORICAL_FLAGS['RASD'] = (step?: number) =>
  step !== undefined && step < 53 ? HISTORICAL_FLAGS['SPA'](step) : HISTORICAL_FLAGS['RASD_1976']();
HISTORICAL_FLAGS['SADR'] = HISTORICAL_FLAGS['RASD'];
HISTORICAL_FLAGS['POLISARIO'] = HISTORICAL_FLAGS['RASD'];
HISTORICAL_FLAGS['WESTERN_SAHARA'] = HISTORICAL_FLAGS['RASD'];

HISTORICAL_FLAGS['AFG_1978'] = () =>
  officialSvgFlag('AFG_1978', 'Repubblica Democratica dell’Afghanistan — Bandiera Rossa Khalq (19 Ott 1978 – 1980)');

HISTORICAL_FLAGS['SLB_1978'] = () =>
  officialSvgFlag('SLB_1978', 'Isole Salomone — Bandiera Sovrana Nazionale (Indipendenza 7 Lug 1978+)');
HISTORICAL_FLAGS['SLB'] = (step?: number) =>
  step !== undefined && step < 55 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['SLB_1978']();
HISTORICAL_FLAGS['SOLOMON_ISLANDS'] = HISTORICAL_FLAGS['SLB'];

HISTORICAL_FLAGS['TVL_1978'] = () =>
  officialSvgFlag('TVL_1978', 'Tuvalu — Bandiera Nazionale a 9 Stelle d’Oro (Indipendenza 1° Ott 1978 – 1995)');
HISTORICAL_FLAGS['TVL_1995'] = () =>
  officialSvgFlag('TVL_1995', 'Tuvalu — Bandiera Transitoria Senza Union Jack con Stemma e 8 Stelle (Tuvalu National Flag Act 22 Dic 1995 – 10 Apr 1997)');
HISTORICAL_FLAGS['TVL'] = (step?: number) =>
  step !== undefined && step < 55
    ? HISTORICAL_FLAGS['UK'](step)
    : step !== undefined && step === 72
    ? HISTORICAL_FLAGS['TVL_1995']()
    : step !== undefined && step >= 74
    ? HISTORICAL_FLAGS['TVL_1978']()
    : step !== undefined && step === 73
    ? HISTORICAL_FLAGS['TVL_1995']()
    : HISTORICAL_FLAGS['TVL_1978']();
HISTORICAL_FLAGS['TUVALU'] = HISTORICAL_FLAGS['TVL'];

HISTORICAL_FLAGS['DMA_1978'] = () =>
  officialSvgFlag('DMA_1978', 'Commonwealth di Dominica — Bandiera Originale 1978–1981 (Croce Giallo-Bianco-Nera · Indipendenza 3 Nov 1978)');
HISTORICAL_FLAGS['DMA_1981'] = () =>
  officialSvgFlag('DMA_1981', 'Commonwealth di Dominica — Croce Giallo-Nero-Bianca & Stelle Bordate d\'Oro (3 Nov 1981 – 2 Nov 1988)');
HISTORICAL_FLAGS['DMA_1988'] = () =>
  officialSvgFlag('DMA_1988', 'Commonwealth di Dominica — Aggiornamento Araldico Emblema Sisserou & Stelle (3 Nov 1988 – 2 Nov 1990)');
HISTORICAL_FLAGS['DMA_1990'] = () =>
  officialSvgFlag('DMA_1990', 'Commonwealth di Dominica — Standardizzazione Araldica Definitiva (3 Nov 1990+)');
HISTORICAL_FLAGS['DMA'] = (step?: number) =>
  step !== undefined && step >= 67
    ? HISTORICAL_FLAGS['DMA_1990']()
    : step !== undefined && step >= 65
    ? HISTORICAL_FLAGS['DMA_1988']()
    : step !== undefined && step >= 58
    ? HISTORICAL_FLAGS['DMA_1981']()
    : step !== undefined && step < 55
    ? HISTORICAL_FLAGS['UK'](step)
    : HISTORICAL_FLAGS['DMA_1978']();
HISTORICAL_FLAGS['DOMINICA'] = HISTORICAL_FLAGS['DMA'];

HISTORICAL_FLAGS['NAM_1990'] = () =>
  officialSvgFlag('NAM_1990', 'Repubblica di Namibia — Bandiera di Indipendenza (21 Marzo 1990+)');
HISTORICAL_FLAGS['NAM'] = (step?: number) =>
  step !== undefined && step < 67 ? HISTORICAL_FLAGS['SAF'](step) : HISTORICAL_FLAGS['NAM_1990']();
HISTORICAL_FLAGS['NAMIBIA'] = HISTORICAL_FLAGS['NAM'];
HISTORICAL_FLAGS['NA'] = HISTORICAL_FLAGS['NAM'];

// ── 1991: Dissoluzione URSS (15 Repubbliche + Ichkeria + Transnistria), Jugoslavia & Somaliland ──
HISTORICAL_FLAGS['RUS_1991'] = () =>
  officialSvgFlag('RUS_1991', 'Federazione Russa — Tricolore Bianco-Azzurro-Scarlatto 1:2 (22 Agosto 1991 – 10 Dicembre 1993)');
HISTORICAL_FLAGS['RUS_FED'] = (step?: number) =>
  step !== undefined && step >= 70
    ? HISTORICAL_FLAGS['RUS_1993']()
    : HISTORICAL_FLAGS['RUS_1991']();

HISTORICAL_FLAGS['BLR_1991'] = () =>
  officialSvgFlag('BLR_1991', 'Repubblica di Bielorussia — Bandiera Bianco-Rosso-Bianco (19 Settembre 1991 – 6 Giugno 1995)');
HISTORICAL_FLAGS['BLR_1995'] = () =>
  officialSvgFlag('BLR_1995', 'Repubblica di Bielorussia — Rosso-Verde con Ornamento Rosso su Bianco 1:2 (7 Giugno 1995 – 2012)');
HISTORICAL_FLAGS['BLR'] = (step?: number) =>
  step !== undefined && step >= 72
    ? HISTORICAL_FLAGS['BLR_1995']()
    : HISTORICAL_FLAGS['BLR_1991']();

HISTORICAL_FLAGS['UKR_1991'] = () =>
  officialSvgFlag('UKR_1991', 'Ucraina — Bicolore Blu-Giallo (24 Agosto / 1° Dicembre 1991+)');
HISTORICAL_FLAGS['UKR'] = HISTORICAL_FLAGS['UKR_1991'];

HISTORICAL_FLAGS['MDA'] = () => HISTORICAL_FLAGS['MDA_1990']();
HISTORICAL_FLAGS['GEO'] = () => HISTORICAL_FLAGS['GEO_1990']();
HISTORICAL_FLAGS['ARM'] = () => HISTORICAL_FLAGS['ARM_1990']();

HISTORICAL_FLAGS['AZE_1991'] = () =>
  officialSvgFlag('AZE_1991', "Repubblica dell'Azerbaigian — Tricolore Azzurro-Rosso-Verde con Mezzaluna e Stella (5 Febbraio 1991+)");
HISTORICAL_FLAGS['AZE'] = HISTORICAL_FLAGS['AZE_1991'];

HISTORICAL_FLAGS['KAZ_1992'] = () =>
  officialSvgFlag('KAZ_1992', 'Repubblica del Kazakistan — Bandiera Celeste con Aquila, Sole a 32 Raggi e Ornamento (4 Giugno 1992+)');
HISTORICAL_FLAGS['KAZ'] = (step?: number) =>
  step !== undefined && step >= 69 ? HISTORICAL_FLAGS['KAZ_1992']() : HISTORICAL_FLAGS['KAZ_SSR_1953']();

HISTORICAL_FLAGS['UZB_1991'] = () =>
  officialSvgFlag('UZB_1991', "Repubblica dell'Uzbekistan — Bandiera Azzurro-Bianco-Verde con Mezzaluna e 12 Stelle (18 Novembre 1991+)");
HISTORICAL_FLAGS['UZB'] = HISTORICAL_FLAGS['UZB_1991'];

HISTORICAL_FLAGS['TKM_1992'] = () =>
  officialSvgFlag('TKM_1992', "Turkmenistan — Bandiera 1992–1997 Senza Rami d'Ulivo (19 Febbraio 1992 – 28 Gennaio 1997)");
HISTORICAL_FLAGS['TKM_1997'] = () =>
  officialSvgFlag('TKM_1997', "Turkmenistan — Bandiera 1997–2001 con Rami d'Ulivo della Neutralità 1:2 (29 Gennaio 1997 – 2001)");
HISTORICAL_FLAGS['TKM'] = (step?: number) =>
  step !== undefined && step >= 74
    ? HISTORICAL_FLAGS['TKM_1997']()
    : step !== undefined && step >= 69
    ? HISTORICAL_FLAGS['TKM_1992']()
    : HISTORICAL_FLAGS['TKM_SSR_1974']();
HISTORICAL_FLAGS['KGZ_1992'] = () =>
  officialSvgFlag('KGZ_1992', 'Repubblica del Kirghizistan — Bandiera Rossa con Sole a 40 Raggi e Tunduk (3 Marzo 1992 – 2023)');
HISTORICAL_FLAGS['KGZ'] = (step?: number) =>
  step !== undefined && step >= 69 ? HISTORICAL_FLAGS['KGZ_1992']() : HISTORICAL_FLAGS['KGZ_SSR_1952']();

HISTORICAL_FLAGS['TJK_1991'] = () =>
  officialSvgFlag('TJK_1991', 'Repubblica del Tagikistan — Bandiera di Transizione Senza Falce e Martello (9 Settembre 1991 – Nov 1992)');
HISTORICAL_FLAGS['TJK_1992'] = () =>
  officialSvgFlag('TJK_1992', 'Repubblica del Tagikistan — Tricolore Rosso-Bianco-Verde con Corona e 7 Stelle (24 Novembre 1992+)');
HISTORICAL_FLAGS['TJK'] = (step?: number) =>
  step !== undefined && step >= 69 ? HISTORICAL_FLAGS['TJK_1992']() : HISTORICAL_FLAGS['TJK_1991']();

HISTORICAL_FLAGS['SVN_1991'] = () =>
  officialSvgFlag('SVN_1991', 'Repubblica di Slovenia — Tricolore con Stemma del Triglav (24/25 Giugno 1991+)');
HISTORICAL_FLAGS['SVN_REP'] = HISTORICAL_FLAGS['SVN_1991'];

HISTORICAL_FLAGS['HRV_REP'] = () => HISTORICAL_FLAGS['CRO_1990']();
HISTORICAL_FLAGS['MKD_1992'] = () =>
  officialSvgFlag('MKD_1992', 'Repubblica di Macedonia — Sole di Verghina a 16 Raggi (11 Agosto 1992 – 4 Ottobre 1995)');
HISTORICAL_FLAGS['MKD_1995'] = () =>
  officialSvgFlag('MKD_1995', 'Repubblica di Macedonia (FYROM) — Sole Dorato a 8 Raggi 1:2 (5 Ottobre 1995+)');
HISTORICAL_FLAGS['MKD'] = (step?: number) =>
  step !== undefined && step >= 72
    ? HISTORICAL_FLAGS['MKD_1995']()
    : step !== undefined && step >= 69
    ? HISTORICAL_FLAGS['MKD_1992']()
    : HISTORICAL_FLAGS['YUG_MKD_1946']();

HISTORICAL_FLAGS['MNG_1992'] = () =>
  officialSvgFlag('MNG_1992', 'Mongolia — Bandiera con Soyombo Senza Stella Comunista (12 Febbraio 1992 – 2011)');
HISTORICAL_FLAGS['ALB_1992'] = () =>
  officialSvgFlag('ALB_1992', "Repubblica d'Albania — Aquila Bicipite Senza Stella Rossa (7 Aprile 1992 – 2002)");

HISTORICAL_FLAGS['FRY_1992'] = () =>
  officialSvgFlag('FRY_1992', 'Repubblica Federale di Jugoslavia (Serbia e Montenegro) — Tricolore Blu-Bianco-Rosso 1:2 Senza Stella (27 Aprile 1992+)');
HISTORICAL_FLAGS['FRY'] = HISTORICAL_FLAGS['FRY_1992'];

HISTORICAL_FLAGS['BIH_1908'] = () =>
  officialSvgFlag('BIH_1908', 'Condominio di Bosnia ed Erzegovina — Bandiera Provinciale Rosso-Gialla (Annessione AHE 5–6 Ott 1908 · Non Ancora Riconosciuta)');
HISTORICAL_FLAGS['BIH_1992'] = () =>
  officialSvgFlag('BIH_1992', 'Repubblica di Bosnia ed Erzegovina — Bandiera Bianca con Scudo dei 6 Gigli d’Oro (4 Maggio 1992 – 3 Febbraio 1998)');
HISTORICAL_FLAGS['BIH_1998'] = () =>
  officialSvgFlag('BIH_1998', 'Bosnia ed Erzegovina — Bandiera Westendorp Blu/Triangolo Giallo/Stelle Bianche 1:2 (4 Febbraio 1998+)');
HISTORICAL_FLAGS['BIH'] = (step?: number) =>
  (step === 121 || step === 122) ? HISTORICAL_FLAGS['BIH_1878']() : step === 120 ? HISTORICAL_FLAGS['BIH_1908']() : step !== undefined && step >= 75 ? HISTORICAL_FLAGS['BIH_1998']() : HISTORICAL_FLAGS['BIH_1992']();

HISTORICAL_FLAGS['SRPSKA_1992'] = () =>
  officialSvgFlag('SRPSKA_1992', 'Republika Srpska — Tricolore Serbo Rosso-Blu-Bianco 1:2 (12 Maggio 1992+)');
HISTORICAL_FLAGS['SRPSKA'] = HISTORICAL_FLAGS['SRPSKA_1992'];

HISTORICAL_FLAGS['HERCEG_BOSNA_1992'] = () =>
  officialSvgFlag('HERCEG_BOSNA_1992', 'Comunità Croata di Herceg-Bosna (HVO) — Bandiera Croata con Šahovnica Modificata (1992)');
HISTORICAL_FLAGS['HERCEG_BOSNA'] = HISTORICAL_FLAGS['HERCEG_BOSNA_1992'];

HISTORICAL_FLAGS['NKR_1992'] = () =>
  officialSvgFlag('NKR_1992', 'Repubblica del Nagorno-Karabakh (Artsakh) — Tricolore Armeno con Scaglione Bianco (2 Giugno 1992+)');
HISTORICAL_FLAGS['NKR'] = HISTORICAL_FLAGS['NKR_1992'];

HISTORICAL_FLAGS['ABK_1992'] = () =>
  officialSvgFlag('ABK_1992', 'Repubblica di Abcasia — 7 Strisce Verde-Bianco & Cantone Rosso (23 Luglio 1992+)');
HISTORICAL_FLAGS['ABK'] = HISTORICAL_FLAGS['ABK_1992'];

HISTORICAL_FLAGS['SOS_1992'] = () =>
  officialSvgFlag('SOS_1992', 'Repubblica dell’Ossezia del Sud — Tricolore Bianco-Rosso-Giallo (1990/1992+)');
HISTORICAL_FLAGS['SOS'] = HISTORICAL_FLAGS['SOS_1992'];

// ── 1993 Verbatim Official Flags (step 70 · DIC 1993) ──
HISTORICAL_FLAGS['CZE_1993'] = () =>
  officialSvgFlag('CZE_1993', 'Repubblica Ceca — Bicolore Bianco-Rosso con Triangolo Blu 2:3 (1° Gennaio 1993+)');
HISTORICAL_FLAGS['SVK_1993'] = () =>
  officialSvgFlag('SVK_1993', 'Repubblica Slovacca — Tricolore con Stemma Nazionale 2:3 (1° Gennaio 1993+)');
HISTORICAL_FLAGS['SVK_REP'] = HISTORICAL_FLAGS['SVK_1993'];
HISTORICAL_FLAGS['ERI_1993'] = () =>
  officialSvgFlag('ERI_1993', 'Stato di Eritrea — Versione 2:3 con Ghirlanda d’Ulivo (24 Maggio 1993 – 4 Dicembre 1995)');
HISTORICAL_FLAGS['ERI_1995'] = () =>
  officialSvgFlag('ERI_1995', 'Stato di Eritrea — Versione Definitiva 1:2 con Triangolo Rosso Allungato (5 Dicembre 1995+)');
HISTORICAL_FLAGS['ERI'] = (step?: number) => {
  const s = typeof step === 'number' ? step : 29;
  if (s >= 72) return HISTORICAL_FLAGS['ERI_1995']();
  if (s >= 70) return HISTORICAL_FLAGS['ERI_1993']();
  if (s >= 29) return officialSvgFlag('ERI_1952');
  return HISTORICAL_FLAGS['UK'](s);
};
HISTORICAL_FLAGS['CAM_1993'] = () =>
  officialSvgFlag('CAM_1993', 'Regno di Cambogia — Blu-Rosso-Blu 1:2:1 con Angkor Wat Bianco (24 Settembre 1993+)');
HISTORICAL_FLAGS['RUS_1993'] = () =>
  officialSvgFlag('RUS_1993', 'Federazione Russa — Tricolore Bianco-Blu (#0039A6)-Rosso 2:3 (Decreto n. 2126 · 11 Dicembre 1993+)');
HISTORICAL_FLAGS['APZB_1993'] = () =>
  officialSvgFlag('APZB_1993', 'Provincia Autonoma della Bosnia Occidentale (APZB · Velika Kladuša · 27 Settembre 1993)');
HISTORICAL_FLAGS['APZB'] = HISTORICAL_FLAGS['APZB_1993'];
HISTORICAL_FLAGS['AND_1993'] = () =>
  officialSvgFlag('AND_1993', 'Principato di Andorra — Costituzione del 1993 / Membro ONU (28 Luglio 1993)');

HISTORICAL_FLAGS['RSK_1991'] = () =>
  officialSvgFlag('RSK_1991', 'Repubblica Serba di Krajina (RSK) — Bandiera Statale 1991 (19 Dicembre 1991)');
HISTORICAL_FLAGS['RSK'] = HISTORICAL_FLAGS['RSK_1991'];

HISTORICAL_FLAGS['ICH_1991'] = () =>
  officialSvgFlag('ICH_1991', "Repubblica Cecena d'Ichkeria — Bandiera Verde con Strisce Bianco-Rosso (Novembre 1991)");
HISTORICAL_FLAGS['ICH'] = HISTORICAL_FLAGS['ICH_1991'];

// ── 1994 Verbatim Official Flags (step 71 · DIC 1994) ──
HISTORICAL_FLAGS['SAF_1994'] = () =>
  officialSvgFlag('SAF_1994', 'Repubblica del Sudafrica — Bandiera Post-Apartheid 2:3 (27 Aprile 1994+)');
HISTORICAL_FLAGS['ZAF'] = (step?: number) => HISTORICAL_FLAGS['SAF'](step);
HISTORICAL_FLAGS['SOUTH_AFRICA'] = (step?: number) => HISTORICAL_FLAGS['SAF'](step);
HISTORICAL_FLAGS['SUDAFRICA'] = (step?: number) => HISTORICAL_FLAGS['SAF'](step);
HISTORICAL_FLAGS['PLW_1994'] = () =>
  officialSvgFlag('PLW_1994', 'Repubblica di Palau — Luna Piena Oro in Campo Azzurro 5:8 (Sovrana 1° Ottobre 1994+)');
HISTORICAL_FLAGS['PLW'] = HISTORICAL_FLAGS['PLW_1994'];
HISTORICAL_FLAGS['PALAU'] = HISTORICAL_FLAGS['PLW_1994'];
HISTORICAL_FLAGS['AFG_TALIBAN_1994'] = () =>
  officialSvgFlag('AFG_TALIBAN_1994', 'Movimento dei Talebani — Bandiera Bianca Pura (1994–26 Ott 1997 · Pre-Shahada)');
HISTORICAL_FLAGS['AFG_TALIBAN_1997'] = () =>
  officialSvgFlag('AFG_TALIBAN_1997', 'Emirato Islamico dell’Afghanistan (Talebani) — Bandiera Bianca con Shahada Nera 1:2 (27 Ottobre 1997+)');
HISTORICAL_FLAGS['AFG_TALIBAN'] = (step?: number) =>
  step !== undefined && step >= 74
    ? HISTORICAL_FLAGS['AFG_TALIBAN_1997']()
    : HISTORICAL_FLAGS['AFG_TALIBAN_1994']();
HISTORICAL_FLAGS['TALIBAN'] = HISTORICAL_FLAGS['AFG_TALIBAN'];

// ── 1997 Verbatim Official Flags (step 74 · DIC 1997) ──
HISTORICAL_FLAGS['COD_1997'] = () =>
  officialSvgFlag('COD_1997', 'Repubblica Democratica del Congo (ex Zaire) — Campo Blu, 1 Stella Grande e 6 Stelle all’Asta 2:3 (17 Maggio 1997 – 2003)');
HISTORICAL_FLAGS['HKG_1997'] = () =>
  officialSvgFlag('HKG_1997', 'Regione Amministrativa Speciale di Hong Kong (HKSAR · RPC) — Bauhinia Bianca su Rosso 2:3 (1° Luglio 1997+)');
HISTORICAL_FLAGS['HKSAR'] = HISTORICAL_FLAGS['HKG_1997'];
HISTORICAL_FLAGS['HKG'] = (step?: number) =>
  step !== undefined && step >= 74 ? HISTORICAL_FLAGS['HKG_1997']() : HISTORICAL_FLAGS['UK'](step);
HISTORICAL_FLAGS['COM_ANJ_1998'] = () =>
  officialSvgFlag('COM_ANJ_1998', 'Anjouan (Ndzuwani) — Bandiera Rossa con Mano Bianca e Mezzaluna (25 Febbraio 1998 – 2012)');
HISTORICAL_FLAGS['COM_ANJ'] = (step?: number) =>
  step !== undefined && step >= 75 ? HISTORICAL_FLAGS['COM_ANJ_1998']() : HISTORICAL_FLAGS['COM_1996']();
HISTORICAL_FLAGS['PUNTLAND'] = () => HISTORICAL_FLAGS['SOM_1960']();
HISTORICAL_FLAGS['RCD_1998'] = () =>
  officialSvgFlag('COD_1997', 'RCD (Seconda Guerra del Congo · Ribellione RDC Orientale & Nord-Orientale · Ago–Dic 1998)');
HISTORICAL_FLAGS['RCD'] = HISTORICAL_FLAGS['RCD_1998'];
HISTORICAL_FLAGS['RCD_ML'] = () =>
  officialSvgFlag('COD_1997', 'RCD-ML (Bunia / Ituri · Sostenuto da Uganda · Seconda Guerra del Congo 1999)');
HISTORICAL_FLAGS['MLC'] = () =>
  officialSvgFlag('COD_1997', 'MLC (Jean-Pierre Bemba · Nord Équateur / Gbadolite · Sostenuto da Uganda 1999)');
HISTORICAL_FLAGS['MAC_1999'] = () =>
  officialSvgFlag('MAC_1999', 'Regione Amministrativa Speciale di Macao (MSAR · RPC) — Loto Bianco & 5 Stelle 2:3 (20 Dic 1999+)');
HISTORICAL_FLAGS['MSAR'] = HISTORICAL_FLAGS['MAC_1999'];
HISTORICAL_FLAGS['UK_FK_1999'] = () =>
  officialSvgFlag('UK_FK_1999', 'Isole Falkland — Blue Ensign con Stemma Ingrandito Senza Disco Bianco (25 Gen 1999+)');
HISTORICAL_FLAGS['UK_GS_1999'] = () =>
  officialSvgFlag('UK_GS_1999', 'Georgia del Sud e Isole Sandwich Australi — Blue Ensign con Stemma Ingrandito (14 Feb 1999+)');
HISTORICAL_FLAGS['JAP_1999'] = () =>
  officialSvgFlag('JAP_1999', 'Giappone — Nisshōki / Hinomaru 2:3 (Act on National Flag and Anthem, 13 Ago 1999+)');
HISTORICAL_FLAGS['UNTAET'] = () =>
  officialSvgFlag('UN_1947', 'UNTAET — Amministrazione Transitoria ONU per Timor Est (Ris. 1272 · 25 Ott 1999)');
HISTORICAL_FLAGS['UNMIK'] = () =>
  officialSvgFlag('UN_1947', 'UNMIK — Amministrazione Provvisoria ONU per il Kosovo (Ris. 1244 · 10 Giu 1999)');

HISTORICAL_FLAGS['PMR_1991'] = () => HISTORICAL_FLAGS['MDA_SSR_1952']();
HISTORICAL_FLAGS['PMR'] = HISTORICAL_FLAGS['PMR_1991'];

HISTORICAL_FLAGS['SML_1991'] = () =>
  officialSvgFlag('SML_1991', 'Repubblica del Somaliland — Bandiera Bianca con Shahada (18 Maggio 1991 – 13 Ott 1996)');
HISTORICAL_FLAGS['SML_1996'] = () =>
  officialSvgFlag('SML_1996', 'Repubblica del Somaliland — Tricolore Verde-Bianco-Rosso con Shahada e Stella Nera 1:2 (14 Ottobre 1996+)');
HISTORICAL_FLAGS['SML'] = (step?: number) =>
  step !== undefined && step >= 73 ? HISTORICAL_FLAGS['SML_1996']() : HISTORICAL_FLAGS['SML_1991']();

HISTORICAL_FLAGS['UNTAES_1996'] = () => HISTORICAL_FLAGS['UN_1947']();
HISTORICAL_FLAGS['UNTAES'] = HISTORICAL_FLAGS['UNTAES_1996'];

HISTORICAL_FLAGS['AFDL_1996'] = () =>
  officialSvgFlag('ZAI_1971', 'AFDL (Zaire Orientale · Prima Guerra del Congo Ott–Dic 1996 · Pre-RDC Mag 1997)');
HISTORICAL_FLAGS['AFDL'] = HISTORICAL_FLAGS['AFDL_1996'];

HISTORICAL_FLAGS['LCA_1979'] = () =>
  officialSvgFlag('LCA_1979', 'Saint Lucia — Bandiera Azzurro Ceruleo (Indipendenza 22 Feb 1979 – 2002)');
HISTORICAL_FLAGS['LCA'] = (step?: number) =>
  step !== undefined && step < 56 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['LCA_1979']();
HISTORICAL_FLAGS['SAINT_LUCIA'] = HISTORICAL_FLAGS['LCA'];

HISTORICAL_FLAGS['KIR_1979'] = () =>
  officialSvgFlag('KIR_1979', 'Repubblica di Kiribati — Fregata, Sole Nascente & Onde (Indipendenza 12 Lug 1979+)');
HISTORICAL_FLAGS['KIR'] = (step?: number) =>
  step !== undefined && step < 56 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['KIR_1979']();
HISTORICAL_FLAGS['KIRIBATI'] = HISTORICAL_FLAGS['KIR'];

HISTORICAL_FLAGS['VCT_1979'] = () =>
  officialSvgFlag('VCT_1979', 'Saint Vincent e Grenadine — Filetti Bianchi & Foglia Breadfruit (27 Ott 1979 – 20 Ott 1985)');
HISTORICAL_FLAGS['VCT_1985'] = () =>
  officialSvgFlag('VCT_1985', 'Saint Vincent e Grenadine — Tre Diamanti Verdi "Gems" (21 Ottobre 1985+)');
HISTORICAL_FLAGS['VCT'] = (step?: number) =>
  step !== undefined && step >= 62
    ? HISTORICAL_FLAGS['VCT_1985']()
    : step !== undefined && step < 56
      ? HISTORICAL_FLAGS['UK'](step)
      : HISTORICAL_FLAGS['VCT_1979']();
HISTORICAL_FLAGS['SAINT_VINCENT'] = HISTORICAL_FLAGS['VCT'];
HISTORICAL_FLAGS['SAINT_VINCENT_AND_THE_GRENADINES'] = HISTORICAL_FLAGS['VCT'];

HISTORICAL_FLAGS['ZWE_1980'] = () =>
  officialSvgFlag('ZWE_1980', 'Repubblica dello Zimbabwe — Uccello dello Zimbabwe & Stella Rossa (18 Apr 1980+)');
HISTORICAL_FLAGS['ZWE'] = (step?: number) =>
  step !== undefined && step < 57 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['ZWE_1980']();
HISTORICAL_FLAGS['ZIMBABWE'] = HISTORICAL_FLAGS['ZWE'];

HISTORICAL_FLAGS['VUT_1980'] = () =>
  officialSvgFlag('VUT_1980', 'Repubblica di Vanuatu — Y Nero-Gialla, Zanna di Cinghiale & Felce Namele (30 Lug 1980+)');
HISTORICAL_FLAGS['VUT'] = (step?: number) =>
  step !== undefined && step < 57 ? HISTORICAL_FLAGS['FRA'](step) : HISTORICAL_FLAGS['VUT_1980']();
HISTORICAL_FLAGS['VANUATU'] = HISTORICAL_FLAGS['VUT'];

HISTORICAL_FLAGS['SPA_1981'] = () =>
  officialSvgFlag('SPA_1981', 'Regno di Spagna — Stemma Costituzionale Legge 33/1981 (dal 19 Dic 1981)');

HISTORICAL_FLAGS['BLZ_1981'] = () =>
  officialSvgFlag('BLZ_1981', 'Belize — Bandiera Sovrana Nazionale (Indipendenza 21 Set 1981 – 2019)');
HISTORICAL_FLAGS['BLZ'] = (step?: number) =>
  step !== undefined && step < 58 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['BLZ_1981']();
HISTORICAL_FLAGS['BELIZE'] = HISTORICAL_FLAGS['BLZ'];

HISTORICAL_FLAGS['ATG_1981'] = () =>
  officialSvgFlag('ATG_1981', 'Antigua e Barbuda — Bandiera Sovrana Nazionale (Indipendenza 1° Nov 1981+)');
HISTORICAL_FLAGS['ATG'] = (step?: number) =>
  step !== undefined && step < 58 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['ATG_1981']();
HISTORICAL_FLAGS['ANTIGUA'] = HISTORICAL_FLAGS['ATG'];
HISTORICAL_FLAGS['ANTIGUA_AND_BARBUDA'] = HISTORICAL_FLAGS['ATG'];
HISTORICAL_FLAGS['ANTIGUA_E_BARBUDA'] = HISTORICAL_FLAGS['ATG'];
HISTORICAL_FLAGS['UK_FK_1948'] = () =>
  officialSvgFlag('UK_FK_1948', 'Isole Falkland — Blue Ensign con Stemma Desire & Montone (1948–1999)');
HISTORICAL_FLAGS['GIB_1982'] = () =>
  officialSvgFlag('GIB_1982', 'Gibilterra — Bandiera Ufficiale del Castello e Chiave (dal 8 Nov 1982)');
HISTORICAL_FLAGS['LIE_1982'] = () =>
  officialSvgFlag('LIE_1982', 'Principato del Liechtenstein — Corona Principesca 1982 (dal 30 Giu 1982)');

// BANDIERE 1983 (Saint Kitts e Nevis KNA_1983 · Mozambico MOZ_1983 · TRNC Cipro Nord con Bandiera Turca pre-7 Mar 1984)
HISTORICAL_FLAGS['KNA_1983'] = () =>
  officialSvgFlag('KNA_1983', 'Federazione di Saint Kitts e Nevis — Indipendenza (19 Settembre 1983+)');
HISTORICAL_FLAGS['KNA'] = (step?: number) =>
  step !== undefined && step < 60 ? HISTORICAL_FLAGS['UK'](step) : HISTORICAL_FLAGS['KNA_1983']();
HISTORICAL_FLAGS['KN'] = HISTORICAL_FLAGS['KNA'];
HISTORICAL_FLAGS['SAINT_KITTS_AND_NEVIS'] = HISTORICAL_FLAGS['KNA'];
HISTORICAL_FLAGS['SAINT_KITTS'] = HISTORICAL_FLAGS['KNA'];
HISTORICAL_FLAGS['ST_KITTS'] = HISTORICAL_FLAGS['KNA'];
HISTORICAL_FLAGS['TRNC_1983'] = (step?: number) => HISTORICAL_FLAGS['TUR'](step);
HISTORICAL_FLAGS['TRNC_1984'] = () =>
  officialSvgFlag('TRNC_1984', 'Repubblica Turca di Cipro del Nord — Bandiera Bianca Ufficiale (7 Marzo 1984+)');
HISTORICAL_FLAGS['TRNC'] = (step?: number) =>
  typeof step === 'number' && step >= 61 ? HISTORICAL_FLAGS['TRNC_1984']() : HISTORICAL_FLAGS['TRNC_1983'](step);
HISTORICAL_FLAGS['NORTHERN_CYPRUS'] = HISTORICAL_FLAGS['TRNC'];
HISTORICAL_FLAGS['KKTC'] = HISTORICAL_FLAGS['TRNC'];

// BANDIERE 1984 (Brunei Sovrano BRN_1984 · Corea Sud ROK_1984 · Cipro Nord TRNC_1984 · Burkina Faso BFA_1984 · Egitto EGY_1984)
HISTORICAL_FLAGS['BRN_1984'] = () =>
  officialSvgFlag('BRN_1984', 'Negara Brunei Darussalam — Stato Sovrano Indipendente (1° Gennaio 1984+)');
HISTORICAL_FLAGS['BRN'] = (step?: number) =>
  typeof step === 'number' && step < 61 ? HISTORICAL_FLAGS['BRU_1959']() : HISTORICAL_FLAGS['BRN_1984']();
HISTORICAL_FLAGS['BRUNEI'] = HISTORICAL_FLAGS['BRN'];
HISTORICAL_FLAGS['BN'] = HISTORICAL_FLAGS['BRN'];

// BANDIERE 1985 (Oman OMN_1985 · Guernsey UK_GG_1985 · Filippine EO 1010 PHL_1985 · Groenlandia GL_1985 · Saint Vincent VCT_1985)
HISTORICAL_FLAGS['UK_GG_1985'] = () =>
  officialSvgFlag('UK_GG_1985', 'Baliato di Guernsey — Croce d’Oro Normanna su San Giorgio (15 Febbraio 1985+)');
HISTORICAL_FLAGS['PHL_1985'] = () =>
  officialSvgFlag('PHL_1985', 'Repubblica delle Filippine — Bandiera EO 1010 Azzurro Chiaro (25 Febbraio 1985 – 1986)');
HISTORICAL_FLAGS['GL_1985'] = () =>
  officialSvgFlag('GL_1985', 'Erfalasorput — Bandiera Ufficiale della Groenlandia (21 Giugno 1985+)');
HISTORICAL_FLAGS['GREENLAND'] = HISTORICAL_FLAGS['GL_1985'];
HISTORICAL_FLAGS['GROENLANDIA'] = HISTORICAL_FLAGS['GL_1985'];

// BANDIERE 1986 (COFA Isole Marshall MHL_1986 · Micronesia FSM_1986 · Aruba ABW_1986 · Marianne Sett. US_MNP_1986 · Filippine PHL_1986 · Haiti HAI_1986)
HISTORICAL_FLAGS['MHL_1986'] = () =>
  officialSvgFlag('MHL_1986', 'Repubblica delle Isole Marshall — COFA USA (21 Ottobre 1986+)');
HISTORICAL_FLAGS['MHL'] = HISTORICAL_FLAGS['MHL_1986'];
HISTORICAL_FLAGS['FSM_1986'] = () =>
  officialSvgFlag('FSM_1986', 'Stati Federati di Micronesia — COFA USA (3 Novembre 1986+)');
HISTORICAL_FLAGS['FSM'] = HISTORICAL_FLAGS['FSM_1986'];
HISTORICAL_FLAGS['ABW_1986'] = () =>
  officialSvgFlag('ABW_1986', 'Aruba — Status Aparte nel Regno dei Paesi Bassi (1° Gennaio 1986+)');
HISTORICAL_FLAGS['PHL_1986'] = () =>
  officialSvgFlag('PHL_1986', 'Repubblica delle Filippine — Ripristino Banda Blu Navy (16 Settembre 1986+)');
HISTORICAL_FLAGS['US_MNP_1986'] = () =>
  officialSvgFlag('US_MNP_1986', 'Commonwealth delle Isole Marianne Settentrionali (CNMI — Covenant USA 3–4 Novembre 1986+)');





/**
 * Flat switch mapping intercalated steps (DIC 1935..DIC 1946) to their safe fallback flag step
 * without deep nested ternaries (avoids Rollup O(2^N) tree-shaker memory blowup).
 */
function resolveEffectiveFlagStep(step: number, cleanKey: string, canon: string): number {
  if (step === 122 && (cleanKey === 'IRN' || cleanKey === 'IRN_1896' || canon === 'IRN')) {
    return 122;
  }
  if (step >= 89 && step <= 121 && (cleanKey === 'IRN' || cleanKey === 'IRN_1907' || canon === 'IRN')) {
    return step;
  }
  switch (step) {
    case 122:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'BIH_1878', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1855',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923',
        'QING', 'QING_1889',
        'KOR_EMP', 'KOR_1897', 'KOREAN_EMPIRE', 'DAEHAN_JEGUK', 'KOR', 'KR', 'JAP_RES_KOR',
        'POR', 'POR_1830',
        'USA', 'USA_45', 'PHL', 'AST', 'AST_1903', 'SAF', 'CAPE_COL', 'CAPE_COL_1876', 'NATAL_COL', 'NATAL_COL_1875', 'TRANSVAAL', 'TVL_COL_1904', 'ORANGE_COL', 'ORC_1904', 'SLV', 'SLV_1875',
        'MAR', 'MAR_1666', 'CRETE', 'CRETE_1898',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900', 'CONGO_FREE', 'CFS',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'MEX', 'MEX_1893', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'IRN_1896', 'BUL', 'NIC', 'NIC_1896', 'BEL', 'BHU', 'CAM_1863', 'F_IND', 'F_COL', 'WADAI',
      ].includes(cleanKey) || [
        'AHE', 'BIH_1878', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'QING', 'KOR_EMP', 'KOR', 'POR', 'USA', 'USA_45', 'PHL', 'AST', 'AST_1903', 'SAF', 'CAPE_COL', 'NATAL_COL', 'TRANSVAAL', 'ORANGE_COL', 'SLV', 'MAR', 'CRETE', 'CONGO_FREE', 'CFS',
        'BUKHARA_EMIR', 'KHIVA', 'GRE', 'HAIL', 'SAU',
        'AFG', 'CAN', 'LIE', 'MEX', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'IRN_1896', 'BUL', 'NIC', 'NIC_1896', 'BEL', 'BHU', 'CAM_1863', 'F_IND', 'F_COL', 'WADAI',
      ].includes(canon)
        ? 122
        : 0;
    case 121:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'BIH_1878', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1855',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923',
        'QING', 'QING_1889',
        'KOR_EMP', 'KOR_1897', 'KOREAN_EMPIRE', 'DAEHAN_JEGUK', 'KOR', 'KR', 'JAP_RES_KOR',
        'POR', 'POR_1830',
        'USA', 'USA_45', 'PHL', 'AST', 'AST_1903', 'SAF', 'CAPE_COL', 'CAPE_COL_1876', 'NATAL_COL', 'NATAL_COL_1875', 'TRANSVAAL', 'TVL_COL_1904', 'ORANGE_COL', 'ORC_1904', 'SLV', 'SLV_1875',
        'MAR', 'MAR_1666', 'CRETE', 'CRETE_1898',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900', 'CONGO_FREE', 'CFS',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'MEX', 'MEX_1893', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'BUL', 'NIC', 'NIC_1896', 'BEL', 'BHU', 'CAM_1863', 'F_IND', 'WADAI',
      ].includes(cleanKey) || [
        'AHE', 'BIH_1878', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'QING', 'KOR_EMP', 'KOR', 'POR', 'USA', 'USA_45', 'PHL', 'AST', 'AST_1903', 'SAF', 'CAPE_COL', 'NATAL_COL', 'TRANSVAAL', 'ORANGE_COL', 'SLV', 'MAR', 'CRETE', 'CONGO_FREE', 'CFS',
        'BUKHARA_EMIR', 'KHIVA', 'GRE', 'HAIL', 'SAU',
        'AFG', 'CAN', 'LIE', 'MEX', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'BUL', 'NIC', 'NIC_1896', 'BEL', 'BHU', 'CAM_1863', 'F_IND', 'WADAI',
      ].includes(canon)
        ? 121
        : 0;
    case 120:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'BIH_1908', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1855',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923',
        'QING', 'QING_1889',
        'KOR_EMP', 'KOR_1897', 'KOREAN_EMPIRE', 'DAEHAN_JEGUK', 'KOR', 'KR', 'JAP_RES_KOR',
        'POR', 'POR_1830',
        'USA', 'USA_46', 'PHL', 'SAF', 'CAPE_COL', 'CAPE_COL_1876', 'NATAL_COL', 'NATAL_COL_1875', 'TRANSVAAL', 'TVL_COL_1904', 'ORANGE_COL', 'ORC_1904', 'SLV', 'SLV_1875',
        'MAR', 'MAR_1666', 'CRETE', 'CRETE_1898',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900', 'CONGO_BEL',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'MEX', 'MEX_1893', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'BUL', 'NIC', 'BEL',
      ].includes(cleanKey) || [
        'AHE', 'BIH_1908', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'QING', 'KOR_EMP', 'KOR', 'POR', 'USA', 'PHL', 'SAF', 'CAPE_COL', 'NATAL_COL', 'TRANSVAAL', 'ORANGE_COL', 'SLV', 'MAR', 'CRETE', 'CONGO_BEL',
        'BUKHARA_EMIR', 'KHIVA', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'CAN', 'LIE', 'MEX', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'BUL', 'NIC', 'BEL',
      ].includes(canon)
        ? 120
        : 0;
    case 119:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1855',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923',
        'QING', 'QING_1889',
        'KOR_EMP', 'KOR_1897', 'KOREAN_EMPIRE', 'DAEHAN_JEGUK', 'KOR', 'KR', 'JAP_RES_KOR',
        'POR', 'POR_1830',
        'USA', 'USA_46', 'PHL', 'SAF', 'CAPE_COL', 'CAPE_COL_1876', 'NATAL_COL', 'NATAL_COL_1875', 'TRANSVAAL', 'TVL_COL_1904', 'ORANGE_COL', 'ORC_1904', 'SLV', 'SLV_1875',
        'MAR', 'MAR_1666', 'CRETE', 'CRETE_1898',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'MEX', 'MEX_1893', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'BUL', 'NIC',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'QING', 'KOR_EMP', 'KOR', 'POR', 'USA', 'PHL', 'SAF', 'CAPE_COL', 'NATAL_COL', 'TRANSVAAL', 'ORANGE_COL', 'SLV', 'MAR', 'CRETE',
        'BUKHARA_EMIR', 'KHIVA', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'CAN', 'LIE', 'MEX', 'MNE', 'MNE_1905', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'ROM', 'IRN', 'BUL', 'NIC',
      ].includes(canon)
        ? 119
        : 0;
    case 118:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1855',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923',
        'QING', 'QING_1889',
        'USA', 'USA_46', 'PHL', 'SAF', 'SAF_1910', 'SLV', 'SLV_1875',
        'MAR', 'MAR_1666', 'CRETE', 'CRETE_1898',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'POR', 'ROM', 'IRN', 'BUL', 'NIC',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'QING', 'USA', 'PHL', 'SAF', 'SLV', 'MAR', 'CRETE',
        'BUKHARA_EMIR', 'KHIVA', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'CAN', 'LIE', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'POR', 'ROM', 'IRN', 'BUL', 'NIC',
      ].includes(canon)
        ? 118
        : 0;
    case 117:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1855',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923',
        'QING', 'QING_1889', 'XINHAI', 'XINHAI_1911',
        'USA', 'USA_46', 'PHL', 'SAF', 'SAF_1910', 'SLV', 'SLV_1875',
        'MAR', 'MAR_1666', 'CRETE', 'CRETE_1898',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'POR', 'ROM', 'IRN', 'BUL', 'NIC',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'QING', 'XINHAI', 'USA', 'PHL', 'SAF', 'SLV', 'MAR', 'CRETE',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'CAN', 'LIE', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'POR', 'ROM', 'IRN', 'BUL', 'NIC',
      ].includes(canon)
        ? 117
        : 0;
    case 116:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923', 'ALB', 'ALB_1912',
        'CRETE', 'CRETE_1898', 'MAR_1666',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB', 'CRETE',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(canon)
        ? 116
        : 0;
    case 115:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923', 'ALB', 'ALB_1912',
        'NGA_NORTH_1900', 'NGA_SOUTH_1900',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(canon)
        ? 115
        : 0;
    case 114:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1896',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1882', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(canon)
        ? 114
        : 0;
    case 113:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1914',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(canon)
        ? 113
        : 0;
    case 112:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1914',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN', 'BUL',
      ].includes(canon)
        ? 112
        : 0;
    case 111:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1914',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912', 'EMP_CHINA_1915',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'EMP_CHINA_1915', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'HAI', 'DOM', 'USA', 'POR', 'ROM', 'IRN',
      ].includes(canon)
        ? 111
        : 0;
    case 110:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1914',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'HEJAZ_1916',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'MEX', 'MEX_1893', 'MNE_1910',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'DOM', 'USA',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'MEX', 'MNE_1910',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'DOM', 'USA',
      ].includes(canon)
        ? 110
        : 0;
    case 109:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_EMP', 'RUS_EMP_1914', 'GRE_ND', 'GRE_ND_1917',
        'KORCE_1916', 'POL_REGENCY', 'POL_REGENCY_1918',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'HEJAZ_1916',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'POL', 'POL_1918',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'DOM', 'USA',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_EMP', 'GRE_ND', 'KORCE_1916', 'POL_REGENCY', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'POL',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM', 'DOM', 'USA',
      ].includes(canon)
        ? 109
        : 0;
    case 108:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'RUS_PROV', 'RUS_PROV_1917', 'GRE_ND', 'GRE_ND_1917',
        'SIA', 'SIA_1916',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'ARAB_REVOLT_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'POL', 'POL_1918',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'RUS_PROV', 'GRE_ND', 'SIA',
        'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CAN', 'LIE', 'SAF', 'XIN', 'POL',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'LBR', 'BRA', 'CUB', 'PAN', 'BOL', 'GTM',
      ].includes(canon)
        ? 108
        : 0;
    case 107:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'UKR_UNR', 'UKR_UNR_1918_MAR', 'MDA_DR', 'MDR_1918', 'TCDF', 'TCDF_1918',
        'CRIMEA_PR', 'CRIMEA_PR_1917', 'ALASH', 'ALASH_1917', 'KOKAND', 'KOKAND_1917',
        'SOV', 'SOV_1917', 'RUS_WHITE', 'RUS_WHITE_1919',
        'FIN', 'FIN_1917',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'ARAB_REVOLT_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'POL', 'POL_1918',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL', 'SIA', 'LBR', 'BRA',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'UKR_UNR', 'MDA_DR', 'TCDF',
        'CRIMEA_PR', 'ALASH', 'KOKAND',
        'SOV', 'RUS_WHITE', 'FIN', 'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CHI', 'CAN', 'LIE', 'SAF', 'XIN', 'POL',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'SIA', 'LBR', 'BRA',
      ].includes(canon)
        ? 107
        : 0;
    case 106:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'UKR_UNR', 'UKR_UNR_1918_MAR', 'MDA_DR', 'MDR_1918', 'TCDF', 'TCDF_1918',
        'SOV', 'SOV_1917', 'RUS_WHITE', 'RUS_WHITE_1919',
        'FIN', 'FIN_1917', 'FIN_RED', 'FIN_RED_1918',
        'BLR_BNR', 'BLR_BNR_1918', 'LIT_VYTIS', 'LIT_VYTIS_1918', 'EST', 'EST_1918',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923', 'ALB', 'ALB_1914',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'ARAB_REVOLT_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN', 'POL', 'POL_1918',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'UKR_UNR', 'MDA_DR', 'TCDF',
        'SOV', 'RUS_WHITE', 'FIN', 'FIN_RED', 'EGY', 'TUR', 'ALB',
        'BUKHARA_EMIR', 'KHIVA', 'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CHI', 'CAN', 'LIE', 'SAF', 'XIN', 'POL',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL', 'EST',
      ].includes(canon)
        ? 106
        : 0;
    case 105:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SER', 'SER_1882',
        'UKR_HETMAN', 'UKR_HETMAN_1918', 'DON_REP', 'DON_1918',
        'SOV', 'RUS_SFSR_1918', 'RUS_WHITE', 'RUS_WHITE_1919',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923',
        'FIN', 'FIN_1918', 'ALB', 'ALB_1914',
        'GEO_DR', 'GEO_1918', 'ARM_DR', 'ARM_DR_1918', 'AZE_DR', 'AZE_1918_JUN',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'ARAB_REVOLT_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'XIN',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL',
      ].includes(cleanKey) || [
        'AHE', 'SER', 'UKR_HETMAN', 'DON_REP',
        'SOV', 'RUS_WHITE', 'EGY', 'TUR', 'FIN', 'ALB',
        'GEO_DR', 'ARM_DR', 'AZE_DR', 'BUKHARA_EMIR', 'KHIVA',
        'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CHI', 'CAN', 'LIE', 'SAF', 'XIN',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL',
      ].includes(canon)
        ? 105
        : 0;
    case 104:
      return [
        'AHE', 'AHE_1869', 'HABSBURG_1804', 'SHS', 'SHS_1918', 'SER', 'SER_1882',
        'UKR_HETMAN', 'UKR_HETMAN_1918', 'DON_REP', 'DON_1918',
        'SOV', 'RUS_SFSR_1918', 'RUS_WHITE', 'RUS_WHITE_1919',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923',
        'CZE', 'CZE_1918', 'FIN', 'FIN_1918', 'HUN', 'ALB', 'ALB_1914',
        'GEO_DR', 'GEO_1918', 'ARM_DR', 'ARM_DR_1918', 'AZE_DR', 'AZE_1918_JUN',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'SYR_OETA', 'ARAB_REVOLT_1917',
        'MON', 'MON_1911', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'POL', 'POL_1918', 'XIN',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL',
      ].includes(cleanKey) || [
        'AHE', 'SHS', 'SER', 'UKR_HETMAN', 'DON_REP',
        'SOV', 'RUS_WHITE', 'EGY', 'TUR', 'CZE', 'FIN', 'HUN', 'ALB',
        'GEO_DR', 'ARM_DR', 'AZE_DR', 'BUKHARA_EMIR', 'KHIVA', 'SYR_OETA',
        'MON', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CHI', 'CAN', 'LIE', 'SAF', 'POL', 'XIN',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL',
      ].includes(canon)
        ? 104
        : 0;
    case 103:
      return [
        'SOV', 'RUS_SFSR_1918', 'RUS_WHITE', 'RUS_WHITE_1919',
        'UKR_UNR', 'UKR_UNR_1918', 'ZUNR', 'ZUNR_1918', 'DON_REP', 'DON_1918',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923',
        'CZE', 'CZE_1918', 'FIN', 'FIN_1918', 'HUN', 'HUN_1918', 'AUS', 'AUS_1918', 'ALB', 'ALB_1914',
        'GEO_DR', 'GEO_1918', 'ARM_DR', 'ARM_DR_1918', 'AZE_DR', 'AZE_DR_1918',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'SYR_OETA', 'ARAB_REVOLT_1917',
        'MON', 'MON_1911', 'ICE', 'ISL_1918',
        'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1901', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'POL', 'POL_1918', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_1871', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820', 'PHL',
      ].includes(cleanKey) || [
        'SOV', 'RUS_WHITE', 'UKR_UNR', 'ZUNR', 'DON_REP',
        'EGY', 'TUR', 'CZE', 'FIN', 'HUN', 'AUS', 'ALB',
        'GEO_DR', 'ARM_DR', 'AZE_DR', 'BUKHARA_EMIR', 'KHIVA', 'SYR_OETA',
        'MON', 'ICE', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CHI', 'CAN', 'LIE', 'SAF', 'POL', 'XIN', 'YEM',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL',
      ].includes(canon)
        ? 103
        : 0;
    case 102:
      return [
        'SOV', 'RUS_SFSR_1918', 'RUS_WHITE', 'RUS_WHITE_1919',
        'EGY', 'EGY_1914', 'TUR', 'TUR_1923',
        'CZE', 'CZE_1918', 'FIN', 'FIN_1918', 'HUN', 'HUN_1919', 'ALB', 'ALB_1914',
        'GEO_DR', 'GEO_1918', 'ARM_DR', 'ARM_DR_1918', 'AZE_DR', 'AZE_DR_1918',
        'BUKHARA_EMIR', 'KHIVA', 'KHIVA_1917', 'SYR_OETA', 'ARAB_REVOLT_1917',
        'UKR_SSR', 'BLR_SSR', 'BLR_SSR_1919', 'UKR_SSR_1919',
        'FIUME', 'FIUME_1920', 'GRE', 'GRE_1863',
        'HEJAZ', 'HAIL', 'HAIL_1920', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1919', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'NFLD', 'NFLD_1904', 'BHR_1820',
      ].includes(cleanKey) || [
        'SOV', 'RUS_WHITE', 'EGY', 'TUR', 'CZE', 'FIN', 'HUN', 'ALB',
        'GEO_DR', 'ARM_DR', 'AZE_DR', 'BUKHARA_EMIR', 'KHIVA', 'SYR_OETA',
        'UKR_SSR', 'BLR_SSR', 'FIUME', 'GRE', 'HEJAZ', 'HAIL', 'ASIR', 'SAU',
        'AFG', 'BEIYANG', 'CHI', 'CAN', 'LIE', 'SAF', 'POL', 'XIN', 'YEM',
        'GER', 'SPR', 'SENUSSI', 'VEN', 'NFLD', 'PHL',
      ].includes(canon)
        ? 102
        : 0;
    case 101:
      return [
        'SOV', 'EGY', 'EGY_1914', 'MEMEL', 'MEMEL_1920', 'TUR', 'TUR_1923',
        'FER', 'FER_1920', 'LIT_CEN', 'LIT_CEN_1920',
        'GEO_DR', 'GEO_1918', 'HAIL', 'HAIL_1920', 'GILAN', 'GILAN_1920',
        'ARM_SSR', 'ARM_SSR_1920', 'AZE_SSR', 'AZE_SSR_1920',
        'UKR_SSR', 'BLR_SSR', 'FIUME', 'FIUME_1920', 'GRE', 'GRE_1863',
        'BUKHARA', 'BUKHARA_1921', 'KHOREZM', 'KHOREZM_1923',
        'HEJAZ', 'HEJAZ_1917', 'ALB', 'ALB_1920', 'RUS_SFSR_1918',
        'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1913',
        'AFG', 'AFG_1919', 'BEIYANG', 'BEIYANG_1912', 'CHI',
        'CAN', 'CAN_1868', 'LIE', 'LIE_1852', 'KUW_1914',
        'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'SAAR', 'SAAR_1920', 'DANZIG', 'DANZIG_1920', 'NFLD', 'NFLD_1904',
        'BHR_1820', 'BLR_SSR_1919', 'UKR_SSR_1919', 'LEB_MANDATE_1920',
        'HUN', 'HUN_KINGDOM',
      ].includes(cleanKey) || [
        'SOV', 'EGY', 'MEMEL', 'TUR', 'FER', 'LIT_CEN',
        'GEO_DR', 'HAIL', 'GILAN', 'ARM_SSR', 'AZE_SSR',
        'UKR_SSR', 'BLR_SSR', 'FIUME', 'GRE', 'BUKHARA', 'KHOREZM',
        'HEJAZ', 'ALB', 'ASIR', 'SAU', 'AFG', 'BEIYANG', 'CHI',
        'CAN', 'LIE', 'SAF', 'POL', 'XIN', 'YEM', 'GER', 'SPR',
        'SENUSSI', 'VEN', 'SAAR', 'DANZIG', 'NFLD', 'HUN',
      ].includes(canon)
        ? 101
        : 0;
    case 100:
      return [
        'SOV', 'EGY', 'EGY_1914', 'MEMEL', 'MEMEL_1920', 'TUR', 'TUR_1923',
        'FER', 'FER_1920', 'LIT_CEN', 'LIT_CEN_1920',
        'GEO_SSR', 'GEO_SSR_1921', 'ARM_SSR', 'ARM_SSR_1920',
        'AZE_SSR', 'AZE_SSR_1921', 'PRIAMURYE', 'PRIAMURYE_1921',
        'UKR_SSR', 'BLR_SSR', 'FIUME', 'FIUME_1920', 'GRE', 'GRE_1863',
        'MON', 'MON_1921', 'BUKHARA', 'BUKHARA_1921', 'KHOREZM', 'KHOREZM_1923',
        'IRQ', 'IRQ_1921', 'HEJAZ', 'HEJAZ_1917', 'ALB', 'ALB_1920', 'RUS_SFSR_1918',
        'RIF', 'RIF_1921', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1921',
        'AFG', 'AFG_1921', 'TUV', 'TUV_1921', 'BEIYANG', 'BEIYANG_1912',
        'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'SAAR', 'SAAR_1920', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
        'JOR_1921', 'BLR_SSR_1919', 'UKR_SSR_1919', 'KEN_1921',
      ].includes(cleanKey) ||
        ['SOV','EGY','MEMEL','TUR','FER','LIT_CEN','GEO_SSR','ARM_SSR','AZE_SSR',
         'PRIAMURYE','UKR_SSR','BLR_SSR','FIUME','GRE','MON','BUKHARA','KHOREZM',
         'IRQ','HEJAZ','ALB','RIF','ASIR','SAU','AFG','TUV','BEIYANG','SAF',
         'POL','XIN','YEM','GER','SPR','SENUSSI','VEN','SAAR','NFLD'].includes(canon)
        ? 100
        : 0;
    case 99:
      return [
        'SOV', 'EGY', 'EGY_1914', 'MEMEL', 'MEMEL_1920', 'TUR', 'TUR_1923',
        'FIUME', 'FIUME_1920', 'GRE', 'GRE_1863',
        'MON', 'MON_1921', 'BUKHARA', 'BUKHARA_1921', 'KHOREZM', 'KHOREZM_1923',
        'IRQ', 'IRQ_1921', 'HEJAZ', 'HEJAZ_1917', 'ALB', 'ALB_1920', 'RUS_SFSR_1918',
        'RIF', 'RIF_1921', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1921',
        'AFG', 'AFG_1921', 'TUV', 'TUV_1921', 'BEIYANG', 'BEIYANG_1912',
        'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'SAAR', 'SAAR_1920', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
        'JOR_1921', 'BLR_SSR_1919', 'UKR_SSR_1919', 'TSFSR_1922', 'KEN_1921',
      ].includes(cleanKey) ||
        canon === 'SOV' ||
        canon === 'EGY' ||
        canon === 'MEMEL' ||
        canon === 'TUR' ||
        canon === 'FIUME' ||
        canon === 'GRE' ||
        canon === 'MON' ||
        canon === 'BUKHARA' ||
        canon === 'KHOREZM' ||
        canon === 'IRQ' ||
        canon === 'HEJAZ' ||
        canon === 'ALB' ||
        canon === 'RIF' ||
        canon === 'ASIR' ||
        canon === 'SAU' ||
        canon === 'AFG' ||
        canon === 'TUV' ||
        canon === 'BEIYANG' ||
        canon === 'SAF' ||
        canon === 'POL' ||
        canon === 'XIN' ||
        canon === 'YEM' ||
        canon === 'GER' ||
        canon === 'SPR' ||
        canon === 'SENUSSI' ||
        canon === 'VEN' ||
        canon === 'SAAR' ||
        canon === 'NFLD'
        ? 99
        : 0;
    case 98:
      return [
        'SOV', 'SOV_1923', 'FIUME', 'FIUME_1920', 'GRE', 'GRE_1863',
        'MON', 'MON_1921', 'BUKHARA', 'BUKHARA_1921', 'KHOREZM', 'KHOREZM_1923',
        'IRQ', 'IRQ_1921', 'HEJAZ', 'HEJAZ_1917', 'ALB', 'ALB_1920', 'RUS_SFSR_1918',
        'RIF', 'RIF_1921', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1921',
        'AFG', 'AFG_1921', 'TUV', 'TUV_1921', 'BEIYANG', 'BEIYANG_1912',
        'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905',
        'SAAR', 'SAAR_1920', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
        'JOR_1921', 'BLR_SSR_1919', 'UKR_SSR_1919', 'TSFSR_1922', 'KEN_1921',
      ].includes(cleanKey) ||
        canon === 'SOV' ||
        canon === 'FIUME' ||
        canon === 'GRE' ||
        canon === 'MON' ||
        canon === 'BUKHARA' ||
        canon === 'KHOREZM' ||
        canon === 'IRQ' ||
        canon === 'HEJAZ' ||
        canon === 'ALB' ||
        canon === 'RIF' ||
        canon === 'ASIR' ||
        canon === 'SAU' ||
        canon === 'AFG' ||
        canon === 'TUV' ||
        canon === 'BEIYANG' ||
        canon === 'SAF' ||
        canon === 'POL' ||
        canon === 'XIN' ||
        canon === 'YEM' ||
        canon === 'GER' ||
        canon === 'SPR' ||
        canon === 'SENUSSI' ||
        canon === 'VEN' ||
        canon === 'SAAR' ||
        canon === 'NFLD'
        ? 98
        : 0;
    case 97:
      return [
        'HEJAZ', 'HEJAZ_1917', 'ALB', 'ALB_1920', 'RUS_SFSR_1918',
        'RIF', 'RIF_1921', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1921',
        'AFG', 'AFG_1921', 'TUV', 'TUV_1921', 'TKM_SSR_1925',
        'BEIYANG', 'BEIYANG_1912', 'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN',
        'YEM', 'YEM_1923', 'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI',
        'VEN', 'VEN_1905', 'MON', 'MON_1924', 'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924',
        'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820', 'JOR_1921',
        'BLR_SSR_1919', 'UZB_SSR_1925', 'UKR_SSR_1919', 'RUS_SFSR_1925',
      ].includes(cleanKey) ||
        canon === 'HEJAZ' ||
        canon === 'ALB' ||
        canon === 'RIF' ||
        canon === 'ASIR' ||
        canon === 'SAU' ||
        canon === 'AFG' ||
        canon === 'TUV' ||
        canon === 'BEIYANG' ||
        canon === 'SAF' ||
        canon === 'POL' ||
        canon === 'XIN' ||
        canon === 'YEM' ||
        canon === 'GER' ||
        canon === 'SPR' ||
        canon === 'SENUSSI' ||
        canon === 'VEN' ||
        canon === 'MON' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 96:
      return [
        'RIF', 'RIF_1921', 'ASIR', 'ASIR_1909', 'SAU', 'NEJD_1921',
        'AFG', 'AFG_1921', 'ALB', 'ALB_1925', 'TUV', 'TUV_1921', 'TKM_SSR_1925',
        'BEIYANG', 'BEIYANG_1912', 'SAF', 'SAF_1912', 'POL', 'POL_1919', 'XIN',
        'YEM', 'YEM_1923', 'GER', 'GER_WEIMAR', 'SPR', 'SPR_1785', 'SENUSSI',
        'VEN', 'VEN_1905', 'MON', 'MON_1924', 'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924',
        'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820', 'JOR_1921',
        'BLR_SSR_1919', 'UZB_SSR_1925', 'UKR_SSR_1919', 'RUS_SFSR_1925',
      ].includes(cleanKey) ||
        canon === 'RIF' ||
        canon === 'ASIR' ||
        canon === 'SAU' ||
        canon === 'AFG' ||
        canon === 'ALB' ||
        canon === 'TUV' ||
        canon === 'BEIYANG' ||
        canon === 'SAF' ||
        canon === 'POL' ||
        canon === 'XIN' ||
        canon === 'YEM' ||
        canon === 'GER' ||
        canon === 'SPR' ||
        canon === 'SENUSSI' ||
        canon === 'VEN' ||
        canon === 'MON' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 95:
      return [
        'BEIYANG', 'BEIYANG_1912', 'SAF', 'SAF_1912', 'ALB', 'ALB_1926',
        'AFG', 'AFG_1926', 'POL', 'POL_1919', 'XIN', 'YEM', 'YEM_1923',
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_HEJAZ_NEJD',
        'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905', 'MON', 'MON_1924',
        'TUV', 'TUV_1926', 'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924',
        'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820', 'JOR_1921',
        'BLR_SSR_1919', 'UZB_SSR_1925', 'UKR_SSR_1919',
      ].includes(cleanKey) ||
        canon === 'BEIYANG' ||
        canon === 'SAF' ||
        canon === 'ALB' ||
        canon === 'AFG' ||
        canon === 'POL' ||
        canon === 'XIN' ||
        canon === 'YEM' ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'SPR' ||
        canon === 'SENUSSI' ||
        canon === 'VEN' ||
        canon === 'MON' ||
        canon === 'TUV' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 94:
      return [
        'BEIYANG', 'BEIYANG_1912', 'SAF', 'SAF_1912', 'ALB', 'ALB_1926',
        'AFG', 'AFG_1926', 'POL', 'POL_1919', 'XIN', 'ARARAT', 'ARARAT_MT_1927',
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_HEJAZ_NEJD', 'CCP_CHI', 'CCP_CHI_1927',
        'SPR', 'SPR_1785', 'SENUSSI', 'VEN', 'VEN_1905', 'MON', 'MON_1924',
        'TUV', 'TUV_1926', 'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924',
        'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820', 'JOR_1921',
        'UZB_SSR_1927', 'UKR_SSR_1919',
      ].includes(cleanKey) ||
        canon === 'BEIYANG' ||
        canon === 'SAF' ||
        canon === 'ALB' ||
        canon === 'AFG' ||
        canon === 'POL' ||
        canon === 'XIN' ||
        canon === 'ARARAT' ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'CCP_CHI' ||
        canon === 'SPR' ||
        canon === 'SENUSSI' ||
        canon === 'VEN' ||
        canon === 'MON' ||
        canon === 'TUV' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 93:
      return [
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_HEJAZ_NEJD', 'CCP_CHI', 'CCP_CHI_1927',
        'SPR', 'SPR_1785', 'AFG', 'AFG_1928', 'ALB', 'ALB_1928', 'SENUSSI', 'ARARAT', 'ARARAT_1927',
        'VEN', 'VEN_1905', 'MON', 'MON_1924', 'TUV', 'TUV_1926', 'SAAR', 'SAAR_1920',
        'GRE', 'GRE_1924', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
        'UZB_SSR_1927', 'UKR_SSR_1919',
      ].includes(cleanKey) ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'CCP_CHI' ||
        canon === 'SPR' ||
        canon === 'AFG' ||
        canon === 'ALB' ||
        canon === 'SENUSSI' ||
        canon === 'ARARAT' ||
        canon === 'VEN' ||
        canon === 'MON' ||
        canon === 'TUV' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 92:
      return [
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_HEJAZ_NEJD', 'CCP_CHI', 'CCP_CHI_1927',
        'SPR', 'SPR_1785', 'AFG', 'AFG_1929', 'SENUSSI', 'ARARAT', 'ARARAT_1927',
        'VEN', 'VEN_1905', 'MON', 'MON_1924', 'TUV', 'TUV_1926', 'SAAR', 'SAAR_1920',
        'GRE', 'GRE_1924', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
        'UZB_SSR_1929', 'TJK_SSR_1929',
      ].includes(cleanKey) ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'CCP_CHI' ||
        canon === 'SPR' ||
        canon === 'AFG' ||
        canon === 'SENUSSI' ||
        canon === 'ARARAT' ||
        canon === 'VEN' ||
        canon === 'MON' ||
        canon === 'TUV' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 91:
      return [
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_HEJAZ_NEJD', 'CCP_CHI', 'CCP_CHI_1927',
        'SPR', 'SPR_1785', 'AFG', 'AFG_1929', 'SENUSSI', 'SAAR', 'SAAR_1920',
        'GRE', 'GRE_1924', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
        'UZB_SSR_1929', 'TJK_SSR_1929',
      ].includes(cleanKey) ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'CCP_CHI' ||
        canon === 'SPR' ||
        canon === 'AFG' ||
        canon === 'SENUSSI' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 90:
      return [
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_HEJAZ_NEJD', 'CCP_CHI', 'CCP_CHI_1931',
        'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924', 'NFLD', 'NFLD_1904', 'SYR_MANDATE_1925', 'BHR_1820',
      ].includes(cleanKey) ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'CCP_CHI' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 89:
      return [
        'GER', 'GER_WEIMAR', 'SAU', 'SAU_1932', 'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924', 'NFLD', 'NFLD_1904',
      ].includes(cleanKey) ||
        canon === 'GER' ||
        canon === 'SAU' ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 88:
      return [
        'SAAR', 'SAAR_1920', 'GRE', 'GRE_1924', 'GER_1933',
        'FPG', 'FPG_1933', 'ETR_1933', 'SDN_LETICIA', 'SDN_1933', 'NFLD', 'NFLD_1904',
      ].includes(cleanKey) ||
        canon === 'SAAR' ||
        canon === 'GRE' ||
        canon === 'FPG' ||
        canon === 'ETR_1933' ||
        canon === 'SDN_LETICIA' ||
        canon === 'NFLD'
        ? step
        : 0;
    case 87:
      return ['SAAR', 'SAAR_1920', 'GRE', 'GRE_1924', 'GER_1933'].includes(cleanKey) ||
        canon === 'SAAR' ||
        canon === 'GRE'
        ? step
        : 0;
    case 86:
      return ['EAST_HEBEI', 'CHI_PROV_1937'].includes(cleanKey) || canon === 'EAST_HEBEI'
        ? step
        : 0;
    case 77:
      return ['SPA', 'SPA_1936', 'EUS', 'EUS_1936', 'IKURRINA', 'ZSFSR_1936'].includes(cleanKey) ||
        canon === 'SPA'
        ? step
        : 0;
    case 78:
      return [
        'SPA',
        'SPA_1936',
        'CHI_PROV',
        'CHI_PROV_1937',
        'MEJ',
        'MEJ_1936',
        'ADEN_1937',
        'BUR_1939',
        'ARM_SSR_1937',
        'AZE_SSR_1937',
        'GEO_SSR_1937',
        'KAZ_SSR_1937',
        'KGZ_SSR_1937',
      ].includes(cleanKey) ||
        canon === 'SPA' ||
        canon === 'CHI_PROV' ||
        canon === 'MEJ'
        ? step
        : 0;
    case 79:
      return ['MEJ', 'MEJ_1936'].includes(cleanKey) || canon === 'MEJ' ? step : 2;
    case 80:
      return ['BOH_1939'].includes(cleanKey) ? step : 5;
    case 81:
      return ['BOH_1939', 'WJ_CHI', 'WJ_CHI_1940', 'KAR_SSR_1940'].includes(cleanKey) ||
        canon === 'WJ_CHI'
        ? step
        : 7;
    case 82:
      return ['FRA', 'F_AOF', 'WJ_CHI', 'WJ_CHI_1940', 'DFJ'].includes(cleanKey) ||
        canon === 'FRA' ||
        canon === 'WJ_CHI'
        ? step
        : 11;
    case 83:
      return [
        'BUR',
        'BUR_1943',
        'RSI',
        'WJ_CHI',
        'AZAD_HIND',
        'AZAD_HIND_1943',
        'LBN',
        'LEB',
        'DFJ',
      ].includes(cleanKey) ||
        canon === 'BUR' ||
        canon === 'RSI' ||
        canon === 'WJ_CHI'
        ? step
        : 13;
    case 84:
      return ['AZR_1945', 'DFJ', 'YUG', 'FNRJ', 'RFPJ'].includes(cleanKey) ||
        canon === 'AZR_1945' ||
        canon === 'DFJ' ||
        canon === 'YUG'
        ? step
        : 18;
    case 85:
      return ['ITA', 'ALB', 'HUN', 'DFJ', 'YUG', 'FNRJ', 'RFPJ'].includes(cleanKey) ||
        canon === 'ITA' ||
        canon === 'ALB' ||
        canon === 'HUN' ||
        canon === 'DFJ' ||
        canon === 'YUG'
        ? step
        : 18;
    default:
      return step;
  }
}

/**

 * Returns raw SVG string of the historical flag for an owner/nation at a specific timeline step.

 */

export function getCountryFlagSvg(ownerKey: string, step: number = 0): string {

  const cleanKey = (ownerKey || 'NEU').trim().toUpperCase();

  const withSpaces = cleanKey.replace(/_/g, ' ');

  const withUnderscores = cleanKey.replace(/\s+/g, '_');

  const canon = canonicalizeOwnerCode(cleanKey);

  // Scenario DIC 1935 (86) / DIC 1936..1946 (77..85) intercalati: nessuna insegna futura può mai trapelare
  const effectiveStep = resolveEffectiveFlagStep(step, cleanKey, canon);

  const fn =

    HISTORICAL_FLAGS[cleanKey] ||

    HISTORICAL_FLAGS[withSpaces] ||

    HISTORICAL_FLAGS[withUnderscores] ||

    HISTORICAL_FLAGS[canon] ||

    HISTORICAL_FLAGS['NEU'];

  return hydrateFlagSvgOutput(fn(effectiveStep));

}

const BOH_PROTECTORATE_FIDS = new Set([
  'CZE_PRAHA',
  'CZE_BRNO',
  'CZE_PLZEN',
  'CZE_OSTRAVA',
  'CZE_OLOMOUC',
  'CZE_JIHOCESKY',
  'CZE_KLADNO',
  'CZE_KOLIN',
  'CZE_HRADEC_KRALOVE',
  'CZE_PARDUBICE',
  'CZE_ZLIN',
  'CZE_VYSOCINA',
]);

const KAR_SSR_1940_FIDS = new Set([
  'SOV_NW_RUS_261_PETROSKOI_DISTRICT',
  'FIN_HIST_259_VYBORGSKY_DISTRICT',
  'FIN_HIST_289_SORTAVALA_DISTRICT',
  'FIN_HIST_274_K_KISALMI_DISTRICT',
  'FIN_HIST_270_PITK_RANTA_DISTRICT',
  'FIN_HIST_283_LAHDENPOHJA_DISTRICT',
  'FIN_HIST_290_SUOJ_RVI_DISTRICT',
]);

/**
 * Restituisce un eventuale secondo vessillo co-esistente da rendere sempre
 * in un riquadro separato (mai fuso nello stesso SVG del vessillo primario).
 */
export function getSecondaryCoFlag(
  ownerCode: string,
  step: number,
  context?: { fidUpper?: string; resNameLower?: string; displayFlagCode?: string }
): { code: string; title: string; openTarget?: string } | null {
  const code = String(ownerCode || '').trim().toUpperCase();
  const display = String(context?.displayFlagCode || '').trim().toUpperCase();
  const fidUpper = String(context?.fidUpper || '').trim().toUpperCase();
  const resNameLower = String(context?.resNameLower || '').trim().toLowerCase();

  // Condominio Zona Neutrale Iraq–Nejd/Arabia Saudita (1922–1980 · Protocollo di Uqayr 2 Dic 1922)
  if (fidUpper === 'HB_IRAQ_NAJD_NEUTRAL_ZONE' && code === 'SAU' && isIraqNajdNeutralZoneActive(step)) {
    return {
      code: 'IRQ',
      title: 'Regno / Repubblica dell’Iraq — Condominio della Zona Neutrale Iraq–Arabia Saudita (Protocollo di Uqayr, 1922–1981)',
      openTarget: 'IRQ',
    };
  }

  // Enclave geostorica di Qingdao / Kiautschou (CHN_QINGDAO, 1913–1999) — dispatch piatto senza ricorsione
  if (fidUpper === 'CHN_QINGDAO') {
    if ((step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122) && code === 'GER') {
      return {
        code: 'QING',
        title: 'Impero Qing — Sovranità Nominale su Kiautschou / Qingdao (Affitto Tedesco 1898–1914 · Pre-1912!)',
        openTarget: 'QING',
      };
    }
    if ((step === 114 || step === 115 || step === 116 || step === 117 || step === 118 || step === 119 || step === 120) && code === 'GER') {
      return {
        code: 'BEIYANG',
        title: 'Repubblica di Cina — Sovranità Nominale su Kiautschou / Qingdao (Affitto Tedesco di 99 Anni 1898–1914)',
        openTarget: 'BEIYANG',
      };
    }
    if (step >= 100 && step <= 113 && code === 'JAP') {
      return {
        code: 'BEIYANG',
        title: 'Repubblica di Cina — Sovranità Nominale su Kiautschou / Qingdao (Occupazione Giapponese 7 Nov 1914 – 10 Dic 1922)',
        openTarget: 'BEIYANG',
      };
    }
    if (step === 1 && code === 'JAP') {
      return {
        code: 'JAP_NAVY',
        title: 'Marina Imperiale Giapponese — Occupazione Navale di Qingdao (10 Gen 1938)',
        openTarget: 'JAP_NAVY',
      };
    }
    if (step === 23 && code === 'CCP_CHI') {
      return {
        code: 'PLA_1949',
        title: 'Esercito Popolare di Liberazione (PLA) — Presa di Qingdao (2 Giu 1949)',
        openTarget: 'PLA_1949',
      };
    }
    return null;
  }

  // Enclave geostorica di Kouang-Tchéou-Wan / Guangzhouwan (CHN_GUANGZHOUWAN, 1908–1999) — dispatch piatto senza ricorsione
  if (fidUpper === 'CHN_GUANGZHOUWAN') {
    if ((step === 117 || step === 118 || step === 119 || step === 120 || step === 121 || step === 122) && code === 'F_IND') {
      return {
        code: 'QING',
        title: 'Impero Qing — Sovranità Nominale su Kouang-Tchéou-Wan / Guangzhouwan (Affitto Francese 99 Anni 1898–1945 · Pre-1912!)',
        openTarget: 'QING',
      };
    }
    if (step >= 94 && step <= 116 && code === 'F_IND') {
      return {
        code: 'BEIYANG',
        title: 'Repubblica di Cina (Beiyang) — Sovranità Nominale su Kouang-Tchéou-Wan / Fort-Bayard (Affitto Francese 1898–1945)',
        openTarget: 'BEIYANG',
      };
    }
    if (
      ((step >= 86 && step <= 93) || step === 0 || (step >= 77 && step <= 80) || (step >= 1 && step <= 6)) &&
      code === 'F_IND'
    ) {
      return {
        code: 'CHI',
        title: 'Repubblica di Cina (KMT) — Sovranità Nominale su Kouang-Tchéou-Wan / Fort-Bayard (Indocina Francese · Affitto 1898–1945)',
        openTarget: 'CHI',
      };
    }
    if ((step === 7 || step === 81 || step === 8 || step === 9 || step === 10 || step === 11 || step === 82) && code === 'VIC_IND') {
      return {
        code: 'CHI',
        title: 'Repubblica di Cina — Sovranità Nominale su Kouang-Tchéou-Wan (Enclave Neutrale Vichy · Pre-Occupazione Giapponese Feb 1943!)',
        openTarget: 'CHI',
      };
    }
    if ((step === 12 || step === 13 || step === 83 || step === 14 || step === 15 || step === 16) && code === 'JAP') {
      return {
        code: 'VIC_IND',
        title: 'Indocina Francese di Vichy — Amministrazione Civile Residua di Fort-Bayard sotto Occupazione Militare Giapponese (Feb 1943 – 9 Mar 1945)',
        openTarget: 'VIC_IND',
      };
    }
    if (step === 17 && code === 'JAP') {
      return {
        code: 'JAP_NAVY',
        title: 'Impero del Giappone — Controllo Militare Diretto di Fort-Bayard Post-Colpo di Mano 9–10 Mar 1945 (Operazione Meigō)',
        openTarget: 'JAP_NAVY',
      };
    }
    if (step === 24 && code === 'CCP_CHI') {
      return {
        code: 'PLA_1949',
        title: 'Esercito Popolare di Liberazione (PLA) — Presa di Zhanjiang / Penisola di Leizhou (19 Dic 1949)',
        openTarget: 'PLA_1949',
      };
    }
    return null;
  }

  // Flat non-recursive dispatch for intercalated steps (92, 91, 90, 89, 88, 87, 86, 77..85) to prevent Rollup call-graph OOM.
  switch (step) {
    case 122: {
      // Scenario 31 Dicembre 1906 (Atto di Algeciras MAR pulito NO FRA su MA02/MA06, NO SPR su ES_RIF; Battambang/Siem Reap/Sisophon/Oddar Meanchey/Pailin ancora SIA, Trat TH23 F_IND+SIA; Nuove Ebridi NH_HEBRIDES F_COL/FRA+UK; CONGO_FREE sovrano; IRN pre-1907 NO RUS/UK; CUB USA_45; Bosnia BIH_1878; Sangiaccato TUR+AHE; BUL TUR; EGY UK; KOR_EMP JAP_RES_KOR; NGA South/North; CY000 TUR):
      if (code === 'CONGO_FREE') {
        return null;
      }
      if (code === 'IRN' || code === 'MAR') {
        // ANTI-ANACRONISMO 1906: NO FRA su MA02/MA06 (29 mar / ago 1907), NO SPR su ES_RIF (1909), NO RUS/UK su IRN (ago 1907)!
        return null;
      }
      if (code === 'CUB') {
        return {
          code: 'USA_45',
          title: "Stati Uniti d'America — Seconda Occupazione Militare di Cuba (Gov. Provvisorio Charles Edward Magoon · Bandiera USA 45★!)",
          openTarget: 'USA',
        };
      }
      if (code === 'AHE' && (fidUpper.startsWith('BA') || fidUpper === 'YUG_HIST_BOSNIA')) {
        return {
          code: 'BIH_1878',
          title: 'Bosnia ed Erzegovina — Occupazione AHE (Trattato di Berlino 1878 · Sovranità Nominale Ottomana de iure · Pre-Annessione Ott 1908!)',
          openTarget: 'BIH_1878',
        };
      }
      if (code === 'TUR' && fidUpper === 'YUG_HIST_KOSOVO') {
        return {
          code: 'AHE',
          title: 'Impero Austro-Ungarico — Guarnigioni Militari nel Sangiaccato di Novi Pazar (Trattato di Berlino 1878 · Evacuate solo Ott 1908!)',
          openTarget: 'AHE',
        };
      }
      if (code === 'BUL') {
        return {
          code: 'TUR',
          title: 'Impero Ottomano — Alta Sovranità Nominale sul Principato Tributario di Bulgaria (Pre-Indipendenza Ott 1908!)',
          openTarget: 'TUR',
        };
      }
      if ((code === 'F_COL' || code === 'FRA') && fidUpper === 'NH_HEBRIDES') {
        return {
          code: 'UK',
          title: 'Condominio Anglo-Francese delle Nuove Ebridi (Convenzione di Londra 20 Ott 1906)',
          openTarget: 'UK',
        };
      }
      if (code === 'F_IND' && fidUpper === 'TH23') {
        return {
          code: 'SIA',
          title: 'Regno del Siam — Provincia di Trat Occupata dalla Francia (1904 – 23 Mar 1907 · Restituita al Siam in cambio di Battambang/Siem Reap/Sisophon)',
          openTarget: 'SIA',
        };
      }
      if (
        code === 'F_IND' &&
        fidUpper.startsWith('KH') &&
        fidUpper !== 'KH1' &&
        fidUpper !== 'KH2' &&
        fidUpper !== 'KH17' &&
        fidUpper !== 'KH22' &&
        fidUpper !== 'KH24'
      ) {
        return {
          code: 'CAM_1863',
          title: 'Protettorato Francese di Cambogia (Pre-Trattato 23 Mar 1907: Battambang, Siem Reap e Sisophon ancora al Siam!)',
          openTarget: 'CAM_1863',
        };
      }
      if (code === 'KOR_EMP') {
        return {
          code: 'JAP_RES_KOR',
          title: 'Residenza Generale Giapponese di Corea (Tōkanfu · Itō Hirobumi · Imperatore Gojong ancora sul trono!)',
          openTarget: 'JAP',
        };
      }
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Unificata con Lagos dal 1° Mag 1906!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper === 'CY000' || fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'TUR', title: 'Impero Ottomano — Alta Sovranità Nominale sullo Stato Cretese (Alto Commissario Alexandros Zaimis · Set 1906!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && (fidUpper === 'LYKF' || fidUpper === 'LYWA' || fidUpper === 'LYJA' || fidUpper === 'LYMJ')) {
        return { code: 'SENUSSI', title: 'Ordine Senussita — Influenza Religiosa e Tribale in Cirenaica Interna', openTarget: 'SENUSSI' };
      }
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione 1913)', openTarget: 'UK' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Accordo Sinai Rafah–Taba 1° Ott 1906)", openTarget: 'UK' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      return null;
    }
    case 121: {
      // Scenario 31 Dicembre 1907 (Convenzione Anglo-Russa, Trattato Franco-Siamese, Stato Libero del Congo CONGO_FREE sovrano, Ottomani assolutisti, Bosnia BIH_1878, Sangiaccato guarnigioni AHE, Bulgaria tributaria TUR, Cuba USA_45, Corea Itō Hirobumi, Siam pre-Bangkok, NO RUS_EMP su Tabriz, NO SPR su ES_RIF):
      if (code === 'CONGO_FREE') {
        return null; // Dominio personale sovrano di Leopoldo II — NO co-flag BEL fino al 15 nov 1908!
      }
      if (code === 'CUB') {
        return {
          code: 'USA_45',
          title: "Stati Uniti d'America — Governo Provvisorio Militare di Cuba (Gov. Charles Edward Magoon · Bandiera USA 45★ fino al 4 Lug 1908!)",
          openTarget: 'USA',
        };
      }
      if (code === 'AHE' && (fidUpper.startsWith('BA') || fidUpper === 'YUG_HIST_BOSNIA')) {
        return {
          code: 'BIH_1878',
          title: 'Bosnia ed Erzegovina — Occupazione AHE (Trattato di Berlino 1878 · Sovranità Nominale Ottomana de iure · Pre-Annessione 5–6 Ott 1908!)',
          openTarget: 'BIH_1878',
        };
      }
      if (code === 'TUR' && fidUpper === 'YUG_HIST_KOSOVO') {
        return {
          code: 'AHE',
          title: 'Impero Austro-Ungarico — Guarnigioni Militari nel Sangiaccato di Novi Pazar (Trattato di Berlino 1878 · Evacuate solo Ott 1908!)',
          openTarget: 'AHE',
        };
      }
      if (code === 'BUL') {
        return {
          code: 'TUR',
          title: 'Impero Ottomano — Alta Sovranità Nominale sul Principato Tributario di Bulgaria (Pre-Indipendenza 5 Ott 1908!)',
          openTarget: 'TUR',
        };
      }
      if (code === 'F_IND' && fidUpper.startsWith('KH')) {
        return {
          code: 'CAM_1863',
          title: 'Protettorato Francese di Cambogia (include Battambang, Siem Reap e Sisophon cedute dal Siam il 23 Mar 1907!)',
          openTarget: 'CAM_1863',
        };
      }
      if (code === 'KOR_EMP') {
        return {
          code: 'JAP_RES_KOR',
          title: 'Residenza Generale Giapponese di Corea (Tōkanfu · Trattato 24 Lug 1907 · Residente Gen. Itō Hirobumi)',
          openTarget: 'JAP',
        };
      }
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'TUR', title: 'Impero Ottomano — Alta Sovranità Nominale sullo Stato Cretese (Pre-Voto Enosis Ott 1908 · Truppe Internazionali Presenti!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && (fidUpper === 'LYKF' || fidUpper === 'LYWA' || fidUpper === 'LYJA' || fidUpper === 'LYMJ')) {
        return { code: 'SENUSSI', title: 'Ordine Senussita — Influenza Religiosa e Tribale in Cirenaica Interna', openTarget: 'SENUSSI' };
      }
      if (code === 'MAR') {
        if (fidUpper === 'MA02' || fidUpper === 'MA06') {
          return { code: 'FRA', title: 'Francia — Occupazione Militare di Oujda (29 Mar 1907) e Casablanca/Chaouia (Ago 1907 · Pre-Fès 1911!)', openTarget: 'FRA' };
        }
        // ANTI-ANACRONISMO 1907: NESSUNA co-flag SPR su ES_RIF (Guerra di Melilla / Rif solo da lug 1909!)
        return null;
      }
      // ANTI-ANACRONISMO 1907: NESSUNA co-flag RUS_EMP su Tabriz (IRN_EAZ/IRN_WAZ · occupazione russa solo da apr 1909!)
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione 1913)', openTarget: 'UK' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Sir Eldon Gorst da Mag 1907)", openTarget: 'UK' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      return null;
    }
    case 120: {
      // Scenario 31 Dicembre 1908 (Giovani Turchi, Crisi Bosniaca BIH_1908, Congo Belga CONGO_BEL, Cuba Gov. Provvisorio USA, Corea Itō Hirobumi, Siam pre-Bangkok, NO RUS_EMP su Tabriz, NO SPR su ES_RIF):
      if (code === 'CUB') {
        return {
          code: 'USA',
          title: "Stati Uniti d'America — Governo Provvisorio Militare di Cuba (Gov. Charles Edward Magoon · Set 1906 – 28 Gen 1909!)",
          openTarget: 'USA',
        };
      }
      if (code === 'AHE' && (fidUpper.startsWith('BA_') || fidUpper === 'YUG_HIST_BOSNIA')) {
        return {
          code: 'BIH_1908',
          title: 'Condominio di Bosnia ed Erzegovina — Bandiera Provinciale Rosso-Gialla (Annessione AHE 5–6 Ott 1908 · Non Ancora Riconosciuta!)',
          openTarget: 'BIH_1908',
        };
      }
      if (code === 'BEL' && (fidUpper === 'HIST_XX_BELGIAN_CONGO' || fidUpper.startsWith('CD_'))) {
        return {
          code: 'CONGO_BEL',
          title: 'Congo Belga — Colonia del Regno del Belgio (dal 15 Nov 1908 dopo estinzione Stato Libero del Congo · Re Leopoldo II)',
          openTarget: 'CONGO_BEL',
        };
      }
      if (code === 'KOR_EMP') {
        return {
          code: 'JAP_RES_KOR',
          title: 'Residenza Generale Giapponese di Corea (Tōkanfu · Protettorato 1905–1910 · Residente Gen. Itō Hirobumi ANCORA VIVO fino al 26 Ott 1909!)',
          openTarget: 'JAP',
        };
      }
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'TUR', title: 'Impero Ottomano — Alta Sovranità Nominale sullo Stato Cretese (Voto Enosis Ott 1908 Rifiutato da Atene · Truppe Internazionali Ancora Presenti!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && (fidUpper === 'LYKF' || fidUpper === 'LYWA' || fidUpper === 'LYJA' || fidUpper === 'LYMJ')) {
        return { code: 'SENUSSI', title: 'Ordine Senussita — Influenza Religiosa e Tribale in Cirenaica Interna', openTarget: 'SENUSSI' };
      }
      if (code === 'MAR') {
        if (fidUpper === 'MA02' || fidUpper === 'MA06') {
          return { code: 'FRA', title: 'Francia — Presidio Militare Temporaneo di Casablanca/Chaouia e Oujda (1907–1908 · Pre-Fès 1911!)', openTarget: 'FRA' };
        }
        // ANTI-ANACRONISMO 1908: NESSUNA co-flag SPR su ES_RIF (Guerra di Melilla / Rif solo da lug 1909!)
        return null;
      }
      // ANTI-ANACRONISMO 1908: NESSUNA co-flag RUS_EMP su Tabriz (IRN_EAZ/IRN_WAZ · occupazione russa solo da apr 1909!)
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione 1913)', openTarget: 'UK' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Sir Eldon Gorst)", openTarget: 'UK' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      return null;
    }
    case 119: {
      // Scenario 31 Dicembre 1909 (Impero di Corea protettorato JAP, Regno del Portogallo blu-bianco, 4 Colonie Sudafricane UK, Congo Francese, Qing & Ottomani intatti):
      if (code === 'KOR_EMP') {
        return {
          code: 'JAP_RES_KOR',
          title: "Residenza Generale Giapponese di Corea (Tōkanfu · Protettorato 1905–1910 · Residente Gen. Sone Arasuke · Pre-Annessione 29 Ago 1910!)",
          openTarget: 'JAP',
        };
      }
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'TUR', title: 'Impero Ottomano — Alta Sovranità Nominale sullo Stato Cretese (Pre-Ott 1912!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && (fidUpper === 'LYKF' || fidUpper === 'LYWA' || fidUpper === 'LYJA' || fidUpper === 'LYMJ')) {
        return { code: 'SENUSSI', title: 'Ordine Senussita — Influenza Religiosa e Tribale in Cirenaica Interna', openTarget: 'SENUSSI' };
      }
      if (code === 'MAR') {
        if (fidUpper === 'MA02' || fidUpper === 'MA06') {
          return { code: 'FRA', title: 'Francia — Presidio Militare Temporaneo di Casablanca/Chaouia e Oujda (Pre-Fès Mag 1911!)', openTarget: 'FRA' };
        }
        if (fidUpper === 'ES_RIF') {
          return { code: 'SPR', title: 'Spagna — Presidio di Ceuta / Melilla & Campagna del Rif (Guerra di Melilla 1909 · Pre-Larache 1911!)', openTarget: 'SPR' };
        }
        return null;
      }
      if (code === 'IRN' && (fidUpper === 'IRN_EAZ' || fidUpper === 'IRN_WAZ')) {
        return { code: 'RUS_EMP', title: 'Impero Russo — Guarnigioni Russe in Azerbaigian Persiano / Tabriz (da Apr 1909 · Pre-Crisi Shuster 1911)', openTarget: 'RUS_EMP' };
      }
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione 1913)', openTarget: 'UK' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Sir Eldon Gorst)", openTarget: 'UK' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      return null;
    }
    case 118: {
      // Scenario 31 Dicembre 1910 (Annessione Corea, Unione Sudafricana, Rep. Portogallo, AEF & Qing Intatto):
      // NO Guerra Italo-Turca (Libia 100% TUR!), NO Xinhai, NO Fès/Agadir (FRA solo Chaouia MA06 & Oujda MA02!), NO Shuster (RUS solo EAZ/WAZ!), NO NIC->USA!
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'TUR', title: 'Impero Ottomano — Alta Sovranità Nominale sullo Stato Cretese (Pre-Ott 1912!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && (fidUpper === 'LYKF' || fidUpper === 'LYWA' || fidUpper === 'LYJA' || fidUpper === 'LYMJ')) {
        return { code: 'SENUSSI', title: 'Ordine Senussita — Influenza Religiosa e Tribale in Cirenaica Interna', openTarget: 'SENUSSI' };
      }
      if (code === 'MAR') {
        if (fidUpper === 'MA02' || fidUpper === 'MA06') {
          return { code: 'FRA', title: 'Francia — Presidio Militare Temporaneo di Casablanca/Chaouia e Oujda (Pre-Fès Mag 1911!)', openTarget: 'FRA' };
        }
        if (fidUpper === 'ES_RIF') {
          return { code: 'SPR', title: 'Spagna — Presidio di Ceuta / Melilla & Rif Orientale (Pre-Larache Giu 1911!)', openTarget: 'SPR' };
        }
        return null;
      }
      if (code === 'IRN' && (fidUpper === 'IRN_EAZ' || fidUpper === 'IRN_WAZ')) {
        return { code: 'RUS_EMP', title: 'Impero Russo — Guarnigioni Russe in Azerbaigian Persiano / Tabriz (dal 1909 · Pre-Crisi Shuster 1911)', openTarget: 'RUS_EMP' };
      }
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione 1913)', openTarget: 'UK' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Sir Eldon Gorst)", openTarget: 'UK' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      return null;
    }
    case 117: {
      // Scenario 31 Dicembre 1911 (Rivoluzione Xinhai, Guerra Italo-Turca, Agadir & Durbar di Delhi):
      // NO NIC->USA, NO ITA Dodecaneso (EL421=TUR!), NO ALB indipendente, NO Fès!
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'TUR', title: 'Impero Ottomano — Alta Sovranità Nominale sullo Stato Cretese (Pre-Ott 1912!)', openTarget: 'TUR' };
      }
      if (code === 'ITA' && (fidUpper === 'LYTB' || fidUpper === 'LYMB' || fidUpper === 'LYBA' || fidUpper === 'LYDR' || fidUpper === 'LYBU')) {
        return { code: 'TUR', title: 'Impero Ottomano — Guerra Italo-Turca (Decreto Annessione 5 Nov 1911 Non Riconosciuto!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && (fidUpper === 'LYKF' || fidUpper === 'LYWA' || fidUpper === 'LYJA' || fidUpper === 'LYMJ')) {
        return { code: 'SENUSSI', title: 'Ordine Senussita — Resistenza Arabo-Senussita in Cirenaica Interna', openTarget: 'SENUSSI' };
      }
      if (code === 'MAR') {
        if (fidUpper === 'MA02' || fidUpper === 'MA03' || fidUpper === 'MA04' || fidUpper === 'MA06') {
          return { code: 'FRA', title: 'Francia — Occupazione Militare di Fès / Rabat / Casablanca / Oujda (Pre-Trattato di Fès 30 Mar 1912!)', openTarget: 'FRA' };
        }
        if (fidUpper === 'ES_RIF') {
          return { code: 'SPR', title: 'Spagna — Presenza Militare a Ceuta / Melilla / Larache / Alcazarquivir (Giu 1911)', openTarget: 'SPR' };
        }
        return null;
      }
      if (code === 'XINHAI' && (fidUpper === 'CHN_HUBEI' || fidUpper === 'CHN_SHANXI')) {
        return { code: 'QING', title: 'Impero Qing — Combattimenti Fluidi Nord–Sud (Ripresa di Hankou Nov 1911)', openTarget: 'QING' };
      }
      if (code === 'MON' && fidUpper === 'SOV_ADM1_RUS_55_TUVA') {
        return { code: 'QING', title: "Impero Qing — Dissoluzione dell'Autorità Cinese nell'Urjanchaj / Tuva (Fine 1911)", openTarget: 'QING' };
      }
      if (code === 'IRN' && (fidUpper === 'IRN_EAZ' || fidUpper === 'IRN_WAZ' || fidUpper === 'IRN_ARD' || fidUpper === 'IRN_GIL' || fidUpper === 'IRN_QAZ')) {
        return { code: 'RUS_EMP', title: 'Impero Russo — Avanzata Militare nel Nord Persia (Crisi di Shuster, Nov–Dic 1911)', openTarget: 'RUS_EMP' };
      }
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione 1913)', openTarget: 'UK' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Lord Kitchener)", openTarget: 'UK' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      return null;
    }
    case 116: {
      // Scenario 31 Dicembre 1912 (Prima Guerra Balcanica, Fine Qing, Ouchy & Fès):
      // NO MAR_1915 (stella verde nov 1915!), NO KUW_1914, NO NYAS_1925, NO MX_VER USA!
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'CRETE' && (fidUpper === 'EL431' || fidUpper === 'EL432' || fidUpper === 'EL433' || fidUpper === 'EL434')) {
        return { code: 'GRE', title: 'Regno di Grecia — Unione di fatto da Ott 1912 (Enosis Formale 1° Dic 1913)', openTarget: 'GRE' };
      }
      if ((code === 'F_NAF' || code === 'FRA') && /^MA\d+$/.test(fidUpper)) {
        return { code: 'MAR_1666', title: 'Protettorato Francese del Marocco — Bandiera Rossa Piena Alawide (Trattato di Fès 30 Mar 1912 · Pre-Stella Verde 1915)', openTarget: 'MAR_1666' };
      }
      if (code === 'SPR' && fidUpper === 'ES_RIF') {
        return { code: 'MAR_1666', title: 'Protettorato Spagnolo del Marocco — Bandiera Rossa Piena Alawide (Convenzione 27 Nov 1912 · Pre-Stella Verde 1915)', openTarget: 'MAR_1666' };
      }
      if (code === 'BUL' && (fidUpper === 'TR211' || fidUpper === 'TR213' || fidUpper === 'EL511' || fidUpper === 'EL512' || fidUpper === 'EL513' || fidUpper === 'EL514' || fidUpper === 'EL515' || fidUpper === 'EL526')) {
        return { code: 'TUR', title: 'Impero Ottomano — Territorio Occupato dalla Bulgaria (Prima Guerra Balcanica · Pre-Trattato di Londra 1913)', openTarget: 'TUR' };
      }
      if (code === 'SER') {
        if (fidUpper === 'AL011' || fidUpper === 'AL012' || fidUpper === 'AL013' || fidUpper === 'AL014' || fidUpper === 'AL021' || fidUpper === 'AL022') {
          return { code: 'ALB', title: "Governo Provvisorio d'Albania — Territorio Occupato dalla Serbia fino a Durazzo (ALB_1912)", openTarget: 'ALB' };
        }
        if (fidUpper.startsWith('MK') || fidUpper === 'YUG_HIST_KOSOVO') {
          return { code: 'TUR', title: 'Impero Ottomano — Territorio Occupato dalla Serbia (Prima Guerra Balcanica · Pre-Trattato di Londra 1913)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'GRE' && (fidUpper === 'EL521' || fidUpper === 'EL522' || fidUpper === 'EL523' || fidUpper === 'EL524' || fidUpper === 'EL525' || fidUpper === 'EL527' || fidUpper === 'EL531' || fidUpper === 'EL532' || fidUpper === 'EL533' || fidUpper === 'EL542' || fidUpper === 'EL411' || fidUpper === 'EL412')) {
        return { code: 'TUR', title: 'Impero Ottomano — Territorio Occupato dalla Grecia (Grecia NON Firma Armistizio di Çatalca!)', openTarget: 'TUR' };
      }
      if (code === 'TUR' && fidUpper === 'EL413') {
        return { code: 'GRE', title: 'Regno di Grecia — Sbarco a Chio (Nov 1912 · Guarnigione Ottomana Resiste fino al 3 Gen 1913!)', openTarget: 'GRE' };
      }
      if (code === 'TUR' && (fidUpper === 'HIST_XX_QATAR' || fidUpper === 'HIST_XX_QATAR_2')) {
        return { code: 'UK', title: 'Regno Unito — Influenza Britannica nel Golfo (Pre-Convenzione Anglo-Ottomana 29 Lug 1913)', openTarget: 'UK' };
      }
      if (code === 'MON' && fidUpper === 'SOV_ADM1_RUS_55_TUVA') {
        return { code: 'BEIYANG', title: "Repubblica di Cina — Sovranità Nominale sull'Urjanchaj / Tuva (Pre-Protettorato Russo Apr 1914)", openTarget: 'BEIYANG' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Lord Kitchener)", openTarget: 'UK' };
      }
      if (code === 'ITA' && fidUpper === 'EL421') {
        return { code: 'TUR', title: 'Impero Ottomano — Sovranità Contesa sul Dodecaneso (Occupazione Italiana dal 1912)', openTarget: 'TUR' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'NIC') {
        return { code: 'USA', title: 'Stati Uniti — Guardia di Legazione USA a Managua (Ago–Set 1912 – 1925)', openTarget: 'USA' };
      }
      return null;
    }
    case 115: {
      // Scenario 31 Dicembre 1913 (Chiusura Guerre Balcaniche):
      // Nigeria ancora divisa: NGA_NORTH_1900 (20 Stati) vs NGA_SOUTH_1900 (17 Stati) — NO NGA_1914!
      // CY_* -> UK + TUR, GRE AL033/AL034 -> ALB (ALB_1912), MON Tuva -> BEIYANG, EGY -> UK,
      // ITA EL421 -> TUR, BUKHARA_EMIR/KHIVA -> RUS_EMP, NIC -> USA,
      // ZERO KUW_1914, ZERO NYAS_1925, ZERO MX_VER USA!
      if (code === 'UK') {
        if (NGA_NORTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_NORTH_1900', title: 'Protettorato della Nigeria Settentrionale (UK · Separato fino al 1° Gen 1914!)', openTarget: 'NGA_NORTH_1900' };
        }
        if (NGA_SOUTH_1913_FIDS.has(fidUpper)) {
          return { code: 'NGA_SOUTH_1900', title: 'Colonia e Protettorato della Nigeria Meridionale (UK · Separata fino al 1° Gen 1914!)', openTarget: 'NGA_SOUTH_1900' };
        }
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Convenzione 1878)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'GRE' && (fidUpper === 'AL033' || fidUpper === 'AL034')) {
        return { code: 'ALB', title: "Principato d'Albania — Epiro Settentrionale (Protocollo di Firenze 17 Dic 1913 · Occupazione Greca · ALB_1912)", openTarget: 'ALB' };
      }
      if (code === 'MON' && fidUpper === 'SOV_ADM1_RUS_55_TUVA') {
        return { code: 'BEIYANG', title: "Repubblica di Cina — Sovranità Nominale sull'Urjanchaj / Tuva (Pre-Protettorato Russo Apr 1914)", openTarget: 'BEIYANG' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Lord Kitchener)", openTarget: 'UK' };
      }
      if (code === 'ITA' && fidUpper === 'EL421') {
        return { code: 'TUR', title: 'Impero Ottomano — Sovranità Contesa sul Dodecaneso (Occupazione Italiana dal 1912)', openTarget: 'TUR' };
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'NIC') {
        return { code: 'USA', title: 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)', openTarget: 'USA' };
      }
      return null;
    }
    case 114: {
      // Scenario baseline 28 Giugno 1914 (Vigilia di Sarajevo):
      // CY_* -> UK + TUR (de iure ottomana fino al 5 nov), EG* -> EGY (EGY_1882) + UK,
      // EL421 -> ITA + TUR (Dodecaneso occupato dal 1912), MX_VER -> MEX + USA (Veracruz 21 apr–23 nov),
      // BUKHARA_EMIR / KHIVA -> RUS_EMP, NIC -> USA,
      // ZERO KUW_1914 (nasce 14 dic 1914!), ZERO SAF_SWA, ZERO CHN_SHANDONG JAP, ZERO WWI occ co-flags!
      if (code === 'UK') {
        if (fidUpper.startsWith('CY_')) {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Nominale su Cipro de iure (Fino al 5 Nov 1914)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: "Impero Britannico — Occupazione Militare de facto del Chedivato d'Egitto (Lord Kitchener)", openTarget: 'UK' };
      }
      if (code === 'ITA') {
        if (fidUpper === 'EL421') {
          return { code: 'TUR', title: 'Impero Ottomano — Sovranità Contesa sul Dodecaneso (Occupazione Italiana dal 1912)', openTarget: 'TUR' };
        }
        return null;
      }
      if (code === 'MEX') {
        if (fidUpper === 'MX_VER') {
          return { code: 'USA', title: 'Stati Uniti — Occupazione Militare di Veracruz (21 Apr – 23 Nov 1914)', openTarget: 'USA' };
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'NIC') {
        return { code: 'USA', title: 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)', openTarget: 'USA' };
      }
      return null;
    }
    case 113: {
      // Scenario DIC 1914 (Step 113): NO Gallipoli UK, Van ancora TUR, Przemyśl ancora AHE,
      // Galizia centro-occ. / Lwów / Bucovina RUS_EMP+AHE, SAF_SWA GER+SAF (Lüderitzbucht!),
      // Basra/Qurna IQBA UK+TUR, Cipro UK (co-flag null), Qingdao CHN_SHANDONG BEIYANG+JAP,
      // EGY+UK (Protettorato 18 dic), ITA Valona/GRE Epiro co-flag ALB, HAI/DOM/BUL/ROM/POR null!
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (31 Dic 1914)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente di Ypres/Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (2 Ago 1914)', openTarget: 'LUX' };
        }
        if (fidUpper === 'SAF_SWA') {
          return { code: 'SAF', title: 'Unione Sudafricana — Lüderitzbucht Occupata (Set 1914 · Windhoek Ancora GER!)', openTarget: 'SAF' };
        }
        return null;
      }
      if (code === 'RUS_EMP') {
        if (['PL217', 'PL218', 'PL821', 'PL823', 'PL824', 'RO215', 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST'].includes(fidUpper)) {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Galizia / Bucovina Occupate dall’Impero Russo (31 Dic 1914)', openTarget: 'AHE' };
        }
        if (fidUpper.startsWith('PL_KRESY_UKR_')) {
          const m = fidUpper.match(/^PL_KRESY_UKR_(\d+)_/);
          const n = m ? Number(m[1]) : 0;
          if ((n >= 50 && n <= 53) || (n >= 70 && n <= 74) || (n >= 78 && n <= 86) || (n >= 103 && n <= 132)) {
            return { code: 'AHE', title: 'Impero Austro-Ungarico — Galizia Orientale / Lwów Occupate dall’Impero Russo (31 Dic 1914)', openTarget: 'AHE' };
          }
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'GRE') {
        if (fidUpper === 'AL033' || fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Epiro del Nord (Gjirokastër / Korçë) Occupato dalla Grecia', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Presidio Italiano di Valona / Saseno (Ott–Dic 1914)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'TUR') {
        if (['EGSIN', 'EGSIN_EAST', 'EGJS', 'EGJS_EAST', 'EGJS_WEST_OIL'].includes(fidUpper)) {
          return { code: 'EGY', title: 'Sultanato d’Egitto — Sinai Orientale Ottomano (Pre-Suez Feb 1915)', openTarget: 'EGY' };
        }
        return null;
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Ferrovia Shandong (7 Nov 1914)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (18 Dic 1914 · Sultano Hussein Kamel)', openTarget: 'UK' };
      }
      if (code === 'NIC') {
        return { code: 'USA', title: 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)', openTarget: 'USA' };
      }
      if (
        code === 'HAI' || code === 'DOM' || code === 'BUL' || code === 'MNE' || code === 'ALB' || code === 'ROM' || code === 'POR' ||
        code === 'SER' || code === 'IRN' || code === 'AHE' ||
        code === 'HAIL' || code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'SPR' || code === 'MON' || code === 'BEIYANG' ||
        code === 'AFG' || code === 'PHL' || code === 'SIA' || code === 'LBR' || code === 'MEX' ||
        code === 'BRA' || code === 'BOL' || code === 'GTM' || code === 'CUB' || code === 'PAN' ||
        code === 'F_IND' || fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper === 'IQBA') {
          return { code: 'TUR', title: 'Impero Ottomano — Basra / Qurna Occupate da UK (Nov–Dic 1914)', openTarget: 'TUR' };
        }
        if (fidUpper === 'UK_SOUTHERN_CAMEROONS') {
          return { code: 'GER', title: 'Kamerun — Douala Occupata da UK (27 Set 1914 · Yaoundé/Garoua Ancora GER!)', openTarget: 'GER' };
        }
        if (fidUpper.includes('QATAR') || fidUpper === 'QA' || resNameLower.includes('qatar')) return null;
        if (fidUpper === 'HIST_XX_SIERRA_LEONE') return null;
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'MY03' || fidUpper.startsWith('MT') || fidUpper.startsWith('CY') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || fidUpper.includes('PANAMA_CANAL') || resNameLower.includes('alaska')) {
          return null;
        }
      }
      return null;
    }
    case 112: {
      // Scenario MAG 1915 (Step 112): NO Regno di Polonia, NO GRE_ND, NO KORCE_1916, NO HEJAZ, NO EMP_CHINA_1915,
      // Serbia & Montenegro 100% liberi, Bulgaria/Romania/Grecia/Portogallo/Haiti/DOM tutti neutrali,
      // Przemyśl/Lwów/Galizia RUS_EMP+AHE, Van RUS_EMP+TUR, Gallipoli TR222 co-flag UK,
      // SOLO Basra IQBA UK+TUR, Windhoek SAF_SWA SAF+GER, UK_SOUTHERN_CAMEROONS UK+GER!
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (31 Mag 1915)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente di Ypres/Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Mag 1915)', openTarget: 'LUX' };
        }
        return null;
      }
      if (code === 'RUS_EMP') {
        if (fidUpper === 'TRB21') {
          return { code: 'TUR', title: 'Impero Ottomano — Van Occupata dall’Impero Russo (~19 Mag 1915)', openTarget: 'TUR' };
        }
        if (fidUpper === 'PL822') {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Przemyśl Assediata (Ancora RUS fino al 3 Giu 1915!)', openTarget: 'AHE' };
        }
        if (fidUpper.startsWith('PL_KRESY_UKR_')) {
          const m = fidUpper.match(/^PL_KRESY_UKR_(\d+)_/);
          const n = m ? Number(m[1]) : 0;
          if ((n >= 50 && n <= 53) || (n >= 70 && n <= 74) || (n >= 78 && n <= 86) || (n >= 103 && n <= 132)) {
            return { code: 'AHE', title: 'Impero Austro-Ungarico — Galizia Orientale / Lwów Occupate dall’Impero Russo (31 Mag 1915)', openTarget: 'AHE' };
          }
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'GRE') {
        if (fidUpper === 'AL033' || fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Epiro del Nord (Gjirokastër / Korçë) Occupato dalla Grecia', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Presidio Militare Italiano di Valona / Fier', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'TUR') {
        if (fidUpper === 'TR222') {
          return { code: 'UK', title: 'Gallipoli — Teste di Ponte di Capo Helles & Anzac Cove (25 Apr 1915 · NO Suvla!)', openTarget: 'UK' };
        }
        if (['EGSIN', 'EGSIN_EAST', 'EGJS', 'EGJS_EAST', 'EGJS_WEST_OIL'].includes(fidUpper)) {
          return { code: 'EGY', title: 'Sultanato d’Egitto — Sinai Occupato dall’Impero Ottomano (Canale di Suez)', openTarget: 'EGY' };
        }
        return null;
      }
      if (code === 'SAF' && fidUpper === 'SAF_SWA') {
        return { code: 'GER', title: 'Africa del Sud-Ovest Tedesca — Windhoek Presa 12 Mag (Resa Finale Khorab 9 Lug!)', openTarget: 'GER' };
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (Ventuno Richieste 25 Mag)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Hussein Kamel)', openTarget: 'UK' };
      }
      if (code === 'NIC') {
        return { code: 'USA', title: 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)', openTarget: 'USA' };
      }
      if (
        code === 'HAI' || code === 'DOM' || code === 'BUL' || code === 'MNE' || code === 'ALB' || code === 'ROM' || code === 'POR' ||
        code === 'SER' || code === 'IRN' || code === 'AHE' ||
        code === 'HAIL' || code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'SPR' || code === 'MON' || code === 'BEIYANG' ||
        code === 'AFG' || code === 'PHL' || code === 'SIA' || code === 'LBR' || code === 'MEX' ||
        code === 'BRA' || code === 'BOL' || code === 'GTM' || code === 'CUB' || code === 'PAN' ||
        code === 'F_IND' || fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper === 'IQBA') {
          return { code: 'TUR', title: 'Impero Ottomano — Basra / Qurna / Shaiba Occupate da UK (Amara Ancora TUR!)', openTarget: 'TUR' };
        }
        if (fidUpper === 'UK_SOUTHERN_CAMEROONS') {
          return { code: 'GER', title: 'Kamerun — Fascia Costiera Douala Occupata da UK (Garoua Ancora GER!)', openTarget: 'GER' };
        }
        if (fidUpper.includes('QATAR') || fidUpper === 'QA' || resNameLower.includes('qatar')) return null;
        if (fidUpper === 'HIST_XX_SIERRA_LEONE') return null;
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'MY03' || fidUpper.startsWith('MT') || fidUpper.startsWith('CY') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || fidUpper.includes('PANAMA_CANAL') || resNameLower.includes('alaska')) {
          return null;
        }
      }
      return null;
    }
    case 111: {
      // Scenario DIC 1915 (Step 111): NO Regno di Polonia, NO GRE_ND, NO KORCE_1916, NO HEJAZ,
      // MNE & ALB indipendenti, Gorizia AHE, Strypa/Tarnopol RUS_EMP+AHE, Van RUS_EMP+TUR,
      // Capo Helles TR222 co-flag UK, Kut IQWA UK+TUR, Sinai TUR+EGY, SWA SAF+GER,
      // EGMT SENUSSI+EGY, EMP_CHINA_1915 (Yunnan co-flag BEIYANG_1912), HAI co-flag USA, DOM null!
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (31 Dic 1915)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Dic 1915)', openTarget: 'LUX' };
        }
        return null;
      }
      if (code === 'AHE') {
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica (Ott–Dic 1915)', openTarget: 'SER' };
        }
        return null;
      }
      if (code === 'RUS_EMP') {
        if (fidUpper === 'TRB21') {
          return { code: 'TUR', title: 'Impero Ottomano — Van Occupata dall’Impero Russo (Ago 1915)', openTarget: 'TUR' };
        }
        if (
          fidUpper.startsWith('PL_KRESY_UKR_70_') || fidUpper.startsWith('PL_KRESY_UKR_71_') ||
          fidUpper.startsWith('PL_KRESY_UKR_72_') || fidUpper.startsWith('PL_KRESY_UKR_73_') ||
          fidUpper.startsWith('PL_KRESY_UKR_74_') || fidUpper.startsWith('PL_KRESY_UKR_78_') ||
          fidUpper.startsWith('PL_KRESY_UKR_79_') || fidUpper.startsWith('PL_KRESY_UKR_80_') ||
          fidUpper.startsWith('PL_KRESY_UKR_81_') || fidUpper.startsWith('PL_KRESY_UKR_82_')
        ) {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Striscia Galiziana di Tarnopol / Strypa (31 Dic 1915)', openTarget: 'AHE' };
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'BUL') {
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || fidUpper.startsWith('MK')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia Occupati dalla Bulgaria (Ott–Dic 1915)', openTarget: 'SER' };
        }
        return null;
      }
      if (code === 'GRE') {
        if (fidUpper === 'AL033' || fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Epiro del Nord (Gjirokastër / Korçë) Occupato dalla Grecia', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Presidio Militare Italiano di Valona / Fier', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'TUR') {
        if (fidUpper === 'TR222') {
          return { code: 'UK', title: 'Gallipoli — Punta Meridionale di Capo Helles Ancora Occupata da UK/FRA (Evacuazione 8–9 Gen 1916!)', openTarget: 'UK' };
        }
        if (['EGSIN', 'EGSIN_EAST', 'EGJS', 'EGJS_EAST', 'EGJS_WEST_OIL'].includes(fidUpper)) {
          return { code: 'EGY', title: 'Sultanato d’Egitto — Sinai Occupato dall’Impero Ottomano (Fronte Canale di Suez)', openTarget: 'EGY' };
        }
        return null;
      }
      if (code === 'SAF' && fidUpper === 'SAF_SWA') {
        return { code: 'GER', title: 'Africa del Sud-Ovest Tedesca — Arresa il 9 Lug 1915 (Occupazione Sudafricana)', openTarget: 'GER' };
      }
      if (code === 'SENUSSI' && fidUpper === 'EGMT') {
        return { code: 'EGY', title: 'Sultanato d’Egitto — Sollum / Matruh Occupata dalla Rivolta Senussita (Nov 1915)', openTarget: 'EGY' };
      }
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_YUNNAN') {
          return { code: 'BEIYANG_1912', title: 'Guerra di Protezione Nazionale (Yunnan, 25 Dic 1915) — Bandiera Repubblicana a 5 Colori!', openTarget: 'BEIYANG_1912' };
        }
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Hussein Kamel)', openTarget: 'UK' };
      }
      if (code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'HAI'
            ? 'Stati Uniti — Occupazione Militare di Haiti (28 Lug 1915)'
            : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'DOM' || code === 'MNE' || code === 'ALB' || code === 'ROM' || code === 'POR' ||
        code === 'SER' || code === 'IRN' ||
        code === 'HAIL' || code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'SPR' || code === 'MON' ||
        code === 'AFG' || code === 'PHL' || code === 'SIA' || code === 'LBR' || code === 'MEX' ||
        code === 'BRA' || code === 'BOL' || code === 'GTM' || code === 'CUB' || code === 'PAN' ||
        code === 'F_IND' || fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (['IQBA', 'IQMA', 'IQDQ', 'IQMU', 'IQWA'].includes(fidUpper)) {
          return {
            code: 'TUR',
            title: fidUpper === 'IQWA'
              ? 'Impero Ottomano — Assedio di Kut-al-Amara (Dal 7 Dic 1915!)'
              : 'Impero Ottomano — Bassa Mesopotamia / Vilayet di Bassora Occupati da UK',
            openTarget: 'TUR',
          };
        }
        if (fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS') {
          return { code: 'GER', title: 'Kamerun — Settore Britannico Occupato (Pre-1916)', openTarget: 'GER' };
        }
        if (fidUpper.includes('QATAR') || fidUpper === 'QA' || resNameLower.includes('qatar')) return null;
        if (fidUpper === 'HIST_XX_SIERRA_LEONE') return null;
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'MY03' || fidUpper.startsWith('MT') || fidUpper.startsWith('CY') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      return null;
    }
    case 110: {
      // Scenario AGO 1916 (Step 110): Impero Russo (RUS_EMP), Verdun/Somme Pre-Alberich,
      // Romania (Brașov/Covasna ROM+AHE, Valacchia/Dobrugia/Cadrilater intatti!), NO Regno di Polonia (NO POL co-flag!),
      // Grecia unificata GRE Neutrale (NO GRE_ND, NO KORCE_1916!), Florina/Serres/Drama BUL+GRE, Kavala GRE,
      // Monastir BUL+SER, Albania sud GRE+ALB, Montenegro AHE+MNE_1910,
      // AOT 100% GER (NO Dar es Salaam UK!), Kamerun FRA/UK+GER, Ruanda/Burundi BEL+GER,
      // El Arish/Kut/Baghdad/Hamadan TUR, Qatar NO co-flag pre-3 nov 1916, DOM NO co-flag pre-29 nov 1916!
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (31 Ago 1916)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Ago 1916)', openTarget: 'LUX' };
        }
        return null;
      }
      if (code === 'AHE') {
        if (fidUpper === 'ME000') {
          return { code: 'MNE_1910', title: 'Regno del Montenegro — Occupato dall’Austria-Ungheria (Gen 1916)', openTarget: 'MNE_1910' };
        }
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('AL01') || fidUpper.startsWith('AL02') || fidUpper === 'AL031') {
          return { code: 'ALB', title: 'Principato d’Albania — Settore Centro-Settentrionale Occupato AHE', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'RUS_EMP') {
        if (['TR901', 'TR904', 'TR905', 'TR906', 'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24', 'TRB21', 'TRB22', 'TRB23'].includes(fidUpper)) {
          return { code: 'TUR', title: 'Impero Ottomano — Anatolia Orientale Occupata dall’Impero Russo (31 Ago 1916)', openTarget: 'TUR' };
        }
        if (
          fidUpper === 'RO215' ||
          fidUpper === 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' ||
          fidUpper.startsWith('PL_KRESY_UKR_50_') || fidUpper.startsWith('PL_KRESY_UKR_51_') ||
          fidUpper.startsWith('PL_KRESY_UKR_52_') || fidUpper.startsWith('PL_KRESY_UKR_53_') ||
          fidUpper.startsWith('PL_KRESY_UKR_70_') || fidUpper.startsWith('PL_KRESY_UKR_71_') ||
          fidUpper.startsWith('PL_KRESY_UKR_72_') || fidUpper.startsWith('PL_KRESY_UKR_73_') ||
          fidUpper.startsWith('PL_KRESY_UKR_74_') || fidUpper.startsWith('PL_KRESY_UKR_78_') ||
          fidUpper.startsWith('PL_KRESY_UKR_79_') || fidUpper.startsWith('PL_KRESY_UKR_80_') ||
          fidUpper.startsWith('PL_KRESY_UKR_81_') || fidUpper.startsWith('PL_KRESY_UKR_82_') ||
          fidUpper.startsWith('PL_KRESY_UKR_83_') || fidUpper.startsWith('PL_KRESY_UKR_85_') ||
          fidUpper.startsWith('PL_KRESY_UKR_86_') || fidUpper.startsWith('PL_KRESY_UKR_103_') ||
          fidUpper.startsWith('PL_KRESY_UKR_104_') || fidUpper.startsWith('PL_KRESY_UKR_105_') ||
          fidUpper.startsWith('PL_KRESY_UKR_106_') || fidUpper.startsWith('PL_KRESY_UKR_113_')
        ) {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Galizia Orientale / Bucovina Occupate dall’Impero Russo (Offensiva Brusilov 1916)', openTarget: 'AHE' };
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'ROM') {
        if (fidUpper === 'RO122' || fidUpper === 'RO123') {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Transilvania (Brașov / Covasna) Occupata dalla Romania (29 Ago 1916)', openTarget: 'AHE' };
        }
        return null;
      }
      if (code === 'BUL') {
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || fidUpper.startsWith('MK')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia (Incl. Monastir) Occupati dalla Bulgaria', openTarget: 'SER' };
        }
        if (fidUpper === 'EL533' || fidUpper === 'EL526' || fidUpper === 'EL514') {
          return { code: 'GRE', title: 'Regno di Grecia — Florina / Serres / Drama Occupate dalla Bulgaria (Ago 1916 · Kavala Ancora GRE!)', openTarget: 'GRE' };
        }
        return null;
      }
      if (code === 'GRE') {
        if (fidUpper === 'AL033' || fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Epiro del Nord (Gjirokastër / Korçë) Occupato dalla Grecia', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'TUR') {
        if (fidUpper === 'IRN_KMS' || fidUpper === 'IRN_KMS_WEST' || fidUpper === 'IRN_HAM') {
          return { code: 'IRN', title: 'Impero di Persia — Kermanshah / Hamadan Occupate dal XIII Corpo Ottomano (Ago 1916)', openTarget: 'IRN' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Presidio Militare Italiano di Valona / Fier', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'FRA') {
        if (fidUpper === 'AEF_CM') {
          return { code: 'GER', title: 'Kamerun — Occupazione Francese (Partizione Provvisoria Mar 1916)', openTarget: 'GER' };
        }
        return null;
      }
      if (code === 'BEL') {
        if (fidUpper === 'HIST_XX_RWANDA_BELGIUM' || fidUpper === 'HIST_XX_BURUNDI') {
          return { code: 'GER', title: 'Africa Orientale Tedesca — Ruanda-Urundi Occupato dal Belgio (Mag–Giu 1916)', openTarget: 'GER' };
        }
        return null;
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Hussein Kamel)', openTarget: 'UK' };
      }
      if (code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'HAI'
            ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934 · Neutrale al 31 Ago 1916!)'
            : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'DOM' || code === 'SER' ||
        code === 'HAIL' || code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'BEIYANG' || code === 'SPR' || code === 'MON' ||
        code === 'AFG' || code === 'PHL' || code === 'SIA' || code === 'LBR' || code === 'MEX' ||
        code === 'BRA' || code === 'BOL' || code === 'GTM' || code === 'CUB' || code === 'PAN' ||
        code === 'F_IND' || fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper === 'IQBA' || fidUpper === 'IQMA' || fidUpper === 'IQDQ' || fidUpper === 'IQMU') {
          return { code: 'TUR', title: 'Impero Ottomano — Bassa Mesopotamia / Vilayet di Bassora Occupati da UK', openTarget: 'TUR' };
        }
        if (fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS') {
          return { code: 'GER', title: 'Kamerun — Occupazione Britannica (Partizione Provvisoria Mar 1916)', openTarget: 'GER' };
        }
        if (fidUpper.includes('QATAR') || fidUpper === 'QA' || resNameLower.includes('qatar')) {
          return null; // Pre-Trattato Anglo-Qatariota del 3 Novembre 1916!
        }
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'MY03' || fidUpper.startsWith('MT') || fidUpper.startsWith('CY') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      return null;
    }
    case 109: {
      // Scenario DIC 1916 (Step 109): Impero Russo (RUS_EMP), Pre-Alberich, Romania (Brăila ROM, Dobrugia BUL),
      // Scisma Greco (GRE_ND vs GRE), Korçë (FRA+KORCE_1916), Bassora UK vs Kut/Baghdad/Gaza/Al-Wajh TUR,
      // Persia Occ. TUR+IRN, USVI DEN, DOM Gov. Mil. USA, Lettow-Vorbeck SE AOT GER.
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRE12_WWI_EAST', 'FRE23_WWI_EAST', 'FRE22_WWI_NE', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (Pre-Alberich · 31 Dic 1916)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Dic 1916)', openTarget: 'LUX' };
        }
        if (
          ['PL414', 'PL416', 'PL619', 'PL224', 'PL22B', 'PL841', 'PL842', 'PL843', 'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926', 'LT_DZUKIJA_PL_DRUSKININKAI'].includes(fidUpper) ||
          fidUpper.startsWith('PL71')
        ) {
          return { code: 'POL', title: 'Regno di Polonia — Occupazione Tedesca (Atto del 5 Novembre 1916)', openTarget: 'POL' };
        }
        if (fidUpper === 'RO222' || fidUpper.startsWith('RO31') || fidUpper.startsWith('RO32') || fidUpper.startsWith('RO41')) {
          return { code: 'ROM', title: 'Regno di Romania — Valacchia / Oltenia Occupate (Bucarest 6 Dic · Brăila Ancora ROM!)', openTarget: 'ROM' };
        }
        return null;
      }
      if (code === 'AHE') {
        if (['PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722'].includes(fidUpper)) {
          return { code: 'POL', title: 'Regno di Polonia — Governatorato Austro-Ungarico di Lublino / Kielce', openTarget: 'POL' };
        }
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('AL01') || fidUpper.startsWith('AL02') || fidUpper === 'AL031') {
          return { code: 'ALB', title: 'Principato d’Albania — Settore Centro-Settentrionale Occupato AHE', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'RUS_EMP') {
        if (['TR901', 'TR904', 'TR905', 'TR906', 'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24', 'TRB21', 'TRB22', 'TRB23'].includes(fidUpper)) {
          return { code: 'TUR', title: 'Impero Ottomano — Anatolia Orientale Occupata dall’Impero Russo (31 Dic 1916)', openTarget: 'TUR' };
        }
        if (
          fidUpper === 'RO215' ||
          fidUpper === 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' ||
          fidUpper.startsWith('PL_KRESY_UKR_50_') || fidUpper.startsWith('PL_KRESY_UKR_51_') ||
          fidUpper.startsWith('PL_KRESY_UKR_52_') || fidUpper.startsWith('PL_KRESY_UKR_53_') ||
          fidUpper.startsWith('PL_KRESY_UKR_70_') || fidUpper.startsWith('PL_KRESY_UKR_71_') ||
          fidUpper.startsWith('PL_KRESY_UKR_72_') || fidUpper.startsWith('PL_KRESY_UKR_73_') ||
          fidUpper.startsWith('PL_KRESY_UKR_74_') || fidUpper.startsWith('PL_KRESY_UKR_78_') ||
          fidUpper.startsWith('PL_KRESY_UKR_79_') || fidUpper.startsWith('PL_KRESY_UKR_80_') ||
          fidUpper.startsWith('PL_KRESY_UKR_81_') || fidUpper.startsWith('PL_KRESY_UKR_82_') ||
          fidUpper.startsWith('PL_KRESY_UKR_83_') || fidUpper.startsWith('PL_KRESY_UKR_85_') ||
          fidUpper.startsWith('PL_KRESY_UKR_86_') || fidUpper.startsWith('PL_KRESY_UKR_103_') ||
          fidUpper.startsWith('PL_KRESY_UKR_104_') || fidUpper.startsWith('PL_KRESY_UKR_105_') ||
          fidUpper.startsWith('PL_KRESY_UKR_106_') || fidUpper.startsWith('PL_KRESY_UKR_113_')
        ) {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Galizia Orientale / Bucovina Occupate dall’Impero Russo (Linea Brusilov 1916)', openTarget: 'AHE' };
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_EMP', title: 'Impero Russo — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_EMP' };
      }
      if (code === 'BUL') {
        if (fidUpper === 'RO223' || fidUpper === 'RO225') {
          return { code: 'ROM', title: 'Regno di Romania — Dobrugia Occupata dalla Bulgaria (Constanța / Tulcea 22 Dic 1916)', openTarget: 'ROM' };
        }
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || (fidUpper.startsWith('MK') && fidUpper !== 'MK005')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia Occupati dalla Bulgaria', openTarget: 'SER' };
        }
        if (fidUpper === 'EL514' || fidUpper === 'EL515' || fidUpper === 'EL526') {
          return { code: 'GRE', title: 'Regno di Grecia — Macedonia Orientale (Drama/Kavala/Serres) Occupata dalla Bulgaria', openTarget: 'GRE' };
        }
        return null;
      }
      if (code === 'TUR') {
        if (fidUpper === 'IRN_KMS' || fidUpper === 'IRN_KMS_WEST' || fidUpper === 'IRN_HAM') {
          return { code: 'IRN', title: 'Impero di Persia — Kermanshah / Hamadan Occupate dal XIII Corpo Ottomano (1916)', openTarget: 'IRN' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL033' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Presidio Militare Italiano di Valona', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'FRA') {
        if (fidUpper === 'AL034') {
          return { code: 'KORCE_1916', title: 'Repubblica Autonoma Albanese di Korçë (10 Dic 1916 — Protettorato Francese)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Hussein Kamel)', openTarget: 'UK' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Governo Militare della Repubblica Dominicana (29 Nov 1916)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934 · Neutrale al 31 Dic 1916!)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'GRE_ND' || code === 'GRE' || code === 'ROM' || code === 'SER' ||
        code === 'HAIL' || code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'BEIYANG' || code === 'SPR' || code === 'MON' ||
        code === 'AFG' || code === 'PHL' || code === 'SIA' || code === 'LBR' ||
        code === 'BRA' || code === 'BOL' || code === 'GTM' || code === 'CUB' || code === 'PAN' ||
        code === 'F_IND' || fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF') {
          return { code: 'GER', title: 'Africa Orientale Tedesca — Centro-Nord e Ferrovia Centrale Occupati da UK', openTarget: 'GER' };
        }
        if (fidUpper === 'IQBA' || fidUpper === 'IQMA' || fidUpper === 'IQDQ' || fidUpper === 'IQMU') {
          return { code: 'TUR', title: 'Impero Ottomano — Bassa Mesopotamia / Vilayet di Bassora Occupati da UK', openTarget: 'TUR' };
        }
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' || fidUpper.startsWith('MT') || fidUpper.startsWith('CY') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'DEN' && fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS') {
        return null;
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 108: {
      // Scenario APR 1917 (Step 108): Rivoluzione di Febbraio (RUS_PROV), Alberich/Hindenburg, Isonzo (Gorizia ITA!),
      // Riga/Tarnopol/Bucovina RUS_PROV, Scisma Greco (GRE_ND vs GRE), Baghdad/Samarra UK, Lettow-Vorbeck SE AOT GER.
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (Linea Hindenburg · 30 Apr 1917)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (30 Apr 1917)', openTarget: 'LUX' };
        }
        if (
          ['PL414', 'PL416', 'PL619', 'PL224', 'PL22B', 'PL841', 'PL842', 'PL843', 'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926', 'LT_DZUKIJA_PL_DRUSKININKAI'].includes(fidUpper) ||
          fidUpper.startsWith('PL71')
        ) {
          return { code: 'POL', title: 'Regno di Polonia — Occupazione Tedesca (Consiglio Provvisorio di Stato Gen 1917)', openTarget: 'POL' };
        }
        if (fidUpper === 'RO223' || fidUpper === 'RO225') {
          return { code: 'ROM', title: 'Regno di Romania — Dobrugia Settentrionale Occupata (Linea del Siret)', openTarget: 'ROM' };
        }
        if (['RO221', 'RO222'].includes(fidUpper) || fidUpper.startsWith('RO31') || fidUpper.startsWith('RO32') || fidUpper.startsWith('RO41')) {
          return { code: 'ROM', title: 'Regno di Romania — Valacchia / Oltenia Occupate (Brăila 5 Gen · Governo a Iași)', openTarget: 'ROM' };
        }
        return null;
      }
      if (code === 'AHE') {
        if (['PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722'].includes(fidUpper)) {
          return { code: 'POL', title: 'Regno di Polonia — Governatorato Austro-Ungarico di Lublino / Kielce', openTarget: 'POL' };
        }
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('AL01') || fidUpper.startsWith('AL02') || fidUpper === 'AL031') {
          return { code: 'ALB', title: 'Principato d’Albania — Settore Centro-Settentrionale Occupato AHE', openTarget: 'ALB' };
        }
        return null; // ZERO co-flag ITA su Friuli/Belluno/Gorizia/Piave: sono tutte ITA!
      }
      if (code === 'RUS_PROV') {
        if (['TR901', 'TR904', 'TR905', 'TR906', 'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRA22', 'TRA23', 'TRA24', 'TRB21', 'TRB22', 'TRB23'].includes(fidUpper)) {
          return { code: 'TUR', title: 'Impero Ottomano — Anatolia Orientale Occupata dalla Russia (Ozakom · 30 Apr 1917)', openTarget: 'TUR' };
        }
        if (
          fidUpper === 'RO215' ||
          fidUpper === 'SOV_ADM1_UKR_89_CHERNIVTSI_OBLAST' ||
          fidUpper.startsWith('PL_KRESY_UKR_50_') || fidUpper.startsWith('PL_KRESY_UKR_51_') ||
          fidUpper.startsWith('PL_KRESY_UKR_52_') || fidUpper.startsWith('PL_KRESY_UKR_53_') ||
          fidUpper.startsWith('PL_KRESY_UKR_70_') || fidUpper.startsWith('PL_KRESY_UKR_71_') ||
          fidUpper.startsWith('PL_KRESY_UKR_72_') || fidUpper.startsWith('PL_KRESY_UKR_73_') ||
          fidUpper.startsWith('PL_KRESY_UKR_74_') || fidUpper.startsWith('PL_KRESY_UKR_78_') ||
          fidUpper.startsWith('PL_KRESY_UKR_79_') || fidUpper.startsWith('PL_KRESY_UKR_80_') ||
          fidUpper.startsWith('PL_KRESY_UKR_81_') || fidUpper.startsWith('PL_KRESY_UKR_82_') ||
          fidUpper.startsWith('PL_KRESY_UKR_83_') || fidUpper.startsWith('PL_KRESY_UKR_85_') ||
          fidUpper.startsWith('PL_KRESY_UKR_86_') || fidUpper.startsWith('PL_KRESY_UKR_103_') ||
          fidUpper.startsWith('PL_KRESY_UKR_104_') || fidUpper.startsWith('PL_KRESY_UKR_105_') ||
          fidUpper.startsWith('PL_KRESY_UKR_106_') || fidUpper.startsWith('PL_KRESY_UKR_113_')
        ) {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Galizia Orientale / Bucovina Occupate dalla Russia (Linea Brusilov 1916)', openTarget: 'AHE' };
        }
        return null;
      }
      if (code === 'BUKHARA_EMIR' || code === 'KHIVA') {
        return { code: 'RUS_PROV', title: 'Russia (Governo Provvisorio) — Protettorato Imperiale in Asia Centrale', openTarget: 'RUS_PROV' };
      }
      if (code === 'BUL') {
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || (fidUpper.startsWith('MK') && fidUpper !== 'MK005')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia Occupati dalla Bulgaria', openTarget: 'SER' };
        }
        if (fidUpper === 'EL514' || fidUpper === 'EL515' || fidUpper === 'EL526') {
          return { code: 'GRE', title: 'Regno di Grecia — Macedonia Orientale (Drama/Kavala/Serres) Occupata dalla Bulgaria', openTarget: 'GRE' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL033' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Presidio Militare Italiano (Valona · Pre-Protettorato 3 Giu 1917)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'FRA') {
        if (fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Repubblica di Korçë Presidiata dalla Francia', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Hussein Kamel)', openTarget: 'UK' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934 · Neutrale al 30 Apr 1917!)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925 · Neutrale al 30 Apr 1917!)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'GRE_ND' || code === 'GRE' || code === 'TUR' || code === 'ROM' || code === 'SER' ||
        code === 'HAIL' || code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'BEIYANG' || code === 'SPR' || code === 'MON' ||
        code === 'AFG' || code === 'PHL' || code === 'SIA' || code === 'LBR' ||
        code === 'BRA' || code === 'BOL' || code === 'GTM' || code === 'CUB' || code === 'PAN' ||
        code === 'F_IND' || fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF') {
          return { code: 'GER', title: 'Africa Orientale Tedesca — Centro-Nord e Ferrovia Centrale Occupati da UK', openTarget: 'GER' };
        }
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' || fidUpper.startsWith('IQ') || fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') || fidUpper.startsWith('PAL_') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 107: {
      // Scenario DIC 1917 (Step 107): Rivoluzione d'Ottobre (Pietrogrado), Armistizi Brest-Litovsk/Focșani/Erzincan,
      // Caporetto/Piave, Passchendaele/Cambrai (pre-Michael!), Finlandia unita, UNR/Moldavia autonome (NO co-flag GER/ROM!),
      // Crimea PR, Alash, Kokand, TCDF (Anatolia orientale ancora presidiata — co-flag TUR, ZERO SOV a Baku!).
      if (code === 'GER') {
        if (['FRE11', 'FRE21', 'FRF21', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (Pre-Michael · 31 Dic 1917)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('BE') && fidUpper !== 'BE336' && !['BE252', 'BE253', 'BE258'].includes(fidUpper)) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Dic 1917)', openTarget: 'LUX' };
        }
        if (
          ['PL414', 'PL416', 'PL619', 'PL224', 'PL22B', 'PL841', 'PL842', 'PL843', 'PL911', 'PL912', 'PL913', 'PL921', 'PL922', 'PL923', 'PL924', 'PL925', 'PL926', 'LT_DZUKIJA_PL_DRUSKININKAI'].includes(fidUpper) ||
          fidUpper.startsWith('PL71')
        ) {
          return { code: 'POL', title: 'Consiglio di Reggenza Polacco — Occupazione Tedesca (Pre-Indipendenza Nov 1918)', openTarget: 'POL' };
        }
        if (fidUpper === 'RO223' || fidUpper === 'RO225') {
          return { code: 'ROM', title: 'Regno di Romania — Dobrugia Settentrionale Occupata (Armistizio di Focșani 9 Dic)', openTarget: 'ROM' };
        }
        if (['RO221', 'RO222'].includes(fidUpper) || fidUpper.startsWith('RO31') || fidUpper.startsWith('RO32') || fidUpper.startsWith('RO41')) {
          return { code: 'ROM', title: 'Regno di Romania — Valacchia Occupata (Governo a Iași)', openTarget: 'ROM' };
        }
        return null; // ZERO co-flag EST / LIT_VYTIS / BLR_BNR / FIN al 31 dic 1917!
      }
      if (code === 'AHE') {
        if (['PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722'].includes(fidUpper)) {
          return { code: 'POL', title: 'Regno di Polonia — Governatorato Austro-Ungarico di Lublino / Kielce', openTarget: 'POL' };
        }
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('AL01') || fidUpper.startsWith('AL02') || fidUpper === 'AL031') {
          return { code: 'ALB', title: 'Principato d’Albania — Settore Centro-Settentrionale Occupato AHE', openTarget: 'ALB' };
        }
        if (['ITH32_WWI_NORTH', 'ITH33', 'ITH34_WWI_EAST', 'ITH35_WWI_EAST', 'ITH41', 'ITH42'].includes(fidUpper)) {
          return { code: 'ITA', title: 'Regno d’Italia — Altopiano di Asiago Nord, Sinistra Piave, Belluno e Friuli Occupati (Caporetto)', openTarget: 'ITA' };
        }
        return null;
      }
      if (code === 'TCDF') {
        if (['TR901', 'TR904', 'TR906', 'TRA11', 'TRA12', 'TRA13', 'TRA21', 'TRB21', 'TRB22', 'TRB23'].includes(fidUpper)) {
          return { code: 'TUR', title: 'Impero Ottomano — Anatolia Orientale Occupata (Armistizio di Erzincan, 18 Dic 1917)', openTarget: 'TUR' };
        }
        return null; // ZERO co-flag SOV a Baku (Giornate di Marzo solo 30 mar 1918)!
      }
      if (code === 'BUL') {
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || (fidUpper.startsWith('MK') && fidUpper !== 'MK005')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia Occupati dalla Bulgaria', openTarget: 'SER' };
        }
        if (fidUpper === 'EL514' || fidUpper === 'EL515' || fidUpper === 'EL526') {
          return { code: 'GRE', title: 'Regno di Grecia — Macedonia Orientale (Drama/Kavala/Serres) Occupata dalla Bulgaria', openTarget: 'GRE' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL033' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Protettorato Italiano (Argirocastro 3 Giu 1917 / Valona)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'FRA') {
        if (fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Repubblica di Korçë Presidiata dalla Francia', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Fu’ad I)', openTarget: 'UK' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934 · Neutrale al 31 Dic 1917!)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925 · Neutrale al 31 Dic 1917!)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'UKR_UNR' || code === 'MDA_DR' || code === 'SOV' || code === 'FIN' ||
        code === 'CRIMEA_PR' || code === 'ALASH' || code === 'KOKAND' ||
        code === 'RUS_WHITE' || code === 'TUR' || code === 'ROM' || code === 'SER' ||
        code === 'BUKHARA_EMIR' || code === 'KHIVA' || code === 'HAIL' ||
        code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'GRE' || code === 'CHI' || code === 'BEIYANG' ||
        code === 'SPR' || code === 'MON' || code === 'AFG' || code === 'PHL' ||
        code === 'SIA' || code === 'LBR' || code === 'BRA' || code === 'F_IND' ||
        fidUpper.startsWith('VN')
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
          fidUpper === 'TZ_WWI_SE_LETTOW' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' || fidUpper.startsWith('IQ') || fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') || fidUpper.startsWith('PAL_') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 106: {
      // Scenario MAR 1918 (Step 106): Brest-Litovsk, Buftea, Operazione Michael, Guerra Civile Finlandese,
      // UNR (Rada Centrale), RDM (Moldavia pre-unione 9 apr), Faustschlag GER, Sejm Transcaucasico & Giornate di Marzo a Baku.
      if (code === 'GER') {
        if (['FRE11', 'FRE12_WWI_EAST', 'FRE21', 'FRE22_WWI_NE', 'FRE23_WWI_EAST', 'FRF21', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (Operazione Michael · 31 Mar 1918)', openTarget: 'FRA' };
        }
        if (
          fidUpper.startsWith('BE') &&
          fidUpper !== 'BE336' &&
          !['BE252', 'BE253', 'BE258'].includes(fidUpper)
        ) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Mar 1918)', openTarget: 'LUX' };
        }
        if (fidUpper === 'FI200') {
          return { code: 'FIN', title: 'Isole Åland — Presidio Militare Tedesco (5 Mar 1918 · Pre-Sbarco a Hanko 3 Apr!)', openTarget: 'FIN' };
        }
        if (fidUpper.startsWith('EE')) {
          return { code: 'EST', title: 'Repubblica d’Estonia — Proclamata il 24 Feb (Occupazione Tedesca dal 25 Feb 1918)', openTarget: 'EST' };
        }
        if (fidUpper.startsWith('LT')) {
          return { code: 'LIT_VYTIS', title: 'Lituania — Insegna Transitoria Vytis (Procl. 16 Feb · Ober Ost · Pre-Tricolore 25 Apr)', openTarget: 'LIT' };
        }
        if (
          fidUpper.startsWith('PL_KRESY_BLR_') ||
          ['SOV_ADM1_BLR_100_GOMEL', 'SOV_ADM1_BLR_102_MOGILEV', 'SOV_ADM1_BLR_103_MINSK', 'SOV_BYAHOML_BSSR'].includes(fidUpper)
        ) {
          return { code: 'BLR_BNR', title: 'Repubblica Popolare Bielorussa (BNR) — Proclamata il 25 Mar sotto Occupazione Tedesca', openTarget: 'BLR' };
        }
        if (
          ['PL414', 'PL416', 'PL619', 'PL224', 'PL22B', 'PL841', 'PL842', 'PL843', 'LT_DZUKIJA_PL_DRUSKININKAI'].includes(fidUpper) ||
          fidUpper.startsWith('PL71') ||
          fidUpper.startsWith('PL91') ||
          fidUpper.startsWith('PL92')
        ) {
          return { code: 'POL', title: 'Consiglio di Reggenza Polacco — Tutela Tedesca (Pre-Indipendenza Nov 1918)', openTarget: 'POL' };
        }
        if (fidUpper === 'RO223' || fidUpper === 'RO225') {
          return { code: 'ROM', title: 'Regno di Romania — Dobrugia Settentrionale (Trattato Preliminare di Buftea, 5 Mar 1918)', openTarget: 'ROM' };
        }
        if (
          ['RO221', 'RO222'].includes(fidUpper) ||
          fidUpper.startsWith('RO31') ||
          fidUpper.startsWith('RO32') ||
          fidUpper.startsWith('RO41')
        ) {
          return { code: 'ROM', title: 'Regno di Romania — Valacchia Occupata (Governo a Iași)', openTarget: 'ROM' };
        }
        return null;
      }
      if (code === 'AHE') {
        if (['PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722'].includes(fidUpper)) {
          return { code: 'POL', title: 'Regno di Polonia — Governatorato Austro-Ungarico di Lublino / Kielce', openTarget: 'POL' };
        }
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica (1915–1918)', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('AL01') || fidUpper.startsWith('AL02') || fidUpper === 'AL031') {
          return { code: 'ALB', title: 'Principato d’Albania — Settore Centro-Settentrionale Occupato AHE', openTarget: 'ALB' };
        }
        if (['ITH32_WWI_NORTH', 'ITH33', 'ITH34_WWI_EAST', 'ITH35_WWI_EAST', 'ITH41', 'ITH42'].includes(fidUpper)) {
          return { code: 'ITA', title: 'Regno d’Italia — Altopiano di Asiago Nord, Sinistra Piave, Belluno e Friuli Occupati (Linea del Piave)', openTarget: 'ITA' };
        }
        return null;
      }
      if (code === 'UKR_UNR') {
        if (
          ['SOV_ADM1_UKR_80_KHERSON_OBLAST', 'SOV_ADM1_UKR_90_MYKOLAIV_OBLAST', 'SOV_ADM1_UKR_92_VINNYTSIA_OBLAST', 'SOV_ADM1_UKR_93_KHMELNYTSKYI_OBLAST', 'SOV_MASSR_310_TRANSNISTRIA'].includes(fidUpper) ||
          /^SOV_ADM1_UKR_(17[89]|18\d|19[0-5])_/.test(fidUpper)
        ) {
          return { code: 'AHE', title: 'Impero Austro-Ungarico — Zona d’Occupazione Meridionale in Ucraina (Odessa 12–13 Mar · Co-flag AHE)', openTarget: 'AHE' };
        }
        return { code: 'GER', title: 'Impero Tedesco — Presidio Militare a Sostegno della Rada Centrale UNR (Kiev 1–2 Mar · NO Etmanato!)', openTarget: 'GER' };
      }
      if (code === 'MDA_DR') {
        return { code: 'ROM', title: 'Regno di Romania — Truppe Romene Presenti da Gennaio (Unione Solo il 9 Apr 1918 N.S.!)', openTarget: 'ROM' };
      }
      if (code === 'TCDF') {
        if (fidUpper === 'SOV_ADM1_AZE_129_CONTIGUOUS_AZERBAIJAN') {
          return { code: 'SOV', title: 'Soviet di Baku / Dashnak — Giornate di Marzo in Corso (30 Mar – 2 Apr 1918 · NO Comune Formale 25 Apr)', openTarget: 'SOV' };
        }
        return null;
      }
      if (code === 'SOV') {
        if (fidUpper.startsWith('SOV_NW_RUS_') || fidUpper === 'FIN_HIST_262_PETSAMO_DISTRICT' || fidUpper === 'FIN_HIST_262_KALASTAJASAARENTO') {
          return { code: 'UK', title: 'Regno Unito — Primi Royal Marines a Murmansk (6 Mar 1918 · Accordo col Soviet Locale)', openTarget: 'UK' };
        }
        return null;
      }
      if (code === 'BUL') {
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || (fidUpper.startsWith('MK') && fidUpper !== 'MK005')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia Occupati dalla Bulgaria', openTarget: 'SER' };
        }
        if (fidUpper === 'EL514' || fidUpper === 'EL515' || fidUpper === 'EL526') {
          return { code: 'GRE', title: 'Regno di Grecia — Macedonia Orientale (Drama/Kavala/Serres) Occupata dalla Bulgaria', openTarget: 'GRE' };
        }
        return null;
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL033' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Valona & Settore Meridionale Occupato dall’Italia (31 Mar 1918)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'FRA') {
        if (fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Repubblica di Korçë Presidiata dalla Francia (1916–1920)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'F_IND' || fidUpper.startsWith('VN')) return null;
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Fu’ad I)', openTarget: 'UK' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934 · Neutrale al 31 Mar 1918!)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925 · Neutrale al 31 Mar 1918!)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'FIN' || code === 'FIN_RED' || code === 'RUS_WHITE' ||
        code === 'TUR' || code === 'ROM' || code === 'SER' ||
        code === 'BUKHARA_EMIR' || code === 'KHIVA' || code === 'HAIL' ||
        code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'GRE' || code === 'CHI' ||
        code === 'SPR' || code === 'MON' || code === 'AFG' || code === 'PHL'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' || fidUpper.startsWith('IQ') || fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') || fidUpper.startsWith('PAL_') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 105: {
      // Scenario LUG 1918 (Step 105): picco Imperi Centrali (Marna/Piave/Bucarest/Poti/Batum), Guerra Civile Russa
      // (Komuch/Ekaterinburg/Stavropol'/Murmansk/Transcaspia; Arkhangelsk/Kazan'/Perm'/Ekaterinodar ancora SOV;
      // NO JAP in Siberia fino ad ago!), Baku Comune al collasso (Ganja AZE_1918_JUN + TUR, NO UK!),
      // Medio Oriente pre-Megiddo (Siria/Libano/Transgiordania/Palestina N./Mosul+Kirkuk/Yemen N. TUR).
      if (code === 'GER') {
        if (['FRE11', 'FRE12_WWI_EAST', 'FRE21', 'FRE21_WWI_SOUTH', 'FRE22_WWI_NE', 'FRE23_WWI_EAST', 'FRF21', 'FRF23_WWI_NORTH', 'FRF31_WWI_NORTH', 'FRF32_WWI_NE'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Territori Nord-Orientali Occupati dalla Germania (Pre-Amiens/Soissons · 31 Lug 1918)', openTarget: 'FRA' };
        }
        if (
          fidUpper.startsWith('BE') &&
          fidUpper !== 'BE336' &&
          !['BE252', 'BE253', 'BE258'].includes(fidUpper)
        ) {
          return { code: 'BEL', title: 'Regno del Belgio — Occupato dalla Germania (Solo Saliente dell’Yser Libero!)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Occupato dalla Germania (31 Lug 1918)', openTarget: 'LUX' };
        }
        if (
          ['PL414', 'PL416', 'PL619', 'PL224', 'PL22B', 'PL841', 'PL842', 'PL843'].includes(fidUpper) ||
          fidUpper.startsWith('PL71') ||
          fidUpper.startsWith('PL91') ||
          fidUpper.startsWith('PL92')
        ) {
          return { code: 'POL', title: 'Consiglio di Reggenza Polacco — Tutela Tedesca (Pre-Indipendenza Nov 1918)', openTarget: 'POL' };
        }
        if (fidUpper.startsWith('LT')) {
          return { code: 'LIT', title: 'Lituania — Ober Ost Tedesco (Offerta Corona a Mindaugas II, 11 Lug 1918)', openTarget: 'LIT' };
        }
        if (fidUpper === 'RO223' || fidUpper === 'RO225') {
          return { code: 'ROM', title: 'Regno di Romania / Condominio Imperi Centrali — Dobrugia Settentrionale (Trattato di Bucarest, 7 Mag 1918)', openTarget: 'ROM' };
        }
        if (
          ['RO221', 'RO222'].includes(fidUpper) ||
          fidUpper.startsWith('RO31') ||
          fidUpper.startsWith('RO32') ||
          fidUpper.startsWith('RO41')
        ) {
          return { code: 'ROM', title: 'Regno di Romania — Valacchia Occupata (Governo a Iași)', openTarget: 'ROM' };
        }
        return null;
      }
      if (code === 'AHE') {
        if (['PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722'].includes(fidUpper)) {
          return { code: 'POL', title: 'Regno di Polonia — Governatorato Austro-Ungarico di Lublino / Kielce', openTarget: 'POL' };
        }
        if (fidUpper === 'RS110' || fidUpper.startsWith('RS21')) {
          return { code: 'SER', title: 'Regno di Serbia — Territori sotto Occupazione Austro-Ungarica (1915–1918)', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('AL01') || fidUpper.startsWith('AL02') || fidUpper === 'AL031') {
          return { code: 'ALB', title: 'Principato d’Albania — Settore Centro-Settentrionale Occupato AHE', openTarget: 'ALB' };
        }
        if (['ITH32_WWI_NORTH', 'ITH33', 'ITH34_WWI_EAST', 'ITH35_WWI_EAST', 'ITH41', 'ITH42'].includes(fidUpper)) {
          return { code: 'ITA', title: 'Regno d’Italia — Altopiano di Asiago Nord, Sinistra Piave, Belluno e Friuli Occupati (Post-Solstizio)', openTarget: 'ITA' };
        }
        return null;
      }
      if (code === 'BUL') {
        if (fidUpper.startsWith('RS22') || fidUpper === 'YUG_HIST_KOSOVO' || (fidUpper.startsWith('MK') && fidUpper !== 'MK005')) {
          return { code: 'SER', title: 'Regno di Serbia — Morava, Kosovo & Macedonia Occupati dalla Bulgaria (Pre-Vardar Set 1918)', openTarget: 'SER' };
        }
        if (fidUpper === 'EL514' || fidUpper === 'EL515' || fidUpper === 'EL526') {
          return { code: 'GRE', title: 'Regno di Grecia — Macedonia Orientale (Drama/Kavala/Serres) Occupata dalla Bulgaria', openTarget: 'GRE' };
        }
        return null; // EL511..513 Tracia Occ. e BG325/BG332 Cadrilater: BUL senza co-flag!
      }
      if (code === 'ITA') {
        if (fidUpper === 'AL032' || fidUpper === 'AL033' || fidUpper === 'AL035') {
          return { code: 'ALB', title: 'Principato d’Albania — Valona & Settore Meridionale Occupato dall’Italia (31 Lug 1918)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'FRA') {
        if (fidUpper === 'AL034') {
          return { code: 'ALB', title: 'Principato d’Albania — Repubblica di Korçë Presidiata dalla Francia (1916–1920)', openTarget: 'ALB' };
        }
        return null;
      }
      if (code === 'UKR_HETMAN') {
        return { code: 'GER', title: 'Impero Tedesco — Presidio Militare a Sostegno dell’Etmanato di Skoropadskyi (29 Apr 1918)', openTarget: 'GER' };
      }
      if (code === 'DON_REP') {
        return { code: 'GER', title: 'Impero Tedesco — Occupazione di Rostov (8 Mag) & Sostegno alla Repubblica del Don (Krasnov)', openTarget: 'GER' };
      }
      if (code === 'GEO_DR') {
        return { code: 'GER', title: 'Impero Tedesco — Tutela Militare in Georgia (Trattato di Poti, 28 Mag 1918)', openTarget: 'GER' };
      }
      if (code === 'AZE_DR') {
        return { code: 'TUR', title: 'Impero Ottomano — Esercito Islamico a Ganja (NO UK a Baku fino al 4 Ago 1918!)', openTarget: 'TUR' };
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'TUR') {
        return null; // Costantinopoli, Siria, Libano, Transgiordania, Palestina N., Mosul/Kirkuk, Batum/Kars/Nakhchivan, Yemen N.: ZERO occupazione alleata!
      }
      if (code === 'RUS_WHITE') {
        if (fidUpper.startsWith('SOV_NW_RUS_') || fidUpper === 'FIN_HIST_262_PETSAMO_DISTRICT') {
          return { code: 'UK', title: 'Regno Unito (con FRA/USA) — Sbarco Alleato a Murmansk / Kola (Giu–Lug 1918 · Arkhangelsk Ancora SOV!)', openTarget: 'UK' };
        }
        return null; // NO JAP/USA massiccio in Siberia fino ad ago 1918!
      }
      if (code === 'F_IND' || fidUpper.startsWith('VN')) return null;
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Fu’ad I)', openTarget: 'UK' };
      }
      if (code === 'FIN' && fidUpper === 'FI200') {
        return { code: 'SWE', title: 'Regno di Svezia — Isole Åland Contese (1918–1921)', openTarget: 'SWE' };
      }
      if (code === 'DEN' && (fidUpper === 'IS001' || fidUpper === 'IS002')) {
        return null;
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934 · Guerra a GER 12 Lug 1918)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925 · Guerra a GER 8 Mag 1918)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'SOV' || code === 'SER' || code === 'ARM_DR' ||
        code === 'BUKHARA_EMIR' || code === 'KHIVA' || code === 'HAIL' ||
        code === 'ASIR' || code === 'SAU' || code === 'SENUSSI' ||
        code === 'NEP' || code === 'GRE' || code === 'CHI' ||
        code === 'SPR' || code === 'MON' || code === 'AFG' || code === 'ROM'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' || fidUpper.startsWith('IQ') || fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') || fidUpper.startsWith('PAL_') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'PHL') return null;
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 104: {
      // Scenario OTT 1918 (Step 104): WWI ancora in corso! Salonicco & Mudros firmati, NO Compiègne / NO Villa Giusti!
      // Ober Ost GER su Belgio (tranne costa liberata BE251..258), Lussemburgo, Polonia Congresso, Baltici, Valacchia.
      // Baku AZE_1918_JUN rossa + co-flag TUR (NO UK!), Georgia + GER (NO UK!), Costantinopoli/Mosul/Batum senza co-flag Alleati!
      if (code === 'GER') {
        if (fidUpper === 'FRF21' || fidUpper === 'FRF31_WWI_NORTH') {
          return { code: 'FRA', title: 'Francia — Ardennes Ancora Occupate dalla Germania (31 Ott 1918)', openTarget: 'FRA' };
        }
        if (
          fidUpper.startsWith('BE') &&
          fidUpper !== 'BE336' &&
          !['BE251', 'BE252', 'BE253', 'BE254', 'BE255', 'BE256', 'BE257', 'BE258'].includes(fidUpper)
        ) {
          return { code: 'BEL', title: 'Regno del Belgio — Ancora Occupato dalla Germania (Pre-Nov 1918)', openTarget: 'BEL' };
        }
        if (fidUpper === 'LU000') {
          return { code: 'LUX', title: 'Granducato del Lussemburgo — Ancora Occupato dalla Germania (31 Ott 1918)', openTarget: 'LUX' };
        }
        if (
          ['PL414', 'PL416', 'PL619', 'PL224', 'PL22B'].includes(fidUpper) ||
          fidUpper.startsWith('PL71') ||
          fidUpper.startsWith('PL84') ||
          fidUpper.startsWith('PL91') ||
          fidUpper.startsWith('PL92')
        ) {
          return { code: 'POL', title: 'Consiglio di Reggenza Polacco — Occupazione Tedesca (Piłsudski a Magdeburgo!)', openTarget: 'POL' };
        }
        if (fidUpper.startsWith('LT')) {
          return { code: 'LIT', title: 'Lituania — Ober Ost Tedesco (Duca Mindaugas II fino al 2 Nov 1918)', openTarget: 'LIT' };
        }
        if (fidUpper === 'RO223' || fidUpper === 'RO225') {
          return { code: 'ROM', title: 'Regno di Romania / Condominio Imperi Centrali — Dobrugia Settentrionale (Trattato di Bucarest, 7 Mag 1918)', openTarget: 'ROM' };
        }
        if (
          ['RO221', 'RO222'].includes(fidUpper) ||
          fidUpper.startsWith('RO31') ||
          fidUpper.startsWith('RO32') ||
          fidUpper.startsWith('RO41')
        ) {
          return { code: 'ROM', title: 'Regno di Romania — Valacchia Occupata (Governo a Iași)', openTarget: 'ROM' };
        }
        return null; // NO POL in Posnania, NO LAT/EST, NO FRA in Alsace-Lorraine, NO Rhineland Allies!
      }
      if (code === 'AHE') {
        if (['PL811', 'PL812', 'PL814', 'PL815', 'PL721', 'PL722'].includes(fidUpper)) {
          return { code: 'POL', title: 'Regno di Polonia — Governatorato Austro-Ungarico di Lublino / Kielce', openTarget: 'POL' };
        }
        if (fidUpper === 'RS110') {
          return { code: 'SER', title: 'Belgrado — Vigilia della Liberazione Serba (1° Novembre 1918!)', openTarget: 'SER' };
        }
        if (fidUpper.startsWith('CZE_SUD_')) {
          return { code: 'CZE', title: 'Repubblica Cecoslovacca — Sudeti Rivendicati da Praga (Deutschböhmen / Sudetenland, 29–30 Ott 1918)', openTarget: 'CZE' };
        }
        if (['ITH32_WWI_NORTH', 'ITH33', 'ITH42'].includes(fidUpper)) {
          return { code: 'ITA', title: 'Regno d’Italia — Altopiano di Asiago Nord, Belluno e Friuli Ancora Occupati (Vittorio Veneto in Corso)', openTarget: 'ITA' };
        }
        return null;
      }
      if (code === 'UKR_HETMAN') {
        return { code: 'GER', title: 'Impero Tedesco — Presidio Militare a Sostegno dell’Etmanato di Skoropadskyi', openTarget: 'GER' };
      }
      if (code === 'GEO_DR') {
        return { code: 'GER', title: 'Impero Tedesco — Spedizione del Caucaso in Georgia (Pre-Evacuazione Nov 1918)', openTarget: 'GER' };
      }
      if (code === 'AZE_DR') {
        return { code: 'TUR', title: 'Impero Ottomano — Esercito Islamico del Caucaso a Baku (NO UK fino al 17 Nov!)', openTarget: 'TUR' };
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'TUR') {
        return null; // Costantinopoli/Stretti/Cilicia/Mosul/Batum/Kars/Yemen: NO occupazione alleata al 31 ott 1918!
      }
      if (code === 'ALB') {
        if (fidUpper === 'AL035' || fidUpper === 'AL033' || fidUpper === 'AL021') {
          return { code: 'ITA', title: 'Regno d’Italia — Valona, Argirocastro & Durazzo (14 Ott 1918)', openTarget: 'ITA' };
        }
        if (fidUpper === 'AL034') {
          return { code: 'FRA', title: 'Francia — Occupazione di Coriza / Korçë (1916–1920)', openTarget: 'FRA' };
        }
        return null;
      }
      if (code === 'RUS_WHITE') {
        if (
          fidUpper === 'SOV_ADM1_RUS_26_ARKHANGELSK_OBLAST' ||
          fidUpper === 'SOV_ADM1_RUS_44_NENETS_AUTONOMOUS_OKRUG' ||
          [
            'SOV_NW_RUS_264_KUOLA_DISTRICT',
            'SOV_NW_RUS_266_________________',
            'SOV_NW_RUS_268_TURJA_DISTRICT',
            'SOV_NW_RUS_273_______________',
            'SOV_NW_RUS_275_OLENEGORSK',
            'SOV_NW_RUS_292_VIDYAYEVO',
            'SOV_NW_RUS_294________________________',
            'SOV_NW_RUS_295___________________________',
            'SOV_NW_RUS_297_MURMANSK',
            'SOV_NW_RUS_299_POLYARNYE_ZORI_URBAN_OKRUG',
            'SOV_NW_RUS_300_ALEXANDROVSK__MURMANSK_OBLAST',
            'SOV_NW_RUS_303________________________',
            'SOV_NW_RUS_305_LUUJ_RVI_DISTRICT',
            'SOV_NW_RUS_308_KANTALAHTI_DISTRICT',
            'SOV_NW_RUS_309_KOVDOR_DISTRICT',
            'FIN_HIST_262_PETSAMO_DISTRICT',
          ].includes(fidUpper)
        ) {
          return { code: 'UK', title: 'Regno Unito (con USA/FRA) — Sbarco Alleato nel Nord Russia (Arkhangelsk 2 Ago 1918)', openTarget: 'UK' };
        }
        if (
          fidUpper === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI' ||
          fidUpper === 'SOV_ADM1_RUS_74_KHABAROVSK_KRAI' ||
          fidUpper === 'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI'
        ) {
          return { code: 'JAP', title: 'Impero del Giappone — Intervento Alleato in Siberia Orientale / Vladivostok (Ago 1918)', openTarget: 'JAP' };
        }
        return null; // NO sbarco francese ad Odessa/Crimea al 31 ott 1918!
      }
      if (code === 'F_IND' || fidUpper.startsWith('VN')) return null;
      if (code === 'FRA' || code === 'F_SYR') {
        if (
          fidUpper.startsWith('LB') || fidUpper.startsWith('SYR_') || fidUpper.startsWith('TR63') ||
          resNameLower.includes('leban') || resNameLower.includes('libano') ||
          resNameLower.includes('syria') || resNameLower.includes('siria') ||
          resNameLower.includes('hatay') || resNameLower.includes('alexandretta') || resNameLower.includes('alessandretta')
        ) {
          return null;
        }
      }
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Fu’ad I)', openTarget: 'UK' };
      }
      if (code === 'FIN' && fidUpper === 'FI200') {
        return { code: 'SWE', title: 'Regno di Svezia — Isole Åland Contese (1918–1921)', openTarget: 'SWE' };
      }
      if (code === 'DEN' && (fidUpper === 'IS001' || fidUpper === 'IS002')) {
        return null; // Islanda ancora parte integrante della Danimarca fino al 1° dic 1918!
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'SOV' || code === 'DON_REP' || code === 'SHS' || code === 'SER' ||
        code === 'ARM_DR' || code === 'BUKHARA_EMIR' || code === 'KHIVA' ||
        code === 'SYR_OETA' || code === 'HAIL' || code === 'ASIR' || code === 'SAU' ||
        code === 'SENUSSI' || code === 'NEP' || code === 'GRE' || code === 'CHI' ||
        code === 'SPR' || code === 'CZE' || code === 'HUN' || code === 'POL' ||
        code === 'MON' || code === 'AFG' || code === 'ROM' || code === 'BUL'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' || fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'HB_TRANSJORDAN' || fidUpper === 'UK_NORTHERN_CAMEROONS' ||
          fidUpper === 'UK_SOUTHERN_CAMEROONS' || fidUpper === 'MY03' ||
          fidUpper.startsWith('IQ') || fidUpper.startsWith('JO') || fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') ||
          resNameLower.includes('bahamas') || resNameLower.includes('cyprus') || resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') || resNameLower.includes('transjordan') || resNameLower.includes('giordania') ||
          resNameLower.includes('amman') || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null;
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'PHL') return null;
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 103: {
      // Scenario DIC 1918 (Step 103): Armistizi WWI, NO Conferenza di Parigi / NO Versailles / NO SdN (0 membri),
      // GER_1871 nero-bianco-rosso (Renania occupata Alleati, Posnania in insurrezione 27 dic -> co-flag POL),
      // Medina ancora guarnigione ottomana assediata (HEJAZ SA03 -> co-flag TUR), Costantinopoli/Stretti UK,
      // Cilicia occupazione UK iniziale, Fiume occupazione ITA + presidio UK interalleato (NO D'Annunzio!),
      // RUS_WHITE (Arkhangelsk/Murmansk UK, Odessa/Crimea FRA, Primor'e/Khabarovsk/Zabaykalsky JAP),
      // Caucaso (Batumi UK, Baku UK), Albania (Valona/Gjirokastër ITA, Coriza FRA),
      // CRITICAL anti-1919 guards: NO IRE/Dáil, NO BGU_1919, NO BHO_1919, NO PHL_INSULAR_1934!
      if (code === 'GER') {
        if (['PL415', 'PL417', 'PL418', 'PL617', 'PL_CHODZIEZ_CZARNKOW'].includes(fidUpper)) {
          return { code: 'POL', title: 'Insurrezione della Grande Polonia / Posnania (dal 27 Dic 1918)', openTarget: 'POL' };
        }
        if (fidUpper.startsWith('DEA2')) {
          return { code: 'UK', title: 'Regno Unito (con Belgio) — Zona Renana di Colonia (Armistizio Compiègne)', openTarget: 'UK' };
        }
        if (fidUpper.startsWith('DEB1')) {
          return { code: 'USA', title: 'Stati Uniti — Zona Renana di Coblenza (Terza Armata USA · Dic 1918)', openTarget: 'USA' };
        }
        if (fidUpper.startsWith('DEB2') || fidUpper.startsWith('DEB3')) {
          return { code: 'FRA', title: 'Francia — Zone Renane di Treviri, Magonza e Palatinato (Dic 1918)', openTarget: 'FRA' };
        }
        if (fidUpper === 'DE714') {
          return { code: 'FRA', title: 'Francia — Testa di Ponte Renana di Wiesbaden / Magonza (Dic 1918)', openTarget: 'FRA' };
        }
        if (fidUpper === 'DEC01') {
          return { code: 'FRA', title: 'Francia — Occupazione Militare del Bacino della Saar (Fine Nov 1918)', openTarget: 'FRA' };
        }
        if (fidUpper === 'PL841') {
          return { code: 'POL', title: 'Polonia — Białystok Ancora sotto Presidio Tedesco Ober Ost (Evacuata 19 Feb 1919)', openTarget: 'POL' };
        }
        return null;
      }
      if (code === 'AUS' && fidUpper.startsWith('AT33')) {
        return { code: 'ITA', title: 'Regno d’Italia — Occupazione Militare di Innsbruck e del Tirolo del Nord (Villa Giusti, 23 Nov 1918 – 1920)', openTarget: 'ITA' };
      }
      if (code === 'HEJAZ' && fidUpper === 'SA03') {
        return { code: 'TUR', title: 'Impero Ottomano — Guarnigione di Fakhri Pasha Assediata a Medina (Resa 10 Gen 1919)', openTarget: 'TUR' };
      }
      if (code === 'TUR') {
        if (fidUpper === 'TR100' || fidUpper === 'TR222') {
          return { code: 'UK', title: 'Occupazione Alleata di Costantinopoli e degli Stretti (Armistizio di Mudros)', openTarget: 'UK' };
        }
        if (['TR621', 'TR622', 'TR633', 'TRC11'].includes(fidUpper)) {
          return { code: 'UK', title: 'Regno Unito — Occupazione Iniziale di Cilicia / Alessandretta (Fine 1918)', openTarget: 'UK' };
        }
        return null;
      }
      if (code === 'ITA' && fidUpper === 'IT_FIUME') {
        return { code: 'UK', title: 'Occupazione Interalleata di Fiume (Consiglio Nazionale — NO D’Annunzio fino al Set 1919)', openTarget: 'UK' };
      }
      if (code === 'GEO_DR' && fidUpper === 'SOV_ADM1_GEO_111_ADJARA') {
        return { code: 'UK', title: 'Regno Unito — Presidio Militare di Batumi (Dic 1918 – Lug 1920)', openTarget: 'UK' };
      }
      if (code === 'AZE_DR' && fidUpper === 'SOV_ADM1_AZE_129_CONTIGUOUS_AZERBAIJAN') {
        return { code: 'UK', title: 'Regno Unito — Missione Militare Alleata a Baku (Gen. Thomson · Nov 1918)', openTarget: 'UK' };
      }
      if (code === 'ALB') {
        if (fidUpper === 'AL035' || fidUpper === 'AL033') {
          return { code: 'ITA', title: 'Regno d’Italia — Occupazione di Valona e Argirocastro (Dic 1918)', openTarget: 'ITA' };
        }
        if (fidUpper === 'AL034') {
          return { code: 'FRA', title: 'Francia — Occupazione di Coriza / Korçë (1916–1920)', openTarget: 'FRA' };
        }
        return null;
      }
      if (code === 'RUS_WHITE') {
        if (
          fidUpper === 'SOV_ADM1_RUS_26_ARKHANGELSK_OBLAST' ||
          fidUpper === 'SOV_ADM1_RUS_44_NENETS_AUTONOMOUS_OKRUG' ||
          [
            'SOV_NW_RUS_264_KUOLA_DISTRICT',
            'SOV_NW_RUS_266_________________',
            'SOV_NW_RUS_268_TURJA_DISTRICT',
            'SOV_NW_RUS_273_______________',
            'SOV_NW_RUS_275_OLENEGORSK',
            'SOV_NW_RUS_292_VIDYAYEVO',
            'SOV_NW_RUS_294________________________',
            'SOV_NW_RUS_295___________________________',
            'SOV_NW_RUS_297_MURMANSK',
            'SOV_NW_RUS_299_POLYARNYE_ZORI_URBAN_OKRUG',
            'SOV_NW_RUS_300_ALEXANDROVSK__MURMANSK_OBLAST',
            'SOV_NW_RUS_303________________________',
            'SOV_NW_RUS_305_LUUJ_RVI_DISTRICT',
            'SOV_NW_RUS_308_KANTALAHTI_DISTRICT',
            'SOV_NW_RUS_309_KOVDOR_DISTRICT',
            'FIN_HIST_262_PETSAMO_DISTRICT',
          ].includes(fidUpper)
        ) {
          return { code: 'UK', title: 'Regno Unito (con USA/FRA) — Intervento Alleato nel Nord Russia (Arkhangelsk / Murmansk)', openTarget: 'UK' };
        }
        if (
          fidUpper === 'SOV_ADM1_UKR_195_ODESSA_CITY' ||
          fidUpper === 'SOV_ADM1_UKR_194_OVIDIOPOL' ||
          fidUpper === 'SOV_ADM1_UKR_91_AUTONOMOUS_REPUBLIC_OF_CRIMEA' ||
          fidUpper === 'SOV_ADM1_UKR_99_SEVASTOPOL'
        ) {
          return { code: 'FRA', title: 'Francia — Intervento Navale e Militare ad Odessa e in Crimea (Dic 1918)', openTarget: 'FRA' };
        }
        if (
          fidUpper === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI' ||
          fidUpper === 'SOV_ADM1_RUS_74_KHABAROVSK_KRAI' ||
          fidUpper === 'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI'
        ) {
          return { code: 'JAP', title: 'Impero del Giappone — Intervento Alleato in Siberia Orientale / Vladivostok (1918)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'F_IND' || fidUpper.startsWith('VN')) {
        return null;
      }
      if (code === 'FRA' || code === 'F_SYR') {
        if (
          fidUpper.startsWith('LB') ||
          fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('leban') ||
          resNameLower.includes('libano') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta')
        ) {
          return null;
        }
      }
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Sultano Fu’ad I)', openTarget: 'UK' };
      }
      if (code === 'FIN' && fidUpper === 'FI200') {
        return { code: 'SWE', title: 'Regno di Svezia — Isole Åland Contese (1918–1921)', openTarget: 'SWE' };
      }
      if (code === 'ICE') {
        return { code: 'DEN', title: 'Regno di Danimarca — Unione Personale con il Regno d’Islanda (Re Cristiano X · 1° Dic 1918)', openTarget: 'DEN' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'SOV' || code === 'UKR_UNR' || code === 'ZUNR' || code === 'DON_REP' ||
        code === 'ARM_DR' || code === 'BUKHARA_EMIR' || code === 'KHIVA' ||
        code === 'SYR_OETA' || code === 'HAIL' || code === 'ASIR' || code === 'SAU' ||
        code === 'SENUSSI' || code === 'LIT' || code === 'LAT' || code === 'EST' ||
        code === 'NEP' || code === 'GRE' || code === 'CHI' || code === 'SPR' ||
        code === 'CZE' || code === 'AUS' || code === 'HUN' || code === 'POL' ||
        code === 'MON' || code === 'AFG'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE') || fidUpper.startsWith('UKN')) return null; // NO Dáil Éireann / IRE fino al 21 gen 1919!
        if (fidUpper === 'HIST_XX_GUYANA' || fidUpper === 'HIST_XX_BELIZE') return null; // NO BGU_1919 / BHO_1919!
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' ||
          fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' ||
          fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' ||
          fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'HB_TRANSJORDAN' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' ||
          fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' ||
          fidUpper.startsWith('IQ') ||
          fidUpper.startsWith('JO') ||
          fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') ||
          fidUpper.startsWith('IL') ||
          fidUpper.startsWith('PS') ||
          resNameLower.includes('bahamas') ||
          resNameLower.includes('cyprus') ||
          resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') ||
          resNameLower.includes('transjordan') ||
          resNameLower.includes('giordania') ||
          resNameLower.includes('amman') ||
          resNameLower.includes('isle of man') ||
          resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper.startsWith('PH')) return null; // NO PHL_INSULAR_1934 (30 ott 1919)!
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
      }
      if (code === 'PHL') {
        return null; // Flag Law of 1907 (Act 1696): unica bandiera ufficiale è quella USA a 48 stelle!
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 102: {
      // Scenario DIC 1919 (Step 102): Trattati di Parigi firmati ma NON vigenti, SdN NON operativa (0 membri),
      // Guerra Civile Russa (RUS_WHITE / Denikin / Kolčak / Miller), 3 Rep. Caucaso indipendenti (Batumi UK),
      // Bukhara Emirato & Khiva Khanato, Fiume D'Annunzio (ITA), Anatolia (Smirne GRE, Cilicia/Antep/Maraş/Urfa FRA,
      // Antalya/Muğla/Konya ITA), Albania (Valona/Gjirokastër ITA, Korçë FRA), Tisza ungherese (ROM),
      // Primor'e/Zabaykalsky (JAP), NO ANNAM_1920 / NO LEB_MANDATE_1920 / NO SYR_MANDATE_1925 / NO 1920+ UK colonies!
      if (code === 'GER') {
        if (fidUpper === 'PL227' || fidUpper === 'PL22A' || fidUpper === 'PL22C') {
          return { code: 'FRA', title: 'Alta Slesia — Controllo Alleato / Pre-Plebiscito Versailles (Non Ancora Vigente)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('DEA2')) {
          return { code: 'UK', title: 'Regno Unito (con Belgio) — 1ª Zona Renana (Colonia)', openTarget: 'UK' };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return { code: 'FRA', title: 'Francia (con Belgio) — 2ª Zona Renana (Coblenza/Treviri)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('DEB3')) {
          return { code: 'FRA', title: 'Francia — 3ª Zona Renana (Magonza/Palatinato)', openTarget: 'FRA' };
        }
        if (fidUpper === 'DE714') {
          return { code: 'UK', title: 'Regno Unito — 2ª Zona Renana (BAOR Wiesbaden)', openTarget: 'UK' };
        }
        return null;
      }
      if (code === 'GEO_DR' && fidUpper === 'SOV_ADM1_GEO_111_ADJARA') {
        return { code: 'UK', title: 'Regno Unito — Presidio Militare di Batumi (Pre-Evacuazione Lug 1920)', openTarget: 'UK' };
      }
      if (code === 'FIUME') {
        return { code: 'ITA', title: 'Reggenza di Fiume — Impresa di Gabriele D’Annunzio (12 Set 1919)', openTarget: 'ITA' };
      }
      if (code === 'TUR') {
        if (fidUpper === 'TR100' || fidUpper === 'TR222') {
          return { code: 'UK', title: 'Occupazione Alleata di Costantinopoli e degli Stretti (Sultano Mehmed VI)', openTarget: 'UK' };
        }
        if (['TR621', 'TR622', 'TR633', 'TRC11', 'TRC21', 'TRC22'].includes(fidUpper)) {
          return { code: 'FRA', title: 'Francia — Occupazione di Cilicia, Maraş, Antep e Urfa (1919)', openTarget: 'FRA' };
        }
        if (['TR611', 'TR323', 'TR521'].includes(fidUpper)) {
          return { code: 'ITA', title: 'Regno d’Italia — Occupazione di Antalya, Muğla e Konya (Accordo di San Giovanni di Moriana)', openTarget: 'ITA' };
        }
        return null;
      }
      if (code === 'ALB') {
        if (fidUpper === 'AL035' || fidUpper === 'AL033') {
          return { code: 'ITA', title: 'Regno d’Italia — Occupazione di Valona e Argirocastro (Pre-Evacuazione Ago 1920)', openTarget: 'ITA' };
        }
        if (fidUpper === 'AL034') {
          return { code: 'FRA', title: 'Francia — Occupazione di Coriza / Korçë (1916–1920)', openTarget: 'FRA' };
        }
        return null;
      }
      if (code === 'HUN') {
        if (['HU321', 'HU322', 'HU323', 'HU332', 'HU333'].includes(fidUpper)) {
          return { code: 'ROM', title: 'Regno di Romania — Occupazione Temporanea ad Est del Tibisco (1919–1920)', openTarget: 'ROM' };
        }
        return null;
      }
      if (code === 'RUS_WHITE') {
        if (fidUpper === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI' || fidUpper === 'SOV_ADM1_RUS_11_ZABAYKALSKY_KRAI') {
          return { code: 'JAP', title: 'Impero del Giappone — Intervento Militare Alleato in Siberia Orientale (1919)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'F_IND' || fidUpper.startsWith('VN')) {
        return null; // NO ANNAM_1920 prima del 1920!
      }
      if (code === 'FRA' || code === 'F_SYR') {
        if (
          fidUpper.startsWith('LB') ||
          fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('leban') ||
          resNameLower.includes('libano') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta')
        ) {
          return null; // NO LEB_MANDATE_1920 / SYR_MANDATE_1925!
        }
      }
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (1914–1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (Moti del 1919 · fino al 28 Feb 1922)', openTarget: 'UK' };
      }
      if (code === 'FIN' && fidUpper === 'FI200') {
        return { code: 'SWE', title: 'Regno di Svezia — Isole Åland Contese (Lodo SdN solo Giu 1921)', openTarget: 'SWE' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'SOV' || code === 'UKR_SSR' || code === 'BLR_SSR' ||
        code === 'GEO_DR' || code === 'ARM_DR' || code === 'AZE_DR' ||
        code === 'BUKHARA_EMIR' || code === 'KHIVA' || code === 'SYR_OETA' ||
        code === 'HEJAZ' || code === 'HAIL' || code === 'ASIR' || code === 'SAU' ||
        code === 'SENUSSI' || code === 'LIT' || code === 'NEP' ||
        code === 'GRE' || code === 'CHI' || code === 'SPR' || code === 'CZE'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE04') || fidUpper.startsWith('IE05') || fidUpper.startsWith('IE06')) {
          return { code: 'IRE', title: 'Dáil Éireann — Dichiarazione d’Indipendenza Irlandese (21 Gen 1919)', openTarget: 'IRE' };
        }
        if (fidUpper.startsWith('UKN')) return null;
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' ||
          fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' ||
          fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' ||
          fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'HB_TRANSJORDAN' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' ||
          fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' ||
          fidUpper.startsWith('IQ') ||
          fidUpper.startsWith('JO') ||
          fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') ||
          fidUpper.startsWith('IL') ||
          fidUpper.startsWith('PS') ||
          resNameLower.includes('bahamas') ||
          resNameLower.includes('cyprus') ||
          resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') ||
          resNameLower.includes('transjordan') ||
          resNameLower.includes('giordania') ||
          resNameLower.includes('amman') ||
          resNameLower.includes('isle of man') ||
          resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null;
        }
        if (fidUpper.startsWith('PH')) {
          return { code: 'PHL', title: 'Governo Insulare delle Isole Filippine (Sovranità USA)', openTarget: 'PHL' };
        }
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      step = 0;
      break;
    }
    case 101: {
      // Scenario DIC 1920 (Step 101): NO URSS / Georgia Indipendente (GEO_DR), Ha'il intatta, Gilan SSR,
      // Düsseldorf/Duisburg/Ruhr LIBERE (pre-8 mar 1921!), Alta Slesia Commissione Interalleata (pre-plebiscito 20 mar 1921),
      // Costantinopoli/Stretti UK, Cilicia + Antep FRA, Qingdao JAP, Vladivostok/Primor'e JAP (co-flag FER_1920),
      // Egitto Protettorato UK, Grande Libano LEB_MANDATE_1920, Irlanda Guerra d'Indipendenza (UK+IRE, NO Irlanda Nord!),
      // NO IRQ_1921 / JOR_1921 / KEN_1921 / US_VI_1921 / SYR_MANDATE_1925, Åland contese (FIN+SWE), Kuwait KUW_1914.
      if (code === 'GER') {
        if (fidUpper === 'PL227' || fidUpper === 'PL22A' || fidUpper === 'PL22C') {
          return {
            code: 'FRA',
            title: 'Commissione Interalleata dell’Alta Slesia (Pre-Plebiscito 20 Mar 1921)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEA2')) {
          return { code: 'UK', title: 'Regno Unito (con Belgio) — 1ª Zona Renana (Colonia)', openTarget: 'UK' };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return { code: 'FRA', title: 'Francia (con Belgio) — 2ª Zona Renana (Coblenza/Treviri)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('DEB3')) {
          return { code: 'FRA', title: 'Francia — 3ª Zona Renana (Magonza/Palatinato)', openTarget: 'FRA' };
        }
        if (fidUpper === 'DE714') {
          return { code: 'UK', title: 'Regno Unito — 2ª Zona Renana (BAOR Wiesbaden)', openTarget: 'UK' };
        }
        return null;
      }
      if (code === 'MEMEL') {
        return { code: 'FRA', title: 'Mandato SdN / Francia — Alto Commissario Gabriel Jean Petisné (Memel / Klaipėda)', openTarget: 'FRA' };
      }
      if (code === 'LIT_CEN') {
        return { code: 'POL', title: 'Seconda Repubblica di Polonia — Tutela sulla Lituania Centrale (Żeligowski · Ott 1920)', openTarget: 'POL' };
      }
      if (code === 'TUR') {
        if (fidUpper === 'TR100' || fidUpper === 'TR222') {
          return {
            code: 'UK',
            title: fidUpper === 'TR100'
              ? 'Occupazione Alleata di Costantinopoli (16 Mar 1920 · UK / FRA / ITA · Sultano Mehmed VI)'
              : 'Zona degli Stretti / Dardanelli — Occupazione Alleata (UK / FRA)',
            openTarget: 'UK',
          };
        }
        if (fidUpper === 'TR621' || fidUpper === 'TR622' || fidUpper === 'TR633' || fidUpper === 'TRC11') {
          return {
            code: 'FRA',
            title: fidUpper === 'TRC11'
              ? 'Francia — Assedio di Antep / Aintab (Guerra Franco-Turca · Cade Feb 1921)'
              : 'Francia — Occupazione della Cilicia (Guerra Franco-Turca in Corso · Pre-Ankara Ott 1921)',
            openTarget: 'FRA',
          };
        }
        return null;
      }
      if (code === 'F_IND' || fidUpper.startsWith('VN')) return null;
      if (code === 'BEIYANG') {
        if (fidUpper === 'CHN_SHANDONG') {
          return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (Restituzione Dic 1922)', openTarget: 'JAP' };
        }
        return null;
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (fino al 28 Feb 1922)', openTarget: 'UK' };
      }
      if (code === 'FIN' && fidUpper === 'FI200') {
        return { code: 'SWE', title: 'Regno di Svezia — Isole Åland Contese (Lodo SdN alla Finlandia solo Giu 1921)', openTarget: 'SWE' };
      }
      if (code === 'JAP') {
        if (fidUpper === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
          return { code: 'RUS_SFSR_1918', title: 'RSFS Russa — Sakhalin Settentrionale Occupata dal Giappone (Apr 1920)', openTarget: 'RUS_SFSR_1918' };
        }
        if (fidUpper === 'SOV_ADM1_RUS_78_PRIMORSKY_KRAI') {
          return { code: 'FER_1920', title: 'FER / Vladivostok — Occupazione Militare Giapponese del Primor’e (Pre-Golpe Merkulov Mag 1921)', openTarget: 'FER_1920' };
        }
        return null;
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'FIUME' || code === 'SOV' || code === 'UKR_SSR' || code === 'BLR_SSR' ||
        code === 'GEO_DR' || code === 'ARM_SSR' || code === 'AZE_SSR' || code === 'FER' ||
        code === 'BUKHARA' || code === 'KHOREZM' || code === 'HEJAZ' || code === 'HAIL' ||
        code === 'GILAN' || code === 'ASIR' || code === 'SAAR' || code === 'DANZIG' ||
        code === 'SENUSSI' || code === 'SAU' || code === 'LIT' || code === 'NEP' ||
        code === 'GRE' || code === 'CHI' || code === 'SPR' || code === 'HUN'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE04') || fidUpper.startsWith('IE05') || fidUpper.startsWith('IE06')) {
          return { code: 'IRE', title: 'Dáil Éireann — Guerra d’Indipendenza Irlandese (Pre-Trattato 6 Dic 1921)', openTarget: 'IRE' };
        }
        if (fidUpper.startsWith('UKN')) return null; // Government of Ireland Act 23 dic 1920 non vigente fino al 3 mag 1921
        if (fidUpper === 'HB_KUWAIT') {
          return { code: 'KUW_1914', title: 'Sceiccato del Kuwait — Protettorato UK (Bandiera 1914–1921)', openTarget: 'KUW_1914' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
        if (
          fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' ||
          fidUpper === 'HIST_XX_KENYA' ||
          fidUpper === 'SO_OLTREGIUBA' ||
          fidUpper === 'HIST_XX_BAHAMAS' ||
          fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' ||
          fidUpper === 'HB_PALESTINE' ||
          fidUpper === 'HB_TRANSJORDAN' ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' ||
          fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          fidUpper === 'MY03' ||
          fidUpper.startsWith('IQ') ||
          fidUpper.startsWith('JO') ||
          fidUpper.startsWith('MT') ||
          fidUpper.startsWith('CY') ||
          fidUpper.startsWith('IL') ||
          fidUpper.startsWith('PS') ||
          resNameLower.includes('bahamas') ||
          resNameLower.includes('cyprus') ||
          resNameLower.includes('cipro') ||
          resNameLower.includes('palestin') ||
          resNameLower.includes('transjordan') ||
          resNameLower.includes('giordania') ||
          resNameLower.includes('amman') ||
          resNameLower.includes('isle of man') ||
          resNameLower.includes('isola di man')
        ) {
          return null;
        }
      }
      if (code === 'USA') {
        if (fidUpper === 'US_AK' || fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' || resNameLower.includes('alaska')) {
          return null; // US_VI_1921 solo dal 17 mag 1921
        }
        if (fidUpper.startsWith('PH')) {
          return { code: 'PHL', title: 'Governo Insulare delle Isole Filippine (Sovranità USA)', openTarget: 'PHL' };
        }
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      if (code === 'FRA' || code === 'F_SYR') {
        if (fidUpper.startsWith('LB')) {
          return { code: 'LEB_MANDATE_1920', title: 'Stato del Grande Libano — Mandato Francese (Proclamato 1° Set 1920)', openTarget: 'LEB_MANDATE_1920' };
        }
        if (fidUpper.startsWith('SYR_') || fidUpper.startsWith('TR63') || resNameLower.includes('syria') || resNameLower.includes('siria') || resNameLower.includes('hatay') || resNameLower.includes('alexandretta') || resNameLower.includes('alessandretta')) {
          return null; // NO SYR_MANDATE_1925 prima del giu 1922!
        }
      }
      step = 0;
      break;
    }
    case 100: {
      // Scenario DIC 1921 (Step 100): NO URSS / NO TSFSR, FER & Priamur'e (JAP), Lituania Centrale (POL),
      // Ruhr LIBERA (SOLO DEA11/DEA12 occupate 8 Mar 1921!), Alta Slesia pre-consegna (FRA Commissione),
      // Costantinopoli/Stretti UK, Cilicia FRA in sgombero, Qingdao/Shandong JAP, Egitto Protettorato UK,
      // Irlanda pre-ratifica (UK + IRE), Fiume Zanella (nessun golpe!), Oltre Giuba KEN_1921.
      if (code === 'GER') {
        if (fidUpper === 'DEA11' || fidUpper === 'DEA12') {
          return {
            code: 'FRA',
            title: 'Francia e Belgio — Occupazione di Düsseldorf, Duisburg e Ruhrort (8 Mar 1921 · Ruhr Interna LIBERA!)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'PL227' || fidUpper === 'PL22A' || fidUpper === 'PL22C') {
          return {
            code: 'FRA',
            title: 'Commissione Interalleata dell’Alta Slesia (Spartizione Decisa 20 Ott 1921 · Consegna alla Polonia Giu 1922)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEA2')) {
          return { code: 'UK', title: 'Regno Unito (con Belgio) — 1ª Zona Renana (Colonia)', openTarget: 'UK' };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return { code: 'FRA', title: 'Francia (con Belgio) — 2ª Zona Renana (Coblenza/Treviri)', openTarget: 'FRA' };
        }
        if (fidUpper.startsWith('DEB3')) {
          return { code: 'FRA', title: 'Francia — 3ª Zona Renana (Magonza/Palatinato)', openTarget: 'FRA' };
        }
        if (fidUpper === 'DE714') {
          return { code: 'UK', title: 'Regno Unito — 2ª Zona Renana (BAOR Wiesbaden)', openTarget: 'UK' };
        }
        return null;
      }
      if (code === 'MEMEL') {
        return { code: 'FRA', title: 'Mandato SdN / Francia — Alto Commissario Gabriel Jean Petisné (Memel / Klaipėda)', openTarget: 'FRA' };
      }
      if (code === 'LIT_CEN') {
        return { code: 'POL', title: 'Seconda Repubblica di Polonia — Tutela sulla Lituania Centrale (Żeligowski · Pre-Apr 1922)', openTarget: 'POL' };
      }
      if (code === 'PRIAMURYE') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione Militare di Vladivostok / Primor’e (Appoggio ai Bianchi Merkulov)', openTarget: 'JAP' };
      }
      if (code === 'TUR') {
        if (fidUpper === 'TR100' || fidUpper === 'TR222') {
          return {
            code: 'UK',
            title: fidUpper === 'TR100'
              ? 'Occupazione Alleata di Costantinopoli (UK / FRA / ITA · Sultano Mehmed VI)'
              : 'Zona degli Stretti / Dardanelli — Occupazione Alleata (UK / FRA)',
            openTarget: 'UK',
          };
        }
        if (fidUpper === 'TR621' || fidUpper === 'TR622' || fidUpper === 'TR633') {
          return {
            code: 'FRA',
            title: 'Francia — Evacuazione della Cilicia in Corso (Accordo di Ankara 20 Ott 1921 · Consegna Gen 1922)',
            openTarget: 'FRA',
          };
        }
        return null;
      }
      if (code === 'BEIYANG' && fidUpper === 'CHN_SHANDONG') {
        return { code: 'JAP', title: 'Impero del Giappone — Occupazione di Qingdao / Shandong (Restituzione Dic 1922)', openTarget: 'JAP' };
      }
      if (code === 'EGY') {
        return { code: 'UK', title: 'Impero Britannico — Protettorato sull’Egitto (fino al 28 Feb 1922)', openTarget: 'UK' };
      }
      if (code === 'JAP' && fidUpper === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
        return { code: 'RUS_SFSR_1918', title: 'RSFS Russa — Sakhalin Settentrionale Occupata dal Giappone', openTarget: 'RUS_SFSR_1918' };
      }
      if (code === 'DOM' || code === 'HAI' || code === 'NIC') {
        return {
          code: 'USA',
          title: code === 'DOM'
            ? 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916–1924 · Pre-Hughes–Peynado)'
            : code === 'HAI'
              ? 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)'
              : 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (
        code === 'FIUME' || code === 'SOV' || code === 'UKR_SSR' || code === 'BLR_SSR' ||
        code === 'GEO_SSR' || code === 'ARM_SSR' || code === 'AZE_SSR' || code === 'FER' ||
        code === 'BUKHARA' || code === 'KHOREZM' || code === 'HEJAZ' || code === 'RIF' ||
        code === 'ASIR' || code === 'SAAR' || code === 'SENUSSI' || code === 'SAU' ||
        code === 'LIT' || code === 'NEP' || code === 'GRE' || code === 'BEIYANG' || code === 'CHI'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('IE04') || fidUpper.startsWith('IE05') || fidUpper.startsWith('IE06')) {
          return { code: 'IRE', title: 'Dáil Éireann — Trattato Anglo-Irlandese Firmato 6 Dic 1921 (Non Ancora Ratificato!)', openTarget: 'IRE' };
        }
        if (fidUpper.startsWith('UKN')) return null; // Irlanda del Nord (3 Mag 1921, Union Jack)
        if (fidUpper === 'HIST_XX_SOUTHERN_RHODESIA') return null; // BSAC pre-1923
        if (fidUpper.startsWith('MT') || fidUpper === 'HIST_XX_BAHAMAS' || resNameLower.includes('bahamas')) return null; // pre-1923
        if (fidUpper.startsWith('CY') || resNameLower.includes('cyprus') || resNameLower.includes('cipro')) return null; // CYP_1922 solo dal 24 apr 1922
        if (fidUpper === 'UK_NORTHERN_CAMEROONS' || fidUpper === 'UK_SOUTHERN_CAMEROONS') return null; // CAMEROONS_UK_1922 solo dal 20 lug 1922
        if (fidUpper === 'MY03') return null;
        if (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')) return null;
        if (fidUpper === 'HB_PALESTINE' || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') || resNameLower.includes('palestin')) return null;
        if (fidUpper === 'SO_OLTREGIUBA') {
          return { code: 'KEN_1921', title: 'Colonia e Protettorato del Kenya — Oltre Giuba / Jubaland', openTarget: 'KEN_1921' };
        }
        if (fidUpper.startsWith('IQ')) {
          return { code: 'IRQ_1921', title: "Regno d'Iraq — Mandato UK (Re Faysal I · 23 Ago 1921 · IRQ_1921)", openTarget: 'IRQ_1921' };
        }
        if (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman')) {
          return { code: 'JOR_1921', title: 'Emirato di Transgiordania — Emiro Abdullah (Apr 1921 · Mandato UK)', openTarget: 'JOR_1921' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico', openTarget: 'BHR_1820' };
        }
      }
      if (code === 'USA' && (fidUpper === 'US_AK' || resNameLower.includes('alaska'))) return null;
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return { code: 'PHL', title: 'Governo Insulare delle Isole Filippine (Sovranità USA)', openTarget: 'PHL' };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Pre-Salomón–Lozano)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') || fidUpper.startsWith('TR63') || resNameLower.includes('syria') || resNameLower.includes('siria') || resNameLower.includes('hatay') || resNameLower.includes('alexandretta') || resNameLower.includes('alessandretta'))
      ) {
        // 31 Dic 1921: la Federazione Siriana (28 giu 1922) e la relativa bandiera verde-bianco-verde NON esistono ancora;
        // il Mandato del Levante usa direttamente il tricolore francese (FRA).
        return null;
      }
      step = 0;
      break;
    }
    case 99: {
      // Scenario DIC 1922 (Step 99): Ruhr ANCORA LIBERA (SOLO DEA11 Düsseldorf & DEA12 Duisburg occupate mar 1921!),
      // 3 zone renane occupate, MEMEL -> FRA (Petisné), TUR Costantinopoli (TR100) & Stretti/Dardanelli (TR222) -> UK,
      // FIUME co-flag ITA, DOM/HAI/NIC -> USA, Sakhalin Nord JAP -> RUS_SFSR_1918 (URSS senza bandiera federale!),
      // EGY bandiera rossa EGY_1914 (nessuna co-flag UK su sovranità nominale), Oltre Giuba -> KEN_1921,
      // URSS 4 SSR (RSFSR / UKR_SSR_1919 / BLR_SSR_1919 ridotta / TSFSR_1922), BUKHARA & KHOREZM separate.
      if (code === 'GER') {
        if (fidUpper === 'DEA11' || fidUpper === 'DEA12') {
          return {
            code: 'FRA',
            title: 'Francia e Belgio — Occupazione di Düsseldorf e Duisburg (Mar 1921 · Ruhr ANCORA LIBERA fino a Gen 1923!)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEA2')) {
          return {
            code: 'UK',
            title: 'Regno Unito (con Belgio) — 1ª Zona d’Occupazione della Renania (Colonia · Evacuazione 31 Gen 1926)',
            openTarget: 'UK',
          };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese (con Belgio) — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'MEMEL') {
        return {
          code: 'FRA',
          title: 'Mandato SdN / Francia — Alto Commissario Gabriel Jean Petisné (Memel / Klaipėda · 1920 – Gen 1923)',
          openTarget: 'FRA',
        };
      }
      if (code === 'TUR' && (fidUpper === 'TR100' || fidUpper === 'TR222')) {
        return {
          code: 'UK',
          title: fidUpper === 'TR100'
            ? 'Occupazione Alleata di Costantinopoli (UK / FRA / ITA — fino a Ott 1923 · Armistizio di Mudanya)'
            : 'Zona degli Stretti / Dardanelli — Occupazione Alleata & Crisi di Çanakkale (UK / FRA · fino a Ott 1923)',
          openTarget: 'UK',
        };
      }
      if (code === 'FIUME') {
        return {
          code: 'ITA',
          title: "Regno d'Italia — Pressione Post-Golpe Fascista (Mar 1922) sullo Stato libero di Fiume",
          openTarget: 'ITA',
        };
      }
      if (code === 'DOM') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (Piano Hughes–Peynado · Marines Ancora Presenti)',
          openTarget: 'USA',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Guardia di Legazione USA a Managua (1912–1925)',
          openTarget: 'USA',
        };
      }
      if (code === 'JAP' && fidUpper === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
        return {
          code: 'RUS_SFSR_1918',
          title: 'URSS / RSFS Russa — Sakhalin Settentrionale ancora Occupata dal Giappone (Ritiro 15 Mag 1925)',
          openTarget: 'RUS_SFSR_1918',
        };
      }
      if (
        code === 'EGY' || code === 'IRE' ||
        code === 'BUKHARA' || code === 'KHOREZM' || code === 'HEJAZ' || code === 'RIF' ||
        code === 'ASIR' || code === 'SAAR' || code === 'SENUSSI' || code === 'SAU' ||
        code === 'BEIYANG' || code === 'LIT' || code === 'NEP'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('UKN')) return null; // NO UK_NI_1924 prima del 1° Lug 1924
        if (fidUpper === 'HIST_XX_SOUTHERN_RHODESIA') return null; // NO SRHOD_1924 / BSAC pre-Ott 1923
        if (fidUpper.startsWith('MT') || fidUpper === 'HIST_XX_BAHAMAS' || resNameLower.includes('bahamas')) return null; // NO MLT_1923 / BHS_1923 prima del 1923!
        if (fidUpper === 'MY03') return null; // NO KEL_1924 prima del 1° Gen 1924
        if (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')) return null;
        if (fidUpper === 'HB_PALESTINE' || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') || resNameLower.includes('palestin')) return null;
        if (fidUpper === 'SO_OLTREGIUBA') {
          return {
            code: 'KEN_1921',
            title: 'Colonia e Protettorato del Kenya — Oltre Giuba / Jubaland (Pre-Trattato 15 Lug 1924)',
            openTarget: 'KEN_1921',
          };
        }
        if (fidUpper.startsWith('IQ')) {
          return {
            code: 'IRQ_1921',
            title: "Regno d'Iraq — Trattato Anglo-Iracheno 1922 (IRQ_1921 · Mosul Contesa dalla Turchia)",
            openTarget: 'IRQ_1921',
          };
        }
        if (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman')) {
          return { code: 'JOR_1921', title: 'Emirato di Transgiordania — Mandato UK (Pre-Entrata in Vigore Set 1923)', openTarget: 'JOR_1921' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico (Pre-1932)', openTarget: 'BHR_1820' };
        }
      }
      if (code === 'USA' && (fidUpper === 'US_AK' || resNameLower.includes('alaska'))) return null;
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return { code: 'PHL', title: 'Governo Insulare delle Isole Filippine (Sovranità USA)', openTarget: 'PHL' };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Amm. Peruviana)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') || fidUpper.startsWith('TR63') || resNameLower.includes('syria') || resNameLower.includes('siria') || resNameLower.includes('hatay') || resNameLower.includes('alexandretta') || resNameLower.includes('alessandretta'))
      ) {
        return { code: 'SYR_MANDATE_1925', title: 'Mandato Francese del Levante — Federazione Siriana (Procl. Giu 1922 · In Vigore Set 1923)', openTarget: 'SYR_MANDATE_1925' };
      }
      if (code === 'SOV') {
        if (fidUpper === 'SOV_ADM1_BLR_100_GOMEL' || fidUpper === 'SOV_ADM1_BLR_101_VITEBSK' || fidUpper === 'SOV_ADM1_BLR_102_MOGILEV') {
          return null; // La bandiera primaria SOV al Dic 1922 è già RUS_SFSR_1918 (evita duplicato visivo)
        }
        if (fidUpper === 'SOV_ADM1_BLR_103_MINSK' || fidUpper === 'SOV_BYAHOML_BSSR') {
          return { code: 'BLR_SSR_1919', title: 'RSS Bielorussa — Perimetro Ridotto Pre-1924 (Minsk)', openTarget: 'BLR_SSR_1919' };
        }
        if (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_')) {
          return { code: 'UKR_SSR_1919', title: 'RSS Ucraina (Charkov · Pre-RSSA Moldava Ott 1924)', openTarget: 'UKR_SSR_1919' };
        }
        if (fidUpper.startsWith('SOV_ADM1_ARM_') || fidUpper.startsWith('SOV_ADM1_AZE_') || fidUpper.startsWith('SOV_ADM1_GEO_')) {
          return { code: 'TSFSR_1922', title: 'RSFS Transcaucasica (13 Dic 1922 – 5 Dic 1936)', openTarget: 'TSFSR_1922' };
        }
        return null; // La bandiera primaria SOV al Dic 1922 è già RUS_SFSR_1918 (nessuna bandiera federale ancora adottata)
      }
      step = 0;
      break;
    }
    case 98: {
      // Scenario DIC 1923 (Step 98): Ruhr/Düsseldorf & 3 zone renane occupate, FIUME co-flag ITA (Giardino),
      // DOM ANCORA occupata USA, NIC/HAI USA, Sakhalin Nord JAP (co-flag SOV), Oltre Giuba KEN_1921,
      // IRQ_1921 pre-22 mar 1924, ZERO UK_NI_1924/SRHOD_1924/KEL_1924/PAL_MANDATE_1927/US_ALASKA_1927/UK_IOM,
      // URSS pre-delimitazione (Vitebsk/Mogilëv/Gomel'/Turkestan/Kirghisa = RUS_SFSR_1918, NO MASSR, BUKHARA/KHOREZM separate)!
      if (code === 'GER') {
        if (fidUpper.startsWith('DEA1') || fidUpper.startsWith('DEA5')) {
          return {
            code: 'FRA',
            title: 'Francia e Belgio — Occupazione Militare della Ruhr / Düsseldorf–Duisburg (11 Gen 1923 – Lug 1925)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEA2')) {
          return {
            code: 'UK',
            title: 'Regno Unito (con Belgio) — 1ª Zona d’Occupazione della Renania (Colonia · Evacuazione 31 Gen 1926)',
            openTarget: 'UK',
          };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese (con Belgio) — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'FIUME') {
        return {
          code: 'ITA',
          title: "Regno d'Italia — Governatorato Militare Gen. Gaetano Giardino (17 Set 1923 – 16 Mar 1924)",
          openTarget: 'ITA',
        };
      }
      if (code === 'DOM') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare della Repubblica Dominicana (1916 – Set 1924)',
          openTarget: 'USA',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Guardia di Legazione USA a Managua (Ritiro Ago 1925)',
          openTarget: 'USA',
        };
      }
      if (code === 'JAP' && fidUpper === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
        return {
          code: 'SOV',
          title: 'URSS / RSFS Russa — Sakhalin Settentrionale ancora Occupata dal Giappone (Ritiro 15 Mag 1925)',
          openTarget: 'SOV',
        };
      }
      if (
        code === 'BUKHARA' || code === 'KHOREZM' || code === 'HEJAZ' || code === 'RIF' ||
        code === 'ASIR' || code === 'SAAR' || code === 'SENUSSI' || code === 'SAU' ||
        code === 'BEIYANG' || code === 'LIT' || code === 'NEP'
      ) {
        return null;
      }
      if (code === 'UK') {
        if (fidUpper.startsWith('UKN')) return null; // NO UK_NI_1924 prima del 1° Lug 1924
        if (fidUpper === 'HIST_XX_SOUTHERN_RHODESIA') return null; // NO SRHOD_1924 prima dell'11 Ago 1924
        if (fidUpper === 'MY03') return null; // NO KEL_1924 prima del 1° Gen 1924
        if (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')) return null;
        if (fidUpper === 'HB_PALESTINE' || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') || resNameLower.includes('palestin')) return null;
        if (fidUpper === 'SO_OLTREGIUBA') {
          return {
            code: 'KEN_1921',
            title: 'Colonia e Protettorato del Kenya — Oltre Giuba / Jubaland (Pre-Trattato 15 Lug 1924)',
            openTarget: 'KEN_1921',
          };
        }
        if (fidUpper.startsWith('IQ')) {
          return {
            code: 'IRQ_1921',
            title: "Regno d'Iraq — Mandato UK (IRQ_1921 · Mosul Contesa dalla Turchia)",
            openTarget: 'IRQ_1921',
          };
        }
        if (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman')) {
          return { code: 'JOR_1921', title: 'Emirato di Transgiordania — Mandato UK (Autonomia Mag 1923)', openTarget: 'JOR_1921' };
        }
        if (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein')) {
          return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico (Pre-1932)', openTarget: 'BHR_1820' };
        }
      }
      if (code === 'USA' && (fidUpper === 'US_AK' || resNameLower.includes('alaska'))) return null;
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return { code: 'PHL', title: 'Governo Insulare delle Isole Filippine (Sovranità USA)', openTarget: 'PHL' };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Amm. Peruviana)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') || fidUpper.startsWith('TR63') || resNameLower.includes('syria') || resNameLower.includes('siria') || resNameLower.includes('hatay') || resNameLower.includes('alexandretta') || resNameLower.includes('alessandretta'))
      ) {
        return { code: 'SYR_MANDATE_1925', title: 'Mandato Francese del Levante — Federazione Siriana (In Vigore 29 Set 1923)', openTarget: 'SYR_MANDATE_1925' };
      }
      if (code === 'SOV') {
        if (fidUpper === 'SOV_ADM1_BLR_100_GOMEL' || fidUpper === 'SOV_ADM1_BLR_101_VITEBSK' || fidUpper === 'SOV_ADM1_BLR_102_MOGILEV') {
          return { code: 'RUS_SFSR_1918', title: "RSFS Russa — Pre-1° Allargamento RSS Bielorussa (Mar 1924)", openTarget: 'RUS_SFSR_1918' };
        }
        if (fidUpper === 'SOV_ADM1_BLR_103_MINSK' || fidUpper === 'SOV_BYAHOML_BSSR') {
          return { code: 'BLR_SSR_1919', title: 'RSS Bielorussa — Perimetro Ridotto Pre-1924 (Minsk)', openTarget: 'BLR_SSR_1919' };
        }
        if (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_')) {
          return { code: 'UKR_SSR_1919', title: 'RSS Ucraina (Charkov · Pre-RSSA Moldava Ott 1924)', openTarget: 'UKR_SSR_1919' };
        }
        if (fidUpper.startsWith('SOV_ADM1_ARM_') || fidUpper.startsWith('SOV_ADM1_AZE_') || fidUpper.startsWith('SOV_ADM1_GEO_')) {
          return { code: 'TSFSR_1922', title: 'RSFS Transcaucasica (1922–1936)', openTarget: 'TSFSR_1922' };
        }
        return { code: 'RUS_SFSR_1918', title: 'RSFS Russa — Costituzione 1918–1925 (incl. RSSA Turkestan & Kirghisa)', openTarget: 'RUS_SFSR_1918' };
      }
      step = 0;
      break;
    }
    case 97: {
      // Scenario DIC 1924 (Step 97): Ruhr/Düsseldorf (DEA1*/DEA5*) & TUTTE le 3 zone renane ANCORA occupate,
      // Sakhalin Nord JAP (co-flag SOV), DOM libera da USA, NIC guardia USA, URSS 4 SSR + delimitazione Asia Centrale,
      // RUS_SFSR_1918 (pre-11 mag 1925), HEJAZ/RIF/ASIR indipendenti, NO PAL_MANDATE_1927, NO US_ALASKA_1927, NO UK_IOM!
      if (code === 'GER') {
        if (fidUpper.startsWith('DEA1') || fidUpper.startsWith('DEA5')) {
          return {
            code: 'FRA',
            title: 'Francia e Belgio — Occupazione Militare della Ruhr / Düsseldorf–Duisburg (Evacuazione Lug–Ago 1925)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEA2')) {
          return {
            code: 'UK',
            title: 'Regno Unito (con Belgio) — 1ª Zona d’Occupazione della Renania (Colonia · Evacuazione 31 Gen 1926)',
            openTarget: 'UK',
          };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese (con Belgio) — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'JAP' && fidUpper === 'SOV_ADM1_RUS_50_SAKHALIN_OBLAST') {
        return {
          code: 'SOV',
          title: 'URSS / RSFS Russa — Sakhalin Settentrionale ancora Occupata dal Giappone (Ritiro 15 Mag 1925)',
          openTarget: 'SOV',
        };
      }
      if (code === 'DOM' || code === 'HEJAZ' || code === 'RIF' || code === 'ASIR' || code === 'SAAR' || code === 'SENUSSI' || code === 'SAU' || code === 'BEIYANG') return null;
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Guardia di Legazione USA ancora Presente a Managua (Ritiro Ago 1925)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper === 'SO_OLTREGIUBA') {
        return {
          code: 'KEN_1921',
          title: 'Colonia e Protettorato del Kenya — Oltre Giuba / Jubaland (Cessione all’Italia 29 Giu 1925)',
          openTarget: 'KEN_1921',
        };
      }
      if (code === 'UK' && fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || (code === 'UK' && (resNameLower.includes('isle of man') || resNameLower.includes('isola di man')))) return null;
      if (code === 'UK' && (fidUpper === 'HB_PALESTINE' || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') || resNameLower.includes('palestin'))) return null;
      if (code === 'USA' && (fidUpper === 'US_AK' || resNameLower.includes('alaska'))) return null;
      if (
        code === 'UK' &&
        (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman'))
      ) {
        return { code: 'JOR_1921', title: "Emirato di Transgiordania — Pre-Annessione Ma'an e Aqaba (Giu 1925)", openTarget: 'JOR_1921' };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return { code: 'COL', title: 'Repubblica di Colombia — Disputa su Leticia (Amm. Peruviana)', openTarget: 'COL' };
      }
      if (code === 'NFLD') {
        return { code: 'UK', title: 'Impero Britannico — Dominion di Terranova (Labrador Conteso)', openTarget: 'UK' };
      }
      if (code === 'HAI') {
        return { code: 'USA', title: 'Stati Uniti — Occupazione Militare di Haiti (1915–1934)', openTarget: 'USA' };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return { code: 'IRQ', title: "Regno d'Iraq — Linea di Bruxelles su Mosul (29 Ott 1924)", openTarget: 'IRQ' };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') || fidUpper.startsWith('TR63') || resNameLower.includes('syria') || resNameLower.includes('siria') || resNameLower.includes('hatay') || resNameLower.includes('alexandretta') || resNameLower.includes('alessandretta'))
      ) {
        return { code: 'SYR_MANDATE_1925', title: 'Mandato Francese del Levante — Federazione / Stato di Siria (Pre-Rivolta Lug 1925)', openTarget: 'SYR_MANDATE_1925' };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return { code: 'BHR_1820', title: 'Sceiccato del Bahrein — Protettorato Britannico (Pre-1932)', openTarget: 'BHR_1820' };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return { code: 'PHL', title: 'Governo Insulare delle Isole Filippine (Sovranità USA)', openTarget: 'PHL' };
      }
      if (code === 'SOV') {
        if (fidUpper === 'SOV_ADM1_BLR_100_GOMEL') {
          return { code: 'RUS_SFSR_1918', title: "RSFS Russa — Gubernija di Gomel' (Pre-BSSR Dic 1926)", openTarget: 'RUS_SFSR_1918' };
        }
        if (fidUpper.startsWith('SOV_ADM1_BLR_') || fidUpper === 'SOV_BYAHOML_BSSR') {
          return { code: 'BLR_SSR_1919', title: 'RSS Bielorussa — 1° Allargamento Mar 1924 (BLR_SSR_1919)', openTarget: 'BLR_SSR_1919' };
        }
        if (fidUpper.startsWith('SOV_ADM1_TKM_')) {
          return { code: 'TKM_SSR_1925', title: 'RSS Turkmena — Delimitazione 27 Ott 1924 (Ratifica 13 Mag 1925)', openTarget: 'TKM_SSR_1925' };
        }
        if (fidUpper.startsWith('SOV_ADM1_UZB_') || fidUpper.startsWith('SOV_ADM1_TJK_')) {
          return { code: 'UZB_SSR_1925', title: 'RSS Uzbeka (incl. RSSA Tagika 14 Ott 1924 · Ratifica 13 Mag 1925)', openTarget: 'UZB_SSR_1925' };
        }
        if (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_')) {
          return { code: 'UKR_SSR_1919', title: 'RSS Ucraina (incl. RSSA Moldava 12 Ott 1924 · Charkov)', openTarget: 'UKR_SSR_1919' };
        }
        if (fidUpper.startsWith('SOV_ADM1_ARM_') || fidUpper.startsWith('SOV_ADM1_AZE_') || fidUpper.startsWith('SOV_ADM1_GEO_')) {
          return { code: 'TSFSR_1922', title: "RSFS Transcaucasica (Rivolta d'Agosto in Georgia 1924)", openTarget: 'TSFSR_1922' };
        }
        return { code: 'RUS_SFSR_1918', title: 'RSFS Russa — Bandiera Costituzione 1918–1925 (Pre-11 Mag 1925)', openTarget: 'RUS_SFSR_1918' };
      }
      step = 0;
      break;
    }
    case 96: {
      // Scenario DIC 1925 (Step 96): Ruhr/Düsseldorf evacuate (DEA1*/DEA5* null), Colonia 1ª Zona ANCORA occupata UK/BEL (DEA2*),
      // Zone 2+3 FRA/UK, Gomel' ancora RSFSR (RUS_SFSR_1925), TKM_SSR_1925, UZB_SSR_1925, BLR_SSR_1919, UKR_SSR_1919,
      // NIC senza Marines USA, RIF/ASIR indipendenti, NO PAL_MANDATE_1927, NO US_ALASKA_1927, NO UK_IOM, JOR_1921!
      if (code === 'GER') {
        if (fidUpper.startsWith('DEA1') || fidUpper.startsWith('DEA5')) {
          return null; // Ruhr, Düsseldorf e Duisburg evacuate lug–ago 1925 (resta DMZ)
        }
        if (fidUpper.startsWith('DEA2')) {
          return {
            code: 'UK',
            title: 'Regno Unito (con Belgio) — 1ª Zona d’Occupazione della Renania (Colonia · Evacuazione 31 Gen 1926)',
            openTarget: 'UK',
          };
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese (con Belgio) — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri · Evacuazione Nov 1929)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato · Evacuazione 30 Giu 1930)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden · Evacuazione Dic 1929)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'RIF' || code === 'ASIR' || code === 'NIC' || code === 'SAAR' || code === 'SENUSSI' || code === 'SAU' || code === 'BEIYANG') return null;
      if (code === 'UK' && (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man'))) {
        return null;
      }
      if (code === 'UK' && (fidUpper === 'HB_PALESTINE' || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') || resNameLower.includes('palestin'))) {
        return null;
      }
      if (code === 'USA' && (fidUpper === 'US_AK' || resNameLower.includes('alaska'))) {
        return null;
      }
      if (
        code === 'UK' &&
        (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman'))
      ) {
        return {
          code: 'JOR_1921',
          title: "Emirato di Transgiordania — Ma'an & Aqaba Incorporate Giu 1925 (JOR_1921 senza Stella)",
          openTarget: 'JOR_1921',
        };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return {
          code: 'COL',
          title: 'Repubblica di Colombia — Disputa su Leticia (Amm. Peruviana)',
          openTarget: 'COL',
        };
      }
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Labrador Conteso · Pre-1° Mar 1927)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Lodo Mosul 16 Dic 1925 Contestato da Turchia)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Grande Rivolta Siriana al Culmine)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      if (code === 'SOV' && fidUpper === 'SOV_ADM1_BLR_100_GOMEL') {
        return {
          code: 'RUS_SFSR_1925',
          title: "RSFS Russa — Gubernija di Gomel' (Trasferita alla RSS Bielorussa solo il 6 Dic 1926)",
          openTarget: 'RUS_SFSR_1925',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_BLR_') || fidUpper === 'SOV_BYAHOML_BSSR')) {
        return {
          code: 'BLR_SSR_1919',
          title: 'RSS Bielorussa — Bandiera Costituzionale 1919–1927 (Pre-Allargamento Gomel’ Dic 1926)',
          openTarget: 'BLR_SSR_1919',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_TKM_')) {
        return {
          code: 'TKM_SSR_1925',
          title: 'RSS Turkmena — Bandiera di Transizione 1925 (Ammessa 13 Mag 1925 · Pre-Ott 1926)',
          openTarget: 'TKM_SSR_1925',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UZB_') || fidUpper.startsWith('SOV_ADM1_TJK_'))) {
        return {
          code: 'UZB_SSR_1925',
          title: 'RSS Uzbeka (1925–1927 · Ammessa 13 Mag 1925 · Incl. RSSA Tagika · URSS 6 SSR)',
          openTarget: 'UZB_SSR_1925',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_'))) {
        return {
          code: 'UKR_SSR_1919',
          title: 'RSS Ucraina (incl. RSSA Moldava) — Bandiera Costituzionale 1919–1929 (Capitale Charkov)',
          openTarget: 'UKR_SSR_1919',
        };
      }
      step = 0;
      break;
    }
    case 95: {
      // Scenario DIC 1926 (Step 95): Colonia (1ª Zona DEA2*) evacuata 31 gen 1926, Zone 2+3 ancora FRA/UK,
      // BEIYANG (zero JAP Shandong), NO UK_IOM (pre-1929), NO PAL_MANDATE_1927 (pre-1927), NO US_ALASKA_1927 (pre-May 1927),
      // JOR_1921 (pre-1928), URSS 6 SSR (BLR_SSR_1919 incl. Gomel', UZB_SSR_1925 su UZB+TJK, UKR_SSR_1919),
      // NO Ararat (TRA21 = TUR), Leticia PRU (COL), NO VAT!
      if (code === 'GER') {
        if (fidUpper.startsWith('DEA2')) {
          return null; // 1ª Zona (Colonia) evacuata il 31 gennaio 1926 (resta DMZ)
        }
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese (con Belgio) — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri · Evacuazione Nov 1929)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato · Evacuazione 30 Giu 1930)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden · Evacuazione Dic 1929)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'SAAR' || code === 'SENUSSI' || code === 'SAU' || code === 'BEIYANG') return null;
      if (code === 'UK' && (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man'))) {
        return null; // UK_IOM adottata solo il 27 agosto 1929
      }
      if (
        code === 'UK' &&
        (fidUpper === 'HB_PALESTINE' || fidUpper.startsWith('IL') || fidUpper.startsWith('PS') || resNameLower.includes('palestin'))
      ) {
        return null; // PAL_MANDATE_1927 adottata solo nel 1927
      }
      if (code === 'USA' && (fidUpper === 'US_AK' || resNameLower.includes('alaska'))) {
        return null; // US_ALASKA_1927 adottata solo il 2 maggio 1927
      }
      if (
        code === 'UK' &&
        (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman'))
      ) {
        return {
          code: 'JOR_1921',
          title: 'Emirato di Transgiordania — Bandiera 1921–1928 (Senza Stella · Pre-16 Apr 1928)',
          openTarget: 'JOR_1921',
        };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return {
          code: 'COL',
          title: 'Repubblica di Colombia — Trattato Salomón–Lozano (Leticia sotto Amm. Peruviana · Consegna Ago 1930)',
          openTarget: 'COL',
        };
      }
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Labrador Interno ancora Conteso pre-1° Mar 1927)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Sbarco Marines in Nicaragua (Guerra Civile Costituzionalista Dic 1926 · Pre-Espino Negro Mag 1927)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Mosul Confermata dal Trattato di Ankara 5 Giu 1926)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Grande Rivolta Siriana Ancora Attiva)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_BLR_') || fidUpper === 'SOV_BYAHOML_BSSR')) {
        return {
          code: 'BLR_SSR_1919',
          title: "RSS Bielorussa — Bandiera Costituzionale 1919–1927 (Include Gomel' e Rečyca dal 6 Dic 1926)",
          openTarget: 'BLR_SSR_1919',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UZB_') || fidUpper.startsWith('SOV_ADM1_TJK_'))) {
        return {
          code: 'UZB_SSR_1925',
          title: 'RSS Uzbeka (1925–1927 · Incl. RSSA Tagika · URSS ancora a 6 SSR)',
          openTarget: 'UZB_SSR_1925',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_'))) {
        return {
          code: 'UKR_SSR_1919',
          title: 'RSS Ucraina (incl. RSSA Moldava) — Bandiera Costituzionale 1919–1929 (Capitale Charkov)',
          openTarget: 'UKR_SSR_1919',
        };
      }
      step = 0;
      break;
    }
    case 94: {
      // Scenario DIC 1927 (Step 94): BEIYANG (zero JAP Shandong), Renania Zone 2+3 occupate,
      // NO UK_IOM (pre-27 ago 1929), JOR_1921 (pre-16 apr 1928), URSS 6 SSR, Ararat (TUR), Leticia PRU (COL), NO VAT!
      if (code === 'GER') {
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese (con Belgio) — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri · Evacuazione Nov 1929)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato · Evacuazione 30 Giu 1930)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden · Evacuazione Dic 1929)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'SAAR' || code === 'SENUSSI' || code === 'CCP_CHI' || code === 'SAU' || code === 'BEIYANG') return null;
      if (code === 'UK' && (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man'))) {
        return null; // UK_IOM adottata solo il 27 agosto 1929
      }
      if (
        code === 'UK' &&
        (fidUpper.startsWith('JO') || fidUpper === 'HIST_XX_TRANSJORDAN' || resNameLower.includes('transjordan') || resNameLower.includes('giordania') || resNameLower.includes('amman'))
      ) {
        return {
          code: 'JOR_1921',
          title: 'Emirato di Transgiordania — Bandiera 1921–1928 (Senza Stella · Pre-16 Apr 1928)',
          openTarget: 'JOR_1921',
        };
      }
      if (code === 'ARARAT') {
        return {
          code: 'TUR',
          title: 'Repubblica di Turchia — Sovranità Rivendicata sul Monte Ararat (Repressione Set 1930)',
          openTarget: 'TUR',
        };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return {
          code: 'COL',
          title: 'Repubblica di Colombia — Trattato Salomón–Lozano (Approvazione Congresso Perù Dic 1927 · Consegna Ago 1930)',
          openTarget: 'COL',
        };
      }
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Labrador Assegnato 1° Mar 1927)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare del Nicaragua (Espino Negro 4 Mag 1927 · Guerriglia Sandino / Ocotal)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Pre-Indip. 1932)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Fine Grande Rivolta Siriana Metà 1927)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UZB_') || fidUpper.startsWith('SOV_ADM1_TJK_'))) {
        return {
          code: 'UZB_SSR_1927',
          title: 'RSS Uzbeka (incl. RSSA Tagika fino al 5 Dic 1929 — URSS ancora a 6 SSR)',
          openTarget: 'UZB_SSR_1927',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_'))) {
        return {
          code: 'UKR_SSR_1919',
          title: 'RSS Ucraina (incl. RSSA Moldava) — Bandiera Costituzionale 1919–1929 (Capitale Charkov · Pre-Riforma 15 Mag 1929)',
          openTarget: 'UKR_SSR_1919',
        };
      }
      step = 0;
      break;
    }
    case 93: {
      // Scenario DIC 1928 (Step 93): Renania Zone 2+3 occupate, Jinan JAP su Shandong, NO UK_IOM (pre-27 ago 1929),
      // URSS 6 SSR (UZB_SSR_1927 su UZB+TJK, UKR_SSR_1919 su UKR), Ararat attiva (TUR), Leticia PRU (COL), NO VAT!
      if (code === 'GER') {
        if (fidUpper.startsWith('DEB1') || fidUpper.startsWith('DEB2')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 2ª Zona d’Occupazione della Renania (Coblenza/Treviri · Evacuazione Nov 1929)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper.startsWith('DEB3')) {
          return {
            code: 'FRA',
            title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza/Palatinato · Evacuazione 30 Giu 1930)',
            openTarget: 'FRA',
          };
        }
        if (fidUpper === 'DE714') {
          return {
            code: 'UK',
            title: 'Regno Unito — 2ª Zona d’Occupazione della Renania (BAOR Wiesbaden · Evacuazione Dic 1929)',
            openTarget: 'UK',
          };
        }
        return null;
      }
      if (code === 'SAAR' || code === 'SENUSSI' || code === 'CCP_CHI' || code === 'SAU') return null;
      if (code === 'CHI' && fidUpper === 'CHN_SHANDONG') {
        return {
          code: 'JAP',
          title: 'Impero del Giappone — Occupazione Militare Temporanea di Jinan & Corridoio Ferroviario (Incidente di Jinan · Mag 1928 – Mag 1929)',
          openTarget: 'JAP',
        };
      }
      if (code === 'UK' && (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man'))) {
        return null; // UK_IOM adottata solo il 27 agosto 1929
      }
      if (code === 'ARARAT') {
        return {
          code: 'TUR',
          title: 'Repubblica di Turchia — Sovranità Rivendicata sul Monte Ararat (Repressione Set 1930)',
          openTarget: 'TUR',
        };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return {
          code: 'COL',
          title: 'Repubblica di Colombia — Trattato Salomón–Lozano Ratificato 19 Mar 1928 (Consegna Fisica Ago 1930)',
          openTarget: 'COL',
        };
      }
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Pre-Statuto di Westminster 11 Dic 1931)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare del Nicaragua (1912 – 2 Gen 1933 · Elezione Moncada Nov 1928 & Guerriglia Sandino)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Red Line Agreement 31 Lug 1928 · Indip. 1932)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Pre-Tricolore 3 Stelle 1932)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UZB_') || fidUpper.startsWith('SOV_ADM1_TJK_'))) {
        return {
          code: 'UZB_SSR_1927',
          title: 'RSS Uzbeka (incl. RSSA Tagika fino al 5 Dic 1929 — URSS ancora a 6 SSR)',
          openTarget: 'UZB_SSR_1927',
        };
      }
      if (code === 'SOV' && (fidUpper.startsWith('SOV_ADM1_UKR_') || fidUpper.startsWith('SOV_MASSR_'))) {
        return {
          code: 'UKR_SSR_1919',
          title: 'RSS Ucraina (incl. RSSA Moldava) — Bandiera Costituzionale 1919–1929 (Capitale Charkov · Pre-Riforma 15 Mag 1929)',
          openTarget: 'UKR_SSR_1919',
        };
      }
      step = 0;
      break;
    }
    case 92: {
      // Scenario DIC 1929 (Step 92): 3ª Zona Renania Magonza/Palatinato FRA (DEB3*), Ararat attiva (co-flag TUR), Leticia PRU (co-flag COL), Vaticano VAT, Fezzan+Kufra SENUSSI, RSS Tagika/Uzbeka 1929, Iraq Mandato UK, Siria 1925, Bahrein 1820, Marines USA NIC+HAI
      if (code === 'GER' && fidUpper.startsWith('DEB3')) {
        return {
          code: 'FRA',
          title: 'Repubblica Francese — 3ª Zona d’Occupazione della Renania (Magonza & Palatinato · Evacuata il 30 Giu 1930)',
          openTarget: 'FRA',
        };
      }
      if (code === 'GER' || code === 'SAAR' || code === 'SENUSSI' || code === 'CCP_CHI' || code === 'SAU' || code === 'VAT') return null;
      if (code === 'ARARAT') {
        return {
          code: 'TUR',
          title: 'Repubblica di Turchia — Sovranità Rivendicata sul Monte Ararat (Repressione Set 1930)',
          openTarget: 'TUR',
        };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return {
          code: 'COL',
          title: 'Repubblica di Colombia — Trattato Salomón–Lozano (Consegna Fisica di Leticia nell’Ago 1930)',
          openTarget: 'COL',
        };
      }
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Pre-Statuto di Westminster 11 Dic 1931)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934 · Massacro Les Cayes 6 Dic 1929)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare del Nicaragua (1912 – 2 Gen 1933 · Guerriglia Sandino)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Pre-Trattato Anglo-Iracheno 30 Giu 1930 · Indip. 1932)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Pre-Tricolore 3 Stelle 1932)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_UZB_')) {
        return {
          code: 'UZB_SSR_1929',
          title: 'RSS Uzbeka — Bandiera Costituzionale 1929–1931 (Staccato Chodžent per RSS Tagika)',
          openTarget: 'UZB_SSR_1929',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_TJK_')) {
        return {
          code: 'TJK_SSR_1929',
          title: 'RSS Tagika — 7ª Repubblica dell’Unione (5 Dic 1929 · Stalinabad · Alfabeto Latino)',
          openTarget: 'TJK_SSR_1929',
        };
      }
      step = 0;
      break;
    }
    case 91: {
      // Scenario DIC 1930 (Step 91 — nuova prima tappa cronologica assoluta): Regno di Spagna (SPR_1785), Senussi Kufra, Weimar pura, Hejaz-Nejd, Jiangxi pre-Ruijin, Iraq Mandato UK, Groenlandia 100% DEN, Leticia COL, Marines USA NIC+HAI, Siria 1925, Bahrein 1820, UZB/TJK SSR 1929
      if (code === 'GER' || code === 'SAAR' || code === 'SENUSSI' || code === 'CCP_CHI' || code === 'SAU') return null;
      if (code === 'COL' && fidUpper === 'COL_LETICIA') return null;
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Pre-Statuto di Westminster 11 Dic 1931)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare del Nicaragua (1912 – 2 Gen 1933 · Guerriglia Sandino)',
          openTarget: 'USA',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Trattato Anglo-Iracheno 30 Giu 1930 · Indipendenza 3 Ott 1932)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Pre-Tricolore 3 Stelle 1932)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_UZB_')) {
        return {
          code: 'UZB_SSR_1929',
          title: 'RSS Uzbeka — Bandiera Costituzionale 1929–1931 (Pre-Feb 1931)',
          openTarget: 'UZB_SSR_1929',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_TJK_')) {
        return {
          code: 'TJK_SSR_1929',
          title: 'RSS Tagika — Prima Bandiera SSR 1929–1931 (Elevata a SSR 16 Ott 1929)',
          openTarget: 'TJK_SSR_1929',
        };
      }
      step = 0;
      break;
    }
    case 90: {
      // Scenario DIC 1931 (Step 90 — nuova prima tappa cronologica assoluta): Weimar pura, Iraq Mandato UK, Hejaz-Nejd, Ruijin, Eirik Raudes Land NOR (SE DEN), Leticia COL, Marines USA NIC+HAI, Siria 1925, Bahrein 1820
      if (code === 'GER' || code === 'SAAR' || code === 'CCP_CHI' || code === 'SAU') return null;
      if (code === 'COL' && fidUpper === 'COL_LETICIA') return null;
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Statuto di Westminster non ancora ratificato)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare del Nicaragua (1912 – 2 Gen 1933 · Guerriglia Sandino)',
          openTarget: 'USA',
        };
      }
      if (code === 'NOR' && fidUpper === 'GL_EIRIK_RAUDES_LAND') {
        return {
          code: 'DEN',
          title: 'Regno di Danimarca — Sovranità Contesa su Eirik Raudes Land (CPGI fino al 5 Apr 1933)',
          openTarget: 'DEN',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('IQ')) {
        return {
          code: 'IRQ',
          title: "Regno d'Iraq — Mandato Britannico SdN (Bandiera 1924 · Indipendenza 3 Ott 1932)",
          openTarget: 'IRQ',
        };
      }
      if (
        (code === 'FRA' || code === 'F_SYR') &&
        (fidUpper.startsWith('SYR_') ||
          fidUpper.startsWith('TR63') ||
          resNameLower.includes('syria') ||
          resNameLower.includes('siria') ||
          resNameLower.includes('hatay') ||
          resNameLower.includes('alexandretta') ||
          resNameLower.includes('alessandretta'))
      ) {
        return {
          code: 'SYR_MANDATE_1925',
          title: 'Stato di Siria sotto Mandato Francese (1925–1931 · Pre-Tricolore 3 Stelle 1932)',
          openTarget: 'SYR_MANDATE_1925',
        };
      }
      if (code === 'UK' && (fidUpper.includes('BAHRAIN') || resNameLower.includes('bahrain') || resNameLower.includes('bahrein'))) {
        return {
          code: 'BHR_1820',
          title: 'Sceiccato del Bahrein — Protettorato Britannico (Bandiera Pre-1932)',
          openTarget: 'BHR_1820',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      step = 0;
      break;
    }
    case 89: {
      // Scenario DIC 1932 (Step 89 — nuova prima tappa cronologica assoluta): Weimar pura, Leticia PRU, Groenlandia NOR, Marines USA NIC+HAI
      if (code === 'GER' || code === 'SAAR' || code === 'IRQ') return null;
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (code === 'NIC') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Ultimi Giorni dell’Occupazione Militare del Nicaragua (Ritiro 2 Gen 1933)',
          openTarget: 'USA',
        };
      }
      if (code === 'NOR' && (fidUpper === 'GL_EIRIK_RAUDES_LAND' || fidUpper === 'GL_SE_GREENLAND')) {
        return {
          code: 'DEN',
          title: 'Regno di Danimarca — Sovranità Contesa sulla Groenlandia Orientale (CPGI fino al 5 Apr 1933)',
          openTarget: 'DEN',
        };
      }
      if (code === 'PRU' && fidUpper === 'COL_LETICIA') {
        return {
          code: 'COL',
          title: 'Repubblica di Colombia — Territorio Conteso di Leticia (Occupazione Peruviana 1° Set 1932)',
          openTarget: 'COL',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA)',
          openTarget: 'PHL',
        };
      }
      step = 0;
      break;
    }
    case 88: {
      // Scenario DIC 1933 (Step 88 — nuova prima tappa cronologica assoluta): co-bandiere storiche 1933 + fallback a step 0
      if (code === 'SAAR' || code === 'SDN_LETICIA' || code === 'FPG' || code === 'ETR_1933' || code === 'NIC') {
        return null;
      }
      if (code === 'NFLD') {
        return {
          code: 'UK',
          title: 'Impero Britannico — Dominion Autonomo di Terranova (Pre-Commission of Government 16 Feb 1934)',
          openTarget: 'UK',
        };
      }
      if (code === 'HAI') {
        return {
          code: 'USA',
          title: 'Stati Uniti — Occupazione Militare di Haiti (1915 – 15 Ago 1934)',
          openTarget: 'USA',
        };
      }
      if (display === 'GER_1933') {
        return {
          code: 'GER',
          title: 'Reich Tedesco — Bandiera con Svastica Co-Ufficiale (12 Mar 1933 – 15 Set 1935)',
          openTarget: 'GER',
        };
      }
      if (code === 'GER') {
        return {
          code: 'GER_1933',
          title: 'Reich Tedesco — Tricolore Imperiale Nero-Bianco-Rosso (Bandiera Co-Ufficiale 12 Mar 1933 – 15 Set 1935)',
          openTarget: 'GER_1933',
        };
      }
      if (code === 'YEM' && fidUpper === 'SA10') {
        return {
          code: 'SAU',
          title: "Regno dell'Arabia Saudita — Oasi Contesa di Najran (Occupazione Yemenita Nov 1933)",
          openTarget: 'SAU',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Sovranità USA · Pre-Tydings–McDuffie Mar 1934)',
          openTarget: 'PHL',
        };
      }
      step = 0;
      break;
    }
    case 87: {
      // Scenario DIC 1934 (Step 87 — prima tappa cronologica assoluta): co-bandiere storiche 1934 + fallback a step 0
      if (code === 'SAAR') return null; // Mandato SdN, NON protettorato francese
      if (display === 'GER_1933') {
        return {
          code: 'GER',
          title: 'Reich Tedesco — Bandiera con Svastica Co-Ufficiale (12 Mar 1933 – 15 Set 1935)',
          openTarget: 'GER',
        };
      }
      if (code === 'GER') {
        return {
          code: 'GER_1933',
          title: 'Reich Tedesco — Tricolore Imperiale Nero-Bianco-Rosso (Bandiera Co-Ufficiale 12 Mar 1933 – 15 Set 1935)',
          openTarget: 'GER_1933',
        };
      }
      if (code === 'USA' && fidUpper.startsWith('PH')) {
        return {
          code: 'PHL',
          title: 'Governo Insulare delle Isole Filippine (Tydings–McDuffie Act 24 Mar 1934 · Sovranità USA Pre-Commonwealth)',
          openTarget: 'PHL',
        };
      }
      step = 0;
      break;
    }
    case 86: {
      // Scenario DIC 1935 (Step 86 — prima tappa cronologica assoluta): co-bandiere storiche 1935 + fallback a step 0
      if (code === 'EAST_HEBEI') {
        return {
          code: 'JAP',
          title: "Impero del Giappone — Tutela Militare sull'Hebei Orientale (Accordo He–Umezu / Armata del Kwantung)",
          openTarget: 'JAP',
        };
      }
      if (code === 'PHL') {
        return {
          code: 'USA',
          title: "Stati Uniti d'America (Sovranità sul Commonwealth delle Filippine · 15 Novembre 1935)",
          openTarget: 'USA',
        };
      }
      step = 0;
      break;
    }
    case 77: {
      // Scenario DIC 1936 (Step 77 intercalato tra GEN 1936 e MAR 1938): sole co-bandiere storiche 1936 + fallback a step 0
      if (code === 'SPR' && (fidUpper === 'ES213' || fidUpper === 'ES2130')) {
        return {
          code: 'EUS_1936',
          title: 'Governo Autonomo di Euzkadi (Paesi Baschi) — Ikurriña ufficiale (19 Ottobre 1936)',
          openTarget: 'EUS_1936',
        };
      }
      if (code === 'EGY' && (fidUpper === 'EGPTS' || fidUpper === 'EGIS' || fidUpper === 'EGSUZ')) {
        return {
          code: 'UK',
          title: 'Zona Militare Britannica del Canale di Suez — Trattato Anglo-Egiziano (26 Agosto 1936)',
          openTarget: 'UK',
        };
      }
      // Dopo il 5 dicembre 1936 la RSFS Transcaucasica è sciolta: Georgia, Armenia e Azerbaigian sono RSS distinte
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_GEO_')) {
        return {
          code: 'GEO_SSR_1937',
          title: 'RSS Georgiana — Elevata a RSS diretta (Costituzione URSS 5 Dic 1936)',
          openTarget: 'GEO_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_ARM_')) {
        return {
          code: 'ARM_SSR_1937',
          title: 'RSS Armena — Elevata a RSS diretta (Costituzione URSS 5 Dic 1936)',
          openTarget: 'ARM_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_AZE_')) {
        return {
          code: 'AZE_SSR_1937',
          title: 'RSS Azera — Elevata a RSS diretta (Costituzione URSS 5 Dic 1936)',
          openTarget: 'AZE_SSR_1937',
        };
      }
      step = 0;
      break;
    }
    case 78: {
      // Scenario DIC 1937 (Step 78 intercalato tra DIC 1936 e MAR 1938):
      // - ES213 (Vizcaya/Bilbao) ora è SPA -> NESSUN co-flag EUS_1936 (Bilbao caduta il 19 Giu 1937)
      // - Birmania (MM_*) e Aden (YEAD / HB_ADEN) separate dal Raj (1° Apr 1937) -> BUR_1939 / ADEN_1937
      // - 5 RSS URSS (Costituzioni 1937) -> ARM/AZE/GEO/KAZ/KGZ_SSR_1937
      // - Zona Canale di Suez (EGY) -> UK
      if (code === 'UK' && (fidUpper === 'YEAD' || fidUpper === 'HB_ADEN')) {
        return {
          code: 'ADEN_1937',
          title: "Colonia della Corona di Aden — Colonial Blue Ensign (Separata dall'India Britannica, 1° Aprile 1937)",
          openTarget: 'ADEN_1937',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('MM_')) {
        return {
          code: 'BUR_1939',
          title: "Birmania Britannica — British Burma Blue Ensign con Pavone (Separata dall'India Britannica, 1° Aprile 1937 · Rangoon)",
          openTarget: 'BUR_1939',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_ARM_')) {
        return {
          code: 'ARM_SSR_1937',
          title: 'RSS Armena — Costituzione Sovietica 1937 (URSS)',
          openTarget: 'ARM_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_AZE_')) {
        return {
          code: 'AZE_SSR_1937',
          title: 'RSS Azera — Costituzione Sovietica 1937 (URSS)',
          openTarget: 'AZE_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_GEO_')) {
        return {
          code: 'GEO_SSR_1937',
          title: 'RSS Georgiana — Costituzione Sovietica 1937 (URSS)',
          openTarget: 'GEO_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_KAZ_')) {
        return {
          code: 'KAZ_SSR_1937',
          title: 'RSS Kazaka — Costituzione Sovietica 26 Marzo 1937 (URSS)',
          openTarget: 'KAZ_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_KGZ_')) {
        return {
          code: 'KGZ_SSR_1937',
          title: 'RSS Kirghisa — Costituzione Sovietica 1937 (URSS)',
          openTarget: 'KGZ_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_UZB_')) {
        return {
          code: 'UZB_SSR_1937',
          title: 'RSS Uzbeka — Bandiera costituzionale 14 Feb 1937 (URSS)',
          openTarget: 'UZB_SSR_1937',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_TKM_')) {
        return {
          code: 'TKM_SSR_1937',
          title: 'RSS Turkmena — Bandiera costituzionale 2 Mar 1937 (URSS)',
          openTarget: 'TKM_SSR_1937',
        };
      }
      if (code === 'EGY' && (fidUpper === 'EGPTS' || fidUpper === 'EGIS' || fidUpper === 'EGSUZ')) {
        return {
          code: 'UK',
          title: 'Zona Militare Britannica del Canale di Suez — Trattato Anglo-Egiziano (26 Agosto 1936)',
          openTarget: 'UK',
        };
      }
      step = 0;
      break;
    }
    case 79: {
      // Scenario DIC 1938 (Step 79 intercalato tra OTT 1938 e MAR 1939): fallback a step 2 (zero leak 1939+)
      step = 2;
      break;
    }
    case 80: {
      // Scenario DIC 1939 (Step 80 intercalato tra SET 1939 e GIU 1940):
      // - Protettorato di Boemia e Moravia: doppia insegna GER + BOH_1939 (tricolore ufficiale dal 16 mar 1939)
      // - Resto: fallback a step 5 (SET 1939) -> zero leak 1940+
      if (display === 'BOH_1939') {
        return {
          code: 'GER',
          title: 'Reich Tedesco — Sovranità del Protettorato di Boemia e Moravia (16 Marzo 1939)',
          openTarget: 'GER',
        };
      }
      if (code === 'GER' && BOH_PROTECTORATE_FIDS.has(fidUpper)) {
        return {
          code: 'BOH_1939',
          title: 'Protettorato di Boemia e Moravia — Tricolore ufficiale (16 Marzo 1939 – Maggio 1945)',
          openTarget: 'BOH_1939',
        };
      }
      if (code === 'UK' && fidUpper === 'YEHD') {
        return {
          code: 'ADEN_QUAITI_1939',
          title: "Sultanato Qu'aiti di Shihr e Mukalla — Nuovo Tricolore (2 Ottobre 1939)",
          openTarget: 'ADEN_QUAITI_1939',
        };
      }
      step = 5;
      break;
    }
    case 81: {
      // Scenario DIC 1940 (Step 81 intercalato tra OTT 1940 e APR 1941):
      // - Protettorato di Boemia e Moravia: GER + BOH_1939
      // - RSS Carelo-Finlandese (31 Mar 1940): SOV + KAR_SSR_1940
      // - Švenčionys & Druskininkai (trasferiti dalla BSSR alla RSS Lituana il 6 Nov 1940): SOV + LTU_SSR_1940
      // - Resto: fallback a step 7 (OTT 1940) -> zero leak 1941+
      if (display === 'BOH_1939') {
        return {
          code: 'GER',
          title: 'Reich Tedesco — Sovranità del Protettorato di Boemia e Moravia (16 Marzo 1939)',
          openTarget: 'GER',
        };
      }
      if (code === 'GER' && BOH_PROTECTORATE_FIDS.has(fidUpper)) {
        return {
          code: 'BOH_1939',
          title: 'Protettorato di Boemia e Moravia — Tricolore ufficiale (16 Marzo 1939 – Maggio 1945)',
          openTarget: 'BOH_1939',
        };
      }
      if (code === 'SOV' && KAR_SSR_1940_FIDS.has(fidUpper)) {
        return {
          code: 'KAR_SSR_1940',
          title: 'RSS Carelo-Finlandese — Bandiera rossa bilingue (31 Marzo 1940 – 1953 · URSS)',
          openTarget: 'KAR_SSR_1940',
        };
      }
      if (code === 'SOV' && (fidUpper === 'LT_SVENCIONYS_WILNO' || fidUpper === 'LT_DZUKIJA_PL_DRUSKININKAI')) {
        return {
          code: 'LTU_SSR_1940',
          title: 'RSS Lituana — Švenčionys & Druskininkai (Trasferiti dalla BSSR il 6 Novembre 1940)',
          openTarget: 'LTU_SSR_1940',
        };
      }
      if (code === 'SOV' && fidUpper.startsWith('SOV_ADM1_KAZ_')) {
        return {
          code: 'KAZ_SSR_1940',
          title: 'RSS Kazaka — Bandiera statale cirillica (10 Novembre 1940 – Gen 1953)',
          openTarget: 'KAZ_SSR_1940',
        };
      }
      step = 7;
      break;
    }
    case 82: {
      // Scenario DIC 1942 (Step 82 intercalato tra NOV 1942 e LUG 1943)
      if (code === 'UK' && (fidUpper === 'ETSO' || fidUpper === 'ETSO_SOUTH_IT')) {
        return {
          code: 'ETH',
          title: 'Impero d’Etiopia — Sovranità Formale su Ogaden & Haud (BMA Temporanea · Accordo 31 Gen 1942)',
          openTarget: 'ETH',
        };
      }
      if (code === 'UK' && fidUpper === 'HIST_XX_MADAGASCAR_FRANCE') {
        return {
          code: 'FFL',
          title: 'France Libre — Transizione Amministrativa del Madagascar (Accordo Dic 1942 · Gen. Legentilhomme)',
          openTarget: 'FFL',
        };
      }
      if (display === 'BOH_1939') {
        return {
          code: 'GER',
          title: 'Reich Tedesco — Sovranità del Protettorato di Boemia e Moravia (16 Marzo 1939)',
          openTarget: 'GER',
        };
      }
      if (code === 'GER' && BOH_PROTECTORATE_FIDS.has(fidUpper)) {
        return {
          code: 'BOH_1939',
          title: 'Protettorato di Boemia e Moravia — Tricolore ufficiale (16 Marzo 1939 – Maggio 1945)',
          openTarget: 'BOH_1939',
        };
      }
      step = 11;
      break;
    }
    case 83: {
      // Scenario DIC 1943 (Step 83 intercalato tra SET 1943 e GIU 1944)
      if (code === 'BUR') {
        return {
          code: 'JAP',
          title: 'Impero del Giappone — Occupazione Militare dello Stato di Birmania (1943–1945)',
          openTarget: 'JAP',
        };
      }
      if (code === 'PHI') {
        return {
          code: 'JAP',
          title: 'Impero del Giappone — Occupazione Militare della Seconda Repubblica delle Filippine (1943–1945)',
          openTarget: 'JAP',
        };
      }
      if (code === 'JAP' && fidUpper === 'IN_ANI') {
        return {
          code: 'AZAD_HIND_1943',
          title: "Governo Provvisorio dell'India Libera (Azad Hind — Subhas Chandra Bose, 29 Dic 1943)",
          openTarget: 'AZAD_HIND_1943',
        };
      }
      if (code === 'LBN') {
        return {
          code: 'FRA',
          title: 'CFLN (Francia) — Presenza Militare Residua in Libano fino al 1946',
          openTarget: 'FRA',
        };
      }
      if (code === 'GER' && fidUpper.startsWith('AL')) {
        return {
          code: 'ALB_1943',
          title: "Regno d'Albania — Aquila Bicipite Pre-1939 sotto Occupazione Tedesca (Set 1943 – Nov 1944)",
          openTarget: 'ALB_1943',
        };
      }
      if (code === 'GER' && BOH_PROTECTORATE_FIDS.has(fidUpper)) {
        return {
          code: 'BOH_1939',
          title: 'Protettorato di Boemia e Moravia — Tricolore ufficiale (16 Marzo 1939 – Maggio 1945)',
          openTarget: 'BOH_1939',
        };
      }
      if (code === 'UK' && fidUpper.startsWith('MT')) {
        return {
          code: 'MLT_1943',
          title: 'Colonia della Corona di Malta — Blue Ensign con George Cross (28 Dicembre 1943)',
          openTarget: 'MLT_1943',
        };
      }
      step = 13;
      break;
    }
    case 84: {
      // Scenario DIC 1945 (Step 84 intercalato tra SET 1945 e SET 1947)
      if (code === 'AZR_1945') {
        return {
          code: 'SOV',
          title: "Unione Sovietica — Presidio Militare nell'Iran Settentrionale & Protezione del Governo di Tabriz (Dic 1945)",
          openTarget: 'SOV',
        };
      }
      if ((code === 'VIE' || code === 'DRV') && fidUpper.startsWith('VN')) {
        return {
          code: 'CHI',
          title: 'Repubblica di Cina (KMT) — Presidio Alleato di Disarmo a Nord del 16° Parallelo (Set 1945 – Mar 1946)',
          openTarget: 'CHI',
        };
      }
      if (code === 'FRA' && fidUpper.startsWith('VN')) {
        return {
          code: 'UK',
          title: 'Regno Unito (Forze SEAC / Gen. Gracey) — Presidio Congiunto Anglo-Francese a Sud del 16° Parallelo (Set 1945 – Gen 1946)',
          openTarget: 'UK',
        };
      }
      if (code === 'SYR' || code === 'LEB' || code === 'LBN') {
        return {
          code: 'FRA',
          title: 'Francia (GPRF) — Truppe Residue in Attesa di Evacuazione (Accordo 13 Dic 1945 · Ritiro 1946)',
          openTarget: 'FRA',
        };
      }
      if (code === 'UK' && fidUpper === 'IDJK') {
        return {
          code: 'HOL',
          title: 'Paesi Bassi (NICA) — Rientro Civile-Militare a Batavia/Giacarta sotto Copertura AFNEI Britannica (Dic 1945)',
          openTarget: 'HOL',
        };
      }
      step = 18;
      break;
    }
    case 85: {
      // Scenario DIC 1946 (Step 85 intercalato tra DIC 1945 e SET 1947)
      if (code === 'PHL' || code === 'PHI') return null; // Repubblica indipendente dal 4 Lug 1946
      if (code === 'SYR' || code === 'LEB' || code === 'LBN') return null; // Evacuazione anglo-francese completata (Apr/Dic 1946)
      if (code === 'VIE' || code === 'DRV') return null; // Truppe KMT cinesi evacuate a metà 1946
      if (code === 'FRA' && fidUpper.startsWith('VN')) return null; // SEAC britannico ritirato; CEFEO nella 1ª Guerra d'Indocina
      if (code === 'HOL' && fidUpper === 'IDJK') return null; // AFNEI britannico ritirato il 30 Nov 1946
      if (code === 'UK' && (fidUpper === 'SG01' || resNameLower.includes('singapore'))) {
        return {
          code: 'SGP_1946',
          title: 'Colonia della Corona di Singapore — Blue Ensign Coloniale (1° Aprile 1946 – 1959)',
          openTarget: 'SGP_1946',
        };
      }
      if (
        code === 'UK' &&
        ['MY01', 'MY02', 'MY03', 'MY04', 'MY05', 'MY06', 'MY07', 'MY08', 'MY09', 'MY10', 'MY11', 'MY12', 'MY13', 'MY14', 'MY15', 'MY16'].includes(fidUpper)
      ) {
        return null; // Malayan Union (1° Apr 1946), scioglimento Straits Settlements (31 Mar 1946) & Colonie Sarawak/North Borneo
      }
      step = 18;
      break;
    }
  }
  if (display === 'RAJ_VICEROY') {
    return {
      code: 'RAJ',
      title: 'Impero Anglo-Indiano (British Raj) — Star of India Red Ensign (SdN / ONU, 1885–1947)',
      openTarget: 'RAJ',
    };
  }
  if (display === 'ERI_1952') {
    return {
      code: 'ETH',
      title: "Bandiera dell'Impero d'Etiopia (Sovranità della Federazione Etiopia–Eritrea)",
      openTarget: 'ETH',
    };
  }
  if (
    display === 'PRI_1952' ||
    display === 'US_ALASKA_1927' ||
    display === 'US_HAWAII' ||
    display === 'US_GUAM_1948' ||
    display === 'US_PCZ_1915' ||
    display === 'US_VI_1921'
  ) {
    return {
      code: 'USA',
      title: "Bandiera degli Stati Uniti d'America (Sovranità Federale)",
      openTarget: 'USA',
    };
  }
  if (
    display === 'YUG_SLO_1947' ||
    display === 'YUG_CRO_1947' ||
    display === 'CRO_1990' ||
    display === 'YUG_BIH_1946' ||
    display === 'YUG_MNE_SRB_1947' ||
    display === 'YUG_MKD_1946'
  ) {
    return {
      code: 'DFJ',
      title: 'Repubblica Popolare Federativa di Jugoslavia (FNRJ — Costituzione 1946)',
      openTarget: 'DFJ',
    };
  }
  if (display === 'TIB_SNOW_LION' && step >= 27 && step < 36) {
    return {
      code: 'CCP_CHI',
      title: 'Repubblica Popolare Cinese (Sovranità su Tibet/Xizang — Accordo dei 17 Punti, Mag 1951 – Mar 1959)',
      openTarget: 'CCP_CHI',
    };
  }
  if (display === 'AX_1954') {
    return {
      code: 'FIN',
      title: 'Bandiera della Repubblica di Finlandia (Sovranità Nazionale sulle Isole Åland)',
      openTarget: 'FIN',
    };
  }
  if (display === 'GL_1985') {
    return {
      code: 'DEN',
      title: 'Dannebrog — Regno di Danimarca (Sovranità sulla Groenlandia)',
      openTarget: 'DEN',
    };
  }
  if (display === 'FO_1940') {
    const isBritishOcc = step >= 6 && step < 18;
    return {
      code: isBritishOcc ? 'UK' : 'DEN',
      title: isBritishOcc
        ? 'Union Jack (Occupazione / Protettorato Britannico sulle Fær Øer — Operazione Valentine)'
        : 'Dannebrog — Regno di Danimarca (Sovranità sulle Isole Fær Øer)',
      openTarget: isBritishOcc ? 'UK' : 'DEN',
    };
  }
  if (display === 'SYR_MANDATE_1932' || display === 'LEB_MANDATE_1920') {
    const sov = step >= 6 && step < 9 ? 'VIC_SYR' : 'F_SYR';
    return {
      code: sov,
      title:
        step >= 6 && step < 9
          ? 'Bandiera dello Stato Francese / Alto Commissariato di Vichy nel Levante'
          : 'Tricolore Francese — Potenza Mandataria nel Levante (SdN)',
      openTarget: sov,
    };
  }
  if (display === 'MAR_1915' || display === 'TUN_1831') {
    const sov = step >= 6 && step < 12 ? 'VIC_NAF' : step >= 12 ? 'FRA' : 'F_NAF';
    return {
      code: sov,
      title:
        step >= 6 && step < 12
          ? 'Bandiera dello Stato Francese (Regime di Vichy in Nord Africa)'
          : 'Tricolore della Repubblica Francese — Potenza Protettrice (Trattati di Bardo / Fès)',
      openTarget: sov,
    };
  }
  if (display === 'CAM_1863' || display === 'CAM_1948' || display === 'LAO_1893' || display === 'ANNAM_1920') {
    const sov = step >= 7 && step < 19 ? 'VIC_IND' : step >= 19 ? 'FRA' : 'F_IND';
    return {
      code: sov,
      title:
        step >= 7 && step < 19
          ? "Bandiera dello Stato Francese — Governo Generale dell'Indocina (Amm. Decoux)"
          : "Tricolore Francese — Union Indochinoise",
      openTarget: sov,
    };
  }
  if (
    display === 'PAL_MANDATE_1927' ||
    display === 'JOR_1921' ||
    display === 'JOR_1928' ||
    display === 'CYP_1922' ||
    display === 'MLT_1923' ||
    display === 'HKG_1876' ||
    display === 'STRAITS_1925' ||
    display === 'FMS_1895' ||
    display === 'JOH_1871' ||
    display === 'KED_1912' ||
    display === 'KEL_1924' ||
    display === 'PER_1870' ||
    display === 'TRG_1933' ||
    display === 'BRU_1906' ||
    display === 'BRU_1959' ||
    display === 'SGP_1946' ||
    display === 'SGP_1959' ||
    display === 'MAL_FED_1948' ||
    display === 'MAL_FED_1950' ||
    display === 'SARAWAK_1870' ||
    display === 'NORTH_BORNEO_1902' ||
    display === 'SRHOD_1924' ||
    display === 'SRHOD_1963' ||
    display === 'RHO_1964' ||
    display === 'NRHOD_1939' ||
    display === 'NYAS_1925' ||
    display === 'ZAN_PROT' ||
    display === 'NFLD_1904' ||
    display === 'BUR_1939' ||
    display === 'CEY_1875' ||
    display === 'GHA_COLONIAL' ||
    display === 'NGA_1914' ||
    display === 'NGA_1952' ||
    display === 'CAMEROONS_UK_1922' ||
    display === 'KEN_1921' ||
    display === 'SOM_1903' ||
    display === 'SOM_1952' ||
    display === 'SLE_1916' ||
    display === 'JAM_1906' ||
    display === 'BGU_1919' ||
    display === 'BGU_1955' ||
    display === 'BHO_1919' ||
    display === 'BHS_1923' ||
    display === 'BHS_1953' ||
    display === 'MLT_1943' ||
    display === 'UK_SCOTLAND' ||
    display === 'UK_ENGLAND' ||
    display === 'UK_WALES_1807' ||
    display === 'UK_WALES_1953' ||
    display === 'UK_WALES_1959' ||
    display === 'UK_NI_1924' ||
    display === 'UK_NI_1953' ||
    display === 'UK_IOM' ||
    display === 'UK_GG_1936' ||
    display === 'UK_GG_1985' ||
    display === 'UK_JE_PRE81' ||
    display === 'UK_JE_1981' ||
    display === 'UK_FK_1948' ||
    display === 'ADEN_1937' ||
    display === 'ADEN_1963' ||
    display === 'FSA_1963' ||
    display === 'ADEN_QUAITI_1880' ||
    display === 'ADEN_QUAITI_1939' ||
    display === 'ADEN_LAHEJ' ||
    display === 'ADEN_FADHLI' ||
    display === 'ADEN_MAHRA' ||
    display === 'ADEN_WAHIDI' ||
    display === 'ADEN_DHALA' ||
    display === 'KUW_1921' ||
    display === 'KUW_1940' ||
    display === 'QAT_1936' ||
    display === 'QAT_1949' ||
    display === 'BHR_1932' ||
    display === 'TRUC_1820' ||
    display === 'TRUC_1968' ||
    display === 'BHS_1964' ||
    display === 'OMN_1856' ||
    display === 'ATG_1967' ||
    display === 'LCA_1967' ||
    display === 'GRD_1967'
  ) {
    return {
      code: 'UK',
      title: 'Union Jack — Impero Britannico (Corona / Mandato / Protettorato)',
      openTarget: 'UK',
    };
  }
  if (display === 'CONGO_BEL') {
    return {
      code: 'BEL',
      title: 'Regno del Belgio (Sovranità Metropolitana sul Congo Belga)',
      openTarget: 'BEL',
    };
  }
  if (display === 'TOG_1957') {
    return {
      code: 'FRA',
      title: 'Repubblica Francese (Potenza Tutrice ONU sul Togo)',
      openTarget: 'FRA',
    };
  }
  if (display === 'PLA_1949') {
    return {
      code: 'CCP_CHI',
      title: 'Partito Comunista Cinese — Esercito Popolare di Liberazione',
      openTarget: 'CCP_CHI',
    };
  }
  if (display === 'RSI_CIVIL') {
    return {
      code: 'RSI',
      title: 'Repubblica Sociale Italiana — Bandiera di Guerra con Fascio Littorio (1944–1945)',
      openTarget: 'RSI',
    };
  }
  if (display === 'JAP_NAVY') {
    return {
      code: 'JAP',
      title: 'Impero del Giappone — Hinomaru Nazionale (1870–1947)',
      openTarget: 'JAP',
    };
  }
  if (display === 'GER_WAR') {
    return {
      code: 'GER',
      title: 'Reich Tedesco — Reichsflagge Nazionale (1935–1945)',
      openTarget: 'GER',
    };
  }
  if (display === 'ALB_1939' || display === 'ALB_1939_CIVIL') {
    return {
      code: 'ITA',
      title: "Regno d'Italia — Unione Personale sulla Corona d'Albania (1939–1943)",
      openTarget: 'ITA',
    };
  }
  if (display === 'ALB_1943') {
    return {
      code: 'GER',
      title: "Wehrmacht — Occupazione Militare dell'Albania & Alto Consiglio di Reggenza (1943–1944)",
      openTarget: 'GER',
    };
  }
  if (display === 'CRO_BANOVINA_1939') {
    return {
      code: 'YUG',
      title: 'Regno di Jugoslavia — Banovina Autonoma di Croazia (1939–1941)',
      openTarget: 'YUG',
    };
  }
  if (display === 'CRO_WAR_1941' || display === 'CRO_CIVIL_1941' || display === 'CRO_STATE_2_3') {
    return {
      code: 'CRO',
      title: 'Stato Indipendente di Croazia (NDH — Bandiera di Stato 1941–1945)',
      openTarget: 'CRO',
    };
  }
  if (display === 'SER_1941') {
    return {
      code: 'GER',
      title: 'Wehrmacht — Militärbefehlshaber in Serbien (1941–1944)',
      openTarget: 'GER',
    };
  }
  if (display === 'MNE_1941') {
    return step >= 13
      ? {
          code: 'GER',
          title: 'Wehrmacht — Militärverwaltung Montenegro (1943–1944)',
          openTarget: 'GER',
        }
      : {
          code: 'ITA',
          title: "Regno d'Italia — Governatorato del Montenegro (1941–1943)",
          openTarget: 'ITA',
        };
  }
  if (display === 'SLO_LAIBACH_1943') {
    return {
      code: 'OZAK',
      title: 'Operationszone Adriatisches Küstenland — Provinz Laibach (1943–1945)',
      openTarget: 'OZAK',
    };
  }
  if (
    display === 'UKR_SSR_1919' ||
    display === 'UKR_SSR_1929' ||
    display === 'UKR_SSR_1937' ||
    display === 'UKR_SSR_1949' ||
    display === 'BLR_SSR_1919' ||
    display === 'BLR_SSR_1927' ||
    display === 'BLR_SSR_1937' ||
    display === 'BLR_SSR_1951' ||
    display === 'RUS_SFSR_1918' ||
    display === 'RUS_SFSR_1925' ||
    display === 'RUS_SFSR_1937' ||
    display === 'RUS_SFSR_1954' ||
    display === 'SOV_1923' ||
    display === 'FIUME_1920' ||
    display === 'GRE_1863' ||
    display === 'MON_1921' ||
    display === 'BUKHARA_1921' ||
    display === 'KHOREZM_1923' ||
    display === 'IRQ_1921' ||
    display === 'EGY_1914' ||
    display === 'MEMEL_1920' ||
    display === 'FER_1920' ||
    display === 'LIT_CEN_1920' ||
    display === 'GEO_SSR_1921' ||
    display === 'ARM_SSR_1920' ||
    display === 'AZE_SSR_1921' ||
    display === 'PRIAMURYE_1921' ||
    display === 'KFSSR_1940' ||
    display === 'KFSSR_1953' ||
    display === 'GEO_SSR_1937' ||
    display === 'GEO_SSR_1951' ||
    display === 'GEO_1990' ||
    display === 'KAZ_SSR_1940' ||
    display === 'KAZ_SSR_1953' ||
    display === 'MDA_SSR_1941' ||
    display === 'MDA_SSR_1952' ||
    display === 'MDA_1990' ||
    display === 'EST_SSR_1940' ||
    display === 'EST_SSR_1953' ||
    display === 'EST_1990' ||
    display === 'LVA_SSR_1940' ||
    display === 'LVA_SSR_1953' ||
    display === 'LVA_1990' ||
    display === 'LTU_SSR_1940' ||
    display === 'LTU_SSR_1953' ||
    display === 'LTU_SSR_1988' ||
    display === 'TSFSR_1922' ||
    display === 'ARM_SSR_1937' ||
    display === 'ARM_SSR_1940' ||
    display === 'ARM_SSR_1952' ||
    display === 'ARM_1990' ||
    display === 'AZE_SSR_1937' ||
    display === 'AZE_SSR_1940' ||
    display === 'AZE_SSR_1952' ||
    display === 'UZB_SSR_1925' ||
    display === 'UZB_SSR_1927' ||
    display === 'UZB_SSR_1929' ||
    display === 'UZB_SSR_1935' ||
    display === 'UZB_SSR_1937' ||
    display === 'UZB_SSR_1941' ||
    display === 'UZB_SSR_1952' ||
    display === 'TKM_SSR_1925' ||
    display === 'TKM_SSR_1926' ||
    display === 'TKM_SSR_1937' ||
    display === 'TKM_SSR_1940' ||
    display === 'TKM_SSR_1953' ||
    display === 'TKM_SSR_1974' ||
    display === 'TJK_SSR_1929' ||
    display === 'TJK_SSR_1935' ||
    display === 'TJK_SSR_1938' ||
    display === 'TJK_SSR_1940' ||
    display === 'TJK_SSR_1953' ||
    display === 'KGZ_SSR_1937' ||
    display === 'KGZ_SSR_1940' ||
    display === 'KGZ_SSR_1952' ||
    display === 'KAZ_SSR_1937'
  ) {
    return {
      code: 'SOV',
      title: 'Unione delle Repubbliche Socialiste Sovietiche (URSS)',
      openTarget: 'SOV',
    };
  }

  // Co-esposizioni ufficiali a livello di entità (2 riquadri separati, 1 bandiera per riquadro)
  if (code === 'RAJ' && step < 19) {
    return {
      code: 'RAJ_VICEROY',
      title: "Insegna Imperiale del Viceré e Governatore Generale dell'India — Union Flag con Star of India Coronata (1885–14 Ago 1947)",
      openTarget: 'RAJ_VICEROY',
    };
  }
  if ((code === 'AFIS' || code === 'SOM_AFIS') && step >= 25) {
    return {
      code: 'IT_1947',
      title: 'Tricolore della Repubblica Italiana (Potenza Amministratrice AFIS — dal 1° Apr 1950)',
      openTarget: 'ITA',
    };
  }
  if ((code === 'ROK' || code === 'KR' || code === 'KOR') && step >= 26) {
    return {
      code: 'UNC',
      title: 'Bandiera delle Nazioni Unite — Comando Unificato ONU in Corea (UNC, dal 7 Lug 1950)',
      openTarget: 'ROK',
    };
  }
  if (code === 'PHL' && step < 19) {
    return {
      code: 'USA',
      title: 'Stati Uniti d\'America (Sovranità su Commonwealth delle Filippine fino al 4 Lug 1946)',
      openTarget: 'USA',
    };
  }
  if (code === 'CCP_CHI' && step === 23) {
    return {
      code: 'PLA_1949',
      title: 'Esercito Popolare di Liberazione (PLA) — Insegna adottata il 15 Giu 1949',
      openTarget: 'PLA_1949',
    };
  }
  if (code === 'XIN' && step >= 10 && step <= 13) {
    return {
      code: 'CHI',
      title: 'Repubblica di Cina (Riallineamento al Kuomintang & Sovranità Nazionale di Chongqing nello Xinjiang, 1942–1944)',
      openTarget: 'CHI',
    };
  }
  if (code === 'RSI' && (step === 13 || step === 83 || (step >= 14 && step <= 16))) {
    // A Set/Dic 1943 la bandiera primaria RSI è già RSI_CIVIL (tricolore senza stemma e senza aquila):
    // evitare il duplicato mostrando invece la co-bandiera del Reich Tedesco occupante.
    if (step === 13 || step === 83) {
      return {
        code: 'GER',
        title: 'Reich Tedesco — Occupazione Militare dell’Italia Centro-Settentrionale (Set 1943 – Apr 1945)',
        openTarget: 'GER',
      };
    }
    return {
      code: 'RSI_CIVIL',
      title: 'Repubblica Sociale Italiana — Tricolore Civile di Stato senza stemma sabaudo (1943–1945)',
      openTarget: 'RSI_CIVIL',
    };
  }
  if (code === 'JAP' && step >= 1 && step <= 17) {
    return {
      code: 'JAP_NAVY',
      title: 'Marina Imperiale Giapponese — Kyokujitsu-ki (Bandiera di Guerra del Sol Levante, 1889–1945)',
      openTarget: 'JAP_NAVY',
    };
  }
  if (code === 'ALB') {
    if (step >= 4 && step <= 12) {
      return {
        code: 'ITA',
        title: "Regno d'Italia — Unione Personale sulla Corona d'Albania (1939–1943)",
        openTarget: 'ITA',
      };
    }
    if (step >= 13 && step <= 15) {
      return {
        code: 'GER',
        title: "Wehrmacht — Occupazione Militare dell'Albania & Alto Consiglio di Reggenza (1943–1944)",
        openTarget: 'GER',
      };
    }
  }
  if (code === 'CRO' && step >= 8 && step <= 17) {
    return {
      code: 'CRO_WAR_1941',
      title: 'Stato Indipendente di Croazia (NDH) — Ratna i Pomorska Zastava / Bandiera di Guerra e Marina (1941–1945)',
      openTarget: 'CRO_WAR_1941',
    };
  }
  if (code === 'M26_7') {
    return {
      code: 'CUB',
      title: 'República de Cuba — Bandiera Nazionale della Stella Solitaria (Innalzata dai Ribelli accanto al Vessillo M-26-7)',
      openTarget: 'CUB',
    };
  }

  // Condomini storici reali a doppia bandiera (Convenzioni 1899/1906)
  if (
    step < 57 &&
    code !== 'VUT' &&
    (fidUpper === 'NH_HEBRIDES' ||
      resNameLower.includes('nouvelles-hébrides') ||
      resNameLower.includes('nuove ebridi') ||
      resNameLower.includes('new hebrides'))
  ) {
    return {
      code: 'UK',
      title: 'Union Jack — Condominio Franco-Britannico delle Nuove Ebridi (Convenzione del 1906)',
      openTarget: 'UK',
    };
  }
  if (
    code === 'UK' &&
    (fidUpper === 'SUD' ||
      fidUpper === 'SSD' ||
      fidUpper.startsWith('SUD_') ||
      ((resNameLower.includes('anglo-egyptian sudan') ||
        resNameLower.includes('sudan anglo-egiziano') ||
        resNameLower.includes('southern provinces')) &&
        !resNameLower.includes('frances'))) &&
    step < 33 &&
    (step <= 27 || step >= 30)
  ) {
    return {
      code: 'EGY',
      title:
        step >= 32
          ? "Bandiera della Repubblica d'Egitto — Ultimo Giorno del Condominio Anglo-Egiziano sul Sudan (31 Dicembre 1955 · Indipendenza il 1° Gennaio 1956)"
          : step >= 30
          ? "Bandiera d'Egitto — Condominio Anglo-Egiziano in Transizione all'Autogoverno (Accordo 12 Febbraio 1953)"
          : "Bandiera del Regno d'Egitto — Condominio Anglo-Egiziano del Sudan (Convenzione 1899 / Trattato 1936)",
      openTarget: 'EGY',
    };
  }

  // Territori autonomi o occupati con vessillo ufficiale proprio coesistente
  if (
    step >= 31 &&
    code === 'FIN' &&
    (fidUpper === 'FI200' || resNameLower.includes('åland') || resNameLower.includes('aland') || resNameLower.includes('ahvenanmaa'))
  ) {
    return {
      code: 'AX_1954',
      title: 'Bandiera Ufficiale della Provincia Autonoma delle Isole Åland (Adottata il 3 Aprile 1954)',
      openTarget: 'AX_1954',
    };
  }
  if (
    step >= 62 &&
    code === 'DEN' &&
    (fidUpper === 'GL_GREENLAND' || fidUpper === 'GL_EIRIK_RAUDES_LAND' || fidUpper === 'GL_SE_GREENLAND' || resNameLower.includes('greenland') || resNameLower.includes('groenlandia') || resNameLower.includes('kalaallit'))
  ) {
    return {
      code: 'GL_1985',
      title: 'Erfalasorput — Bandiera Ufficiale della Groenlandia (Adottata il 21 Giugno 1985 · Home Rule fuori dalla CEE)',
      openTarget: 'GL_1985',
    };
  }
  if (
    step >= 6 &&
    (step < 18 ? code === 'UK' : code === 'DEN') &&
    (fidUpper === 'FO_FAROE_HIST' || resNameLower.includes('fær øer') || resNameLower.includes('faroe'))
  ) {
    return {
      code: 'FO_1940',
      title:
        step >= 21
          ? 'Merkið — Bandiera Ufficiale delle Isole Fær Øer (Riconosciuta 25 Apr 1940 · Home Rule Act 23 Mar 1948)'
          : 'Merkið — Bandiera Marittima delle Isole Fær Øer (Autorizzata dall\'Ammiragliato Britannico il 25 Apr 1940)',
      openTarget: 'FO_1940',
    };
  }

  // Territori Fiduciari ONU (UN Trust Territories — post Ris. ONU 325 (IV) del 15 Nov 1949 -> 1950+ / Step 25+)
  const isPngTrustProvince = PNG_PROVINCES_META[fidUpper]?.territoryGroup === 'Mandated Territory of New Guinea';
  const isUnTrustTerritory =
    step >= 25 &&
    ((code === 'FRA' &&
      (fidUpper === 'AEF_CM' ||
        fidUpper === 'AOF_TG' ||
        fidUpper === 'HIST_XX_TOGO' ||
        resNameLower.includes('cameroun') ||
        resNameLower.includes('cameroon') ||
        resNameLower.includes('togo'))) ||
      (code === 'BEL' &&
        step < 39 &&
        (fidUpper === 'HIST_XX_RWANDA_BELGIUM' ||
          fidUpper === 'HIST_XX_BURUNDI' ||
          resNameLower.includes('ruanda') ||
          resNameLower.includes('rwanda') ||
          resNameLower.includes('burundi') ||
          resNameLower.includes('urundi'))) ||
      (code === 'UK' &&
        step < 38 &&
        (fidUpper === 'HIST_XX_TANZANIA_UNITED_REPUBLIC_OF' ||
          fidUpper === 'TZ_WWI_SE_LETTOW' ||
          resNameLower.includes('tanganyika') ||
          fidUpper === 'UK_NORTHERN_CAMEROONS' ||
          fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
          resNameLower.includes('british northern cameroons') ||
          resNameLower.includes('british southern cameroons') ||
          resNameLower.includes('british cameroons'))) ||
      (code === 'NZL' && step < 39 && (fidUpper === 'HIST_XX_SAMOA' || resNameLower.includes('samoa'))) ||
      (code === 'AST' && ((step < 45 && (fidUpper === 'NR_NAURU' || resNameLower.includes('nauru'))) || isPngTrustProvince)) ||
      (code === 'USA' &&
        (fidUpper.startsWith('HIST_XX_SOUTH_SEAS_MANDATE_JAPAN') ||
          resNameLower.includes('south seas') ||
          resNameLower.includes('trust territory of the pacific')) &&
        !(step >= 63 && (fidUpper === 'HIST_XX_SAIPAN' || resNameLower.includes('marian')))));
  if (step >= 63 && code === 'USA' && (fidUpper === 'HIST_XX_SAIPAN' || resNameLower.includes('marian'))) {
    return {
      code: 'US_MNP_1986',
      title: 'Commonwealth delle Isole Marianne Settentrionali (CNMI — Covenant USA 3–4 Nov 1986)',
      openTarget: 'US_MNP_1986',
    };
  }
  if (step >= 34 && code === 'FRA' && fidUpper === 'AOF_TG') {
    return {
      code: 'TOG_1957',
      title: 'Repubblica Autonoma del Togo — Bandiera ufficiale adottata il 27 Apr 1957 (Tutela ONU)',
      openTarget: 'TOG_1957',
    };
  }
  if (isUnTrustTerritory) {
    return {
      code: 'UN',
      title: 'Bandiera delle Nazioni Unite (ONU — Amministrazione Fiduciaria ONU, Ris. 325 (IV) / 1950+)',
      openTarget: code,
    };
  }
  if (step === 39 && code === 'UNTEA') {
    return {
      code: 'HOL',
      title: 'Regno dei Paesi Bassi — Bandiera olandese esposta accanto al vessillo ONU durante la prima fase UNTEA (1° Ott – 31 Dic 1962, Accordo di New York)',
      openTarget: 'HOL',
    };
  }

  // Entità autonome/repubblicane contestuali al territorio selezionato
  if (step === 0 && code === 'AUSSA') {
    return {
      code: 'ETH',
      title: "Impero d'Etiopia — Sovranità Tributaria Nominale sull'Aussa (dal 1896 · Negus Hailé Selassié I)",
      openTarget: 'ETH',
    };
  }
  if (
    step >= 29 &&
    step <= 38 &&
    code === 'ETH' &&
    !fidUpper.startsWith('ET') &&
    (fidUpper === 'HIST_XX_ERITREA_ITALY' ||
      fidUpper.startsWith('HIST_XX_ERITREA_') ||
      fidUpper.startsWith('ER') ||
      (resNameLower.includes('eritrea') && !resNameLower.includes('etiopia ed eritrea')))
  ) {
    return {
      code: 'ERI_1952',
      title: "Bandiera della Regione Autonoma Federata dell'Eritrea (15 Set 1952 – 14 Nov 1962)",
      openTarget: 'ERI_1952',
    };
  }
  if (
    step >= 29 &&
    code === 'USA' &&
    (fidUpper === 'HIST_XX_PUERTO_RICO' ||
      fidUpper === 'PR' ||
      fidUpper === 'PRI' ||
      resNameLower.includes('puerto rico') ||
      resNameLower.includes('porto rico'))
  ) {
    return {
      code: 'PRI_1952',
      title: 'Bandiera dello Stato Libero Associato di Porto Rico (25 Lug 1952)',
      openTarget: 'PRI_1952',
    };
  }
  if (step >= 30 && step <= 34 && code === 'EGY') {
    return {
      code: 'EGY_LIB_1953',
      title: "Bandiera della Liberazione (Alam al-Tahrir — Insegna Rivoluzionaria della Repubblica d'Egitto, 18 Giu 1953)",
      openTarget: 'EGY_LIB_1953',
    };
  }
  if (step >= 35 && step < 39 && code === 'WIF') {
    return {
      code: 'UK',
      title: 'Union Jack — Regno Unito (Federazione Coloniale delle Indie Occidentali, 3 Gen 1958)',
      openTarget: 'UK',
    };
  }
  if (
    step < 37 &&
    (display === 'MAD_1958' ||
      display === 'COG_1958' ||
      display === 'CAF_1958' ||
      display === 'MLI_FED_1959' ||
      display === 'MRT_1959' ||
      display === 'GAB_1959' ||
      display === 'TCD_1959' ||
      display === 'BEN_1959' ||
      display === 'NER_1959' ||
      display === 'CIV_1959' ||
      display === 'HVO_1959')
  ) {
    return {
      code: 'FRA',
      title: 'Tricolore Francese — Quinta Repubblica & Comunità Francese (Communauté française)',
      openTarget: 'FRA',
    };
  }
  if (step === 36 && code === 'FRA' && !fidUpper.startsWith('DZ')) {
    if (
      fidUpper === 'AOF_SN' ||
      fidUpper === 'AOF_ML' ||
      resNameLower.includes('senegal') ||
      resNameLower.includes('sénég') ||
      resNameLower.includes('soudan') ||
      resNameLower.includes('french sudan') ||
      resNameLower.includes('repubblica sudanese') ||
      resNameLower.includes('federazione del mali') ||
      /\bmali\b/.test(resNameLower)
    ) {
      return {
        code: 'MLI_FED_1959',
        title: 'Federazione del Mali (Senegal & Repubblica Sudanese — Comunità Francese, adottata il 4 Apr 1959)',
        openTarget: 'MLI_FED_1959',
      };
    }
    if (fidUpper === 'AOF_MR' || resNameLower.includes('mauritani')) {
      return {
        code: 'MRT_1959',
        title: 'Repubblica Islamica di Mauritania — Comunità Francese (adottata il 1° Apr 1959)',
        openTarget: 'MRT_1959',
      };
    }
    if (fidUpper === 'AEF_GA' || resNameLower.includes('gabon')) {
      return {
        code: 'GAB_1959',
        title: 'Repubblica Gabonese — Versione con Cantone Francese (29 Giu 1959 – 9 Ago 1960)',
        openTarget: 'GAB_1959',
      };
    }
    if (
      fidUpper === 'AEF_TD' ||
      fidUpper.startsWith('TD_') ||
      resNameLower.includes('tchad') ||
      resNameLower.includes('chad') ||
      resNameLower.includes('ciad')
    ) {
      return {
        code: 'TCD_1959',
        title: 'Repubblica del Ciad — Comunità Francese (adottata il 6 Nov 1959)',
        openTarget: 'TCD_1959',
      };
    }
    if (fidUpper === 'AOF_BJ' || resNameLower.includes('dahomey') || resNameLower.includes('benin')) {
      if (step !== undefined && step >= 52) {
        return {
          code: 'BEN_1975',
          title: 'Repubblica Popolare del Benin — Bandiera Socialista Verde con Stella Rossa (dal 1° Dic 1975)',
          openTarget: 'BEN',
        };
      }
      return {
        code: 'BEN_1959',
        title: 'Repubblica del Dahomey — Comunità Francese (adottata il 16 Nov 1959)',
        openTarget: 'BEN_1959',
      };
    }
    if (fidUpper === 'AOF_NER' || (resNameLower.includes('niger') && !resNameLower.includes('nigeria'))) {
      return {
        code: 'NER_1959',
        title: 'Repubblica del Niger — Comunità Francese (adottata il 23 Nov 1959)',
        openTarget: 'NER_1959',
      };
    }
    if (
      fidUpper === 'AOF_CI' ||
      resNameLower.includes('ivoire') ||
      resNameLower.includes('ivory coast') ||
      resNameLower.includes("costa d'avorio")
    ) {
      return {
        code: 'CIV_1959',
        title: "Repubblica della Costa d'Avorio — Comunità Francese (adottata il 3 Dic 1959)",
        openTarget: 'CIV_1959',
      };
    }
    if (
      fidUpper === 'AOF_BF' ||
      resNameLower.includes('haute-volta') ||
      resNameLower.includes('upper volta') ||
      resNameLower.includes('alto volta') ||
      resNameLower.includes('burkina')
    ) {
      return {
        code: 'HVO_1959',
        title: "Repubblica dell'Alto Volta — Comunità Francese (adottata il 9 Dic 1959)",
        openTarget: 'HVO_1959',
      };
    }
  }
  if (step >= 35 && code === 'FRA') {
    if (
      fidUpper === 'HIST_XX_MADAGASCAR_FRANCE' ||
      fidUpper === 'MG' ||
      resNameLower.includes('malgasc') ||
      resNameLower.includes('malgache') ||
      resNameLower.includes('madagascar')
    ) {
      return {
        code: 'MAD_1958',
        title: 'Bandiera della Repubblica Malgascia (Stato Autonomo della Comunità Francese — 14/21 Ott 1958)',
        openTarget: 'MAD_1958',
      };
    }
    if (
      fidUpper === 'AEF_CG' ||
      resNameLower.includes('république du congo') ||
      resNameLower.includes('repubblica del congo') ||
      resNameLower.includes('moyen-congo')
    ) {
      return {
        code: 'COG_1958',
        title: 'Bandiera della Repubblica del Congo (Stato Autonomo della Comunità Francese — 18 Ago / 28 Nov 1958)',
        openTarget: 'COG_1958',
      };
    }
    if (
      fidUpper === 'AEF_CF' ||
      resNameLower.includes('centrafric') ||
      resNameLower.includes('oubangui-chari') ||
      resNameLower.includes('ubangi-shari')
    ) {
      return {
        code: 'CAF_1958',
        title: 'Bandiera della Repubblica Centrafricana (Stato Autonomo della Comunità Francese — 1° Dic 1958)',
        openTarget: 'CAF_1958',
      };
    }
  }

  // Mandati e Protettorati Francesi (1936+) — 2 riquadri separati: Tricolore/Vichy + Bandiera locale ufficiale
  if ((code === 'F_SYR' || code === 'VIC_SYR') && step < 18) {
    if (fidUpper.startsWith('LB')) {
      if (step >= 14) {
        return {
          code: 'LEB',
          title: 'Repubblica Libanese — Bandiera Nazionale al Cedro del Libano (Adottata il 7 Dicembre 1943)',
          openTarget: 'LEB',
        };
      }
      return {
        code: 'LEB_MANDATE_1920',
        title: 'Stato del Grande Libano — Tricolore Francese con Cedro del Libano (Mandato SdN, 1920–1943)',
        openTarget: 'LEB_MANDATE_1920',
      };
    }
    return {
      code: 'SYR_MANDATE_1932',
      title: 'Repubblica di Siria — Bandiera Nazionale Siriana sotto Mandato Francese (1932–1946)',
      openTarget: 'SYR_MANDATE_1932',
    };
  }
  if ((code === 'F_NAF' || code === 'VIC_NAF' || code === 'FRA') && step < 33) {
    if (/^MA\d+$/.test(fidUpper) || resNameLower.includes('protectorat français du maroc')) {
      return {
        code: 'MAR_1915',
        title: 'Protettorato Francese del Marocco — Bandiera del Sultano / Marina (Dahir 17 Nov 1915)',
        openTarget: 'MAR_1915',
      };
    }
    if (/^TN\d+$/.test(fidUpper) || fidUpper === 'HB_TUNISIA' || resNameLower.includes('protectorat français de tunisie')) {
      return {
        code: 'TUN_1831',
        title: 'Protettorato Francese di Tunisia — Insegna della Reggenza di Tunisi (Beylik)',
        openTarget: 'TUN_1831',
      };
    }
  }
  if ((code === 'F_IND' || code === 'VIC_IND' || code === 'FRA') && step < 24) {
    if (/^KH\d+$/.test(fidUpper)) {
      if (step >= 22) {
        return {
          code: 'CAM_1948',
          title: 'Regno di Cambogia (Protettorato / Stato Associato) — Bandiera Azzurro-Rossa (29 Ott 1948 – 1970)',
          openTarget: 'CAM_1948',
        };
      }
      return {
        code: 'CAM_1863',
        title: 'Protettorato Francese di Cambogia — Insegna Reale di Angkor Wat (1863–1948)',
        openTarget: 'CAM_1863',
      };
    }
    if (/^LA\d+$/.test(fidUpper)) {
      return {
        code: 'LAO_1893',
        title: 'Protettorato Francese del Laos / Regno di Luang Prabang — Elefante Bianco a Tre Teste (1893–1953)',
        openTarget: 'LAO_1893',
      };
    }
    if (step < 19 && FRENCH_INDOCHINA_PROVINCES_META[fidUpper]?.subRegion === 'Annam') {
      return {
        code: 'ANNAM_1920',
        title: "Protettorato dell'Annam / Impero di Đại Nam — Long Tinh Kỳ (1920–1945)",
        openTarget: 'ANNAM_1920',
      };
    }
  }

  // Zona cuscinetto ONU UNFICYP lungo la Linea Verde a Cipro dal 1974 (coadiuva CYP)
  if (step >= 51 && code === 'CYP' && fidUpper === 'CY_UN_BUFFER') {
    return {
      code: 'UN',
      title: 'Forza di Mantenimento della Pace ONU UNFICYP (Zona Cuscinetto / Linea Verde · 1974)',
      openTarget: 'UN',
    };
  }

  // Mandati, Protettorati e Colonie della Corona Britannica (1936+) — Union Jack + Insegna Coloniale Blue/Red Ensign
  if (code === 'UK') {
    if (step < 21 && fidUpper.startsWith('PAL_')) {
      return {
        code: 'PAL_MANDATE_1927',
        title: 'Mandato Britannico di Palestina — Palestine Red Ensign (1927–1948)',
        openTarget: 'PAL_MANDATE_1927',
      };
    }
    if (step < 19 && fidUpper === 'HB_TRANSJORDAN') {
      return {
        code: 'JOR_1928',
        title: 'Emirato di Transgiordania — Mandato Britannico (Costituzione 1928–1946)',
        openTarget: 'JOR_1928',
      };
    }
    if (step < 37 && fidUpper.startsWith('CY_')) {
      return {
        code: 'CYP_1922',
        title: 'Colonia della Corona di Cipro — Cyprus Blue Ensign (1922–1960)',
        openTarget: 'CYP_1922',
      };
    }
    if (
      step <= 18 &&
      (fidUpper.startsWith('IQ') ||
        resNameLower.includes("regno dell'iraq") ||
        resNameLower.includes('mesopotamia'))
    ) {
      return {
        code: 'IRQ',
        title:
          step >= 9
            ? "Regno Hashemita dell'Iraq — Controllo Militare Alleato PAIFORCE (1941–1945)"
            : "Regno Hashemita dell'Iraq — Trattato Anglo-Iracheno del 1930 (Sfera Britannica)",
        openTarget: 'IRQ',
      };
    }
    if (step >= 40 && step < 44 && (fidUpper === 'YEAD' || fidUpper === 'HB_ADEN')) {
      return {
        code: 'ADEN_1963',
        title: "Stato di Aden (Federazione dell'Arabia Meridionale — Protettorato Britannico, 18 Gen 1963 – Nov 1967)",
        openTarget: 'ADEN_1963',
      };
    }
    if (step < 40 && step >= 1 && (fidUpper === 'YEAD' || fidUpper === 'HB_ADEN')) {
      return {
        code: 'ADEN_1937',
        title: 'Colonia della Corona di Aden — British Blue Ensign con Sambuco Arabo (1 Apr 1937 – 1963)',
        openTarget: 'ADEN_1937',
      };
    }
    if (step < 44 && (fidUpper === 'YEHD' || resNameLower.includes("qu'aiti") || resNameLower.includes('hadramawt'))) {
      return {
        code: step >= 6 ? 'ADEN_QUAITI_1939' : 'ADEN_QUAITI_1880',
        title:
          step >= 6
            ? "Sultanato Qu'aiti di Shihr e Mukalla (Protettorato Orientale di Aden) — Adottata il 2 Ott 1939"
            : "Stato Qu'aiti nell'Hadhramaut (Protettorato Orientale di Aden — Insegna 1880–1939)",
        openTarget: step >= 6 ? 'ADEN_QUAITI_1939' : 'ADEN_QUAITI_1880',
      };
    }
    if (step < 44 && (fidUpper === 'YELA' || resNameLower.includes('lahej') || resNameLower.includes('abdali'))) {
      return {
        code: 'ADEN_LAHEJ',
        title: 'Sultanato Abdali di Lahej — Protettorato Occidentale di Aden',
        openTarget: 'ADEN_LAHEJ',
      };
    }
    if (step < 44 && (fidUpper === 'YEAB' || resNameLower.includes('fadhli'))) {
      return {
        code: 'ADEN_FADHLI',
        title: 'Sultanato di Fadhli (Abyan) — Protettorato Occidentale di Aden',
        openTarget: 'ADEN_FADHLI',
      };
    }
    if (step < 44 && (fidUpper === 'YEMR' || fidUpper === 'YESU' || resNameLower.includes('mahra') || resNameLower.includes('socotra'))) {
      return {
        code: 'ADEN_MAHRA',
        title: 'Sultanato Mahra di Qishn e Socotra — Protettorato Orientale di Aden',
        openTarget: 'ADEN_MAHRA',
      };
    }
    if (step < 44 && (fidUpper === 'YESH' || resNameLower.includes('wahidi') || resNameLower.includes('shabwah'))) {
      return {
        code: 'ADEN_WAHIDI',
        title: 'Sultanati Wahidi di Balhaf & Shabwah — Protettorato Orientale di Aden',
        openTarget: 'ADEN_WAHIDI',
      };
    }
    if (step < 44 && (fidUpper === 'YEDA' || resNameLower.includes('dhala'))) {
      return {
        code: 'ADEN_DHALA',
        title: 'Emirato Amiri di Dhala — Protettorato Occidentale di Aden',
        openTarget: 'ADEN_DHALA',
      };
    }
    if (step < 38 && (fidUpper === 'HB_KUWAIT' || fidUpper === 'KW' || resNameLower.includes('kuwait'))) {
      return {
        code: step >= 6 ? 'KUW_1940' : 'KUW_1921',
        title:
          step >= 6
            ? 'Sceiccato del Kuwait (Protettorato Britannico 1899–1961) — Bandiera con Shahada e "Kuwait" (1940–1961)'
            : 'Sceiccato del Kuwait (Protettorato Britannico 1899–1961) — Bandiera Rossa (1921–1940)',
        openTarget: step >= 6 ? 'KUW_1940' : 'KUW_1921',
      };
    }
    if (fidUpper.includes('QATAR') || fidUpper === 'QA' || resNameLower.includes('qatar')) {
      return {
        code: step >= 24 ? 'QAT_1949' : 'QAT_1936',
        title:
          step >= 24
            ? 'Sceiccato del Qatar (Protettorato Britannico 1916–1971) — Bandiera Amaranto (Ago 1949–1971)'
            : 'Sceiccato del Qatar (Protettorato Britannico 1916–1971) — Bandiera con Iscrizione (1936–1949)',
        openTarget: step >= 24 ? 'QAT_1949' : 'QAT_1936',
      };
    }
    if (
      fidUpper.includes('BAHRAIN') ||
      fidUpper === 'BH' ||
      resNameLower.includes('bahrain') ||
      resNameLower.includes('bahrein') ||
      resNameLower.includes('manama')
    ) {
      return {
        code: 'BHR_1932',
        title: 'Sceiccato del Bahrein (Sede British Persian Gulf Residency dal 1946) — Bandiera 1932–1972',
        openTarget: 'BHR_1932',
      };
    }
    if (
      fidUpper.includes('TRUCIAL') ||
      fidUpper.includes('RAS_AL_KHAIMAH') ||
      fidUpper === 'AE' ||
      resNameLower.includes('trucial') ||
      resNameLower.includes('tregua') ||
      resNameLower.includes('ras al-khaimah')
    ) {
      if (step >= 45) {
        return {
          code: 'TRUC_1968',
          title: 'Consiglio degli Stati della Tregua (Trucial States Council) — Bandiera Federale a 7 Punte (1968–1971)',
          openTarget: 'TRUC_1968',
        };
      }
      return {
        code: 'TRUC_1820',
        title: 'Stati della Tregua / Trucial Oman (Trattato Generale Marittimo 1820) — Trucial Flag No. 1 (1820–1968)',
        openTarget: 'TRUC_1820',
      };
    }
    if (
      fidUpper.includes('MUSCAT') ||
      fidUpper.includes('OMAN_BRITISH') ||
      fidUpper.includes('OMAN') ||
      fidUpper === 'OM' ||
      resNameLower.includes('muscat') ||
      resNameLower.includes('mascate') ||
      resNameLower.includes('musandam')
    ) {
      if (step >= 47) {
        return {
          code: 'OMN_1970',
          title: "Sultanato dell'Oman (Riforma Qaboos bin Said · 17 Dicembre 1970)",
          openTarget: 'OMN_1970',
        };
      }
      return {
        code: 'OMN_1856',
        title: 'Sultanato di Mascate e Oman (Trattati di Protezione con la Corona Britannica) — Bandiera Rossa (1856–1970)',
        openTarget: 'OMN_1856',
      };
    }
    if (step < 14 && fidUpper.startsWith('MT')) {
      return {
        code: 'MLT_1923',
        title: 'Colonia della Corona di Malta — Blue Ensign (1923–1943, pre-George Cross)',
        openTarget: 'MLT_1923',
      };
    }
    if (step < 32 && fidUpper === 'CHN_HONGKONG') {
      return {
        code: 'HKG_1876',
        title: 'Colonia della Corona di Hong Kong — Colonial Blue Ensign (1876–1955)',
        openTarget: 'HKG_1876',
      };
    }
    if (step < 19 && ['SG01', 'MY04', 'MY07', 'MY15'].includes(fidUpper)) {
      return {
        code: 'STRAITS_1925',
        title: 'Straits Settlements (Singapore, Penang, Malacca, Labuan) — Blue Ensign (1925–1946)',
        openTarget: 'STRAITS_1925',
      };
    }
    if (step >= 36 && step < 40 && (fidUpper === 'SG01' || resNameLower.includes('singapore'))) {
      return {
        code: 'SGP_1959',
        title: 'Stato di Singapore (Autogoverno Interno 3 Giu 1959) — Majulah Singapura (adottata il 3 Dic 1959)',
        openTarget: 'SGP_1959',
      };
    }
    if (step >= 19 && step < 36 && (fidUpper === 'SG01' || resNameLower.includes('singapore'))) {
      return {
        code: 'SGP_1946',
        title: 'Colonia della Corona di Singapore — Blue Ensign Coloniale (1946–1959)',
        openTarget: 'SGP_1946',
      };
    }
    if (step < 19 && ['MY05', 'MY06', 'MY08', 'MY10', 'MY14', 'MY16'].includes(fidUpper)) {
      return {
        code: 'FMS_1895',
        title: 'Federated Malay States (Perak, Selangor, Negeri Sembilan, Pahang) — Bandiera Federale (1895–1946)',
        openTarget: 'FMS_1895',
      };
    }
    if (step < 19) {
      const umsMap: Record<string, { code: string; title: string }> = {
        MY01: { code: 'JOH_1871', title: 'Sultanato di Johor — Unfederated Malay States (Protettorato Britannico, 1871–1948)' },
        MY02: { code: 'KED_1912', title: 'Sultanato di Kedah — Unfederated Malay States (Protettorato Britannico, 1912–1948)' },
        MY03: { code: 'KEL_1924', title: 'Sultanato di Kelantan — Unfederated Malay States (Protettorato Britannico, 1924–1948)' },
        MY09: { code: 'PER_1870', title: 'Regno di Perlis — Unfederated Malay States (Protettorato Britannico, 1870–1948)' },
        MY11: { code: 'TRG_1933', title: 'Sultanato di Terengganu — Unfederated Malay States (Protettorato Britannico, 1933–1947)' },
      };
      const ums = umsMap[fidUpper];
      if (ums) {
        return {
          code: ums.code,
          title: ums.title,
          openTarget: ums.code,
        };
      }
    }
    if (
      step >= 21 &&
      step < 34 &&
      ['MY01', 'MY02', 'MY03', 'MY04', 'MY05', 'MY06', 'MY07', 'MY08', 'MY09', 'MY10', 'MY11', 'MY14', 'MY16'].includes(fidUpper)
    ) {
      const malCode = step >= 25 ? 'MAL_FED_1950' : 'MAL_FED_1948';
      return {
        code: malCode,
        title:
          step >= 25
            ? 'Federazione della Malesia — Bandiera Federale (1950–1957, Protettorato Britannico)'
            : 'Federazione della Malesia — Bandiera Federale (1948–1950, Protettorato Britannico)',
        openTarget: malCode,
      };
    }
    if (step < 61 && (fidUpper === 'BN01' || fidUpper === 'HIST_XX_BRUNEI' || resNameLower.includes('brunei'))) {
      return {
        code: step >= 36 ? 'BRU_1959' : 'BRU_1906',
        title:
          step >= 36
            ? 'Sultanato del Brunei — Costituzione del 29 Settembre 1959 & Nuovo Emblema Rosso'
            : 'Sultanato del Brunei — Protettorato Britannico (1906–1959)',
        openTarget: step >= 36 ? 'BRU_1959' : 'BRU_1906',
      };
    }
    if (step < 19 && fidUpper === 'MY13') {
      return {
        code: 'SARAWAK_1870',
        title: 'Regno di Sarawak — Protettorato Britannico (Raja Bianco Charles Vyner Brooke)',
        openTarget: 'SARAWAK_1870',
      };
    }
    if (step < 19 && fidUpper === 'MY12') {
      return {
        code: 'NORTH_BORNEO_1902',
        title: 'Borneo Settentrionale Britannico (British North Borneo Chartered Company, 1902–1946)',
        openTarget: 'NORTH_BORNEO_1902',
      };
    }
    if ((step < 30 || step === 40 || step === 41) && (fidUpper === 'HIST_XX_SOUTHERN_RHODESIA' || resNameLower.includes('rhodesia meridionale') || resNameLower.includes('southern rhodesia') || resNameLower === 'rhodesia')) {
      return step >= 41
        ? {
            code: 'RHO_1964',
            title: 'Colonia Autonoma della Rhodesia — Bandiera Azzurro Cielo (8 Apr 1964 – Nov 1968)',
            openTarget: 'RHO_1964',
          }
        : step === 40
        ? {
            code: 'SRHOD_1963',
            title: 'Colonia Autonoma della Rhodesia Meridionale — Blue Ensign Ripristinata (31 Dic 1963 – 7 Apr 1964)',
            openTarget: 'SRHOD_1963',
          }
        : {
            code: 'SRHOD_1924',
            title: 'Colonia Autonoma della Rhodesia Meridionale — Blue Ensign (1924–1953)',
            openTarget: 'SRHOD_1924',
          };
    }
    if (((step >= 5 && step < 30) || step === 40) && (fidUpper === 'HIST_XX_NORTHERN_RHODESIA' || resNameLower.includes('rhodesia settentrionale') || resNameLower.includes('northern rhodesia'))) {
      return {
        code: 'NRHOD_1939',
        title: 'Protettorato della Rhodesia Settentrionale — Blue Ensign (1939–1953 & 31 Dic 1963 – 23 Ott 1964)',
        openTarget: 'NRHOD_1939',
      };
    }
    if ((step < 30 || step === 40) && (fidUpper === 'HIST_XX_MALAWI' || resNameLower.includes('nyasaland'))) {
      return {
        code: 'NYAS_1925',
        title: 'Protettorato del Nyasaland — Blue Ensign (1925–1953 & 31 Dic 1963 – 5 Lug 1964)',
        openTarget: 'NYAS_1925',
      };
    }
    if (step < 23 && fidUpper === 'CA_NL') {
      return {
        code: 'NFLD_1904',
        title: 'Dominion di Terranova — Newfoundland Red Ensign (Commission of Government, 1904–1949)',
        openTarget: 'NFLD_1904',
      };
    }
    if (step >= 14 && step < 41 && (fidUpper.startsWith('MT') || resNameLower.includes('malta') || resNameLower.includes('valletta'))) {
      return {
        code: 'MLT_1943',
        title: 'Colonia di Malta — Blue Ensign con George Cross (28 Dic 1943 – 20 Set 1964)',
        openTarget: 'MLT_1943',
      };
    }
    if (
      step >= 4 &&
      step < 21 &&
      (fidUpper.startsWith('MM_') ||
        resNameLower.includes('burma') ||
        resNameLower.includes('birmania') ||
        resNameLower.includes('rangoon') ||
        resNameLower.includes('yangon') ||
        resNameLower.includes('mandalay'))
    ) {
      return {
        code: 'BUR_1939',
        title: 'Birmania Britannica (Crown Colony separata dal Raj) — Blue Ensign con Pavone (1939–1948)',
        openTarget: 'BUR_1939',
      };
    }
    if (
      step < 21 &&
      (fidUpper === 'HIST_XX_CEYLON' ||
        fidUpper.startsWith('LK_') ||
        resNameLower.includes('ceylon') ||
        resNameLower.includes('sri lanka') ||
        resNameLower.includes('colombo'))
    ) {
      return {
        code: 'CEY_1875',
        title: 'Ceylon Britannica — Blue Ensign Coloniale (1875–1948)',
        openTarget: 'CEY_1875',
      };
    }
    if (
      step < 34 &&
      (fidUpper === 'HIST_XX_GOLD_COAST' ||
        resNameLower.includes('gold coast') ||
        resNameLower.includes("costa d'oro") ||
        resNameLower.includes('accra'))
    ) {
      return {
        code: 'GHA_COLONIAL',
        title: "Costa d'Oro Britannica — Blue Ensign Coloniale (1877–1957)",
        openTarget: 'GHA_COLONIAL',
      };
    }
    if (
      step < 38 &&
      (fidUpper === 'UK_NORTHERN_CAMEROONS' ||
        fidUpper === 'UK_SOUTHERN_CAMEROONS' ||
        resNameLower.includes('british cameroons') ||
        resNameLower.includes('northern cameroons') ||
        resNameLower.includes('southern cameroons'))
    ) {
      return {
        code: 'CAMEROONS_UK_1922',
        title:
          step >= 19
            ? 'Camerun Britannico (British Cameroons — Amm. Fiduciaria ONU / Distretto di Buea, 1946–1949 pre-vessillo ONU)'
            : 'Camerun Britannico (British Cameroons — Mandato di Classe B SdN, Blue Ensign 1922–1946)',
        openTarget: 'CAMEROONS_UK_1922',
      };
    }
    if (
      step < 37 &&
      (fidUpper === 'HIST_XX_NIGERIA' ||
        fidUpper === 'HIST_XX_BIAFRA_CORE' ||
        fidUpper === 'HIST_XX_BIAFRA_RIVERS_COAST' ||
        fidUpper.startsWith('NG_') ||
        ((resNameLower.includes('nigeria') || resNameLower.includes('lagos')) && !resNameLower.includes('cameroons')))
    ) {
      return {
        code: step >= 29 ? 'NGA_1952' : 'NGA_1914',
        title:
          step >= 29
            ? 'Colonia e Protettorato della Nigeria — Blue Ensign con Corona Tudor/St. Edward (1952–1960)'
            : 'Colonia e Protettorato della Nigeria — Blue Ensign Coloniale (1914–1952)',
        openTarget: step >= 29 ? 'NGA_1952' : 'NGA_1914',
      };
    }
    if (step < 40 && (fidUpper === 'HIST_XX_KENYA' || ((step === 97 || step === 98 || step === 99 || step === 100) && fidUpper === 'SO_OLTREGIUBA') || resNameLower.includes('kenya') || resNameLower.includes('nairobi'))) {
      return {
        code: 'KEN_1921',
        title: 'Colonia e Protettorato del Kenya — Blue Ensign Coloniale (1921–1963)',
        openTarget: 'KEN_1921',
      };
    }
    if (step < 40 && (fidUpper === 'HIST_XX_ZANZIBAR' || resNameLower.includes('zanzibar'))) {
      return {
        code: 'ZAN_PROT',
        title: 'Sultanato di Zanzibar — Bandiera Rossa del Protettorato Britannico (1890 – 9 Dic 1963)',
        openTarget: 'ZAN_PROT',
      };
    }
    if (
      step < 37 &&
      (fidUpper === 'HIST_XX_BRITISH_SOMALILAND' ||
        resNameLower.includes('british somaliland') ||
        resNameLower.includes('somaliland britannico') ||
        resNameLower.includes('hargeisa'))
    ) {
      return {
        code: step >= 27 ? 'SOM_1952' : 'SOM_1903',
        title:
          step >= 27
            ? 'Protettorato del Somaliland Britannico — Blue Ensign (1950/1952–1960)'
            : 'Protettorato del Somaliland Britannico — Blue Ensign (1903–1950)',
        openTarget: step >= 27 ? 'SOM_1952' : 'SOM_1903',
      };
    }
    if (
      step < 38 &&
      (fidUpper === 'HIST_XX_SIERRA_LEONE' ||
        resNameLower.includes('sierra leone') ||
        resNameLower.includes('freetown'))
    ) {
      return {
        code: 'SLE_1916',
        title: 'Colonia e Protettorato della Sierra Leone — Blue Ensign Coloniale (1916–1961)',
        openTarget: 'SLE_1916',
      };
    }
    if (
      step < 35 &&
      (fidUpper === 'HIST_XX_JAMAICA' ||
        resNameLower.includes('jamaica') ||
        resNameLower.includes('giamaica') ||
        resNameLower.includes('kingston'))
    ) {
      return {
        code: 'JAM_1906',
        title: 'Colonia della Giamaica — Blue Ensign Coloniale (1906–1957)',
        openTarget: 'JAM_1906',
      };
    }
    if (
      step < 43 &&
      (fidUpper === 'HIST_XX_GUYANA' ||
        resNameLower.includes('british guiana') ||
        resNameLower.includes('guyana') ||
        resNameLower.includes('georgetown'))
    ) {
      return {
        code: step >= 32 ? 'BGU_1955' : 'BGU_1919',
        title:
          step >= 32
            ? 'Guiana Britannica — Blue Ensign con stemma aggiornato (1955–1966)'
            : 'Guiana Britannica — Blue Ensign Coloniale (1919–1954)',
        openTarget: step >= 32 ? 'BGU_1955' : 'BGU_1919',
      };
    }
    if (step >= 44 && step < 58 && (fidUpper === 'HIST_XX_ANTIGUA_AND_BARBUDA' || resNameLower.includes('antigua'))) {
      return {
        code: 'ATG_1967',
        title: 'Stato Associato di Antigua e Barbuda (West Indies Act · 27 Febbraio 1967 – 31 Ottobre 1981 — Autogoverno Interno UK)',
        openTarget: 'ATG_1967',
      };
    }
    if (step >= 44 && step < 56 && (fidUpper === 'HIST_XX_SAINT_LUCIA' || resNameLower.includes('saint lucia') || resNameLower.includes('st. lucia'))) {
      return {
        code: 'LCA_1967',
        title: 'Stato Associato di Saint Lucia — Pitons 1967–1979 (1° Marzo 1967 — Autogoverno Interno UK)',
        openTarget: 'LCA_1967',
      };
    }
    if (step >= 44 && step < 51 && (fidUpper === 'HIST_XX_GRENADA' || resNameLower.includes('grenada'))) {
      return {
        code: 'GRD_1967',
        title: 'Stato Associato di Grenada — Noce Moscata 1967–1974 (3 Marzo 1967 — Autogoverno Interno UK)',
        openTarget: 'GRD_1967',
      };
    }
    if (step < 58 && (fidUpper === 'HIST_XX_BELIZE' || resNameLower.includes('british honduras') || resNameLower.includes('belize'))) {
      return {
        code: 'BHO_1919',
        title: 'Honduras Britannico — Blue Ensign Coloniale (1919–1981)',
        openTarget: 'BHO_1919',
      };
    }
    if (fidUpper === 'HIST_XX_BAHAMAS' || resNameLower.includes('bahamas') || resNameLower.includes('nassau')) {
      if (step >= 41) {
        return {
          code: 'BHS_1964',
          title: 'Colonia Autonoma delle Bahamas — Blue Ensign con Stemma Riformato (1964–1973)',
          openTarget: 'BHS_1964',
        };
      }
      return {
        code: step >= 30 ? 'BHS_1953' : 'BHS_1923',
        title:
          step >= 30
            ? 'Colonia delle Bahamas — Blue Ensign con Corona St. Edward (1953–1964)'
            : 'Colonia delle Bahamas — Blue Ensign Coloniale (1923–1953)',
        openTarget: step >= 30 ? 'BHS_1953' : 'BHS_1923',
      };
    }

    // Dipendenze della Corona & 4 Nazioni Costitutive del Regno Unito
    if (fidUpper === 'GG' || resNameLower.includes('guernsey')) {
      return step >= 62
        ? {
            code: 'UK_GG_1985',
            title: 'Baliato di Guernsey (Crown Dependency) — Croce d’Oro Normanna (dal 15 Feb 1985)',
            openTarget: 'UK_GG_1985',
          }
        : {
            code: 'UK_GG_1936',
            title: 'Baliato di Guernsey (Crown Dependency) — Croce di San Giorgio (1936–1985)',
            openTarget: 'UK_GG_1936',
          };
    }
    if (fidUpper === 'JE' || resNameLower.includes('jersey')) {
      return step >= 58
        ? {
            code: 'UK_JE_1981',
            title: 'Baliato di Jersey (Crown Dependency) — Stemma Plantageneto Coronato (dal 7 Apr 1981)',
            openTarget: 'UK_JE_1981',
          }
        : {
            code: 'UK_JE_PRE81',
            title: 'Baliato di Jersey (Crown Dependency) — Croce di Sant\'Andrea (pre-1981)',
            openTarget: 'UK_JE_PRE81',
          };
    }
    if (fidUpper === 'HIST_XX_ISLE_OF_MAN_UK' || resNameLower.includes('isle of man') || resNameLower.includes('isola di man')) {
      return {
        code: 'UK_IOM',
        title: 'Isola di Man (Crown Dependency — Tynwald) — Triskelion (dal 1929)',
        openTarget: 'UK_IOM',
      };
    }
    if (step >= 22 && (fidUpper === 'FK_FALKLAND' || resNameLower.includes('falkland') || resNameLower.includes('malvinas'))) {
      return step >= 76
        ? {
            code: 'UK_FK_1999',
            title: 'Isole Falkland — Blue Ensign con Stemma Ingrandito Senza Disco Bianco (25 Gen 1999+)',
            openTarget: 'UK_FK_1999',
          }
        : {
            code: 'UK_FK_1948',
            title: step >= 59
              ? 'Isole Falkland / Malvinas — Blue Ensign 1948–1999 Restaurata dopo Resa Argentina (14 Giu 1982)'
              : 'Isole Falkland — Blue Ensign Coloniale (29 Set 1948 – 1999)',
            openTarget: 'UK_FK_1948',
          };
    }
    const ukProvMeta = UK_PROVINCES_META[fidUpper];
    const ukCountry = ukProvMeta?.country
      || (/^UKM/.test(fidUpper) ? 'Scotland'
        : /^UKL/.test(fidUpper) ? 'Wales'
        : /^UKN/.test(fidUpper) ? 'Northern Ireland'
        : /^UK[C-K]/.test(fidUpper) ? 'England'
        : undefined);
    if (ukCountry === 'Scotland') {
      return {
        code: 'UK_SCOTLAND',
        title: 'Scozia (Nazione Costitutiva del Regno Unito — Saltire di Sant\'Andrea)',
        openTarget: 'UK_SCOTLAND',
      };
    }
    if (ukCountry === 'Wales') {
      const walesCode = step >= 36 ? 'UK_WALES_1959' : step >= 30 ? 'UK_WALES_1953' : 'UK_WALES_1807';
      return {
        code: walesCode,
        title:
          step >= 36
            ? 'Galles (Nazione Costitutiva) — Y Ddraig Goch Moderno (dal 23 Febbraio 1959)'
            : step >= 30
            ? 'Galles (Nazione Costitutiva) — Stendardo Reale Aumentato con Motto (11 Mar 1953 – 23 Feb 1959)'
            : 'Galles (Nazione Costitutiva) — Y Ddraig Goch Storico (1807–1953)',
        openTarget: walesCode,
      };
    }
    if (ukCountry === 'Northern Ireland') {
      if (step >= 49) {
        return null; // Governo Diretto britannico (Direct Rule, 24–30 Mar 1972): Parlamento di Stormont sospeso
      }
      return {
        code: step >= 30 ? 'UK_NI_1953' : 'UK_NI_1924',
        title:
          step >= 30
            ? 'Irlanda del Nord (Governo di Stormont) — Ulster Banner con Corona di Sant\'Edoardo (1953–1972)'
            : 'Irlanda del Nord (Governo di Stormont) — Ulster Banner con Corona Tudor (1924–1953)',
        openTarget: step >= 30 ? 'UK_NI_1953' : 'UK_NI_1924',
      };
    }
    if (ukCountry === 'England') {
      return {
        code: 'UK_ENGLAND',
        title: 'Inghilterra (Nazione Costitutiva del Regno Unito — Croce di San Giorgio)',
        openTarget: 'UK_ENGLAND',
      };
    }
  }

  if (step >= 56 && step <= 65 && code === 'AFG') {
    const afgSovGarrisoned1988 = new Set([
      'AF_KAB',
      'AF_PAR',
      'AF_KAP',
      'AF_BGL',
      'AF_SAM',
      'AF_BAL',
      'AF_JOW',
      'AF_HER',
      'AF_FRA',
      'AF_BDG',
      'AF_LOG',
      'AF_WAR',
    ]);
    if (step >= 65 && fidUpper.startsWith('AF_') && !afgSovGarrisoned1988.has(fidUpper)) {
      return null;
    }
    return {
      code: 'SOV',
      title:
        step >= 65
          ? 'Armata Rossa URSS (~50% residuo 40ª Armata in Afghanistan · Fase 1 Accordi di Ginevra · Ritiro Finale 15 Feb 1989)'
          : step >= 64
          ? 'Armata Rossa URSS ancora schierata in Afghanistan (~100.000+ truppe · Operazione Magistral Khost Nov–Dic 1987)'
          : 'Intervento Militare Diretto dell’Unione Sovietica in Afghanistan (24–27 Dicembre 1979 · Operazione Storm-333)',
      openTarget: 'SOV',
    };
  }

  if (
    step >= 65 &&
    code === 'ISR' &&
    (fidUpper.startsWith('PAL_') ||
      resNameLower.includes('gaza') ||
      resNameLower.includes('cisgiordania') ||
      resNameLower.includes('west bank') ||
      resNameLower.includes('samaria') ||
      resNameLower.includes('judea') ||
      resNameLower.includes('gerusalemme') ||
      resNameLower.includes('jerusalem'))
  ) {
    return {
      code: 'PSE_1988',
      title: 'Stato di Palestina — Proclamazione Diplomatica di Algeri (15 Nov 1988 · Controllo Militare Effettivo ISR)',
      openTarget: 'PSE_1988',
    };
  }

  if (code === 'CEY' || code === 'LKA' || code === 'SRI') {
    const lkFid = fidUpper || '';
    const isLkNonIpkfProv =
      lkFid === 'LK_WP' ||
      lkFid === 'LK_CP' ||
      lkFid === 'LK_SP' ||
      lkFid === 'LK_NW' ||
      lkFid === 'LK_NC' ||
      lkFid === 'LK_UP' ||
      lkFid === 'LK_SG';
    if (step >= 64 && step <= 66 && !isLkNonIpkfProv) {
      return {
        code: 'IND',
        title:
          step >= 65
            ? 'Indian Peace Keeping Force (IPKF) — Presidio Indiano nella North-Eastern Province (LK_NP / LK_EP · Dic 1988)'
            : 'Indian Peace Keeping Force (IPKF) — Accordo Indo-Srilankese 29 Lug & Operazione Pawan Jaffna (LK_NP / LK_EP · Dic 1987)',
        openTarget: 'IND',
      };
    }
    if (step >= 21 && step <= 33 && (lkFid === 'LK_EP' || lkFid === 'LK_WP')) {
      return {
        code: 'UK',
        title:
          lkFid === 'LK_EP'
            ? 'Base Navale Britannica di Trincomalee — Defence Agreement 1947 (Restituita il 15 Ott 1957)'
            : 'Base Aerea RAF Katunayake (Colombo) — Defence Agreement 1947 (Restituita il 1° Nov 1957)',
        openTarget: 'UK',
      };
    }
  }

  if (step >= 56 && step <= 65 && code === 'CAM') {
    return {
      code: 'VIE_1955',
      title:
        step >= 65
          ? 'Presidio Militare del Vietnam in Kampuchea — Riduzione Parziale 1988 (Ritiro Completo solo Set 1989)'
          : 'Presidio Militare Permanente del Vietnam nella Repubblica Popolare di Kampuchea (dal 7 Gen 1979)',
      openTarget: 'VIE_1955',
    };
  }

  if (step === 66 && code === 'PAN') {
    return {
      code: 'USA',
      title: 'Operation Just Cause — Intervento Militare USA a Panama (20–31 Dicembre 1989 · Noriega rifugiato nella Nunziatura Vaticana)',
      openTarget: 'USA',
    };
  }

  if (
    step === 66 &&
    code === 'SAF' &&
    (fidUpper === 'HIST_XX_SOUTH_WEST_AFRICA' ||
      resNameLower.includes('namibia') ||
      resNameLower.includes('south west africa') ||
      resNameLower.includes('africa del sud-ovest'))
  ) {
    return {
      code: 'UN_1947',
      title: 'UNTAG (United Nations Transition Assistance Group) — Transizione ONU in Namibia (Ris. 435 · dal 1° Apr 1989 · Sovranità SAF fino Mar 1990)',
      openTarget: 'UN_1947',
    };
  }

  if (
    step === 67 &&
    code === 'IRQ' &&
    (fidUpper === 'HB_KUWAIT' || fidUpper === 'KW' || resNameLower.includes('kuwait'))
  ) {
    return {
      code: 'KWT',
      title: 'Stato del Kuwait — Occupazione e Annessione Irachena (2–28 Ago 1990 · Ris. ONU 661/662/678 · 19° Governatorato Al-Kuwait)',
      openTarget: 'KWT',
    };
  }

  if (step >= 69 && code === 'RSK') {
    return step >= 72
      ? {
          code: 'FRY',
          title: 'Accordo di Erdut (12 Nov 1995 · Slavonia Orientale & Baranja · Pre-UNTAES Gen 1996)',
          openTarget: 'FRY',
        }
      : {
          code: 'FRY',
          title: 'Sostegno RFJ (Serbia–Montenegro) & Zone Protette UNPROFOR (Piano Vance · 4 UNPA · Dic 1992)',
          openTarget: 'FRY',
        };
  }

  if (step === 68 && code === 'RSK') {
    return {
      code: 'DFJ',
      title: 'Sostegno Militare JNA / RSFJ — Repubblica Serba di Krajina (19 Dicembre 1991 · Non Riconosciuta)',
      openTarget: 'DFJ',
    };
  }

  if (step >= 69 && code === 'SRPSKA') {
    return step >= 73
      ? {
          code: 'BIH',
          title: 'Accordi di Dayton — Entità Costitutiva della Bosnia ed Erzegovina (RS ~49% · Missione NATO SFOR 20 Dic 1996)',
          openTarget: 'BIH',
        }
      : step >= 72
      ? {
          code: 'BIH',
          title: 'Accordi di Dayton (21 Nov / 14 Dic 1995) — Entità Costitutiva della Bosnia ed Erzegovina (RS ~49% · IFOR)',
          openTarget: 'BIH',
        }
      : {
          code: 'FRY',
          title: 'Sostegno RFJ (Belgrado) — Republika Srpska (Non Riconosciuta · VRS Gen. Mladić · Dic 1992)',
          openTarget: 'FRY',
        };
  }

  if (step >= 73 && code === 'UNTAES') {
    return {
      code: 'HRV_REP',
      title: 'Reintegrazione Pacifica nella Croazia (Accordo di Erdut · Ris. ONU 1037 · Trasferimento 15 Gen 1998)',
      openTarget: 'HRV_REP',
    };
  }

  if (step >= 73 && code === 'AFDL') {
    return {
      code: 'RWA',
      title: 'Intervento Militare Diretto di Ruanda (RPA) e Uganda (UPDF) a Sostegno dell’AFDL (Prima Guerra del Congo · Ott–Dic 1996)',
      openTarget: 'RWA',
    };
  }

  if (step >= 75 && code === 'RCD') {
    return {
      code: 'RWA',
      title: step >= 76
        ? 'Sostegno Militare Ruandese (RPA) a RCD-Goma (Seconda Guerra del Congo · Accordo di Lusaka 1999)'
        : 'Intervento Militare Diretto di Ruanda (RPA) e Uganda (UPDF) a Sostegno di RCD/MLC (Seconda Guerra del Congo · Ago–Dic 1998)',
      openTarget: 'RWA',
    };
  }
  if (step >= 76 && (code === 'RCD_ML' || code === 'MLC')) {
    return {
      code: 'UGA',
      title: code === 'MLC'
        ? 'Sostegno Militare Ugandese (UPDF) all’MLC di Jean-Pierre Bemba (Nord Équateur / Gbadolite · 1999)'
        : 'Sostegno Militare Ugandese (UPDF) a RCD-ML (Ituri / Bunia · 1999)',
      openTarget: 'UGA',
    };
  }
  if (step >= 76 && code === 'UNTAET') {
    return {
      code: 'AST',
      title: 'Forza Multinazionale INTERFET a Guida Australiana (Timor Est · Set 1999 – Feb 2000)',
      openTarget: 'AST',
    };
  }

  if (step >= 71 && code === 'PSE') {
    return step >= 73
      ? {
          code: 'ISR',
          title: 'Oslo II & Scontri Tunnel del Muro Occidentale (Set 1996) — Hebron Ancora sotto Controllo ISR (Pre-Gen 1997)',
          openTarget: 'ISR',
        }
      : step >= 72
      ? {
          code: 'ISR',
          title: 'Accordo Oslo II (28 Set 1995) — Area A/B/C in Cisgiordania & Sicurezza Esterna Israeliana (Hebron Ancora ISR)',
          openTarget: 'ISR',
        }
      : {
          code: 'ISR',
          title: 'Accordo Gaza–Gerico (4 Mag 1994) — Insediamenti e Corridoi Militari Israeliani Residui nella Striscia di Gaza',
          openTarget: 'ISR',
        };
  }

  if (step >= 69 && code === 'HERCEG_BOSNA') {
    return step >= 71
      ? {
          code: 'BIH',
          title: 'Accordo di Washington (18 Mar 1994) — Federazione di Bosnia ed Erzegovina (FBiH · Strutture Transitorie HVO)',
          openTarget: 'BIH',
        }
      : {
          code: 'HRV_REP',
          title: 'Sostegno Croazia (Zagabria) — Comunità Croata di Herceg-Bosna (HVO · Dic 1992)',
          openTarget: 'HRV_REP',
        };
  }

  if (step >= 69 && code === 'NKR') {
    return {
      code: 'ARM',
      title: 'Sostegno Repubblica di Armenia — Corridoio di Lachin & Nagorno-Karabakh (Dic 1992)',
      openTarget: 'ARM',
    };
  }

  if (step === 71 && code === 'HAI') {
    return {
      code: 'USA',
      title: 'Operation Uphold Democracy (19 Set 1994) — Forza Multinazionale USA/ONU & Ritorno di Jean-Bertrand Aristide (15 Ott)',
      openTarget: 'USA',
    };
  }

  if ((step === 70 || step === 71) && code === 'SOM') {
    return {
      code: 'UN_1947',
      title:
        step === 71
          ? 'UNOSOM II in Smobilitazione (USA Ritirati 31 Mar 1994 · Termine Missione Mar 1995)'
          : 'UNOSOM II (Subentrata a UNITAF il 4 Mag 1993 · Battaglia di Mogadiscio 3–4 Ott)',
      openTarget: 'UN_1947',
    };
  }

  if (step === 69 && code === 'SOM') {
    return {
      code: 'UN_1947',
      title: 'UNITAF / Operation Restore Hope (Ris. ONU 794 · Sbarco 9 Dic 1992 — Mogadiscio, Baidoa, Kismayo)',
      openTarget: 'UN_1947',
    };
  }

  if (step >= 70 && code === 'RWA') {
    return {
      code: 'UN_1947',
      title:
        step >= 71
          ? 'Missione ONU UNAMIR II (Post-Genocidio & Vittoria RPF · Dic 1994)'
          : 'Missione ONU UNAMIR (Accordi di Arusha 4 Ago 1993 · Pre-Genocidio Apr 1994)',
      openTarget: 'UN_1947',
    };
  }

  if (step === 70 && code === 'MOZ') {
    return {
      code: 'UN_1947',
      title: 'Missione ONU ONUMOZ (Attuazione Accordi Generali di Pace di Roma · 1993)',
      openTarget: 'UN_1947',
    };
  }

  if (step === 69 && code === 'CAM') {
    return {
      code: 'UN_1947',
      title: 'Missione Transitoria ONU UNTAC (Ris. 745 · Feb–Mar 1992 · Pre-Restaurazione Monarchica 1993)',
      openTarget: 'UN_1947',
    };
  }

  if (step >= 68 && code === 'ICH') {
    return step >= 73
      ? {
          code: 'RUS_FED',
          title: 'Accordi di Chasavjurt (31 Ago 1996) — Indipendenza De Facto Post-Ritiro Russo (Status Rinviato al 2001 · Non Riconosciuta)',
          openTarget: 'RUS_FED',
        }
      : {
          code: 'RUS_FED',
          title: 'Rivendicazione di Sovranità Federazione Russa — Cecenia/Ichkeria (Secessione Nov 1991 Non Riconosciuta)',
          openTarget: 'RUS_FED',
        };
  }

  if (step >= 68 && code === 'PMR') {
    return {
      code: 'MDA',
      title: 'Rivendicazione di Sovranità Repubblica di Moldavia — Transnistria / PMR (Non Riconosciuta · Scontri Dubăsari Dic 1991)',
      openTarget: 'MDA',
    };
  }

  if ((step === 55 || step === 56) && code === 'TCD') {
    return {
      code: 'FRA',
      title: 'Opération Tacaud — Intervento Militare Francese in Ciad (Apr 1978 – Mag 1980)',
      openTarget: 'FRA',
    };
  }

  if (step === 57 && code === 'TCD') {
    return {
      code: 'LBY',
      title: 'Intervento Militare Diretto della Gran Jamahiriya Libica a N’Djamena (15 Dicembre 1980)',
      openTarget: 'LBY',
    };
  }

  if ((step === 63 || step === 64) && code === 'IRQ' && (fidUpper === 'IQBA' || resNameLower.includes('basra') || resNameLower.includes('al-faw'))) {
    return {
      code: 'IRN',
      title:
        step >= 64
          ? "Repubblica Islamica dell'Iran — Penisola di al-Faw & Majnoon Ancora Occupate dopo Op. Karbala-5 (Dic 1987)"
          : "Repubblica Islamica dell'Iran — Occupazione della Penisola di al-Faw (Op. Val-Fajr 8, 9–11 Feb 1986) & Isole Majnoon",
      openTarget: 'IRN',
    };
  }

  if (step >= 59 && code === 'TCD_FROLINAT') {
    return {
      code: 'LBY',
      title:
        step >= 63
          ? 'Occupazione Militare Libica di Faya-Largeau, Fada & Ouadi Doum (BET · Dic 1986 — Pre-Guerra delle Toyota 1987)'
          : step >= 60
          ? 'Occupazione Militare Libica & GUNT a Nord del 15° Parallelo (Faya-Largeau, Tibesti & Ennedi · Op. Manta 1983)'
          : 'Sostegno Militare Libico al Contro-Governo GUNT di Goukouni Oueddei nel Tibesti (Bardaï · 1982)',
      openTarget: 'LBY',
    };
  }

  if (
    step < 37 &&
    code === 'BEL' &&
    (fidUpper === 'HIST_XX_BELGIAN_CONGO' ||
      fidUpper.startsWith('CD_') ||
      (resNameLower.includes('congo') && !resNameLower.includes('médio') && !resNameLower.includes('medio')))
  ) {
    return {
      code: 'CONGO_BEL',
      title: 'Congo Belga — Bandiera Coloniale Ufficiale (Stella d’Oro su fondo blu, 1885–1960)',
      openTarget: 'CONGO_BEL',
    };
  }

  if (
    code === 'USA' &&
    step < 19 &&
    (fidUpper.startsWith('PH') ||
      resNameLower.includes('philipp') ||
      resNameLower.includes('filippin') ||
      resNameLower.includes('luzon') ||
      resNameLower.includes('mindanao'))
  ) {
    return {
      code: 'PHL',
      title: 'Commonwealth delle Filippine — Bandiera Ufficiale sotto Sovranità USA (1935–1946)',
      openTarget: 'PHL',
    };
  }

  // Territori Esterni & Non Incorporati USA (esclusi i 48-50 Stati ordinari dell'Unione: Alaska & Hawaii escono dal 1959)
  if (code === 'USA') {
    if (
      step < 36 &&
      (fidUpper === 'US_AK' ||
        fidUpper === 'US_AK_ALEUTIANS_WEST' ||
        resNameLower.includes('territory of alaska') ||
        resNameLower === 'alaska' ||
        resNameLower.includes('aleutian'))
    ) {
      return {
        code: 'US_ALASKA_1927',
        title: 'Territory of Alaska (Territorio Incorporato USA fino al 3 Gen 1959) — Eight Stars of Gold (1927)',
        openTarget: 'US_ALASKA_1927',
      };
    }
    if (
      step < 36 &&
      (fidUpper === 'US_HAWAII' || fidUpper === 'US_HI' || resNameLower.includes('territory of hawaii') || resNameLower.includes('hawai'))
    ) {
      return {
        code: 'US_HAWAII',
        title: 'Territory of Hawaii (Territorio Incorporato USA fino al 21 Ago 1959) — Ka Hae Hawaiʻi',
        openTarget: 'US_HAWAII',
      };
    }
    if (step >= 21 && (fidUpper === 'HIST_XX_GUAM' || fidUpper === 'US_GU' || fidUpper === 'GU' || resNameLower.includes('guam'))) {
      return {
        code: 'US_GUAM_1948',
        title: 'Territorio di Guam — Bandiera Ufficiale adottata il 9 Febbraio 1948',
        openTarget: 'US_GUAM_1948',
      };
    }
    if (
      step >= 37 &&
      (fidUpper === 'HIST_XX_AMERICAN_SAMOA' || fidUpper === 'US_AS' || fidUpper === 'AS' || resNameLower.includes('american samoa') || resNameLower.includes('samoa americane'))
    ) {
      return {
        code: 'US_AS_1960',
        title: 'Samoa Americane (Territorio Non Incorporato USA) — Bandiera Ufficiale adottata il 27 Aprile 1960',
        openTarget: 'US_AS_1960',
      };
    }
    if (
      fidUpper === 'HIST_US_PCZ_PANAMA_CANAL_ZONE' ||
      fidUpper === 'US_PCZ' ||
      resNameLower.includes('canal zone') ||
      resNameLower.includes('canale di panama')
    ) {
      return {
        code: 'US_PCZ_1915',
        title: 'Panama Canal Zone — Bandiera Ufficiale del Governatorato USA (1915–1979)',
        openTarget: 'US_PCZ_1915',
      };
    }
    if (
      fidUpper === 'HIST_XX_UNITED_STATES_VIRGIN_ISLANDS' ||
      fidUpper === 'US_VI' ||
      fidUpper === 'VI' ||
      resNameLower.includes('virgin islands') ||
      resNameLower.includes('isole vergini')
    ) {
      return {
        code: 'US_VI_1921',
        title: 'United States Virgin Islands — Bandiera Territoriale Ufficiale (dal 1921)',
        openTarget: 'US_VI_1921',
      };
    }
  }

  // Tibet dopo Accordo dei 17 Punti (23 Maggio 1951 -> Steps 27–35, abolizione Kashag il 28 Mar 1959 -> Step 36 sola bandiera RPC)
  if (
    code === 'CCP_CHI' &&
    step >= 27 &&
    step < 36 &&
    (fidUpper === 'CHN_TIBET' || resNameLower.includes('tibet') || resNameLower.includes('xizang'))
  ) {
    return {
      code: 'TIB_SNOW_LION',
      title: 'Governo Locale del Tibet (Kashag) — Leone delle Nevi sotto Accordo dei 17 Punti (Mag 1951 – Mar 1959)',
      openTarget: 'TIB',
    };
  }

  if (code === 'SOV') {
    if (fidUpper === 'FIN_HIST_274_K_KISALMI_DISTRICT') {
      if (step >= 6 && step <= 15) {
        return {
          code: 'KFSSR_1940',
          title: 'RSS Carelo-Finlandese — Distretto di Käkisalmi/Keksholm (1940 – Nov 1944)',
          openTarget: 'KFSSR_1940',
        };
      }
      return {
        code: step >= 31 ? 'RUS_SFSR_1954' : 'RUS_SFSR_1937',
        title:
          step >= 31
            ? 'RSFS Russa — Oblast di Leningrado (Priozersk/Käkisalmi) (1954–1991)'
            : 'RSFS Russa — Oblast di Leningrado (trasferita dalla KFSSR il 24 Nov 1944)',
        openTarget: step >= 31 ? 'RUS_SFSR_1954' : 'RUS_SFSR_1937',
      };
    }
    const isKarelia =
      fidUpper.startsWith('FIN_HIST_259_') ||
      fidUpper.startsWith('FIN_HIST_270_') ||
      fidUpper.startsWith('FIN_HIST_282_') ||
      fidUpper.startsWith('FIN_HIST_283_') ||
      fidUpper.startsWith('FIN_HIST_289_') ||
      fidUpper.startsWith('FIN_HIST_290_') ||
      fidUpper.startsWith('SOV_NW_RUS_257_') ||
      fidUpper.startsWith('SOV_NW_RUS_261_') ||
      fidUpper.startsWith('SOV_NW_RUS_265_') ||
      resNameLower.includes('careli') ||
      resNameLower.includes('karelia') ||
      resNameLower.includes('petroskoi');
    if (isKarelia) {
      if (step >= 6 && step <= 32) {
        return {
          code: step >= 30 ? 'KFSSR_1953' : 'KFSSR_1940',
          title:
            step >= 30
              ? 'RSS Carelo-Finlandese — Bandiera repubblicana bicolore (1953–1956)'
              : 'RSS Carelo-Finlandese — Bandiera statale (1940–1953)',
          openTarget: step >= 30 ? 'KFSSR_1953' : 'KFSSR_1940',
        };
      }
      return {
        code: step >= 31 ? 'RUS_SFSR_1954' : 'RUS_SFSR_1937',
        title:
          step >= 31
            ? 'RSFS Russa (incl. ASSR Careliana reintegrata dal Lug 1956) — Bandiera (1954–1991)'
            : 'RSFS Russa — Bandiera statale (1937–1954)',
        openTarget: step >= 31 ? 'RUS_SFSR_1954' : 'RUS_SFSR_1937',
      };
    }
    const isCrimea =
      fidUpper.includes('CRIMEA') ||
      fidUpper.includes('SEVASTOPOL') ||
      fidUpper === 'SU_CRIMEA' ||
      resNameLower.includes('crimea') ||
      resNameLower.includes('simferop') ||
      resNameLower.includes('sinferop') ||
      resNameLower.includes('sevastop') ||
      resNameLower.includes('sebastop');
    if (isCrimea) {
      if (step <= 30) {
        return {
          code: 'RUS_SFSR_1937',
          title:
            step >= 14
              ? 'RSFS Russa — Oblast di Crimea (fino al 19 feb 1954; RASS di Crimea 1921–1945)'
              : 'RSFS Russa — RASS di Crimea (1921–1945)',
          openTarget: 'RUS_SFSR_1937',
        };
      }
      return {
        code: 'UKR_SSR_1949',
        title: 'RSS Ucraina — Oblast di Crimea (trasferita dalla RSFSR il 19 feb 1954)',
        openTarget: 'UKR_SSR_1949',
      };
    }
    if (
      fidUpper.startsWith('SOV_ADM1_UKR_') ||
      fidUpper.startsWith('PL_KRESY_UKR_') ||
      fidUpper === 'CZE_RUTHENIA' ||
      fidUpper === 'CARPATHIAN_RUTHENIA_FEATURE' ||
      fidUpper === 'CZE_RUTHENIA_SOUTH' ||
      fidUpper === 'CZE_RUTHENIA_NORTH' ||
      fidUpper === 'ROM_BES_JUD_CETATEA_ALBA' ||
      fidUpper === 'ROM_BES_JUD_ISMAIL' ||
      (fidUpper === 'SOV_MASSR_310_TRANSNISTRIA' && step < 6) ||
      resNameLower.includes('ukrainskaya') ||
      resNameLower.includes('rss ucraina') ||
      resNameLower.includes('bugeac') ||
      resNameLower.includes('izmailskaya') ||
      resNameLower.includes('chernovits')
    ) {
      return {
        code: step >= 24 ? 'UKR_SSR_1949' : 'UKR_SSR_1937',
        title:
          step >= 24
            ? 'RSS Ucraina — Bandiera repubblicana con banda azzurra (1949–1991)'
            : 'RSS Ucraina — Bandiera statale (1937–1949)',
        openTarget: step >= 24 ? 'UKR_SSR_1949' : 'UKR_SSR_1937',
      };
    }
    if (
      fidUpper.startsWith('SOV_ADM1_BLR_') ||
      fidUpper === 'SOV_BYAHOML_BSSR' ||
      fidUpper.startsWith('PL_KRESY_BLR_')
    ) {
      return {
        code: step >= 28 ? 'BLR_SSR_1951' : 'BLR_SSR_1937',
        title:
          step >= 28
            ? 'RSS Bielorussa — Bandiera repubblicana con ornamento nazionale (1951–1991)'
            : 'RSS Bielorussa — Bandiera statale (1937–1951)',
        openTarget: step >= 28 ? 'BLR_SSR_1951' : 'BLR_SSR_1937',
      };
    }
    // RSFS Transcaucasica (ZSFSR) fino al 5 Dic 1936 (Step 0): Georgia, Armenia e Azerbaigian
    if (
      step === 0 &&
      (fidUpper.startsWith('SOV_ADM1_GEO_') ||
        fidUpper.startsWith('SOV_ADM1_ARM_') ||
        fidUpper.startsWith('SOV_ADM1_AZE_'))
    ) {
      return {
        code: 'TSFSR_1922',
        title: 'RSFS Transcaucasica (ZSFSR — Georgia, Armenia e Azerbaigian fino al 5 Dic 1936)',
        openTarget: 'TSFSR_1922',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_GEO_')) {
      return {
        code: step >= 67 ? 'GEO_1990' : step >= 27 ? 'GEO_SSR_1951' : 'GEO_SSR_1937',
        title:
          step >= 67
            ? 'Repubblica di Georgia (URSS) — Bandiera Amaranto Ripristinata (14 Nov 1990 · Ancora Parte URSS)'
            : step >= 27
            ? 'RSS Georgiana — Bandiera repubblicana con sole raggiante azzurro (1951–1990)'
            : 'RSS Georgiana — Bandiera statale (1937–1951)',
        openTarget: step >= 67 ? 'GEO_1990' : step >= 27 ? 'GEO_SSR_1951' : 'GEO_SSR_1937',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_ARM_')) {
      if (step >= 67) {
        return {
          code: 'ARM_1990',
          title: 'Repubblica di Armenia (URSS) — Tricolore Nazionale Ripristinato (24 Ago 1990 · Ancora Parte URSS)',
          openTarget: 'ARM_1990',
        };
      }
      if (step >= 29) {
        return {
          code: 'ARM_SSR_1952',
          title: 'RSS Armena — Bandiera repubblicana con fascia blu reale (1952–1990)',
          openTarget: 'ARM_SSR_1952',
        };
      }
      if (step >= 7) {
        return {
          code: 'ARM_SSR_1940',
          title: 'RSS Armena — Bandiera statale con sigla ՀՍՍՌ (6 Set 1940 – Dic 1952)',
          openTarget: 'ARM_SSR_1940',
        };
      }
      return {
        code: 'ARM_SSR_1937',
        title: 'RSS Armena — Prima bandiera statale post-ZSFSR (1937 – Set 1940)',
        openTarget: 'ARM_SSR_1937',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_AZE_')) {
      if (step >= 29) {
        return {
          code: 'AZE_SSR_1952',
          title: 'RSS Azera — Bandiera repubblicana con banda blu inferiore (1952–1991)',
          openTarget: 'AZE_SSR_1952',
        };
      }
      if (step >= 6) {
        return {
          code: 'AZE_SSR_1940',
          title: 'RSS Azera — Bandiera statale con sigla cirillica АзССР (20 Mar 1940 – Ott 1952)',
          openTarget: 'AZE_SSR_1940',
        };
      }
      return {
        code: 'AZE_SSR_1937',
        title: 'RSS Azera — Bandiera statale con sigla latina AzSSR (1937 – Mar 1940)',
        openTarget: 'AZE_SSR_1937',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_KAZ_')) {
      if (step === 0) {
        return {
          code: 'RUS_SFSR_1937',
          title: 'RSFS Russa — RASS Kazaka (elevata a RSS dell’Unione il 5 Dic 1936)',
          openTarget: 'RUS_SFSR_1937',
        };
      }
      if (step >= 30) {
        return {
          code: 'KAZ_SSR_1953',
          title: 'RSS Kazaka — Bandiera repubblicana con banda azzurra (1953–1991)',
          openTarget: 'KAZ_SSR_1953',
        };
      }
      if (step >= 8) {
        return {
          code: 'KAZ_SSR_1940',
          title: 'RSS Kazaka — Bandiera statale cirillica (10 Nov 1940 – Gen 1953)',
          openTarget: 'KAZ_SSR_1940',
        };
      }
      return {
        code: 'KAZ_SSR_1937',
        title: 'RSS Kazaka — Prima bandiera statale bilingue (1937 – Nov 1940)',
        openTarget: 'KAZ_SSR_1937',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_UZB_')) {
      if (step === 0) {
        return {
          code: 'UZB_SSR_1935',
          title: 'RSS Uzbeka — Bandiera statale con sigla OzSSR (1935 – Feb 1937)',
          openTarget: 'UZB_SSR_1935',
        };
      }
      if (step >= 29) {
        return {
          code: 'UZB_SSR_1952',
          title: 'RSS Uzbeka — Bandiera repubblicana con fascia azzurra bordata di bianco (1952–1991)',
          openTarget: 'UZB_SSR_1952',
        };
      }
      if (step >= 8) {
        return {
          code: 'UZB_SSR_1941',
          title: 'RSS Uzbeka — Bandiera statale cirillica ЎзССР / УзССР (16 Gen 1941 – Ago 1952)',
          openTarget: 'UZB_SSR_1941',
        };
      }
      return {
        code: 'UZB_SSR_1937',
        title: 'RSS Uzbeka — Bandiera costituzionale latino-cirillica (Feb 1937 – Gen 1941)',
        openTarget: 'UZB_SSR_1937',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_TKM_')) {
      if (step === 0) {
        return {
          code: 'TKM_SSR_1926',
          title: 'RSS Turkmena — Bandiera statale (1926 – Mar 1937)',
          openTarget: 'TKM_SSR_1926',
        };
      }
      if (step >= 51) {
        return {
          code: 'TKM_SSR_1974',
          title: 'RSS Turkmena — Bandiera repubblicana riformata con doppia fascia azzurra (1974–1991)',
          openTarget: 'TKM_SSR_1974',
        };
      }
      if (step >= 30) {
        return {
          code: 'TKM_SSR_1953',
          title: 'RSS Turkmena — Bandiera repubblicana con doppia fascia azzurra (1953–1974)',
          openTarget: 'TKM_SSR_1953',
        };
      }
      if (step >= 7) {
        return {
          code: 'TKM_SSR_1940',
          title: 'RSS Turkmena — Bandiera statale con sigla cirillica ТССР (19 Lug 1940 – Lug 1953)',
          openTarget: 'TKM_SSR_1940',
        };
      }
      return {
        code: 'TKM_SSR_1937',
        title: 'RSS Turkmena — Bandiera statale con sigla latina T.S.S.R. (1937 – Lug 1940)',
        openTarget: 'TKM_SSR_1937',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_TJK_')) {
      if (step === 0) {
        return {
          code: 'TJK_SSR_1935',
          title: 'RSS Tagika — Bandiera statale ÇSS Tocikiston (1935 – Mag 1936)',
          openTarget: 'TJK_SSR_1935',
        };
      }
      if (step >= 30) {
        return {
          code: 'TJK_SSR_1953',
          title: 'RSS Tagika — Bandiera repubblicana con bande bianca e verde (1953–1991)',
          openTarget: 'TJK_SSR_1953',
        };
      }
      if (step >= 7) {
        return {
          code: 'TJK_SSR_1940',
          title: 'RSS Tagika — Bandiera statale cirillica РСС Тоҷикистон (28 Set 1940 – Mar 1953)',
          openTarget: 'TJK_SSR_1940',
        };
      }
      return {
        code: 'TJK_SSR_1938',
        title: 'RSS Tagika — Bandiera statale bilingue latino-cirillica (1938 – Set 1940)',
        openTarget: 'TJK_SSR_1938',
      };
    }
    if (fidUpper.startsWith('SOV_ADM1_KGZ_')) {
      if (step === 0) {
        return {
          code: 'RUS_SFSR_1937',
          title: 'RSFS Russa — RASS Kirghisa (elevata a RSS dell’Unione il 5 Dic 1936)',
          openTarget: 'RUS_SFSR_1937',
        };
      }
      if (step >= 29) {
        return {
          code: 'KGZ_SSR_1952',
          title: 'RSS Kirghisa — Bandiera repubblicana con banda blu e riga bianca (1952–1991)',
          openTarget: 'KGZ_SSR_1952',
        };
      }
      if (step >= 7) {
        return {
          code: 'KGZ_SSR_1940',
          title: 'RSS Kirghisa — Bandiera statale cirillica КЫРГЫЗ ССР (Set 1940 – Dic 1952)',
          openTarget: 'KGZ_SSR_1940',
        };
      }
      return {
        code: 'KGZ_SSR_1937',
        title: 'RSS Kirghisa — Prima bandiera statale con sigla latina Qьrƣьz SSR (1937 – Ago 1940)',
        openTarget: 'KGZ_SSR_1937',
      };
    }
    if (
      (fidUpper === 'SOV_MASSR_310_TRANSNISTRIA' && step >= 6) ||
      fidUpper === 'ROM_BES_JUD_HOTIN' ||
      fidUpper === 'ROM_BES_JUD_SOROCA' ||
      fidUpper === 'ROM_BES_JUD_BALTI' ||
      fidUpper === 'ROM_BES_JUD_ORHEI' ||
      fidUpper === 'ROM_BES_JUD_LAPUSNA' ||
      fidUpper === 'ROM_BES_JUD_TIGHINA' ||
      fidUpper === 'ROM_BES_JUD_CAHUL' ||
      fidUpper === 'MD' ||
      resNameLower.includes('moldavskaya ssr') ||
      resNameLower.includes('rss moldava') ||
      resNameLower.includes('chisinau')
    ) {
      return {
        code: step >= 67 ? 'MDA_1990' : step >= 29 ? 'MDA_SSR_1952' : 'MDA_SSR_1941',
        title:
          step >= 67
            ? 'RSS Moldava / Moldova (URSS) — Tricolore Blu-Giallo-Rosso (27 Apr / 3 Nov 1990 · Transnistria/Gagauzia Sep.)'
            : step >= 29
            ? 'RSS Moldava — Bandiera repubblicana con banda verde (1952–1990)'
            : 'RSS Moldava — Bandiera statale (1941–1952)',
        openTarget: step >= 67 ? 'MDA_1990' : step >= 29 ? 'MDA_SSR_1952' : 'MDA_SSR_1941',
      };
    }
    if (fidUpper.startsWith('EE')) {
      return {
        code: step >= 67 ? 'EST_1990' : step >= 30 ? 'EST_SSR_1953' : 'EST_SSR_1940',
        title:
          step >= 67
            ? 'Repubblica di Estonia (URSS) — Tricolore Blu-Nero-Bianco Ripristinato (8 Mag 1990 · Ancora Parte URSS)'
            : step >= 65
            ? 'RSS Estone — Dichiarazione di Sovranità (16 Nov 1988 · Bandiera Sovietica ancora in vigore de jure al 31 Dic 1988)'
            : step >= 30
            ? 'RSS Estone — Bandiera repubblicana con onde marine (1953–1990)'
            : 'RSS Estone — Bandiera statale (1940–1953)',
        openTarget: step >= 67 ? 'EST_1990' : step >= 30 ? 'EST_SSR_1953' : 'EST_SSR_1940',
      };
    }
    if (fidUpper.startsWith('LV')) {
      return {
        code: step >= 67 ? 'LVA_1990' : step >= 30 ? 'LVA_SSR_1953' : 'LVA_SSR_1940',
        title:
          step >= 67
            ? 'Repubblica di Lettonia (URSS) — Bandiera Rosso Carmesino-Bianco-Rosso (27 Feb 1990 · Ancora Parte URSS)'
            : step >= 30
            ? 'RSS Lettone — Bandiera repubblicana con onde del Daugava (1953–1990)'
            : 'RSS Lettone — Bandiera statale (1940–1953)',
        openTarget: step >= 67 ? 'LVA_1990' : step >= 30 ? 'LVA_SSR_1953' : 'LVA_SSR_1940',
      };
    }
    if (
      fidUpper.startsWith('LT') ||
      fidUpper === 'MEMEL_HIST_TERRITORY' ||
      fidUpper === 'MEMEL_TERRITORY_FEATURE'
    ) {
      if (step < 7) {
        return {
          code: 'BLR_SSR_1937',
          title: 'RSS Bielorussa — Distretto di Švenčionys / Wilno (Nov 1939 – 6 Nov 1940 · Pre-annessione baltica)',
          openTarget: 'BLR_SSR_1937',
        };
      }
      return {
        code: step >= 65 ? 'LTU_SSR_1988' : step >= 30 ? 'LTU_SSR_1953' : 'LTU_SSR_1940',
        title:
          step >= 65
            ? 'RSS Lituana — Ripristino Ufficiale del Tricolore Giallo-Verde-Rosso (Emendamento 18 Nov 1988 · URSS)'
            : step >= 30
            ? 'RSS Lituana — Bandiera repubblicana con banda verde (1953–17 Nov 1988)'
            : 'RSS Lituana — Bandiera statale (1940–1953)',
        openTarget: step >= 65 ? 'LTU_SSR_1988' : step >= 30 ? 'LTU_SSR_1953' : 'LTU_SSR_1940',
      };
    }
    if (
      fidUpper.startsWith('SOV_ADM1_RUS_') ||
      fidUpper.startsWith('SOV_NW_RUS_') ||
      fidUpper === 'SOV_STALINGRAD_KESSEL' ||
      fidUpper === 'DE_HIST_KONIGSBERG' ||
      fidUpper === 'DE_HIST_GUMBINNEN' ||
      fidUpper === 'GER_KONIGSBERG' ||
      fidUpper === 'JP_KARAFUTO' ||
      fidUpper === 'JP_CHISHIMA' ||
      fidUpper === 'FIN_HIST_SUURSAARI' ||
      fidUpper.startsWith('FIN_HIST_262_')
    ) {
      return {
        code: step >= 31 ? 'RUS_SFSR_1954' : 'RUS_SFSR_1937',
        title:
          step >= 31
            ? 'RSFS Russa — Bandiera repubblicana con palo azzurro (1954–1991)'
            : 'RSFS Russa — Bandiera statale (1937–1954)',
        openTarget: step >= 31 ? 'RUS_SFSR_1954' : 'RUS_SFSR_1937',
      };
    }
  }

  // Balcani — Banovina di Croazia (YUG 26 Ago 1939–Apr 1941 -> Steps 5–7), 6 Repubbliche Costitutive FNRJ (Steps 19–35, 1947–1958) e Occupazioni Asse
  if (
    code === 'YUG' &&
    step >= 5 &&
    step <= 7 &&
    (fidUpper.startsWith('HR') || resNameLower.includes('banovina hrvatska')) &&
    fidUpper !== 'HR025_RSK'
  ) {
    return {
      code: 'CRO_BANOVINA_1939',
      title: 'Banovina Autonoma di Croazia — Bandiera di Stato (Accordo Cvetković-Maček, 26 Ago 1939 – Apr 1941)',
      openTarget: 'CRO_BANOVINA_1939',
    };
  }
  if ((code === 'YUG' || code === 'DFJ') && step >= 19) {
    const isSfrjEra = step >= 40;
    if (fidUpper.startsWith('SI') || resNameLower.includes('slovenia') || resNameLower.includes('slovenija')) {
      return {
        code: 'YUG_SLO_1947',
        title: isSfrjEra
          ? 'Repubblica Socialista di Slovenia (SR Slovenija — SFRJ · Costituzione 7 Apr 1963)'
          : 'Repubblica Popolare di Slovenia (NR Slovenija — FNRJ, adottata il 16 Gen 1947)',
        openTarget: 'YUG_SLO_1947',
      };
    }
    if (
      fidUpper === 'IT_FIUME' ||
      fidUpper === 'IT_CARNARO_LIBURNIA' ||
      fidUpper === 'IT_ZARA' ||
      fidUpper === 'HIST_IT_ZARA_ZARA' ||
      fidUpper.startsWith('HR') ||
      resNameLower.includes('croazia') ||
      resNameLower.includes('hrvatska')
    ) {
      return {
        code: step >= 67 ? 'CRO_1990' : 'YUG_CRO_1947',
        title:
          step >= 67
            ? 'Repubblica di Croazia (RSFJ) — Bandiera con Stemma a Corona (21 Dic 1990 · Costituzione di Natale · SAO Krajina)'
            : isSfrjEra
            ? 'Repubblica Socialista di Croazia (SR Hrvatska — SFRJ · Costituzione 7 Apr 1963)'
            : 'Repubblica Popolare di Croazia (NR Hrvatska — FNRJ, adottata il 18 Gen 1947)',
        openTarget: step >= 67 ? 'CRO_1990' : 'YUG_CRO_1947',
      };
    }
    if (
      fidUpper.startsWith('BA') ||
      fidUpper === 'YUG_HIST_BOSNIA' ||
      resNameLower.includes('bosnia') ||
      resNameLower.includes('erzegovina')
    ) {
      return {
        code: 'YUG_BIH_1946',
        title: 'Repubblica Popolare di Bosnia ed Erzegovina (NR BiH — FNRJ, adottata il 31 Dic 1946)',
        openTarget: 'YUG_BIH_1946',
      };
    }
    if (fidUpper.startsWith('MK') || resNameLower.includes('macedonia') || resNameLower.includes('makedonija')) {
      return {
        code: 'YUG_MKD_1946',
        title: 'Repubblica Popolare di Macedonia (NR Makedonija — FNRJ, adottata il 31 Dic 1946)',
        openTarget: 'YUG_MKD_1946',
      };
    }
    if (
      fidUpper.startsWith('ME') ||
      resNameLower.includes('montenegro') ||
      resNameLower.includes('crna gora')
    ) {
      return {
        code: 'YUG_MNE_SRB_1947',
        title: 'Repubblica Popolare del Montenegro (NR Crna Gora — FNRJ, adottata il 31 Dic 1946)',
        openTarget: 'YUG_MNE_SRB_1947',
      };
    }
    if (
      fidUpper.startsWith('RS') ||
      fidUpper.startsWith('XK') ||
      fidUpper === 'YUG_HIST_KOSOVO' ||
      resNameLower.includes('serbia') ||
      resNameLower.includes('srbija') ||
      resNameLower.includes('kosovo') ||
      resNameLower.includes('vojvodin') ||
      resNameLower.includes('beograd')
    ) {
      return {
        code: 'YUG_MNE_SRB_1947',
        title: 'Repubblica Popolare di Serbia (NR Srbija incl. Vojvodina & Kosovo-Metochia — FNRJ, adottata il 17 Gen 1947)',
        openTarget: 'YUG_MNE_SRB_1947',
      };
    }
  }

  if (code === 'ITA') {
    const isAlbGreaterArea =
      fidUpper.startsWith('AL') ||
      fidUpper === 'HIST_XX_ALBANIA' ||
      resNameLower.includes('albani') ||
      resNameLower.includes('tiran') ||
      resNameLower.includes('durr') ||
      resNameLower.includes('vlor') ||
      resNameLower.includes('shkod') ||
      (step >= 8 &&
        (fidUpper.startsWith('XK') ||
          fidUpper === 'MK003' ||
          fidUpper === 'MK006' ||
          resNameLower.includes('kosov') ||
          resNameLower.includes('pristin') ||
          resNameLower.includes('prizren') ||
          resNameLower.includes('tetov') ||
          resNameLower.includes('gostivar') ||
          resNameLower.includes('debar') ||
          resNameLower.includes('dibra') ||
          resNameLower.includes('struga')));
    if (step >= 4 && step <= 12 && isAlbGreaterArea) {
      return {
        code: 'ALB_1939',
        title: "Regno d'Albania in Unione Personale con l'Italia — Aquila Bicipite con Fasci Littori (1939–1943)",
        openTarget: 'ALB_1939',
      };
    }

    const isMontenegro =
      fidUpper === 'ME' ||
      fidUpper.startsWith('ME') ||
      fidUpper === 'MNE' ||
      fidUpper === 'HIST_XX_MONTENEGRO' ||
      resNameLower.includes('montenegro') ||
      resNameLower.includes('crna gora') ||
      resNameLower.includes('cettigne') ||
      resNameLower.includes('podgorica');
    if (step >= 8 && step <= 12 && isMontenegro) {
      return {
        code: 'MNE_1941',
        title: 'Governatorato del Montenegro — Tricolore Nazionale Montenegrino sotto Protettorato Italiano (1941–1943)',
        openTarget: 'MNE_1941',
      };
    }
  }

  if (code === 'GER') {
    const isAlbGermanArea =
      fidUpper.startsWith('AL') ||
      fidUpper === 'HIST_XX_ALBANIA' ||
      fidUpper.startsWith('XK') ||
      fidUpper === 'MK003' ||
      fidUpper === 'MK006' ||
      resNameLower.includes('albani') ||
      resNameLower.includes('tiran') ||
      resNameLower.includes('kosov') ||
      resNameLower.includes('pristin') ||
      resNameLower.includes('prizren') ||
      resNameLower.includes('tetov') ||
      resNameLower.includes('dibra');
    if (step >= 13 && step <= 15 && isAlbGermanArea) {
      return {
        code: 'ALB_1943',
        title: "Regno d'Albania sotto Occupazione Tedesca & Alto Consiglio di Reggenza (Set 1943–Nov 1944)",
        openTarget: 'ALB_1943',
      };
    }

    const isMontenegro =
      fidUpper === 'ME' ||
      fidUpper.startsWith('ME') ||
      fidUpper === 'MNE' ||
      fidUpper === 'HIST_XX_MONTENEGRO' ||
      resNameLower.includes('montenegro') ||
      resNameLower.includes('crna gora') ||
      resNameLower.includes('cettigne');
    if (step >= 13 && step <= 15 && isMontenegro) {
      return {
        code: 'MNE_1941',
        title: 'Montenegro sotto Occupazione Militare Tedesca — Tricolore Montenegrino (1943–1944)',
        openTarget: 'MNE_1941',
      };
    }

    const isBanat =
      fidUpper === 'RS122' ||
      fidUpper === 'RS124' ||
      fidUpper === 'RS126' ||
      resNameLower.includes('banat') ||
      resNameLower.includes('pancevo') ||
      resNameLower.includes('zrenjanin') ||
      resNameLower.includes('kikinda');
    const isSerbiaNedic =
      !isBanat &&
      (fidUpper.startsWith('RS') ||
        fidUpper === 'HIST_XX_SERBIA' ||
        resNameLower.includes('serbien') ||
        resNameLower.includes('beograd') ||
        resNameLower.includes('belgrad') ||
        resNameLower.includes('serbia'));
    if (step >= 9 && step <= 15 && isSerbiaNedic) {
      return {
        code: 'SER_1941',
        title: 'Governo di Salvezza Nazionale della Serbia (Milan Nedić, 29 Ago 1941 – Ott 1944)',
        openTarget: 'SER_1941',
      };
    }
    if (step >= 2 && step <= 17) {
      return {
        code: 'GER_WAR',
        title: 'Wehrmacht & Kriegsmarine — Reichskriegsflagge (Bandiera di Guerra del Reich, 1938–1945)',
        openTarget: 'GER_WAR',
      };
    }
  }

  if (
    code === 'OZAK' &&
    step >= 13 &&
    step <= 17 &&
    (fidUpper === 'SI041' ||
      fidUpper === 'SI037' ||
      fidUpper === 'SI038' ||
      resNameLower.includes('lubiana') ||
      resNameLower.includes('laibach') ||
      resNameLower.includes('ljubljan'))
  ) {
    return {
      code: 'SLO_LAIBACH_1943',
      title: 'Provincia di Lubiana — Provinz Laibach / Slovensko Domobranstvo (OZAK, 1943–1945)',
      openTarget: 'SLO_LAIBACH_1943',
    };
  }

  if (
    step >= 56 &&
    step <= 65 &&
    code === 'AFG'
  ) {
    return {
      code: 'SOV',
      title:
        step >= 65
          ? 'Armata Rossa URSS (~50% residuo 40ª Armata · Fase 1 Accordi di Ginevra 1988 · Ritiro Finale 15 Feb 1989)'
          : 'Intervento Militare Diretto dell’Unione Sovietica in Afghanistan (24–27 Dicembre 1979 · Operazione Storm-333)',
      openTarget: 'SOV',
    };
  }

  if (
    step >= 56 &&
    step <= 65 &&
    code === 'CAM'
  ) {
    return {
      code: 'VIE_1955',
      title:
        step >= 65
          ? 'Presidio Militare del Vietnam in Kampuchea — Riduzione Parziale 1988 (Ritiro Completo solo Set 1989)'
          : 'Presidio Militare Permanente del Vietnam nella Repubblica Popolare di Kampuchea (dal 7 Gen 1979)',
      openTarget: 'VIE_1955',
    };
  }

  if (code === 'TRNC' && step >= 60) {
    return {
      code: 'TUR',
      title:
        step >= 61
          ? 'Repubblica di Turchia — Riconoscimento Esclusivo & Tutela Militare della TRNC (Ris. ONU 550 · Bandiera Bianca TRNC_1984 dal 7 Mar 1984)'
          : 'Repubblica di Turchia — Riconoscimento Esclusivo & Tutela Militare della TRNC (Ris. ONU 541 · Pre-Mar 1984)',
      openTarget: 'TUR',
    };
  }

  return null;
}



/**

 * React Component for rendering historical flags

 */

export const CountryFlag: React.FC<{

  owner: string;

  step?: number;

  className?: string;

  style?: React.CSSProperties;

}> = ({ owner, step = 0, className = 'w-full h-full', style }) => {

  useSyncExternalStore(subscribeFlagHydration, getFlagHydrationVersion, getFlagHydrationVersion);

  const svgHtml = getCountryFlagSvg(owner, step);

  return (

    <div

      className={`inline-flex items-center justify-center overflow-hidden flex-none ${className}`}

      style={style}

      dangerouslySetInnerHTML={{ __html: svgHtml }}

    />

  );

};

