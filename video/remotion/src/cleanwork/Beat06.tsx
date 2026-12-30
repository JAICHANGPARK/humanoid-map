import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { DotMatrixBg } from './DotMatrixBg';
import { CleanCursor } from './CleanCursor';
import { SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';

// 12 ecosystem nodes organically arranged in two rings around center (960, 520)
const NODES = [
  { label: 'OpenAlex', sub: '2,959', x: 640, y: 270, color: '#1d4ed8' },
  { label: 'arXiv', sub: '1,946', x: 860, y: 165, color: '#b91c1c' },
  { label: 'GitHub', sub: '286', x: 1120, y: 175, color: '#111827' },
  { label: 'Labs', sub: '600', x: 1320, y: 295, color: '#0f766e' },
  { label: 'Robots', sub: '145', x: 1410, y: 505, color: '#c2410c' },
  { label: 'BOM', sub: '91', x: 1310, y: 720, color: '#0284c7' },
  { label: 'Capital', sub: '101', x: 1090, y: 845, color: '#be123c' },
  { label: 'ISO', sub: '62', x: 830, y: 845, color: '#4338ca' },
  { label: 'News', sub: '564', x: 615, y: 725, color: '#2563eb' },
  { label: '30 Lang', sub: 'RTL', x: 515, y: 520, color: '#4A80F5' },
  { label: '92', sub: 'Nations', x: 400, y: 310, color: '#334155' },
  { label: '4X Hex', sub: 'Map', x: 1520, y: 320, color: '#b45309' },
];

const CX = 960;
const CY = 510;

export const Beat06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOp = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [204, 222], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const centerP = spring({ frame: frame - 2, fps, config: SPRING_SNAPPY });
  const pillP = spring({ frame: frame - 90, fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill
      style={{
        background: '#f4f6fa',
        fontFamily: SANS,
        opacity: enterOp * exitOp,
        overflow: 'hidden',
      }}
    >
      <DotMatrixBg base="#f4f6fa" glowBottom glowOpacity={0.20} clusterSeed={19} />

      {/* Delicate hairline curved spokes + traveling blue pulse dots */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, zIndex: 5 }}>
        {NODES.map((n, idx) => {
          const p = spring({ frame: frame - (12 + idx * 3.5), fps, config: SPRING_SNAPPY });
          const mx = (CX + n.x) * 0.5 + (idx % 2 === 0 ? 18 : -18);
          const my = (CY + n.y) * 0.5 - 16;
          const d = `M ${CX} ${CY} Q ${mx} ${my} ${n.x} ${n.y}`;
          const tDot = ((frame * 0.015 + idx * 0.19) % 1);
          const dx = (1 - tDot) * (1 - tDot) * CX + 2 * (1 - tDot) * tDot * mx + tDot * tDot * n.x;
          const dy = (1 - tDot) * (1 - tDot) * CY + 2 * (1 - tDot) * tDot * my + tDot * tDot * n.y;
          return (
            <g key={n.label}>
              <path
                d={d}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth={1.6}
                strokeDasharray={900}
                strokeDashoffset={900 * (1 - p)}
              />
              {p > 0.7 && (
                <circle cx={dx} cy={dy} r={4} fill="#4A80F5" opacity={0.78} />
              )}
            </g>
          );
        })}
      </svg>

      {/* Center Circular Rotating Atlas Globe Portal */}
      <div
        style={{
          position: 'absolute',
          left: CX - 118,
          top: CY - 118,
          width: 236,
          height: 236,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '6px solid #ffffff',
          boxShadow: '0 22px 60px rgba(74,128,245,0.28), 0 0 0 1px rgba(203,213,225,0.75)',
          zIndex: 20,
          transform: `scale(${0.7 + centerP * 0.3})`,
          background: '#0f172a',
        }}
      >
        <img
          src={staticFile(`captures/globe_dark_${String(Math.min(35, Math.floor((frame / 220) * 36))).padStart(2, '0')}.png`)}
          alt="Global Atlas Center"
          style={{
            position: 'absolute',
            width: 720,
            height: 430,
            left: 118 - 436,
            top: 118 - 235,
            maxWidth: 'none',
            filter: 'brightness(1.12) saturate(1.22)',
          }}
        />
      </div>

      {/* 12 Floating White Circular Ecosystem Nodes with Soft Blue Halo */}
      {NODES.map((n, idx) => {
        const p = spring({ frame: frame - (14 + idx * 3.5), fps, config: SPRING_BOUNCY });
        const driftY = Math.sin(frame * 0.05 + idx * 1.1) * 5;
        return (
          <div
            key={n.label}
            style={{
              position: 'absolute',
              left: n.x - 54,
              top: n.y - 54 + driftY,
              width: 108,
              height: 108,
              borderRadius: '50%',
              background: '#ffffff',
              border: '1.5px solid rgba(226,232,240,0.95)',
              boxShadow: '0 14px 36px rgba(74, 128, 245, 0.22), 0 4px 12px rgba(15, 23, 42, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 15,
              opacity: p,
              transform: `scale(${0.35 + p * 0.65})`,
            }}
          >
            <span style={{ fontSize: 19, fontWeight: 700, color: n.color, lineHeight: 1.05 }}>
              {n.sub}
            </span>
            <span style={{ fontSize: 12, fontWeight: 550, color: '#64748b', marginTop: 4 }}>
              {n.label}
            </span>
          </div>
        );
      })}

      {/* Bottom-right sky-blue interaction pill */}
      <div
        style={{
          position: 'absolute',
          right: 84,
          bottom: 72,
          zIndex: 40,
          padding: '16px 30px',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.95)',
          border: '1.5px solid rgba(74,128,245,0.4)',
          boxShadow: '0 18px 46px rgba(74,128,245,0.22)',
          fontSize: 20,
          fontWeight: 550,
          color: '#1e293b',
          opacity: pillP,
          transform: `translateY(${(1 - pillP) * 18}px)`,
        }}
      >
        Explore the <span style={{ color: '#4A80F5' }}>open atlas</span>...
      </div>

      {/* Signature sky-blue cursor clicking bottom-right pill */}
      <CleanCursor
        color="#4A80F5"
        waypoints={[
          { frame: 108, x: 1260, y: 690 },
          { frame: 170, x: 1640, y: 970, click: true },
          { frame: 208, x: 1640, y: 970 },
        ]}
      />
    </AbsoluteFill>
  );
};
