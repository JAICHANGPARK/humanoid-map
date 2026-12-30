import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FONT_MONO, FONT_SANS } from '../theme';

const BEATS = [
  { word: 'THE', from: 0, to: 25, color: '#e2e8f0', size: 220 },
  { word: 'HUMANOID', from: 25, to: 52, color: '#38bdf8', size: 210 },
  { word: 'ERA', from: 52, to: 79, color: '#2dd4bf', size: 240 },
  { word: 'IS HERE.', from: 79, to: 118, color: '#ffffff', size: 205 },
];

export const Shot01: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle 124 BPM beat pulse (1 beat = 14.516 frames)
  const beatPhase = (frame % 14.516) / 14.516;
  const beatPulse = Math.exp(-beatPhase * 5.2);

  // Aperture match-cut ring exploding into Shot 2 (f113..135)
  const apP = interpolate(frame, [111, 135], [0, 1], {
    easing: Easing.in(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const apScale = 0.04 + apP * 24;

  const active = BEATS.find((b) => frame >= b.from && frame < b.to);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, rgba(56,189,248,${0.10 + 0.14 * beatPulse}), #03050a 62%)`,
        fontFamily: FONT_SANS,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Subtle rotating architectural horizon crosshair (Ambient layer) */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.28 }}
      >
        <line x1={0} y1={540} x2={1920} y2={540} stroke="#38bdf8" strokeWidth={1} strokeOpacity={0.35} />
        <line x1={960} y1={0} x2={960} y2={1080} stroke="#38bdf8" strokeWidth={1} strokeOpacity={0.22} />
        <circle
          cx={960}
          cy={540}
          r={220 + beatPulse * 28}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={1.2}
          strokeDasharray="6 10"
          strokeDashoffset={-frame * 1.4}
        />
        <text
          x={84}
          y={76}
          fill="#64748b"
          fontFamily={FONT_MONO}
          fontSize={14}
          fontWeight={700}
          letterSpacing="0.18em"
        >
          00:00 · 124 BPM · GLOBAL INDEX
        </text>
      </svg>

      {/* Primary Hero: Slam-cut kinetic typography with anticipation + ease-out recoil */}
      {active && (() => {
        const lf = frame - active.from;
        const dur = active.to - active.from;
        const enterScale = interpolate(lf, [0, 3, 12], [0.76, 1.07, 1.0], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const enterOp = interpolate(lf, [0, 4], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const exitScale = interpolate(lf, [dur - 5, dur], [1.0, 1.18], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const exitOp = interpolate(lf, [dur - 4, dur], [1, 0], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const tracking = interpolate(lf, [0, 14], [0.12, -0.04], {
          easing: Easing.out(Easing.exp),
          extrapolateRight: 'clamp',
        });
        return (
          <div
            style={{
              fontSize: active.size,
              fontWeight: 950,
              color: active.color,
              letterSpacing: `${tracking}em`,
              lineHeight: 0.9,
              textAlign: 'center',
              opacity: enterOp * exitOp,
              transform: `scale(${enterScale * exitScale})`,
              textShadow: `0 0 ${48 * beatPulse + 20}px rgba(56,189,248,0.42)`,
            }}
          >
            {active.word}
          </div>
        );
      })()}

      {/* Explosive circular aperture ring match-cutting into 3D Earth in Shot 2 */}
      {frame >= 111 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 120,
            height: 120,
            marginLeft: -60,
            marginTop: -60,
            borderRadius: '50%',
            border: '4px solid #7dd3fc',
            boxShadow: '0 0 80px rgba(56,189,248,0.9), inset 0 0 60px rgba(56,189,248,0.45)',
            transform: `scale(${apScale})`,
            background: apP > 0.35 ? 'radial-gradient(circle, rgba(14,34,62,0.95), rgba(56,189,248,0.28))' : 'transparent',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
