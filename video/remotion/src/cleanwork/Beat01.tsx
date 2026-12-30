import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { DotMatrixBg } from './DotMatrixBg';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';

export const Beat01: React.FC = () => {
  const frame = useCurrentFrame();

  const enterP = interpolate(frame, [6, 32], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitP = interpolate(frame, [100, 120], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blurPx = (1 - enterP) * 9 + exitP * 6;
  const y = (1 - enterP) * 20 - exitP * 16;
  const op = enterP * (1 - exitP);

  return (
    <AbsoluteFill style={{ background: '#f3f6fa', fontFamily: SANS, overflow: 'hidden' }}>
      <DotMatrixBg base="#f3f6fa" glowBottom glowOpacity={0.22} clusterSeed={4} />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 450,
            letterSpacing: '-0.03em',
            color: '#111111',
            opacity: op,
            filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
            transform: `translateY(${y}px)`,
          }}
        >
          Introducing Humanoid{' '}
          <span style={{ color: '#4A80F5', fontWeight: 500 }}>Map</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
