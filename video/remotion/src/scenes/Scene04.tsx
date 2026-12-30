import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import trendsJson from '../data/trends.json';
import { BrowserCard3D } from '../components/BrowserCard3D';
import { easeOutCubic, easeOutExpo, FONT_MONO, FONT_SANS, PALETTE, SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

interface TrendRow {
  year: number;
  humanoid: number;
  vla: number;
  locomotion: number;
  manipulation: number;
}

const rows = (trendsJson.yearly as TrendRow[]).filter((r) => r.year >= 2010 && r.year <= 2026);

function buildLinePath(
  values: number[],
  maxVal: number,
  w: number,
  h: number,
  padL: number,
  padR: number,
  padT: number,
  padB: number,
): { d: string; area: string; pts: Array<{ x: number; y: number; v: number }> } {
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const pts = values.map((v, i) => {
    const x = padL + (i / (values.length - 1)) * innerW;
    const y = padT + innerH - (v / maxVal) * innerH;
    return { x, y, v };
  });
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  const first = pts[0];
  const area = `${d} L ${last.x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${first.x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;
  return { d, area, pts };
}

export const Scene04: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({ frame, fps, config: SPRING_SNAPPY });
  const exitOp = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames + 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Live animated line-draw progress (two phases: smooth build to 2026!)
  const drawHum = easeOutCubic(frame / 95);
  const drawVla = easeOutCubic((frame - 22) / 110);
  const inflectP = spring({ frame: frame - 85, fps, config: SPRING_BOUNCY });

  const cw = 876;
  const ch = 468;
  const padL = 62;
  const padR = 68;
  const padT = 50;
  const padB = 46;
  const maxVal = 4400;

  const humLine = buildLinePath(
    rows.map((r) => r.humanoid),
    maxVal,
    cw,
    ch,
    padL,
    padR,
    padT,
    padB,
  );
  const vlaLine = buildLinePath(
    rows.map((r) => r.vla),
    maxVal,
    cw,
    ch,
    padL,
    padR,
    padT,
    padB,
  );

  const idx2023 = rows.findIndex((r) => r.year === 2023);
  const x2023 = vlaLine.pts[idx2023].x;
  const lastHum = humLine.pts[humLine.pts.length - 1];
  const lastVla = vlaLine.pts[vlaLine.pts.length - 1];

  const countP = easeOutExpo((frame - 12) / 60);
  const cardRotY = interpolate(frame, [0, 48], [-9, -2.5], {
    extrapolateRight: 'clamp',
  });
  const sheenP = interpolate(frame, [26, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 82% 16%, rgba(29,78,216,0.08), transparent 44%), radial-gradient(circle at 12% 84%, rgba(109,40,217,0.07), transparent 42%), linear-gradient(160deg, #f8fafc 0%, #eef2f7 100%)',
        fontFamily: FONT_SANS,
        opacity: enterP * exitOp,
        overflow: 'hidden',
      }}
    >
      {/* Subtle drifting architectural dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(15,23,42,0.09) 1.2px, transparent 1.2px)',
          backgroundSize: '36px 36px',
          backgroundPosition: `${frame * 0.25}px ${frame * 0.15}px`,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '46px 68px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(109,40,217,0.09)',
              border: '1px solid rgba(109,40,217,0.24)',
              color: PALETTE.violetDeep,
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            LIVE OPENALEX TRENDS · 2010 TO 2026
          </div>
          <h2
            style={{
              marginTop: 10,
              fontSize: 48,
              fontWeight: 850,
              letterSpacing: '-0.03em',
              color: '#0f172a',
              lineHeight: 1.06,
            }}
          >
            Research Velocity &amp; the 2026 VLA Surge
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '920px 1fr',
            gap: 28,
            height: 700,
          }}
        >
          {/* Left: Live Animated Data-Driven SVG Spline Chart */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 18,
                border: '1.5px solid #d5dde8',
                boxShadow: '0 22px 54px rgba(15,23,42,0.09)',
                padding: '18px 22px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
                  Strict Title/Abstract Annual Papers
                </div>
                <div style={{ display: 'flex', gap: 18, fontSize: 13.5, fontWeight: 700 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7, color: PALETTE.violetDeep }}>
                    <span style={{ width: 12, height: 4, borderRadius: 2, background: PALETTE.violetDeep }} />
                    VLA (2026: 3,964)
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7, color: PALETTE.blueDeep }}>
                    <span style={{ width: 12, height: 4, borderRadius: 2, background: PALETTE.blueDeep }} />
                    Humanoid (2026: 2,818)
                  </span>
                </div>
              </div>

              <svg width={cw} height={ch} viewBox={`0 0 ${cw} ${ch}`} style={{ overflow: 'visible' }}>
                <defs>
                  <linearGradient id="vlaArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.01" />
                  </linearGradient>
                  <linearGradient id="humArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.01" />
                  </linearGradient>
                  <clipPath id="clipHum">
                    <rect x={0} y={0} width={padL + (cw - padL - padR) * drawHum + 8} height={ch} />
                  </clipPath>
                  <clipPath id="clipVla">
                    <rect x={0} y={0} width={padL + (cw - padL - padR) * drawVla + 8} height={ch} />
                  </clipPath>
                </defs>

                {/* Horizontal Y gridlines */}
                {[0, 1000, 2000, 3000, 4000].map((val) => {
                  const y = padT + (ch - padT - padB) * (1 - val / maxVal);
                  return (
                    <g key={val}>
                      <line x1={padL} y1={y} x2={cw - padR} y2={y} stroke="#e2e8f0" strokeWidth={1.2} />
                      <text
                        x={padL - 12}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748b"
                        fontFamily={FONT_MONO}
                        fontSize={12.5}
                        fontWeight={600}
                      >
                        {val === 0 ? '0' : `${val / 1000}k`}
                      </text>
                    </g>
                  );
                })}

                {/* X year labels */}
                {rows
                  .filter((r) => [2010, 2014, 2018, 2021, 2023, 2025, 2026].includes(r.year))
                  .map((r) => {
                    const idx = rows.indexOf(r);
                    const x = padL + (idx / (rows.length - 1)) * (cw - padL - padR);
                    return (
                      <text
                        key={r.year}
                        x={x}
                        y={ch - 14}
                        textAnchor="middle"
                        fill={r.year === 2023 || r.year === 2026 ? '#0f172a' : '#64748b'}
                        fontFamily={FONT_MONO}
                        fontSize={12.5}
                        fontWeight={r.year === 2023 || r.year === 2026 ? 800 : 600}
                      >
                        {r.year}
                      </text>
                    );
                  })}

                {/* 2023 inflection laser line */}
                {drawVla > 0.72 && (
                  <g opacity={inflectP}>
                    <line
                      x1={x2023}
                      y1={padT}
                      x2={x2023}
                      y2={ch - padB}
                      stroke="#7c3aed"
                      strokeWidth={1.8}
                      strokeDasharray="6 6"
                      opacity={0.65}
                    />
                    <rect x={x2023 - 68} y={padT - 26} width={136} height={22} rx={11} fill="#7c3aed" />
                    <text
                      x={x2023}
                      y={padT - 11}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontFamily={FONT_MONO}
                      fontSize={10.5}
                      fontWeight={800}
                    >
                      2023 INFLECTION
                    </text>
                  </g>
                )}

                {/* Animated Humanoid series */}
                <g clipPath="url(#clipHum)">
                  <path d={humLine.area} fill="url(#humArea)" />
                  <path
                    d={humLine.d}
                    fill="none"
                    stroke={PALETTE.blueDeep}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </g>

                {/* Animated VLA series */}
                <g clipPath="url(#clipVla)">
                  <path d={vlaLine.area} fill="url(#vlaArea)" />
                  <path
                    d={vlaLine.d}
                    fill="none"
                    stroke={PALETTE.violetDeep}
                    strokeWidth={4.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </g>

                {/* Apex pulse markers */}
                {drawHum > 0.96 && (
                  <g transform={`translate(${lastHum.x}, ${lastHum.y})`}>
                    <circle r={11} fill={PALETTE.blueDeep} opacity={0.18} />
                    <circle r={6.5} fill={PALETTE.blueDeep} />
                    <text x={12} y={5} fill={PALETTE.blueDeep} fontFamily={FONT_MONO} fontSize={14} fontWeight={800}>
                      2,818
                    </text>
                  </g>
                )}
                {drawVla > 0.96 && (
                  <g transform={`translate(${lastVla.x}, ${lastVla.y})`}>
                    <circle
                      r={14 + 4 * Math.sin(frame * 0.2)}
                      fill={PALETTE.violetDeep}
                      opacity={0.22}
                    />
                    <circle r={7.5} fill={PALETTE.violetDeep} />
                    <text x={12} y={5} fill={PALETTE.violetDeep} fontFamily={FONT_MONO} fontSize={15} fontWeight={800}>
                      3,964
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* 3 Animated Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { val: Math.round(2959 * countP).toLocaleString('en-US'), lbl: 'Indexed Papers', color: PALETTE.blueDeep },
                { val: Math.round(600 * countP).toLocaleString('en-US'), lbl: 'ROR Institutions', color: PALETTE.tealDeep },
                { val: '3 → 3,964', lbl: 'VLA Papers (2026)', color: PALETTE.violetDeep },
              ].map((s, idx) => {
                const sp = spring({ frame: frame - (16 + idx * 6), fps, config: SPRING_BOUNCY });
                return (
                  <div
                    key={s.lbl}
                    style={{
                      background: '#ffffff',
                      border: '1.5px solid #d5dde8',
                      borderRadius: 15,
                      padding: '16px 20px',
                      boxShadow: '0 10px 26px rgba(15,23,42,0.06)',
                      opacity: sp,
                      transform: `translateY(${(1 - sp) * 20}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 32,
                        fontWeight: 850,
                        letterSpacing: '-0.025em',
                        color: s.color,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {s.val}
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: '#475569',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {s.lbl}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3D tilted live Research view */}
          <BrowserCard3D
            src={staticFile('captures/research_view.png')}
            addr="Research & Papers · 5-Track OpenAlex + arXiv"
            variant="light"
            height="100%"
            rotateY={cardRotY}
            sheenProgress={sheenP}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
