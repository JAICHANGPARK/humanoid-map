import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search } from 'lucide-react';
import type { CountryRecord, InvestmentRecord, PolicyRecord } from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { extractDomain, formatSourceLabel } from '../utils/urlMeta';

interface InvestmentsPoliciesViewProps {
  countries: CountryRecord[];
  investments: InvestmentRecord[];
  policies: PolicyRecord[];
  onLocatePolicy: (p: PolicyRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatUSD: (m: number | null) => string;
  t: (key: string, fallback?: string) => string;
}

export function InvestmentsPoliciesView({
  countries,
  investments,
  policies,
  onLocatePolicy,
  countryName,
  formatUSD,
  t,
}: InvestmentsPoliciesViewProps) {
  const [invQuery, setInvQuery] = useState('');
  const [invCountry, setInvCountry] = useState('ALL');
  const [invLimit, setInvLimit] = useState(50);

  const [polType, setPolType] = useState('ALL');
  const [polQuery, setPolQuery] = useState('');
  const [polLimit, setPolLimit] = useState(40);

  const topFundedCountries = useMemo(
    () =>
      [...countries]
        .filter((c) => c.tracked_funding_usd_m > 0)
        .sort((a, b) => b.tracked_funding_usd_m - a.tracked_funding_usd_m)
        .slice(0, 15),
    [countries]
  );

  const maxFunding = Math.max(1, topFundedCountries[0]?.tracked_funding_usd_m || 1);

  const invCountries = useMemo(
    () => Array.from(new Set(investments.map((i) => i.country_code))).sort(),
    [investments]
  );

  const sortedInvestments = useMemo(() => {
    const q = invQuery.trim().toLowerCase();
    return [...investments]
      .filter((inv) => {
        if (invCountry !== 'ALL' && inv.country_code !== invCountry) return false;
        if (!q) return true;
        return `${inv.entity} ${inv.round_type} ${inv.city} ${countryName(inv.country_code)} ${inv.lead_investors.join(' ')}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [investments, invQuery, invCountry, countryName]);

  const policyTypes = useMemo(
    () => Array.from(new Set(policies.map((p) => p.policy_type))).sort(),
    [policies]
  );

  const filteredPolicies = useMemo(() => {
    const q = polQuery.trim().toLowerCase();
    return policies.filter((p) => {
      if (polType !== 'ALL' && p.policy_type !== polType) return false;
      if (!q) return true;
      return `${p.title} ${p.summary} ${countryName(p.country_code)} ${p.policy_type}`
        .toLowerCase()
        .includes(q);
    });
  }, [policies, polType, polQuery, countryName]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_capital', 'Capital')}</h1>
            <p className="page-subtitle">
              {t('funding_rounds', 'Funding rounds and programs')}: <span className="num">{investments.length}</span> ·{' '}
              {t('policies_standards', 'Policies and ISO standards')}: <span className="num">{policies.length}</span>
            </p>
          </div>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadCsv('humanoid-map-investments.csv', sortedInvestments)}
          >
            <Download size={14} /> {t('export_csv', 'Export CSV')}
          </button>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 className="section-heading">{t('capital_by_country', 'Tracked capital by country')}</h2>
          <div className="bar-list">
            {topFundedCountries.map((c) => (
              <div key={c.country_code} className="bar-row">
                <span>{countryName(c.country_code, c.name_en)}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(c.tracked_funding_usd_m / maxFunding) * 100}%`,
                      background: '#BE123C',
                    }}
                  />
                </div>
                <span className="num" style={{ textAlign: 'end' }}>
                  {formatUSD(c.tracked_funding_usd_m)}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('funding_rounds', 'Funding rounds and programs')} ({sortedInvestments.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="search-wrap" style={{ minWidth: 220 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  className="text-input"
                  placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                  value={invQuery}
                  onChange={(e) => { setInvQuery(e.target.value); setInvLimit(50); }}
                />
              </div>
              <select
                className="native-select"
                style={{ width: 170 }}
                value={invCountry}
                onChange={(e) => { setInvCountry(e.target.value); setInvLimit(50); }}
              >
                <option value="ALL">{t('all_countries', 'All countries')}</option>
                {invCountries.map((cc) => (
                  <option key={cc} value={cc}>{countryName(cc)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>{t('entity', 'Entity')}</th>
                  <th>{t('layer_countries', 'Countries')}</th>
                  <th>{t('round_type', 'Round')}</th>
                  <th>{t('amount', 'Amount')}</th>
                  <th>{t('valuation', 'Valuation')}</th>
                  <th>{t('date', 'Date')}</th>
                  <th>{t('lead_investors', 'Investors')}</th>
                  <th>{t('publisher', 'Publisher')}</th>
                </tr>
              </thead>
              <tbody>
                {sortedInvestments.slice(0, invLimit).map((inv) => (
                  <tr key={inv.id}>
                    <td>
                      <strong>{inv.entity}</strong>
                    </td>
                    <td>{countryName(inv.country_code)}</td>
                    <td>{inv.round_type}</td>
                    <td className="num">{formatUSD(inv.amount_usd_m)}</td>
                    <td className="num">{formatUSD(inv.valuation_usd_m)}</td>
                    <td className="num">{inv.date}</td>
                    <td style={{ maxWidth: 230 }}>{inv.lead_investors.join(', ')}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <a href={inv.source_url} target="_blank" rel="noreferrer" className="source-link">
                        <span>{inv.source_name || extractDomain(inv.source_url)}</span>
                        <ExternalLink size={11} />
                        <span className="source-domain">{extractDomain(inv.source_url)}</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {sortedInvestments.length > invLimit && (
            <div className="pagination-bar">
              <span>Showing {Math.min(invLimit, sortedInvestments.length)} of {sortedInvestments.length}</span>
              <button type="button" className="export-btn" onClick={() => setInvLimit((n) => n + 50)}>
                {t('show_more', 'Show more')} (+50)
              </button>
            </div>
          )}
        </section>

        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('policies_standards', 'Policies and ISO standards')} ({filteredPolicies.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="search-wrap" style={{ minWidth: 210 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  className="text-input"
                  placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                  value={polQuery}
                  onChange={(e) => { setPolQuery(e.target.value); setPolLimit(40); }}
                />
              </div>
              <select
                className="native-select"
                style={{ width: 200 }}
                value={polType}
                onChange={(e) => { setPolType(e.target.value); setPolLimit(40); }}
              >
                <option value="ALL">{t('all', 'All')}</option>
                {policyTypes.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt.replaceAll('_', ' ')}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="export-btn"
                onClick={() => downloadCsv('humanoid-map-policies.csv', filteredPolicies)}
              >
                <Download size={14} /> {t('export_csv', 'Export CSV')}
              </button>
            </div>
          </div>

          <div className="dir-grid">
            {filteredPolicies.slice(0, polLimit).map((p) => (
              <article key={p.id} className="dir-item">
                <h3 className="dir-item-title">{p.title}</h3>
                <div className="dir-item-meta num">
                  {countryName(p.country_code)}, {p.year} · {p.status} · {p.policy_type.replaceAll('_', ' ')}
                </div>
                <p className="dir-item-body">{p.summary}</p>
                <div className="inline-links" style={{ marginTop: 4 }}>
                  <a href={p.source_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {formatSourceLabel(p.source_url, p.source_name)} <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => onLocatePolicy(p)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                  >
                    <MapPin size={13} /> {t('show_on_map', 'Show on map')}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {filteredPolicies.length > polLimit && (
            <div className="pagination-bar pagination-bar-flush">
              <span>Showing {Math.min(polLimit, filteredPolicies.length)} of {filteredPolicies.length}</span>
              <button type="button" className="export-btn" onClick={() => setPolLimit((n) => n + 40)}>
                {t('show_more', 'Show more')} (+40)
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
