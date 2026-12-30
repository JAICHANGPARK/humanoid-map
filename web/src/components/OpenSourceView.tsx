import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import type { OpenSourceRecord } from '../types/data';

interface OpenSourceViewProps {
  repos: OpenSourceRecord[];
  onLocate: (repo: OpenSourceRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  t: (key: string, fallback?: string) => string;
}

const CATEGORIES = [
  { id: 'ALL', label: 'All' },
  { id: 'open_hardware', label: 'Hardware' },
  { id: 'simulation_rl', label: 'Simulation' },
  { id: 'wbc_control', label: 'Control' },
  { id: 'vla_models', label: 'VLA' },
  { id: 'datasets', label: 'Datasets' },
  { id: 'teleoperation', label: 'Teleop' },
];

export function OpenSourceView({ repos, onLocate, countryName, t }: OpenSourceViewProps) {
  const [cat, setCat] = useState('ALL');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos.filter((r) => {
      if (cat !== 'ALL' && r.category !== cat) return false;
      if (
        q &&
        !`${r.name} ${r.org} ${r.summary} ${r.platforms.join(' ')} ${countryName(r.country_code)}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [repos, cat, query, countryName]);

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
                onClick={() => setCat(c.id)}
              >
                {c.id === 'ALL' ? t('all', 'All') : c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-wrap" style={{ minWidth: 260, maxWidth: 380, flex: '1 1 260px' }}>
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              className="text-input"
              placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="dir-grid">
          {filtered.map((o) => (
            <article key={o.id} className="dir-item">
              <h2 className="dir-item-title">{o.name}</h2>
              <div className="dir-item-meta">
                {o.org}, {o.city}, {countryName(o.country_code)} · {o.license} · {o.language}
              </div>
              <p className="dir-item-body">{o.summary}</p>
              <div className="dir-item-meta">
                {t('supported_platforms', 'Supported platforms')}: {o.platforms.join(', ')}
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
      </div>
    </div>
  );
}
