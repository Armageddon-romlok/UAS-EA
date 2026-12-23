import overviewJson from './overview.json';
import businessJson from './business.json';
import dataArchJson from './dataArchitecture.json';
import applicationsJson from './applications.json';
import technologyJson from './technology.json';
import gapRoadmapJson from './gapRoadmap.json';
import referencesJson from './references.json';
import type {
  OverviewData,
  BusinessData,
  DataArchitectureData,
  ApplicationArchitectureData,
  TechnologyArchitectureData,
  GapRoadmapData,
  ReferencesData,
} from '../types/ea';

export const overviewData = overviewJson as OverviewData;
export const businessData = businessJson as BusinessData;
export const dataArchitectureData = dataArchJson as DataArchitectureData;
export const applicationArchitectureData = applicationsJson as ApplicationArchitectureData;
export const technologyArchitectureData = technologyJson as TechnologyArchitectureData;
export const gapRoadmapData = gapRoadmapJson as GapRoadmapData;
export const referencesData = referencesJson as ReferencesData;
