import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';

interface DotMatrixBgProps {
  base?: string;
  glowBottom?: boolean;
  glowOpacity?: number;
  width?: number;
  height?: number;
  dotColor?: string;
  clusterSeed?: number;
  showDots?: boolean;
}

/**
 * Authentic @Monisburst #cleanwork sparse organic square pixel-dot-matrix backdrop.
 * Clusters of crisp 4x4 micro-squares drift/twinkle gently over an airy off-white canvas.
 */
export const DotMatrixBg: React.FC<DotMatrixBgProps> = ({
  base = '#f3f6fa',
  glowBottom = true,
  glowOpacity = 0.22,
  width = 1920,
  height = 1080,
  dotColor = '#c5cfde',
  clusterSeed = 7,
  showDots = true,
}) => {
  const frame = useCurrentFrame();

  const dots = useMemo(() => {
    if (!showDots) return [];
    const step = 16;
    const cols = Math.ceil(width / step);
    const rows = Math.ceil(height / step);
    const out: Array<{ x: number; y: number; o: number; phase: number }> = [];

    // Deterministic organic hash
    const hash = (a: number, b: number) => {
      const s = Math.sin(a * 12.9898 + b * 78.233 + clusterSeed * 31.7) * 43758.5453;
      return s - Math.floor(s);
    };

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Organic sparse cluster field (open breathing spaces + crisp micro-dot patches)
        const n1 = Math.sin(c * 0.14 + clusterSeed) * Math.cos(r * 0.17 - clusterSeed * 0.5);
        const n2 = Math.sin((c + r) * 0.08 + 1.4);
        const density = n1 * 0.55 + n2 * 0.45;
        const rnd = hash(c, r);
        if (density > 0.18 && rnd > 0.38) {
          out.push({
            x: c * step,
            y: r * step,
            o: 0.35 + rnd * 0.5,
            phase: rnd * Math.PI * 2,
          });
        }
      }
    }
    return out;
  }, [width, height, clusterSeed, showDots]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: base,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {showDots && (
        <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
          {dots.map((d, i) => {
            const twinkle = 0.78 + 0.22 * Math.sin(frame * 0.06 + d.phase);
            return (
              <rect
                key={i}
                x={d.x}
                y={d.y}
                width={4}
                height={4}
                fill={dotColor}
                opacity={d.o * twinkle}
              />
            );
          })}
        </svg>
      )}

      {glowBottom && (
        <div
          style={{
            position: 'absolute',
            left: '10%',
            right: '10%',
            bottom: -180,
            height: 440,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, rgba(74, 128, 245, ${glowOpacity}) 0%, rgba(147, 197, 253, ${glowOpacity * 0.4}) 42%, transparent 72%)`,
            filter: 'blur(26px)',
          }}
        />
      )}
    </div>
  );
};
