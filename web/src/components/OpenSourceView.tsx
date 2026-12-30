import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import type { OpenSourceRecord } from '../types/data';

interface OpenSourceViewProps {
  repos: OpenSourceRecord[];
  onLocate: (repo: OpenSourceRecord) => void;
  t: (key: string, fallback?: string) => string;
}

const CATEGORIES = [
  { id: 'ALL', label: 'All' },
  { id: 'open_hardware', label: 'Open Hardware' },
  { id: 'simulation_rl', label: 'Simulation & RL' },
  { id: 'wbc_control', label: 'WBC & Control' },
  { id: 'vla_models', label: 'VLA Models' },
  { id: 'datasets', label: 'Datasets' },
  { id: 'teleoperation', label: 'Teleoperation' },
];

export function OpenSourceView({ repos, onLocate, t }: OpenSourceViewProps) {
  const [cat, setCat] = useState('ALL');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos.filter((r) => {
      if (cat !== 'ALL' && r.category !== cat) return false;
      if (q && !`${r.name} ${r.org} ${r.summary} ${r.platforms.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [repos, cat, query]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-title">{t('layer_opensource', 'Open Source Repositories')}</h1>
            <p className="page-subtitle">
              Full-stack open-source humanoid ecosystem across hardware, simulation, whole-body control, VLA models,
              datasets, and teleoperation.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-box" style={{ minWidth: 260 }}>
            <Search size={14} />
            <input
              type="text"
              className="search-input"
              placeholder="Search repos, orgs, platforms..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="tab-pills">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`tab-pill ${cat === c.id ? 'active' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((o) => (
            <div key={o.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <h3 className="card-title">{o.name}</h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {o.org} · {o.city}, {o.country_code}
                  </div>
                </div>
                <span className="badge amber">{o.category.replaceAll('_', ' ')}</span>
              </div>

              <div className="tag-row">
                <span className="badge">{o.license}</span>
                <span className="badge cyan">{o.language}</span>
              </div>

              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {o.summary}
              </p>

              <div className="tag-row">
                {o.platforms.slice(0, 4).map((p) => (
                  <span key={p} className="badge emerald">
                    {p}
                  </span>
                ))}
              </div>

              <div className="tag-row" style={{ marginTop: 'auto' }}>
                <a className="btn-primary" style={{ padding: '6px 10px', fontSize: '0.74rem' }} href={o.repo_url} target="_blank" rel="noreferrer">
                  GitHub <ExternalLink size={12} />
                </a>
                <button type="button" className="badge" style={{ cursor: 'pointer' }} onClick={() => onLocate(o)}>
                  <MapPin size={11} /> Map
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
