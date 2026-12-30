import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import type { RobotRecord } from '../types/data';

interface RobotsMarketViewProps {
  robots: RobotRecord[];
  onLocate: (robot: RobotRecord) => void;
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
  return '#5C6778';
}

export function RobotsMarketView({
  robots,
  onLocate,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
}: RobotsMarketViewProps) {
  const [query, setQuery] = useState('');
  const [formFactor, setFormFactor] = useState('ALL');
  const [stage, setStage] = useState('ALL');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return robots.filter((r) => {
      if (formFactor !== 'ALL' && r.form_factor !== formFactor) return false;
      if (stage !== 'ALL' && r.commercialization_stage !== stage) return false;
      if (
        q &&
        !`${r.name} ${r.company} ${r.city} ${countryName(r.country_code)} ${r.country_code}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [robots, query, formFactor, stage, countryName]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_robots', 'Robots')}</h1>
            <p className="page-subtitle">
              {t('market_forecasts', 'Market forecasts')}, {t('bom_breakdown', 'Component cost share')},{' '}
              <span className="num">{robots.length}</span>
            </p>
          </div>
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
              $12,000 to $30,000 as actuators and planetary roller screws scale.
            </p>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-wrap" style={{ minWidth: 260, flex: '1 1 260px', maxWidth: 360 }}>
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              className="text-input"
              placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="native-select"
            style={{ width: 210 }}
            value={formFactor}
            onChange={(e) => setFormFactor(e.target.value)}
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
            style={{ width: 170 }}
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            aria-label={t('stage', 'Stage')}
          >
            <option value="ALL">{t('stage_all', 'All stages')}</option>
            <option value="commercial">{t('stage_commercial', 'Commercial')}</option>
            <option value="pilot">{t('stage_pilot', 'Pilot')}</option>
            <option value="rd">{t('stage_rd', 'R&D')}</option>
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
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.name}</strong>
                    {r.notes && (
                      <div style={{ color: 'var(--text-muted)', maxWidth: 280, marginTop: 2 }}>
                        {r.notes}
                      </div>
                    )}
                  </td>
                  <td>
                    <div>{r.company}</div>
                    <div style={{ color: 'var(--text-muted)' }}>
                      {r.city}, {countryName(r.country_code)}
                    </div>
                  </td>
                  <td>{formFactorLabel(r.form_factor)}</td>
                  <td className="num" style={{ whiteSpace: 'nowrap' }}>{r.dof ?? 'n/a'}</td>
                  <td className="num" style={{ whiteSpace: 'nowrap' }}>{r.height_cm ? `${r.height_cm} cm` : 'n/a'}</td>
                  <td className="num" style={{ whiteSpace: 'nowrap' }}>{r.payload_kg ? `${r.payload_kg} kg` : 'n/a'}</td>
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
                      <a href={r.official_url} target="_blank" rel="noreferrer" aria-label={t('official_site', 'Official site')}>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
