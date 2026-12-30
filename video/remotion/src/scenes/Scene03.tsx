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
import { easeOutCubic, FONT_MONO, FONT_SANS, SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

const YIELDS = [
  { label: 'SCIENCE', value: '2,959', sub: 'Papers', color: '#38bdf8', bars: [25, 32, 38, 48, 66, 98] },
  { label: 'PRODUCTION', value: '145', sub: 'Platforms', color: '#fb923c', bars: [35, 42, 55, 68, 82, 95] },
  { label: 'CAPITAL', value: '101', sub: 'Deals', color: '#fbbf24', bars: [20, 34, 40, 62, 88, 92] },
  { label: 'POLICY', value: '62', sub: 'Standards', color: '#c084fc', bars: [28, 36, 48, 60, 74, 86] },
];

export const Scene03: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Geometric iris/hexagonal wipe reveal entering Scene 3
  const wipeP = easeOutCubic(frame / 22);
  const clipRadius = interpolate(wipeP, [0, 1], [6, 130]);
  const exitOp = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames + 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const imgZoom = interpolate(frame, [0, durationInFrames], [1.0, 1.032]);
  const rotX = interpolate(frame, [0, 36], [5, 0.5], {
    extrapolateRight: 'clamp',
  });
  const sheenP = interpolate(frame, [20, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 10%, rgba(56,189,248,0.18), transparent 46%), linear-gradient(160deg, #070d18 0%, #0d1729 55%, #070c14 100%)',
        fontFamily: FONT_SANS,
        clipPath: `polygon(${50 - clipRadius * 0.55}% 0%, ${50 + clipRadius * 0.55}% 0%, ${50 + clipRadius}% 50%, ${50 + clipRadius * 0.55}% 100%, ${50 - clipRadius * 0.55}% 100%, ${50 - clipRadius}% 50%)`,
        opacity: exitOp,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '44px 68px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(251,191,36,0.14)',
                border: '1px solid rgba(251,191,36,0.36)',
                color: '#fcd34d',
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              DUAL MAP MODE · 4X STRATEGY
            </div>
            <h2
              style={{
                marginTop: 10,
                fontSize: 50,
                fontWeight: 850,
                letterSpacing: '-0.03em',
                color: '#f8fafc',
                lineHeight: 1.05,
              }}
            >
              Civilization-Style Hex World Map
            </h2>
          </div>

          {/* 4 Animated Yield HUD Modules with mini sparklines */}
          <div style={{ display: 'flex', gap: 14, paddingRight: 16 }}>
            {YIELDS.map((y, idx) => {
              const p = spring({
                frame: frame - (14 + idx * 5),
                fps,
                config: SPRING_BOUNCY,
              });
              return (
                <div
                  key={y.label}
                  style={{
                    minWidth: 166,
                    padding: '12px 16px',
                    borderRadius: 13,
                    background: 'rgba(13, 21, 36, 0.88)',
                    border: `1.5px solid ${y.color}55`,
                    boxShadow: `0 12px 28px rgba(0,0,0,0.35), 0 0 18px ${y.color}18`,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 20}px) scale(${0.9 + p * 0.1})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 11.5,
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      color: y.color,
                    }}
                  >
                    {y.label}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      marginTop: 4,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 28,
                        fontWeight: 850,
                        color: '#f8fafc',
                        lineHeight: 1,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {y.value}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 24 }}>
                      {y.bars.map((bh, bi) => {
                        const bp = spring({
                          frame: frame - (20 + idx * 4 + bi * 2),
                          fps,
                          config: SPRING_SNAPPY,
                        });
                        return (
                          <span
                            key={bi}
                            style={{
                              width: 4,
                              height: Math.max(3, (bh / 100) * 24 * bp),
                              borderRadius: 2,
                              background: y.color,
                              opacity: 0.45 + (bi / y.bars.length) * 0.55,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <BrowserCard3D
          src={staticFile('captures/civ_hex.png')}
          addr="jaichangpark.github.io/humanoid-map/?view=civ · Turn 2026"
          variant="dark"
          height={702}
          rotateX={rotX}
          imgScale={imgZoom}
          sheenProgress={sheenP}
          accentBorder="rgba(251,191,36,0.34)"
        />
      </div>
    </AbsoluteFill>
  );
};
