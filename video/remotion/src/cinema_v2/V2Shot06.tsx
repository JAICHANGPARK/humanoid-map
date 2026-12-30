import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_BOUNCY } from '../theme';

const BEATS = [
  {
    from: 0,
    to: 60,
    src: 'captures_v2/v2_history.png',
    big: '1973–2026',
    bigSize: 215,
    label: '294 TIMELINE MILESTONES · 6 ERAS',
    accent: '#fcd34d',
    bg: '#100c04',
    rotY: -15,
    panStart: 90,
    panEnd: -90,
  },
  {
    from: 60,
    to: 120,
    src: 'captures_v2/v2_opensource.png',
    big: '305',
    bigSize: 310,
    label: 'OSS REPOS · 252 DEPENDENCY LINKS',
    accent: '#2dd4bf',
    bg: '#04100f',
    rotY: 15,
    panStart: -90,
    panEnd: 90,
  },
  {
    from: 120,
    to: 180,
    src: 'captures_v2/v2_capital_stocks.png',
    big: '85',
    bigSize: 320,
    label: 'GLOBAL STOCKS · 101 DEALS · 72 ISO',
    accent: '#fb7185',
    bg: '#12060b',
    rotY: -14,
    panStart: 90,
    panEnd: -80,
  },
];

export const V2Shot06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b = BEATS.find((m) => frame >= m.from && frame < m.to) ?? BEATS[2];
  const lf = frame - b.from;
  const dur = b.to - b.from;

  const whipIn = interpolate(lf, [0, 9], [1, 0], { easing: Easing.out(Easing.exp), extrapolateRight: 'clamp' });
  const whipOut = interpolate(lf, [dur - 6, dur], [0, 1], { easing: Easing.in(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dir = b.rotY < 0 ? 1 : -1;
  const slideX = whipIn * 680 * dir - whipOut * 680 * dir;
  const panX = interpolate(lf, [0, dur], [b.panStart, b.panEnd]);
  const bigP = spring({ frame: lf - 2, fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${b.accent}24, ${b.bg} 70%)`, fontFamily: FONT_SANS, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -120, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '1150px', transform: `translateX(${slideX}px)` }}>
        <img
          src={staticFile(b.src)}
          alt={b.label}
          style={{
            width: 1920,
            height: 1147,
            objectFit: 'cover',
            transform: `rotateY(${b.rotY}deg) rotateX(6deg) scale(1.22) translateX(${panX}px)`,
            filter: 'brightness(0.46) contrast(1.22) saturate(1.15)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
          }}
        />
      </div>

      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(4,7,14,0.48) 0%, rgba(4,7,14,0.18) 50%, rgba(4,7,14,0.82) 100%)' }} />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transform: `scale(${0.86 + 0.14 * bigP}) translateX(${slideX * 0.35}px)` }}>
        <div style={{ fontSize: b.bigSize, fontWeight: 950, letterSpacing: '-0.055em', lineHeight: 0.86, color: b.accent, textShadow: `0 20px 70px rgba(0,0,0,0.82), 0 0 60px ${b.accent}66` }}>
          {b.big}
        </div>
        <div style={{ marginTop: 18, fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, letterSpacing: '0.24em', color: '#f8fafc', textShadow: '0 6px 24px rgba(0,0,0,0.92)' }}>
          {b.label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
