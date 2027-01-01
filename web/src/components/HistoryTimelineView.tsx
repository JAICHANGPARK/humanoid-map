import { useEffect, useMemo, useState } from 'react';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Table2,
} from 'lucide-react';
import type { TimelineDataset, TimelineEvent } from '../types/data';
import { MultiLineAreaChart } from './Charts';

interface HistoryTimelineViewProps {
  timeline: TimelineDataset;
  locale: string;
  onPlayOnMap?: (year: number) => void;
  onLocateEvent: (ev: TimelineEvent) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
  t: (key: string, fallback?: string) => string;
}

type CategoryFilter = 'ALL' | 'robot' | 'research' | 'company' | 'policy' | 'capital';
type RaceMetric =
  | 'cumulative_robots'
  | 'cumulative_companies'
  | 'cumulative_funding_usd_m'
  | 'cumulative_events';

const CAT_COLOR: Record<string, string> = {
  robot: '#C2410C',
  research: '#1D4ED8',
  company: '#0F766E',
  policy: '#6D28D9',
  capital: '#B45309',
};

const CAT_LABEL: Record<string, { en: string; ko: string }> = {
  robot: { en: 'Robot', ko: '로봇' },
  research: { en: 'Research', ko: '연구' },
  company: { en: 'Company', ko: '기업' },
  policy: { en: 'Policy / ISO', ko: '정책·표준' },
  capital: { en: 'Capital', ko: '투자' },
};

const MAP_W = 960;
const MAP_H = 460;

function projX(lng: number): number {
  return ((lng + 180) / 360) * MAP_W;
}

function projY(lat: number): number {
  return ((90 - lat) / 180) * MAP_H;
}

function ringsToPath(rings: number[][][]): string {
  return rings
    .map((ring) => {
      if (!ring.length) return '';
      const segs: string[] = [];
      let prevLng = ring[0][0];
      segs.push(`M${projX(ring[0][0]).toFixed(1)},${projY(ring[0][1]).toFixed(1)}`);
      for (let i = 1; i < ring.length; i++) {
        const [lng, lat] = ring[i];
        // avoid antimeridian horizontal streaks
        const cmd = Math.abs(lng - prevLng) > 180 ? 'M' : 'L';
        segs.push(`${cmd}${projX(lng).toFixed(1)},${projY(lat).toFixed(1)}`);
        prevLng = lng;
      }
      segs.push('Z');
      return segs.join('');
    })
    .join('');
}

function regionOfEvent(ev: TimelineEvent): 'global' | 'na' | 'cn' | 'krjp' | 'eur_row' {
  if (ev.country_code === 'CH' || ev.country_code === 'BE' || ev.country_code === 'SG') return 'global';
  if (ev.country_code === 'US' || ev.country_code === 'CA') return 'na';
  if (ev.country_code === 'CN') return 'cn';
  if (ev.country_code === 'KR' || ev.country_code === 'JP') return 'krjp';
  return 'eur_row';
}

export function HistoryTimelineView({
  timeline,
  locale,
  onPlayOnMap,
  onLocateEvent,
  countryName,
  formatNumber,
  formatUSD,
  t,
}: HistoryTimelineViewProps) {
  const isKo = locale === 'ko';
  const snapshots = timeline.yearly_snapshots;
  const maxIdx = Math.max(0, snapshots.length - 1);

  const [yearIdx, setYearIdx] = useState<number>(maxIdx);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [viewMode, setViewMode] = useState<'playback' | 'table'>('playback');
  const [countryFilter, setCountryFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');
  const [raceMetric, setRaceMetric] = useState<RaceMetric>('cumulative_robots');
  const [growthRange, setGrowthRange] = useState<'recent' | 'all'>('recent');

  const growthSnapshots = useMemo(
    () =>
      growthRange === 'recent'
        ? snapshots.filter((s) => s.year >= 2010)
        : snapshots,
    [snapshots, growthRange]
  );

  const landPaths = useMemo(() => {
    const topo = worldAtlasRaw as unknown as Topology<{ countries: GeometryCollection }>;
    const fc = feature(topo, topo.objects.countries);
    const out: string[] = [];
    for (const f of fc.features) {
      const g = f.geometry;
      if (!g) continue;
      if (g.type === 'Polygon') {
        out.push(ringsToPath(g.coordinates));
      } else if (g.type === 'MultiPolygon') {
        for (const poly of g.coordinates) {
          out.push(ringsToPath(poly));
        }
      }
    }
    return out;
  }, []);

  useEffect(() => {
    if (!playing) return;
    const ms = speed === 2 ? 480 : speed === 0.5 ? 1600 : 950;
    const timer = window.setInterval(() => {
      setYearIdx((prev) => {
        if (prev >= maxIdx) {
          setPlaying(false);
          return maxIdx;
        }
        return prev + 1;
      });
    }, ms);
    return () => window.clearInterval(timer);
  }, [playing, speed, maxIdx]);

  const activeSnap = snapshots[Math.min(yearIdx, maxIdx)];
  const activeYear = activeSnap?.year ?? 2026;
  const activeEra =
    timeline.eras.find((e) => e.id === activeSnap?.era_id) ?? timeline.eras[timeline.eras.length - 1];

  const availableCountries = useMemo(
    () => Array.from(new Set(timeline.events.map((e) => e.country_code))).sort(),
    [timeline.events]
  );

  const filteredAllEvents = useMemo(
    () =>
      timeline.events.filter((e) => {
        if (countryFilter !== 'ALL' && e.country_code !== countryFilter) return false;
        if (categoryFilter !== 'ALL' && e.category !== categoryFilter) return false;
        return true;
      }),
    [timeline.events, countryFilter, categoryFilter]
  );

  const pastEvents = useMemo(
    () => filteredAllEvents.filter((e) => e.year < activeYear),
    [filteredAllEvents, activeYear]
  );

  const yearEvents = useMemo(
    () => filteredAllEvents.filter((e) => e.year === activeYear),
    [filteredAllEvents, activeYear]
  );

  const nearestEventYear = useMemo(() => {
    if (yearEvents.length > 0 || filteredAllEvents.length === 0) return null;
    let best = filteredAllEvents[0].year;
    let bestDist = Math.abs(best - activeYear);
    for (const e of filteredAllEvents) {
      const d = Math.abs(e.year - activeYear);
      if (d < bestDist) {
        best = e.year;
        bestDist = d;
      }
    }
    return best;
  }, [yearEvents.length, filteredAllEvents, activeYear]);

  const leaderboard = useMemo(() => {
    if (!activeSnap) return [];
    const entries = Object.entries(activeSnap.by_country)
      .map(([cc, st]) => ({ cc, val: Number(st[raceMetric] || 0), yearDelta: Number(
        raceMetric === 'cumulative_robots'
          ? st.robots
          : raceMetric === 'cumulative_companies'
            ? st.companies
            : raceMetric === 'cumulative_funding_usd_m'
              ? st.funding_usd_m
              : st.events
      ) }))
      .filter((x) => x.val > 0)
      .sort((a, b) => b.val - a.val || a.cc.localeCompare(b.cc))
      .slice(0, 10);
    return entries;
  }, [activeSnap, raceMetric]);
  const maxLeaderVal = Math.max(1, leaderboard[0]?.val || 1);

  const jumpToYear = (yr: number) => {
    const idx = snapshots.findIndex((s) => s.year >= yr);
    setPlaying(false);
    setYearIdx(idx >= 0 ? idx : maxIdx);
  };

  const handlePlayToggle = () => {
    if (!playing && yearIdx >= maxIdx) {
      setYearIdx(0);
    }
    setPlaying((p) => !p);
  };

  const tableByEra = useMemo(() => {
    return timeline.eras.map((era) => {
      const eraEvents = filteredAllEvents.filter((e) => e.era_id === era.id);
      const years = Array.from(new Set(eraEvents.map((e) => e.year))).sort((a, b) => a - b);
      const rows = years.map((yr) => {
        const list = eraEvents.filter((e) => e.year === yr);
        const buckets = {
          global: list.filter((e) => regionOfEvent(e) === 'global'),
          na: list.filter((e) => regionOfEvent(e) === 'na'),
          cn: list.filter((e) => regionOfEvent(e) === 'cn'),
          krjp: list.filter((e) => regionOfEvent(e) === 'krjp'),
          eur_row: list.filter((e) => regionOfEvent(e) === 'eur_row'),
        };
        return { year: yr, buckets };
      });
      return { era, rows };
    });
  }, [timeline.eras, filteredAllEvents]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_history', 'History')}</h1>
            <p className="page-subtitle">
              {t('history_subtitle', 'Interactive world history of humanoid robotics (1973–2026)')} ·{' '}
              <span className="num">{timeline.events.length}</span> {t('milestones_in_year', 'Milestones')}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            {onPlayOnMap && (
              <button
                type="button"
                className="primary-btn"
                onClick={() => {
                  setPlaying(false);
                  onPlayOnMap(activeYear);
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Globe2 size={14} />
                <span>{isKo ? '지도에서 재생' : 'Play on live map'}</span>
              </button>
            )}
            <div className="segmented" role="group" aria-label="History view mode">
              <button
                type="button"
                className={`seg-btn ${viewMode === 'playback' ? 'active' : ''}`}
                onClick={() => setViewMode('playback')}
              >
                <Play size={13} style={{ marginInlineEnd: 4 }} />
                {t('playback_mode', 'Interactive playback')}
              </button>
              <button
                type="button"
                className={`seg-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => {
                  setPlaying(false);
                  setViewMode('table');
                }}
              >
                <Table2 size={13} style={{ marginInlineEnd: 4 }} />
                {t('world_history_table', 'World history table')}
              </button>
            </div>
          </div>
        </div>

        {/* Era Jump Pills */}
        <div className="era-pill-bar" role="group" aria-label={t('era_jump', 'Jump to era')}>
          {timeline.eras.map((era) => {
            const active = activeEra?.id === era.id;
            return (
              <button
                key={era.id}
                type="button"
                className={`era-pill ${active ? 'active' : ''}`}
                onClick={() => jumpToYear(era.start_year)}
              >
                <span className="num">{era.start_year}–{era.end_year}</span>
                <span>{isKo ? era.title_ko : era.title_en}</span>
              </button>
            );
          })}
        </div>

        {/* Sticky Playback Controls + Filters */}
        <div className="history-player">
          <div className="history-player-row">
            <div className="history-controls-group">
              <button type="button" className="primary-btn history-play-btn" onClick={handlePlayToggle}>
                {playing ? <Pause size={15} /> : <Play size={15} />}
                <span>{playing ? t('pause_history', 'Pause') : t('play_history', 'Play')}</span>
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => { setPlaying(false); setYearIdx((i) => Math.max(0, i - 1)); }}
                disabled={yearIdx <= 0}
                aria-label="Previous year"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => { setPlaying(false); setYearIdx((i) => Math.min(maxIdx, i + 1)); }}
                disabled={yearIdx >= maxIdx}
                aria-label="Next year"
              >
                <ChevronRight size={16} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => { setPlaying(false); setYearIdx(0); }}
                title="Reset to 1973"
                aria-label="Reset to 1973"
              >
                <RotateCcw size={15} />
              </button>
              <div className="segmented" role="group" aria-label="Playback speed">
                {([0.5, 1, 2] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`seg-btn ${speed === s ? 'active' : ''}`}
                    onClick={() => setSpeed(s)}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            <div className="history-year-display num">{activeYear}</div>

            <div className="history-filter-group">
              <select
                className="native-select"
                style={{ width: 155 }}
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                aria-label="Filter by country"
              >
                <option value="ALL">{t('all_countries', 'All countries')}</option>
                {availableCountries.map((cc) => (
                  <option key={cc} value={cc}>{countryName(cc)}</option>
                ))}
              </select>
              <select
                className="native-select"
                style={{ width: 140 }}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
                aria-label="Filter by category"
              >
                <option value="ALL">{isKo ? '전체 분야' : 'All categories'}</option>
                {Object.entries(CAT_LABEL).map(([k, lbl]) => (
                  <option key={k} value={k}>{isKo ? lbl.ko : lbl.en}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="history-scrubber-wrap">
            <span className="num history-bound">{timeline.min_year}</span>
            <input
              type="range"
              className="history-scrubber"
              min={0}
              max={maxIdx}
              value={yearIdx}
              onChange={(e) => {
                setPlaying(false);
                setYearIdx(Number(e.target.value));
              }}
              aria-label="Select history year"
            />
            <span className="num history-bound">{timeline.max_year}</span>
          </div>
        </div>

        {viewMode === 'playback' && activeSnap && (
          <>
            {/* Era Narrative Banner */}
            {activeEra && (
              <div className="history-era-banner">
                <div>
                  <span className="history-era-range num">
                    {activeEra.start_year}–{activeEra.end_year}
                  </span>
                  <h2 className="history-era-title">
                    {isKo ? activeEra.title_ko : activeEra.title_en}
                  </h2>
                </div>
                <p className="history-era-desc">
                  {isKo ? activeEra.summary_ko : activeEra.summary_en}
                </p>
              </div>
            )}

            {/* Cumulative KPI Strip */}
            <div className="history-kpi-strip">
              <div className="history-kpi-cell">
                <span className="summary-num num">{formatNumber(yearEvents.length)}</span>
                <span className="summary-caption">{activeYear} {t('milestones_in_year', 'Milestones')}</span>
              </div>
              <div className="history-kpi-cell">
                <span className="summary-num num">{formatNumber(activeSnap.cumulative_robots)}</span>
                <span className="summary-caption">
                  {t('cumulative_robots', 'Cumulative robots')}
                  {activeSnap.robots_released > 0 ? ` (+${activeSnap.robots_released})` : ''}
                </span>
              </div>
              <div className="history-kpi-cell">
                <span className="summary-num num">{formatNumber(activeSnap.cumulative_companies)}</span>
                <span className="summary-caption">
                  {t('cumulative_companies', 'Cumulative companies')}
                  {activeSnap.companies_founded > 0 ? ` (+${activeSnap.companies_founded})` : ''}
                </span>
              </div>
              <div className="history-kpi-cell">
                <span className="summary-num num">
                  {activeSnap.cumulative_funding_usd_m > 0
                    ? formatUSD(activeSnap.cumulative_funding_usd_m)
                    : '$0'}
                </span>
                <span className="summary-caption">{t('cumulative_funding', 'Cumulative funding')}</span>
              </div>
              <div className="history-kpi-cell">
                <span className="summary-num num">
                  {activeSnap.humanoid_papers > 0 ? formatNumber(activeSnap.humanoid_papers) : '-'}
                  {activeSnap.vla_papers > 0 ? ` / ${formatNumber(activeSnap.vla_papers)}` : ''}
                </span>
                <span className="summary-caption">
                  {isKo ? '당해 논문 (휴머노이드 / VLA)' : 'Papers/yr (Humanoid / VLA)'}
                </span>
              </div>
            </div>

            {/* 2-Column Stage: Animated World Map + Country Race Leaderboard */}
            <div className="history-stage-grid">
              <section className="chart-card history-map-card">
                <div className="chart-head">
                  <h3 className="section-heading" style={{ margin: 0 }}>
                    {isKo ? `세계 지도 누적 연혁 (${timeline.min_year}–${activeYear})` : `World history map (${timeline.min_year}–${activeYear})`}
                  </h3>
                  <div className="history-cat-legend">
                    {Object.entries(CAT_LABEL).map(([k, lbl]) => (
                      <span key={k} className="history-leg-item">
                        <span className="series-dot" style={{ background: CAT_COLOR[k] }} />
                        {isKo ? lbl.ko : lbl.en}
                      </span>
                    ))}
                  </div>
                </div>
                <svg
                  viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                  className="history-svg-map"
                  role="img"
                  aria-label={`Humanoid robotics world history map up to ${activeYear}`}
                >
                  <g className="history-land">
                    {landPaths.map((d, idx) => (
                      <path key={idx} d={d} />
                    ))}
                  </g>
                  {/* Dimmed cumulative past events */}
                  <g>
                    {pastEvents.map((e) => (
                      <circle
                        key={e.id}
                        cx={projX(e.lng)}
                        cy={projY(e.lat)}
                        r={e.impact === 'landmark' ? 3.8 : 2.6}
                        fill={CAT_COLOR[e.category] || '#1D4ED8'}
                        fillOpacity={0.34}
                        style={{ cursor: 'pointer' }}
                        onClick={() => onLocateEvent(e)}
                      >
                        <title>{`${e.year} · ${countryName(e.country_code)}: ${isKo ? e.title_ko : e.title_en}`}</title>
                      </circle>
                    ))}
                  </g>
                  {/* Active year glowing markers */}
                  <g>
                    {yearEvents.map((e) => {
                      const cx = projX(e.lng);
                      const cy = projY(e.lat);
                      const col = CAT_COLOR[e.category] || '#1D4ED8';
                      return (
                        <g key={e.id} style={{ cursor: 'pointer' }} onClick={() => onLocateEvent(e)}>
                          <circle cx={cx} cy={cy} r={10} fill={col} fillOpacity={0.2} className="history-pulse" />
                          <circle
                            cx={cx}
                            cy={cy}
                            r={e.impact === 'landmark' ? 6.2 : 4.8}
                            fill={col}
                            stroke="#FFFFFF"
                            strokeWidth={1.6}
                          />
                          <title>{`${e.year} · ${countryName(e.country_code)}: ${isKo ? e.title_ko : e.title_en}`}</title>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </section>

              <section className="chart-card">
                <div className="chart-head" style={{ gap: 8, flexWrap: 'wrap' }}>
                  <h3 className="section-heading" style={{ margin: 0 }}>
                    {t('country_leaderboard', 'Country race by year')}
                  </h3>
                  <select
                    className="native-select"
                    style={{ width: 132, paddingBlock: 4 }}
                    value={raceMetric}
                    onChange={(e) => setRaceMetric(e.target.value as RaceMetric)}
                  >
                    <option value="cumulative_robots">{t('layer_robots', 'Robots')}</option>
                    <option value="cumulative_companies">{isKo ? '기업 수' : 'Companies'}</option>
                    <option value="cumulative_funding_usd_m">{t('tracked_funding', 'Funding')}</option>
                    <option value="cumulative_events">{t('milestones_in_year', 'Milestones')}</option>
                  </select>
                </div>

                {leaderboard.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                    {isKo ? '해당 연도까지 집계된 데이터가 없습니다.' : 'No tracked country records up to this year.'}
                  </p>
                ) : (
                  <div className="race-bar-list">
                    {leaderboard.map((row, idx) => {
                      const pct = Math.max(4, (row.val / maxLeaderVal) * 100);
                      const isSel = countryFilter === row.cc;
                      const formattedVal =
                        raceMetric === 'cumulative_funding_usd_m'
                          ? formatUSD(row.val)
                          : formatNumber(row.val);
                      const deltaLabel =
                        row.yearDelta > 0
                          ? raceMetric === 'cumulative_funding_usd_m'
                            ? ` +${formatUSD(row.yearDelta)}`
                            : ` +${formatNumber(row.yearDelta)}`
                          : '';
                      return (
                        <button
                          key={row.cc}
                          type="button"
                          className={`race-bar-row ${isSel ? 'active' : ''}`}
                          onClick={() => setCountryFilter((prev) => (prev === row.cc ? 'ALL' : row.cc))}
                        >
                          <span className="race-rank num">{idx + 1}</span>
                          <span className="race-label">{countryName(row.cc)}</span>
                          <span className="race-track">
                            <span className="race-fill" style={{ width: `${pct}%` }} />
                          </span>
                          <span className="race-val num">
                            {formattedVal}
                            {deltaLabel && <em className="race-delta">{deltaLabel}</em>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>

            {/* Cumulative Ecosystem Growth Curve */}
            <section className="chart-card" style={{ marginTop: 22 }}>
              <div className="chart-head">
                <h3 className="section-heading" style={{ margin: 0 }}>
                  {isKo
                    ? `누적 생태계 성장 곡선 (${growthRange === 'recent' ? '2010' : timeline.min_year}–${timeline.max_year})`
                    : `Cumulative ecosystem growth (${growthRange === 'recent' ? '2010' : timeline.min_year}–${timeline.max_year})`}
                </h3>
                <div className="segmented" role="group" aria-label="Growth timeframe">
                  <button
                    type="button"
                    className={`seg-btn ${growthRange === 'recent' ? 'active' : ''}`}
                    onClick={() => setGrowthRange('recent')}
                  >
                    2010–{timeline.max_year}
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${growthRange === 'all' ? 'active' : ''}`}
                    onClick={() => setGrowthRange('all')}
                  >
                    {timeline.min_year}–{timeline.max_year}
                  </button>
                </div>
              </div>
              <MultiLineAreaChart
                labels={growthSnapshots.map((s) => String(s.year))}
                series={[
                  {
                    id: 'robots',
                    label: t('layer_robots', 'Robots'),
                    color: '#C2410C',
                    values: growthSnapshots.map((s) => s.cumulative_robots),
                  },
                  {
                    id: 'companies',
                    label: isKo ? '기업 수' : 'Companies',
                    color: '#0F766E',
                    values: growthSnapshots.map((s) => s.cumulative_companies),
                  },
                  {
                    id: 'events',
                    label: t('milestones_in_year', 'Milestones'),
                    color: '#1D4ED8',
                    values: growthSnapshots.map((s) => s.cumulative_events),
                  },
                ]}
                formatValue={(n) => formatNumber(n)}
                height={240}
                ariaLabel={isKo ? '누적 생태계 성장 곡선' : 'Cumulative ecosystem growth'}
              />
            </section>

            {/* Active Year Spotlight Events */}
            <section style={{ marginTop: 22 }}>
              <div className="filter-bar" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <h3 className="section-heading" style={{ margin: 0 }}>
                  {activeYear} {t('milestones_in_year', 'Milestones')} ({yearEvents.length})
                </h3>
                {countryFilter !== 'ALL' && (
                  <button type="button" className="export-btn" onClick={() => setCountryFilter('ALL')}>
                    {t('all_countries', 'All countries')}
                  </button>
                )}
              </div>

              {yearEvents.length === 0 ? (
                <div className="history-empty">
                  <span>
                    {isKo
                      ? `${activeYear}년에는 선택한 필터에 해당하는 사건이 없습니다.`
                      : `No events matched the selected filters in ${activeYear}.`}
                  </span>
                  {nearestEventYear !== null && (
                    <button type="button" className="export-btn" onClick={() => jumpToYear(nearestEventYear)}>
                      {isKo ? `가장 가까운 연도(${nearestEventYear})로 이동` : `Jump to ${nearestEventYear}`}
                    </button>
                  )}
                </div>
              ) : (
                <div className="history-spotlight-grid">
                  {yearEvents.map((e) => {
                    const col = CAT_COLOR[e.category] || '#1D4ED8';
                    return (
                      <article key={e.id} className={`history-event-card ${e.impact === 'landmark' ? 'landmark' : ''}`}>
                        <div className="history-event-head">
                          <span className="history-cat-badge" style={{ color: col, borderColor: col }}>
                            {isKo ? CAT_LABEL[e.category]?.ko : CAT_LABEL[e.category]?.en}
                          </span>
                          <span className="history-event-loc">
                            {countryName(e.country_code)}{e.city ? ` · ${e.city}` : ''}
                          </span>
                        </div>
                        <h4 className="history-event-title">{isKo ? e.title_ko : e.title_en}</h4>
                        <p className="history-event-summary">{isKo ? e.summary_ko : e.summary_en}</p>
                        <div className="company-card-footer">
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => onLocateEvent(e)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                          >
                            <MapPin size={13} /> {t('locate', 'Locate')}
                          </button>
                          <a
                            href={e.source_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-action"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                          >
                            {isKo ? '출처' : 'Source'} <ExternalLink size={12} />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {/* World History Comparative Table Mode */}
        {viewMode === 'table' && (
          <section className="world-history-wrap">
            {tableByEra.map(({ era, rows }) => (
              <div key={era.id} className="world-era-section">
                <div className="world-era-header">
                  <span className="history-era-range num">{era.start_year}–{era.end_year}</span>
                  <h3>{isKo ? era.title_ko : era.title_en}</h3>
                  <p>{isKo ? era.summary_ko : era.summary_en}</p>
                </div>
                {rows.length > 0 && (
                  <div className="table-wrap">
                    <table className="editorial-table world-history-table">
                      <thead>
                        <tr>
                          <th style={{ width: 68 }}>{t('year', 'Year')}</th>
                          <th>{isKo ? '국제·표준' : 'Global & Standards'}</th>
                          <th>{isKo ? '북미 (US/CA)' : 'North America'}</th>
                          <th>{isKo ? '중국 (CN)' : 'China'}</th>
                          <th>{isKo ? '한국·일본 (KR/JP)' : 'Korea & Japan'}</th>
                          <th>{isKo ? '유럽·기타' : 'Europe & RoW'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row) => (
                          <tr key={row.year}>
                            <td>
                              <button
                                type="button"
                                className="world-year-btn num"
                                onClick={() => {
                                  jumpToYear(row.year);
                                  setViewMode('playback');
                                }}
                              >
                                {row.year}
                              </button>
                            </td>
                            {(['global', 'na', 'cn', 'krjp', 'eur_row'] as const).map((colKey) => (
                              <td key={colKey} className="world-cell">
                                {row.buckets[colKey].slice(0, 4).map((e) => (
                                  <div key={e.id} className="world-pill">
                                    <span className="series-dot" style={{ background: CAT_COLOR[e.category], flexShrink: 0 }} />
                                    <a href={e.source_url} target="_blank" rel="noreferrer">
                                      {isKo ? e.title_ko : e.title_en}
                                    </a>
                                  </div>
                                ))}
                                {row.buckets[colKey].length > 4 && (
                                  <span className="world-more num">+{row.buckets[colKey].length - 4}</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
