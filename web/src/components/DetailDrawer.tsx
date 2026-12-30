import { ExternalLink, X } from 'lucide-react';
import type { HumanoidDatasetBundle, SelectedEntity } from '../types/data';
import type { CityHubRecord } from '../utils/atlasMetrics';
import { extractDomain, formatSourceLabel } from '../utils/urlMeta';
import { RobotVisual } from './RobotVisual';
import { RadarProfileChart } from './Charts';
import { CountryFlag } from './CountryFlag';

interface DetailDrawerProps {
  selected: SelectedEntity | null;
  data: HumanoidDatasetBundle;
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

export function DetailDrawer({
  selected,
  data,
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
  if (!selected) return null;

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

    return (
      <aside className="detail-sheet" aria-label={hub.city}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{hub.city}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={hub.country_code} size="sm" label={countryName(hub.country_code)} />
              <span>{t('city_hub', 'City hub')} · {countryName(hub.country_code)}</span>
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
        </div>

        <div className="summary-grid" style={{ borderInlineStart: 'none' }}>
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

        <div className="sheet-body">
          <div className="inline-links">
            <button type="button" className="primary-btn" onClick={() => focusCountry(hub.country_code)}>
              {t('country_dossier', 'Country profile')}
            </button>
          </div>

          {robots.length > 0 && (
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

          {insts.length > 0 && (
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

          {repos.length > 0 && (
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

          {invs.length > 0 && (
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
      </aside>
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

    return (
      <aside className="detail-sheet" aria-label={localized}>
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
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
        </div>

        <div className="summary-grid" style={{ borderInlineStart: 'none' }}>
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

        <div className="sheet-body">
          <section>
            <h3 className="sheet-section-title">{t('research_tracks', 'Research tracks (2020–2026)')}</h3>
            <div className="track-breakdown-grid">
              <div className="track-row">
                <div>
                  <span className="track-name">{t('humanoid_papers', 'Humanoid papers')}</span>
                  <span className="track-scope">&quot;humanoid robot&quot; · Title/Abs</span>
                </div>
                <strong className="num">{formatNumber(c.humanoid_works_2020_2026)}</strong>
              </div>
              <div className="track-row">
                <div>
                  <span className="track-name">{t('vla_papers', 'VLA papers')}</span>
                  <span className="track-scope">&quot;vision-language-action&quot; · Title/Abs</span>
                </div>
                <strong className="num">{formatNumber(c.vla_works_2020_2026 || 0)}</strong>
              </div>
              <div className="track-row">
                <div>
                  <span className="track-name">{t('locomotion_papers', 'Locomotion papers')}</span>
                  <span className="track-scope">Topic T10879</span>
                </div>
                <strong className="num">{formatNumber(c.locomotion_works_2020_2026)}</strong>
              </div>
              <div className="track-row">
                <div>
                  <span className="track-name">{t('manipulation_papers', 'Manipulation papers')}</span>
                  <span className="track-scope">Topic T10653</span>
                </div>
                <strong className="num">{formatNumber(c.manipulation_works_2020_2026)}</strong>
              </div>
              <div className="track-row">
                <div>
                  <span className="track-name">{t('robotics_papers', 'Robotics (general)')}</span>
                  <span className="track-scope">robotics · Title/Abs benchmark</span>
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
            <h3 className="sheet-section-title">{t('chart_country_profile', 'Ecosystem balance (0–100 log)')}</h3>
            <RadarProfileChart
              axes={radarAxes}
              ariaLabel={`${localized} ${t('chart_country_profile', 'Ecosystem balance (0–100 log)')}`}
            />
          </section>

          {companies.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('companies_directory', 'Humanoid companies')} ({formatNumber(companies.length)})
              </h3>
              <div className="hairline-list">
                {companies.slice(0, 20).map((comp) => (
                  <a
                    key={comp.id}
                    href={comp.official_url}
                    target="_blank"
                    rel="noreferrer"
                    className="hairline-row"
                    style={{ textDecoration: 'none' }}
                  >
                    <strong>
                      {comp.name}
                      {comp.ticker ? ` (${comp.ticker})` : ''}
                    </strong>
                    <span className="hairline-row-meta">
                      {comp.city} · {comp.flagship_robots.slice(0, 2).join(', ') || comp.company_type}
                      {comp.tracked_funding_usd_m !== null ? ` · ${formatUSD(comp.tracked_funding_usd_m)}` : ''}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {robots.length > 0 && (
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

          {suppliers.length > 0 && (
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

          {insts.length > 0 && (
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

          {countryStocks.length > 0 && (
            <section>
              <h3 className="sheet-section-title">
                {t('public_stocks_label', 'Public robotics stocks')} ({formatNumber(countryStocks.length)})
              </h3>
              <div className="hairline-list">
                {countryStocks.slice(0, 12).map((s) => {
                  const ret = s.return_1y_pct;
                  return (
                    <a key={s.id} className="hairline-row" href={s.yahoo_url} target="_blank" rel="noreferrer">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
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
                        {s.price.toLocaleString('en-US', {
                          minimumFractionDigits: s.currency === 'KRW' || s.currency === 'JPY' ? 0 : 2,
                          maximumFractionDigits: s.currency === 'KRW' || s.currency === 'JPY' ? 0 : 2,
                        })}{' '}
                        {s.currency} · {s.exchange}
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {repos.length > 0 && (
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

          {invs.length > 0 && (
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

          {pols.length > 0 && (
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
        </div>
      </aside>
    );
  }

  if (selected.layer === 'institution') {
    const inst = data.institutions.find((x) => x.openalex_id === selected.id);
    if (!inst) return null;
    const linkedPapers = data.papers.filter((p) => p.institution_ids.includes(inst.openalex_id));

    return (
      <aside className="detail-sheet" aria-label={inst.name}>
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
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
        </div>

        <div className="summary-grid" style={{ borderInlineStart: 'none' }}>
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

        <div className="sheet-body">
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
      </aside>
    );
  }

  if (selected.layer === 'robot_oem') {
    const r = data.robots.find((x) => x.id === selected.id);
    if (!r) return null;
    return (
      <aside className="detail-sheet" aria-label={r.name}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{r.name}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={r.country_code} size="sm" label={countryName(r.country_code)} />
              <span>{r.company}, {r.city}, {countryName(r.country_code)}</span>
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
        </div>

        <div className="sheet-visual-wrap">
          <RobotVisual robot={r} variant="hero" formFactorLabel={formFactorLabel} t={t} />
        </div>

        <div className="summary-grid" style={{ borderInlineStart: 'none' }}>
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

        <div className="sheet-body">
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
      </aside>
    );
  }

  if (selected.layer === 'opensource') {
    const o = data.opensource.find((x) => x.id === selected.id);
    if (!o) return null;
    return (
      <aside className="detail-sheet" aria-label={o.name}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{o.name}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={o.country_code} size="sm" label={countryName(o.country_code)} />
              <span>{o.org}, {o.city}, {countryName(o.country_code)}</span>
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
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
      </aside>
    );
  }

  if (selected.layer === 'investment') {
    const inv = data.investments.find((x) => x.id === selected.id);
    if (!inv) return null;
    return (
      <aside className="detail-sheet" aria-label={inv.entity}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{inv.entity}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={inv.country_code} size="sm" label={countryName(inv.country_code)} />
              <span>{inv.round_type}, {inv.city}, {countryName(inv.country_code)} ({inv.date})</span>
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
        </div>
        <div className="summary-grid" style={{ borderInlineStart: 'none' }}>
          <div className="summary-cell">
            <span className="summary-num num">{formatUSD(inv.amount_usd_m)}</span>
            <span className="summary-caption">{t('amount', 'Amount')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatUSD(inv.valuation_usd_m)}</span>
            <span className="summary-caption">{t('valuation', 'Valuation')}</span>
          </div>
        </div>
        <div className="sheet-body">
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
      </aside>
    );
  }

  if (selected.layer === 'supply_chain') {
    const s = data.supplyChain.find((x) => x.id === selected.id);
    if (!s) return null;
    return (
      <aside className="detail-sheet" aria-label={s.company}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">{s.company}</h2>
            <p className="sheet-meta sheet-meta-inline">
              <CountryFlag code={s.country_code} size="sm" label={countryName(s.country_code)} />
              <span>{s.tier} · {s.city}, {countryName(s.country_code)}</span>
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
            <X size={16} />
          </button>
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
      </aside>
    );
  }

  const pol = data.policies.find((x) => x.id === selected.id);
  if (!pol) return null;
  return (
    <aside className="detail-sheet" aria-label={pol.title}>
      <div className="sheet-header">
        <div>
          <h2 className="sheet-title">{pol.title}</h2>
          <p className="sheet-meta sheet-meta-inline num">
            <CountryFlag code={pol.country_code} size="sm" label={countryName(pol.country_code)} />
            <span>{countryName(pol.country_code)}, {pol.year}, {pol.status}</span>
          </p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label={t('close', 'Close')}>
          <X size={16} />
        </button>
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
    </aside>
  );
}
