import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_SANS } from '../theme';

interface Cap {
  start: number;
  end: number;
  text: string;
}

export const CinemaCaptions: React.FC<{ captions: Cap[]; darkBg?: boolean }> = ({
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Shot 4 (15.8..21.8) is stark Swiss white; flip caption color automatically
  const isLightShot = t >= 15.8 && t < 21.8;

  const active = captions.find((c) => t >= c.start && t <= c.end);
  if (!active) return null;

  const fadeIn = interpolate(t, [active.start, active.start + 0.16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(t, [active.end - 0.14, active.end], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op = fadeIn * fadeOut;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 46,
        zIndex: 130,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        padding: '0 120px',
      }}
    >
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: '0.015em',
          color: isLightShot ? '#0f172a' : 'rgba(248, 250, 252, 0.96)',
          textShadow: isLightShot
            ? '0 2px 14px rgba(255,255,255,0.85)'
            : '0 3px 18px rgba(0,0,0,0.92), 0 1px 4px rgba(0,0,0,0.95)',
          opacity: op,
          transform: `translateY(${(1 - fadeIn) * 8}px)`,
          textAlign: 'center',
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
