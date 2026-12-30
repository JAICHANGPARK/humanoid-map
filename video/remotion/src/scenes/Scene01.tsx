import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  easeOutExpo,
  FONT_MONO,
  FONT_SANS,
  PALETTE,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
} from '../theme';

const HUB_NODES = [
  { id: 'sf', label: 'SF', x: 255, y: 315 },
  { id: 'zur', label: 'ZRH', x: 470, y: 185 },
  { id: 'muc', label: 'MUC', x: 1465, y: 195 },
  { id: 'seo', label: 'SEL', x: 1595, y: 355 },
  { id: 'tok', label: 'TYO', x: 1690, y: 455 },
  { id: 'szx', label: 'SZX', x: 310, y: 495 },
];

const ARCS: Array<[number, number, string]> = [
  [0, 1, '#60a5fa'],
  [1, 3, '#2dd4bf'],
  [3, 4, '#38bdf8'],
  [3, 5, '#fb923c'],
  [0, 4, '#a78bfa'],
  [2, 5, '#fbbf24'],
];

const KPIS = [
  { target: 92, pct: 0.78, label: 'Countries', color: '#60a5fa' },
  { target: 1377, pct: 0.90, label: 'Geolocated Pins', color: '#2dd4bf' },
  { target: 5089, pct: 0.96, label: 'Verified Records', color: '#fb923c' },
  { target: 30, pct: 0.85, label: 'Languages & RTL', color: '#a78bfa' },
];

export const Scene01: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames + 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const badgeP = spring({ frame: frame - 3, fps, config: SPRING_SNAPPY });
  const line1P = spring({ frame: frame - 8, fps, config: SPRING_SNAPPY });
  const line2P = spring({ frame: frame - 14, fps, config: SPRING_SNAPPY });
  const subP = spring({ frame: frame - 22, fps, config: SPRING_SNAPPY });
  const cmdP = spring({ frame: frame - 18, fps, config: SPRING_SNAPPY });

  const CMD_TEXT = "atlas.query('global humanoid robotics ecosystem')";
  const typedCount = Math.floor(
    interpolate(frame, [20, 68], [0, CMD_TEXT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const cmdDone = frame >= 68;
  const enterGlow = cmdDone
    ? interpolate(frame, [68, 78, 96], [0, 1, 0.35], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;
  const caretOn = !cmdDone || Math.floor(frame / 10) % 2 === 0;

  const globeRot = frame * 0.14;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 22% 20%, rgba(59,130,246,0.22), transparent 46%), radial-gradient(circle at 78% 74%, rgba(20,184,166,0.16), transparent 46%), linear-gradient(155deg, #070b13 0%, #0d1424 55%, #070c15 100%)',
        fontFamily: FONT_SANS,
        opacity: exitOpacity,
        overflow: 'hidden',
      }}
    >
      {/* Subtle animated perspective grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          backgroundPosition: `${-frame * 0.4}px ${-frame * 0.25}px`,
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />

      {/* Animated SVG wireframe rings & geodesic arc network */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform={`translate(960, 445) rotate(${globeRot * 0.25})`}>
          <ellipse
            rx={560}
            ry={210}
            fill="none"
            stroke="rgba(96,165,250,0.24)"
            strokeWidth={1.6}
            strokeDasharray="10 10"
            strokeDashoffset={-frame * 1.2}
          />
          <ellipse
            rx={730}
            ry={295}
            fill="none"
            stroke="rgba(45,212,191,0.20)"
            strokeWidth={1.5}
            transform="rotate(24)"
          />
          <ellipse
            rx={860}
            ry={380}
            fill="none"
            stroke="rgba(251,146,60,0.13)"
            strokeWidth={1.3}
            transform="rotate(-14)"
          />
        </g>

        {/* Geodesic arcs with animated traveling pulses */}
        {ARCS.map(([ai, bi, color], idx) => {
          const a = HUB_NODES[ai];
          const b = HUB_NODES[bi];
          const mx = (a.x + b.x) * 0.5;
          const my = Math.min(a.y, b.y) - (130 + (idx % 3) * 45);
          const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
          const drawP = interpolate(frame, [10 + idx * 5, 45 + idx * 5], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const dashOff = 1200 * (1 - drawP);
          const pulseT = ((frame * 0.012 + idx * 0.21) % 1);
          const px = (1 - pulseT) * (1 - pulseT) * a.x + 2 * (1 - pulseT) * pulseT * mx + pulseT * pulseT * b.x;
          const py = (1 - pulseT) * (1 - pulseT) * a.y + 2 * (1 - pulseT) * pulseT * my + pulseT * pulseT * b.y;
          return (
            <g key={idx}>
              <path
                d={d}
                fill="none"
                stroke={color}
                strokeOpacity={0.28}
                strokeWidth={2}
                strokeDasharray={1200}
                strokeDashoffset={dashOff}
              />
              {drawP > 0.6 && (
                <circle cx={px} cy={py} r={5} fill={color} opacity={0.9}>
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="1.4s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          );
        })}

        {/* Pulsing hub nodes */}
        {HUB_NODES.map((n, idx) => {
          const np = spring({ frame: frame - (6 + idx * 4), fps, config: SPRING_BOUNCY });
          const pulse = 1 + 0.35 * Math.sin(frame * 0.12 + idx);
          return (
            <g key={n.id} transform={`translate(${n.x}, ${n.y}) scale(${np})`}>
              <circle r={22 * pulse} fill="url(#hubGlow)" opacity={0.6} />
              <circle r={4.5} fill="#e0f2fe" />
              <text
                y={-12}
                textAnchor="middle"
                fill="rgba(186,230,253,0.75)"
                fontFamily={FONT_MONO}
                fontSize={11}
                fontWeight={700}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Center hero lockup */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: 920,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          paddingTop: 32,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '9px 20px',
            borderRadius: 999,
            background: 'rgba(59,130,246,0.14)',
            border: '1px solid rgba(96,165,250,0.36)',
            color: '#93c5fd',
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '0.16em',
            opacity: badgeP,
            transform: `translateY(${(1 - badgeP) * 18}px) scale(${0.92 + badgeP * 0.08})`,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#60a5fa',
              boxShadow: '0 0 12px #60a5fa',
            }}
          />
          OPEN RESEARCH ATLAS · 2026
        </div>

        {/* Masked baseline wipe-up headline */}
        <div style={{ overflow: 'hidden', marginTop: 18, paddingBottom: 4 }}>
          <div
            style={{
              fontSize: 102,
              fontWeight: 900,
              letterSpacing: '-0.045em',
              lineHeight: 0.96,
              color: '#ffffff',
              transform: `translateY(${(1 - line1P) * 115}%)`,
            }}
          >
            Global
          </div>
        </div>
        <div style={{ overflow: 'hidden', paddingBottom: 8 }}>
          <div
            style={{
              fontSize: 102,
              fontWeight: 900,
              letterSpacing: '-0.045em',
              lineHeight: 1.0,
              background: 'linear-gradient(125deg, #93c5fd 0%, #38bdf8 40%, #2dd4bf 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              transform: `translateY(${(1 - line2P) * 115}%)`,
            }}
          >
            Humanoid Map
          </div>
        </div>

        <p
          style={{
            marginTop: 14,
            maxWidth: 880,
            fontSize: 24,
            lineHeight: 1.38,
            color: '#b6c5db',
            fontWeight: 450,
            opacity: subP,
            transform: `translateY(${(1 - subP) * 20}px)`,
          }}
        >
          One open, interactive atlas uniting humanoid research, open source, hardware supply chains, capital flows, and policy.
        </p>

        {/* X-style floating Spotlight Command Bar (⌘K) with typewriter + Enter glow */}
        <div
          style={{
            marginTop: 26,
            width: 780,
            padding: '13px 20px',
            borderRadius: 14,
            background: 'rgba(13, 20, 34, 0.90)',
            border: `1.5px solid ${cmdDone ? 'rgba(56,189,248,0.65)' : 'rgba(148,163,184,0.28)'}`,
            boxShadow: `0 18px 46px rgba(0,0,0,0.45), 0 0 ${28 * enterGlow}px rgba(56,189,248,${0.45 * enterGlow})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: cmdP,
            transform: `translateY(${(1 - cmdP) * 18}px) scale(${0.95 + cmdP * 0.05})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: '#e2e8f0',
            }}
          >
            <span
              style={{
                padding: '3px 8px',
                borderRadius: 6,
                background: 'rgba(59,130,246,0.18)',
                border: '1px solid rgba(96,165,250,0.35)',
                color: '#7dd3fc',
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              ⌘K
            </span>
            <span>
              {CMD_TEXT.slice(0, typedCount)}
              <span
                style={{
                  display: 'inline-block',
                  width: 9,
                  height: 20,
                  marginLeft: 2,
                  verticalAlign: 'text-bottom',
                  background: '#38bdf8',
                  opacity: caretOn ? 1 : 0,
                }}
              />
            </span>
          </div>
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.06em',
              background: cmdDone ? '#0284c7' : 'rgba(148,163,184,0.14)',
              color: cmdDone ? '#ffffff' : '#94a3b8',
            }}
          >
            {cmdDone ? '5,089 HITS' : 'RETURN ↵'}
          </span>
        </div>

        {/* 4 Elastic KPI cards with animated SVG ring gauges */}
        <div
          style={{
            marginTop: 32,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 280px)',
            gap: 22,
          }}
        >
          {KPIS.map((k, idx) => {
            const delay = 25 + idx * 5;
            const p = spring({ frame: frame - delay, fps, config: SPRING_BOUNCY });
            const countP = easeOutExpo((frame - delay) / 42);
            const r = 34;
            const circ = 2 * Math.PI * r;
            const sweep = circ * (1 - k.pct * countP);
            return (
              <div
                key={k.label}
                style={{
                  padding: '22px 22px',
                  borderRadius: 20,
                  background: 'rgba(15, 23, 38, 0.84)',
                  border: `1.5px solid ${k.color}44`,
                  boxShadow: `0 20px 44px rgba(0,0,0,0.42), 0 0 28px ${k.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 34}px) scale(${0.86 + p * 0.14})`,
                }}
              >
                <svg width={82} height={82} style={{ flexShrink: 0, transform: 'rotate(-90deg)' }}>
                  <circle
                    cx={41}
                    cy={41}
                    r={r}
                    fill="none"
                    stroke="rgba(148,163,184,0.16)"
                    strokeWidth={7}
                  />
                  <circle
                    cx={41}
                    cy={41}
                    r={r}
                    fill="none"
                    stroke={k.color}
                    strokeWidth={7}
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={sweep}
                  />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <div
                    style={{
                      fontSize: 42,
                      fontWeight: 850,
                      letterSpacing: '-0.03em',
                      color: '#f8fafc',
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1.02,
                    }}
                  >
                    {Math.round(k.target * countP).toLocaleString('en-US')}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: k.color,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {k.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accent bottom hairline glow */}
      <div
        style={{
          position: 'absolute',
          left: '18%',
          right: '18%',
          bottom: 112,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${PALETTE.cyan}55, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};
