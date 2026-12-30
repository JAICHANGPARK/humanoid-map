import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search } from 'lucide-react';
import type { RobotRecord, SupplyChainRecord } from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { extractDomain } from '../utils/urlMeta';
import { RobotVisual } from './RobotVisual';

interface RobotsMarketViewProps {
  robots: RobotRecord[];
  supplyChain: SupplyChainRecord[];
  onLocate: (robot: RobotRecord) => void;
  onLocateSupplyChain: (s: SupplyChainRecord) => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
}

const FORECASTS = [
  { label: 'TrendForce (2025 to 2026)', value: '$1B', note: '50k to 90k early shipments', pct: 8, color: '#1D4ED8' },
  { label: 'Goldman Sachs base (2035)', value: '$38B', note: '1.4M annual units', pct: 28, color: '#0F766E' },
  { label: 'Goldman Sachs optimistic (2035)', value: '$205B', note: 'Broader industrial and care adoption', pct: 62, color: '#C2410C' },
  { label: 'Morgan Stanley (2050)', value: '$5T', note: 'About 1B active units globally', pct: 100, color: '#BE123C' },
];

const BOM_BREAKDOWN = [
  { label: 'Actuators and screws', pct: 55, color: '#1D4ED8' },
  { label: 'Dexterous hands and tactile', pct: 18, color: '#0F766E' },
  { label: 'Compute, sensors, battery', pct: 17, color: '#C2410C' },
  { label: 'Structure and assembly', pct: 10, color: '#5C6778' },
];

function stageDotColor(stage: string): string {
  if (stage === 'commercial') return '#0F766E';
  if (stage === 'pilot') return '#B45309';
  if (stage === 'historical') return '#1D4ED8';
  return '#5C6778';
}

export function RobotsMarketView({
  robots,
  supplyChain,
  onLocate,
  onLocateSupplyChain,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
}: RobotsMarketViewProps) {
  const [query, setQuery] = useState('');
  const [formFactor, setFormFactor] = useState('ALL');
  const [stage, setStage] = useState('ALL');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'dof' | 'payload' | 'year'>('name');
  const [robotLimit, setRobotLimit] = useState(50);

  const [scQuery, setScQuery] = useState('');
  const [scCategory, setScCategory] = useState('ALL');
  const [scCountry, setScCountry] = useState('ALL');
  const [scLimit, setScLimit] = useState(40);

  const robotCountries = useMemo(
    () => Array.from(new Set(robots.map((r) => r.country_code))).sort(),
    [robots]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = robots.filter((r) => {
      if (formFactor !== 'ALL' && r.form_factor !== formFactor) return false;
      if (stage !== 'ALL' && r.commercialization_stage !== stage) return false;
      if (countryFilter !== 'ALL' && r.country_code !== countryFilter) return false;
      if (
        q &&
        !`${r.name} ${r.company} ${r.city} ${countryName(r.country_code)} ${r.country_code} ${r.actuator_type || ''}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'dof') return (b.dof ?? -1) - (a.dof ?? -1);
      if (sortBy === 'payload') return (b.payload_kg ?? -1) - (a.payload_kg ?? -1);
      if (sortBy === 'year') return (b.release_year ?? 0) - (a.release_year ?? 0);
      return a.name.localeCompare(b.name);
    });
  }, [robots, query, formFactor, stage, countryFilter, sortBy, countryName]);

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
              {t('market_forecasts', 'Market forecasts')}, {t('bom_breakdown', 'Component cost share')},{' '}
              <span className="num">{robots.length}</span> platforms ·{' '}
              <span className="num">{supplyChain.length}</span> suppliers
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

        <div className="split-two">
          <div>
            <h2 className="section-heading">{t('market_forecasts', 'Market forecasts')}</h2>
            <div className="bar-list">
              {FORECASTS.map((f) => (
                <div key={f.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: 4 }}>
                    <span>{f.label}</span>
                    <strong className="num">{f.value}</strong>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${f.pct}%`, background: f.color }} />
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginTop: 2 }}>
                    {f.note}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-heading">{t('bom_breakdown', 'Component cost share')}</h2>
            <div className="bar-list">
              {BOM_BREAKDOWN.map((b) => (
                <div key={b.label} className="bar-row" style={{ gridTemplateColumns: 'minmax(160px, 210px) 1fr 48px' }}>
                  <span>{b.label}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${b.pct}%`, background: b.color }} />
                  </div>
                  <span className="num" style={{ textAlign: 'end', color: 'var(--text-secondary)' }}>
                    {b.pct}%
                  </span>
                </div>
              ))}
            </div>
            <p className="sheet-prose" style={{ marginTop: 18 }}>
              Research prototypes historically cost $150,000 to $250,000. Recent production targets fall into
              $5,000 to $30,000 as QDD actuators, hollow-cup motors, and planetary roller screws scale.
            </p>
          </div>
        </div>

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
            style={{ width: 130 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'dof' | 'payload' | 'year')}
            aria-label={t('sort_by', 'Sort by')}
          >
            <option value="name">A–Z</option>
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
                  <td className="num">{r.estimated_price_usd || t('undisclosed', 'Undisclosed')}</td>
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
            <span>Showing {Math.min(robotLimit, filtered.length)} of {filtered.length}</span>
            <button type="button" className="export-btn" onClick={() => setRobotLimit((n) => n + 50)}>
              {t('show_more', 'Show more')} (+50)
            </button>
          </div>
        )}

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
                  {s.used_by.length > 0 ? ` — ${s.used_by.join(', ')}` : ''}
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
              <span>Showing {Math.min(scLimit, filteredSc.length)} of {filteredSc.length}</span>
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
