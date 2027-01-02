import { useMemo, useState } from 'react';
import { Download, ExternalLink, Github, Globe2, MapPin, Network, Search } from 'lucide-react';
import type {
  CountryRecord,
  InstitutionRecord,
  OpenSourceRecord,
  PaperRecord,
  TrendsDataset,
} from '../types/data';
import { downloadCsv, downloadJson } from '../utils/exportData';
import {
  DonutChart,
  HorizontalBarChart,
  MultiLineAreaChart,
  ScatterPlotChart,
  StackedColumnChart,
} from './Charts';

interface ResearchPapersViewProps {
  countries: CountryRecord[];
  institutions: InstitutionRecord[];
  papers: PaperRecord[];
  trends: TrendsDataset;
  repos?: OpenSourceRecord[];
  graphNodeIds?: string[];
  locale?: string;
  onOpenRepoInGraph?: (repoId: string) => void;
  onLocateInstitution: (inst: InstitutionRecord) => void;
  onLocatePaper: (paper: PaperRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

type MetricField =
  | 'humanoid_works_2020_2026'
  | 'vla_works_2020_2026'
  | 'locomotion_works_2020_2026'
  | 'manipulation_works_2020_2026'
  | 'robotics_works_2020_2026';

type TrendKey = 'humanoid' | 'vla' | 'locomotion' | 'manipulation' | 'robotics';
type InstTypeFilter = 'ALL' | 'education' | 'company' | 'facility' | 'other';

const METRIC_TO_TREND: Record<MetricField, TrendKey> = {
  humanoid_works_2020_2026: 'humanoid',
  vla_works_2020_2026: 'vla',
  locomotion_works_2020_2026: 'locomotion',
  manipulation_works_2020_2026: 'manipulation',
  robotics_works_2020_2026: 'robotics',
};

const METRIC_COLOR: Record<MetricField, string> = {
  humanoid_works_2020_2026: '#1D4ED8',
  vla_works_2020_2026: '#6D28D9',
  locomotion_works_2020_2026: '#0F766E',
  manipulation_works_2020_2026: '#C2410C',
  robotics_works_2020_2026: '#475569',
};

const FALLBACK_TRACK_META: Record<TrendKey, { label: string; scope: string; query: string }> = {
  humanoid: {
    label: 'Humanoid Robot (Strict)',
    scope: 'Title & Abstract exact phrase (excludes passing full-text mentions)',
    query: 'title_and_abstract.search:"humanoid robot"',
  },
  vla: {
    label: 'Vision-Language-Action (VLA)',
    scope: 'Title & Abstract exact phrase',
    query: 'title_and_abstract.search:"vision-language-action"',
  },
  locomotion: {
    label: 'Robotic Locomotion & Control',
    scope: 'OpenAlex Topic T10879 (bipedal, quadruped & legged control)',
    query: 'topics.id:T10879',
  },
  manipulation: {
    label: 'Robot Manipulation & Learning',
    scope: 'OpenAlex Topic T10653 (grasping, hands & manipulation)',
    query: 'topics.id:T10653',
  },
  robotics: {
    label: 'General Robotics (Benchmark)',
    scope: "Title & Abstract keyword 'robotics' (broad discipline benchmark)",
    query: 'title_and_abstract.search:robotics',
  },
};

function matchesInstType(rawType: string, filter: InstTypeFilter): boolean {
  if (filter === 'ALL') return true;
  if (filter === 'other') {
    return rawType !== 'education' && rawType !== 'company' && rawType !== 'facility';
  }
  return rawType === filter;
}

function shortTypeBadge(rawType: string, t: (k: string, f?: string) => string): string {
  if (rawType === 'education') return t('inst_university', 'University');
  if (rawType === 'company') return t('inst_company', 'Company');
  if (rawType === 'facility') return t('inst_lab', 'Research lab');
  return t('inst_other', 'Gov & nonprofit');
}

function typeTagClass(rawType: string): string {
  if (rawType === 'company') return 'company';
  if (rawType === 'education') return 'education';
  if (rawType === 'facility') return 'facility';
  return '';
}

export function ResearchPapersView({
  countries,
  institutions,
  papers,
  trends,
  repos = [],
  graphNodeIds = [],
  locale = 'en',
  onOpenRepoInGraph,
  onLocateInstitution,
  onLocatePaper,
  countryName,
  formatNumber,
  t,
}: ResearchPapersViewProps) {
  const isKo = locale.startsWith('ko');
  const [metric, setMetric] = useState<MetricField>('humanoid_works_2020_2026');
  const [trendScope, setTrendScope] = useState<'core' | 'all'>('core');
  const [paperDonutMode, setPaperDonutMode] = useState<'track' | 'venue'>('track');
  const [instCountry, setInstCountry] = useState('ALL');
  const [instType, setInstType] = useState<InstTypeFilter>('ALL');
  const [instQuery, setInstQuery] = useState('');
  const [instLimit, setInstLimit] = useState(50);

  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [venueFilter, setVenueFilter] = useState('ALL');
  const [catFilter, setCatFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [paperAffilType, setPaperAffilType] = useState<InstTypeFilter>('ALL');
  const [onlyAffiliated, setOnlyAffiliated] = useState(false);
  const [onlyWithCode, setOnlyWithCode] = useState(false);
  const [paperSort, setPaperSort] = useState<'citations' | 'newest'>('citations');
  const [paperQuery, setPaperQuery] = useState('');
  const [paperLimit, setPaperLimit] = useState(50);

  const instById = useMemo(
    () => new Map(institutions.map((i) => [i.openalex_id, i])),
    [institutions]
  );
  const repoById = useMemo(() => new Map(repos.map((r) => [r.id, r])), [repos]);
  const graphNodeSet = useMemo(() => new Set(graphNodeIds), [graphNodeIds]);

  const trendKey = METRIC_TO_TREND[metric];
  const barColor = METRIC_COLOR[metric];
  const activeTrackMeta = trends.methodology?.tracks?.[trendKey] ?? FALLBACK_TRACK_META[trendKey];
  const verifyFilter = `${activeTrackMeta.query},publication_year:2020-2026`;
  const verifyOpenAlexUrl = `https://api.openalex.org/works?filter=${encodeURIComponent(verifyFilter)}&group_by=authorships.institutions.country_code`;

  const maxTrend = useMemo(
    () => Math.max(1, ...trends.yearly.map((y) => y[trendKey] || 0)),
    [trends.yearly, trendKey]
  );

  const topCountries = useMemo(
    () =>
      [...countries]
        .sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0))
        .slice(0, 12),
    [countries, metric]
  );

  const trendLabels = useMemo(
    () => trends.yearly.map((pt) => String(pt.year)),
    [trends.yearly]
  );

  const trendSeries = useMemo(() => {
    const core = [
      { id: 'humanoid', label: t('track_humanoid', 'Humanoid'), color: '#1D4ED8', values: trends.yearly.map((pt) => pt.humanoid || 0) },
      { id: 'vla', label: t('track_vla', 'VLA'), color: '#6D28D9', values: trends.yearly.map((pt) => pt.vla || 0) },
      { id: 'locomotion', label: t('track_locomotion', 'Locomotion'), color: '#0F766E', values: trends.yearly.map((pt) => pt.locomotion || 0) },
      { id: 'manipulation', label: t('track_manipulation', 'Manipulation'), color: '#C2410C', values: trends.yearly.map((pt) => pt.manipulation || 0) },
    ];
    if (trendScope === 'all') {
      return [
        { id: 'robotics', label: t('robotics_papers', 'Robotics (All)'), color: '#475569', values: trends.yearly.map((pt) => pt.robotics || 0) },
        ...core,
      ];
    }
    return core;
  }, [trends.yearly, trendScope, t]);

  const curatedPapersByYear = useMemo(() => {
    const tiers = new Map<string, { ieee: number; tier1: number; arxiv: number; other: number }>();
    const tier1Set = new Set(['CoRL', 'Science Robotics', 'RSS', 'IJRR', 'AI Top (NeurIPS/ICLR/ICML)', 'Nature Portfolio']);
    for (const p of papers) {
      if (!p.year || p.year < 2018 || p.year > 2026) continue;
      const yr = String(p.year);
      const row = tiers.get(yr) || { ieee: 0, tier1: 0, arxiv: 0, other: 0 };
      const vg = p.venue_group || (p.source === 'arxiv' ? 'arXiv Preprint' : 'Other Peer-Reviewed');
      if (vg.startsWith('IEEE')) row.ieee += 1;
      else if (tier1Set.has(vg)) row.tier1 += 1;
      else if (vg === 'arXiv Preprint') row.arxiv += 1;
      else row.other += 1;
      tiers.set(yr, row);
    }
    return [...tiers.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [papers]);

  const paperDonutItems = useMemo(() => {
    const palette = ['#1D4ED8', '#0F766E', '#6D28D9', '#C2410C', '#B45309', '#BE123C', '#0284C7', '#64748B'];
    const map = new Map<string, number>();
    if (paperDonutMode === 'track') {
      for (const p of papers) {
        const k = p.category || 'other';
        map.set(k, (map.get(k) || 0) + 1);
      }
      return [...map.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v], i) => ({
          id: k,
          label: k.replaceAll('_', ' '),
          value: v,
          color: palette[i % palette.length],
        }));
    }
    for (const p of papers) {
      const vg = p.venue_group || (p.source === 'arxiv' ? 'arXiv Preprint' : 'Other Peer-Reviewed');
      map.set(vg, (map.get(vg) || 0) + 1);
    }
    const entries = [...map.entries()].sort((a, b) => b[1] - a[1]);
    const top = entries.slice(0, 7);
    const rest = entries.slice(7).reduce((s, [, v]) => s + v, 0);
    const items = top.map(([k, v], i) => ({
      id: k,
      label: k,
      value: v,
      color: palette[i % palette.length],
    }));
    if (rest > 0) {
      items.push({ id: '__other__', label: t('other_regions', 'Other'), value: rest, color: '#64748B' });
    }
    return items;
  }, [papers, paperDonutMode, t]);

  const instScatterPoints = useMemo(() => {
    const colorOf = (raw: string) =>
      raw === 'education' ? '#1D4ED8' : raw === 'company' ? '#C2410C' : raw === 'facility' ? '#0F766E' : '#64748B';
    const groupOf = (raw: string) =>
      raw === 'education' || raw === 'company' || raw === 'facility' ? raw : 'other';
    return [...institutions]
      .filter((i) => (i.humanoid_works_2020_2026 || 0) > 0 && (i.total_cited_by_count || 0) > 0)
      .sort((a, b) => (b.humanoid_works_2020_2026 || 0) - (a.humanoid_works_2020_2026 || 0))
      .slice(0, 80)
      .map((i) => ({
        id: i.openalex_id,
        label: i.name,
        sublabel: `${i.city}, ${countryName(i.country_code)} · ${shortTypeBadge(i.type, t)}`,
        x: i.humanoid_works_2020_2026,
        y: i.total_cited_by_count,
        color: colorOf(i.type),
        group: groupOf(i.type),
        meta: `VLA ${formatNumber(i.vla_works_2020_2026 || 0)} · Locomotion ${formatNumber(i.locomotion_works_2020_2026 || 0)}`,
      }));
  }, [institutions, countryName, formatNumber, t]);

  const instCountries = useMemo(
    () => Array.from(new Set(institutions.map((i) => i.country_code))).sort(),
    [institutions]
  );

  const filteredInsts = useMemo(() => {
    const q = instQuery.trim().toLowerCase();
    return institutions
      .filter((i) => {
        if (instCountry !== 'ALL' && i.country_code !== instCountry) return false;
        if (!matchesInstType(i.type, instType)) return false;
        if (!q) return true;
        return `${i.name} ${i.city} ${countryName(i.country_code)} ${i.notable_labs.join(' ')} ${i.type}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => {
        const diff = Number(b[metric] || 0) - Number(a[metric] || 0);
        if (diff !== 0) return diff;
        const humDiff = (b.humanoid_works_2020_2026 || 0) - (a.humanoid_works_2020_2026 || 0);
        if (humDiff !== 0) return humDiff;
        return (b.total_cited_by_count || 0) - (a.total_cited_by_count || 0);
      });
  }, [institutions, instCountry, instType, instQuery, countryName, metric]);

  const paperCategories = useMemo(
    () => Array.from(new Set(papers.map((p) => p.category))).sort(),
    [papers]
  );
  const paperYears = useMemo(
    () =>
      Array.from(
        new Set(papers.map((p) => p.year).filter((y): y is number => typeof y === 'number'))
      ).sort((a, b) => b - a),
    [papers]
  );

  const mappedPaperCount = useMemo(
    () =>
      papers.filter((p) => p.institution_ids.some((id) => instById.has(id))).length,
    [papers, instById]
  );

  const venueCounts = useMemo(() => {
    const map = new Map<string, number>();
    let ieeeTotal = 0;
    let peerReviewed = 0;
    for (const p of papers) {
      const vg = p.venue_group || (p.source === 'arxiv' ? 'arXiv Preprint' : 'Other Peer-Reviewed');
      map.set(vg, (map.get(vg) || 0) + 1);
      if (vg.startsWith('IEEE')) ieeeTotal += 1;
      if (vg !== 'arXiv Preprint') peerReviewed += 1;
    }
    const order = [
      'IEEE-RAS Humanoids',
      'IEEE ICRA',
      'IEEE/RSJ IROS',
      'IEEE RA-L',
      'IEEE T-RO',
      'IEEE Other',
      'Science Robotics',
      'IJRR',
      'CoRL',
      'RSS',
      'AI Top (NeurIPS/ICLR/ICML)',
      'Nature Portfolio',
      'arXiv Preprint',
      'Other Peer-Reviewed',
    ];
    const list = order
      .map((name) => ({ name, count: map.get(name) || 0 }))
      .filter((x) => x.count > 0);
    return { list, ieeeTotal, peerReviewed };
  }, [papers]);

  const filteredPapers = useMemo(() => {
    const q = paperQuery.trim().toLowerCase();
    const list = papers.filter((p) => {
      const vg = p.venue_group || (p.source === 'arxiv' ? 'arXiv Preprint' : 'Other Peer-Reviewed');
      if (sourceFilter !== 'ALL' && p.source !== sourceFilter) return false;
      if (venueFilter === 'IEEE_ALL' && !vg.startsWith('IEEE')) return false;
      if (venueFilter === 'PEER_REVIEWED' && vg === 'arXiv Preprint') return false;
      if (venueFilter !== 'ALL' && venueFilter !== 'IEEE_ALL' && venueFilter !== 'PEER_REVIEWED' && vg !== venueFilter) {
        return false;
      }
      if (catFilter !== 'ALL' && p.category !== catFilter) return false;
      if (yearFilter !== 'ALL' && String(p.year || '') !== yearFilter) return false;
      const mapped = p.institution_ids
        .map((id) => instById.get(id))
        .filter((x): x is InstitutionRecord => Boolean(x));
      if (onlyAffiliated && mapped.length === 0) return false;
      if (onlyWithCode && (!p.github_urls || p.github_urls.length === 0)) return false;
      if (paperAffilType !== 'ALL' && !mapped.some((m) => matchesInstType(m.type, paperAffilType))) {
        return false;
      }
      if (q) {
        const affilText = mapped.map((m) => `${m.name} ${m.city}`).join(' ');
        if (
          !`${p.title} ${p.authors.join(' ')} ${affilText} ${p.category} ${p.venue || ''} ${vg} ${p.country_codes.join(' ')}`
            .toLowerCase()
            .includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
    if (paperSort === 'newest') {
      return [...list].sort((a, b) =>
        (b.published_date || String(b.year || '')).localeCompare(a.published_date || String(a.year || ''))
      );
    }
    return [...list].sort((a, b) => {
      const ca = typeof a.citations === 'number' ? a.citations : -1;
      const cb = typeof b.citations === 'number' ? b.citations : -1;
      if (cb !== ca) return cb - ca;
      return (b.published_date || '').localeCompare(a.published_date || '');
    });
  }, [papers, sourceFilter, venueFilter, catFilter, yearFilter, onlyAffiliated, onlyWithCode, paperAffilType, paperQuery, paperSort, instById]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_research', 'Research')}</h1>
            <p className="page-subtitle">
              {t('geolocated_universities', 'Universities and research labs')}:{' '}
              <span className="num">{formatNumber(institutions.length)}</span> ·{' '}
              {t('paper_catalog', 'Paper catalog')}:{' '}
              <span className="num">{formatNumber(papers.length)}</span> (
              <span className="num">{formatNumber(mappedPaperCount)}</span>{' '}
              {t('with_affiliations_only', 'With mapped affiliations')})
            </p>
          </div>

          <div className="segmented" role="group" aria-label="Research metric">
            <button
              type="button"
              className={`seg-btn ${metric === 'humanoid_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('humanoid_works_2020_2026')}
            >
              {t('track_humanoid', 'Humanoid')}
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'vla_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('vla_works_2020_2026')}
            >
              {t('track_vla', 'VLA')}
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'locomotion_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('locomotion_works_2020_2026')}
            >
              {t('track_locomotion', 'Locomotion')}
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'manipulation_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('manipulation_works_2020_2026')}
            >
              {t('track_manipulation', 'Manipulation')}
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'robotics_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('robotics_works_2020_2026')}
            >
              {t('robotics_papers', 'Robotics (All)')}
            </button>
          </div>
        </div>

        <div className="methodology-card">
          <div className="methodology-head">
            <span className="methodology-title">
              {trendKey === 'humanoid'
                ? `${t('humanoid_papers', 'Humanoid papers')} · ${t('track_scope_humanoid', activeTrackMeta.scope)}`
                : trendKey === 'vla'
                  ? `${t('vla_papers', 'VLA papers')} · ${t('track_scope_vla', activeTrackMeta.scope)}`
                  : trendKey === 'locomotion'
                    ? `${t('locomotion_papers', 'Locomotion papers')} · ${t('track_scope_locomotion', activeTrackMeta.scope)}`
                    : trendKey === 'manipulation'
                      ? `${t('manipulation_papers', 'Manipulation papers')} · ${t('track_scope_manipulation', activeTrackMeta.scope)}`
                      : `${t('robotics_papers', 'Robotics (general)')} · ${t('track_scope_robotics', activeTrackMeta.scope)}`}
            </span>
            <a
              href={verifyOpenAlexUrl}
              target="_blank"
              rel="noreferrer"
              className="text-action"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0 }}
            >
              {t('verify_openalex', 'Verify on OpenAlex')} <ExternalLink size={12} />
            </a>
          </div>
          <div className="methodology-meta">
            <code className="methodology-query">{verifyFilter}</code>
            <span>
              {t(
                'research_methodology_note',
                'Strict Title/Abstract and curated Topic queries exclude passing full-text mentions. Co-authored papers are full-counted per country.'
              )}{' '}
              (<a href="https://help.openalex.org/" target="_blank" rel="noreferrer">OpenAlex</a> CC0 &amp;{' '}
              <a href="https://info.arxiv.org/help/api/index.html" target="_blank" rel="noreferrer">arXiv</a>)
            </span>
          </div>
        </div>

        {/* Yearly Publication Growth Chart (2010-2026) */}
        <section className="chart-card" style={{ marginBottom: 24 }}>
          <div className="chart-head">
            <div>
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('yearly_trends', 'Yearly publication trends (2010–2026)')}
              </h2>
              <span className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {formatNumber(trends.totals[trendKey] || 0)} {t('unit_indexed', 'total indexed works')} · OpenAlex CC0
              </span>
            </div>
            <div className="segmented" role="group" aria-label="Trend tracks">
              <button
                type="button"
                className={`seg-btn ${trendScope === 'core' ? 'active' : ''}`}
                onClick={() => setTrendScope('core')}
              >
                {isKo ? '4대 핵심 트랙' : '4 Core Tracks'}
              </button>
              <button
                type="button"
                className={`seg-btn ${trendScope === 'all' ? 'active' : ''}`}
                onClick={() => setTrendScope('all')}
              >
                {isKo ? '전체 로보틱스 포함' : 'All Robotics'}
              </button>
            </div>
          </div>
          <MultiLineAreaChart
            labels={trendLabels}
            series={trendSeries}
            height={252}
            formatValue={(n) => formatNumber(n)}
            ariaLabel={t('yearly_trends', 'Yearly publication trends (2010–2026)')}
          />
        </section>

        {/* Curated Papers: Venue Tier by Year + Track/Venue Donut */}
        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '연도별 큐레이션 논문 추이 (학회 등급)' : 'Curated papers by year & venue tier'}
              </h2>
              <span className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                2018–2026
              </span>
            </div>
            <StackedColumnChart
              categories={curatedPapersByYear.map(([yr]) => ({ id: yr, label: yr }))}
              series={[
                { id: 'ieee', label: 'IEEE', color: '#00629B', values: curatedPapersByYear.map(([, v]) => v.ieee) },
                { id: 'tier1', label: 'Tier-1', color: '#0F766E', values: curatedPapersByYear.map(([, v]) => v.tier1) },
                { id: 'arxiv', label: 'arXiv', color: '#6D28D9', values: curatedPapersByYear.map(([, v]) => v.arxiv) },
                { id: 'other', label: isKo ? '기타' : 'Other', color: '#64748B', values: curatedPapersByYear.map(([, v]) => v.other) },
              ]}
              totalLabel={t('total_label', 'Total')}
              height={236}
              onBarClick={(yr) => {
                setYearFilter((prev) => (prev === yr ? 'ALL' : yr));
                setPaperLimit(50);
              }}
              ariaLabel={isKo ? '연도별 큐레이션 논문 추이' : 'Curated papers by year and venue tier'}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '큐레이션 논문 구성' : 'Curated paper breakdown'}
              </h2>
              <div className="segmented" role="group" aria-label="Breakdown mode">
                <button
                  type="button"
                  className={`seg-btn ${paperDonutMode === 'track' ? 'active' : ''}`}
                  onClick={() => setPaperDonutMode('track')}
                >
                  {isKo ? '분야' : 'Track'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${paperDonutMode === 'venue' ? 'active' : ''}`}
                  onClick={() => setPaperDonutMode('venue')}
                >
                  {isKo ? '학회·저널' : 'Venue'}
                </button>
              </div>
            </div>
            <DonutChart
              items={paperDonutItems}
              centerValue={formatNumber(papers.length)}
              centerLabel={isKo ? '논문' : 'Papers'}
              activeId={paperDonutMode === 'track' ? catFilter : venueFilter}
              onSelect={(id) => {
                if (id === '__other__') return;
                if (paperDonutMode === 'track') {
                  setCatFilter((prev) => (prev === id ? 'ALL' : id));
                } else {
                  setVenueFilter((prev) => (prev === id ? 'ALL' : id));
                }
                setPaperLimit(50);
              }}
              ariaLabel={isKo ? '큐레이션 논문 구성' : 'Curated paper breakdown'}
            />
          </section>
        </div>

        {/* Countries Ranked Bar + Institutions Scatter */}
        <div className="chart-grid-two" style={{ marginBottom: 32 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('top_countries_research', 'Leading countries by paper count')}
              </h2>
            </div>
            <HorizontalBarChart
              items={topCountries.map((c, idx) => ({
                id: c.country_code,
                badge: String(idx + 1),
                label: countryName(c.country_code, c.name_en),
                value: Number(c[metric] || 0),
                color: barColor,
              }))}
              formatValue={(n) => formatNumber(n)}
              defaultColor={barColor}
              activeId={instCountry}
              onBarClick={(cc) => {
                setInstCountry((prev) => (prev === cc ? 'ALL' : cc));
                setInstLimit(50);
              }}
              ariaLabel={t('top_countries_research', 'Leading countries by paper count')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '주요 연구기관 논문 수 vs 총 인용수' : 'Top institutions: papers vs citations'}
              </h2>
              <span className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Top {instScatterPoints.length}
              </span>
            </div>
            <ScatterPlotChart
              points={instScatterPoints}
              xLabel={isKo ? '휴머노이드 논문 수 (2020–2026)' : 'Humanoid papers (2020–2026)'}
              yLabel={isKo ? '총 인용수' : 'Total citations'}
              legend={[
                { id: 'education', label: t('inst_university', 'Universities'), color: '#1D4ED8' },
                { id: 'company', label: t('inst_company', 'Companies'), color: '#C2410C' },
                { id: 'facility', label: t('inst_lab', 'Research labs'), color: '#0F766E' },
                { id: 'other', label: t('inst_other', 'Gov & nonprofit'), color: '#64748B' },
              ]}
              height={264}
              clickHint={t('click_dot_to_locate', 'Click point to locate on map')}
              onPointClick={(id) => {
                const found = instById.get(id);
                if (found) onLocateInstitution(found);
              }}
              ariaLabel={isKo ? '주요 연구기관 논문 수 vs 총 인용수' : 'Top institutions papers vs citations'}
            />
          </section>
        </div>

        {/* Institutions Directory (500-600+ universities, companies & labs) */}
        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('geolocated_universities', 'Universities and research labs')} ({filteredInsts.length})
            </h2>
            <button
              type="button"
              className="export-btn"
              onClick={() => downloadCsv('humanoid-map-institutions.csv', filteredInsts)}
            >
              <Download size={14} /> {t('export_csv', 'Export CSV')}
            </button>
          </div>

          <div className="filter-bar">
            <div className="search-wrap" style={{ minWidth: 220, flex: '1 1 220px', maxWidth: 320 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={instQuery}
                onChange={(e) => { setInstQuery(e.target.value); setInstLimit(50); }}
              />
            </div>

            <div className="segmented" role="group" aria-label={t('inst_type', 'Organization type')}>
              {(
                [
                  ['ALL', t('inst_all', 'All types')],
                  ['education', t('inst_university', 'Universities')],
                  ['company', t('inst_company', 'Companies')],
                  ['facility', t('inst_lab', 'Research labs')],
                  ['other', t('inst_other', 'Gov & nonprofit')],
                ] as [InstTypeFilter, string][]
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`seg-btn ${instType === val ? 'active' : ''}`}
                  onClick={() => { setInstType(val); setInstLimit(50); }}
                >
                  {label}
                </button>
              ))}
            </div>

            <select
              className="native-select"
              style={{ width: 170 }}
              value={instCountry}
              onChange={(e) => { setInstCountry(e.target.value); setInstLimit(50); }}
            >
              <option value="ALL">{t('all_countries', 'All countries')}</option>
              {instCountries.map((cc) => (
                <option key={cc} value={cc}>{countryName(cc)}</option>
              ))}
            </select>
          </div>

          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t('layer_institutions', 'Universities')}</th>
                  <th>{t('inst_type', 'Organization type')}</th>
                  <th>{t('location', 'Location')}</th>
                  <th className={metric === 'humanoid_works_2020_2026' ? 'active-metric-col' : ''}>{t('track_humanoid', 'Humanoid')}</th>
                  <th className={metric === 'vla_works_2020_2026' ? 'active-metric-col' : ''}>{t('track_vla', 'VLA')}</th>
                  <th className={metric === 'locomotion_works_2020_2026' ? 'active-metric-col' : ''}>{t('track_locomotion', 'Locomotion')}</th>
                  <th className={metric === 'manipulation_works_2020_2026' ? 'active-metric-col' : ''}>{t('track_manipulation', 'Manipulation')}</th>
                  <th className={metric === 'robotics_works_2020_2026' ? 'active-metric-col' : ''}>{t('robotics_papers', 'Robotics')}</th>
                  <th>{t('notable_labs', 'Notable labs')}</th>
                  <th>{t('locate', 'Locate')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredInsts.slice(0, instLimit).map((inst, idx) => (
                  <tr key={inst.openalex_id}>
                    <td className="num">{idx + 1}</td>
                    <td>
                      <strong>{inst.name}</strong>
                      <div style={{ color: 'var(--text-muted)' }}>{inst.openalex_id}</div>
                    </td>
                    <td>
                      <span className={`type-tag ${typeTagClass(inst.type)}`}>
                        {shortTypeBadge(inst.type, t)}
                      </span>
                    </td>
                    <td>{inst.city}, {countryName(inst.country_code)}</td>
                    <td className="num">{formatNumber(inst.humanoid_works_2020_2026)}</td>
                    <td className="num">{formatNumber(inst.vla_works_2020_2026 || 0)}</td>
                    <td className="num">{formatNumber(inst.locomotion_works_2020_2026)}</td>
                    <td className="num">{formatNumber(inst.manipulation_works_2020_2026 || 0)}</td>
                    <td className="num">{formatNumber(inst.robotics_works_2020_2026 || 0)}</td>
                    <td style={{ maxWidth: 220 }}>
                      {inst.notable_labs.length > 0 ? inst.notable_labs.join(', ') : ''}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="text-action"
                        onClick={() => onLocateInstitution(inst)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                      >
                        <MapPin size={13} /> {t('locate', 'Locate')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredInsts.length > instLimit && (
            <div className="pagination-bar">
              <span>{t('showing_items', 'Showing')} {Math.min(instLimit, filteredInsts.length)} {t('of_total', 'of')} {filteredInsts.length}</span>
              <button type="button" className="export-btn" onClick={() => setInstLimit((n) => n + 50)}>
                {t('show_more', 'Show more')} (+50)
              </button>
            </div>
          )}
        </section>

        {/* Paper Catalog with Author Affiliations & Globe Collaboration View */}
        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('paper_catalog', 'Paper catalog')} ({formatNumber(filteredPapers.length)})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <button
                type="button"
                className="export-btn"
                onClick={() => downloadCsv('humanoid-map-papers.csv', filteredPapers)}
              >
                <Download size={14} /> {t('export_csv', 'Export CSV')}
              </button>
              <button
                type="button"
                className="export-btn"
                onClick={() => downloadJson('humanoid-map-papers.json', filteredPapers)}
              >
                <Download size={14} /> {t('export_json', 'Export JSON')}
              </button>
            </div>
          </div>

          <div className="compute-family-pills" style={{ marginBottom: 10 }} role="group" aria-label={t('venue_distribution', 'Papers by conference & journal')}>
            <button
              type="button"
              className={`compute-family-pill ${venueFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => { setVenueFilter('ALL'); setPaperLimit(50); }}
            >
              {t('all_venues', 'All venues')} <span className="num">({papers.length})</span>
            </button>
            <button
              type="button"
              className={`compute-family-pill ${venueFilter === 'IEEE_ALL' ? 'active' : ''}`}
              onClick={() => { setVenueFilter((prev) => (prev === 'IEEE_ALL' ? 'ALL' : 'IEEE_ALL')); setPaperLimit(50); }}
            >
              <span className="series-dot" style={{ background: '#00629B' }} />
              {t('all_ieee_venues', 'All IEEE venues')} <span className="num">({venueCounts.ieeeTotal})</span>
            </button>
            <button
              type="button"
              className={`compute-family-pill ${venueFilter === 'PEER_REVIEWED' ? 'active' : ''}`}
              onClick={() => { setVenueFilter((prev) => (prev === 'PEER_REVIEWED' ? 'ALL' : 'PEER_REVIEWED')); setPaperLimit(50); }}
            >
              {t('peer_reviewed_only', 'Peer-reviewed only')} <span className="num">({venueCounts.peerReviewed})</span>
            </button>
            {venueCounts.list
              .filter((v) => v.name !== 'Other Peer-Reviewed')
              .map((v) => (
                <button
                  key={v.name}
                  type="button"
                  className={`compute-family-pill ${venueFilter === v.name ? 'active' : ''}`}
                  onClick={() => { setVenueFilter((prev) => (prev === v.name ? 'ALL' : v.name)); setPaperLimit(50); }}
                >
                  {v.name} <span className="num">({v.count})</span>
                </button>
              ))}
          </div>

          <div className="filter-bar">
            <div className="search-wrap" style={{ minWidth: 220, flex: '1 1 220px', maxWidth: 320 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={paperQuery}
                onChange={(e) => { setPaperQuery(e.target.value); setPaperLimit(50); }}
              />
            </div>
            <select
              className="native-select"
              style={{ width: 175 }}
              value={venueFilter}
              onChange={(e) => { setVenueFilter(e.target.value); setPaperLimit(50); }}
              aria-label={t('all_venues', 'All venues')}
            >
              <option value="ALL">{t('all_venues', 'All venues')}</option>
              <option value="IEEE_ALL">{t('all_ieee_venues', 'All IEEE venues')} ({venueCounts.ieeeTotal})</option>
              <option value="PEER_REVIEWED">{t('peer_reviewed_only', 'Peer-reviewed only')} ({venueCounts.peerReviewed})</option>
              {venueCounts.list.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.count})
                </option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 165 }}
              value={catFilter}
              onChange={(e) => { setCatFilter(e.target.value); setPaperLimit(50); }}
            >
              <option value="ALL">{t('all_categories', 'All categories')}</option>
              {paperCategories.map((c) => (
                <option key={c} value={c}>{c.replaceAll('_', ' ')}</option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 165 }}
              value={paperAffilType}
              onChange={(e) => { setPaperAffilType(e.target.value as InstTypeFilter); setPaperLimit(50); }}
              aria-label={t('inst_type', 'Organization type')}
            >
              <option value="ALL">{t('affiliations', 'Author affiliations')}: {t('all', 'All')}</option>
              <option value="education">{t('inst_university', 'Universities')}</option>
              <option value="company">{t('inst_company', 'Companies')}</option>
              <option value="facility">{t('inst_lab', 'Research labs')}</option>
              <option value="other">{t('inst_other', 'Gov & nonprofit')}</option>
            </select>
            <select
              className="native-select"
              style={{ width: 100 }}
              value={yearFilter}
              onChange={(e) => { setYearFilter(e.target.value); setPaperLimit(50); }}
            >
              <option value="ALL">{t('year', 'Year')}</option>
              {paperYears.map((y) => (
                <option key={y} value={String(y)}>{y}</option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 120 }}
              value={paperSort}
              onChange={(e) => setPaperSort(e.target.value as 'citations' | 'newest')}
            >
              <option value="citations">{t('citations', 'Citations')}</option>
              <option value="newest">{t('date', 'Date')}</option>
            </select>
            <label className="affil-check-label">
              <input
                type="checkbox"
                checked={onlyAffiliated}
                onChange={(e) => { setOnlyAffiliated(e.target.checked); setPaperLimit(50); }}
              />
              <span>{t('with_affiliations_only', 'With mapped affiliations')}</span>
            </label>
            <label className="affil-check-label">
              <input
                type="checkbox"
                checked={onlyWithCode}
                onChange={(e) => { setOnlyWithCode(e.target.checked); setPaperLimit(50); }}
              />
              <span>{t('with_github_code', 'With GitHub code')}</span>
            </label>
            <div className="segmented" role="group" aria-label={t('source', 'Source')}>
              {[
                { id: 'ALL', label: t('all', 'All') },
                { id: 'curated_landmark', label: t('source_landmark', 'Landmark') },
                { id: 'openalex', label: 'OpenAlex' },
                { id: 'openreview', label: 'OpenReview' },
                { id: 'crossref', label: 'Crossref' },
                { id: 'arxiv', label: 'arXiv' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`seg-btn ${sourceFilter === s.id ? 'active' : ''}`}
                  onClick={() => { setSourceFilter(s.id); setPaperLimit(50); }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>{t('papers', 'Papers')}</th>
                  <th>{t('affiliations', 'Author affiliations')}</th>
                  <th>{t('year', 'Year')}</th>
                  <th>{t('source', 'Source')}</th>
                  <th>{t('citations', 'Citations')}</th>
                  <th>{t('locate', 'Locate')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredPapers.slice(0, paperLimit).map((p) => {
                  const mappedInsts = p.institution_ids
                    .map((id) => instById.get(id))
                    .filter((x): x is InstitutionRecord => Boolean(x));
                  return (
                    <tr key={p.id}>
                      <td style={{ maxWidth: 420 }}>
                        <a href={p.url} target="_blank" rel="noreferrer">
                          <strong>{p.title}</strong> <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                        </a>
                        <div style={{ color: 'var(--text-muted)', marginTop: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                          <span>
                            {p.authors.slice(0, 4).join(', ')}
                            {p.authors.length > 4 ? ' et al.' : ''}
                          </span>
                          {p.venue && (
                            <span
                              className={`venue-badge ${
                                (p.venue_group || '').startsWith('IEEE')
                                  ? 'ieee'
                                  : (p.venue_group || '') === 'arXiv Preprint' || p.source === 'arxiv'
                                    ? 'arxiv'
                                    : 'journal'
                              }`}
                            >
                              {p.venue}
                            </span>
                          )}
                        </div>
                        {(p.github_urls?.length || 0) > 0 && (
                          <div className="paper-code-row">
                            {(p.linked_repo_ids || []).map((rid) => {
                              const r = repoById.get(rid);
                              if (!r) return null;
                              return (
                                <span key={rid} className="code-chip-group">
                                  <a href={r.repo_url} target="_blank" rel="noreferrer" className="code-chip">
                                    <Github size={11} />
                                    <span>{r.name}</span>
                                    {typeof r.stars === 'number' && r.stars > 0 && <em>★{r.stars >= 1000 ? `${(r.stars/1000).toFixed(1)}k` : r.stars}</em>}
                                  </a>
                                  {graphNodeSet.has(rid) && onOpenRepoInGraph && (
                                    <button
                                      type="button"
                                      className="code-graph-btn"
                                      onClick={() => onOpenRepoInGraph(rid)}
                                      title={t('oss_graph_view', 'Open in relationship graph')}
                                      aria-label={`Open ${r.name} in graph`}
                                    >
                                      <Network size={11} />
                                    </button>
                                  )}
                                </span>
                              );
                            })}
                            {(p.github_urls || [])
                              .filter((u) => !(p.linked_repo_ids || []).some((rid) => repoById.get(rid)?.repo_url.toLowerCase() === u.toLowerCase()))
                              .slice(0, 2)
                              .map((u) => (
                                <a key={u} href={u} target="_blank" rel="noreferrer" className="code-chip">
                                  <Github size={11} />
                                  <span>{u.replace('https://github.com/', '')}</span>
                                </a>
                              ))}
                          </div>
                        )}
                      </td>
                      <td style={{ maxWidth: 320 }}>
                        {mappedInsts.length > 0 ? (
                          <div className="affil-chips">
                            {mappedInsts.slice(0, 4).map((inst) => (
                              <button
                                key={inst.openalex_id}
                                type="button"
                                className={`affil-chip ${typeTagClass(inst.type)}`}
                                onClick={() => onLocateInstitution(inst)}
                                title={`${inst.name} (${inst.city}, ${countryName(inst.country_code)})`}
                              >
                                <MapPin size={10} />
                                <span>{inst.name.length > 26 ? inst.name.slice(0, 25) + '…' : inst.name}</span>
                              </button>
                            ))}
                            {mappedInsts.length > 4 && (
                              <span className="dir-item-meta">+{mappedInsts.length - 4}</span>
                            )}
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>
                            {p.country_codes.slice(0, 3).map((cc) => countryName(cc)).join(', ')}
                          </span>
                        )}
                      </td>
                      <td className="num">{p.year ?? ''}</td>
                      <td>{p.source.replaceAll('_', ' ')}</td>
                      <td className="num">{p.citations !== null ? formatNumber(p.citations) : ''}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {mappedInsts.length > 0 && (
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => onLocatePaper(p)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                            title={t('show_on_globe', 'View authors on globe')}
                          >
                            <Globe2 size={13} />
                            <span>{mappedInsts.length}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredPapers.length > paperLimit && (
            <div className="pagination-bar">
              <span>{t('showing_items', 'Showing')} {Math.min(paperLimit, filteredPapers.length)} {t('of_total', 'of')} {formatNumber(filteredPapers.length)}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="export-btn" onClick={() => setPaperLimit((n) => n + 100)}>
                  {t('show_more', 'Show more')} (+100)
                </button>
                <button type="button" className="export-btn" onClick={() => setPaperLimit(filteredPapers.length)}>
                  {t('all', 'All')} ({formatNumber(filteredPapers.length)})
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
