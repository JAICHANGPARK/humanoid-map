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

interface ResearchPapersViewProps {
  countries: CountryRecord[];
  institutions: InstitutionRecord[];
  papers: PaperRecord[];
  trends: TrendsDataset;
  repos?: OpenSourceRecord[];
  graphNodeIds?: string[];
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
  onOpenRepoInGraph,
  onLocateInstitution,
  onLocatePaper,
  countryName,
  formatNumber,
  t,
}: ResearchPapersViewProps) {
  const [metric, setMetric] = useState<MetricField>('humanoid_works_2020_2026');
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
        .slice(0, 15),
    [countries, metric]
  );
  const maxMetric = Math.max(1, Number(topCountries[0]?.[metric] || 1));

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
        <section style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('yearly_trends', 'Yearly publication trends (2010–2026)')}
            </h2>
            <span className="num" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
              {formatNumber(trends.totals[trendKey] || 0)} {t('unit_indexed', 'total indexed works')}
            </span>
          </div>
          <div className="trend-chart" role="img" aria-label={t('yearly_trends', 'Yearly publication trends (2010–2026)')}>
            {trends.yearly.map((pt) => {
              const v = pt[trendKey] || 0;
              const pct = Math.max(2, (v / maxTrend) * 100);
              return (
                <div key={pt.year} className="trend-col" title={`${pt.year}: ${formatNumber(v)}`}>
                  <span className="trend-val num">
                    {v >= 1000 ? `${(v / 1000).toFixed(1)}k` : formatNumber(v)}
                  </span>
                  <div className="trend-bar-wrap">
                    <div className="trend-bar" style={{ height: `${pct}%`, background: barColor }} />
                  </div>
                  <span className="trend-year num">{String(pt.year).slice(2)}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Top 15 Countries */}
        <section style={{ marginBottom: 40 }}>
          <h2 className="section-heading">{t('top_countries_research', 'Leading countries by paper count')}</h2>
          <div className="bar-list">
            {topCountries.map((c) => {
              const val = Number(c[metric] || 0);
              const pct = (val / maxMetric) * 100;
              return (
                <div key={c.country_code} className="bar-row">
                  <span>{countryName(c.country_code, c.name_en)}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${pct}%`, background: barColor }} />
                  </div>
                  <span className="num" style={{ textAlign: 'end' }}>
                    {formatNumber(val)}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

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
