import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import trendsJson from '../data/trends.json';
import { FONT_MONO, FONT_SANS, SPRING_BOUNCY } from '../theme';

interface TrendRow {
  year: number;
  vla: number;
  humanoid: number;
}

const rows = (trendsJson.yearly as TrendRow[]).filter((r) => r.year >= 2010 && r.year <= 2026);
const W = 1920;
const H = 1080;
const PAD_L = 100;
const PAD_R = 140;
const PAD_T = 175;
const PAD_B = 155;
const MAX_VAL = 4400;

function toPts(vals: number[]) {
  return vals.map((v, i) => ({
    x: PAD_L + (i / (vals.length - 1)) * (W - PAD_L - PAD_R),
    y: PAD_T + (H - PAD_T - PAD_B) * (1 - v / MAX_VAL),
    v,
  }));
}

const vlaPts = toPts(rows.map((r) => r.vla));
const humPts = toPts(rows.map((r) => r.humanoid));
const vlaD = vlaPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
const humD = humPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
const vlaArea = `${vlaD} L ${vlaPts[vlaPts.length - 1].x} ${H - PAD_B} L ${PAD_L} ${H - PAD_B} Z`;

export const Shot04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact sync with 18.5s audio sub-bass drop (Shot 4 starts at 15.8s -> local frame 81!)
  const DROP_F = 81;

  // Phase 1: flat suspense 2010..2023 (f0..DROP_F)
  // Phase 2: violent explosion straight to 3,964 on the drop!
  const drawHum = interpolate(frame, [0, 96], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const x2023Frac = rows.findIndex((r) => r.year === 2023) / (rows.length - 1);
  const drawVla =
    frame < DROP_F
      ? interpolate(frame, [0, DROP_F], [0, x2023Frac], {
          easing: Easing.inOut(Easing.cubic),
        })
      : interpolate(frame, [DROP_F, DROP_F + 26], [x2023Frac, 1], {
          easing: Easing.out(Easing.exp),
          extrapolateRight: 'clamp',
        });

  // Micro camera impact shake right on the 2026 sub-bass drop!
  const shakeDf = frame - DROP_F;
  const shakeX =
    shakeDf >= 0 && shakeDf < 14
      ? Math.sin(shakeDf * 2.4) * Math.exp(-shakeDf * 0.28) * 14
      : 0;
  const shakeY =
    shakeDf >= 0 && shakeDf < 14
      ? Math.cos(shakeDf * 3.1) * Math.exp(-shakeDf * 0.30) * 10
      : 0;

  const boomP = frame >= DROP_F ? spring({ frame: shakeDf, fps, config: SPRING_BOUNCY }) : 0;
  const shockR = interpolate(shakeDf, [0, 32], [12, 420], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shockOp = interpolate(shakeDf, [0, 32], [0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lastVla = vlaPts[vlaPts.length - 1];
  const idx2023 = rows.findIndex((r) => r.year === 2023);
  const x2023 = vlaPts[idx2023].x;

  const exitOp = interpolate(frame, [168, 180], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: '#fafbfc',
        fontFamily: FONT_SANS,
        opacity: exitOp,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {/* Monumental bleeding Swiss gallery watermark */}
        <div
          style={{
            position: 'absolute',
            left: -18,
            bottom: 85,
            fontSize: 470,
            fontWeight: 950,
            letterSpacing: '-0.06em',
            lineHeight: 0.78,
            color: 'rgba(15, 23, 42, 0.055)',
            userSelect: 'none',
          }}
        >
          2026
        </div>

        {/* Full-bleed edge-to-edge live OpenAlex spline (ZERO cards/boxes!) */}
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="cinVlaArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.01" />
            </linearGradient>
            <clipPath id="cinHumClip">
              <rect x={0} y={0} width={PAD_L + (W - PAD_L - PAD_R) * drawHum + 10} height={H} />
            </clipPath>
            <clipPath id="cinVlaClip">
              <rect x={0} y={0} width={PAD_L + (W - PAD_L - PAD_R) * drawVla + 10} height={H} />
            </clipPath>
          </defs>

          {/* Subtle Swiss hairline grid */}
          {[1000, 2000, 3000, 4000].map((v) => {
            const y = PAD_T + (H - PAD_T - PAD_B) * (1 - v / MAX_VAL);
            return (
              <g key={v}>
                <line x1={PAD_L} y1={y} x2={W - PAD_R} y2={y} stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={PAD_L - 18} y={y + 6} textAnchor="end" fill="#94a3b8" fontFamily={FONT_MONO} fontSize={16} fontWeight={700}>
                  {v / 1000}k
                </text>
              </g>
            );
          })}

          {rows
            .filter((r) => [2010, 2015, 2020, 2023, 2026].includes(r.year))
            .map((r) => {
              const x = PAD_L + (rows.indexOf(r) / (rows.length - 1)) * (W - PAD_L - PAD_R);
              return (
                <text
                  key={r.year}
                  x={x}
                  y={H - PAD_B + 38}
                  textAnchor="middle"
                  fill={r.year === 2023 || r.year === 2026 ? '#0f172a' : '#94a3b8'}
                  fontFamily={FONT_MONO}
                  fontSize={r.year === 2026 ? 22 : 17}
                  fontWeight={800}
                >
                  {r.year}
                </text>
              );
            })}

          {/* 2023 inflection laser */}
          {frame >= DROP_F - 12 && (
            <line
              x1={x2023}
              y1={PAD_T - 40}
              x2={x2023}
              y2={H - PAD_B}
              stroke="#6d28d9"
              strokeWidth={2.5}
              strokeDasharray="10 8"
              opacity={0.7}
            />
          )}

          {/* Baseline Humanoid curve */}
          <g clipPath="url(#cinHumClip)">
            <path d={humD} fill="none" stroke="#1d4ed8" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
          </g>

          {/* Hero VLA shockwave curve */}
          <g clipPath="url(#cinVlaClip)">
            <path d={vlaArea} fill="url(#cinVlaArea)" />
            <path d={vlaD} fill="none" stroke="#6d28d9" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Expanding shockwave ring on the 2026 drop */}
          {shakeDf >= 0 && (
            <g transform={`translate(${lastVla.x}, ${lastVla.y})`}>
              <circle r={shockR} fill="none" stroke="#7c3aed" strokeWidth={5} opacity={shockOp} />
              <circle r={shockR * 0.58} fill="#7c3aed" opacity={shockOp * 0.14} />
              <circle r={16} fill="#6d28d9" stroke="#ffffff" strokeWidth={5} />
            </g>
          )}
        </svg>

        {/* Stark Swiss top-left editorial headline */}
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 90,
            opacity: interpolate(frame, [4, 18], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, letterSpacing: '0.2em', color: '#6d28d9' }}>
            OPENALEX STRICT TITLE / ABSTRACT
          </div>
          <div style={{ fontSize: 66, fontWeight: 950, letterSpacing: '-0.04em', color: '#0f172a', marginTop: 6 }}>
            VLA Research Shockwave
          </div>
        </div>

        {/* Monumental impact stat slamming in on the drop */}
        {frame >= DROP_F && (
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 295,
              transform: `scale(${0.78 + 0.22 * boomP})`,
              transformOrigin: 'left center',
              opacity: boomP,
            }}
          >
            <div
              style={{
                fontSize: 184,
                fontWeight: 950,
                letterSpacing: '-0.055em',
                lineHeight: 0.88,
                color: '#6d28d9',
              }}
            >
              3,964
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '0.16em',
                color: '#0f172a',
              }}
            >
              VLA PAPERS IN 2026 (UP FROM 3 IN 2023)
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
