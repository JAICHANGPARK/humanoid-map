import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search } from 'lucide-react';
import type {
  CountryRecord,
  InstitutionRecord,
  PaperRecord,
  TrendsDataset,
} from '../types/data';
import { downloadCsv, downloadJson } from '../utils/exportData';
import { DonutChart, MultiLineAreaChart, StackedColumnChart } from './Charts';

interface ResearchPapersViewProps {
  countries: CountryRecord[];
  institutions: InstitutionRecord[];
  papers: PaperRecord[];
  trends: TrendsDataset;
  onLocateInstitution: (inst: InstitutionRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

type MetricField =
  | 'humanoid_works_2020_2026'
  | 'locomotion_works_2020_2026'
  | 'manipulation_works_2020_2026'
  | 'vla_works_2020_2026';

type TrendKey = 'humanoid' | 'locomotion' | 'manipulation' | 'vla';

const METRIC_TO_TREND: Record<MetricField, TrendKey> = {
  humanoid_works_2020_2026: 'humanoid',
  locomotion_works_2020_2026: 'locomotion',
  manipulation_works_2020_2026: 'manipulation',
  vla_works_2020_2026: 'vla',
};

const METRIC_COLOR: Record<MetricField, string> = {
  humanoid_works_2020_2026: '#1D4ED8',
  locomotion_works_2020_2026: '#0F766E',
  manipulation_works_2020_2026: '#C2410C',
  vla_works_2020_2026: '#6D28D9',
};

const DONUT_PALETTE = ['#1D4ED8', '#0F766E', '#C2410C', '#6D28D9', '#B45309', '#BE123C', '#5C6778'];

export function ResearchPapersView({
  countries,
  institutions,
  papers,
  trends,
  onLocateInstitution,
  countryName,
  formatNumber,
  t,
}: ResearchPapersViewProps) {
  const [metric, setMetric] = useState<MetricField>('humanoid_works_2020_2026');
  const [instCountry, setInstCountry] = useState('ALL');
  const [instQuery, setInstQuery] = useState('');
  const [instLimit, setInstLimit] = useState(50);

  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [catFilter, setCatFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [paperSort, setPaperSort] = useState<'citations' | 'newest'>('citations');
  const [paperQuery, setPaperQuery] = useState('');
  const [paperLimit, setPaperLimit] = useState(50);
  const [donutMode, setDonutMode] = useState<'source' | 'category'>('source');

  const trendKey = METRIC_TO_TREND[metric];
  const barColor = METRIC_COLOR[metric];

  const multiSeries = useMemo(
    () => [
      { id: 'vla', label: 'VLA / AI', color: '#6D28D9', values: trends.yearly.map((y) => y.vla || 0) },
      { id: 'manipulation', label: 'Manipulation', color: '#C2410C', values: trends.yearly.map((y) => y.manipulation || 0) },
      { id: 'humanoid', label: 'Humanoid', color: '#1D4ED8', values: trends.yearly.map((y) => y.humanoid || 0) },
      { id: 'locomotion', label: 'Locomotion', color: '#0F766E', values: trends.yearly.map((y) => y.locomotion || 0) },
    ],
    [trends.yearly]
  );

  const topCountries = useMemo(
    () =>
      [...countries]
        .sort((a, b) => (Number(b[metric] || 0) - Number(a[metric] || 0)))
        .slice(0, 10),
    [countries, metric]
  );

  const paperDonutItems = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of papers) {
      const k = donutMode === 'source' ? p.source : p.category;
      counts.set(k, (counts.get(k) || 0) + 1);
    }
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const top = entries.slice(0, 6);
    const rest = entries.slice(6).reduce((s, [, v]) => s + v, 0);
    const items = top.map(([k, v], i) => ({
      id: k,
      label:
        k === 'curated_landmark'
          ? 'Landmark'
          : k === 'openalex'
            ? 'OpenAlex'
            : k === 'arxiv'
              ? 'arXiv'
              : k.replaceAll('_', ' '),
      value: v,
      color: DONUT_PALETTE[i % DONUT_PALETTE.length],
    }));
    if (rest > 0) {
      items.push({
        id: '__other__',
        label: t('other_regions', 'Other'),
        value: rest,
        color: '#64748B',
      });
    }
    return items;
  }, [papers, donutMode, t]);

  const instCountries = useMemo(
    () => Array.from(new Set(institutions.map((i) => i.country_code))).sort(),
    [institutions]
  );

  const filteredInsts = useMemo(() => {
    const q = instQuery.trim().toLowerCase();
    return institutions.filter((i) => {
      if (instCountry !== 'ALL' && i.country_code !== instCountry) return false;
      if (!q) return true;
      return `${i.name} ${i.city} ${countryName(i.country_code)} ${i.notable_labs.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [institutions, instCountry, instQuery, countryName]);

  const paperCategories = useMemo(
    () => Array.from(new Set(papers.map((p) => p.category))).sort(),
    [papers]
  );
  const paperYears = useMemo(
    () =>
      Array.from(new Set(papers.map((p) => p.year).filter((y): y is number => typeof y === 'number')))
        .sort((a, b) => b - a),
    [papers]
  );

  const filteredPapers = useMemo(() => {
    const q = paperQuery.trim().toLowerCase();
    const list = papers.filter((p) => {
      if (sourceFilter !== 'ALL' && p.source !== sourceFilter) return false;
      if (catFilter !== 'ALL' && p.category !== catFilter) return false;
      if (yearFilter !== 'ALL' && String(p.year || '') !== yearFilter) return false;
      if (
        q &&
        !`${p.title} ${p.authors.join(' ')} ${p.category} ${p.venue || ''} ${p.country_codes.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
    if (paperSort === 'newest') {
      return [...list].sort((a, b) => (b.published_date || String(b.year || '')).localeCompare(a.published_date || String(a.year || '')));
    }
    return [...list].sort((a, b) => {
      const ca = typeof a.citations === 'number' ? a.citations : -1;
      const cb = typeof b.citations === 'number' ? b.citations : -1;
      if (cb !== ca) return cb - ca;
      return (b.published_date || '').localeCompare(a.published_date || '');
    });
  }, [papers, sourceFilter, catFilter, yearFilter, paperQuery, paperSort]);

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
              <span className="num">{formatNumber(papers.length)}</span> ·{' '}
              OpenAlex 2010–2026: <span className="num">{formatNumber(trends.totals[trendKey])}</span>
            </p>
          </div>

          <div className="segmented" role="group" aria-label="Research metric">
            <button
              type="button"
              className={`seg-btn ${metric === 'humanoid_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('humanoid_works_2020_2026')}
            >
              Humanoid
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'locomotion_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('locomotion_works_2020_2026')}
            >
              Locomotion
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'manipulation_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('manipulation_works_2020_2026')}
            >
              Manipulation
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'vla_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('vla_works_2020_2026')}
            >
              VLA / AI
            </button>
          </div>
        </div>

        <p className="note-line">
          Live bibliometrics via{' '}
          <a href="https://help.openalex.org/" target="_blank" rel="noreferrer">
            OpenAlex
          </a>{' '}
          (CC0) and{' '}
          <a href="https://info.arxiv.org/help/api/index.html" target="_blank" rel="noreferrer">
            arXiv API
          </a>
          . Always verify individual paper licenses at the linked publisher or arXiv page.
        </p>

        {/* Multi-track Publication Growth Chart (2010-2026) */}
        <section className="chart-card" style={{ marginBottom: 24 }}>
          <div className="chart-head">
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('chart_multi_track', 'Publication trends by track (2010–2026)')}
            </h2>
            <span className="num" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
              {formatNumber(trends.totals[trendKey])} indexed ({trendKey})
            </span>
          </div>
          <MultiLineAreaChart
            labels={trends.yearly.map((y) => String(y.year))}
            series={multiSeries}
            height={250}
            formatValue={(n) => formatNumber(n)}
            ariaLabel={t('chart_multi_track', 'Publication trends by track (2010–2026)')}
          />
        </section>

        {/* Top Countries + Paper Breakdown */}
        <div className="chart-grid-two" style={{ marginBottom: 32 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('top_countries_research', 'Leading countries by paper count')}
              </h2>
            </div>
            <StackedColumnChart
              categories={topCountries.map((c) => ({
                id: c.country_code,
                label: c.country_code,
                sublabel: countryName(c.country_code, c.name_en),
              }))}
              series={[
                {
                  id: metric,
                  label: trendKey.toUpperCase(),
                  color: barColor,
                  values: topCountries.map((c) => Number(c[metric] || 0)),
                },
              ]}
              height={230}
              formatValue={(n) => formatNumber(n)}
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
                {t('chart_paper_breakdown', 'Paper catalog breakdown')}
              </h2>
              <div className="segmented" role="group" aria-label="Breakdown mode">
                <button
                  type="button"
                  className={`seg-btn ${donutMode === 'source' ? 'active' : ''}`}
                  onClick={() => setDonutMode('source')}
                >
                  {t('by_source', 'Source')}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${donutMode === 'category' ? 'active' : ''}`}
                  onClick={() => setDonutMode('category')}
                >
                  {t('by_category', 'Category')}
                </button>
              </div>
            </div>
            <DonutChart
              items={paperDonutItems}
              centerValue={formatNumber(papers.length)}
              centerLabel={t('papers', 'Papers')}
              formatValue={(n) => formatNumber(n)}
              activeId={donutMode === 'source' ? sourceFilter : catFilter}
              onSelect={(id) => {
                if (id === '__other__') return;
                if (donutMode === 'source') {
                  setSourceFilter((prev) => (prev === id ? 'ALL' : id));
                } else {
                  setCatFilter((prev) => (prev === id ? 'ALL' : id));
                }
                setPaperLimit(50);
              }}
              ariaLabel={t('chart_paper_breakdown', 'Paper catalog breakdown')}
            />
          </section>
        </div>

        {/* Institutions Directory (500+) */}
        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('geolocated_universities', 'Universities and research labs')} ({filteredInsts.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="search-wrap" style={{ minWidth: 220 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  className="text-input"
                  placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                  value={instQuery}
                  onChange={(e) => { setInstQuery(e.target.value); setInstLimit(50); }}
                />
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
              <button
                type="button"
                className="export-btn"
                onClick={() => downloadCsv('humanoid-map-institutions.csv', filteredInsts)}
              >
                <Download size={14} /> {t('export_csv', 'Export CSV')}
              </button>
            </div>
          </div>

          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t('layer_institutions', 'Universities')}</th>
                  <th>{t('location', 'Location')}</th>
                  <th>Humanoid</th>
                  <th>Locomotion</th>
                  <th>Manip.</th>
                  <th>VLA</th>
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
                    <td>{inst.city}, {countryName(inst.country_code)}</td>
                    <td className="num">{formatNumber(inst.humanoid_works_2020_2026)}</td>
                    <td className="num">{formatNumber(inst.locomotion_works_2020_2026)}</td>
                    <td className="num">{formatNumber(inst.manipulation_works_2020_2026 || 0)}</td>
                    <td className="num">{formatNumber(inst.vla_works_2020_2026 || 0)}</td>
                    <td style={{ maxWidth: 240 }}>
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
              <span>Showing {Math.min(instLimit, filteredInsts.length)} of {filteredInsts.length}</span>
              <button type="button" className="export-btn" onClick={() => setInstLimit((n) => n + 50)}>
                {t('show_more', 'Show more')} (+50)
              </button>
            </div>
          )}
        </section>

        {/* Paper Catalog (2,959+) */}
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

          <div className="filter-bar">
            <div className="search-wrap" style={{ minWidth: 240, flex: '1 1 240px', maxWidth: 360 }}>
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
              style={{ width: 110 }}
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
              style={{ width: 140 }}
              value={paperSort}
              onChange={(e) => setPaperSort(e.target.value as 'citations' | 'newest')}
            >
              <option value="citations">{t('citations', 'Citations')}</option>
              <option value="newest">{t('date', 'Date')}</option>
            </select>
            <div className="segmented" role="group" aria-label={t('source', 'Source')}>
              {[
                { id: 'ALL', label: t('all', 'All') },
                { id: 'curated_landmark', label: 'Landmark' },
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
                  <th>{t('year', 'Year')}</th>
                  <th>{t('source', 'Source')}</th>
                  <th>{t('citations', 'Citations')}</th>
                  <th>{t('layer_countries', 'Countries')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredPapers.slice(0, paperLimit).map((p) => (
                  <tr key={p.id}>
                    <td style={{ maxWidth: 520 }}>
                      <a href={p.url} target="_blank" rel="noreferrer">
                        <strong>{p.title}</strong> <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                      </a>
                      <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>
                        {p.authors.slice(0, 4).join(', ')}
                        {p.authors.length > 4 ? ' et al.' : ''}
                        {p.venue ? ` · ${p.venue}` : ''}
                      </div>
                    </td>
                    <td className="num">{p.year ?? ''}</td>
                    <td>{p.source.replaceAll('_', ' ')}</td>
                    <td className="num">{p.citations !== null ? formatNumber(p.citations) : ''}</td>
                    <td>
                      {p.country_codes.slice(0, 3).map((cc) => countryName(cc)).join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredPapers.length > paperLimit && (
            <div className="pagination-bar">
              <span>Showing {Math.min(paperLimit, filteredPapers.length)} of {formatNumber(filteredPapers.length)}</span>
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
