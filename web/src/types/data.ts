export type LayerKey =
  | 'country'
  | 'city_hub'
  | 'robot_oem'
  | 'deployment'
  | 'stock'
  | 'supply_chain'
  | 'institution'
  | 'opensource'
  | 'investment'
  | 'policy'
  | 'company';

export type ChoroplethMetric = 'activity' | 'papers' | 'funding' | 'robots' | 'stocks' | 'deployments';

export type ViewTab =
  | 'map'
  | 'robots'
  | 'research'
  | 'opensource'
  | 'capital'
  | 'news'
  | 'history'
  | 'roadmap'
  | 'ontology'
  | 'media'
  | 'docs';

export interface CountryRecord {
  country_code: string;
  iso3: string;
  name_en: string;
  native_name?: string;
  region: string;
  lat: number;
  lng: number;
  market_tier: string;
  policy_maturity: string;
  flagship_initiatives: string[];
  humanoid_works_2020_2026: number;
  locomotion_works_2020_2026: number;
  manipulation_works_2020_2026: number;
  vla_works_2020_2026?: number;
  robotics_works_2020_2026?: number;
  mapped_institutions_count: number;
  tracked_robots_count: number;
  tracked_companies_count: number;
  tracked_supply_chain_count?: number;
  tracked_opensource_count: number;
  tracked_policies_count: number;
  tracked_funding_rounds_count: number;
  tracked_funding_usd_m: number;
  as_of_date: string;
}

export interface CompanyRecord {
  id: string;
  name: string;
  native_name: string | null;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  founded_year: number | null;
  company_type: string;
  listing_status: string;
  ticker: string | null;
  stage: string;
  flagship_robots: string[];
  robot_ids: string[];
  tracked_funding_usd_m: number | null;
  latest_valuation_usd_m: number | null;
  commercial_partners: string[];
  target_sectors: string[];
  core_technology: string;
  summary_en: string;
  summary_ko: string;
  official_url: string;
  opensource_repos_count: number;
}

export interface RobotRecord {
  id: string;
  name: string;
  company: string;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  form_factor: string;
  dof: number | null;
  height_cm: number | null;
  weight_kg: number | null;
  payload_kg: number | null;
  estimated_price_usd: string | null;
  price_usd_min?: number | null;
  price_usd_max?: number | null;
  price_type?: string;
  commercialization_stage: string;
  official_url: string;
  image_url?: string;
  image_source?: string;
  image_credit?: string;
  video_url?: string;
  notes?: string;
  release_year?: number;
  actuator_type?: string;
  compute_cpu?: string | null;
  compute_gpu_soc?: string | null;
  ai_tops?: number | null;
  compute_family?: string;
  battery_spec?: string | null;
  sensors?: string[];
  hand_dof?: string | null;
}

export interface SupplyChainRecord {
  id: string;
  company: string;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  category: string;
  tier: string;
  flagship_products: string[];
  used_by: string[];
  official_url: string;
  notes?: string;
}

export interface TrendYearPoint {
  year: number;
  humanoid: number;
  locomotion: number;
  manipulation: number;
  vla: number;
  robotics?: number;
}

export interface ResearchTrackMeta {
  label: string;
  scope: string;
  query: string;
  country_window: string;
}

export interface TrendsDataset {
  as_of_date: string;
  source: string;
  methodology?: {
    provider: string;
    counting_rule: string;
    tracks: Record<string, ResearchTrackMeta>;
  };
  totals: {
    humanoid: number;
    locomotion: number;
    manipulation: number;
    vla: number;
    robotics?: number;
  };
  yearly: TrendYearPoint[];
}

export interface InstitutionRecord {
  openalex_id: string;
  ror: string | null;
  name: string;
  country_code: string;
  city: string;
  country_name?: string;
  lat: number;
  lng: number;
  type: string;
  humanoid_works_2020_2026: number;
  locomotion_works_2020_2026: number;
  manipulation_works_2020_2026?: number;
  vla_works_2020_2026?: number;
  robotics_works_2020_2026?: number;
  total_works_count: number;
  total_cited_by_count: number;
  notable_labs: string[];
  notable_researchers: string[];
  homepage_url: string | null;
}

export interface PaperRecord {
  id: string;
  title: string;
  year: number | null;
  published_date: string | null;
  citations: number | null;
  url: string;
  doi: string | null;
  arxiv_id: string | null;
  category: string;
  venue?: string | null;
  venue_group?: string;
  authors: string[];
  institution_ids: string[];
  country_codes: string[];
  source: 'curated_landmark' | 'openalex' | 'openreview' | 'crossref' | 'arxiv' | string;
  github_urls?: string[];
  linked_repo_ids?: string[];
}

export interface OpenSourceRecord {
  id: string;
  name: string;
  repo_url: string;
  category: string;
  license: string;
  org: string;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  language: string;
  platforms: string[];
  summary: string;
  stars?: number;
  forks?: number;
  pushed_at?: string;
  topics?: string[];
  paper_urls?: string[];
  linked_paper_ids?: string[];
  related_repo_ids?: string[];
  tech_stack?: string[];
  sw_layer?: string;
}

export interface SoftwareStackLayer {
  id: string;
  code: string;
  name_en: string;
  name_ko: string;
  purpose_en: string;
  purpose_ko: string;
  core_technologies: string[];
  key_standards: string[];
  representative_repo_ids: string[];
  repo_count: number;
  total_stars: number;
}

export interface TechTagCount {
  tag: string;
  count: number;
  total_stars: number;
}

export interface SoftwareStackDataset {
  as_of_date: string;
  total_repos: number;
  tech_counts: TechTagCount[];
  layers: SoftwareStackLayer[];
}

export interface OssGraphNode {
  id: string;
  name: string;
  org: string;
  category: string;
  country_code: string;
  stars: number;
  degree: number;
  linked_paper_count: number;
  repo_url: string;
  x: number;
  y: number;
}

export interface OssGraphEdge {
  source: string;
  target: string;
  relation: 'builds_on' | 'same_ecosystem' | 'shared_paper' | 'shared_platform' | string;
  label: string;
  weight: number;
}

export interface OssGraphDataset {
  as_of_date: string;
  width: number;
  height: number;
  stats: {
    total_nodes: number;
    total_edges: number;
    edges_by_relation: Record<string, number>;
    repos_with_papers: number;
    papers_with_github: number;
    bidirectional_pairs: number;
  };
  nodes: OssGraphNode[];
  edges: OssGraphEdge[];
}

export interface InvestmentRecord {
  id: string;
  entity: string;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  round_type: string;
  amount_usd_m: number | null;
  valuation_usd_m: number | null;
  date: string;
  lead_investors: string[];
  source_url: string;
  source_name?: string;
}

export interface PolicyRecord {
  id: string;
  title: string;
  country_code: string;
  lat: number;
  lng: number;
  policy_type: string;
  year: number;
  status: string;
  summary: string;
  source_url: string;
  source_name?: string;
}

export interface NewsRecord {
  id: string;
  title: string;
  url: string;
  source_name: string;
  source_domain: string;
  published_at: string;
  language: string;
  category: string;
  country_code: string;
  summary: string;
  feed_type: 'direct_rss' | 'news_aggregator' | string;
  image_url?: string;
  image_source?: string;
}

export interface MediaChannelRecord {
  id: string;
  name: string;
  platform: string;
  category: string;
  country_code: string;
  city?: string;
  lat?: number;
  lng?: number;
  language: string;
  url: string;
  notes: string;
}

export interface GlossaryRecord {
  id: string;
  i18n_key: string;
  term_en: string;
  term_ko: string;
  category: string;
  is_standard_iso: boolean;
  iso_ref: string | null;
  regional_note?: string;
  definition_en: string;
  definition_ko: string;
  related_terms: string[];
}

export interface LocaleMeta {
  code: string;
  name_en: string;
  name_native: string;
  script: string;
  dir: 'ltr' | 'rtl';
  region: string;
  fallback: string;
}

export interface LocalesFile {
  default_locale: string;
  rtl_locales: string[];
  total_locales: number;
  locales: LocaleMeta[];
}

export interface Glossary30LangFile {
  locale_count: number;
  locales: string[];
  ui_labels: Record<string, Record<string, string>>;
  terms: Record<string, Record<string, string>>;
}

export interface UiMessages30LangFile {
  locale_count: number;
  key_count: number;
  locales: string[];
  messages: Record<string, Record<string, string>>;
}

export interface DocManifestEntry {
  filename: string;
  title: string;
  title_key?: string;
  available_locales?: string[];
  size_bytes: number;
}

export interface SelectedEntity {
  layer: LayerKey;
  id: string;
  lat: number;
  lng: number;
  country_code: string;
}

export interface GeoJsonPointFeature {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
  properties: Record<string, any>;
}

export interface GeoJsonFC {
  type: 'FeatureCollection';
  features: GeoJsonPointFeature[];
}

export interface StockRecord {
  id: string;
  ticker: string;
  company: string;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  exchange: string;
  currency: string;
  sector:
    | 'humanoid_oem'
    | 'actuators_bom'
    | 'ai_compute'
    | 'sensors_lidar'
    | 'battery_power'
    | 'industrial_robotics'
    | 'robotics_etf'
    | string;
  humanoid_role: string;
  price: number;
  return_1y_pct: number | null;
  high_52w: number | null;
  low_52w: number | null;
  sparkline_1y: number[];
  price_as_of: string;
  yahoo_url: string;
  source_name: string;
}

export interface TimelineEra {
  id: string;
  start_year: number;
  end_year: number;
  title_en: string;
  title_ko: string;
  summary_en: string;
  summary_ko: string;
}

export interface TimelineEvent {
  id: string;
  year: number;
  era_id: string;
  category: 'robot' | 'research' | 'company' | 'policy' | 'capital' | string;
  impact: 'landmark' | 'major' | 'minor' | string;
  country_code: string;
  city: string;
  lat: number;
  lng: number;
  entity_name: string;
  title_en: string;
  title_ko: string;
  summary_en: string;
  summary_ko: string;
  source_url: string;
}

export interface TimelineCountryStat {
  events: number;
  cumulative_events: number;
  robots: number;
  cumulative_robots: number;
  companies: number;
  cumulative_companies: number;
  funding_usd_m: number;
  cumulative_funding_usd_m: number;
}

export interface TimelineYearSnapshot {
  year: number;
  era_id: string;
  events_count: number;
  cumulative_events: number;
  robots_released: number;
  cumulative_robots: number;
  companies_founded: number;
  cumulative_companies: number;
  policies_enacted: number;
  cumulative_policies: number;
  funding_usd_m: number;
  cumulative_funding_usd_m: number;
  humanoid_papers: number;
  vla_papers: number;
  by_country: Record<string, TimelineCountryStat>;
}

export interface TimelineDataset {
  as_of_date: string;
  min_year: number;
  max_year: number;
  eras: TimelineEra[];
  events: TimelineEvent[];
  yearly_snapshots: TimelineYearSnapshot[];
}

export interface DeploymentRecord {
  id: string;
  customer: string;
  sector: string;
  robot_id: string;
  robot_name: string;
  oem: string;
  site_name: string;
  city: string;
  country_code: string;
  lat: number;
  lng: number;
  status: string;
  start_year: number;
  task_summary: string;
  verified_metrics: string;
  source_url: string;
  source_name: string;
}

export interface OntologyAbstractClass {
  id: string;
  parent: string;
  label_en: string;
  label_ko: string;
}

export interface OntologyClassDef {
  id: string;
  parent: string;
  label_en: string;
  label_ko: string;
  description_en: string;
  description_ko: string;
  color: string;
  uri: string;
  schema_mapping: string;
  count: number;
  sample_ids: string[];
}

export interface OntologyPredicateDef {
  id: string;
  domain: string[];
  range: string[];
  label_en: string;
  label_ko: string;
  inverse_en: string;
  inverse_ko: string;
  description_en: string;
  description_ko: string;
  color: string;
  geo: boolean;
  count: number;
}

export interface OntologyNode {
  id: string;
  cls: string;
  label: string;
  label_ko?: string;
  subtitle?: string;
  country_code?: string;
  lat?: number;
  lng?: number;
  url?: string;
  uri: string;
  degree: number;
  metrics?: Record<string, string | number>;
  map_layer?: LayerKey;
  raw_id?: string;
  external_id?: string;
}

export interface OntologyEdge {
  s: string;
  p: string;
  t: string;
  note?: string;
}

export interface OntologyPreset {
  id: string;
  focus_id: string;
  label_en: string;
  label_ko: string;
  description_en: string;
  description_ko: string;
}

export interface OntologyDataset {
  as_of_date: string;
  version: string;
  namespaces: Record<string, string>;
  schema: {
    abstract_classes: OntologyAbstractClass[];
    classes: OntologyClassDef[];
    predicates: OntologyPredicateDef[];
  };
  stats: {
    total_classes: number;
    total_predicates: number;
    total_nodes: number;
    total_edges: number;
    cross_dataset_edges: number;
    full_ttl_nodes: number;
    full_ttl_edges: number;
    full_ttl_triples: number;
    resolution_metrics: Record<string, string | number>;
  };
  presets: OntologyPreset[];
  nodes: OntologyNode[];
  edges: OntologyEdge[];
}

export interface HumanoidDatasetBundle {
  countries: CountryRecord[];
  companies: CompanyRecord[];
  robots: RobotRecord[];
  supplyChain: SupplyChainRecord[];
  institutions: InstitutionRecord[];
  papers: PaperRecord[];
  trends: TrendsDataset;
  timeline: TimelineDataset;
  opensource: OpenSourceRecord[];
  ossGraph: OssGraphDataset;
  softwareStack: SoftwareStackDataset;
  investments: InvestmentRecord[];
  policies: PolicyRecord[];
  deployments: DeploymentRecord[];
  stocks: StockRecord[];
  media: MediaChannelRecord[];
  news: NewsRecord[];
  glossary: GlossaryRecord[];
  ontology: OntologyDataset;
  allLayersGeo: GeoJsonFC;
  localesFile: LocalesFile;
  glossary30: Glossary30LangFile;
  uiMessages30: UiMessages30LangFile;
  docsManifest: DocManifestEntry[];
}

export const LAYER_META: Record<
  LayerKey,
  { color: string; labelKey: string; fallbackLabel: string }
> = {
  country: {
    color: '#1D4ED8',
    labelKey: 'layer_countries',
    fallbackLabel: 'Countries',
  },
  city_hub: {
    color: '#1967D2',
    labelKey: 'layer_cities',
    fallbackLabel: 'Active cities',
  },
  robot_oem: {
    color: '#C2410C',
    labelKey: 'layer_robots',
    fallbackLabel: 'Robots',
  },
  supply_chain: {
    color: '#15803D',
    labelKey: 'layer_supply_chain',
    fallbackLabel: 'Supply chain',
  },
  institution: {
    color: '#0F766E',
    labelKey: 'layer_institutions',
    fallbackLabel: 'Universities',
  },
  opensource: {
    color: '#B45309',
    labelKey: 'layer_opensource',
    fallbackLabel: 'Open source',
  },
  investment: {
    color: '#BE123C',
    labelKey: 'layer_investments',
    fallbackLabel: 'Investments',
  },
  policy: {
    color: '#4338CA',
    labelKey: 'layer_policies',
    fallbackLabel: 'Policies',
  },
  stock: {
    color: '#059669',
    labelKey: 'layer_stocks',
    fallbackLabel: 'Public stocks',
  },
  deployment: {
    color: '#9333EA',
    labelKey: 'layer_deployments',
    fallbackLabel: 'Factory deployments',
  },
  company: {
    color: '#0284C7',
    labelKey: 'layer_companies',
    fallbackLabel: 'Companies',
  },
};
