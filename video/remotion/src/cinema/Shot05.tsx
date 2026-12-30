import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

// Strictly isolate the central robot cutaway figure from 01_humanoid_bom_cutaway.png (1920x1280)
// using a soft radial/rect mask so ZERO baked side-label text leaks into the blueprint void!
const CALLOUTS = [
  { frame: 18, x: 112, y: 225, lx: 892, ly: 280, pct: '17%', label: 'COMPUTE & SENSORS', color: '#38bdf8', align: 'left' as const },
  { frame: 52, x: 1350, y: 405, lx: 1055, ly: 430, pct: '55%', label: 'ROTARY ACTUATORS', color: '#2dd4bf', align: 'right' as const },
  { frame: 88, x: 112, y: 635, lx: 1152, ly: 590, pct: '18%', label: 'DEXTEROUS HANDS', color: '#fbbf24', align: 'left' as const },
];

export const Shot05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterY = interpolate(frame, [0, 14], [1080, 0], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [138, 150], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dramatic slow push across the robot X-ray chassis
  const panY = interpolate(frame, [0, 150], [45, -55], {
    easing: Easing.inOut(Easing.cubic),
  });
  const scanY = interpolate(frame, [8, 134], [60, 1020], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const chassisScale = interpolate(frame, [0, 150], [1.14, 1.24]);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #0a1e3a 0%, #040914 68%, #02040a 100%)',
        fontFamily: FONT_SANS,
        opacity: exitOp,
        transform: `translateY(${enterY}px)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle CAD blueprint grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.085) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.085) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          backgroundPosition: `0 ${panY * 0.4}px`,
        }}
      />

      {/* Inverted Neon CAD X-Ray Robot ONLY (screen blend on outer container eliminates black box!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${panY}px) scale(${chassisScale})`,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 500,
            height: 820,
            overflow: 'hidden',
          }}
        >
          <img
            src={staticFile('captures/01_humanoid_bom_cutaway.png')}
            alt="Humanoid X-Ray Schematic"
            style={{
              position: 'absolute',
              width: 1580,
              height: 1053,
              // Exact center alignment onto robot figure inside 1920x1280 cutaway
              // Trim right side baked text ("17% / 18% / 10%") completely!
              left: 225 - 798,
              top: -155,
              maxWidth: 'none',
              // brightness(0.95) + contrast(1.45) guarantees pure #000 background for screen blend
              filter: 'invert(1) hue-rotate(185deg) saturate(2.0) contrast(1.45) brightness(0.94)',
            }}
          />
          {/* Clean black cover strictly over baked left/right horizontal ticks at very outer edges */}
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 22, background: '#000' }} />
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 22, background: '#000' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 34, background: '#000' }} />
        </div>
      </div>

      {/* Horizontal glowing cyan laser scanline */}
      <div
        style={{
          position: 'absolute',
          left: '16%',
          right: '16%',
          top: scanY,
          height: 3,
          background: 'linear-gradient(90deg, transparent 0%, #38bdf8 26%, #e0f2fe 50%, #38bdf8 74%, transparent 100%)',
          boxShadow: '0 0 28px 6px rgba(56,189,248,0.72)',
          pointerEvents: 'none',
        }}
      />

      {/* Crisp leader lines from negative-space callouts */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {CALLOUTS.map((c) => {
          const p = spring({ frame: frame - c.frame, fps, config: SPRING_SNAPPY });
          const startX = c.align === 'left' ? c.x + 340 : c.x - 18;
          const startY = c.y + 62;
          const d = `M ${startX} ${startY} L ${c.lx} ${c.ly}`;
          // Only draw short non-overlapping leaders for clean left/right cues
          if (c.label === 'DEXTEROUS HANDS') return null;
          return (
            <g key={c.label} opacity={p}>
              <path
                d={d}
                fill="none"
                stroke={c.color}
                strokeWidth={1.8}
                strokeDasharray={900}
                strokeDashoffset={900 * (1 - p)}
                strokeOpacity={0.75}
              />
              <circle cx={c.lx} cy={c.ly} r={5.5} fill={c.color} />
              <circle cx={c.lx} cy={c.ly} r={14 + 4 * Math.sin(frame * 0.16)} fill="none" stroke={c.color} strokeOpacity={0.45} />
            </g>
          );
        })}
      </svg>

      {/* Unobstructed high-contrast BOM callouts in clean left/right void */}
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
            <div
              style={{
                fontSize: 126,
                fontWeight: 950,
                letterSpacing: '-0.045em',
                lineHeight: 0.88,
                color: c.color,
                textShadow: `0 0 36px ${c.color}66`,
              }}
            >
              {c.pct}
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.18em',
                color: '#f1f5f9',
              }}
            >
              {c.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
