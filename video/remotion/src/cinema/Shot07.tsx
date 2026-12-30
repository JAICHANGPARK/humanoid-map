import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

export const Shot07: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Horizontal laser beam cuts across black center -> parts upward/downward masks!
  const beamW = interpolate(frame, [0, 22], [0, 1220], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const partOpen = interpolate(frame, [16, 42], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beamOp = interpolate(frame, [40, 62], [1, 0.16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const urlP = spring({ frame: frame - 36, fps, config: SPRING_SNAPPY });
  const sheen = interpolate(frame, [52, 108], [-40, 145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [142, 174], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(37,99,235,0.22), #03050a 58%)',
        fontFamily: FONT_SANS,
        opacity: fadeOut,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Expanding electric horizon laser beam */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: beamW,
          height: 2.5,
          marginLeft: -beamW / 2,
          background:
            'linear-gradient(90deg, transparent 0%, #38bdf8 25%, #e0f2fe 50%, #38bdf8 75%, transparent 100%)',
          boxShadow: '0 0 36px 4px rgba(56,189,248,0.85)',
          opacity: beamOp,
        }}
      />

      {/* Parted mask title reveal */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          clipPath: `inset(${(1 - partOpen) * 50}% 0% ${(1 - partOpen) * 50}% 0%)`,
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 950,
            letterSpacing: '-0.045em',
            lineHeight: 0.96,
            background: 'linear-gradient(125deg, #ffffff 0%, #bfdbfe 46%, #5eead4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Global Humanoid Map
        </div>
        <div
          style={{
            marginTop: 22,
            position: 'relative',
            overflow: 'hidden',
            padding: '18px 42px',
            borderRadius: 999,
            background: 'rgba(15,23,42,0.75)',
            border: '1.5px solid rgba(56,189,248,0.52)',
            boxShadow: '0 0 42px rgba(56,189,248,0.28)',
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: '#e0f2fe',
            opacity: urlP,
            transform: `translateY(${(1 - urlP) * 18}px)`,
          }}
        >
          <span>jaichangpark.github.io/humanoid-map</span>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `linear-gradient(112deg, transparent ${sheen - 18}%, rgba(255,255,255,0.28) ${sheen}%, transparent ${sheen + 18}%)`,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.22em',
            color: '#64748b',
            opacity: urlP,
          }}
        >
          GITHUB.COM/JAICHANGPARK/HUMANOID-MAP
        </div>
      </div>
    </AbsoluteFill>
  );
};
