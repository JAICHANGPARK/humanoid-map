import { useEffect, useRef, useState } from 'react';
import type { ReactNode, TouchEvent } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, X } from 'lucide-react';
import type { HumanoidDatasetBundle, SelectedEntity } from '../types/data';
import type { CityHubRecord } from '../utils/atlasMetrics';
import { extractDomain, formatSourceLabel } from '../utils/urlMeta';
import { RobotVisual } from './RobotVisual';
import { RadarProfileChart } from './Charts';
import { CountryFlag } from './CountryFlag';
import { RangeBar52W, SECTOR_COLOR, SECTOR_META, StockSparkline, formatPrice } from './StocksSection';

interface DetailDrawerProps {
  selected: SelectedEntity | null;
  data: HumanoidDatasetBundle;
  locale?: string;
  cityHubs: CityHubRecord[];
  onClose: () => void;
  onSelect: (entity: SelectedEntity) => void;
  onOpenDoc?: (filename: string) => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
}

type CountrySubTab = 'overview' | 'industry' | 'capital' | 'research' | 'media';
type CitySubTab = 'all' | 'industry' | 'research' | 'capital';

function DetailSheetShell({
  ariaLabel,
  selectedKey,
  scrollResetKey,
  expanded,
  onSetExpanded,
  onClose,
  children,
}: {
  ariaLabel: string;
  selectedKey: string;
  scrollResetKey?: string;
  expanded: boolean;
  onSetExpanded: (next: boolean) => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const sheetRef = useRef<HTMLElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => {
      prevFocusRef.current?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    sheetRef.current?.focus({ preventScroll: true });
  }, [selectedKey]);

  useEffect(() => {
    const body = sheetRef.current?.querySelector('.sheet-body');
    if (body) body.scrollTop = 0;
  }, [selectedKey, scrollResetKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('.sheet-grab-bar, .sheet-header')) {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    } else {
      touchStartYRef.current = null;
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const dy = endY - touchStartYRef.current;
    touchStartYRef.current = null;
    if (dy < -44) {
      onSetExpanded(true);
    } else if (dy > 64) {
      if (expanded) onSetExpanded(false);
      else onClose();
    }
  };

  return (
    <>
      <div className="sheet-backdrop" aria-hidden="true" onClick={onClose} />
      <aside
        ref={sheetRef}
        className="detail-sheet"
        data-expanded={expanded ? 'true' : 'false'}
        tabIndex={-1}
        aria-label={ariaLabel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className="sheet-grab-bar"
          onClick={() => onSetExpanded(!expanded)}
          aria-label={expanded ? 'Collapse panel' : 'Expand panel'}
          aria-expanded={expanded}
        >
          <span className="sheet-grab-handle" aria-hidden="true" />
        </button>
        {children}
      </aside>
    </>
  );
}

export function DetailDrawer({
  selected,
  data,
  locale = 'en',
  cityHubs,
  onClose,
  onSelect,
  onOpenDoc,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
  formatNumber,
  formatUSD,
}: DetailDrawerProps) {
  const [expanded, setExpanded] = useState(false);
  const [countryTab, setCountryTab] = useState<CountrySubTab>('overview');
  const [cityTab, setCityTab] = useState<CitySubTab>('all');
  const selectedKey = selected ? `${selected.layer}:${selected.id}` : '';
  const isKo = locale.startsWith('ko');

  useEffect(() => {
    setExpanded(false);
    setCountryTab('overview');
    setCityTab('all');
  }, [selectedKey]);

  if (!selected) return null;

  const headerActions = (
    <div className="sheet-header-actions">
      <button
        type="button"
        className="icon-btn sheet-expand-btn"
        onClick={() => setExpanded((prev) => !prev)}
        aria-label={expanded ? (isKo ? '패널 축소' : 'Collapse panel') : (isKo ? '패널 확대' : 'Expand panel')}
        aria-expanded={expanded}
      >
        {expanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>
      <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
        <X size={16} />
      </button>
    </div>
  );

  const focusCountry = (cc: string) => {
    const c = data.countries.find((x) => x.country_code === cc);
    if (c) {
      onSelect({
        layer: 'country',
        id: c.country_code,
        lat: c.lat,
        lng: c.lng,
        country_code: c.country_code,
      });
    }
  };

  if (selected.layer === 'city_hub') {
    const hub = cityHubs.find((h) => h.id === selected.id);
    if (!hub) return null;
    const robots = data.robots.filter((r) => hub.robot_ids.includes(r.id));
    const insts = data.institutions.filter((i) => hub.institution_ids.includes(i.openalex_id));
    const repos = data.opensource.filter((o) => hub.opensource_ids.includes(o.id));
    const invs = data.investments.filter((x) => hub.investment_ids.includes(x.id));
    const cityStocks = (data.stocks || []).filter((s) => hub.stock_ids.includes(s.id));
    const cityDeployments = (data.deployments || []).filter((d) => hub.deployment_ids.includes(d.id));

    const cityIndustryCount = robots.length + cityDeployments.length;
    const cityResearchCount = insts.length + repos.length;
    const cityCapitalCount = cityStocks.length + invs.length;
    const cityNonEmptyGroups = [cityIndustryCount, cityResearchCount, cityCapitalCount].filter((n) => n > 0).length;
    const showCityTabs = cityNonEmptyGroups >= 2;
    const cityTabs: { id: CitySubTab; label: string; count?: number }[] = [
      { id: 'all', label: isKo ? '전체' : 'All' },
      ...(cityIndustryCount > 0 ? [{ id: 'industry' as const, label: isKo ? '로봇·배치' : 'Robots', count: cityIndustryCount }] : []),
      ...(cityResearchCount > 0 ? [{ id: 'research' as const, label: isKo ? '연구·OSS' : 'Research', count: cityResearchCount }] : []),
      ...(cityCapitalCount > 0 ? [{ id: 'capital' as const, label: isKo ? '주식·투자' : 'Capital', count: cityCapitalCount }] : []),
    ];
    const activeCityTab: CitySubTab =
      showCityTabs && cityTabs.some((tb) => tb.id === cityTab) ? cityTab : 'all';

    return (
      <DetailSheetShell
        ariaLabel={hub.city}
        selectedKey={selectedKey}
        scrollResetKey={`${selectedKey}:${activeCityTab}`}
        expanded={expanded}
        onSetExpanded={setExpanded}
        onClose={onClose}
      >
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{hub.city}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={hub.country_code} size="sm" label={countryName(hub.country_code)} />
              <span>{t('city_hub', 'City hub')} · {countryName(hub.country_code)}</span>
            </p>
          </div>
          {headerActions}
        </div>

        {showCityTabs && (
          <nav className="sheet-tabs" role="tablist" aria-label={hub.city}>
            {cityTabs.map((tb) => (
              <button
                key={tb.id}
                type="button"
                role="tab"
                aria-selected={activeCityTab === tb.id}
                className={`sheet-tab ${activeCityTab === tb.id ? 'active' : ''}`}
                onClick={() => setCityTab(tb.id)}
              >
                <span>{tb.label}</span>
                {typeof tb.count === 'number' && <span className="sheet-tab-count num">{tb.count}</span>}
              </button>
            ))}
          </nav>
        )}

        <div className="sheet-body">
          {activeCityTab === 'all' && (
            <>
              <div className="summary-grid sheet-summary-grid">
                <div className="summary-cell">
                  <span className="summary-num num">{hub.score} / 100</span>
                  <span className="summary-caption">{t('activity_index', 'Activity index')}</span>
                </div>
                <div className="summary-cell">
                  <span className="summary-num num">{formatNumber(hub.humanoid_papers)}</span>
                  <span className="summary-caption">{t('humanoid_papers', 'Humanoid papers')}</span>
                </div>
                <div className="summary-cell">
                  <span className="summary-num num">{formatNumber(hub.robots_count)}</span>
                  <span className="summary-caption">{t('layer_robots', 'Robots')}</span>
                </div>
                <div className="summary-cell">
                  <span className="summary-num num">
                    {hub.funding_usd_m > 0 ? formatUSD(hub.funding_usd_m) : t('undisclosed', 'Undisclosed')}
                  </span>
                  <span className="summary-caption">{t('tracked_funding', 'Tracked funding')}</span>
                </div>
              </div>

              <div className="inline-links">
                <button type="button" className="primary-btn" onClick={() => focusCountry(hub.country_code)}>
                  {t('country_dossier', 'Country profile')}
                </button>
              </div>
            </>
          )}

          {(activeCityTab === 'all' || activeCityTab === 'industry') && robots.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_robots', 'Robots')} ({robots.length})
              </h3>
              <div className="hairline-list">
                {robots.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({ layer: 'robot_oem', id: r.id, lat: r.lat, lng: r.lng, country_code: r.country_code })
                    }
                  >
                    <strong>{r.name}</strong>
                    <span className="hairline-row-meta">
                      {r.company}, {formFactorLabel(r.form_factor)}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(activeCityTab === 'all' || activeCityTab === 'research') && insts.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_institutions', 'Universities')} ({insts.length})
              </h3>
              <div className="hairline-list">
                {insts.map((i) => (
                  <button
                    key={i.openalex_id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({
                        layer: 'institution',
                        id: i.openalex_id,
                        lat: i.lat,
                        lng: i.lng,
                        country_code: i.country_code,
                      })
                    }
                  >
                    <strong>{i.name}</strong>
                    <span className="hairline-row-meta num">
                      {formatNumber(i.humanoid_works_2020_2026)} {t('papers', 'Papers')}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(activeCityTab === 'all' || activeCityTab === 'research') && repos.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_opensource', 'Open source')} ({repos.length})
              </h3>
              <div className="hairline-list">
                {repos.slice(0, 12).map((o) => (
                  <a key={o.id} className="hairline-row" href={o.repo_url} target="_blank" rel="noreferrer">
                    <strong>{o.name}</strong>
                    <span className="hairline-row-meta">
                      {o.org}, {o.license}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {(activeCityTab === 'all' || activeCityTab === 'capital') && cityStocks.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_stocks', 'Public stocks')} ({cityStocks.length})
              </h3>
              <div className="hairline-list">
                {cityStocks.map((s) => {
                  const ret = s.return_1y_pct;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className="hairline-row"
                      onClick={() =>
                        onSelect({ layer: 'stock', id: s.id, lat: s.lat, lng: s.lng, country_code: s.country_code })
                      }
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <strong>
                          {s.company} <span className="stock-cc num">{s.ticker}</span>
                        </strong>
                        {ret !== null && (
                          <span className={`num ${ret >= 0 ? 'stock-ret-pos' : 'stock-ret-neg'}`} style={{ fontWeight: 600 }}>
                            {ret >= 0 ? '+' : ''}
                            {ret.toFixed(1)}%
                          </span>
                        )}
                      </div>
                      <span className="hairline-row-meta num">
                        {formatPrice(s.price, s.currency)} · {s.exchange}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {(activeCityTab === 'all' || activeCityTab === 'industry') && cityDeployments.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_deployments', 'Factory deployments')} ({cityDeployments.length})
              </h3>
              <div className="hairline-list">
                {cityDeployments.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({ layer: 'deployment', id: d.id, lat: d.lat, lng: d.lng, country_code: d.country_code })
                    }
                  >
                    <strong>{d.customer} · {d.site_name}</strong>
                    <span className="hairline-row-meta">
                      {d.robot_name} ({d.oem}) · {d.start_year}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(activeCityTab === 'all' || activeCityTab === 'capital') && invs.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_investments', 'Investments')} ({invs.length})
              </h3>
              <div className="hairline-list">
                {invs.map((inv) => (
                  <div key={inv.id} className="hairline-row">
                    <strong>{inv.entity}</strong>
                    <span className="hairline-row-meta num">
                      {inv.round_type} · {formatUSD(inv.amount_usd_m)} · {inv.date}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'country') {
    const c = data.countries.find((x) => x.country_code === selected.id);
    if (!c) return null;
    const companies = (data.companies || []).filter((x) => x.country_code === c.country_code);
    const robots = data.robots.filter((r) => r.country_code === c.country_code);
    const suppliers = data.supplyChain.filter((s) => s.country_code === c.country_code);
    const insts = data.institutions.filter((i) => i.country_code === c.country_code);
    const repos = data.opensource.filter((o) => o.country_code === c.country_code);
    const invs = data.investments.filter((x) => x.country_code === c.country_code);
    const pols = data.policies.filter((p) => p.country_code === c.country_code);
    const countryStocks = (data.stocks || []).filter((s) => s.country_code === c.country_code);
    const countryDeployments = (data.deployments || []).filter((d) => d.country_code === c.country_code);
    const countryNews = (data.news || [])
      .filter((n) => n.country_code === c.country_code)
      .sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
    const countryMilestones = (data.timeline?.events || [])
      .filter((ev) => ev.country_code === c.country_code)
      .sort((a, b) => b.year - a.year);
    const countryMedia = (data.media || []).filter((m) => m.country_code === c.country_code);
    const localized = countryName(c.country_code, c.name_en);

    const logNorm = (val: number, maxVal: number) =>
      maxVal > 0 && val > 0 ? Math.round((Math.log10(1 + val) / Math.log10(1 + maxVal)) * 100) : 0;
    const maxPapers = Math.max(1, ...data.countries.map((x) => x.humanoid_works_2020_2026 || 0));
    const maxRobots = Math.max(1, ...data.countries.map((x) => x.tracked_robots_count || 0));
    const maxSupply = Math.max(1, ...data.countries.map((x) => x.tracked_supply_chain_count || 0));
    const maxOss = Math.max(1, ...data.countries.map((x) => x.tracked_opensource_count || 0));
    const maxFund = Math.max(1, ...data.countries.map((x) => x.tracked_funding_usd_m || 0));
    const radarAxes = [
      {
        label: t('papers', 'Papers'),
        value: logNorm(c.humanoid_works_2020_2026, maxPapers),
        rawLabel: formatNumber(c.humanoid_works_2020_2026),
      },
      {
        label: t('layer_robots', 'Robots'),
        value: logNorm(c.tracked_robots_count, maxRobots),
        rawLabel: formatNumber(c.tracked_robots_count),
      },
      {
        label: t('by_supply_chain', 'Supply'),
        value: logNorm(c.tracked_supply_chain_count || suppliers.length, maxSupply),
        rawLabel: formatNumber(suppliers.length),
      },
      {
        label: t('layer_opensource', 'OSS'),
        value: logNorm(c.tracked_opensource_count, maxOss),
        rawLabel: formatNumber(c.tracked_opensource_count),
      },
      {
        label: t('tracked_funding', 'Funding'),
        value: logNorm(c.tracked_funding_usd_m, maxFund),
        rawLabel: c.tracked_funding_usd_m > 0 ? formatUSD(c.tracked_funding_usd_m) : t('undisclosed', 'Undisclosed'),
      },
    ];

    const industryCount = companies.length + countryDeployments.length + robots.length + suppliers.length;
    const capitalCount = countryStocks.length + invs.length + pols.length;
    const researchCount = insts.length + repos.length;
    const mediaCount = countryNews.length + countryMilestones.length + countryMedia.length;

    const countryTabs: { id: CountrySubTab; label: string; count?: number }[] = [
      { id: 'overview', label: isKo ? '개요' : 'Overview' },
      ...(industryCount > 0 ? [{ id: 'industry' as const, label: isKo ? '산업·로봇' : 'Industry', count: industryCount }] : []),
      ...(capitalCount > 0 ? [{ id: 'capital' as const, label: isKo ? '주식·투자' : 'Capital', count: capitalCount }] : []),
      ...(researchCount > 0 ? [{ id: 'research' as const, label: isKo ? '연구·OSS' : 'Research', count: researchCount }] : []),
      ...(mediaCount > 0 ? [{ id: 'media' as const, label: isKo ? '뉴스·연혁' : 'News', count: mediaCount }] : []),
    ];
    const activeCountryTab: CountrySubTab = countryTabs.some((tb) => tb.id === countryTab)
      ? countryTab
      : 'overview';

    return (
      <DetailSheetShell
        ariaLabel={localized}
        selectedKey={selectedKey}
        scrollResetKey={`${selectedKey}:${activeCountryTab}`}
        expanded={expanded}
        onSetExpanded={setExpanded}
        onClose={onClose}
      >
        <div className="sheet-header">
          <div>
            <div className="sheet-title-row">
              <CountryFlag code={c.country_code} size="lg" label={localized} />
              <h2 className="sheet-title">{localized}</h2>
            </div>
            <p className="sheet-meta">
              {c.region}, {c.market_tier}
              {c.native_name && c.native_name !== localized ? `, ${c.native_name}` : ''}
            </p>
          </div>
          {headerActions}
        </div>

        <nav className="sheet-tabs" role="tablist" aria-label={localized}>
          {countryTabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              role="tab"
              aria-selected={activeCountryTab === tb.id}
              className={`sheet-tab ${activeCountryTab === tb.id ? 'active' : ''}`}
              onClick={() => setCountryTab(tb.id)}
            >
              <span>{tb.label}</span>
              {typeof tb.count === 'number' && <span className="sheet-tab-count num">{tb.count}</span>}
            </button>
          ))}
        </nav>

        <div className="sheet-body">
          {activeCountryTab === 'overview' && (
            <>
              <div className="summary-grid sheet-summary-grid">
                <div className="summary-cell" title='OpenAlex 2020–2026 · title_and_abstract.search:"humanoid robot"'>
                  <span className="summary-num num">{formatNumber(c.humanoid_works_2020_2026)}</span>
                  <span className="summary-caption">{t('humanoid_papers', 'Humanoid papers')}</span>
                </div>
                <div className="summary-cell">
                  <span className="summary-num num">
                    {c.tracked_funding_usd_m > 0 ? formatUSD(c.tracked_funding_usd_m) : t('undisclosed', 'Undisclosed')}
                  </span>
                  <span className="summary-caption">{t('tracked_funding', 'Tracked funding')}</span>
                </div>
                <div className="summary-cell" title="OpenAlex 2020–2026 · topics.id:T10879">
                  <span className="summary-num num">{formatNumber(c.locomotion_works_2020_2026)}</span>
                  <span className="summary-caption">{t('locomotion_papers', 'Locomotion papers')}</span>
                </div>
                <div className="summary-cell" title="OpenAlex 2020–2026 · topics.id:T10653">
                  <span className="summary-num num">{formatNumber(c.manipulation_works_2020_2026)}</span>
                  <span className="summary-caption">{t('manipulation_papers', 'Manipulation papers')}</span>
                </div>
              </div>

              <div className="country-pill-strip">
                <button
                  type="button"
                  className="country-mini-pill num"
                  disabled={industryCount === 0}
                  onClick={() => industryCount > 0 && setCountryTab('industry')}
                >
                  {t('layer_companies', 'Companies')} <strong>{formatNumber(companies.length)}</strong>
                </button>
                <button
                  type="button"
                  className="country-mini-pill num"
                  disabled={capitalCount === 0}
                  onClick={() => capitalCount > 0 && setCountryTab('capital')}
                >
                  {t('layer_stocks', 'Public stocks')} <strong>{formatNumber(countryStocks.length)}</strong>
                </button>
                <button
                  type="button"
                  className="country-mini-pill num"
                  disabled={industryCount === 0}
                  onClick={() => industryCount > 0 && setCountryTab('industry')}
                >
                  {t('layer_deployments', 'Factory deployments')} <strong>{formatNumber(countryDeployments.length)}</strong>
                </button>
                <button
                  type="button"
                  className="country-mini-pill num"
                  disabled={industryCount === 0}
                  onClick={() => industryCount > 0 && setCountryTab('industry')}
                >
                  {t('layer_supply_chain', 'Supply chain')} <strong>{formatNumber(suppliers.length)}</strong>
                </button>
                <button
                  type="button"
                  className="country-mini-pill num"
                  disabled={mediaCount === 0}
                  onClick={() => mediaCount > 0 && setCountryTab('media')}
                >
                  {t('nav_news', 'News')} <strong>{formatNumber(countryNews.length)}</strong>
                </button>
                <button
                  type="button"
                  className="country-mini-pill num"
                  disabled={mediaCount === 0}
                  onClick={() => mediaCount > 0 && setCountryTab('media')}
                >
                  {t('historical_milestones', 'Historical milestones')} <strong>{formatNumber(countryMilestones.length)}</strong>
                </button>
              </div>

              <section>
                <h3 className="sheet-section-title">{t('chart_country_profile', 'Ecosystem balance (0–100 log)')}</h3>
                <RadarProfileChart
                  axes={radarAxes}
                  ariaLabel={`${localized} ${t('chart_country_profile', 'Ecosystem balance (0–100 log)')}`}
                />
              </section>

              {c.flagship_initiatives.length > 0 && (
                <p className="sheet-prose" style={{ fontSize: 'var(--text-sm)' }}>
                  {c.flagship_initiatives.join(' · ')}
                </p>
              )}

              {c.country_code === 'CN' && onOpenDoc && (
                <div className="inline-links">
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => onOpenDoc('09-china-humanoid-deep-dive.md')}
                  >
                    {t('china_deep_dive', 'China deep-dive report')}
                  </button>
                </div>
              )}

              <section>
                <h3 className="sheet-section-title">{t('research_tracks', 'Research tracks (2020–2026)')}</h3>
                <div className="track-breakdown-grid">
                  <div className="track-row">
                    <div>
                      <span className="track-name">{t('humanoid_papers', 'Humanoid papers')}</span>
                      <span className="track-scope">{t('track_scope_humanoid', '"humanoid robot" · Title/Abs')}</span>
                    </div>
                    <strong className="num">{formatNumber(c.humanoid_works_2020_2026)}</strong>
                  </div>
                  <div className="track-row">
                    <div>
                      <span className="track-name">{t('vla_papers', 'VLA papers')}</span>
                      <span className="track-scope">{t('track_scope_vla', '"vision-language-action" · Title/Abs')}</span>
                    </div>
                    <strong className="num">{formatNumber(c.vla_works_2020_2026 || 0)}</strong>
                  </div>
                  <div className="track-row">
                    <div>
                      <span className="track-name">{t('locomotion_papers', 'Locomotion papers')}</span>
                      <span className="track-scope">{t('track_scope_locomotion', 'Bipedal & legged control · T10879')}</span>
                    </div>
                    <strong className="num">{formatNumber(c.locomotion_works_2020_2026)}</strong>
                  </div>
                  <div className="track-row">
                    <div>
                      <span className="track-name">{t('manipulation_papers', 'Manipulation papers')}</span>
                      <span className="track-scope">{t('track_scope_manipulation', 'Grasping, hands & manipulation · T10653')}</span>
                    </div>
                    <strong className="num">{formatNumber(c.manipulation_works_2020_2026)}</strong>
                  </div>
                  <div className="track-row">
                    <div>
                      <span className="track-name">{t('robotics_papers', 'Robotics (general)')}</span>
                      <span className="track-scope">{t('track_scope_robotics', 'Broad robotics benchmark · Title/Abs')}</span>
                    </div>
                    <strong className="num">{formatNumber(c.robotics_works_2020_2026 || 0)}</strong>
                  </div>
                </div>
                <p className="track-footnote">
                  {t(
                    'research_methodology_note',
                    'Strict Title/Abstract and curated Topic queries exclude passing full-text mentions. Co-authored papers are full-counted per country.'
                  )}
                </p>
              </section>
            </>
          )}

          {activeCountryTab === 'industry' && companies.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('companies_directory', 'Humanoid companies')} ({formatNumber(companies.length)})
              </h3>
              <div className="hairline-list">
                {companies.slice(0, 20).map((comp) => (
                  <button
                    key={comp.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({
                        layer: 'company',
                        id: comp.id,
                        lat: comp.lat,
                        lng: comp.lng,
                        country_code: comp.country_code,
                      })
                    }
                  >
                    <strong>
                      {comp.name}
                      {comp.ticker ? ` (${comp.ticker})` : ''}
                    </strong>
                    <span className="hairline-row-meta">
                      {comp.city} · {comp.flagship_robots.slice(0, 2).join(', ') || comp.company_type}
                      {comp.tracked_funding_usd_m !== null ? ` · ${formatUSD(comp.tracked_funding_usd_m)}` : ''}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'industry' && countryDeployments.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_deployments', 'Factory deployments')} ({formatNumber(countryDeployments.length)})
              </h3>
              <div className="hairline-list">
                {countryDeployments.slice(0, 12).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({
                        layer: 'deployment',
                        id: d.id,
                        lat: d.lat,
                        lng: d.lng,
                        country_code: d.country_code,
                      })
                    }
                  >
                    <strong>{d.customer} · {d.site_name}</strong>
                    <span className="hairline-row-meta num">
                      {d.city} · {d.robot_name} ({d.oem}) · {d.start_year}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'industry' && robots.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_robots', 'Robots')} ({formatNumber(robots.length)})
              </h3>
              <div className="hairline-list">
                {robots.slice(0, 15).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({
                        layer: 'robot_oem',
                        id: r.id,
                        lat: r.lat,
                        lng: r.lng,
                        country_code: r.country_code,
                      })
                    }
                  >
                    <strong>{r.name}</strong>
                    <span className="hairline-row-meta">
                      {r.company}, {formFactorLabel(r.form_factor)}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'industry' && suppliers.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_supply_chain', 'Supply chain')} ({formatNumber(suppliers.length)})
              </h3>
              <div className="hairline-list">
                {suppliers.slice(0, 15).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({
                        layer: 'supply_chain',
                        id: s.id,
                        lat: s.lat,
                        lng: s.lng,
                        country_code: s.country_code,
                      })
                    }
                  >
                    <strong>{s.company}</strong>
                    <span className="hairline-row-meta">
                      {s.city} · {s.tier} · {s.category.replaceAll('_', ' ')}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'research' && insts.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_institutions', 'Universities')} ({formatNumber(insts.length)})
              </h3>
              <div className="hairline-list">
                {insts.slice(0, 15).map((i) => (
                  <button
                    key={i.openalex_id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({
                        layer: 'institution',
                        id: i.openalex_id,
                        lat: i.lat,
                        lng: i.lng,
                        country_code: i.country_code,
                      })
                    }
                  >
                    <strong>{i.name}</strong>
                    <span className="hairline-row-meta num">
                      {i.city} · {formatNumber(i.humanoid_works_2020_2026)} {t('papers', 'Papers')}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'capital' && countryStocks.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('public_stocks_label', 'Public robotics stocks')} ({formatNumber(countryStocks.length)})
              </h3>
              <div className="hairline-list">
                {countryStocks.slice(0, 14).map((s) => {
                  const ret = s.return_1y_pct;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className="hairline-row"
                      onClick={() =>
                        onSelect({
                          layer: 'stock',
                          id: s.id,
                          lat: s.lat,
                          lng: s.lng,
                          country_code: s.country_code,
                        })
                      }
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <strong style={{ minWidth: 0 }}>
                          {s.company} <span className="stock-cc num">{s.ticker}</span>
                        </strong>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                          <StockSparkline values={s.sparkline_1y} retPct={ret} width={48} height={18} />
                          {ret !== null && (
                            <span className={`num ${ret >= 0 ? 'stock-ret-pos' : 'stock-ret-neg'}`} style={{ fontWeight: 600 }}>
                              {ret >= 0 ? '+' : ''}
                              {ret.toFixed(1)}%
                            </span>
                          )}
                        </span>
                      </div>
                      <span className="hairline-row-meta num">
                        {formatPrice(s.price, s.currency)} · {s.exchange}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {activeCountryTab === 'research' && repos.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_opensource', 'Open source')} ({formatNumber(repos.length)})
              </h3>
              <div className="hairline-list">
                {repos.slice(0, 15).map((o) => (
                  <a key={o.id} className="hairline-row" href={o.repo_url} target="_blank" rel="noreferrer">
                    <strong>{o.name}</strong>
                    <span className="hairline-row-meta">
                      {o.org}, {o.license}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'capital' && invs.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_investments', 'Investments')} ({formatNumber(invs.length)})
              </h3>
              <div className="hairline-list">
                {invs.map((inv) => (
                  <div key={inv.id} className="hairline-row">
                    <strong>{inv.entity}</strong>
                    <span className="hairline-row-meta num">
                      {inv.round_type} · {formatUSD(inv.amount_usd_m)} · {inv.date}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'capital' && pols.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_policies', 'Policies')} ({formatNumber(pols.length)})
              </h3>
              <div className="hairline-list">
                {pols.map((p) => (
                  <a key={p.id} className="hairline-row" href={p.source_url} target="_blank" rel="noreferrer">
                    <strong>{p.title}</strong>
                    <span className="hairline-row-meta num">
                      {p.year} · {p.status} · {formatSourceLabel(p.source_url, p.source_name)}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'media' && countryNews.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('recent_news', 'Recent news')} ({formatNumber(countryNews.length)})
              </h3>
              <div className="hairline-list">
                {countryNews.slice(0, 6).map((n) => (
                  <a key={n.id} className="hairline-row" href={n.url} target="_blank" rel="noreferrer">
                    <strong>{n.title}</strong>
                    <span className="hairline-row-meta num">
                      {n.source_name} · {(n.published_at || '').slice(0, 10)}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'media' && countryMilestones.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('historical_milestones', 'Historical milestones')} ({formatNumber(countryMilestones.length)})
              </h3>
              <div className="hairline-list">
                {countryMilestones.slice(0, 6).map((ev) => (
                  <a key={ev.id} className="hairline-row" href={ev.source_url} target="_blank" rel="noreferrer">
                    <strong>
                      <span className="num" style={{ color: 'var(--accent)', marginInlineEnd: 6 }}>{ev.year}</span>
                      {locale === 'ko' && ev.title_ko ? ev.title_ko : ev.title_en}
                    </strong>
                    <span className="hairline-row-meta">
                      {ev.entity_name} · {ev.category}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {activeCountryTab === 'media' && countryMedia.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('media_channels_label', 'Media & communities')} ({formatNumber(countryMedia.length)})
              </h3>
              <div className="hairline-list">
                {countryMedia.slice(0, 8).map((m) => (
                  <a key={m.id} className="hairline-row" href={m.url} target="_blank" rel="noreferrer">
                    <strong>{m.name}</strong>
                    <span className="hairline-row-meta">
                      {m.platform} · {m.category}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'institution') {
    const inst = data.institutions.find((x) => x.openalex_id === selected.id);
    if (!inst) return null;
    const linkedPapers = data.papers.filter((p) => p.institution_ids.includes(inst.openalex_id));

    return (
      <DetailSheetShell ariaLabel={inst.name} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{inst.name}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={inst.country_code} size="sm" label={countryName(inst.country_code)} />
              <span>
                {inst.type === 'education'
                  ? t('inst_university', 'University')
                  : inst.type === 'company'
                    ? t('inst_company', 'Company')
                    : inst.type === 'facility'
                      ? t('inst_lab', 'Research lab')
                      : t('inst_other', 'Gov & nonprofit')}{' '}
                · {inst.city}, {countryName(inst.country_code)} ({inst.openalex_id})
              </span>
            </p>
          </div>
          {headerActions}
        </div>

        <div className="sheet-body">
          <div className="summary-grid sheet-summary-grid">
            <div className="summary-cell" title='OpenAlex 2020–2026 · title_and_abstract.search:"humanoid robot"'>
              <span className="summary-num num">{formatNumber(inst.humanoid_works_2020_2026)}</span>
              <span className="summary-caption">{t('humanoid_papers', 'Humanoid papers')}</span>
            </div>
            <div className="summary-cell" title='OpenAlex 2020–2026 · title_and_abstract.search:"vision-language-action"'>
              <span className="summary-num num">{formatNumber(inst.vla_works_2020_2026 || 0)}</span>
              <span className="summary-caption">{t('vla_papers', 'VLA papers')}</span>
            </div>
            <div className="summary-cell" title="OpenAlex 2020–2026 · topics.id:T10879">
              <span className="summary-num num">{formatNumber(inst.locomotion_works_2020_2026)}</span>
              <span className="summary-caption">{t('locomotion_papers', 'Locomotion papers')}</span>
            </div>
            <div className="summary-cell" title="OpenAlex 2020–2026 · topics.id:T10653">
              <span className="summary-num num">{formatNumber(inst.manipulation_works_2020_2026 || 0)}</span>
              <span className="summary-caption">{t('manipulation_papers', 'Manipulation papers')}</span>
            </div>
            <div className="summary-cell" title="OpenAlex 2020–2026 · title_and_abstract.search:robotics">
              <span className="summary-num num">{formatNumber(inst.robotics_works_2020_2026 || 0)}</span>
              <span className="summary-caption">{t('robotics_papers', 'Robotics (general)')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">{formatNumber(inst.total_cited_by_count)}</span>
              <span className="summary-caption">{t('total_citations', 'Total citations')}</span>
            </div>
          </div>
          {inst.notable_labs.length > 0 && (
            <section>
              <h3 className="sheet-section-title">{t('notable_labs', 'Notable labs')}</h3>
              <p className="sheet-prose" style={{ fontSize: 'var(--text-sm)' }}>
                {inst.notable_labs.join(', ')}
              </p>
            </section>
          )}

          {inst.notable_researchers.length > 0 && (
            <section>
              <h3 className="sheet-section-title">{t('key_researchers', 'Key researchers')}</h3>
              <p className="sheet-prose" style={{ fontSize: 'var(--text-sm)' }}>
                {inst.notable_researchers.join(', ')}
              </p>
            </section>
          )}

          <div className="inline-links">
            <button type="button" className="primary-btn" onClick={() => focusCountry(inst.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
            {inst.ror && (
              <a href={inst.ror} target="_blank" rel="noreferrer">
                ROR <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
              </a>
            )}
            {inst.homepage_url && (
              <a href={inst.homepage_url} target="_blank" rel="noreferrer">
                {extractDomain(inst.homepage_url)} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
              </a>
            )}
          </div>

          <section>
            <h3 className="sheet-section-title">
              {t('linked_papers', 'Linked papers')} ({formatNumber(linkedPapers.length)})
            </h3>
            <div className="hairline-list">
              {linkedPapers.slice(0, 25).map((p) => (
                <a key={p.id} className="hairline-row" href={p.url} target="_blank" rel="noreferrer">
                  <strong>{p.title}</strong>
                  <span className="hairline-row-meta num">
                    {p.year} · {p.source}
                    {p.citations !== null ? ` · ${formatNumber(p.citations)} ${t('citations', 'Citations')}` : ''}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'robot_oem') {
    const r = data.robots.find((x) => x.id === selected.id);
    if (!r) return null;
    return (
      <DetailSheetShell ariaLabel={r.name} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{r.name}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={r.country_code} size="sm" label={countryName(r.country_code)} />
              <span>{r.company}, {r.city}, {countryName(r.country_code)}</span>
            </p>
          </div>
          {headerActions}
        </div>

        <div className="sheet-body">
          <div className="sheet-visual-wrap sheet-visual-inline">
            <RobotVisual robot={r} variant="hero" formFactorLabel={formFactorLabel} t={t} />
          </div>

          <div className="summary-grid sheet-summary-grid">
            <div className="summary-cell">
              <span className="summary-num num">{r.dof ?? 'n/a'}</span>
              <span className="summary-caption">{t('dof', 'DOF')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">{r.height_cm ? `${r.height_cm} cm` : 'n/a'}</span>
              <span className="summary-caption">{t('height', 'Height')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">{r.weight_kg ? `${r.weight_kg} kg` : 'n/a'}</span>
              <span className="summary-caption">{t('weight', 'Weight')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">{r.payload_kg ? `${r.payload_kg} kg` : 'n/a'}</span>
              <span className="summary-caption">{t('payload', 'Payload')}</span>
            </div>
          </div>
          <div className="hairline-list">
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('form_factor', 'Form factor')}</span>
              <strong>{formFactorLabel(r.form_factor)}</strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('stage', 'Stage')}</span>
              <strong>{stageLabel(r.commercialization_stage)}</strong>
            </div>
            {r.estimated_price_usd && (
              <div className="hairline-row">
                <span className="hairline-row-meta">{t('price', 'Price')}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  <strong className="num">{r.estimated_price_usd}</strong>
                  {r.price_type && (
                    <span className={`price-type-badge ${r.price_type}`}>
                      {r.price_type === 'msrp'
                        ? 'MSRP'
                        : r.price_type === 'preorder'
                          ? 'Pre-order'
                          : r.price_type === 'target'
                            ? 'Target'
                            : r.price_type === 'raas'
                              ? 'RaaS'
                              : r.price_type === 'bom'
                                ? 'BOM'
                                : r.price_type === 'quote_est'
                                  ? 'Est. / Quote'
                                  : r.price_type === 'enterprise_undisclosed'
                                    ? 'Enterprise'
                                    : 'R&D'}
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>

          {(r.compute_gpu_soc || r.compute_cpu || r.ai_tops || r.actuator_type || r.hand_dof || r.battery_spec || (r.sensors && r.sensors.length > 0)) && (
            <section>
              <h3 className="sheet-section-title">{t('hw_specs', 'Hardware & compute specs')}</h3>
              <div className="hairline-list">
                {r.compute_gpu_soc && (
                  <div className="hairline-row">
                    <span className="hairline-row-meta">{t('gpu_soc_label', 'GPU / AI SoC')}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      <strong>{r.compute_gpu_soc}</strong>
                      {typeof r.ai_tops === 'number' && r.ai_tops > 0 && (
                        <span className="tops-badge num">
                          {r.ai_tops.toLocaleString('en-US')} {r.compute_family === 'nvidia_thor' ? 'TFLOPS' : 'TOPS'}
                        </span>
                      )}
                    </span>
                  </div>
                )}
                {r.compute_cpu && (
                  <div className="hairline-row">
                    <span className="hairline-row-meta">{t('cpu_label', 'CPU')}</span>
                    <strong>{r.compute_cpu}</strong>
                  </div>
                )}
                {!r.compute_gpu_soc && typeof r.ai_tops === 'number' && r.ai_tops > 0 && (
                  <div className="hairline-row">
                    <span className="hairline-row-meta">{t('ai_compute_label', 'AI compute')}</span>
                    <strong className="num">
                      {r.ai_tops.toLocaleString('en-US')} {r.compute_family === 'nvidia_thor' ? 'TFLOPS' : 'TOPS'}
                    </strong>
                  </div>
                )}
                {r.actuator_type && (
                  <div className="hairline-row">
                    <span className="hairline-row-meta">{t('actuators_label', 'Actuators')}</span>
                    <strong>{r.actuator_type}</strong>
                  </div>
                )}
                {r.hand_dof && (
                  <div className="hairline-row">
                    <span className="hairline-row-meta">{t('hand_dof_label', 'Dexterous hands')}</span>
                    <strong>{r.hand_dof}</strong>
                  </div>
                )}
                {r.battery_spec && (
                  <div className="hairline-row">
                    <span className="hairline-row-meta">{t('battery_label', 'Battery / runtime')}</span>
                    <strong>{r.battery_spec}</strong>
                  </div>
                )}
              </div>
              {r.sensors && r.sensors.length > 0 && (
                <div style={{ marginTop: 10 }}>
                  <div className="hairline-row-meta" style={{ marginBottom: 6 }}>{t('sensors_label', 'Sensors')}</div>
                  <div className="sensor-chips">
                    {r.sensors.map((sensor) => (
                      <span key={sensor} className="sensor-chip">{sensor}</span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {r.notes && <p className="sheet-prose">{r.notes}</p>}

          <div className="inline-links">
            <a className="primary-btn" href={r.official_url} target="_blank" rel="noreferrer">
              {extractDomain(r.official_url)} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(r.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'opensource') {
    const o = data.opensource.find((x) => x.id === selected.id);
    if (!o) return null;
    return (
      <DetailSheetShell ariaLabel={o.name} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{o.name}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={o.country_code} size="sm" label={countryName(o.country_code)} />
              <span>{o.org}, {o.city}, {countryName(o.country_code)}</span>
            </p>
          </div>
          {headerActions}
        </div>
        <div className="sheet-body">
          <div className="hairline-list">
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('license', 'License')}</span>
              <strong>{o.license}</strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('language', 'Language')}</span>
              <strong>{o.language}</strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('supported_platforms', 'Supported platforms')}</span>
              <strong>{o.platforms.join(', ')}</strong>
            </div>
          </div>
          <p className="sheet-prose">{o.summary}</p>
          <div className="inline-links">
            <a className="primary-btn" href={o.repo_url} target="_blank" rel="noreferrer">
              {t('view_on_github', 'View on GitHub')} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(o.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'investment') {
    const inv = data.investments.find((x) => x.id === selected.id);
    if (!inv) return null;
    return (
      <DetailSheetShell ariaLabel={inv.entity} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{inv.entity}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={inv.country_code} size="sm" label={countryName(inv.country_code)} />
              <span>{inv.round_type}, {inv.city}, {countryName(inv.country_code)} ({inv.date})</span>
            </p>
          </div>
          {headerActions}
        </div>
        <div className="sheet-body">
          <div className="summary-grid sheet-summary-grid">
            <div className="summary-cell">
              <span className="summary-num num">{formatUSD(inv.amount_usd_m)}</span>
              <span className="summary-caption">{t('amount', 'Amount')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">{formatUSD(inv.valuation_usd_m)}</span>
              <span className="summary-caption">{t('valuation', 'Valuation')}</span>
            </div>
          </div>
          <section>
            <h3 className="sheet-section-title">{t('lead_investors', 'Investors')}</h3>
            <p className="sheet-prose">{inv.lead_investors.join(', ')}</p>
          </section>
          <div className="inline-links">
            <a className="primary-btn" href={inv.source_url} target="_blank" rel="noreferrer">
              {formatSourceLabel(inv.source_url, inv.source_name)} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(inv.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'supply_chain') {
    const s = data.supplyChain.find((x) => x.id === selected.id);
    if (!s) return null;
    return (
      <DetailSheetShell ariaLabel={s.company} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{s.company}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={s.country_code} size="sm" label={countryName(s.country_code)} />
              <span>{s.tier} · {s.city}, {countryName(s.country_code)}</span>
            </p>
          </div>
          {headerActions}
        </div>
        <div className="sheet-body">
          <div className="hairline-list">
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('layer_supply_chain', 'Supply chain')}</span>
              <strong>{s.category.replaceAll('_', ' ')}</strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('products', 'Products')}</span>
              <strong>{s.flagship_products.join(', ')}</strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('used_by', 'Used by')}</span>
              <strong>{s.used_by.join(', ')}</strong>
            </div>
          </div>
          {s.notes && <p className="sheet-prose">{s.notes}</p>}
          <div className="inline-links">
            <a className="primary-btn" href={s.official_url} target="_blank" rel="noreferrer">
              {extractDomain(s.official_url)} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(s.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'stock') {
    const s = (data.stocks || []).find((x) => x.id === selected.id);
    if (!s) return null;
    const secMeta = SECTOR_META.find((m) => m.id === s.sector);
    const secLabel = secMeta ? t(secMeta.key, secMeta.fallback) : s.sector.replaceAll('_', ' ');
    const ret = s.return_1y_pct;
    const matchedComp = (data.companies || []).find(
      (comp) =>
        (comp.ticker && s.ticker.toUpperCase().startsWith(comp.ticker.toUpperCase())) ||
        comp.name.toLowerCase() === s.company.toLowerCase()
    );
    const linkedRobots = matchedComp
      ? data.robots.filter((r) => matchedComp.robot_ids.includes(r.id))
      : [];

    return (
      <DetailSheetShell ariaLabel={`${s.company} (${s.ticker})`} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <div className="sheet-title-row">
              <CountryFlag code={s.country_code} size="lg" label={countryName(s.country_code)} />
              <h2 className="sheet-title">{s.company}</h2>
            </div>
            <p className="sheet-meta num">
              {s.ticker} · {s.exchange} · {s.city}, {countryName(s.country_code)}
            </p>
          </div>
          {headerActions}
        </div>

        <div className="sheet-body">
          <div className="summary-grid sheet-summary-grid">
            <div className="summary-cell">
              <span className="summary-num num">{formatPrice(s.price, s.currency)}</span>
              <span className="summary-caption">{t('stocks_col_price', 'Price')}</span>
            </div>
            <div className="summary-cell">
              <span className={`summary-num num ${ret === null ? '' : ret >= 0 ? 'stock-ret-pos' : 'stock-ret-neg'}`}>
                {ret === null ? 'n/a' : `${ret >= 0 ? '+' : ''}${ret.toFixed(1)}%`}
              </span>
              <span className="summary-caption">{t('stocks_col_1y', '1Y return')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">
                {s.high_52w !== null ? formatPrice(s.high_52w, s.currency) : 'n/a'}
              </span>
              <span className="summary-caption">{t('stocks_high_52w', '52W High')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">
                {s.low_52w !== null ? formatPrice(s.low_52w, s.currency) : 'n/a'}
              </span>
              <span className="summary-caption">{t('stocks_low_52w', '52W Low')}</span>
            </div>
          </div>
          <div className="sheet-stock-hero">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="stock-sector-tag" style={{ marginTop: 0 }}>
                <span className="series-dot" style={{ background: SECTOR_COLOR.get(s.sector) || '#64748B' }} />
                <span>{secLabel}</span>
              </span>
              <span className="hairline-row-meta num">{s.price_as_of}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
              <StockSparkline values={s.sparkline_1y} retPct={ret} width={220} height={54} />
              <div style={{ flex: '1 1 90px', minWidth: 90 }}>
                <div className="hairline-row-meta" style={{ marginBottom: 4 }}>{t('stocks_col_52w', '52W range')}</div>
                <RangeBar52W price={s.price} low={s.low_52w} high={s.high_52w} />
              </div>
            </div>
          </div>

          <section>
            <h3 className="sheet-section-title">{t('stocks_col_role', 'Humanoid / robotics role')}</h3>
            <p className="sheet-prose">{s.humanoid_role}</p>
          </section>

          {matchedComp && (
            <section>
              <h3 className="sheet-section-title">{t('layer_companies', 'Companies')}</h3>
              <div className="hairline-list">
                <button
                  type="button"
                  className="hairline-row"
                  onClick={() =>
                    onSelect({
                      layer: 'company',
                      id: matchedComp.id,
                      lat: matchedComp.lat,
                      lng: matchedComp.lng,
                      country_code: matchedComp.country_code,
                    })
                  }
                >
                  <strong>{matchedComp.name}</strong>
                  <span className="hairline-row-meta">{matchedComp.core_technology}</span>
                </button>
              </div>
            </section>
          )}

          {linkedRobots.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_robots', 'Robots')} ({linkedRobots.length})
              </h3>
              <div className="hairline-list">
                {linkedRobots.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({ layer: 'robot_oem', id: r.id, lat: r.lat, lng: r.lng, country_code: r.country_code })
                    }
                  >
                    <strong>{r.name}</strong>
                    <span className="hairline-row-meta">{formFactorLabel(r.form_factor)}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          <p className="track-footnote">
            {t(
              'stocks_disclaimer',
              "Informational snapshot only, not investment advice. Prices are denominated in each exchange's local currency."
            )}
          </p>

          <div className="inline-links">
            <a className="primary-btn" href={s.yahoo_url} target="_blank" rel="noreferrer">
              {t('view_on_yahoo', 'Yahoo Finance')} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(s.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'deployment') {
    const d = (data.deployments || []).find((x) => x.id === selected.id);
    if (!d) return null;
    const linkedRobot = data.robots.find((r) => r.id === d.robot_id);
    const statusText =
      d.status === 'commercial_contract'
        ? t('deployment_status_contract', 'Commercial')
        : d.status === 'training_center'
          ? t('deployment_status_training', 'Training center')
          : t('deployment_status_pilot', 'Active pilot');

    return (
      <DetailSheetShell ariaLabel={`${d.customer} ${d.site_name}`} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <div className="sheet-title-row">
              <CountryFlag code={d.country_code} size="lg" label={countryName(d.country_code)} />
              <h2 className="sheet-title">{d.customer}</h2>
            </div>
            <p className="sheet-meta">
              {d.site_name} · {d.city}, {countryName(d.country_code)}
            </p>
          </div>
          {headerActions}
        </div>

        <div className="sheet-body">
          <div className="hairline-list">
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('deployed_robot', 'Deployed robot')}</span>
              {linkedRobot ? (
                <button
                  type="button"
                  className="text-action"
                  style={{ fontWeight: 700 }}
                  onClick={() =>
                    onSelect({
                      layer: 'robot_oem',
                      id: linkedRobot.id,
                      lat: linkedRobot.lat,
                      lng: linkedRobot.lng,
                      country_code: linkedRobot.country_code,
                    })
                  }
                >
                  {d.robot_name} ({d.oem})
                </button>
              ) : (
                <strong>{d.robot_name} ({d.oem})</strong>
              )}
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('deployment_site', 'Deployment site')}</span>
              <strong>{d.site_name}</strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('stage', 'Stage')}</span>
              <strong>
                <span className={`deploy-status-badge ${d.status}`}>{statusText}</span>
              </strong>
            </div>
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('founded_year', 'Start')}</span>
              <strong className="num">{d.start_year}</strong>
            </div>
          </div>

          <section>
            <h3 className="sheet-section-title">{t('deployment_task', 'Task & verified metrics')}</h3>
            <p className="sheet-prose">{d.task_summary}</p>
          </section>

          <section>
            <h3 className="sheet-section-title">{t('verified_metrics', 'Verified metrics')}</h3>
            <p className="sheet-prose">{d.verified_metrics}</p>
          </section>

          <div className="inline-links">
            <a className="primary-btn" href={d.source_url} target="_blank" rel="noreferrer">
              {formatSourceLabel(d.source_url, d.source_name)} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(d.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  if (selected.layer === 'company') {
    const comp = (data.companies || []).find((x) => x.id === selected.id);
    if (!comp) return null;
    const matchedStock = comp.ticker
      ? (data.stocks || []).find((s) => s.ticker.toUpperCase().startsWith(comp.ticker!.toUpperCase()))
      : undefined;
    const compRobots = data.robots.filter((r) => comp.robot_ids.includes(r.id));

    return (
      <DetailSheetShell ariaLabel={comp.name} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
        <div className="sheet-header">
          <div>
            <div className="sheet-title-row">
              <CountryFlag code={comp.country_code} size="lg" label={countryName(comp.country_code)} />
              <h2 className="sheet-title">{comp.name}</h2>
            </div>
            <p className="sheet-meta num">
              {comp.city}, {countryName(comp.country_code)}
              {comp.founded_year ? ` · ${t('founded_year', 'Founded')} ${comp.founded_year}` : ''}
            </p>
          </div>
          {headerActions}
        </div>

        <div className="sheet-body">
          <div className="summary-grid sheet-summary-grid">
            <div className="summary-cell">
              <span className="summary-num num">{comp.ticker || comp.listing_status}</span>
              <span className="summary-caption">{t('listing_status', 'Listing')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">
                {comp.tracked_funding_usd_m !== null ? formatUSD(comp.tracked_funding_usd_m) : '-'}
              </span>
              <span className="summary-caption">{t('tracked_funding', 'Tracked funding')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">
                {comp.latest_valuation_usd_m !== null ? formatUSD(comp.latest_valuation_usd_m) : '-'}
              </span>
              <span className="summary-caption">{t('valuation', 'Valuation')}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-num num">{formatNumber(comp.opensource_repos_count)}</span>
              <span className="summary-caption">{t('layer_opensource', 'Open source')}</span>
            </div>
          </div>
          {matchedStock && (
            <button
              type="button"
              className="primary-btn"
              onClick={() =>
                onSelect({
                  layer: 'stock',
                  id: matchedStock.id,
                  lat: matchedStock.lat,
                  lng: matchedStock.lng,
                  country_code: matchedStock.country_code,
                })
              }
            >
              {matchedStock.ticker}: {formatPrice(matchedStock.price, matchedStock.currency)}
              {matchedStock.return_1y_pct !== null
                ? ` (${matchedStock.return_1y_pct >= 0 ? '+' : ''}${matchedStock.return_1y_pct.toFixed(1)}%)`
                : ''}
            </button>
          )}

          <p className="sheet-prose">{locale === 'ko' && comp.summary_ko ? comp.summary_ko : comp.summary_en}</p>

          <div className="hairline-list">
            <div className="hairline-row">
              <span className="hairline-row-meta">{t('core_technology', 'Core technology')}</span>
              <strong>{comp.core_technology}</strong>
            </div>
            {comp.commercial_partners.length > 0 && (
              <div className="hairline-row">
                <span className="hairline-row-meta">{t('commercial_partners', 'Commercial partners')}</span>
                <strong>{comp.commercial_partners.join(', ')}</strong>
              </div>
            )}
          </div>

          {compRobots.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('layer_robots', 'Robots')} ({compRobots.length})
              </h3>
              <div className="hairline-list">
                {compRobots.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="hairline-row"
                    onClick={() =>
                      onSelect({ layer: 'robot_oem', id: r.id, lat: r.lat, lng: r.lng, country_code: r.country_code })
                    }
                  >
                    <strong>{r.name}</strong>
                    <span className="hairline-row-meta">{formFactorLabel(r.form_factor)}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          <div className="inline-links">
            <a className="primary-btn" href={comp.official_url} target="_blank" rel="noreferrer">
              {extractDomain(comp.official_url)} <ExternalLink size={13} />
            </a>
            <button type="button" className="text-action" onClick={() => focusCountry(comp.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>
        </div>
      </DetailSheetShell>
    );
  }

  const pol = data.policies.find((x) => x.id === selected.id);
  if (!pol) return null;
  return (
    <DetailSheetShell ariaLabel={pol.title} selectedKey={selectedKey} expanded={expanded} onSetExpanded={setExpanded} onClose={onClose}>
      <div className="sheet-header">
        <div>
          <h2 className="sheet-title">{pol.title}</h2>
          <p className="sheet-meta sheet-meta-inline num">
            <CountryFlag code={pol.country_code} size="sm" label={countryName(pol.country_code)} />
            <span>{countryName(pol.country_code)}, {pol.year}, {pol.status}</span>
          </p>
        </div>
        {headerActions}
      </div>
      <div className="sheet-body">
        <p className="sheet-prose">{pol.summary}</p>
        <div className="inline-links">
          <a className="primary-btn" href={pol.source_url} target="_blank" rel="noreferrer">
            {formatSourceLabel(pol.source_url, pol.source_name)} <ExternalLink size={13} />
          </a>
          <button type="button" className="text-action" onClick={() => focusCountry(pol.country_code)}>
            {t('country_dossier', 'Country profile')}
          </button>
        </div>
      </div>
    </DetailSheetShell>
  );
}
