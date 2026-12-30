import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search, Star } from 'lucide-react';
import type { OpenSourceRecord } from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { DonutChart, StackedColumnChart } from './Charts';

const OSS_CAT_COLOR: Record<string, string> = {
  simulation_rl: '#1D4ED8',
  vla_models: '#6D28D9',
  wbc_control: '#0F766E',
  teleoperation: '#C2410C',
  open_hardware: '#B45309',
  datasets: '#BE123C',
};

interface OpenSourceViewProps {
  repos: OpenSourceRecord[];
  onLocate: (repo: OpenSourceRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  t: (key: string, fallback?: string) => string;
}

const CATEGORIES = [
  { id: 'ALL', key: 'all', fallback: 'All' },
  { id: 'open_hardware', key: 'oss_hardware', fallback: 'Hardware' },
  { id: 'simulation_rl', key: 'oss_simulation', fallback: 'Simulation' },
  { id: 'wbc_control', key: 'oss_control', fallback: 'Control' },
  { id: 'vla_models', key: 'track_vla', fallback: 'VLA' },
  { id: 'datasets', key: 'oss_datasets', fallback: 'Datasets' },
  { id: 'teleoperation', key: 'oss_teleop', fallback: 'Teleop' },
];

export function OpenSourceView({ repos, onLocate, countryName, t }: OpenSourceViewProps) {
  const [cat, setCat] = useState('ALL');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'stars' | 'updated' | 'name'>('stars');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(48);
  const [catMetric, setCatMetric] = useState<'repos' | 'stars'>('repos');

  const countries = useMemo(
    () => Array.from(new Set(repos.map((r) => r.country_code))).sort(),
    [repos]
  );

  const categoryDonut = useMemo(() => {
    const totals = new Map<string, number>();
    for (const r of repos) {
      totals.set(r.category, (totals.get(r.category) || 0) + (catMetric === 'stars' ? (r.stars || 0) : 1));
    }
    return CATEGORIES.filter((c) => c.id !== 'ALL')
      .map((c) => ({
        id: c.id,
        label: t(c.key, c.fallback),
        value: totals.get(c.id) || 0,
        color: OSS_CAT_COLOR[c.id] || '#64748B',
      }))
      .sort((a, b) => b.value - a.value);
  }, [repos, catMetric, t]);

  const totalMetricVal = useMemo(
    () => categoryDonut.reduce((s, x) => s + x.value, 0),
    [categoryDonut]
  );

  const topOssCountries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      counts.set(r.country_code, (counts.get(r.country_code) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, [repos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = repos.filter((r) => {
      if (cat !== 'ALL' && r.category !== cat) return false;
      if (countryFilter !== 'ALL' && r.country_code !== countryFilter) return false;
      if (
        q &&
        !`${r.name} ${r.org} ${r.summary} ${r.platforms.join(' ')} ${(r.topics || []).join(' ')} ${countryName(r.country_code)}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'updated') return (b.pushed_at || '').localeCompare(a.pushed_at || '');
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.stars ?? 0) - (a.stars ?? 0);
    });
  }, [repos, cat, countryFilter, sortBy, query, countryName]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_opensource', 'Open source')}</h1>
            <p className="page-subtitle">
              <span className="num">{filtered.length}</span> / <span className="num">{repos.length}</span>
            </p>
          </div>
          <div className="segmented" role="group" aria-label="Category">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`seg-btn ${cat === c.id ? 'active' : ''}`}
                onClick={() => { setCat(c.id); setLimit(48); }}
              >
                {t(c.key, c.fallback)}
              </button>
            ))}
          </div>
        </div>

        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_oss_by_category', 'Open source by category')}
              </h2>
              <div className="segmented" role="group" aria-label="Metric">
                <button
                  type="button"
                  className={`seg-btn ${catMetric === 'repos' ? 'active' : ''}`}
                  onClick={() => setCatMetric('repos')}
                >
                  {t('repositories', 'Repositories')}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${catMetric === 'stars' ? 'active' : ''}`}
                  onClick={() => setCatMetric('stars')}
                >
                  {t('stars', 'Stars')}
                </button>
              </div>
            </div>
            <DonutChart
              items={categoryDonut}
              centerValue={
                catMetric === 'stars'
                  ? `${Math.round(totalMetricVal / 1000)}k`
                  : String(totalMetricVal)
              }
              centerLabel={catMetric === 'stars' ? t('stars', 'Stars') : t('repositories', 'Repositories')}
              formatValue={(n) => (catMetric === 'stars' ? n.toLocaleString() : String(n))}
              activeId={cat}
              onSelect={(id) => {
                setCat((prev) => (prev === id ? 'ALL' : id));
                setLimit(48);
              }}
              ariaLabel={t('chart_oss_by_category', 'Open source by category')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_oss_by_country', 'Top countries by repositories')}
              </h2>
            </div>
            <StackedColumnChart
              categories={topOssCountries.map(([cc]) => ({
                id: cc,
                label: cc,
                sublabel: countryName(cc),
              }))}
              series={[
                {
                  id: 'repos',
                  label: t('repositories', 'Repositories'),
                  color: '#B45309',
                  values: topOssCountries.map(([, n]) => n),
                },
              ]}
              height={216}
              onBarClick={(cc) => {
                setCountryFilter((prev) => (prev === cc ? 'ALL' : cc));
                setLimit(48);
              }}
              ariaLabel={t('chart_oss_by_country', 'Top countries by repositories')}
            />
          </section>
        </div>

        <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', flex: '1 1 auto' }}>
            <div className="search-wrap" style={{ minWidth: 240, maxWidth: 340, flex: '1 1 240px' }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setLimit(48); }}
              />
            </div>
            <select
              className="native-select"
              style={{ width: 165 }}
              value={countryFilter}
              onChange={(e) => { setCountryFilter(e.target.value); setLimit(48); }}
            >
              <option value="ALL">{t('all_countries', 'All countries')}</option>
              {countries.map((cc) => (
                <option key={cc} value={cc}>{countryName(cc)}</option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 145 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'stars' | 'updated' | 'name')}
              aria-label={t('sort_by', 'Sort by')}
            >
              <option value="stars">{t('stars', 'Stars')}</option>
              <option value="updated">{t('date', 'Date')}</option>
              <option value="name">A–Z</option>
            </select>
          </div>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadCsv('humanoid-map-opensource.csv', filtered)}
          >
            <Download size={14} /> {t('export_csv', 'Export CSV')}
          </button>
        </div>

        <div className="dir-grid">
          {filtered.slice(0, limit).map((o) => (
            <article key={o.id} className="dir-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <h2 className="dir-item-title">{o.name}</h2>
                {typeof o.stars === 'number' && o.stars > 0 && (
                  <span className="star-pill num">
                    <Star size={13} fill="currentColor" aria-hidden="true" />
                    {o.stars.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="dir-item-meta">
                {o.org}, {o.city}, {countryName(o.country_code)} · {o.license} · {o.language}
                {o.pushed_at ? ` · ${o.pushed_at}` : ''}
              </div>
              <p className="dir-item-body">{o.summary}</p>
              <div className="dir-item-meta">
                {t('supported_platforms', 'Supported platforms')}: {o.platforms.join(', ')}
                {typeof o.forks === 'number' && o.forks > 0 ? ` · ${o.forks.toLocaleString()} forks` : ''}
              </div>
              <div className="inline-links" style={{ marginTop: 4 }}>
                <a href={o.repo_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {t('view_on_github', 'View on GitHub')} <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  className="text-action"
                  onClick={() => onLocate(o)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                >
                  <MapPin size={13} /> {t('show_on_map', 'Show on map')}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length > limit && (
          <div className="pagination-bar pagination-bar-flush">
            <span>{t('showing_items', 'Showing')} {Math.min(limit, filtered.length)} {t('of_total', 'of')} {filtered.length}</span>
            <button type="button" className="export-btn" onClick={() => setLimit((n) => n + 48)}>
              {t('show_more', 'Show more')} (+48)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
