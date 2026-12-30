import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SpringCursor } from '../components/SpringCursor';
import { FONT_MONO, FONT_SANS, SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

export const Scene08: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({ frame, fps, config: SPRING_SNAPPY });
  const titleP = spring({ frame: frame - 8, fps, config: SPRING_SNAPPY });
  const btnP = spring({ frame: frame - 24, fps, config: SPRING_BOUNCY });
  const repoP = spring({ frame: frame - 34, fps, config: SPRING_SNAPPY });

  // Diagonal highlight sheen sweeping repeatedly across CTA pill
  const sheenPos = interpolate((frame - 40) % 90, [0, 50], [-40, 145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Converging orbital ring radii
  const ringScale = interpolate(frame, [0, 48, durationInFrames], [1.45, 1.0, 0.94], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 44%, rgba(59,130,246,0.24), transparent 48%), radial-gradient(circle at 50% 62%, rgba(20,184,166,0.16), transparent 52%), linear-gradient(155deg, #060911 0%, #0d1525 55%, #070b13 100%)',
        fontFamily: FONT_SANS,
        opacity: enterP * fadeOut,
        overflow: 'hidden',
      }}
    >
      {/* Converging orbital rings */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        <g transform={`translate(960, 468) scale(${ringScale}) rotate(${frame * 0.12})`}>
          <ellipse
            rx={520}
            ry={190}
            fill="none"
            stroke="rgba(96,165,250,0.34)"
            strokeWidth={1.8}
            strokeDasharray="12 10"
            strokeDashoffset={-frame * 1.4}
          />
          <ellipse
            rx={680}
            ry={275}
            fill="none"
            stroke="rgba(45,212,191,0.24)"
            strokeWidth={1.5}
            transform="rotate(28)"
          />
          <ellipse
            rx={820}
            ry={360}
            fill="none"
            stroke="rgba(251,146,60,0.16)"
            strokeWidth={1.4}
            transform="rotate(-18)"
          />
        </g>
      </svg>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: 920,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 20px',
            borderRadius: 999,
            background: 'rgba(20,184,166,0.14)',
            border: '1px solid rgba(45,212,191,0.38)',
            color: '#5eead4',
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.16em',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#2dd4bf',
              boxShadow: '0 0 12px #2dd4bf',
            }}
          />
          OPEN SOURCE · LIVE ON GITHUB PAGES
        </div>

        <div style={{ overflow: 'hidden', marginTop: 24, paddingBottom: 10 }}>
          <h2
            style={{
              fontSize: 98,
              fontWeight: 900,
              letterSpacing: '-0.045em',
              lineHeight: 1.0,
              background: 'linear-gradient(125deg, #ffffff 0%, #bfdbfe 46%, #5eead4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              transform: `translateY(${(1 - titleP) * 115}%)`,
              margin: 0,
            }}
          >
            Global Humanoid Map
          </h2>
        </div>

        <p
          style={{
            marginTop: 18,
            maxWidth: 760,
            fontSize: 25,
            color: '#b4c3d8',
            lineHeight: 1.4,
            opacity: titleP,
          }}
        >
          Explore the global ecosystem of embodied AI, updated transparently with verified open data.
        </p>

        {/* Glowing URL CTA pill with animated diagonal light sheen */}
        <div
          style={{
            marginTop: 40,
            position: 'relative',
            overflow: 'hidden',
            padding: '22px 46px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #2563eb 0%, #0d9488 100%)',
            color: '#ffffff',
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: '-0.01em',
            boxShadow:
              '0 24px 64px rgba(37,99,235,0.48), 0 0 0 1.5px rgba(255,255,255,0.22) inset',
            opacity: btnP,
            transform: `scale(${0.86 + btnP * 0.14})`,
          }}
        >
          <span>jaichangpark.github.io/humanoid-map</span>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `linear-gradient(112deg, transparent ${sheenPos - 18}%, rgba(255,255,255,0.34) ${sheenPos}%, transparent ${sheenPos + 18}%)`,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 22,
            padding: '12px 28px',
            borderRadius: 999,
            background: 'rgba(15, 23, 42, 0.84)',
            border: '1px solid rgba(148,163,184,0.28)',
            color: '#cbd5e1',
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 600,
            opacity: repoP,
            transform: `translateY(${(1 - repoP) * 16}px)`,
          }}
        >
          github.com/JAICHANGPARK/humanoid-map
        </div>

        <div
          style={{
            marginTop: 38,
            display: 'flex',
            gap: 20,
            fontFamily: FONT_MONO,
            fontSize: 15.5,
            fontWeight: 700,
            letterSpacing: '0.09em',
            color: '#7dd3fc',
            opacity: repoP,
          }}
        >
          <span>OPEN DATA</span>
          <span>·</span>
          <span>5,089 RECORDS</span>
          <span>·</span>
          <span>30 LANGUAGES</span>
          <span>·</span>
          <span>EXPLORE LIVE</span>
        </div>
      </div>

      <SpringCursor
        rippleColor="#5eead4"
        waypoints={[
          { frame: 44, x: 1260, y: 740 },
          { frame: 78, x: 980, y: 584, click: true },
          { frame: 130, x: 980, y: 584 },
        ]}
      />
    </AbsoluteFill>
  );
};
