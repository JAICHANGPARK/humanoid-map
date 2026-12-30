import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import type { RobotRecord } from '../types/data';

interface RobotsMarketViewProps {
  robots: RobotRecord[];
  onLocate: (robot: RobotRecord) => void;
  t: (key: string, fallback?: string) => string;
}

const FORECASTS = [
  { label: 'TrendForce (2025–26)', horizon: 'Near-term pilots', value: '$1B', sub: '50k–90k pilot/early commercial shipments', pct: 8, color: '#38bdf8' },
  { label: 'Goldman Sachs (Base)', horizon: '2035', value: '$38B', sub: '~1.4M annual units (up 6x vs prior est.)', pct: 28, color: '#a855f7' },
  { label: 'Goldman Sachs (Blue-Sky)', horizon: '2035', value: '$205B', sub: 'Accelerated consumer & care adoption', pct: 62, color: '#10b981' },
  { label: 'Morgan Stanley', horizon: '2050', value: '$5T', sub: '~1B active humanoids globally', pct: 100, color: '#f43f5e' },
];

const BOM_BREAKDOWN = [
  { label: 'Actuators & Screws', pct: 55, color: '#a855f7' },
  { label: 'Dexterous Hands & Tactile', pct: 18, color: '#38bdf8' },
  { label: 'Compute, Sensors & Battery', pct: 17, color: '#10b981' },
  { label: 'Structure & Assembly', pct: 10, color: '#f59e0b' },
];

export function RobotsMarketView({ robots, onLocate, t }: RobotsMarketViewProps) {
  const [query, setQuery] = useState('');
  const [formFactor, setFormFactor] = useState('ALL');
  const [stage, setStage] = useState('ALL');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return robots.filter((r) => {
      if (formFactor !== 'ALL' && r.form_factor !== formFactor) return false;
      if (stage !== 'ALL' && r.commercialization_stage !== stage) return false;
      if (q && !`${r.name} ${r.company} ${r.city} ${r.country_code}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [robots, query, formFactor, stage]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-title">
              {t('layer_robots', 'Humanoid Robots')} &amp; {t('layer_market', 'Market Size')}
            </h1>
            <p className="page-subtitle">
              Global market forecasts (Goldman Sachs, Morgan Stanley, TrendForce), BOM breakdown, and {robots.length}{' '}
              tracked platforms worldwide.
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <h2 className="card-title">Global Market Forecast Horizons (Log-Scaled Visual)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FORECASTS.map((f) => (
                <div key={f.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                    <strong>
                      {f.label} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>· {f.horizon}</span>
                    </strong>
                    <span className="mono" style={{ color: f.color, fontWeight: 700 }}>
                      {f.value}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${f.pct}%`, background: f.color }} />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 3 }}>{f.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="card-title">Estimated Humanoid BOM Cost Share</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {BOM_BREAKDOWN.map((b) => (
                <div key={b.label} className="bar-row" style={{ gridTemplateColumns: '185px 1fr 48px' }}>
                  <span>{b.label}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${b.pct}%`, background: b.color }} />
                  </div>
                  <span className="mono" style={{ textAlign: 'end', color: b.color }}>
                    ~{b.pct}%
                  </span>
                </div>
              ))}
            </div>
            <div className="callout" style={{ marginTop: 6 }}>
              Price compression curve: legacy research humanoids ($150K–$250K) → 2025–2026 mass-production targets
              ($12K–$30K: EngineAI PM01 ~$12K, Unitree G1 $16K+, K-Bot $9K–$15K, Tesla Optimus target $20K–$30K).
            </div>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-box" style={{ minWidth: 260 }}>
            <Search size={14} />
            <input
              type="text"
              className="search-input"
              placeholder={t('search_placeholder', 'Search robots, OEMs, cities...')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select className="dock-select" style={{ width: 210 }} value={formFactor} onChange={(e) => setFormFactor(e.target.value)}>
            <option value="ALL">All Form Factors</option>
            <option value="bipedal_humanoid">Bipedal Humanoid</option>
            <option value="wheeled_humanoid">Wheeled Humanoid</option>
            <option value="upper_body_humanoid">Upper-Body Humanoid</option>
            <option value="android">Android</option>
            <option value="quadruped_cheetahroid">Cheetaroid / Quadruped Ref.</option>
          </select>

          <select className="dock-select" style={{ width: 170 }} value={stage} onChange={(e) => setStage(e.target.value)}>
            <option value="ALL">All Stages</option>
            <option value="commercial">Commercial</option>
            <option value="pilot">Pilot</option>
            <option value="rd">R&amp;D</option>
          </select>

          <span className="badge cyan">{filtered.length} shown</span>
        </div>

        <div className="grid-3">
          {filtered.map((r) => (
            <div key={r.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <h3 className="card-title">{r.name}</h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {r.company} · {r.city}, {r.country_code}
                  </div>
                </div>
                <span className="badge violet">{r.commercialization_stage}</span>
              </div>

              <div className="tag-row">
                <span className="badge">{r.form_factor.replaceAll('_', ' ')}</span>
                {r.dof !== null && <span className="badge cyan">{r.dof} DOF</span>}
                {r.height_cm !== null && <span className="badge">{r.height_cm} cm</span>}
                {r.payload_kg !== null && <span className="badge emerald">{r.payload_kg} kg load</span>}
                {r.estimated_price_usd && <span className="badge amber">{r.estimated_price_usd}</span>}
              </div>

              {r.notes && (
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {r.notes}
                </p>
              )}

              <div className="tag-row" style={{ marginTop: 'auto' }}>
                <button type="button" className="btn-primary" style={{ padding: '6px 10px', fontSize: '0.74rem' }} onClick={() => onLocate(r)}>
                  <MapPin size={12} /> Show on Map
                </button>
                <a className="badge" href={r.official_url} target="_blank" rel="noreferrer">
                  Site <ExternalLink size={11} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
