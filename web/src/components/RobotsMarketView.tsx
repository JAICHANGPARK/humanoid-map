import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search } from 'lucide-react';
import type { CompanyRecord, DeploymentRecord, RobotRecord, SupplyChainRecord } from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { extractDomain } from '../utils/urlMeta';
import { RobotVisual } from './RobotVisual';
import { DonutChart, ScatterPlotChart, StackedColumnChart } from './Charts';

interface RobotsMarketViewProps {
  companies: CompanyRecord[];
  robots: RobotRecord[];
  supplyChain: SupplyChainRecord[];
  deployments: DeploymentRecord[];
  locale: string;
  formatUSD: (m: number | null) => string;
  onLocateCompany: (company: CompanyRecord) => void;
  onLocate: (robot: RobotRecord) => void;
  onLocateDeployment?: (d: DeploymentRecord) => void;
  onLocateSupplyChain: (s: SupplyChainRecord) => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
}

const COMPANY_TYPE_LABEL: Record<string, string> = {
  startup: 'Startup',
  public_oem: 'Public OEM',
  automotive_oem: 'Automotive OEM',
  industrial_oem: 'Industrial OEM',
  physical_ai: 'Physical AI',
  national_center: 'National Center',
};

const FORECASTS = [
  { id: '2025-26', label: '2025–26', fullLabel: 'TrendForce (2025–2026)', value: 1, display: '$1B', note: '50k to 90k early shipments', visual: 18, color: '#1D4ED8' },
  { id: '2035-base', label: '2035 Base', fullLabel: 'Goldman Sachs base (2035)', value: 38, display: '$38B', note: '1.4M annual units', visual: 48, color: '#0F766E' },
  { id: '2035-bull', label: '2035 Bull', fullLabel: 'Goldman Sachs optimistic (2035)', value: 205, display: '$205B', note: 'Broader industrial and care adoption', visual: 72, color: '#C2410C' },
  { id: '2050', label: '2050', fullLabel: 'Morgan Stanley (2050)', value: 5000, display: '$5T', note: 'About 1B active units globally', visual: 100, color: '#BE123C' },
];

const BOM_META = [
  { id: 'actuators', key: 'bom_actuators', fallback: 'Actuators & screws', value: 55, color: '#1D4ED8' },
  { id: 'hands', key: 'bom_hands', fallback: 'Hands & tactile', value: 18, color: '#0F766E' },
  { id: 'compute', key: 'bom_compute', fallback: 'Compute, sensors, battery', value: 17, color: '#C2410C' },
  { id: 'structure', key: 'bom_structure', fallback: 'Structure & assembly', value: 10, color: '#5C6778' },
];

const STAGE_COLOR: Record<string, string> = {
  commercial: '#0F766E',
  pilot: '#B45309',
  rd: '#1D4ED8',
  historical: '#5C6778',
};

const PRICE_TYPE_META: Record<string, { label: string; color: string }> = {
  msrp: { label: 'MSRP', color: '#0F766E' },
  preorder: { label: 'Pre-order', color: '#1D4ED8' },
  target: { label: 'Target', color: '#6D28D9' },
  quote_est: { label: 'Est. / Quote', color: '#C2410C' },
  raas: { label: 'RaaS', color: '#B45309' },
  bom: { label: 'BOM', color: '#0284C7' },
  enterprise_undisclosed: { label: 'Enterprise', color: '#64748B' },
  rd_not_for_sale: { label: 'R&D', color: '#64748B' },
};

const COMPUTE_FAMILY_ORDER = [
  'nvidia_thor',
  'nvidia_orin',
  'nvidia_rtx',
  'custom_asic',
  'x86_gpu',
  'arm_embedded',
  'undisclosed',
] as const;

const COMPUTE_FAMILY_META: Record<string, { label: string; color: string }> = {
  nvidia_thor: { label: 'NVIDIA Jetson / IGX Thor', color: '#76B900' },
  nvidia_orin: { label: 'NVIDIA Jetson Orin', color: '#0F766E' },
  nvidia_rtx: { label: 'NVIDIA RTX / Discrete GPU', color: '#1D4ED8' },
  custom_asic: { label: 'Custom ASIC / NPU', color: '#6D28D9' },
  x86_gpu: { label: 'x86 / RT Linux PC', color: '#C2410C' },
  arm_embedded: { label: 'ARM / Embedded SoC', color: '#B45309' },
  undisclosed: { label: 'Undisclosed', color: '#64748B' },
};

function formatAiCompute(tops: number, family?: string): string {
  const unit = family === 'nvidia_thor' ? 'TFLOPS' : 'TOPS';
  return `${tops.toLocaleString('en-US')} ${unit}`;
}

const PRICE_COMPARE_IDS = [
  'noetix-n2',
  'unitree-r1',
  'engineai-pm01',
  'unitree-g1',
  '1x-neo',
  'tesla-optimus',
  'agibot-x2',
  'unitree-h2',
  'kepler-forerunner',
  'tiangong',
  'agibot-a2',
  'robotis-ai-worker',
  'neura-4ne1',
  'pollen-reachy2',
  'rainbow-rby1',
  'galbot-g1',
  'fourier-gr2',
  'ea-ameca',
];

const DONUT_PALETTE = ['#1D4ED8', '#0F766E', '#C2410C', '#6D28D9', '#B45309', '#BE123C', '#0284C7', '#5C6778'];

function stageDotColor(stage: string): string {
  if (stage === 'commercial') return '#0F766E';
  if (stage === 'pilot') return '#B45309';
  if (stage === 'historical') return '#1D4ED8';
  return '#5C6778';
}

export function RobotsMarketView({
  companies,
  robots,
  supplyChain,
  deployments,
  locale,
  formatUSD,
  onLocateCompany,
  onLocate,
  onLocateDeployment,
  onLocateSupplyChain,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
}: RobotsMarketViewProps) {
  const isKo = locale.startsWith('ko');
  const [compCountry, setCompCountry] = useState('ALL');
  const [compType, setCompType] = useState('ALL');
  const [compQuery, setCompQuery] = useState('');
  const [compSort, setCompSort] = useState<'funding' | 'models' | 'founded' | 'name'>('funding');
  const [compLimit, setCompLimit] = useState(24);

  const [query, setQuery] = useState('');
  const [formFactor, setFormFactor] = useState('ALL');
  const [stage, setStage] = useState('ALL');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [computeFamily, setComputeFamily] = useState('ALL');
  const [priceTier, setPriceTier] = useState<'ALL' | 'under_15k' | '15k_50k' | '50k_100k' | 'over_100k' | 'priced_only'>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'dof' | 'payload' | 'year' | 'price_asc' | 'price_desc' | 'tops'>('name');
  const [robotLimit, setRobotLimit] = useState(50);

  const [scQuery, setScQuery] = useState('');
  const [scCategory, setScCategory] = useState('ALL');
  const [scCountry, setScCountry] = useState('ALL');
  const [scLimit, setScLimit] = useState(40);

  const [deploySector, setDeploySector] = useState('ALL');
  const deploySectors = useMemo(
    () => Array.from(new Set(deployments.map((d) => d.sector))).sort(),
    [deployments]
  );
  const filteredDeployments = useMemo(
    () => deployments.filter((d) => deploySector === 'ALL' || d.sector === deploySector),
    [deployments, deploySector]
  );

  const [scatterMode, setScatterMode] = useState<'dof_payload' | 'height_weight'>('dof_payload');
  const [distMode, setDistMode] = useState<'stage' | 'form' | 'supply'>('stage');

  const scatterPoints = useMemo(() => {
    return robots
      .filter((r) =>
        scatterMode === 'dof_payload'
          ? typeof r.dof === 'number' && typeof r.payload_kg === 'number' && r.dof > 0 && r.payload_kg >= 0
          : typeof r.height_cm === 'number' && typeof r.weight_kg === 'number' && r.height_cm > 0 && r.weight_kg > 0
      )
      .map((r) => ({
        id: r.id,
        label: r.name,
        sublabel: `${r.company} · ${countryName(r.country_code)}`,
        x: scatterMode === 'dof_payload' ? (r.dof as number) : (r.height_cm as number),
        y: scatterMode === 'dof_payload' ? (r.payload_kg as number) : (r.weight_kg as number),
        color: STAGE_COLOR[r.commercialization_stage] || '#5C6778',
        group: r.commercialization_stage,
        meta: r.estimated_price_usd ? `${t('price', 'Price')}: ${r.estimated_price_usd}` : stageLabel(r.commercialization_stage),
      }));
  }, [robots, scatterMode, countryName, stageLabel, t]);

  const distributionDonut = useMemo(() => {
    const counts = new Map<string, number>();
    if (distMode === 'stage') {
      for (const r of robots) counts.set(r.commercialization_stage, (counts.get(r.commercialization_stage) || 0) + 1);
      return [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => ({ id: k, label: stageLabel(k), value: v, color: STAGE_COLOR[k] || '#5C6778' }));
    }
    if (distMode === 'form') {
      for (const r of robots) counts.set(r.form_factor, (counts.get(r.form_factor) || 0) + 1);
      return [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v], i) => ({ id: k, label: formFactorLabel(k), value: v, color: DONUT_PALETTE[i % DONUT_PALETTE.length] }));
    }
    for (const s of supplyChain) counts.set(s.category, (counts.get(s.category) || 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([k, v], i) => ({ id: k, label: k.replaceAll('_', ' '), value: v, color: DONUT_PALETTE[i % DONUT_PALETTE.length] }));
  }, [robots, supplyChain, distMode, stageLabel, formFactorLabel]);

  const topRobotCountries = useMemo(() => {
    const map = new Map<string, { commercial: number; pilot: number; rd: number; historical: number; total: number }>();
    for (const r of robots) {
      const entry = map.get(r.country_code) || { commercial: 0, pilot: 0, rd: 0, historical: 0, total: 0 };
      if (r.commercialization_stage === 'commercial') entry.commercial += 1;
      else if (r.commercialization_stage === 'pilot') entry.pilot += 1;
      else if (r.commercialization_stage === 'historical') entry.historical += 1;
      else entry.rd += 1;
      entry.total += 1;
      map.set(r.country_code, entry);
    }
    return [...map.entries()].sort((a, b) => b[1].total - a[1].total).slice(0, 10);
  }, [robots]);

  const robotsByReleaseYear = useMemo(() => {
    const map = new Map<string, { bipedal: number; wheeled: number; upper: number; other: number }>();
    for (const r of robots) {
      if (!r.release_year || r.release_year < 2015 || r.release_year > 2026) continue;
      const yr = String(r.release_year);
      const row = map.get(yr) || { bipedal: 0, wheeled: 0, upper: 0, other: 0 };
      if (r.form_factor === 'bipedal_humanoid') row.bipedal += 1;
      else if (r.form_factor === 'wheeled_humanoid') row.wheeled += 1;
      else if (r.form_factor === 'upper_body_humanoid') row.upper += 1;
      else row.other += 1;
      map.set(yr, row);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [robots]);

  const actuatorDonut = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of robots) {
      const raw = (r.actuator_type || '').trim().toLowerCase();
      if (!raw || raw.includes('undisclosed') || raw === 'unknown' || raw === 'n/a') continue;
      let bucket = 'SEA / Hydraulic / Other';
      if (raw.includes('qdd')) bucket = 'QDD';
      else if (raw.includes('harmonic') || raw.includes('cycloid') || raw.includes('rv')) bucket = 'Harmonic / Cycloidal';
      else if (raw.includes('linear') || raw.includes('roller screw') || raw.includes('ball screw')) bucket = 'Linear / Roller Screw';
      else if (raw.includes('rotary') || raw.includes('electric') || raw.includes('dynamixel') || raw.includes('servo')) bucket = 'Electric Rotary';
      counts.set(bucket, (counts.get(bucket) || 0) + 1);
    }
    const items = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([k, v], i) => ({
        id: k,
        label: k,
        value: v,
        color: DONUT_PALETTE[i % DONUT_PALETTE.length],
      }));
    const total = items.reduce((s, x) => s + x.value, 0);
    return { items, total };
  }, [robots]);

  const companyCountryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of companies) {
      map.set(c.country_code, (map.get(c.country_code) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    const q = compQuery.trim().toLowerCase();
    const list = companies.filter((c) => {
      if (compCountry !== 'ALL' && c.country_code !== compCountry) return false;
      if (compType !== 'ALL' && c.company_type !== compType) return false;
      if (!q) return true;
      return `${c.name} ${c.native_name || ''} ${c.city} ${countryName(c.country_code)} ${c.flagship_robots.join(' ')} ${c.commercial_partners.join(' ')} ${c.core_technology} ${c.ticker || ''}`
        .toLowerCase()
        .includes(q);
    });
    return [...list].sort((a, b) => {
      if (compSort === 'models') return b.flagship_robots.length - a.flagship_robots.length || (b.tracked_funding_usd_m || 0) - (a.tracked_funding_usd_m || 0);
      if (compSort === 'founded') return (b.founded_year || 0) - (a.founded_year || 0);
      if (compSort === 'name') return a.name.localeCompare(b.name);
      return (b.tracked_funding_usd_m || -1) - (a.tracked_funding_usd_m || -1) || b.flagship_robots.length - a.flagship_robots.length;
    });
  }, [companies, compCountry, compType, compQuery, compSort, countryName]);

  const robotCountries = useMemo(
    () => Array.from(new Set(robots.map((r) => r.country_code))).sort(),
    [robots]
  );

  const priceComparison = useMemo(() => {
    const idSet = new Set(PRICE_COMPARE_IDS);
    return robots
      .filter((r) => idSet.has(r.id) && typeof r.price_usd_min === 'number' && r.price_usd_min > 0)
      .sort((a, b) => (a.price_usd_min || 0) - (b.price_usd_min || 0));
  }, [robots]);

  const computeFamilyCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of robots) {
      const fam = r.compute_family || 'undisclosed';
      counts.set(fam, (counts.get(fam) || 0) + 1);
    }
    return COMPUTE_FAMILY_ORDER.map((fam) => ({
      family: fam,
      count: counts.get(fam) || 0,
      ...(COMPUTE_FAMILY_META[fam] || COMPUTE_FAMILY_META.undisclosed),
    })).filter((x) => x.count > 0);
  }, [robots]);

  const topsLeaderboard = useMemo(() => {
    return robots
      .filter((r) => typeof r.ai_tops === 'number' && r.ai_tops > 0)
      .sort((a, b) => (b.ai_tops || 0) - (a.ai_tops || 0) || a.name.localeCompare(b.name))
      .slice(0, 16);
  }, [robots]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = robots.filter((r) => {
      if (formFactor !== 'ALL' && r.form_factor !== formFactor) return false;
      if (stage !== 'ALL' && r.commercialization_stage !== stage) return false;
      if (countryFilter !== 'ALL' && r.country_code !== countryFilter) return false;
      if (computeFamily !== 'ALL' && (r.compute_family || 'undisclosed') !== computeFamily) return false;
      if (priceTier !== 'ALL') {
        const pmin = r.price_usd_min;
        if (typeof pmin !== 'number') return false;
        if (priceTier === 'under_15k' && pmin >= 15000) return false;
        if (priceTier === '15k_50k' && (pmin < 15000 || pmin > 50000)) return false;
        if (priceTier === '50k_100k' && (pmin < 50000 || pmin > 100000)) return false;
        if (priceTier === 'over_100k' && pmin < 100000) return false;
      }
      if (
        q &&
        !`${r.name} ${r.company} ${r.city} ${countryName(r.country_code)} ${r.country_code} ${r.actuator_type || ''} ${r.estimated_price_usd || ''} ${r.compute_cpu || ''} ${r.compute_gpu_soc || ''} ${r.battery_spec || ''} ${(r.sensors || []).join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'tops') return (b.ai_tops ?? -1) - (a.ai_tops ?? -1) || a.name.localeCompare(b.name);
      if (sortBy === 'dof') return (b.dof ?? -1) - (a.dof ?? -1);
      if (sortBy === 'payload') return (b.payload_kg ?? -1) - (a.payload_kg ?? -1);
      if (sortBy === 'year') return (b.release_year ?? 0) - (a.release_year ?? 0);
      if (sortBy === 'price_asc') {
        const pa = typeof a.price_usd_min === 'number' ? a.price_usd_min : Number.POSITIVE_INFINITY;
        const pb = typeof b.price_usd_min === 'number' ? b.price_usd_min : Number.POSITIVE_INFINITY;
        return pa - pb || a.name.localeCompare(b.name);
      }
      if (sortBy === 'price_desc') {
        const pa = typeof a.price_usd_min === 'number' ? a.price_usd_min : -1;
        const pb = typeof b.price_usd_min === 'number' ? b.price_usd_min : -1;
        return pb - pa || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });
  }, [robots, query, formFactor, stage, countryFilter, computeFamily, priceTier, sortBy, countryName]);

  const scCategories = useMemo(
    () => Array.from(new Set(supplyChain.map((s) => s.category))).sort(),
    [supplyChain]
  );
  const scCountries = useMemo(
    () => Array.from(new Set(supplyChain.map((s) => s.country_code))).sort(),
    [supplyChain]
  );

  const filteredSc = useMemo(() => {
    const q = scQuery.trim().toLowerCase();
    return supplyChain.filter((s) => {
      if (scCategory !== 'ALL' && s.category !== scCategory) return false;
      if (scCountry !== 'ALL' && s.country_code !== scCountry) return false;
      if (
        q &&
        !`${s.company} ${s.city} ${countryName(s.country_code)} ${s.flagship_products.join(' ')} ${s.used_by.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [supplyChain, scCategory, scCountry, scQuery, countryName]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_robots', 'Robots')}</h1>
            <p className="page-subtitle">
              <span className="num">{companies.length}</span> {t('unit_companies', 'companies')} ·{' '}
              <span className="num">{robots.length}</span> {t('unit_platforms', 'platforms')} ·{' '}
              <span className="num">{supplyChain.length}</span> {t('unit_suppliers', 'suppliers')}
            </p>
          </div>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadCsv('humanoid-map-robots.csv', filtered)}
          >
            <Download size={14} /> {t('export_csv', 'Export CSV')}
          </button>
        </div>

        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('market_forecasts', 'Market forecasts')}
              </h2>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{t('log_scale', 'log scale')}</span>
            </div>
            <StackedColumnChart
              categories={FORECASTS.map((f) => ({ id: f.id, label: f.label, sublabel: f.note }))}
              series={[
                {
                  id: 'forecast',
                  label: 'TAM ($B)',
                  color: '#1D4ED8',
                  values: FORECASTS.map((f) => f.value),
                },
              ]}
              displayTotalsOverride={FORECASTS.map((f) => f.visual)}
              formatValue={(n) => (n >= 1000 ? `$${(n / 1000).toFixed(1)}T` : `$${n}B`)}
              formatTotalLabel={(_, i) => FORECASTS[i].display}
              totalLabel={t('total_label', 'Total')}
              height={216}
              ariaLabel={t('market_forecasts', 'Market forecasts')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('bom_breakdown', 'Component cost share')}
              </h2>
            </div>
            <DonutChart
              items={BOM_META.map((b) => ({ id: b.id, label: t(b.key, b.fallback), value: b.value, color: b.color }))}
              centerValue="55%"
              centerLabel={t('bom_actuators', 'Actuators')}
              formatValue={(n) => `${n}%`}
              ariaLabel={t('bom_breakdown', 'Component cost share')}
            />
            <p className="sheet-prose" style={{ marginTop: 12, fontSize: 'var(--text-sm)' }}>
              {t('bom_cost_note', 'Research prototypes historically cost $150,000 to $250,000. Recent production targets fall into $5,000 to $30,000 as QDD actuators, hollow-cup motors, and planetary roller screws scale.')}
            </p>
          </section>
        </div>

        {/* Publication-Grade Hardware Anatomy Cutaway (demolab research-visuals) */}
        <figure className="research-visual-fig" style={{ marginBottom: 24 }}>
          <img
            src={`${import.meta.env.BASE_URL}content/docs/visuals/01_humanoid_bom_cutaway.png`}
            alt="Actuators and dexterous hands represent 73% of humanoid hardware BOM"
            loading="lazy"
          />
          <figcaption>
            <em>Sources: Global Humanoid Atlas BOM synthesis across 91 tracked suppliers (<code>data/supply_chain.json</code>) and OEM teardowns.</em>
          </figcaption>
        </figure>

        {/* Interactive Hardware Specs Scatter + Stage/Form/Supply Donut */}
        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_hardware_specs', 'Robot hardware specs')}
              </h2>
              <div className="segmented" role="group" aria-label="Scatter axes">
                <button
                  type="button"
                  className={`seg-btn ${scatterMode === 'dof_payload' ? 'active' : ''}`}
                  onClick={() => setScatterMode('dof_payload')}
                >
                  {`${t('dof', 'DOF')} / ${t('payload', 'Payload')}`}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${scatterMode === 'height_weight' ? 'active' : ''}`}
                  onClick={() => setScatterMode('height_weight')}
                >
                  {`${t('height', 'Height')} / ${t('weight', 'Weight')}`}
                </button>
              </div>
            </div>
            <ScatterPlotChart
              points={scatterPoints}
              xLabel={scatterMode === 'dof_payload' ? t('dof', 'DOF') : `${t('height', 'Height')} (cm)`}
              yLabel={scatterMode === 'dof_payload' ? `${t('payload', 'Payload')} (kg)` : `${t('weight', 'Weight')} (kg)`}
              formatX={(n) => `${Math.round(n)}`}
              formatY={(n) => `${Math.round(n)}`}
              legend={[
                { id: 'commercial', label: stageLabel('commercial'), color: STAGE_COLOR.commercial },
                { id: 'pilot', label: stageLabel('pilot'), color: STAGE_COLOR.pilot },
                { id: 'rd', label: stageLabel('rd'), color: STAGE_COLOR.rd },
                { id: 'historical', label: stageLabel('historical'), color: STAGE_COLOR.historical },
              ]}
              height={252}
              clickHint={t('click_dot_to_locate', 'Click point to locate on map')}
              onPointClick={(id) => {
                const found = robots.find((r) => r.id === id);
                if (found) onLocate(found);
              }}
              ariaLabel={t('chart_hardware_specs', 'Robot hardware specs')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {distMode === 'supply'
                  ? t('by_supply_chain', 'Supply chain')
                  : distMode === 'form'
                    ? t('by_form_factor', 'Form factor')
                    : t('by_stage', 'Stage')}
              </h2>
              <div className="segmented" role="group" aria-label="Distribution mode">
                <button
                  type="button"
                  className={`seg-btn ${distMode === 'stage' ? 'active' : ''}`}
                  onClick={() => setDistMode('stage')}
                >
                  {t('by_stage', 'Stage')}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${distMode === 'form' ? 'active' : ''}`}
                  onClick={() => setDistMode('form')}
                >
                  {t('by_form_factor', 'Form factor')}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${distMode === 'supply' ? 'active' : ''}`}
                  onClick={() => setDistMode('supply')}
                >
                  {t('by_supply_chain', 'Supply chain')}
                </button>
              </div>
            </div>
            <DonutChart
              items={distributionDonut}
              centerValue={String(distMode === 'supply' ? supplyChain.length : robots.length)}
              centerLabel={distMode === 'supply' ? t('unit_suppliers', 'Suppliers') : t('layer_robots', 'Robots')}
              activeId={distMode === 'stage' ? stage : distMode === 'form' ? formFactor : scCategory}
              onSelect={(id) => {
                if (distMode === 'stage') {
                  setStage((prev) => (prev === id ? 'ALL' : id));
                  setRobotLimit(50);
                } else if (distMode === 'form') {
                  setFormFactor((prev) => (prev === id ? 'ALL' : id));
                  setRobotLimit(50);
                } else {
                  setScCategory((prev) => (prev === id ? 'ALL' : id));
                  setScLimit(40);
                }
              }}
              ariaLabel="Robot and supply chain distribution"
            />
          </section>
        </div>

        {/* Top 10 Countries by Robot Platforms (Stacked by Stage) */}
        <section className="chart-card" style={{ marginBottom: 28 }}>
          <div className="chart-head">
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('chart_robots_by_country', 'Top countries by robot platforms')}
            </h2>
          </div>
          <StackedColumnChart
            categories={topRobotCountries.map(([cc]) => ({
              id: cc,
              label: cc,
              sublabel: countryName(cc),
            }))}
            series={[
              { id: 'commercial', label: stageLabel('commercial'), color: STAGE_COLOR.commercial, values: topRobotCountries.map(([, v]) => v.commercial) },
              { id: 'pilot', label: stageLabel('pilot'), color: STAGE_COLOR.pilot, values: topRobotCountries.map(([, v]) => v.pilot) },
              { id: 'rd', label: stageLabel('rd'), color: STAGE_COLOR.rd, values: topRobotCountries.map(([, v]) => v.rd) },
              { id: 'historical', label: stageLabel('historical'), color: STAGE_COLOR.historical, values: topRobotCountries.map(([, v]) => v.historical) },
            ]}
            height={216}
            totalLabel={t('total_label', 'Total')}
            onBarClick={(cc) => {
              setCountryFilter((prev) => (prev === cc ? 'ALL' : cc));
              setRobotLimit(50);
            }}
            ariaLabel={t('chart_robots_by_country', 'Top countries by robot platforms')}
          />
        </section>

        {/* Annual Releases by Form Factor + Actuator Architecture Donut */}
        <div className="chart-grid-two" style={{ marginBottom: 28 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '연도별 로봇 플랫폼 발표 추이 (2015–2026)' : 'Robot releases by year & form factor'}
              </h2>
            </div>
            <StackedColumnChart
              categories={robotsByReleaseYear.map(([yr]) => ({ id: yr, label: yr.slice(2), sublabel: yr }))}
              series={[
                { id: 'bipedal_humanoid', label: formFactorLabel('bipedal_humanoid'), color: '#1D4ED8', values: robotsByReleaseYear.map(([, v]) => v.bipedal) },
                { id: 'wheeled_humanoid', label: formFactorLabel('wheeled_humanoid'), color: '#0F766E', values: robotsByReleaseYear.map(([, v]) => v.wheeled) },
                { id: 'upper_body_humanoid', label: formFactorLabel('upper_body_humanoid'), color: '#C2410C', values: robotsByReleaseYear.map(([, v]) => v.upper) },
                { id: 'other', label: isKo ? '4족·안드로이드 등' : 'Quadruped / Other', color: '#64748B', values: robotsByReleaseYear.map(([, v]) => v.other) },
              ]}
              totalLabel={t('total_label', 'Total')}
              height={226}
              ariaLabel={isKo ? '연도별 로봇 플랫폼 발표 추이' : 'Robot releases by year and form factor'}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '구동기(Actuator) 아키텍처 분포' : 'Actuator architecture breakdown'}
              </h2>
              <span className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {actuatorDonut.total} {isKo ? '공개 모델' : 'disclosed'}
              </span>
            </div>
            <DonutChart
              items={actuatorDonut.items}
              centerValue={String(actuatorDonut.total)}
              centerLabel={isKo ? '모델' : 'Models'}
              ariaLabel={isKo ? '구동기 아키텍처 분포' : 'Actuator architecture breakdown'}
            />
          </section>
        </div>

        {/* Humanoid Price Comparison Chart (Log-scaled starting USD) */}
        {priceComparison.length > 0 && (
          <section className="chart-card" style={{ marginBottom: 28 }}>
            <div className="chart-head" style={{ flexWrap: 'wrap', gap: 10 }}>
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('price_comparison', 'Robot price comparison (USD)')}
              </h2>
              <div className="history-cat-legend">
                {(['msrp', 'preorder', 'target', 'quote_est'] as const).map((pt) => (
                  <span key={pt} className="history-leg-item">
                    <span className="series-dot" style={{ background: PRICE_TYPE_META[pt].color }} />
                    {PRICE_TYPE_META[pt].label}
                  </span>
                ))}
                <span className="history-leg-item" style={{ marginInlineStart: 6 }}>({t('log_scale', 'log scale')})</span>
              </div>
            </div>
            <div className="price-compare-list">
              {priceComparison.map((r) => {
                const pmin = r.price_usd_min || 1000;
                const logPct = Math.max(8, Math.min(100, ((Math.log10(pmin) - Math.log10(1000)) / (Math.log10(300000) - Math.log10(1000))) * 100));
                const meta = PRICE_TYPE_META[r.price_type || 'quote_est'] || PRICE_TYPE_META.quote_est;
                return (
                  <button
                    key={r.id}
                    type="button"
                    className="price-compare-row"
                    onClick={() => onLocate(r)}
                    title={`${r.name} (${r.company}) · ${r.estimated_price_usd}`}
                  >
                    <span className="price-robot-name">
                      <strong>{r.name}</strong>
                      <span className="price-robot-cc">{r.country_code}</span>
                    </span>
                    <span className="price-bar-track">
                      <span className="price-bar-fill" style={{ width: `${logPct}%`, background: meta.color }} />
                    </span>
                    <span className="price-bar-val num">
                      {pmin >= 1000 ? `$${(pmin / 1000).toFixed(pmin % 1000 === 0 ? 0 : 1)}k` : `$${pmin}`}
                      <span className={`price-type-badge ${r.price_type || ''}`}>{meta.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Onboard Compute Architecture (CPU / GPU / AI SoC) Landscape */}
        <section className="chart-card" style={{ marginBottom: 28 }}>
          <div className="chart-head" style={{ flexWrap: 'wrap', gap: 10 }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('hw_compute_landscape', 'Onboard compute (CPU / GPU / AI SoC)')}
            </h2>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {t('log_scale', 'log scale')} · {topsLeaderboard.length} TOPS/TFLOPS
            </span>
          </div>

          <div className="compute-family-pills" role="group" aria-label={t('all_compute_families', 'All compute chips')}>
            <button
              type="button"
              className={`compute-family-pill ${computeFamily === 'ALL' ? 'active' : ''}`}
              onClick={() => { setComputeFamily('ALL'); setRobotLimit(50); }}
            >
              <span>{t('all_compute_families', 'All compute chips')}</span>
              <span className="num">({robots.length})</span>
            </button>
            {computeFamilyCounts.map((item) => (
              <button
                key={item.family}
                type="button"
                className={`compute-family-pill ${computeFamily === item.family ? 'active' : ''}`}
                onClick={() => { setComputeFamily((prev) => (prev === item.family ? 'ALL' : item.family)); setRobotLimit(50); }}
              >
                <span className="series-dot" style={{ background: item.color }} />
                <span>{item.label}</span>
                <span className="num">({item.count})</span>
              </button>
            ))}
          </div>

          {topsLeaderboard.length > 0 && (
            <div className="price-compare-list" style={{ marginTop: 14 }}>
              {topsLeaderboard.map((r) => {
                const tops = r.ai_tops || 1;
                const logPct = Math.max(10, Math.min(100, ((Math.log10(tops) - Math.log10(40)) / (Math.log10(2500) - Math.log10(40))) * 100));
                const famMeta = COMPUTE_FAMILY_META[r.compute_family || 'undisclosed'] || COMPUTE_FAMILY_META.undisclosed;
                return (
                  <button
                    key={r.id}
                    type="button"
                    className="price-compare-row"
                    onClick={() => onLocate(r)}
                    title={`${r.name} · ${r.compute_gpu_soc || r.compute_cpu || ''}`}
                  >
                    <span className="price-robot-name">
                      <strong>{r.name}</strong>
                      <span className="price-robot-cc">{r.country_code}</span>
                    </span>
                    <span className="price-bar-track">
                      <span className="price-bar-fill" style={{ width: `${logPct}%`, background: famMeta.color }} />
                    </span>
                    <span className="price-bar-val num">
                      {formatAiCompute(tops, r.compute_family)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Humanoid Companies Directory by Country */}
        <section style={{ marginBottom: 36 }}>
          <div className="filter-bar" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('companies_directory', 'Humanoid companies by country')} ({filteredCompanies.length})
            </h2>
            <button
              type="button"
              className="export-btn"
              onClick={() => downloadCsv('humanoid-map-companies.csv', filteredCompanies)}
            >
              <Download size={14} /> {t('export_csv', 'Export CSV')}
            </button>
          </div>

          <div className="country-chip-bar" role="group" aria-label="Filter companies by country">
            <button
              type="button"
              className={`country-chip ${compCountry === 'ALL' ? 'active' : ''}`}
              onClick={() => { setCompCountry('ALL'); setCompLimit(24); }}
            >
              {t('all_countries', 'All countries')} <span className="num">({companies.length})</span>
            </button>
            {companyCountryCounts.slice(0, 12).map(([cc, count]) => (
              <button
                key={cc}
                type="button"
                className={`country-chip ${compCountry === cc ? 'active' : ''}`}
                onClick={() => { setCompCountry(cc); setCompLimit(24); }}
              >
                {countryName(cc)} <span className="num">({count})</span>
              </button>
            ))}
          </div>

          <div className="filter-bar">
            <div className="search-wrap" style={{ minWidth: 230, flex: '1 1 230px', maxWidth: 340 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={compQuery}
                onChange={(e) => { setCompQuery(e.target.value); setCompLimit(24); }}
              />
            </div>

            <select
              className="native-select"
              style={{ width: 165 }}
              value={compCountry}
              onChange={(e) => { setCompCountry(e.target.value); setCompLimit(24); }}
            >
              <option value="ALL">{t('all_countries', 'All countries')}</option>
              {companyCountryCounts.map(([cc, count]) => (
                <option key={cc} value={cc}>{countryName(cc)} ({count})</option>
              ))}
            </select>

            <select
              className="native-select"
              style={{ width: 165 }}
              value={compType}
              onChange={(e) => { setCompType(e.target.value); setCompLimit(24); }}
            >
              <option value="ALL">{t('all_company_types', 'All company types')}</option>
              {Object.entries(COMPANY_TYPE_LABEL).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>

            <select
              className="native-select"
              style={{ width: 135 }}
              value={compSort}
              onChange={(e) => setCompSort(e.target.value as 'funding' | 'models' | 'founded' | 'name')}
            >
              <option value="funding">{t('tracked_funding', 'Funding')}</option>
              <option value="models">{t('layer_robots', 'Robots')}</option>
              <option value="founded">{t('founded', 'Founded')}</option>
              <option value="name">A–Z</option>
            </select>
          </div>

          <div className="company-grid">
            {filteredCompanies.slice(0, compLimit).map((c) => {
              const summary = locale === 'ko' ? c.summary_ko : c.summary_en;
              return (
                <article key={c.id} className="company-card">
                  <div className="company-card-head">
                    <div style={{ minWidth: 0 }}>
                      <h3 className="company-name">
                        {c.name}
                        {c.native_name && <span className="company-native"> · {c.native_name}</span>}
                      </h3>
                      <div className="company-sub">
                        {countryName(c.country_code)} · {c.city}
                        {c.founded_year ? ` · ${t('founded', 'Founded')} ${c.founded_year}` : ''}
                      </div>
                    </div>
                    <span className="type-tag">
                      {c.ticker || COMPANY_TYPE_LABEL[c.company_type] || c.company_type}
                    </span>
                  </div>

                  <p className="company-summary">{summary}</p>

                  <div className="company-meta-row">
                    <span className="company-pill num">
                      {c.tracked_funding_usd_m !== null ? formatUSD(c.tracked_funding_usd_m) : t('undisclosed', 'Undisclosed')}
                    </span>
                    {c.latest_valuation_usd_m !== null && (
                      <span className="company-pill num">Val {formatUSD(c.latest_valuation_usd_m)}</span>
                    )}
                    <span className="status-dot-label" style={{ fontSize: '11.5px' }}>
                      <span className="series-dot" style={{ background: stageDotColor(c.stage) }} />
                      {stageLabel(c.stage)}
                    </span>
                    {c.opensource_repos_count > 0 && (
                      <span className="company-pill num">OSS {c.opensource_repos_count}</span>
                    )}
                  </div>

                  {c.flagship_robots.length > 0 && (
                    <div className="company-chip-list">
                      {c.flagship_robots.slice(0, 4).map((rm) => (
                        <span key={rm} className="company-robot-chip">{rm}</span>
                      ))}
                    </div>
                  )}

                  <div className="company-tech">
                    <strong>{t('core_tech', 'Core tech')}:</strong> {c.core_technology}
                  </div>

                  {c.commercial_partners.length > 0 && (
                    <div className="company-tech">
                      <strong>{t('partners_pilots', 'Partners')}:</strong> {c.commercial_partners.slice(0, 4).join(', ')}
                    </div>
                  )}

                  <div className="company-card-footer">
                    <button
                      type="button"
                      className="text-action"
                      onClick={() => onLocateCompany(c)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <MapPin size={13} /> {t('locate', 'Locate')}
                    </button>
                    <a
                      href={c.official_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-action"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      {extractDomain(c.official_url)} <ExternalLink size={12} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          {filteredCompanies.length > compLimit && (
            <div className="pagination-bar">
              <span>Showing {Math.min(compLimit, filteredCompanies.length)} of {filteredCompanies.length}</span>
              <button type="button" className="export-btn" onClick={() => setCompLimit((n) => n + 24)}>
                {t('show_more', 'Show more')} (+24)
              </button>
            </div>
          )}
        </section>

        <div className="filter-bar">
          <div className="search-wrap" style={{ minWidth: 240, flex: '1 1 240px', maxWidth: 340 }}>
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              className="text-input"
              placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setRobotLimit(50); }}
            />
          </div>

          <select
            className="native-select"
            style={{ width: 190 }}
            value={formFactor}
            onChange={(e) => { setFormFactor(e.target.value); setRobotLimit(50); }}
            aria-label={t('form_factor', 'Form factor')}
          >
            <option value="ALL">{t('all_form_factors', 'All form factors')}</option>
            <option value="bipedal_humanoid">{t('ff_bipedal', 'Bipedal humanoid')}</option>
            <option value="wheeled_humanoid">{t('ff_wheeled', 'Wheeled humanoid')}</option>
            <option value="upper_body_humanoid">{t('ff_upper', 'Upper-body humanoid')}</option>
            <option value="android">{t('ff_android', 'Android')}</option>
            <option value="quadruped_cheetahroid">{t('ff_cheetaroid', 'Cheetaroid / quadruped')}</option>
          </select>

          <select
            className="native-select"
            style={{ width: 150 }}
            value={stage}
            onChange={(e) => { setStage(e.target.value); setRobotLimit(50); }}
            aria-label={t('stage', 'Stage')}
          >
            <option value="ALL">{t('stage_all', 'All stages')}</option>
            <option value="commercial">{t('stage_commercial', 'Commercial')}</option>
            <option value="pilot">{t('stage_pilot', 'Pilot')}</option>
            <option value="rd">{t('stage_rd', 'R&D')}</option>
            <option value="historical">{t('stage_historical', 'Historical')}</option>
          </select>

          <select
            className="native-select"
            style={{ width: 160 }}
            value={countryFilter}
            onChange={(e) => { setCountryFilter(e.target.value); setRobotLimit(50); }}
          >
            <option value="ALL">{t('all_countries', 'All countries')}</option>
            {robotCountries.map((cc) => (
              <option key={cc} value={cc}>{countryName(cc)}</option>
            ))}
          </select>

          <select
            className="native-select"
            style={{ width: 175 }}
            value={computeFamily}
            onChange={(e) => { setComputeFamily(e.target.value); setRobotLimit(50); }}
            aria-label={t('gpu_soc_label', 'GPU / AI SoC')}
          >
            <option value="ALL">{t('all_compute_families', 'All compute chips')}</option>
            {computeFamilyCounts.map((item) => (
              <option key={item.family} value={item.family}>
                {item.label} ({item.count})
              </option>
            ))}
          </select>

          <select
            className="native-select"
            style={{ width: 150 }}
            value={priceTier}
            onChange={(e) => { setPriceTier(e.target.value as typeof priceTier); setRobotLimit(50); }}
            aria-label={t('price', 'Price')}
          >
            <option value="ALL">{t('price_all', 'All prices')}</option>
            <option value="priced_only">{t('priced_only', 'With USD price')}</option>
            <option value="under_15k">&lt; $15k</option>
            <option value="15k_50k">$15k – $50k</option>
            <option value="50k_100k">$50k – $100k</option>
            <option value="over_100k">$100k+</option>
          </select>

          <select
            className="native-select"
            style={{ width: 155 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label={t('sort_by', 'Sort by')}
          >
            <option value="name">A–Z</option>
            <option value="tops">{t('ai_compute_label', 'AI compute')} (TOPS)</option>
            <option value="price_asc">{t('price_low_high', 'Price: low to high')}</option>
            <option value="price_desc">{t('price_high_low', 'Price: high to low')}</option>
            <option value="dof">{t('dof', 'DOF')}</option>
            <option value="payload">{t('payload', 'Payload')}</option>
            <option value="year">{t('year', 'Year')}</option>
          </select>

          <span className="num" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
            {filtered.length} / {robots.length}
          </span>
        </div>

        <div className="table-wrap">
          <table className="editorial-table">
            <thead>
              <tr>
                <th>{t('layer_robots', 'Robots')}</th>
                <th>{t('company', 'Company')}</th>
                <th>{t('form_factor', 'Form factor')}</th>
                <th>{t('dof', 'DOF')}</th>
                <th>{t('height', 'Height')}</th>
                <th>{t('payload', 'Payload')}</th>
                <th>{t('gpu_soc_label', 'GPU / AI SoC')}</th>
                <th>{t('price', 'Price')}</th>
                <th>{t('stage', 'Stage')}</th>
                <th>{t('location', 'Location')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, robotLimit).map((r) => (
                <tr key={r.id}>
                  <td>
                    <div className="robot-cell-row">
                      <button
                        type="button"
                        className="robot-thumb-btn"
                        onClick={() => onLocate(r)}
                        aria-label={`${r.name} ${t('locate', 'Locate')}`}
                      >
                        <RobotVisual
                          robot={r}
                          variant="thumb"
                          formFactorLabel={formFactorLabel}
                          t={t}
                        />
                      </button>
                      <div>
                        <strong>{r.name}</strong>
                        {r.release_year ? <span className="num" style={{ color: 'var(--text-muted)', marginInlineStart: 6 }}>{r.release_year}</span> : null}
                        {r.notes && (
                          <div style={{ color: 'var(--text-muted)', maxWidth: 260, marginTop: 2 }}>
                            {r.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>{r.company}</div>
                    <div style={{ color: 'var(--text-muted)' }}>
                      {r.city}, {countryName(r.country_code)}
                    </div>
                  </td>
                  <td>{formFactorLabel(r.form_factor)}</td>
                  <td className="num">{r.dof ?? 'n/a'}</td>
                  <td className="num">{r.height_cm ? `${r.height_cm} cm` : 'n/a'}</td>
                  <td className="num">{r.payload_kg ? `${r.payload_kg} kg` : 'n/a'}</td>
                  <td>
                    {r.compute_gpu_soc || r.compute_cpu ? (
                      <div className="hw-spec-cell">
                        <div className="hw-spec-primary">
                          {r.compute_gpu_soc && <strong>{r.compute_gpu_soc}</strong>}
                          {typeof r.ai_tops === 'number' && r.ai_tops > 0 && (
                            <span className="tops-badge num">{formatAiCompute(r.ai_tops, r.compute_family)}</span>
                          )}
                        </div>
                        {r.compute_cpu && <div className="hw-spec-sub">{r.compute_cpu}</div>}
                        {r.battery_spec && <div className="hw-spec-sub">{r.battery_spec}</div>}
                      </div>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>{t('undisclosed', 'Undisclosed')}</span>
                    )}
                  </td>
                  <td className="num">
                    <div>{r.estimated_price_usd || t('undisclosed', 'Undisclosed')}</div>
                    {r.price_type && PRICE_TYPE_META[r.price_type] && (
                      <span className={`price-type-badge ${r.price_type}`} style={{ marginTop: 3 }}>
                        {PRICE_TYPE_META[r.price_type].label}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="status-dot-label">
                      <span className="series-dot" style={{ background: stageDotColor(r.commercialization_stage) }} />
                      <span>{stageLabel(r.commercialization_stage)}</span>
                    </span>
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <div className="inline-links" style={{ gap: 10 }}>
                      <button type="button" className="text-action" onClick={() => onLocate(r)} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <MapPin size={13} /> {t('locate', 'Locate')}
                      </button>
                      <a href={r.official_url} target="_blank" rel="noreferrer" aria-label={t('official_site', 'Official site')} title={r.official_url} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <span className="source-domain">{extractDomain(r.official_url)}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length > robotLimit && (
          <div className="pagination-bar">
            <span>{t('showing_items', 'Showing')} {Math.min(robotLimit, filtered.length)} {t('of_total', 'of')} {filtered.length}</span>
            <button type="button" className="export-btn" onClick={() => setRobotLimit((n) => n + 50)}>
              {t('show_more', 'Show more')} (+50)
            </button>
          </div>
        )}

        {/* Verified Factory & Warehouse Deployments */}
        <section style={{ marginTop: 32, marginBottom: 28 }}>
          <div className="filter-bar" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('deployments_title', 'Verified factory & warehouse deployments')} ({filteredDeployments.length})
            </h2>
            <button
              type="button"
              className="export-btn"
              onClick={() => downloadCsv('humanoid-map-deployments.csv', filteredDeployments)}
            >
              <Download size={14} /> {t('export_csv', 'Export CSV')}
            </button>
          </div>

          <div className="compute-family-pills" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`compute-family-pill ${deploySector === 'ALL' ? 'active' : ''}`}
              onClick={() => setDeploySector('ALL')}
            >
              {t('all_sectors', 'All sectors')} <span className="num">({deployments.length})</span>
            </button>
            {deploySectors.map((sec) => (
              <button
                key={sec}
                type="button"
                className={`compute-family-pill ${deploySector === sec ? 'active' : ''}`}
                onClick={() => setDeploySector((prev) => (prev === sec ? 'ALL' : sec))}
              >
                {sec.replaceAll('_', ' ')} <span className="num">({deployments.filter((d) => d.sector === sec).length})</span>
              </button>
            ))}
          </div>

          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>{t('deployment_customer', 'Customer & site')}</th>
                  <th>{t('layer_robots', 'Robots')}</th>
                  <th>{t('deployment_task', 'Task & verified metrics')}</th>
                  <th>{t('stage', 'Stage')}</th>
                  <th>{t('location', 'Location')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeployments.map((d) => {
                  const linkedRobot = robots.find((r) => r.id === d.robot_id);
                  const statusLabel =
                    d.status === 'commercial_contract'
                      ? t('deployment_status_contract', 'Commercial')
                      : d.status === 'training_center'
                        ? t('deployment_status_training', 'Training center')
                        : t('deployment_status_pilot', 'Active pilot');
                  return (
                    <tr key={d.id}>
                      <td>
                        <strong>{d.customer}</strong>
                        <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                          {d.site_name} · {d.city}, {countryName(d.country_code)}
                        </div>
                      </td>
                      <td>
                        <strong>{d.robot_name}</strong>
                        <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                          {d.oem} · {d.start_year}
                        </div>
                      </td>
                      <td style={{ maxWidth: 380 }}>
                        <div>{d.task_summary}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 2 }}>
                          {d.verified_metrics}
                        </div>
                      </td>
                      <td>
                        <span className={`deploy-status-badge ${d.status}`}>{statusLabel}</span>
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <div className="inline-links" style={{ gap: 10 }}>
                          {onLocateDeployment ? (
                            <button
                              type="button"
                              className="text-action"
                              onClick={() => onLocateDeployment(d)}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                            >
                              <MapPin size={13} /> {t('locate', 'Locate')}
                            </button>
                          ) : (
                            linkedRobot && (
                              <button
                                type="button"
                                className="text-action"
                                onClick={() => onLocate(linkedRobot)}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                              >
                                <MapPin size={13} /> {t('locate', 'Locate')}
                              </button>
                            )
                          )}
                          <a href={d.source_url} target="_blank" rel="noreferrer" title={d.source_name} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            <span className="source-domain">{extractDomain(d.source_url)}</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Global Hardware Supply Chain Directory */}
        <section style={{ marginTop: 24 }}>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('supply_chain_title', 'Global hardware supply chain')} ({filteredSc.length})
            </h2>
            <button
              type="button"
              className="export-btn"
              onClick={() => downloadCsv('humanoid-map-supply-chain.csv', filteredSc)}
            >
              <Download size={14} /> {t('export_csv', 'Export CSV')}
            </button>
          </div>

          <div className="filter-bar">
            <div className="search-wrap" style={{ minWidth: 240, flex: '1 1 240px', maxWidth: 340 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={scQuery}
                onChange={(e) => { setScQuery(e.target.value); setScLimit(40); }}
              />
            </div>
            <select
              className="native-select"
              style={{ width: 195 }}
              value={scCategory}
              onChange={(e) => { setScCategory(e.target.value); setScLimit(40); }}
            >
              <option value="ALL">{t('all_categories', 'All categories')}</option>
              {scCategories.map((c) => (
                <option key={c} value={c}>{c.replaceAll('_', ' ')}</option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 165 }}
              value={scCountry}
              onChange={(e) => { setScCountry(e.target.value); setScLimit(40); }}
            >
              <option value="ALL">{t('all_countries', 'All countries')}</option>
              {scCountries.map((cc) => (
                <option key={cc} value={cc}>{countryName(cc)}</option>
              ))}
            </select>
          </div>

          <div className="dir-grid">
            {filteredSc.slice(0, scLimit).map((s) => (
              <article key={s.id} className="dir-item">
                <h3 className="dir-item-title">{s.company}</h3>
                <div className="dir-item-meta">
                  {s.tier} · {s.category.replaceAll('_', ' ')} · {s.city}, {countryName(s.country_code)}
                </div>
                <p className="dir-item-body">{s.notes}</p>
                <div className="dir-item-meta">
                  <strong>{s.flagship_products.join(', ')}</strong>
                  {s.used_by.length > 0 ? ` · ${s.used_by.join(', ')}` : ''}
                </div>
                <div className="inline-links" style={{ marginTop: 4 }}>
                  <a href={s.official_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {extractDomain(s.official_url)} <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => onLocateSupplyChain(s)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                  >
                    <MapPin size={13} /> {t('show_on_map', 'Show on map')}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {filteredSc.length > scLimit && (
            <div className="pagination-bar pagination-bar-flush">
              <span>{t('showing_items', 'Showing')} {Math.min(scLimit, filteredSc.length)} {t('of_total', 'of')} {filteredSc.length}</span>
              <button type="button" className="export-btn" onClick={() => setScLimit((n) => n + 50)}>
                {t('show_more', 'Show more')} (+50)
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
