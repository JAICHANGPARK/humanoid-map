import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrowserCard3D } from '../components/BrowserCard3D';
import { SpringCursor } from '../components/SpringCursor';
import { FONT_MONO, FONT_SANS, PALETTE, SPRING_SNAPPY } from '../theme';

const LAYERS = [
  { name: 'Labs & Universities', count: 600, max: 600, color: '#2dd4bf' },
  { name: 'Open Source Repos', count: 286, max: 600, color: '#fbbf24' },
  { name: 'Humanoid Robots', count: 145, max: 600, color: '#fb923c' },
  { name: 'Funding Rounds', count: 101, max: 600, color: '#fb7185' },
  { name: 'Countries', count: 92, max: 600, color: '#60a5fa' },
  { name: 'Supply Chain', count: 91, max: 600, color: '#38bdf8' },
  { name: 'Policies & ISO', count: 62, max: 600, color: '#818cf8' },
];

export const Scene02: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({ frame, fps, config: SPRING_SNAPPY });
  const exitOp = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames + 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Rotate smoothly through all 36 live WebGL MapLibre globe frames
  const globeIdx = Math.min(
    35,
    Math.max(0, Math.floor((frame / Math.max(1, durationInFrames)) * 36)),
  );
  const globeSrc = staticFile(
    `captures/globe_dark_${String(globeIdx).padStart(2, '0')}.png`,
  );

  const cardRotY = interpolate(frame, [0, 45, durationInFrames], [11, 2.5, 0.5], {
    extrapolateRight: 'clamp',
  });
  const cardRotX = interpolate(frame, [0, 45], [4, 0.8], {
    extrapolateRight: 'clamp',
  });
  const sheenP = interpolate(frame, [18, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Live HUD longitude readout synced to globe rotation
  const lonDeg = Math.round(interpolate(globeIdx, [0, 35], [122, -18]));

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 18% 24%, rgba(59,130,246,0.16), transparent 44%), radial-gradient(circle at 86% 78%, rgba(20,184,166,0.14), transparent 42%), linear-gradient(155deg, #090d16 0%, #0e1523 55%, #090e17 100%)',
        fontFamily: FONT_SANS,
        opacity: enterP * exitOp,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '54px 68px 0',
          display: 'grid',
          gridTemplateColumns: '1220px 1fr',
          gap: 44,
          alignItems: 'center',
        }}
      >
        {/* Left: 3D tilted rotating globe frame with HUD corner brackets */}
        <div
          style={{
            position: 'relative',
            transform: `translateX(${(1 - enterP) * -48}px)`,
          }}
        >
          <BrowserCard3D
            src={globeSrc}
            addr="jaichangpark.github.io/humanoid-map · MapLibre 3D Globe"
            variant="dark"
            height={780}
            rotateY={cardRotY}
            rotateX={cardRotX}
            sheenProgress={sheenP}
            accentBorder="rgba(96,165,250,0.34)"
            imgScale={1.015}
          />
          {/* Corner HUD telemetry pill */}
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              right: 22,
              padding: '8px 14px',
              borderRadius: 10,
              background: 'rgba(9,13,22,0.86)',
              border: '1px solid rgba(56,189,248,0.40)',
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              color: PALETTE.cyan,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 8px #22c55e',
              }}
            />
            <span>
              LIVE WEBGL · LON {lonDeg >= 0 ? `${lonDeg}°E` : `${Math.abs(lonDeg)}°W`}
            </span>
          </div>
        </div>

        {/* Right: Animated proportional horizontal bar stack for 7 layers */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 999,
              background: 'rgba(56,189,248,0.12)',
              border: '1px solid rgba(56,189,248,0.30)',
              color: '#7dd3fc',
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            3D INTERACTIVE ATLAS
          </div>

          <h2
            style={{
              marginTop: 16,
              fontSize: 50,
              fontWeight: 850,
              letterSpacing: '-0.03em',
              lineHeight: 1.06,
              color: '#f8fafc',
            }}
          >
            7 Live Layers.
            <br />
            1,377 Map Pins.
          </h2>
          <p
            style={{
              marginTop: 12,
              fontSize: 19,
              lineHeight: 1.4,
              color: PALETTE.darkMuted,
            }}
          >
            Real-time choropleth shading and city hubs across 92 nations.
          </p>

          <div
            style={{
              marginTop: 26,
              display: 'flex',
              flexDirection: 'column',
              gap: 13,
            }}
          >
            {LAYERS.map((layer, idx) => {
              const p = spring({
                frame: frame - (14 + idx * 7),
                fps,
                config: SPRING_SNAPPY,
              });
              const pct = (layer.count / layer.max) * 100 * p;
              return (
                <div
                  key={layer.name}
                  style={{
                    padding: '12px 18px',
                    borderRadius: 13,
                    background: 'rgba(17, 24, 39, 0.86)',
                    border: '1px solid rgba(148,163,184,0.20)',
                    opacity: p,
                    transform: `translateX(${(1 - p) * 44}px)`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 11,
                        fontSize: 17.5,
                        fontWeight: 650,
                        color: '#edf2f7',
                      }}
                    >
                      <span
                        style={{
                          width: 11,
                          height: 11,
                          borderRadius: '50%',
                          background: layer.color,
                          boxShadow: `0 0 10px ${layer.color}`,
                        }}
                      />
                      {layer.name}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 20,
                        fontWeight: 800,
                        color: layer.color,
                      }}
                    >
                      {Math.round(layer.count * p)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 6,
                      borderRadius: 999,
                      background: 'rgba(148,163,184,0.14)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${layer.color}99, ${layer.color})`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <SpringCursor
        rippleColor="#2dd4bf"
        waypoints={[
          { frame: 40, x: 760, y: 420 },
          { frame: 76, x: 1470, y: 392, click: true },
          { frame: 132, x: 1470, y: 540, click: true },
          { frame: 205, x: 960, y: 470 },
        ]}
      />
    </AbsoluteFill>
  );
};
