import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search } from 'lucide-react';
import type { CountryRecord, InvestmentRecord, PolicyRecord, StockRecord } from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { extractDomain, formatSourceLabel } from '../utils/urlMeta';
import { DonutChart, HorizontalBarChart, MultiLineAreaChart, ScatterPlotChart, StackedColumnChart } from './Charts';
import { StocksSection } from './StocksSection';

const POLICY_PALETTE = ['#4338CA', '#1D4ED8', '#0F766E', '#B45309', '#C2410C', '#BE123C', '#5C6778'];
const ROUND_PALETTE = ['#1D4ED8', '#0F766E', '#6D28D9', '#C2410C', '#B45309', '#BE123C', '#64748B'];

function normalizeRoundStage(raw: string): string {
  const s = (raw || '').toLowerCase();
  if (s.includes('seed') || s.includes('angel')) return 'Seed';
  if (s.includes('series a')) return 'Series A';
  if (s.includes('series b')) return 'Series B / B+';
  if (s.includes('series c') || s.includes('series d') || s.includes('growth') || s.includes('late')) return 'Series C+ / Growth';
  if (s.includes('m&a') || s.includes('acqui') || s.includes('corporate') || s.includes('strategic') || s.includes('ipo')) return 'Corporate / M&A';
  if (s.includes('gov') || s.includes('public') || s.includes('grant') || s.includes('national')) return 'Gov / Public R&D';
  return 'Other';
}

type CapitalView = 'all' | 'stocks' | 'vc' | 'policies';

interface InvestmentsPoliciesViewProps {
  countries: CountryRecord[];
  investments: InvestmentRecord[];
  policies: PolicyRecord[];
  stocks: StockRecord[];
  locale?: string;
  onLocatePolicy: (p: PolicyRecord) => void;
  onLocateStock: (s: StockRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
  t: (key: string, fallback?: string) => string;
}

export function InvestmentsPoliciesView({
  countries,
  investments,
  policies,
  stocks,
  locale = 'en',
  onLocatePolicy,
  onLocateStock,
  countryName,
  formatNumber,
  formatUSD,
  t,
}: InvestmentsPoliciesViewProps) {
  const isKo = locale.startsWith('ko');
  const [view, setView] = useState<CapitalView>('all');
  const [roundMetric, setRoundMetric] = useState<'deals' | 'amount'>('amount');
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
        .slice(0, 12),
    [countries]
  );

  const annualCapital = useMemo(() => {
    const byYear = new Map<string, { US: number; CN: number; KR: number; OTHER: number; deals: number }>();
    for (const inv of investments) {
      const yr = (inv.date || '').slice(0, 4);
      if (!/^\d{4}$/.test(yr)) continue;
      const amt = inv.amount_usd_m || 0;
      const row = byYear.get(yr) || { US: 0, CN: 0, KR: 0, OTHER: 0, deals: 0 };
      if (inv.country_code === 'US') row.US += amt;
      else if (inv.country_code === 'CN') row.CN += amt;
      else if (inv.country_code === 'KR') row.KR += amt;
      else row.OTHER += amt;
      row.deals += 1;
      byYear.set(yr, row);
    }
    return [...byYear.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [investments]);

  const cumulativeCapitalSeries = useMemo(() => {
    let us = 0;
    let cn = 0;
    let kr = 0;
    let other = 0;
    const usArr: number[] = [];
    const cnArr: number[] = [];
    const krArr: number[] = [];
    const otherArr: number[] = [];
    for (const [, v] of annualCapital) {
      us += Math.round(v.US);
      cn += Math.round(v.CN);
      kr += Math.round(v.KR);
      other += Math.round(v.OTHER);
      usArr.push(us);
      cnArr.push(cn);
      krArr.push(kr);
      otherArr.push(other);
    }
    return [
      { id: 'US', label: countryName('US'), color: '#1D4ED8', values: usArr },
      { id: 'CN', label: countryName('CN'), color: '#BE123C', values: cnArr },
      { id: 'KR', label: countryName('KR'), color: '#0F766E', values: krArr },
      { id: 'OTHER', label: t('other_regions', 'Other'), color: '#64748B', values: otherArr },
    ];
  }, [annualCapital, countryName, t]);

  const roundStageDonut = useMemo(() => {
    const totals = new Map<string, number>();
    for (const inv of investments) {
      const st = normalizeRoundStage(inv.round_type);
      const val = roundMetric === 'amount' ? (inv.amount_usd_m || 0) : 1;
      totals.set(st, (totals.get(st) || 0) + val);
    }
    const items = [...totals.entries()]
      .filter(([, v]) => v > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v], i) => ({
        id: k,
        label: k,
        value: Math.round(v),
        color: ROUND_PALETTE[i % ROUND_PALETTE.length],
      }));
    const total = items.reduce((acc, x) => acc + x.value, 0);
    return { items, total };
  }, [investments, roundMetric]);

  const policiesByYear = useMemo(() => {
    const map = new Map<string, { US: number; CN: number; EU: number; KRJP: number; OTHER: number }>();
    const euSet = new Set(['EU', 'GB', 'DE', 'FR', 'IT', 'ES', 'NL', 'SE', 'FI', 'DK', 'PL', 'BE', 'AT', 'CH']);
    for (const p of policies) {
      if (!p.year || p.year < 2020 || p.year > 2026) continue;
      const yr = String(p.year);
      const row = map.get(yr) || { US: 0, CN: 0, EU: 0, KRJP: 0, OTHER: 0 };
      if (p.country_code === 'US') row.US += 1;
      else if (p.country_code === 'CN') row.CN += 1;
      else if (euSet.has(p.country_code)) row.EU += 1;
      else if (p.country_code === 'KR' || p.country_code === 'JP') row.KRJP += 1;
      else row.OTHER += 1;
      map.set(yr, row);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [policies]);

  const valuationPoints = useMemo(() => {
    return investments
      .filter((inv) => typeof inv.amount_usd_m === 'number' && typeof inv.valuation_usd_m === 'number' && inv.amount_usd_m > 0 && inv.valuation_usd_m > 0)
      .map((inv) => {
        const grp = inv.country_code === 'US' ? 'US' : inv.country_code === 'CN' ? 'CN' : 'OTHER';
        const color = grp === 'US' ? '#1D4ED8' : grp === 'CN' ? '#BE123C' : '#0F766E';
        return {
          id: inv.id,
          label: inv.entity,
          sublabel: `${inv.round_type} · ${countryName(inv.country_code)} (${inv.date})`,
          x: inv.amount_usd_m as number,
          y: inv.valuation_usd_m as number,
          color,
          group: grp,
          meta: inv.lead_investors.slice(0, 2).join(', '),
        };
      });
  }, [investments, countryName]);

  const policyDonutItems = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of policies) counts.set(p.policy_type, (counts.get(p.policy_type) || 0) + 1);
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const top = entries.slice(0, 6);
    const rest = entries.slice(6).reduce((s, [, v]) => s + v, 0);
    const items = top.map(([k, v], i) => ({
      id: k,
      label: k.replaceAll('_', ' '),
      value: v,
      color: POLICY_PALETTE[i % POLICY_PALETTE.length],
    }));
    if (rest > 0) {
      items.push({ id: '__other__', label: t('other_regions', 'Other'), value: rest, color: '#64748B' });
    }
    return items;
  }, [policies, t]);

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
              {t('public_stocks_label', 'Public robotics stocks')}: <span className="num">{stocks.length}</span> ·{' '}
              {t('funding_rounds', 'Funding rounds and programs')}: <span className="num">{investments.length}</span> ·{' '}
              {t('policies_standards', 'Policies and ISO standards')}: <span className="num">{policies.length}</span>
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <div className="segmented" role="group" aria-label={t('nav_capital', 'Capital')}>
              <button
                type="button"
                className={`seg-btn ${view === 'all' ? 'active' : ''}`}
                onClick={() => setView('all')}
              >
                {t('capital_view_all', 'All')}
              </button>
              <button
                type="button"
                className={`seg-btn ${view === 'stocks' ? 'active' : ''}`}
                onClick={() => setView('stocks')}
              >
                {t('capital_view_stocks', 'Stocks')} ({stocks.length})
              </button>
              <button
                type="button"
                className={`seg-btn ${view === 'vc' ? 'active' : ''}`}
                onClick={() => setView('vc')}
              >
                {t('capital_view_vc', 'VC & M&A')} ({investments.length})
              </button>
              <button
                type="button"
                className={`seg-btn ${view === 'policies' ? 'active' : ''}`}
                onClick={() => setView('policies')}
              >
                {t('capital_view_policies', 'Policies & ISO')} ({policies.length})
              </button>
            </div>
            {(view === 'all' || view === 'vc') && (
              <button
                type="button"
                className="export-btn"
                onClick={() => downloadCsv('humanoid-map-investments.csv', sortedInvestments)}
              >
                <Download size={14} /> {t('export_csv', 'Export CSV')}
              </button>
            )}
          </div>
        </div>

        {(view === 'all' || view === 'stocks') && (
          <StocksSection
            stocks={stocks}
            locale={locale}
            countryName={countryName}
            formatNumber={formatNumber}
            onLocateStock={onLocateStock}
            t={t}
          />
        )}

        {(view === 'all' || view === 'vc') && (
        <>
        {/* Row 1: Annual Capital Stacked + Cumulative Capital Line */}
        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_annual_capital', 'Annual tracked capital (2021–2026)')}
              </h2>
            </div>
            <StackedColumnChart
              categories={annualCapital.map(([yr, v]) => ({
                id: yr,
                label: yr,
                sublabel: `${v.deals} ${t('unit_deals', 'deals')}`,
              }))}
              series={[
                { id: 'US', label: countryName('US'), color: '#1D4ED8', values: annualCapital.map(([, v]) => Math.round(v.US)) },
                { id: 'CN', label: countryName('CN'), color: '#BE123C', values: annualCapital.map(([, v]) => Math.round(v.CN)) },
                { id: 'KR', label: countryName('KR'), color: '#0F766E', values: annualCapital.map(([, v]) => Math.round(v.KR)) },
                { id: 'OTHER', label: t('other_regions', 'Other'), color: '#64748B', values: annualCapital.map(([, v]) => Math.round(v.OTHER)) },
              ]}
              formatValue={(n) => formatUSD(n)}
              formatAxis={(n) => (n >= 1000 ? `$${(n / 1000).toFixed(0)}B` : `$${Math.round(n)}M`)}
              totalLabel={t('total_label', 'Total')}
              height={240}
              ariaLabel={t('chart_annual_capital', 'Annual tracked capital (2021–2026)')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '누적 투자금 추이 (2021–2026)' : 'Cumulative tracked capital (2021–2026)'}
              </h2>
            </div>
            <MultiLineAreaChart
              labels={annualCapital.map(([yr]) => yr)}
              series={cumulativeCapitalSeries}
              formatValue={(n) => formatUSD(n)}
              formatAxis={(n) => (n >= 1000 ? `$${(n / 1000).toFixed(0)}B` : `$${Math.round(n)}M`)}
              height={240}
              ariaLabel={isKo ? '누적 투자금 추이' : 'Cumulative tracked capital'}
            />
          </section>
        </div>

        {/* Row 2: Deal vs Valuation Scatter + Round Stage Donut */}
        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_valuation_scatter', 'Deal size vs valuation ($M)')}
              </h2>
            </div>
            <ScatterPlotChart
              points={valuationPoints}
              xLabel={t('deal_amount', 'Deal size ($M)')}
              yLabel={`${t('valuation', 'Valuation')} ($M)`}
              formatX={(n) => (n >= 1000 ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}B` : `$${Math.round(n)}M`)}
              formatY={(n) => (n >= 1000 ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}B` : `$${Math.round(n)}M`)}
              legend={[
                { id: 'US', label: countryName('US'), color: '#1D4ED8' },
                { id: 'CN', label: countryName('CN'), color: '#BE123C' },
                { id: 'OTHER', label: t('other_regions', 'Other'), color: '#0F766E' },
              ]}
              height={240}
              ariaLabel={t('chart_valuation_scatter', 'Deal size vs valuation ($M)')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '라운드 단계별 투자 비중' : 'Capital by round stage'}
              </h2>
              <div className="segmented" role="group" aria-label="Round metric">
                <button
                  type="button"
                  className={`seg-btn ${roundMetric === 'amount' ? 'active' : ''}`}
                  onClick={() => setRoundMetric('amount')}
                >
                  {isKo ? '금액' : 'Amount'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${roundMetric === 'deals' ? 'active' : ''}`}
                  onClick={() => setRoundMetric('deals')}
                >
                  {isKo ? '건수' : 'Deals'}
                </button>
              </div>
            </div>
            <DonutChart
              items={roundStageDonut.items}
              centerValue={roundMetric === 'amount' ? formatUSD(roundStageDonut.total) : String(roundStageDonut.total)}
              centerLabel={roundMetric === 'amount' ? (isKo ? '누적액' : 'Total') : (isKo ? '라운드' : 'Deals')}
              formatValue={(n) => (roundMetric === 'amount' ? formatUSD(n) : String(n))}
              ariaLabel={isKo ? '라운드 단계별 투자 비중' : 'Capital by round stage'}
            />
          </section>
        </div>

        {/* Row 3: Tracked Capital by Country */}
        <section className="chart-card" style={{ marginBottom: 32 }}>
          <div className="chart-head">
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('capital_by_country', 'Tracked capital by country')}
            </h2>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {isKo ? '클릭하여 아래 표 필터링' : 'Click to filter table'}
            </span>
          </div>
          <HorizontalBarChart
            items={topFundedCountries.map((c, idx) => ({
              id: c.country_code,
              badge: String(idx + 1),
              label: countryName(c.country_code, c.name_en),
              value: c.tracked_funding_usd_m,
              color: '#BE123C',
            }))}
            formatValue={(n) => formatUSD(n)}
            defaultColor="#BE123C"
            activeId={invCountry}
            onBarClick={(cc) => {
              setInvCountry((prev) => (prev === cc ? 'ALL' : cc));
              setInvLimit(50);
            }}
            ariaLabel={t('capital_by_country', 'Tracked capital by country')}
          />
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
              <span>{t('showing_items', 'Showing')} {Math.min(invLimit, sortedInvestments.length)} {t('of_total', 'of')} {sortedInvestments.length}</span>
              <button type="button" className="export-btn" onClick={() => setInvLimit((n) => n + 50)}>
                {t('show_more', 'Show more')} (+50)
              </button>
            </div>
          )}
        </section>
        </>
        )}

        {(view === 'all' || view === 'policies') && (
        <section>
          <div className="chart-grid-two" style={{ marginBottom: 24 }}>
            <section className="chart-card">
              <div className="chart-head">
                <h2 className="section-heading" style={{ margin: 0 }}>
                  {isKo ? '연도별 정책·표준 발표 추이 (2020–2026)' : 'Annual policy & standard releases (2020–2026)'}
                </h2>
              </div>
              <StackedColumnChart
                categories={policiesByYear.map(([yr]) => ({ id: yr, label: yr }))}
                series={[
                  { id: 'US', label: countryName('US'), color: '#1D4ED8', values: policiesByYear.map(([, v]) => v.US) },
                  { id: 'CN', label: countryName('CN'), color: '#BE123C', values: policiesByYear.map(([, v]) => v.CN) },
                  { id: 'EU', label: isKo ? '유럽' : 'Europe', color: '#4338CA', values: policiesByYear.map(([, v]) => v.EU) },
                  { id: 'KRJP', label: isKo ? '한·일' : 'KR / JP', color: '#0F766E', values: policiesByYear.map(([, v]) => v.KRJP) },
                  { id: 'OTHER', label: t('other_regions', 'Other'), color: '#64748B', values: policiesByYear.map(([, v]) => v.OTHER) },
                ]}
                totalLabel={t('total_label', 'Total')}
                height={226}
                ariaLabel={isKo ? '연도별 정책·표준 발표 추이' : 'Annual policy and standard releases'}
              />
            </section>

            <section className="chart-card">
              <div className="chart-head">
                <h2 className="section-heading" style={{ margin: 0 }}>
                  {t('chart_policies_by_type', 'Policies and standards by type')}
                </h2>
              </div>
              <DonutChart
                items={policyDonutItems}
                centerValue={String(policies.length)}
                centerLabel={t('layer_policies', 'Policies')}
                activeId={polType}
                onSelect={(id) => {
                  if (id === '__other__') return;
                  setPolType((prev) => (prev === id ? 'ALL' : id));
                  setPolLimit(40);
                }}
                ariaLabel={t('chart_policies_by_type', 'Policies and standards by type')}
              />
            </section>
          </div>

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
              <span>{t('showing_items', 'Showing')} {Math.min(polLimit, filteredPolicies.length)} {t('of_total', 'of')} {filteredPolicies.length}</span>
              <button type="button" className="export-btn" onClick={() => setPolLimit((n) => n + 40)}>
                {t('show_more', 'Show more')} (+40)
              </button>
            </div>
          )}
        </section>
        )}
      </div>
    </div>
  );
}
