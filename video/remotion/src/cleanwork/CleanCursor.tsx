import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface CleanWaypoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

interface CleanCursorProps {
  waypoints: CleanWaypoint[];
  color?: string;
  size?: number;
  showFrameBox?: boolean;
}

export const CleanCursor: React.FC<CleanCursorProps> = ({
  waypoints,
  color = '#111111',
  size = 40,
  showFrameBox = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (waypoints.length === 0) return null;
  const f0 = waypoints[0].frame;
  const fLast = waypoints[waypoints.length - 1].frame;
  const fade =
    interpolate(frame, [f0 - 8, f0 + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [fLast + 18, fLast + 32], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (fade <= 0.01) return null;

  let x = waypoints[0].x;
  let y = waypoints[0].y;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      x = a.x + (b.x - a.x) * t;
      y = a.y + (b.y - a.y) * t;
      break;
    }
    if (frame > b.frame) {
      x = b.x;
      y = b.y;
    }
  }

  let scale = 1;
  for (const wp of waypoints) {
    if (!wp.click) continue;
    const df = frame - wp.frame;
    if (df >= -2 && df <= 12) {
      const sp = spring({ frame: Math.max(0, df + 2), fps, config: { damping: 14, stiffness: 300, mass: 0.45 } });
      scale = df < 3 ? 1 - 0.14 * Math.min(1, (df + 2) / 3) : 0.86 + 0.14 * sp;
    }
  }

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 90, opacity: fade }}>
      {showFrameBox && (
        <div
          style={{
            position: 'absolute',
            left: x - 28,
            top: y - 18,
            width: 82,
            height: 82,
            border: '1.5px solid rgba(148,163,184,0.48)',
            transform: 'rotate(-8deg)',
            background: 'rgba(255,255,255,0.22)',
          }}
        />
      )}

      {waypoints.map((wp, idx) => {
        if (!wp.click) return null;
        const df = frame - wp.frame;
        if (df < 0 || df > 20) return null;
        const p = df / 20;
        const r = 6 + 34 * (1 - Math.pow(1 - p, 3));
        return (
          <svg
            key={idx}
            width={100}
            height={100}
            viewBox="-50 -50 100 100"
            style={{ position: 'absolute', left: wp.x - 50, top: wp.y - 50 }}
          >
            <circle cx={0} cy={0} r={r} fill="none" stroke="#4A80F5" strokeWidth={2} opacity={(1 - p) * 0.72} />
          </svg>
        );
      })}

      <svg
        width={size}
        height={size * 1.18}
        viewBox="0 0 28 33"
        style={{
          position: 'absolute',
          left: x - 3,
          top: y - 2,
          transform: `scale(${scale})`,
          transformOrigin: '3px 2px',
          filter: 'drop-shadow(0 8px 18px rgba(15, 23, 42, 0.22))',
        }}
      >
        <path
          d="M2.5 2 L2.5 26.5 L8.6 21.1 L13.4 30.8 L17.3 28.8 L12.6 19.3 L21.2 19.3 Z"
          fill={color}
          stroke="#ffffff"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
