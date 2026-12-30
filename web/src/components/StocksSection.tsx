import { useMemo, useState } from 'react';
import { Download, ExternalLink, MapPin, Search } from 'lucide-react';
import type { StockRecord } from '../types/data';
import { downloadCsv, downloadJson } from '../utils/exportData';
import { StackedColumnChart } from './Charts';
import { CountryFlag } from './CountryFlag';

interface StocksSectionProps {
  stocks: StockRecord[];
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  onLocateStock: (s: StockRecord) => void;
  t: (key: string, fallback?: string) => string;
}

export const SECTOR_META: { id: string; key: string; fallback: string; color: string }[] = [
  { id: 'humanoid_oem', key: 'stock_sec_oem', fallback: 'Humanoid OEM', color: '#1D4ED8' },
  { id: 'actuators_bom', key: 'stock_sec_bom', fallback: 'Actuators & BOM', color: '#0F766E' },
  { id: 'ai_compute', key: 'stock_sec_compute', fallback: 'AI & Compute', color: '#6D28D9' },
  { id: 'sensors_lidar', key: 'stock_sec_sensors', fallback: 'Sensors & LiDAR', color: '#C2410C' },
  { id: 'battery_power', key: 'stock_sec_battery', fallback: 'Battery & Power', color: '#B45309' },
  { id: 'industrial_robotics', key: 'stock_sec_industrial', fallback: 'Industrial Robotics', color: '#475569' },
  { id: 'robotics_etf', key: 'stock_sec_etf', fallback: 'Robotics ETF', color: '#BE123C' },
];

export const SECTOR_COLOR = new Map(SECTOR_META.map((s) => [s.id, s.color]));

export function formatPrice(price: number, currency: string): string {
  const decimals = currency === 'KRW' || currency === 'JPY' ? 0 : 2;
  const numStr = price.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${numStr} ${currency}`;
}

export function StockSparkline({
  values,
  retPct,
  width = 78,
  height = 24,
}: {
  values: number[];
  retPct: number | null;
  width?: number;
  height?: number;
}) {
  if (!values || values.length < 2) {
    return <span style={{ color: 'var(--text-muted)' }}>-</span>;
  }
  const w = width;
  const h = height;
  const pad = Math.max(2.5, height * 0.08);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return [x, y] as const;
  });
  const d = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const stroke = (retPct ?? 0) >= 0 ? '#0F766E' : '#BE123C';
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg
      className="stock-sparkline"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth={height >= 40 ? '2' : '1.6'}
        strokeLinejoin="round"
        strokeLinecap="round"
        points={d}
      />
      <circle cx={lx} cy={ly} r={height >= 40 ? '3' : '2.2'} fill={stroke} />
    </svg>
  );
}

export function RangeBar52W({
  price,
  low,
  high,
}: {
  price: number;
  low: number | null;
  high: number | null;
}) {
  if (low === null || high === null || high <= low) {
    return <span style={{ color: 'var(--text-muted)' }}>n/a</span>;
  }
  const pct = Math.max(0, Math.min(100, ((price - low) / (high - low)) * 100));
  return (
    <div className="stock-range-wrap" title={`${low} to ${high}`}>
      <div className="stock-range-track">
        <span className="stock-range-dot" style={{ left: `${pct}%` }} />
      </div>
      <div className="stock-range-labels num">
        <span>{low >= 1000 ? `${(low / 1000).toFixed(1)}k` : low.toFixed(0)}</span>
        <span>{high >= 1000 ? `${(high / 1000).toFixed(1)}k` : high.toFixed(0)}</span>
      </div>
    </div>
  );
}

export function StocksSection({
  stocks,
  countryName,
  formatNumber,
  onLocateStock,
  t,
}: StocksSectionProps) {
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'return' | 'ticker' | 'company'>('return');
  const [grouped, setGrouped] = useState(true);

  const sectorLabel = (sec: string) => {
    const found = SECTOR_META.find((s) => s.id === sec);
    return found ? t(found.key, found.fallback) : sec.replaceAll('_', ' ');
  };

  const countryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of stocks) map.set(s.country_code, (map.get(s.country_code) || 0) + 1);
    return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [stocks]);

  const latestAsOf = useMemo(() => {
    const dates = stocks.map((s) => s.price_as_of).filter(Boolean).sort();
    return dates[dates.length - 1] || '';
  }, [stocks]);

  const chartCountries = useMemo(() => countryCounts.slice(0, 10), [countryCounts]);

  const chartSeries = useMemo(() => {
    return SECTOR_META.map((sec) => ({
      id: sec.id,
      label: t(sec.key, sec.fallback),
      color: sec.color,
      values: chartCountries.map(([cc]) =>
        stocks.filter((s) => s.country_code === cc && s.sector === sec.id).length
      ),
    })).filter((ser) => ser.values.some((v) => v > 0));
  }, [stocks, chartCountries, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = stocks.filter((s) => {
      if (countryFilter !== 'ALL' && s.country_code !== countryFilter) return false;
      if (sectorFilter !== 'ALL' && s.sector !== sectorFilter) return false;
      if (
        q &&
        !`${s.ticker} ${s.company} ${s.humanoid_role} ${s.city} ${s.exchange} ${countryName(s.country_code)}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'ticker') return a.ticker.localeCompare(b.ticker);
      if (sortBy === 'company') return a.company.localeCompare(b.company);
      return (b.return_1y_pct ?? -9999) - (a.return_1y_pct ?? -9999);
    });
  }, [stocks, countryFilter, sectorFilter, query, sortBy, countryName]);

  const groupedByCountry = useMemo(() => {
    const map = new Map<string, StockRecord[]>();
    for (const s of filtered) {
      const arr = map.get(s.country_code) || [];
      arr.push(s);
      map.set(s.country_code, arr);
    }
    return [...map.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  }, [filtered]);

  const renderTable = (rows: StockRecord[], showCountryCol: boolean) => (
    <div className="table-wrap" style={{ marginBottom: 0 }}>
      <table className="editorial-table stock-table">
        <thead>
          <tr>
            <th>{t('stocks_col_ticker', 'Ticker')}</th>
            <th>{t('company', 'Company')}</th>
            {showCountryCol && <th>{t('layer_countries', 'Countries')}</th>}
            <th>{t('stocks_col_role', 'Humanoid / robotics role')}</th>
            <th style={{ textAlign: 'end' }}>{t('stocks_col_price', 'Price')}</th>
            <th style={{ textAlign: 'end' }}>{t('stocks_col_1y', '1Y return')}</th>
            <th>{t('stocks_col_trend', '1Y trend')}</th>
            <th>{t('stocks_col_52w', '52W range')}</th>
            <th>{t('locate', 'Locate')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => {
            const ret = s.return_1y_pct;
            const retCls = ret === null ? '' : ret >= 0 ? 'stock-ret-pos' : 'stock-ret-neg';
            return (
              <tr key={s.id}>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <a
                    href={s.yahoo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="stock-ticker-link"
                  >
                    <strong className="num">{s.ticker}</strong>
                    <ExternalLink size={11} />
                  </a>
                  <div className="stock-exchange">{s.exchange}</div>
                </td>
                <td style={{ minWidth: 145 }}>
                  <strong>{s.company}</strong>
                  <div className="stock-sector-tag">
                    <span
                      className="series-dot"
                      style={{ background: SECTOR_COLOR.get(s.sector) || '#64748B' }}
                    />
                    <span>{sectorLabel(s.sector)}</span>
                  </div>
                </td>
                {showCountryCol && (
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {countryName(s.country_code)} <span className="stock-cc">{s.country_code}</span>
                  </td>
                )}
                <td style={{ maxWidth: 270, color: 'var(--text-secondary)' }}>
                  {s.humanoid_role}
                </td>
                <td className="num" style={{ textAlign: 'end', whiteSpace: 'nowrap', fontWeight: 600 }}>
                  {formatPrice(s.price, s.currency)}
                </td>
                <td className={`num ${retCls}`} style={{ textAlign: 'end', whiteSpace: 'nowrap', fontWeight: 650 }}>
                  {ret === null ? 'n/a' : `${ret >= 0 ? '+' : ''}${ret.toFixed(1)}%`}
                </td>
                <td>
                  <StockSparkline values={s.sparkline_1y} retPct={ret} />
                </td>
                <td>
                  <RangeBar52W price={s.price} low={s.low_52w} high={s.high_52w} />
                </td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => onLocateStock(s)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                    title={`${s.city}, ${countryName(s.country_code)}`}
                  >
                    <MapPin size={13} /> {s.city}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <section className="stocks-section" style={{ marginBottom: 40 }}>
      <div className="page-header" style={{ paddingBottom: 14, marginBottom: 18 }}>
        <div>
          <h2 className="section-heading" style={{ fontSize: '1.35rem', marginBottom: 4 }}>
            {t('stocks_title', 'Global Humanoid & Robotics Public Stocks')} ({formatNumber(stocks.length)})
          </h2>
          <p className="page-subtitle" style={{ fontSize: 'var(--text-sm)' }}>
            {t(
              'stocks_subtitle',
              'Live Yahoo Finance snapshots grouped by country across OEMs, actuators/BOM, AI compute, sensors, batteries, industrial robotics, and ETFs.'
            )}
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadCsv('humanoid-map-stocks.csv', filtered)}
          >
            <Download size={14} /> {t('export_csv', 'Export CSV')}
          </button>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadJson('humanoid-map-stocks.json', filtered)}
          >
            <Download size={14} /> {t('export_json', 'Export JSON')}
          </button>
        </div>
      </div>

      {/* Country × Sector Stacked Chart */}
      <section className="chart-card" style={{ marginBottom: 18 }}>
        <div className="chart-head">
          <h3 className="section-heading" style={{ margin: 0 }}>
            {t('chart_stocks_by_country', 'Public robotics companies by country & sector')}
          </h3>
          {latestAsOf && (
            <span className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {latestAsOf} · Yahoo Finance
            </span>
          )}
        </div>
        <StackedColumnChart
          categories={chartCountries.map(([cc]) => ({
            id: cc,
            label: cc,
            sublabel: countryName(cc),
          }))}
          series={chartSeries}
          totalLabel={t('total_label', 'Total')}
          height={216}
          onBarClick={(cc) => setCountryFilter((prev) => (prev === cc ? 'ALL' : cc))}
          ariaLabel={t('chart_stocks_by_country', 'Public robotics companies by country & sector')}
        />
      </section>

      {/* Country Filter Pills */}
      <div className="country-pills" role="group" aria-label={t('layer_countries', 'Countries')}>
        <button
          type="button"
          className={`country-pill ${countryFilter === 'ALL' ? 'active' : ''}`}
          onClick={() => setCountryFilter('ALL')}
        >
          {t('all', 'All')} <span className="num">{stocks.length}</span>
        </button>
        {countryCounts.map(([cc, cnt]) => (
          <button
            key={cc}
            type="button"
            className={`country-pill ${countryFilter === cc ? 'active' : ''}`}
            onClick={() => setCountryFilter((prev) => (prev === cc ? 'ALL' : cc))}
          >
            <CountryFlag code={cc} size="sm" label={countryName(cc)} />
            <span>{countryName(cc)}</span>
            <span className="stock-cc">{cc}</span>
            <span className="num">{cnt}</span>
          </button>
        ))}
      </div>

      {/* Controls Bar */}
      <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', flex: '1 1 auto' }}>
          <div className="search-wrap" style={{ minWidth: 220, maxWidth: 320, flex: '1 1 220px' }}>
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
            style={{ width: 185 }}
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
          >
            <option value="ALL">{t('stocks_all_sectors', 'All sectors')}</option>
            {SECTOR_META.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {t(sec.key, sec.fallback)}
              </option>
            ))}
          </select>
          <select
            className="native-select"
            style={{ width: 145 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'return' | 'ticker' | 'company')}
            aria-label={t('sort_by', 'Sort by')}
          >
            <option value="return">{t('stocks_col_1y', '1Y return')}</option>
            <option value="ticker">{t('stocks_col_ticker', 'Ticker')}</option>
            <option value="company">{t('company', 'Company')}</option>
          </select>
        </div>

        <div className="segmented" role="group" aria-label="Grouping mode">
          <button
            type="button"
            className={`seg-btn ${grouped ? 'active' : ''}`}
            onClick={() => setGrouped(true)}
          >
            {t('stocks_grouped', 'By country')}
          </button>
          <button
            type="button"
            className={`seg-btn ${!grouped ? 'active' : ''}`}
            onClick={() => setGrouped(false)}
          >
            {t('stocks_flat', 'Flat table')}
          </button>
        </div>
      </div>

      {/* Grouped by Country or Flat Table */}
      {grouped ? (
        <div className="stock-groups">
          {groupedByCountry.map(([cc, rows]) => {
            const validRets = rows.map((r) => r.return_1y_pct).filter((v): v is number => v !== null);
            const avgRet =
              validRets.length > 0
                ? validRets.reduce((sum, v) => sum + v, 0) / validRets.length
                : null;
            return (
              <div key={cc} className="stock-group">
                <div className="stock-group-head">
                  <div className="stock-group-title" style={{ alignItems: 'center' }}>
                    <CountryFlag code={cc} size="md" label={countryName(cc)} />
                    <strong>{countryName(cc)}</strong>
                    <span className="stock-cc">{cc}</span>
                    <span className="stock-group-count num">{rows.length}</span>
                  </div>
                  {avgRet !== null && (
                    <span className={`num stock-group-avg ${avgRet >= 0 ? 'stock-ret-pos' : 'stock-ret-neg'}`}>
                      {t('avg_1y_return', 'Avg 1Y')}: {avgRet >= 0 ? '+' : ''}
                      {avgRet.toFixed(1)}%
                    </span>
                  )}
                </div>
                {renderTable(rows, false)}
              </div>
            );
          })}
        </div>
      ) : (
        renderTable(filtered, true)
      )}

      <p className="note-line" style={{ marginTop: 14, marginBottom: 0 }}>
        {t(
          'stocks_disclaimer',
          "Informational snapshot only, not investment advice. Prices are denominated in each exchange's local currency."
        )}{' '}
        {latestAsOf ? `(${latestAsOf}, Yahoo Finance)` : ''}
      </p>
    </section>
  );
}
