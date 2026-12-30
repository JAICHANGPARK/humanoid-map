import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search } from 'lucide-react';
import type { CountryRecord, InstitutionRecord, PaperRecord } from '../types/data';

interface ResearchPapersViewProps {
  countries: CountryRecord[];
  institutions: InstitutionRecord[];
  papers: PaperRecord[];
  onLocateInstitution: (inst: InstitutionRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

type MetricField = 'humanoid_works_2020_2026' | 'locomotion_works_2020_2026' | 'manipulation_works_2020_2026';

export function ResearchPapersView({
  countries,
  institutions,
  papers,
  onLocateInstitution,
  countryName,
  formatNumber,
  t,
}: ResearchPapersViewProps) {
  const [metric, setMetric] = useState<MetricField>('humanoid_works_2020_2026');
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [paperQuery, setPaperQuery] = useState('');
  const [instQuery, setInstQuery] = useState('');

  const topCountries = useMemo(
    () => [...countries].sort((a, b) => b[metric] - a[metric]).slice(0, 12),
    [countries, metric]
  );

  const maxMetric = Math.max(1, topCountries[0]?.[metric] || 1);

  const filteredInsts = useMemo(() => {
    const q = instQuery.trim().toLowerCase();
    return institutions.filter((i) => {
      if (!q) return true;
      return `${i.name} ${i.city} ${countryName(i.country_code)} ${i.notable_labs.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [institutions, instQuery, countryName]);

  const filteredPapers = useMemo(() => {
    const q = paperQuery.trim().toLowerCase();
    return papers.filter((p) => {
      if (sourceFilter !== 'ALL' && p.source !== sourceFilter) return false;
      if (
        q &&
        !`${p.title} ${p.authors.join(' ')} ${p.category} ${p.country_codes.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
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
            <h1 className="page-h1">{t('nav_research', 'Research')}</h1>
            <p className="page-subtitle">
              {t('geolocated_universities', 'Universities and research labs')}:{' '}
              <span className="num">{formatNumber(institutions.length)}</span> ·{' '}
              {t('paper_catalog', 'Paper catalog')}:{' '}
              <span className="num">{formatNumber(papers.length)}</span>
            </p>
          </div>

          <div className="segmented" role="group" aria-label="Research metric">
            <button
              type="button"
              className={`seg-btn ${metric === 'humanoid_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('humanoid_works_2020_2026')}
            >
              {t('humanoid_papers', 'Humanoid papers')}
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'locomotion_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('locomotion_works_2020_2026')}
            >
              {t('locomotion_papers', 'Locomotion papers')}
            </button>
            <button
              type="button"
              className={`seg-btn ${metric === 'manipulation_works_2020_2026' ? 'active' : ''}`}
              onClick={() => setMetric('manipulation_works_2020_2026')}
            >
              {t('manipulation_papers', 'Manipulation papers')}
            </button>
          </div>
        </div>

        <p className="note-line">
          Metadata sourced via{' '}
          <a href="https://help.openalex.org/" target="_blank" rel="noreferrer">
            OpenAlex
          </a>{' '}
          (CC0) and{' '}
          <a href="https://info.arxiv.org/help/api/index.html" target="_blank" rel="noreferrer">
            arXiv API
          </a>
          . Always verify individual paper licenses at the linked publisher or arXiv page.
        </p>

        <section style={{ marginBottom: 40 }}>
          <h2 className="section-heading">{t('top_countries_research', 'Leading countries by paper count')}</h2>
          <div className="bar-list">
            {topCountries.map((c) => {
              const val = c[metric];
              const pct = (val / maxMetric) * 100;
              return (
                <div key={c.country_code} className="bar-row">
                  <span>{countryName(c.country_code, c.name_en)}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${pct}%`,
                        background:
                          metric === 'humanoid_works_2020_2026'
                            ? '#1D4ED8'
                            : metric === 'locomotion_works_2020_2026'
                              ? '#0F766E'
                              : '#C2410C',
                      }}
                    />
                  </div>
                  <span className="num" style={{ textAlign: 'end' }}>
                    {formatNumber(val)}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('geolocated_universities', 'Universities and research labs')} ({filteredInsts.length})
            </h2>
            <div className="search-wrap" style={{ minWidth: 250 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={instQuery}
                onChange={(e) => setInstQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t('layer_institutions', 'Universities')}</th>
                  <th>{t('location', 'Location')}</th>
                  <th>{t('humanoid_papers', 'Humanoid papers')}</th>
                  <th>{t('locomotion_papers', 'Locomotion papers')}</th>
                  <th>{t('notable_labs', 'Notable labs')}</th>
                  <th>{t('locate', 'Locate')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredInsts.slice(0, 30).map((inst, idx) => (
                  <tr key={inst.openalex_id}>
                    <td className="num">{idx + 1}</td>
                    <td>
                      <strong>{inst.name}</strong>
                      <div style={{ color: 'var(--text-muted)' }}>{inst.openalex_id}</div>
                    </td>
                    <td>
                      {inst.city}, {countryName(inst.country_code)}
                    </td>
                    <td className="num">{formatNumber(inst.humanoid_works_2020_2026)}</td>
                    <td className="num">{formatNumber(inst.locomotion_works_2020_2026)}</td>
                    <td style={{ maxWidth: 280 }}>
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
        </section>

        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('paper_catalog', 'Paper catalog')} ({filteredPapers.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="search-wrap" style={{ minWidth: 240 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  className="text-input"
                  placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                  value={paperQuery}
                  onChange={(e) => setPaperQuery(e.target.value)}
                />
              </div>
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
                    onClick={() => setSourceFilter(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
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
                {filteredPapers.slice(0, 60).map((p) => (
                  <tr key={p.id}>
                    <td style={{ maxWidth: 500 }}>
                      <a href={p.url} target="_blank" rel="noreferrer">
                        <strong>{p.title}</strong> <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                      </a>
                      <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>
                        {p.authors.slice(0, 4).join(', ')}
                        {p.authors.length > 4 ? ' et al.' : ''}
                      </div>
                    </td>
                    <td className="num">{p.year ?? ''}</td>
                    <td>{p.source.replaceAll('_', ' ')}</td>
                    <td className="num">{p.citations !== null ? formatNumber(p.citations) : ''}</td>
                    <td>
                      {p.country_codes
                        .slice(0, 3)
                        .map((cc) => countryName(cc))
                        .join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
