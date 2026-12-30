import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_SNAPPY } from '../theme';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';

/**
 * 2.5D Studio Cutout Depth (signature @Monisburst 00:21 shot):
 * Oversized clean headline runs behind (zIndex: 10),
 * transparent-alpha humanoid cutout sits physically in FRONT (zIndex: 20)!
 */
export const Beat05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOp = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [152, 168], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle studio marquee drift across the oversized headline
  const textX = interpolate(frame, [0, 168], [140, -160], {
    easing: Easing.inOut(Easing.cubic),
  });

  // Robot rises gently from studio floor in foreground overlapping letters
  const robotRise = spring({ frame: frame - 4, fps, config: { damping: 20, stiffness: 95, mass: 1.0 } });
  const robotScale = interpolate(frame, [0, 168], [0.96, 1.04]);

  const badgeP = spring({ frame: frame - 28, fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #f3f6fb 0%, #e7edf6 100%)',
        fontFamily: SANS,
        opacity: enterOp * exitOp,
        overflow: 'hidden',
      }}
    >
      {/* Subtle studio soft floor glow */}
      <div
        style={{
          position: 'absolute',
          left: '22%',
          right: '22%',
          bottom: -140,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(74,128,245,0.22) 0%, transparent 72%)',
          filter: 'blur(34px)',
        }}
      />

      {/* BACK LAYER (zIndex: 10): Oversized clean headline gliding behind robot head */}
      <div
        style={{
          position: 'absolute',
          top: 108,
          left: 0,
          right: 0,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          whiteSpace: 'nowrap',
          gap: 28,
          fontSize: 112,
          fontWeight: 500,
          letterSpacing: '-0.035em',
          color: '#111111',
          transform: `translateX(${textX}px)`,
        }}
      >
        <span>Track every</span>
        <span
          style={{
            display: 'inline-flex',
            width: 88,
            height: 88,
            borderRadius: 24,
            background: '#4A80F5',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 14px 32px rgba(74,128,245,0.34)',
          }}
        >
          <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="6" width="16" height="12" rx="3" />
            <circle cx="9" cy="12" r="1.5" fill="#fff" />
            <circle cx="15" cy="12" r="1.5" fill="#fff" />
            <line x1="12" y1="2" x2="12" y2="6" />
          </svg>
        </span>
        <span>humanoid</span>
        <span style={{ color: '#94a3b8', fontWeight: 450 }}>in 2026</span>
      </div>

      {/* FOREGROUND LAYER (zIndex: 20): Transparent RGBA robot cutout overlapping typography! */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: -24,
          zIndex: 20,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${(1 - robotRise) * 140}px) scale(${robotScale})`,
          transformOrigin: '50% 100%',
          filter: 'drop-shadow(0 28px 46px rgba(15, 23, 42, 0.16))',
        }}
      >
        <img
          src={staticFile('captures/humanoid_cutout_alpha.png')}
          alt="Humanoid Cutout"
          style={{
            height: 925,
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>

      {/* Minimal frosted studio stat pill */}
      <div
        style={{
          position: 'absolute',
          right: 76,
          bottom: 72,
          zIndex: 30,
          padding: '16px 26px',
          borderRadius: 999,
          background: 'rgba(255, 255, 255, 0.86)',
          border: '1px solid rgba(203, 213, 225, 0.8)',
          boxShadow: '0 16px 40px rgba(74, 128, 245, 0.16)',
          fontSize: 21,
          fontWeight: 500,
          color: '#1e293b',
          opacity: badgeP,
          transform: `translateY(${(1 - badgeP) * 18}px)`,
        }}
      >
        <span style={{ color: '#4A80F5', fontWeight: 650 }}>5,089</span> verified records
        <span style={{ color: '#94a3b8', margin: '0 12px' }}>·</span>
        <span style={{ color: '#4A80F5', fontWeight: 650 }}>3,964</span> VLA papers
      </div>
    </AbsoluteFill>
  );
};
