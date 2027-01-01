import { useMemo, useState } from 'react';

function niceMax(val: number): number {
  if (val <= 0) return 10;
  const pow = Math.pow(10, Math.floor(Math.log10(val)));
  const norm = val / pow;
  if (norm <= 1) return pow;
  if (norm <= 2) return 2 * pow;
  if (norm <= 2.5) return 2.5 * pow;
  if (norm <= 5) return 5 * pow;
  return 10 * pow;
}

function defaultFormatCompact(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 10_000) return `${(n / 1000).toFixed(0)}k`;
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(Math.round(n * 10) / 10);
}

/* =========================================================
 * 1. MultiLineAreaChart
 * ========================================================= */
export interface LineSeries {
  id: string;
  label: string;
  color: string;
  values: number[];
}

interface MultiLineAreaChartProps {
  labels: string[];
  series: LineSeries[];
  height?: number;
  formatValue?: (n: number) => string;
  formatAxis?: (n: number) => string;
  activeSeriesIds?: string[];
  onToggleSeries?: (id: string) => void;
  ariaLabel?: string;
  minZero?: boolean;
  referenceLine?: { value: number; label?: string };
}

export function MultiLineAreaChart({
  labels,
  series,
  height = 240,
  formatValue = (n) => n.toLocaleString(),
  formatAxis = defaultFormatCompact,
  activeSeriesIds,
  onToggleSeries,
  ariaLabel = 'Line chart',
  minZero = true,
  referenceLine,
}: MultiLineAreaChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [hidden, setHidden] = useState<Record<string, boolean>>({});

  const isVisible = (id: string) => {
    if (activeSeriesIds) return activeSeriesIds.includes(id);
    return !hidden[id];
  };

  const handleToggle = (id: string) => {
    if (onToggleSeries) {
      onToggleSeries(id);
      return;
    }
    const visibleCount = series.filter((s) => !hidden[s.id]).length;
    if (!hidden[id] && visibleCount <= 1) return;
    setHidden((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleSeries = series.filter((s) => isVisible(s.id));
  const width = 640;
  const padL = 48;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const { minVal, maxVal } = useMemo(() => {
    let rawMin = Infinity;
    let rawMax = -Infinity;
    for (const s of visibleSeries) {
      for (const v of s.values) {
        if (v < rawMin) rawMin = v;
        if (v > rawMax) rawMax = v;
      }
    }
    if (referenceLine) {
      if (referenceLine.value < rawMin) rawMin = referenceLine.value;
      if (referenceLine.value > rawMax) rawMax = referenceLine.value;
    }
    if (!Number.isFinite(rawMin) || !Number.isFinite(rawMax)) {
      return { minVal: 0, maxVal: 10 };
    }
    if (minZero) {
      return { minVal: 0, maxVal: niceMax(Math.max(1, rawMax)) };
    }
    const span = Math.max(1, rawMax - rawMin);
    const pad = span * 0.08;
    const lo = Math.floor((rawMin - pad) / 5) * 5;
    const hi = Math.ceil((rawMax + pad) / 5) * 5;
    return { minVal: lo, maxVal: hi <= lo ? lo + 10 : hi };
  }, [visibleSeries, minZero, referenceLine]);

  const xOf = (i: number) =>
    labels.length <= 1 ? padL + plotW / 2 : padL + (i / (labels.length - 1)) * plotW;
  const yOf = (v: number) =>
    padT + plotH - ((v - minVal) / Math.max(1e-6, maxVal - minVal)) * plotH;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => minVal + (maxVal - minVal) * t);
  const stepX = labels.length > 10 ? 2 : 1;

  const tooltipLeftPct =
    hoverIdx !== null && labels.length > 1
      ? (xOf(hoverIdx) / width) * 100
      : 50;

  return (
    <div className="chart-block">
      <div className="chart-legend">
        {series.map((s) => {
          const active = isVisible(s.id);
          return (
            <button
              key={s.id}
              type="button"
              className={`chart-legend-btn ${active ? 'active' : 'muted'}`}
              onClick={() => handleToggle(s.id)}
              aria-pressed={active}
            >
              <span className="series-dot" style={{ background: active ? s.color : 'var(--border-strong)' }} />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <div
        className="chart-svg-wrap"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="chart-svg"
          role="img"
          aria-label={ariaLabel}
        >
          {/* Horizontal gridlines */}
          {ticks.map((tv) => {
            const y = yOf(tv);
            return (
              <g key={tv}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray={tv === 0 ? undefined : '3 3'}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="chart-axis-text"
                >
                  {formatAxis(tv)}
                </text>
              </g>
            );
          })}

          {/* X-axis labels */}
          {labels.map((lb, i) => {
            if (i % stepX !== 0 && i !== labels.length - 1) return null;
            return (
              <text
                key={`${lb}-${i}`}
                x={xOf(i)}
                y={height - 8}
                textAnchor="middle"
                className="chart-axis-text"
              >
                {lb}
              </text>
            );
          })}

          {/* Optional reference line */}
          {referenceLine && referenceLine.value >= minVal && referenceLine.value <= maxVal && (
            <g>
              <line
                x1={padL}
                y1={yOf(referenceLine.value)}
                x2={width - padR}
                y2={yOf(referenceLine.value)}
                stroke="var(--text-muted)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
                strokeOpacity="0.6"
              />
              {referenceLine.label && (
                <text
                  x={width - padR - 2}
                  y={yOf(referenceLine.value) - 4}
                  textAnchor="end"
                  className="chart-axis-text"
                  style={{ fontWeight: 600 }}
                >
                  {referenceLine.label}
                </text>
              )}
            </g>
          )}

          {/* Area fills + lines */}
          {visibleSeries.map((s) => {
            const pts = s.values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`);
            const lineD = `M ${pts.join(' L ')}`;
            const areaD = `${lineD} L ${xOf(s.values.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L ${xOf(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
            return (
              <g key={s.id}>
                <path d={areaD} fill={s.color} fillOpacity="0.09" />
                <path
                  d={lineD}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {hoverIdx !== null && s.values[hoverIdx] !== undefined && (
                  <circle
                    cx={xOf(hoverIdx)}
                    cy={yOf(s.values[hoverIdx])}
                    r="4.5"
                    fill={s.color}
                    stroke="var(--surface)"
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}

          {/* Hover vertical crosshair */}
          {hoverIdx !== null && (
            <line
              x1={xOf(hoverIdx)}
              y1={padT}
              x2={xOf(hoverIdx)}
              y2={padT + plotH}
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          )}

          {/* Hover hit bands */}
          {labels.map((lb, i) => {
            const colW = labels.length <= 1 ? plotW : plotW / (labels.length - 1);
            const x = Math.max(padL, xOf(i) - colW / 2);
            const w = Math.min(colW, width - padR - x);
            return (
              <rect
                key={`hit-${lb}-${i}`}
                x={x}
                y={padT}
                width={Math.max(4, w)}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
                style={{ cursor: 'crosshair' }}
              />
            );
          })}
        </svg>

        {hoverIdx !== null && (
          <div
            className="chart-tooltip"
            style={
              tooltipLeftPct > 68
                ? { right: `${Math.max(2, 100 - tooltipLeftPct + 2)}%`, top: 10 }
                : { left: `${Math.min(72, tooltipLeftPct + 2)}%`, top: 10 }
            }
          >
            <div className="chart-tooltip-title num">{labels[hoverIdx]}</div>
            {visibleSeries.map((s) => (
              <div key={s.id} className="chart-tooltip-row">
                <span className="chart-tooltip-label">
                  <span className="series-dot" style={{ background: s.color }} />
                  <span>{s.label}</span>
                </span>
                <strong className="num">{formatValue(s.values[hoverIdx] ?? 0)}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
 * 2. DonutChart
 * ========================================================= */
export interface DonutItem {
  id: string;
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  items: DonutItem[];
  centerValue: string;
  centerLabel: string;
  formatValue?: (n: number) => string;
  onSelect?: (id: string) => void;
  activeId?: string | null;
  ariaLabel?: string;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutArcPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
): string {
  const span = endAngle - startAngle;
  if (span >= 359.99) {
    // Full ring via two arcs
    const o1 = polarToCartesian(cx, cy, outerR, 0);
    const o2 = polarToCartesian(cx, cy, outerR, 180);
    const i1 = polarToCartesian(cx, cy, innerR, 180);
    const i2 = polarToCartesian(cx, cy, innerR, 0);
    return `M ${o1.x} ${o1.y} A ${outerR} ${outerR} 0 1 1 ${o2.x} ${o2.y} A ${outerR} ${outerR} 0 1 1 ${o1.x} ${o1.y} Z M ${i2.x} ${i2.y} A ${innerR} ${innerR} 0 1 0 ${i1.x} ${i1.y} A ${innerR} ${innerR} 0 1 0 ${i2.x} ${i2.y} Z`;
  }
  const startOuter = polarToCartesian(cx, cy, outerR, endAngle);
  const endOuter = polarToCartesian(cx, cy, outerR, startAngle);
  const startInner = polarToCartesian(cx, cy, innerR, startAngle);
  const endInner = polarToCartesian(cx, cy, innerR, endAngle);
  const large = span > 180 ? 1 : 0;
  return [
    `M ${startOuter.x.toFixed(2)} ${startOuter.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${large} 0 ${endOuter.x.toFixed(2)} ${endOuter.y.toFixed(2)}`,
    `L ${startInner.x.toFixed(2)} ${startInner.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${large} 1 ${endInner.x.toFixed(2)} ${endInner.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function DonutChart({
  items,
  centerValue,
  centerLabel,
  formatValue = (n) => n.toLocaleString(),
  onSelect,
  activeId = null,
  ariaLabel = 'Donut chart',
}: DonutChartProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const total = useMemo(() => items.reduce((s, x) => s + Math.max(0, x.value), 0), [items]);
  const slices = useMemo(() => {
    if (total <= 0) return [];
    let angle = 0;
    return items
      .filter((x) => x.value > 0)
      .map((item) => {
        const pct = item.value / total;
        const start = angle;
        const end = angle + pct * 360;
        angle = end;
        return { ...item, pct, start, end };
      });
  }, [items, total]);

  const highlighted = hoverId || (activeId && activeId !== 'ALL' ? activeId : null);
  const hoveredItem = slices.find((s) => s.id === hoverId);

  return (
    <div className="donut-layout">
      <div className="donut-svg-box">
        <svg viewBox="0 0 160 160" className="donut-svg" role="img" aria-label={ariaLabel}>
          {total <= 0 && (
            <circle cx="80" cy="80" r="62" fill="none" stroke="var(--border)" strokeWidth="20" />
          )}
          {slices.map((s) => {
            const isDim = highlighted !== null && highlighted !== s.id;
            const isActive = highlighted === s.id;
            return (
              <path
                key={s.id}
                d={donutArcPath(80, 80, isActive ? 74 : 70, 50, s.start, s.end)}
                fill={s.color}
                stroke="var(--surface)"
                strokeWidth="1.5"
                opacity={isDim ? 0.35 : 1}
                style={{
                  cursor: onSelect ? 'pointer' : 'default',
                  transition: 'opacity 150ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                onMouseEnter={() => setHoverId(s.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => onSelect?.(s.id)}
              />
            );
          })}
          <text x="80" y="77" textAnchor="middle" className="donut-center-val num">
            {hoveredItem ? `${Math.round(hoveredItem.pct * 100)}%` : centerValue}
          </text>
          <text x="80" y="94" textAnchor="middle" className="donut-center-lbl">
            {hoveredItem ? hoveredItem.label.slice(0, 14) : centerLabel.slice(0, 14)}
          </text>
        </svg>
      </div>

      <div className="donut-legend">
        {slices.map((s) => {
          const isActive = activeId === s.id;
          const isDim = highlighted !== null && highlighted !== s.id;
          return (
            <button
              key={s.id}
              type="button"
              className={`donut-row ${isActive ? 'active' : ''}`}
              style={{ opacity: isDim ? 0.52 : 1 }}
              onMouseEnter={() => setHoverId(s.id)}
              onMouseLeave={() => setHoverId(null)}
              onClick={() => onSelect?.(s.id)}
            >
              <span className="donut-row-label">
                <span className="series-dot" style={{ background: s.color }} />
                <span>{s.label}</span>
              </span>
              <span className="donut-row-val num">
                <strong>{formatValue(s.value)}</strong>
                <span className="donut-row-pct">{Math.round(s.pct * 100)}%</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
 * 3. ScatterPlotChart
 * ========================================================= */
export interface ScatterPoint {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  r?: number;
  color: string;
  group: string;
  meta?: string;
}

interface ScatterPlotChartProps {
  points: ScatterPoint[];
  xLabel: string;
  yLabel: string;
  formatX?: (n: number) => string;
  formatY?: (n: number) => string;
  legend: { id: string; label: string; color: string }[];
  height?: number;
  onPointClick?: (id: string) => void;
  clickHint?: string;
  ariaLabel?: string;
}

export function ScatterPlotChart({
  points,
  xLabel,
  yLabel,
  formatX = defaultFormatCompact,
  formatY = defaultFormatCompact,
  legend,
  height = 264,
  onPointClick,
  clickHint,
  ariaLabel = 'Scatter plot',
}: ScatterPlotChartProps) {
  const [hoverPoint, setHoverPoint] = useState<ScatterPoint | null>(null);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const width = 640;
  const padL = 62;
  const padR = 20;
  const padT = 16;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const { maxX, maxY, minX, minY } = useMemo(() => {
    if (points.length === 0) return { minX: 0, maxX: 10, minY: 0, maxY: 10 };
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const rawMinX = Math.min(...xs);
    const rawMaxX = Math.max(...xs);
    const rawMinY = Math.min(...ys);
    const rawMaxY = Math.max(...ys);
    return {
      minX:
        rawMinX < 0
          ? -niceMax(Math.abs(rawMinX) * 1.05)
          : rawMinX > 0 && rawMinX < rawMaxX * 0.25
            ? 0
            : Math.floor(rawMinX * 0.9),
      maxX: rawMaxX <= 0 ? 0 : niceMax(rawMaxX * 1.05),
      minY:
        rawMinY < 0
          ? -niceMax(Math.abs(rawMinY) * 1.05)
          : rawMinY > 0 && rawMinY < rawMaxY * 0.25
            ? 0
            : Math.floor(rawMinY * 0.9),
      maxY: rawMaxY <= 0 ? 0 : niceMax(rawMaxY * 1.05),
    };
  }, [points]);

  const xOf = (v: number) =>
    padL + ((v - minX) / Math.max(1, maxX - minX)) * plotW;
  const yOf = (v: number) =>
    padT + plotH - ((v - minY) / Math.max(1, maxY - minY)) * plotH;

  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => minX + (maxX - minX) * t);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => minY + (maxY - minY) * t);

  const visiblePoints = activeGroup ? points.filter((p) => p.group === activeGroup) : points;
  const hoverPctX = hoverPoint ? (xOf(hoverPoint.x) / width) * 100 : 50;
  const hoverPctY = hoverPoint ? (yOf(hoverPoint.y) / height) * 100 : 50;

  return (
    <div className="chart-block">
      <div className="chart-legend">
        {legend.map((l) => {
          const isActive = activeGroup === null || activeGroup === l.id;
          return (
            <button
              key={l.id}
              type="button"
              className={`chart-legend-btn ${isActive ? 'active' : 'muted'}`}
              onClick={() => setActiveGroup((prev) => (prev === l.id ? null : l.id))}
            >
              <span className="series-dot" style={{ background: isActive ? l.color : 'var(--border-strong)' }} />
              <span>{l.label}</span>
            </button>
          );
        })}
      </div>

      <div className="chart-svg-wrap" onMouseLeave={() => setHoverPoint(null)}>
        <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label={ariaLabel}>
          {/* Grid */}
          {yTicks.map((tv) => {
            const y = yOf(tv);
            return (
              <g key={`y-${tv}`}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray={tv === minY ? undefined : '3 3'}
                />
                <text x={padL - 8} y={y + 4} textAnchor="end" className="chart-axis-text">
                  {formatY(tv)}
                </text>
              </g>
            );
          })}
          {xTicks.map((tv) => {
            const x = xOf(tv);
            return (
              <g key={`x-${tv}`}>
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={padT + plotH}
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray={tv === minX ? undefined : '3 3'}
                />
                <text x={x} y={padT + plotH + 16} textAnchor="middle" className="chart-axis-text">
                  {formatX(tv)}
                </text>
              </g>
            );
          })}

          {/* Axis titles */}
          <text
            x={padL + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            className="chart-axis-title"
          >
            {xLabel}
          </text>
          <text
            x={13}
            y={padT + plotH / 2}
            textAnchor="middle"
            className="chart-axis-title"
            transform={`rotate(-90 13 ${padT + plotH / 2})`}
          >
            {yLabel}
          </text>

          {/* Zero baseline when Y spans negative and positive */}
          {minY < 0 && maxY > 0 && (
            <line
              x1={padL}
              y1={yOf(0)}
              x2={width - padR}
              y2={yOf(0)}
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
          )}

          {/* Points */}
          {visiblePoints.map((pt) => {
            const isHovered = hoverPoint?.id === pt.id;
            const radius = isHovered ? (pt.r ?? 5.5) + 2.5 : (pt.r ?? 5.5);
            return (
              <circle
                key={pt.id}
                cx={xOf(pt.x)}
                cy={yOf(pt.y)}
                r={radius}
                fill={pt.color}
                fillOpacity={hoverPoint && !isHovered ? 0.35 : 0.85}
                stroke="var(--surface)"
                strokeWidth="1.2"
                style={{
                  cursor: onPointClick ? 'pointer' : 'default',
                  transition: 'r 120ms ease, fill-opacity 120ms ease',
                }}
                onMouseEnter={() => setHoverPoint(pt)}
                onClick={() => onPointClick?.(pt.id)}
              />
            );
          })}
        </svg>

        {hoverPoint && (
          <div
            className="chart-tooltip"
            style={{
              ...(hoverPctX > 62
                ? { right: `${Math.max(2, 100 - hoverPctX + 2)}%` }
                : { left: `${Math.min(68, hoverPctX + 2)}%` }),
              top: `${Math.max(4, Math.min(58, hoverPctY - 12))}%`,
            }}
          >
            <div className="chart-tooltip-title">{hoverPoint.label}</div>
            {hoverPoint.sublabel && (
              <div className="chart-tooltip-sub">{hoverPoint.sublabel}</div>
            )}
            <div className="chart-tooltip-row">
              <span>{xLabel}</span>
              <strong className="num">{formatX(hoverPoint.x)}</strong>
            </div>
            <div className="chart-tooltip-row">
              <span>{yLabel}</span>
              <strong className="num">{formatY(hoverPoint.y)}</strong>
            </div>
            {hoverPoint.meta && (
              <div className="chart-tooltip-sub num" style={{ marginTop: 3 }}>
                {hoverPoint.meta}
              </div>
            )}
            {onPointClick && clickHint && (
              <div className="chart-tooltip-hint">{clickHint}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
 * 4. StackedColumnChart
 * ========================================================= */
export interface ColumnCategory {
  id: string;
  label: string;
  sublabel?: string;
}

interface StackedColumnChartProps {
  categories: ColumnCategory[];
  series: { id: string; label: string; color: string; values: number[] }[];
  height?: number;
  formatValue?: (n: number) => string;
  formatAxis?: (n: number) => string;
  formatTotalLabel?: (total: number, index: number) => string;
  totalLabel?: string;
  onBarClick?: (categoryId: string) => void;
  ariaLabel?: string;
  /** Optional explicit visual heights (e.g. indexed/log scale) while keeping tooltip values real. */
  displayTotalsOverride?: number[];
}

export function StackedColumnChart({
  categories,
  series,
  height = 240,
  formatValue = (n) => n.toLocaleString(),
  formatAxis = defaultFormatCompact,
  formatTotalLabel,
  totalLabel = 'Total',
  onBarClick,
  ariaLabel = 'Column chart',
  displayTotalsOverride,
}: StackedColumnChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 640;
  const padL = displayTotalsOverride ? 18 : 48;
  const padR = 16;
  const padT = 24;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const totals = useMemo(
    () =>
      categories.map((_, idx) =>
        series.reduce((sum, s) => sum + Math.max(0, s.values[idx] || 0), 0)
      ),
    [categories, series]
  );

  const maxTotal = useMemo(() => {
    const arr = displayTotalsOverride || totals;
    return niceMax(Math.max(1, ...arr));
  }, [totals, displayTotalsOverride]);

  const ticks = displayTotalsOverride ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1].map((t) => maxTotal * t);
  const slotW = plotW / Math.max(1, categories.length);
  const barW = Math.min(48, Math.max(14, slotW * 0.58));

  const hoverPct =
    hoverIdx !== null ? ((padL + (hoverIdx + 0.5) * slotW) / width) * 100 : 50;

  return (
    <div className="chart-block">
      {series.length > 1 && (
        <div className="chart-legend">
          {series.map((s) => (
            <span key={s.id} className="chart-legend-static">
              <span className="series-dot" style={{ background: s.color }} />
              <span>{s.label}</span>
            </span>
          ))}
        </div>
      )}

      <div className="chart-svg-wrap" onMouseLeave={() => setHoverIdx(null)}>
        <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label={ariaLabel}>
          {ticks.map((tv) => {
            const val = displayTotalsOverride ? tv * maxTotal : tv;
            const y = padT + plotH - (val / maxTotal) * plotH;
            return (
              <g key={tv}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray={tv === 0 ? undefined : '3 3'}
                />
                {!displayTotalsOverride && (
                  <text x={padL - 8} y={y + 4} textAnchor="end" className="chart-axis-text">
                    {formatAxis(val)}
                  </text>
                )}
              </g>
            );
          })}

          {categories.map((cat, idx) => {
            const cx = padL + (idx + 0.5) * slotW;
            const x = cx - barW / 2;
            const realTotal = totals[idx];
            const visualTotal = displayTotalsOverride ? displayTotalsOverride[idx] : realTotal;
            let currentY = padT + plotH;
            const isDim = hoverIdx !== null && hoverIdx !== idx;

            return (
              <g
                key={cat.id}
                style={{
                  cursor: onBarClick ? 'pointer' : 'default',
                  opacity: isDim ? 0.5 : 1,
                  transition: 'opacity 140ms ease',
                }}
                onMouseEnter={() => setHoverIdx(idx)}
                onClick={() => onBarClick?.(cat.id)}
              >
                <rect x={padL + idx * slotW} y={padT} width={slotW} height={plotH} fill="transparent" />
                {series.map((s) => {
                  const v = Math.max(0, s.values[idx] || 0);
                  if (v <= 0 || realTotal <= 0) return null;
                  const share = displayTotalsOverride ? v / realTotal : 0;
                  const h = displayTotalsOverride
                    ? ((visualTotal * share) / maxTotal) * plotH
                    : (v / maxTotal) * plotH;
                  currentY -= h;
                  return (
                    <rect
                      key={s.id}
                      x={x}
                      y={currentY}
                      width={barW}
                      height={Math.max(1, h)}
                      fill={s.color}
                      rx={1.5}
                    />
                  );
                })}
                <text
                  x={cx}
                  y={Math.max(13, currentY - 5)}
                  textAnchor="middle"
                  className="chart-val-text num"
                >
                  {formatTotalLabel ? formatTotalLabel(realTotal, idx) : formatAxis(realTotal)}
                </text>
                <text
                  x={cx}
                  y={padT + plotH + 17}
                  textAnchor="middle"
                  className="chart-axis-text"
                >
                  {cat.label}
                </text>
              </g>
            );
          })}
        </svg>

        {hoverIdx !== null && categories[hoverIdx] && (
          <div
            className="chart-tooltip"
            style={
              hoverPct > 65
                ? { right: `${Math.max(2, 100 - hoverPct + 3)}%`, top: 8 }
                : { left: `${Math.min(68, hoverPct + 3)}%`, top: 8 }
            }
          >
            <div className="chart-tooltip-title">
              {categories[hoverIdx].label}
              {categories[hoverIdx].sublabel ? ` · ${categories[hoverIdx].sublabel}` : ''}
            </div>
            {series.map((s) => {
              const v = s.values[hoverIdx] || 0;
              if (v === 0 && series.length > 1) return null;
              return (
                <div key={s.id} className="chart-tooltip-row">
                  <span className="chart-tooltip-label">
                    <span className="series-dot" style={{ background: s.color }} />
                    <span>{s.label}</span>
                  </span>
                  <strong className="num">{formatValue(v)}</strong>
                </div>
              );
            })}
            {series.length > 1 && (
              <div className="chart-tooltip-row chart-tooltip-total">
                <span>{totalLabel}</span>
                <strong className="num">{formatValue(totals[hoverIdx])}</strong>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
 * 5. RadarProfileChart
 * ========================================================= */
export interface RadarAxis {
  label: string;
  value: number; // 0..100
  rawLabel: string;
}

interface RadarProfileChartProps {
  axes: RadarAxis[];
  accentColor?: string;
  ariaLabel?: string;
}

export function RadarProfileChart({
  axes,
  accentColor = 'var(--accent)',
  ariaLabel = 'Capability radar chart',
}: RadarProfileChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const cx = 136;
  const cy = 112;
  const radius = 56;
  const count = Math.max(3, axes.length);

  const angleOf = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / count;
  const pointAt = (i: number, pct: number) => {
    const r = (Math.max(0, Math.min(100, pct)) / 100) * radius;
    return {
      x: cx + r * Math.cos(angleOf(i)),
      y: cy + r * Math.sin(angleOf(i)),
    };
  };

  const rings = [25, 50, 75, 100];
  const polyPts = axes
    .map((a, i) => {
      const p = pointAt(i, a.value);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="radar-wrap">
      <svg viewBox="0 0 272 224" className="radar-svg" role="img" aria-label={ariaLabel}>
        {rings.map((ring) => {
          const pts = axes
            .map((_, i) => {
              const p = pointAt(i, ring);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
            />
          );
        })}

        {axes.map((a, i) => {
          const end = pointAt(i, 100);
          const lbl = pointAt(i, 138);
          const anchor =
            Math.abs(lbl.x - cx) < 10 ? 'middle' : lbl.x > cx ? 'start' : 'end';
          const yAdj = lbl.y < cy - 30 ? -3 : lbl.y > cy + 30 ? 8 : 3;
          return (
            <g key={a.label}>
              <line
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text
                x={lbl.x}
                y={lbl.y + yAdj}
                textAnchor={anchor}
                className="radar-axis-label"
              >
                {a.label}
              </text>
            </g>
          );
        })}

        <polygon
          points={polyPts}
          fill={accentColor}
          fillOpacity="0.18"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {axes.map((a, i) => {
          const p = pointAt(i, a.value);
          return (
            <circle
              key={`dot-${a.label}`}
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 5 : 3.5}
              fill={accentColor}
              stroke="var(--surface)"
              strokeWidth="1.5"
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
            />
          );
        })}
      </svg>
      <div className="radar-readout num">
        {hoverIdx !== null ? (
          <>
            <span>{axes[hoverIdx].label}</span>
            <strong>{axes[hoverIdx].rawLabel}</strong>
          </>
        ) : (
          <span>{axes.map((a) => `${a.label} ${Math.round(a.value)}`).join(' · ')}</span>
        )}
      </div>
    </div>
  );
}

/* =========================================================
 * 6. DivergingBarChart
 * ========================================================= */
export interface DivergingBarItem {
  id: string;
  label: string;
  sublabel?: string;
  value: number;
  meta?: string;
}

interface DivergingBarChartProps {
  items: DivergingBarItem[];
  formatValue?: (n: number) => string;
  positiveColor?: string;
  negativeColor?: string;
  onBarClick?: (id: string) => void;
  ariaLabel?: string;
}

export function DivergingBarChart({
  items,
  formatValue = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`,
  positiveColor = '#0F766E',
  negativeColor = '#BE123C',
  onBarClick,
  ariaLabel = 'Diverging bar chart',
}: DivergingBarChartProps) {
  const maxAbs = useMemo(
    () => Math.max(1, ...items.map((it) => Math.abs(it.value))),
    [items]
  );

  return (
    <div className="divbar-list" role="list" aria-label={ariaLabel}>
      {items.map((it) => {
        const isPos = it.value >= 0;
        const pct = Math.max(2, Math.min(100, (Math.abs(it.value) / maxAbs) * 100));
        const fill = isPos ? positiveColor : negativeColor;
        return (
          <button
            key={it.id}
            type="button"
            role="listitem"
            className={`divbar-row ${onBarClick ? 'clickable' : ''}`}
            onClick={() => onBarClick?.(it.id)}
            title={it.meta ? `${it.label}${it.sublabel ? ` (${it.sublabel})` : ''}: ${formatValue(it.value)} · ${it.meta}` : `${it.label}: ${formatValue(it.value)}`}
          >
            <span className="divbar-label">
              <strong>{it.label}</strong>
              {it.sublabel && <span className="divbar-sub">{it.sublabel}</span>}
            </span>
            <span className="divbar-track">
              <span className="divbar-half left">
                {!isPos && (
                  <span
                    className="divbar-fill neg"
                    style={{ width: `${pct}%`, background: fill }}
                  />
                )}
              </span>
              <span className="divbar-zero" aria-hidden="true" />
              <span className="divbar-half right">
                {isPos && (
                  <span
                    className="divbar-fill pos"
                    style={{ width: `${pct}%`, background: fill }}
                  />
                )}
              </span>
            </span>
            <span
              className="divbar-val num"
              style={{ color: fill }}
            >
              {formatValue(it.value)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
 * 7. HorizontalBarChart
 * ========================================================= */
export interface HorizontalBarItem {
  id: string;
  label: string;
  sublabel?: string;
  value: number;
  color?: string;
  badge?: string;
}

interface HorizontalBarChartProps {
  items: HorizontalBarItem[];
  formatValue?: (n: number) => string;
  defaultColor?: string;
  activeId?: string | null;
  onBarClick?: (id: string) => void;
  ariaLabel?: string;
}

export function HorizontalBarChart({
  items,
  formatValue = (n) => n.toLocaleString(),
  defaultColor = '#1D4ED8',
  activeId = null,
  onBarClick,
  ariaLabel = 'Horizontal bar chart',
}: HorizontalBarChartProps) {
  const maxVal = useMemo(
    () => Math.max(1, ...items.map((it) => Math.max(0, it.value))),
    [items]
  );

  return (
    <div className="hbar-list" role="list" aria-label={ariaLabel}>
      {items.map((it) => {
        const pct = it.value > 0 ? Math.max(2, (it.value / maxVal) * 100) : 0;
        const isActive = activeId !== null && activeId !== 'ALL' && activeId === it.id;
        const isDim = activeId !== null && activeId !== 'ALL' && activeId !== it.id;
        return (
          <button
            key={it.id}
            type="button"
            role="listitem"
            className={`hbar-row ${isActive ? 'active' : ''} ${onBarClick ? 'clickable' : ''}`}
            style={{ opacity: isDim ? 0.5 : 1 }}
            onClick={() => onBarClick?.(it.id)}
            title={`${it.label}${it.sublabel ? ` (${it.sublabel})` : ''}: ${formatValue(it.value)}`}
          >
            <span className="hbar-label">
              {it.badge && <span className="hbar-badge num">{it.badge}</span>}
              <span className="hbar-label-text">
                <strong>{it.label}</strong>
                {it.sublabel && <span className="hbar-sub">{it.sublabel}</span>}
              </span>
            </span>
            <span className="hbar-track">
              <span
                className="hbar-fill"
                style={{ width: `${pct}%`, background: it.color || defaultColor }}
              />
            </span>
            <span className="hbar-val num">{formatValue(it.value)}</span>
          </button>
        );
      })}
    </div>
  );
}
