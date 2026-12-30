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

const CARDS = [
  {
    src: 'captures/opensource_view.png',
    addr: 'Open Source · GitHub GraphQL API',
    kicker: 'GITHUB VERIFIED',
    title: '286 Repositories',
    desc: 'Live stars & forks across simulators, whole-body control, VLA models, and datasets.',
    chips: ['Simulation', 'WBC & RL', 'VLA / AI'],
    accent: PALETTE.amberDeep,
    glow: '#f59e0b',
    baseX: 336,
  },
  {
    src: 'captures/capital_view.png',
    addr: 'Capital & Policy Tracker',
    kicker: 'FUNDING & STANDARDS',
    title: '101 Deals · 62 Policies',
    desc: 'Global VC rounds, M&A, IPOs, national roadmaps, and ISO safety regulations.',
    chips: ['VC & IPO', 'ISO 10218', '2021-2026'],
    accent: PALETTE.roseDeep,
    glow: '#f43f5e',
    baseX: 960,
  },
  {
    src: 'captures/news_view.png',
    addr: 'Global News · Verified RSS',
    kicker: 'SOURCE TRANSPARENT',
    title: '564 Stories · 195 Outlets',
    desc: 'Multi-lingual news feed with verified thumbnails, domain badges, and audited URLs.',
    chips: ['EN / KO / JA / DE', 'Audited URLs'],
    accent: PALETTE.blueDeep,
    glow: '#3b82f6',
    baseX: 1584,
  },
];

export const Scene06: React.FC<{ durationInFrames: number }> = ({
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

  // 3-beat focus choreography timed to narration
  const b1 = Math.round(durationInFrames * 0.34);
  const b2 = Math.round(durationInFrames * 0.66);
  const activeIdx = frame < b1 ? 0 : frame < b2 ? 1 : 2;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 20% 18%, rgba(245,158,11,0.08), transparent 40%), radial-gradient(circle at 50% 82%, rgba(244,63,94,0.07), transparent 42%), radial-gradient(circle at 84% 22%, rgba(59,130,246,0.08), transparent 42%), linear-gradient(160deg, #f8fafc 0%, #eef2f7 100%)',
        fontFamily: FONT_SANS,
        opacity: enterP * exitOp,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '48px 68px 0',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(15,118,110,0.09)',
            border: '1px solid rgba(15,118,110,0.24)',
            color: PALETTE.tealDeep,
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.1em',
          }}
        >
          FULL ECOSYSTEM COVERAGE · 3-BEAT SPOTLIGHT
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
          Open Source, Capital, Policy &amp; Global News
        </h2>
      </div>

      {/* 3D Spotlight Bento Stage */}
      <div
        style={{
          position: 'relative',
          width: 1920,
          height: 690,
          marginTop: 22,
        }}
      >
        {CARDS.map((card, idx) => {
          const isActive = idx === activeIdx;
          const focusSpring = spring({
            frame:
              idx === 0
                ? frame
                : idx === 1
                  ? frame - b1
                  : frame - b2,
            fps,
            config: { damping: 16, stiffness: 130, mass: 0.9 },
          });

          // Interpolate smoothly toward active foreground vs recessed angled background
          const scale = isActive
            ? 0.94 + 0.14 * focusSpring
            : 0.89;
          const rotY = isActive ? 0 : idx < activeIdx ? 8 : -8;
          const yLift = isActive ? -14 * focusSpring : 18;
          const blurPx = isActive ? 0 : 1.7;
          const cardOp = isActive ? 1 : 0.78;
          const zIndex = isActive ? 40 : 15 + idx;

          // Center active card slightly inward for cinematic spotlight framing
          const shiftX =
            idx === 0
              ? isActive
                ? 56
                : 0
              : idx === 2
                ? isActive
                  ? -56
                  : 0
                : 0;

          const cardW = 582;
          const left = card.baseX - cardW / 2 + shiftX;

          const entryP = spring({
            frame: frame - idx * 6,
            fps,
            config: SPRING_SNAPPY,
          });

          return (
            <div
              key={card.title}
              style={{
                position: 'absolute',
                left,
                top: 24 + yLift + (1 - entryP) * 44,
                width: cardW,
                zIndex,
                opacity: cardOp * entryP,
                filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                transform: `perspective(1600px) rotateY(${rotY}deg) scale(${scale})`,
                transformOrigin: 'center center',
              }}
            >
              <BrowserCard3D
                src={staticFile(card.src)}
                addr={card.addr}
                variant="light"
                height={386}
                accentBorder={isActive ? card.glow : '#cbd5e1'}
                sheenProgress={
                  isActive
                    ? interpolate(
                        idx === 0 ? frame : idx === 1 ? frame - b1 : frame - b2,
                        [6, 48],
                        [0, 1],
                        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                      )
                    : undefined
                }
                style={{
                  boxShadow: isActive
                    ? `0 32px 72px rgba(15,23,42,0.18), 0 0 0 2px ${card.glow}66`
                    : '0 16px 34px rgba(15,23,42,0.10)',
                }}
              />

              <div
                style={{
                  marginTop: 14,
                  background: '#ffffff',
                  borderRadius: 16,
                  border: `1.5px solid ${isActive ? card.glow : '#d5dde8'}`,
                  padding: '18px 22px',
                  boxShadow: isActive
                    ? `0 18px 40px rgba(15,23,42,0.12), 0 0 24px ${card.glow}1f`
                    : '0 8px 20px rgba(15,23,42,0.06)',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12.5,
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: card.accent,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>{card.kicker}</span>
                  {isActive && (
                    <span
                      style={{
                        padding: '2px 9px',
                        borderRadius: 999,
                        background: `${card.glow}22`,
                        color: card.accent,
                        fontSize: 11,
                      }}
                    >
                      ACTIVE
                    </span>
                  )}
                </div>
                <div
                  style={{
                    marginTop: 5,
                    fontSize: 32,
                    fontWeight: 850,
                    color: '#0f172a',
                    letterSpacing: '-0.025em',
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 15.5,
                    lineHeight: 1.38,
                    color: '#475569',
                  }}
                >
                  {card.desc}
                </div>
                <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {card.chips.map((ch) => (
                    <span
                      key={ch}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 12.5,
                        fontWeight: 700,
                        background: isActive ? `${card.glow}18` : '#f1f5f9',
                        color: isActive ? card.accent : '#334155',
                        border: `1px solid ${isActive ? `${card.glow}44` : '#e2e8f0'}`,
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <SpringCursor
        rippleColor={CARDS[activeIdx].glow}
        waypoints={[
          { frame: 8, x: 392, y: 400, click: true },
          { frame: b1, x: 960, y: 400, click: true },
          { frame: b2, x: 1528, y: 400, click: true },
          { frame: durationInFrames - 18, x: 1560, y: 480 },
        ]}
      />
    </AbsoluteFill>
  );
};
