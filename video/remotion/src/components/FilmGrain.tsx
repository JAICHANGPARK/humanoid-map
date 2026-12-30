import React from 'react';
import { useCurrentFrame } from 'remotion';

export const FilmGrain: React.FC = () => {
  const frame = useCurrentFrame();
  // Step seed every 2 frames for subtle analog 15fps film-stock shimmer
  const seed = (Math.floor(frame / 2) % 12) + 1;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 110,
      }}
    >
      {/* Subtle animated SVG fractal noise film grain */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.045,
          mixBlendMode: 'overlay',
        }}
      >
        <filter id="hm-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hm-grain)" />
      </svg>

      {/* Soft cinematic edge vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 60%, rgba(4, 7, 13, 0.24) 100%)',
        }}
      />
    </div>
  );
};
