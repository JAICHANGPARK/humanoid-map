import { useMemo, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import type { CountryRecord, InvestmentRecord, PolicyRecord } from '../types/data';

interface InvestmentsPoliciesViewProps {
  countries: CountryRecord[];
  investments: InvestmentRecord[];
  policies: PolicyRecord[];
  onLocatePolicy: (p: PolicyRecord) => void;
  formatUSD: (m: number | null) => string;
  t: (key: string, fallback?: string) => string;
}

export function InvestmentsPoliciesView({
  countries,
  investments,
  policies,
  onLocatePolicy,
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
            <h1 className="page-title">
              {t('layer_investments', 'Investments')} &amp; {t('layer_policies', 'Policies & Standards')}
            </h1>
            <p className="page-subtitle">
              Global mega-rounds, M&amp;A, IPOs, sovereign funds ({investments.length} tracked) alongside national
              strategies and ISO safety standards ({policies.length} tracked).
            </p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <h2 className="card-title">Tracked Capital by Country (USD, Publicly Disclosed Rounds &amp; Programs)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {topFundedCountries.map((c) => (
              <div key={c.country_code} className="bar-row">
                <span>
                  <strong className="mono">{c.country_code}</strong> {c.name_en}
                </span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(c.tracked_funding_usd_m / maxFunding) * 100}%`,
                      background: '#f43f5e',
                    }}
                  />
                </div>
                <span className="mono" style={{ textAlign: 'end', color: '#fb7185' }}>
                  {formatUSD(c.tracked_funding_usd_m)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <h2 className="card-title" style={{ marginBottom: 10 }}>
          Global Funding Rounds, M&amp;A, IPO &amp; Public Programs ({sortedInvestments.length})
        </h2>
        <div className="table-wrap" style={{ marginBottom: 30 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Entity</th>
                <th>Country</th>
                <th>Round / Type</th>
                <th>Amount</th>
                <th>Valuation</th>
                <th>Date</th>
                <th>Investors</th>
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
                  <td className="mono">{inv.country_code}</td>
                  <td>
                    <span className="badge rose">{inv.round_type}</span>
                  </td>
                  <td className="mono">{formatUSD(inv.amount_usd_m)}</td>
                  <td className="mono">{formatUSD(inv.valuation_usd_m)}</td>
                  <td className="mono">{inv.date}</td>
                  <td style={{ maxWidth: 260 }}>{inv.lead_investors.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="page-header" style={{ marginBottom: 14 }}>
          <h2 className="card-title" style={{ fontSize: '1.25rem' }}>
            Global Policies, Regulations &amp; ISO Standards ({filteredPolicies.length})
          </h2>
          <select className="dock-select" style={{ width: 240 }} value={polType} onChange={(e) => setPolType(e.target.value)}>
            <option value="ALL">All Policy Types</option>
            {policyTypes.map((pt) => (
              <option key={pt} value={pt}>
                {pt.replaceAll('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        <div className="grid-3">
          {filteredPolicies.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <span className="badge cyan">{p.country_code} · {p.year}</span>
                <span className="badge">{p.status}</span>
              </div>
              <h3 className="card-title">{p.title}</h3>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {p.summary}
              </p>
              <div className="tag-row" style={{ marginTop: 'auto' }}>
                <a className="badge" href={p.source_url} target="_blank" rel="noreferrer">
                  Official Source <ExternalLink size={11} />
                </a>
                <button type="button" className="badge" style={{ cursor: 'pointer' }} onClick={() => onLocatePolicy(p)}>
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
