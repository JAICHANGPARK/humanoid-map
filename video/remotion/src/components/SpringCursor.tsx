import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_BOUNCY } from '../theme';

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

interface SpringCursorProps {
  waypoints: CursorWaypoint[];
  rippleColor?: string;
  size?: number;
}

export const SpringCursor: React.FC<SpringCursorProps> = ({
  waypoints,
  rippleColor = '#38bdf8',
  size = 34,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (waypoints.length === 0) return null;

  const firstF = waypoints[0].frame;
  const lastF = waypoints[waypoints.length - 1].frame;
  const fadeIn = interpolate(frame, [firstF - 8, firstF + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [lastF + 18, lastF + 36], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = fadeIn * fadeOut;
  if (opacity <= 0.01) return null;

  // Compute smooth eased position between adjacent waypoints
  let x = waypoints[0].x;
  let y = waypoints[0].y;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const span = Math.max(1, b.frame - a.frame);
      const t = interpolate(frame, [a.frame, a.frame + span], [0, 1], {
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

  // Click depress scale (1 -> 0.84 -> 1)
  let clickScale = 1;
  for (const wp of waypoints) {
    if (!wp.click) continue;
    const df = frame - wp.frame;
    if (df >= -2 && df <= 12) {
      const press = spring({
        frame: Math.max(0, df + 2),
        fps,
        config: { damping: 14, stiffness: 320, mass: 0.4 },
      });
      clickScale = df < 3 ? 1 - 0.16 * Math.min(1, (df + 2) / 4) : 0.84 + 0.16 * press;
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 85,
        opacity,
      }}
    >
      {/* Translucent click ripple rings */}
      {waypoints.map((wp, idx) => {
        if (!wp.click) return null;
        const df = frame - wp.frame;
        if (df < 0 || df > 26) return null;
        const p = df / 26;
        const r = 6 + 44 * (1 - Math.pow(1 - p, 3));
        const rOp = (1 - p) * 0.82;
        const r2 = 4 + 28 * spring({ frame: df, fps, config: SPRING_BOUNCY });
        return (
          <svg
            key={idx}
            width={140}
            height={140}
            viewBox="-70 -70 140 140"
            style={{
              position: 'absolute',
              left: wp.x - 70,
              top: wp.y - 70,
              overflow: 'visible',
            }}
          >
            <circle
              cx={0}
              cy={0}
              r={r}
              fill={rippleColor}
              fillOpacity={rOp * 0.18}
              stroke={rippleColor}
              strokeWidth={2.5}
              strokeOpacity={rOp}
            />
            <circle
              cx={0}
              cy={0}
              r={Math.min(r2, 42)}
              fill="none"
              stroke="#ffffff"
              strokeWidth={1.6}
              strokeOpacity={rOp * 0.75}
            />
          </svg>
        );
      })}

      {/* Crisp macOS-style vector pointer */}
      <svg
        width={size}
        height={size * 1.18}
        viewBox="0 0 28 33"
        style={{
          position: 'absolute',
          left: x - 3,
          top: y - 2,
          transform: `scale(${clickScale})`,
          transformOrigin: '3px 2px',
          filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.42))',
        }}
      >
        <path
          d="M2.5 2 L2.5 26.5 L8.6 21.1 L13.4 30.8 L17.3 28.8 L12.6 19.3 L21.2 19.3 Z"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
