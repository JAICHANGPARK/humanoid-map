import React from 'react';
import { FONT_MONO, PALETTE } from '../theme';

interface BrowserCard3DProps {
  src: string;
  addr: string;
  variant?: 'dark' | 'light';
  width?: number | string;
  height?: number | string;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  scale?: number;
  opacity?: number;
  sheenProgress?: number; // 0..1 sweeps diagonal highlight once across
  accentBorder?: string;
  imgScale?: number;
  imgObjectFit?: 'contain' | 'cover';
  style?: React.CSSProperties;
}

export const BrowserCard3D: React.FC<BrowserCard3DProps> = ({
  src,
  addr,
  variant = 'dark',
  width = '100%',
  height = '100%',
  rotateY = 0,
  rotateX = 0,
  rotateZ = 0,
  scale = 1,
  opacity = 1,
  sheenProgress,
  accentBorder,
  imgScale = 1,
  imgObjectFit = 'contain',
  style,
}) => {
  const isDark = variant === 'dark';
  const borderCol =
    accentBorder ?? (isDark ? 'rgba(148, 163, 184, 0.28)' : '#ccd6e3');
  const shadow = isDark
    ? '0 36px 88px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.05) inset'
    : '0 26px 64px rgba(15, 23, 42, 0.14), 0 6px 18px rgba(15, 23, 42, 0.06)';

  const sheenX =
    sheenProgress !== undefined ? -45 + sheenProgress * 190 : null;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 16,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background: isDark ? '#0e131d' : '#ffffff',
        border: `1.5px solid ${borderCol}`,
        boxShadow: shadow,
        opacity,
        transform: `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
        transformOrigin: 'center center',
        position: 'relative',
        ...style,
      }}
    >
      <div
        style={{
          height: 36,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 12,
          background: isDark ? '#182130' : '#f1f4f9',
          borderBottom: isDark
            ? '1px solid rgba(148, 163, 184, 0.16)'
            : '1px solid #dde3ec',
        }}
      >
        <div style={{ display: 'flex', gap: 7 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            padding: '3px 12px',
            borderRadius: 6,
            background: isDark ? 'rgba(9, 13, 22, 0.6)' : '#ffffff',
            color: isDark ? PALETTE.darkMuted : PALETTE.lightMuted,
            border: isDark ? '1px solid rgba(148,163,184,0.12)' : '1px solid #e2e8f0',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {addr}
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          flex: 1,
          overflow: 'hidden',
          background: isDark ? '#0d111a' : '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={src}
          alt={addr}
          style={{
            width: '100%',
            height: '100%',
            objectFit: imgObjectFit,
            objectPosition: 'center',
            display: 'block',
            transform: `scale(${imgScale})`,
          }}
        />
        {sheenX !== null && sheenProgress! > 0 && sheenProgress! < 1 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `linear-gradient(112deg, transparent ${sheenX - 18}%, rgba(255,255,255,0.20) ${sheenX}%, transparent ${sheenX + 18}%)`,
            }}
          />
        )}
      </div>
    </div>
  );
};
