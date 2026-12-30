import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY } from '../theme';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';

export const Beat04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Solid charcoal dot drops into center with squash & stretch, then glides left revealing text
  const dropP = spring({ frame: frame - 2, fps, config: SPRING_BOUNCY });
  const shiftP = interpolate(frame, [20, 46], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textOp = interpolate(frame, [28, 48], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [92, 108], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Squash on land then settle circular
  const squashY = interpolate(frame, [2, 10, 18], [1.22, 0.84, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const squashX = 1 / squashY;

  return (
    <AbsoluteFill
      style={{
        background: '#ffffff',
        fontFamily: SANS,
        opacity: exitOp,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          transform: `translateX(${(1 - shiftP) * 340}px)`,
        }}
      >
        {/* Minimalist solid charcoal circle focal dot */}
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: '#111111',
            display: 'inline-block',
            transform: `translateY(${(1 - dropP) * -80}px) scaleX(${squashX}) scaleY(${squashY})`,
            flexShrink: 0,
          }}
        />

        <span
          style={{
            fontSize: 78,
            fontWeight: 450,
            letterSpacing: '-0.03em',
            color: '#111111',
            opacity: textOp,
            transform: `translateX(${(1 - shiftP) * 28}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          Map every{' '}
          <span style={{ color: '#4A80F5', fontWeight: 500 }}>breakthrough.</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};
