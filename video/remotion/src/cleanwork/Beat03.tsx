import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DotMatrixBg } from './DotMatrixBg';
import { CleanCursor } from './CleanCursor';
import { SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';

const WORDS = ['global', 'open', 'live'];

const LAYER_BADGES = [
  { label: '92', sub: 'Countries', bg: '#eff6ff', stroke: '#2563eb' },
  { label: '145', sub: 'Robots', bg: '#fff7ed', stroke: '#ea580c' },
  { label: '600', sub: 'Labs', bg: '#f0fdfa', stroke: '#0d9488' },
  { label: '286', sub: 'GitHub', bg: '#fefce8', stroke: '#ca8a04' },
  { label: '101', sub: 'Deals', bg: '#fff1f2', stroke: '#e11d48' },
  { label: '62', sub: 'ISO', bg: '#eef2ff', stroke: '#4f46e5' },
];

export const Beat03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = interpolate(frame, [0, 18], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [146, 162], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cycle "global" -> "open" -> "live"
  const wIdx = Math.min(WORDS.length - 1, Math.floor(frame / 54));
  const wLocal = frame % 54;
  const wIn = spring({ frame: wLocal, fps, config: SPRING_SNAPPY });

  const cardP = spring({ frame: frame - 8, fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ display: 'flex', flexDirection: 'row', fontFamily: SANS, opacity: exitOp, overflow: 'hidden' }}>
      {/* Left 50%: Dot-matrix + "Your [global]" */}
      <div
        style={{
          position: 'relative',
          width: 960,
          height: 1080,
          overflow: 'hidden',
          transform: `translateX(${(1 - enterP) * -60}px)`,
        }}
      >
        <DotMatrixBg base="#f3f6fa" width={960} height={1080} glowBottom glowOpacity={0.20} clusterSeed={11} />
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            fontSize: 80,
            fontWeight: 450,
            letterSpacing: '-0.03em',
          }}
        >
          <span style={{ color: '#111111' }}>Your</span>
          <span
            style={{
              display: 'inline-block',
              color: '#4A80F5',
              fontWeight: 500,
              minWidth: 230,
              overflow: 'hidden',
              height: 98,
              lineHeight: '98px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - wIn) * 44}px)`,
                opacity: wIn,
              }}
            >
              {WORDS[wIdx]}
            </span>
          </span>
        </div>
      </div>

      {/* Right 50%: Pure white + dreamy sky-blue radial underglow + frosted Atlas Layers card */}
      <div
        style={{
          position: 'relative',
          width: 960,
          height: 1080,
          background: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderLeft: '1px solid rgba(203,213,225,0.45)',
          transform: `translateX(${(1 - enterP) * 60}px)`,
        }}
      >
        {/* Dreamy sky-blue underglow behind card */}
        <div
          style={{
            position: 'absolute',
            width: 680,
            height: 300,
            top: 470,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(74,128,245,0.34) 0%, rgba(147,197,253,0.16) 48%, transparent 74%)',
            filter: 'blur(34px)',
          }}
        />

        {/* Floating frosted-white rounded UI card */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: 680,
            padding: '44px 48px',
            borderRadius: 34,
            background: 'rgba(255, 255, 255, 0.92)',
            border: '1.5px solid rgba(226, 232, 240, 0.95)',
            boxShadow: '0 28px 72px rgba(74, 128, 245, 0.14), 0 6px 20px rgba(15, 23, 42, 0.05)',
            transform: `translateY(${(1 - cardP) * 32}px) scale(${0.94 + cardP * 0.06})`,
            opacity: cardP,
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 450, color: '#94a3b8', letterSpacing: '-0.02em' }}>
            Atlas Layers
          </div>

          <div style={{ marginTop: 34, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            {LAYER_BADGES.map((b, idx) => {
              const bp = spring({ frame: frame - (18 + idx * 5), fps, config: SPRING_BOUNCY });
              return (
                <div
                  key={b.sub}
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 22,
                    background: b.bg,
                    border: `1.5px solid ${b.stroke}33`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 10px 24px ${b.stroke}1c`,
                    marginLeft: idx === 0 ? 0 : -14,
                    transform: `translateY(${(1 - bp) * 20}px) scale(${0.75 + bp * 0.25})`,
                    opacity: bp,
                    zIndex: 10 + idx,
                  }}
                >
                  <span style={{ fontSize: 22, fontWeight: 700, color: b.stroke, lineHeight: 1 }}>
                    {b.label}
                  </span>
                  <span style={{ fontSize: 10.5, fontWeight: 600, color: '#64748b', marginTop: 4 }}>
                    {b.sub}
                  </span>
                </div>
              );
            })}

            <div
              style={{
                marginLeft: 10,
                padding: '10px 18px',
                borderRadius: 999,
                background: '#f1f5f9',
                border: '1px solid #e2e8f0',
                fontSize: 16,
                fontWeight: 600,
                color: '#475569',
                opacity: spring({ frame: frame - 52, fps, config: SPRING_SNAPPY }),
              }}
            >
              1,377+ pins
            </div>
          </div>
        </div>
      </div>

      <CleanCursor
        waypoints={[
          { frame: 44, x: 1660, y: 720 },
          { frame: 78, x: 1410, y: 585, click: true },
          { frame: 132, x: 1435, y: 590 },
        ]}
      />
    </AbsoluteFill>
  );
};
