export type SectionId =
  | 'overview'
  | 'business'
  | 'data'
  | 'application'
  | 'technology'
  | 'gap-roadmap'
  | 'references';

export type OpdFunction = 'Layanan Publik' | 'Perencanaan' | 'Pengawasan';

export type IntegrationStatus = 'Terintegrasi' | 'Parsial' | 'Belum Terintegrasi';

export type GapDomain = 'Bisnis' | 'Data' | 'Aplikasi' | 'Teknologi';

export type PriorityLevel = 'Tinggi' | 'Sedang' | 'Rendah';

export interface OverviewData {
  organization: string;
  region: string;
  title: string;
  subtitle: string;
  academicTag: string;
  badges: string[];
  disclaimer: string;
  kpis: {
    id: string;
    label: string;
    value: string;
    subtext: string;
    accent: 'blue' | 'indigo' | 'emerald' | 'amber';
  }[];
  vision: {
    statement: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  scope: {
    summary: string;
    items: string[];
  };
  frameworkAlignment: {
    togafPhase: string;
    spbeDomain: string;
    deliverable: string;
    status: string;
  }[];
}

export interface ValueChainProcess {
  id: string;
  code: string;
  name: string;
  group: 'primary' | 'supporting';
  ownerOpdId: string;
  ownerOpdName: string;
  summary: string;
  inputs: string[];
  outputs: string[];
  slaTarget: string;
  asIsChallenge: string;
  toBeImprovement: string;
  relatedApps: string[];
  relatedData: string[];
}

export interface OpdItem {
  id: string;
  shortName: string;
  fullName: string;
  roleLabel: string;
  functions: OpdFunction[];
  primaryFunction: OpdFunction;
  mandate: string;
  coreProcesses: string[];
  managedData: string[];
  keyApplications: string[];
  spbeRole: string;
}

export interface BusinessData {
  sectionSummary: string;
  valueChain: ValueChainProcess[];
  opds: OpdItem[];
}

export interface MasterDataDomain {
  id: string;
  code: string;
  name: string;
  shortName: string;
  stewardOpd: string;
  isSingleSourceOfTruth?: boolean;
  keyIdentifier: string;
  status: IntegrationStatus;
  description: string;
  sharedEntities: string[];
  consumingOpds: string[];
  standards: string;
}

export interface DataFlowLink {
  id: string;
  from: string;
  to: string;
  label: string;
  protocol: string;
}

export interface DataCatalogItem {
  id: string;
  entityName: string;
  domainId: string;
  domainName: string;
  ownerOpd: string;
  sourceSystem: string;
  format: string;
  updateFrequency: string;
  integrationStatus: IntegrationStatus;
  sensitivity: 'Publik' | 'Terbatas' | 'Rahasia/Pribadi';
  description: string;
  keyAttributes: string[];
  consumers: string[];
}

export interface DataArchitectureData {
  sectionSummary: string;
  hubName: string;
  hubSubtitle: string;
  masterDomains: MasterDataDomain[];
  integrationFlows: DataFlowLink[];
  catalog: DataCatalogItem[];
}

export interface ApplicationItem {
  id: string;
  code: string;
  category: string;
  businessDomain: string;
  ownerOpd: string;
  asIs: {
    name: string;
    legacyCount: number;
    status: 'Silo' | 'Parsial' | 'Manual / Semi-Digital';
    integrationMode: string;
    description: string;
    painPoints: string[];
  };
  toBe: {
    name: string;
    status: 'Terintegrasi SPLP' | 'Aplikasi Umum Nasional' | 'Platform Inti';
    integrationMode: string;
    description: string;
    capabilities: string[];
    connectedTo: string[];
  };
}

export interface ApplicationArchitectureData {
  sectionSummary: string;
  comparisonMetrics: {
    label: string;
    asIsValue: string;
    toBeValue: string;
    deltaLabel: string;
  }[];
  categories: string[];
  applications: ApplicationItem[];
}

export interface TechComponent {
  id: string;
  name: string;
  tag: string;
  shortDesc: string;
  asIsState: string;
  toBeTarget: string;
  standards: string[];
  owner: string;
  criticality: 'Kritis' | 'Tinggi' | 'Menengah';
}

export interface TechLayer {
  id: string;
  order: number;
  name: string;
  subtitle: string;
  accent: 'blue' | 'cyan' | 'indigo' | 'emerald' | 'amber';
  isCrossCutting?: boolean;
  components: TechComponent[];
}

export interface TechnologyArchitectureData {
  sectionSummary: string;
  layers: TechLayer[];
}

export interface GapItem {
  id: string;
  domain: GapDomain;
  component: string;
  asIs: string;
  toBe: string;
  gap: string;
  priority: PriorityLevel;
  roadmapPhaseId: string;
  roadmapPhaseLabel: string;
  recommendation: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  period: string;
  leadOpd: string;
  deliverable: string;
  linkedGaps: string[];
  kpiTarget: string;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  name: string;
  horizon: string;
  years: string;
  theme: string;
  summary: string;
  milestones: RoadmapMilestone[];
}

export interface GapRoadmapData {
  sectionSummary: string;
  gaps: GapItem[];
  roadmap: RoadmapPhase[];
}

export interface ReferenceItem {
  id: string;
  category: 'Regulasi Pemerintah' | 'Framework & Literatur' | 'Dokumen Resmi Daerah';
  title: string;
  publisher: string;
  year: string;
  url?: string;
  description: string;
  verificationRequired?: boolean;
  verificationNote?: string;
}

export interface ReferencesData {
  sectionSummary: string;
  methodologyNote: string;
  items: ReferenceItem[];
}

export interface DetailDrawerPayload {
  badge: string;
  badgeColor?: 'blue' | 'emerald' | 'amber' | 'indigo' | 'slate' | 'rose' | 'cyan';
  title: string;
  subtitle?: string;
  description: string;
  meta?: { label: string; value: string }[];
  sections?: {
    title: string;
    items: string[];
    tone?: 'default' | 'emerald' | 'amber' | 'blue';
  }[];
  tags?: string[];
}
