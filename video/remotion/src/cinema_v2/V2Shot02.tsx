import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

const SRC_W = 2880;
const SRC_H = 1720;
const CROP_CX = 1745;
const CROP_CY = 940;
const CROP_R = 485;
const DISP_D = 880;
const SCALE_FACTOR = DISP_D / (CROP_R * 2);

const CALLOUTS = [
  { delay: 16, x: 180, y: 260, lx: 580, ly: 340, val: '92', lbl: 'NATIONS & FLAGS', align: 'left' as const, color: '#60a5fa' },
  { delay: 30, x: 1350, y: 230, lx: 1290, ly: 345, val: '1,413', lbl: 'LIVE MAP NODES', align: 'right' as const, color: '#2dd4bf' },
  { delay: 46, x: 1360, y: 740, lx: 1250, ly: 690, val: '600', lbl: 'RESEARCH LABS', align: 'right' as const, color: '#fb923c' },
];

export const V2Shot02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globeIdx = Math.min(35, Math.max(0, Math.floor((frame / 172) * 36)));
  const src = staticFile(`captures_v2/v2_globe_${String(globeIdx).padStart(2, '0')}.png`);

  const enterScale = interpolate(frame, [0, 24], [0.78, 1.0], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const driftScale = interpolate(frame, [24, 148], [1.0, 1.13], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitZoom = interpolate(frame, [152, 174], [1.0, 2.55], {
    easing: Easing.in(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [160, 174], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 50%, #0d1a30 0%, #050811 54%, #020408 100%)',
        fontFamily: FONT_SANS,
        opacity: exitOp,
        overflow: 'hidden',
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(960, 520) rotate(${frame * 0.16})`}>
          <ellipse rx={620} ry={190} fill="none" stroke="rgba(56,189,248,0.28)" strokeWidth={1.4} strokeDasharray="8 12" strokeDashoffset={-frame * 1.5} />
          <ellipse rx={760} ry={320} fill="none" stroke="rgba(45,212,191,0.16)" strokeWidth={1.1} transform="rotate(26)" />
        </g>

        {CALLOUTS.map((c) => {
          const p = spring({ frame: frame - c.delay, fps, config: SPRING_SNAPPY });
          const midX = c.align === 'left' ? c.x + 260 : c.x + 60;
          const d = `M ${c.lx} ${c.ly} L ${midX} ${c.y + 42} L ${c.align === 'left' ? c.x : c.x + 380} ${c.y + 42}`;
          return (
            <g key={c.lbl} opacity={p * interpolate(frame, [142, 156], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
              <path d={d} fill="none" stroke={c.color} strokeWidth={1.8} strokeOpacity={0.75} strokeDasharray={600} strokeDashoffset={600 * (1 - p)} />
              <circle cx={c.lx} cy={c.ly} r={5} fill={c.color} />
              <circle cx={c.lx} cy={c.ly} r={12 + 4 * Math.sin(frame * 0.15)} fill="none" stroke={c.color} strokeOpacity={0.4} />
            </g>
          );
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 960 - DISP_D / 2,
          top: 520 - DISP_D / 2,
          width: DISP_D,
          height: DISP_D,
          borderRadius: '50%',
          overflow: 'hidden',
          transform: `scale(${enterScale * driftScale * exitZoom})`,
          boxShadow: '0 0 120px rgba(56,189,248,0.28), 0 0 42px rgba(59,130,246,0.34), inset 0 0 40px rgba(2,6,23,0.65)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 64%, rgba(0,0,0,0.92) 78%, transparent 100%)',
        }}
      >
        <img
          src={src}
          alt="3D Earth Atlas"
          style={{
            position: 'absolute',
            width: SRC_W * SCALE_FACTOR,
            height: SRC_H * SCALE_FACTOR,
            left: DISP_D / 2 - CROP_CX * SCALE_FACTOR,
            top: DISP_D / 2 - CROP_CY * SCALE_FACTOR,
            maxWidth: 'none',
            filter: 'contrast(1.16) saturate(1.22) brightness(1.06)',
          }}
        />
      </div>

      {CALLOUTS.map((c) => {
        const p = spring({ frame: frame - c.delay, fps, config: SPRING_SNAPPY });
        const out = interpolate(frame, [142, 156], [1, 0], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div key={c.lbl} style={{ position: 'absolute', left: c.x, top: c.y, width: 380, textAlign: c.align, opacity: p * out, transform: `translateY(${(1 - p) * 24}px)` }}>
            <div style={{ fontSize: 96, fontWeight: 950, letterSpacing: '-0.04em', lineHeight: 0.9, color: '#f8fafc', textShadow: `0 0 36px ${c.color}55` }}>
              {c.val}
            </div>
            <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, letterSpacing: '0.2em', color: c.color }}>
              {c.lbl}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
