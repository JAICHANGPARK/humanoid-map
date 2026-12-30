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
import { easeOutCubic, FONT_MONO, FONT_SANS, PALETTE, SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

const BOM_SEGMENTS = [
  { label: 'Actuators & Screws', pct: 55, color: PALETTE.blueDeep },
  { label: 'Dexterous Hands', pct: 18, color: PALETTE.tealDeep },
  { label: 'Compute & Battery', pct: 17, color: PALETTE.orangeDeep },
  { label: 'Structure & Assembly', pct: 10, color: '#64748b' },
];

export const Scene05: React.FC<{ durationInFrames: number }> = ({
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

  const sweepP = easeOutCubic((frame - 12) / 55);
  const r = 64;
  const circ = 2 * Math.PI * r;
  let cumPct = 0;

  const cardRotY = interpolate(frame, [0, 46], [-9, -2], {
    extrapolateRight: 'clamp',
  });
  const sheenP = interpolate(frame, [26, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeHighlight = frame >= 150 ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 16% 20%, rgba(194,65,12,0.08), transparent 44%), radial-gradient(circle at 86% 80%, rgba(29,78,216,0.06), transparent 44%), linear-gradient(160deg, #f8fafc 0%, #eef2f7 100%)',
        fontFamily: FONT_SANS,
        opacity: enterP * exitOp,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(15,23,42,0.085) 1.2px, transparent 1.2px)',
          backgroundSize: '36px 36px',
          backgroundPosition: `${-frame * 0.2}px ${frame * 0.15}px`,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '44px 68px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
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
              background: 'rgba(194,65,12,0.09)',
              border: '1px solid rgba(194,65,12,0.24)',
              color: PALETTE.orangeDeep,
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            HARDWARE &amp; TIER-1 SUPPLY CHAIN
          </div>
          <h2
            style={{
              marginTop: 10,
              fontSize: 48,
              fontWeight: 850,
              letterSpacing: '-0.03em',
              color: '#0f172a',
              lineHeight: 1.06,
            }}
          >
            145 Humanoids &amp; Live BOM Cost Breakdown
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '800px 1fr',
            gap: 28,
            height: 700,
          }}
        >
          {/* Left: Cutaway visual + animated multi-segment radial BOM donut */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 18,
                border: '1.5px solid #d5dde8',
                boxShadow: '0 22px 54px rgba(15,23,42,0.09)',
                padding: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                transform: `scale(${0.96 + enterP * 0.04})`,
              }}
            >
              <img
                src={staticFile('captures/01_humanoid_bom_cutaway.png')}
                alt="Humanoid BOM Cutaway"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  transform: `scale(${interpolate(frame, [0, durationInFrames], [1.0, 1.035])})`,
                }}
              />
            </div>

            {/* Live animated SVG Donut Chart Card */}
            <div
              style={{
                height: 204,
                background: '#ffffff',
                borderRadius: 18,
                border: '1.5px solid #d5dde8',
                boxShadow: '0 14px 34px rgba(15,23,42,0.07)',
                padding: '16px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 30,
              }}
            >
              <div style={{ position: 'relative', width: 166, height: 166, flexShrink: 0 }}>
                <svg width={166} height={166} viewBox="0 0 166 166" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx={83} cy={83} r={r} fill="none" stroke="#e2e8f0" strokeWidth={22} />
                  {BOM_SEGMENTS.map((seg, idx) => {
                    const segFrac = seg.pct / 100;
                    const startFrac = cumPct;
                    cumPct += segFrac;
                    const drawLen = circ * segFrac * sweepP;
                    const dashOffset = -circ * startFrac * sweepP;
                    const isHi = idx === activeHighlight;
                    return (
                      <circle
                        key={seg.label}
                        cx={83}
                        cy={83}
                        r={r}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isHi ? 27 : 22}
                        strokeDasharray={`${drawLen} ${circ}`}
                        strokeDashoffset={dashOffset}
                      />
                    );
                  })}
                </svg>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 28, fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>
                    73%
                  </span>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b', marginTop: 3 }}>
                    MOTION &amp; HANDS
                  </span>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                }}
              >
                {BOM_SEGMENTS.map((seg, idx) => {
                  const sp = spring({ frame: frame - (16 + idx * 6), fps, config: SPRING_BOUNCY });
                  const isHi = idx === activeHighlight;
                  return (
                    <div
                      key={seg.label}
                      style={{
                        padding: '10px 14px',
                        borderRadius: 12,
                        background: isHi ? `${seg.color}12` : '#f8fafc',
                        border: `1.5px solid ${isHi ? seg.color : '#e2e8f0'}`,
                        opacity: sp,
                        transform: `translateY(${(1 - sp) * 14}px) scale(${isHi ? 1.03 : 1})`,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: seg.color,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 22,
                            fontWeight: 850,
                            color: seg.color,
                          }}
                        >
                          {Math.round(seg.pct * sweepP)}%
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontSize: 13.5,
                          fontWeight: 700,
                          color: '#334155',
                        }}
                      >
                        {seg.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: 3D tilted live Robots app */}
          <BrowserCard3D
            src={staticFile('captures/robots_view.png')}
            addr="Robots Catalog · 145 Platforms · 91 Suppliers"
            variant="light"
            height="100%"
            rotateY={cardRotY}
            sheenProgress={sheenP}
          />
        </div>
      </div>

      <SpringCursor
        rippleColor={PALETTE.blueDeep}
        waypoints={[
          { frame: 48, x: 520, y: 420 },
          { frame: 92, x: 405, y: 740, click: true },
          { frame: 152, x: 645, y: 740, click: true },
          { frame: 220, x: 1260, y: 470 },
        ]}
      />
    </AbsoluteFill>
  );
};
