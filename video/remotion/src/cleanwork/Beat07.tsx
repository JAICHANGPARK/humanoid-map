import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { DotMatrixBg } from './DotMatrixBg';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
const SERIF = 'Georgia, "Times New Roman", "Playfair Display", serif';

export const Beat07: React.FC = () => {
  const frame = useCurrentFrame();

  const enterP = interpolate(frame, [0, 18], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [46, 66], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: '#ffffff',
        fontFamily: SANS,
        opacity: enterP * fadeOut,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <DotMatrixBg base="#ffffff" showDots={false} glowBottom glowOpacity={0.22} />

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', transform: `translateY(${(1 - enterP) * 14}px)` }}>
        <div style={{ fontSize: 78, fontWeight: 450, letterSpacing: '-0.03em', color: '#111111' }}>
          Global Humanoid Map,{' '}
          <span style={{ fontFamily: SERIF, fontStyle: 'italic', color: '#4A80F5', fontWeight: 400 }}>
            live
          </span>
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: '"SF Mono", Menlo, monospace',
            fontSize: 22,
            color: '#64748b',
            letterSpacing: '0.02em',
          }}
        >
          jaichangpark.github.io/humanoid-map
        </div>
      </div>
    </AbsoluteFill>
  );
};
