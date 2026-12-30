import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import type { CountryRecord, InstitutionRecord, PaperRecord } from '../types/data';

interface ResearchPapersViewProps {
  countries: CountryRecord[];
  institutions: InstitutionRecord[];
  papers: PaperRecord[];
  onLocateInstitution: (inst: InstitutionRecord) => void;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

type MetricField = 'humanoid_works_2020_2026' | 'locomotion_works_2020_2026' | 'manipulation_works_2020_2026';

export function ResearchPapersView({
  countries,
  institutions,
  papers,
  onLocateInstitution,
  formatNumber,
  t,
}: ResearchPapersViewProps) {
  const [metric, setMetric] = useState<MetricField>('humanoid_works_2020_2026');
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [paperQuery, setPaperQuery] = useState('');
  const [instQuery, setInstQuery] = useState('');

  const topCountries = useMemo(() => {
    return [...countries].sort((a, b) => b[metric] - a[metric]).slice(0, 12);
  }, [countries, metric]);

  const maxMetric = Math.max(1, topCountries[0]?.[metric] || 1);

  const filteredInsts = useMemo(() => {
    const q = instQuery.trim().toLowerCase();
    return institutions.filter((i) => {
      if (!q) return true;
      return `${i.name} ${i.city} ${i.country_code} ${i.notable_labs.join(' ')}`.toLowerCase().includes(q);
    });
  }, [institutions, instQuery]);

  const filteredPapers = useMemo(() => {
    const q = paperQuery.trim().toLowerCase();
    return papers.filter((p) => {
      if (sourceFilter !== 'ALL' && p.source !== sourceFilter) return false;
      if (q && !`${p.title} ${p.authors.join(' ')} ${p.category} ${p.country_codes.join(' ')}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [papers, sourceFilter, paperQuery]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-title">{t('layer_research', 'Research & Papers')}</h1>
            <p className="page-subtitle">
              Live OpenAlex bibliometrics (2020–2026), {institutions.length} geolocated universities/labs (ROR + WGS84),
              and {papers.length} papers (Curated + OpenAlex + arXiv).
            </p>
          </div>
          <div className="tab-pills">
            <button
              type="button"
              className={`tab-pill ${metric === 'humanoid_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('humanoid_works_2020_2026')}
            >
              Humanoid
            </button>
            <button
              type="button"
              className={`tab-pill ${metric === 'locomotion_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('locomotion_works_2020_2026')}
            >
              Locomotion (T10879)
            </button>
            <button
              type="button"
              className={`tab-pill ${metric === 'manipulation_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('manipulation_works_2020_2026')}
            >
              Manipulation (T10653)
            </button>
          </div>
        </div>

        <div className="callout" style={{ marginBottom: 18 }}>
          <strong>Attribution &amp; License Notice:</strong> Academic metadata sourced via{' '}
          <a href="https://help.openalex.org/" target="_blank" rel="noreferrer">
            OpenAlex
          </a>{' '}
          (CC0 metadata) and{' '}
          <a href="https://info.arxiv.org/help/api/index.html" target="_blank" rel="noreferrer">
            arXiv API
          </a>
          . Always check the license of individual papers at their publisher/arXiv URLs before redistribution.
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <h2 className="card-title">Top 12 Countries by OpenAlex Research Output (2020–2026)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {topCountries.map((c) => {
              const val = c[metric];
              const pct = (val / maxMetric) * 100;
              return (
                <div key={c.country_code} className="bar-row">
                  <span>
                    <strong className="mono">{c.country_code}</strong> {c.name_en}
                  </span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${pct}%`,
                        background:
                          metric === 'humanoid_works_2020_2026'
                            ? '#38bdf8'
                            : metric === 'locomotion_works_2020_2026'
                              ? '#10b981'
                              : '#a855f7',
                      }}
                    />
                  </div>
                  <span className="mono" style={{ textAlign: 'end' }}>
                    {formatNumber(val)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <h2 className="card-title" style={{ marginBottom: 10 }}>
          Geolocated Universities &amp; Research Labs ({filteredInsts.length} / {institutions.length})
        </h2>
        <div className="toolbar">
          <div className="search-box" style={{ minWidth: 260 }}>
            <Search size={14} />
            <input
              type="text"
              className="search-input"
              placeholder="Filter universities, cities, labs..."
              value={instQuery}
              onChange={(e) => setInstQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="table-wrap" style={{ marginBottom: 28 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Institution</th>
                <th>Location</th>
                <th>Humanoid</th>
                <th>Locomotion</th>
                <th>Notable Labs</th>
                <th>Map</th>
              </tr>
            </thead>
            <tbody>
              {filteredInsts.slice(0, 30).map((inst, idx) => (
                <tr key={inst.openalex_id}>
                  <td className="mono">{idx + 1}</td>
                  <td>
                    <strong>{inst.name}</strong>
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {inst.openalex_id}
                    </div>
                  </td>
                  <td>
                    {inst.city}, {inst.country_code}
                  </td>
                  <td className="mono" style={{ color: '#38bdf8' }}>
                    {formatNumber(inst.humanoid_works_2020_2026)}
                  </td>
                  <td className="mono">{formatNumber(inst.locomotion_works_2020_2026)}</td>
                  <td style={{ maxWidth: 260 }}>
                    {inst.notable_labs.length > 0 ? inst.notable_labs.join(', ') : '—'}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="badge emerald"
                      style={{ cursor: 'pointer' }}
                      onClick={() => onLocateInstitution(inst)}
                    >
                      <MapPin size={11} /> Locate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="card-title" style={{ marginBottom: 10 }}>
          Paper Catalog ({filteredPapers.length} / {papers.length})
        </h2>
        <div className="toolbar">
          <div className="search-box" style={{ minWidth: 280 }}>
            <Search size={14} />
            <input
              type="text"
              className="search-input"
              placeholder="Search titles, authors, categories..."
              value={paperQuery}
              onChange={(e) => setPaperQuery(e.target.value)}
            />
          </div>
          <div className="tab-pills">
            {['ALL', 'curated_landmark', 'openalex', 'arxiv'].map((s) => (
              <button
                key={s}
                type="button"
                className={`tab-pill ${sourceFilter === s ? 'active' : ''}`}
                onClick={() => setSourceFilter(s)}
              >
                {s === 'ALL' ? 'All Sources' : s.replaceAll('_', ' ')}
              </button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Year</th>
                <th>Source</th>
                <th>Citations</th>
                <th>Countries</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              {filteredPapers.slice(0, 60).map((p) => (
                <tr key={p.id}>
                  <td style={{ maxWidth: 460 }}>
                    <strong>{p.title}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {p.authors.slice(0, 4).join(', ')}
                      {p.authors.length > 4 ? ' et al.' : ''}
                    </div>
                  </td>
                  <td className="mono">{p.year ?? '—'}</td>
                  <td>
                    <span
                      className={`badge ${
                        p.source === 'curated_landmark' ? 'cyan' : p.source === 'arxiv' ? 'amber' : 'emerald'
                      }`}
                    >
                      {p.source}
                    </span>
                  </td>
                  <td className="mono">{p.citations !== null ? formatNumber(p.citations) : '—'}</td>
                  <td className="mono">{p.country_codes.slice(0, 4).join(', ') || '—'}</td>
                  <td>
                    <a href={p.url} target="_blank" rel="noreferrer" className="badge">
                      Open <ExternalLink size={11} />
                    </a>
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
