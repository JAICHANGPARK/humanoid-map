import { useMemo, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import type { CountryRecord, InvestmentRecord, PolicyRecord } from '../types/data';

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
  const [polType, setPolType] = useState('ALL');

  const topFundedCountries = useMemo(
    () =>
      [...countries]
        .filter((c) => c.tracked_funding_usd_m > 0)
        .sort((a, b) => b.tracked_funding_usd_m - a.tracked_funding_usd_m),
    [countries]
  );

  const maxFunding = Math.max(1, topFundedCountries[0]?.tracked_funding_usd_m || 1);

  const policyTypes = useMemo(
    () => Array.from(new Set(policies.map((p) => p.policy_type))).sort(),
    [policies]
  );

  const filteredPolicies = useMemo(
    () => policies.filter((p) => polType === 'ALL' || p.policy_type === polType),
    [policies, polType]
  );

  const sortedInvestments = useMemo(
    () => [...investments].sort((a, b) => (b.date || '').localeCompare(a.date || '')),
    [investments]
  );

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
          <h2 className="section-heading">{t('funding_rounds', 'Funding rounds and programs')}</h2>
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
                </tr>
              </thead>
              <tbody>
                {sortedInvestments.map((inv) => (
                  <tr key={inv.id}>
                    <td>
                      <a href={inv.source_url} target="_blank" rel="noreferrer">
                        <strong>{inv.entity}</strong>
                      </a>
                    </td>
                    <td>{countryName(inv.country_code)}</td>
                    <td>{inv.round_type}</td>
                    <td className="num">{formatUSD(inv.amount_usd_m)}</td>
                    <td className="num">{formatUSD(inv.valuation_usd_m)}</td>
                    <td className="num">{inv.date}</td>
                    <td style={{ maxWidth: 260 }}>{inv.lead_investors.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('policies_standards', 'Policies and ISO standards')} ({filteredPolicies.length})
            </h2>
            <select
              className="native-select"
              style={{ width: 240 }}
              value={polType}
              onChange={(e) => setPolType(e.target.value)}
            >
              <option value="ALL">{t('all', 'All')}</option>
              {policyTypes.map((pt) => (
                <option key={pt} value={pt}>
                  {pt.replaceAll('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          <div className="dir-grid">
            {filteredPolicies.map((p) => (
              <article key={p.id} className="dir-item">
                <h3 className="dir-item-title">{p.title}</h3>
                <div className="dir-item-meta num">
                  {countryName(p.country_code)}, {p.year} · {p.status} · {p.policy_type.replaceAll('_', ' ')}
                </div>
                <p className="dir-item-body">{p.summary}</p>
                <div className="inline-links" style={{ marginTop: 4 }}>
                  <a href={p.source_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {t('source', 'Source')} <ExternalLink size={12} />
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
        </section>
      </div>
    </div>
  );
}
