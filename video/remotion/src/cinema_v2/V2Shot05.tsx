import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

const CALLOUTS = [
  { frame: 18, x: 110, y: 220, pct: '17%', label: 'COMPUTE & SENSORS', color: '#38bdf8', align: 'left' as const },
  { frame: 50, x: 1360, y: 400, pct: '55%', label: 'ROTARY ACTUATORS', color: '#2dd4bf', align: 'right' as const },
  { frame: 84, x: 110, y: 635, pct: '18%', label: 'DEXTEROUS HANDS', color: '#fbbf24', align: 'left' as const },
];

/**
 * Upgraded Industrial Humanoid Spotlight & Laser Blueprint Scan!
 * Uses our spotless full-body transparent RGBA industrial robot illustration
 * dramatically rim-lit over deep CAD navy with zero baked-text collision.
 */
export const V2Shot05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterY = interpolate(frame, [0, 14], [1080, 0], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [150, 162], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panY = interpolate(frame, [0, 162], [44, -40], { easing: Easing.inOut(Easing.cubic) });
  const scale = interpolate(frame, [0, 162], [0.96, 1.05]);
  const scanY = interpolate(frame, [8, 142], [40, 1020], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 48%, #0d2548 0%, #040914 66%, #02040a 100%)',
        fontFamily: FONT_SANS,
        opacity: exitOp,
        transform: `translateY(${enterY}px)`,
        overflow: 'hidden',
      }}
    >
      {/* Blueprint CAD millimeter grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.09) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          backgroundPosition: `0 ${panY * 0.4}px`,
        }}
      />

      {/* Luminous rim halo behind industrial robot */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 640,
          height: 820,
          marginLeft: -320,
          marginTop: -410,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(56,189,248,0.34) 0%, rgba(45,212,191,0.12) 45%, transparent 72%)',
          filter: 'blur(38px)',
        }}
      />

      {/* Spotless full-body transparent RGBA industrial humanoid robot */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${panY}px) scale(${scale})`,
          filter: 'drop-shadow(0 0 28px rgba(56,189,248,0.38)) drop-shadow(0 28px 50px rgba(0,0,0,0.65))',
        }}
      >
        <img
          src={staticFile('captures/humanoid_cutout_alpha.png')}
          alt="Industrial Humanoid Cutaway"
          style={{
            height: 940,
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
            filter: 'contrast(1.08) brightness(1.02) saturate(1.12)',
          }}
        />
      </div>

      {/* Horizontal glowing cyan laser scanline */}
      <div
        style={{
          position: 'absolute',
          left: '14%',
          right: '14%',
          top: scanY,
          height: 3,
          background: 'linear-gradient(90deg, transparent 0%, #38bdf8 26%, #e0f2fe 50%, #38bdf8 74%, transparent 100%)',
          boxShadow: '0 0 28px 6px rgba(56,189,248,0.78)',
          pointerEvents: 'none',
        }}
      />

      {/* Unobstructed high-contrast side BOM callouts */}
      {CALLOUTS.map((c) => {
        const p = spring({ frame: frame - c.frame, fps, config: SPRING_SNAPPY });
        return (
          <div
            key={c.label}
            style={{
              position: 'absolute',
              left: c.x,
              top: c.y,
              width: 450,
              textAlign: c.align,
              opacity: p,
              transform: `translateX(${(1 - p) * (c.align === 'right' ? 40 : -40)}px)`,
            }}
          >
            <div style={{ fontSize: 126, fontWeight: 950, letterSpacing: '-0.045em', lineHeight: 0.88, color: c.color, textShadow: `0 0 36px ${c.color}66` }}>
              {c.pct}
            </div>
            <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, letterSpacing: '0.18em', color: '#f1f5f9' }}>
              {c.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
