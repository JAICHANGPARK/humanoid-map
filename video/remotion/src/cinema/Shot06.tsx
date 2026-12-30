import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_BOUNCY } from '../theme';

const MONTAGE_BEATS = [
  {
    from: 0,
    to: 45,
    src: 'captures/opensource_view.png',
    big: '286',
    label: 'OPEN SOURCE REPOS',
    accent: '#fbbf24',
    bg: '#0e0b05',
    rotY: -16,
    panStart: 90,
    panEnd: -90,
  },
  {
    from: 45,
    to: 90,
    src: 'captures/capital_view.png',
    big: '101',
    label: 'DEALS & 62 POLICIES',
    accent: '#fb7185',
    bg: '#11060b',
    rotY: 16,
    panStart: -90,
    panEnd: 90,
  },
  {
    from: 90,
    to: 135,
    src: 'captures/news_view.png',
    big: '564',
    label: 'GLOBAL NEWS STORIES',
    accent: '#38bdf8',
    bg: '#050c16',
    rotY: -14,
    panStart: 100,
    panEnd: -80,
  },
];

const STROBE_SCRIPTS = ['EN', '한국어', '日本語', '中文', 'العربية'];

export const Shot06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat4 = frame >= 135;

  if (!isBeat4) {
    const b = MONTAGE_BEATS.find((m) => frame >= m.from && frame < m.to) ?? MONTAGE_BEATS[2];
    const lf = frame - b.from;
    const dur = b.to - b.from;

    // Fast whip-pan entry (ease-out) and exit (ease-in)
    const whipIn = interpolate(lf, [0, 9], [1, 0], {
      easing: Easing.out(Easing.exp),
      extrapolateRight: 'clamp',
    });
    const whipOut = interpolate(lf, [dur - 6, dur], [0, 1], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const dir = b.rotY < 0 ? 1 : -1;
    const slideX = whipIn * 680 * dir - whipOut * 680 * dir;
    const panX = interpolate(lf, [0, dur], [b.panStart, b.panEnd]);
    const bigP = spring({ frame: lf - 2, fps, config: SPRING_BOUNCY });

    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, ${b.accent}22, ${b.bg} 70%)`,
          fontFamily: FONT_SANS,
          overflow: 'hidden',
        }}
      >
        {/* Full-bleed angled 3D macro UI sweep (NO browser window chrome!) */}
        <div
          style={{
            position: 'absolute',
            inset: -120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1150px',
            transform: `translateX(${slideX}px)`,
          }}
        >
          <img
            src={staticFile(b.src)}
            alt={b.label}
            style={{
              width: 1920,
              height: 1147,
              objectFit: 'cover',
              transform: `rotateY(${b.rotY}deg) rotateX(6deg) scale(1.24) translateX(${panX}px)`,
              filter: 'brightness(0.56) contrast(1.18) saturate(1.12)',
              boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
            }}
          />
        </div>

        {/* Contrast gradient veil for giant kinetic numbers */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(180deg, rgba(4,7,14,0.45) 0%, rgba(4,7,14,0.18) 50%, rgba(4,7,14,0.78) 100%)`,
          }}
        />

        {/* Monumental bleeding kinetic number + label */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            transform: `scale(${0.86 + 0.14 * bigP}) translateX(${slideX * 0.35}px)`,
          }}
        >
          <div
            style={{
              fontSize: 310,
              fontWeight: 950,
              letterSpacing: '-0.06em',
              lineHeight: 0.84,
              color: b.accent,
              textShadow: `0 20px 70px rgba(0,0,0,0.78), 0 0 60px ${b.accent}66`,
            }}
          >
            {b.big}
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_MONO,
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: '0.26em',
              color: '#f8fafc',
              textShadow: '0 6px 24px rgba(0,0,0,0.9)',
            }}
          >
            {b.label}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat 4 (f135..192): Script strobe -> 3D horizontal mirror flip into Arabic RTL!
  const lf = frame - 135;
  const strobeDone = lf >= 25;
  const scriptIdx = Math.min(STROBE_SCRIPTS.length - 1, Math.floor(lf / 5));
  const flipP = interpolate(lf, [25, 42], [180, 0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flipOp = interpolate(lf, [25, 31], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(lf, [49, 57], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 50%, #102448 0%, #050a14 70%)',
        fontFamily: FONT_SANS,
        opacity: exitOp,
        overflow: 'hidden',
      }}
    >
      {!strobeDone ? (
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
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.28em',
              color: '#38bdf8',
              marginBottom: 16,
            }}
          >
            30 LANGUAGES
          </div>
          <div
            style={{
              fontSize: 210,
              fontWeight: 950,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              textShadow: '0 0 60px rgba(56,189,248,0.65)',
            }}
          >
            {STROBE_SCRIPTS[scriptIdx]}
          </div>
        </div>
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            perspective: '1200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: -80,
              opacity: flipOp,
              transform: `rotateY(${flipP}deg) scale(1.18)`,
              backfaceVisibility: 'hidden',
            }}
          >
            <img
              src={staticFile('captures/locale_ar_rtl.png')}
              alt="Arabic RTL Mirror Layout"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.36) contrast(1.26) saturate(1.18)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(14,165,233,0.18) 0%, rgba(3,7,18,0.68) 100%)',
              }}
            />
          </div>
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              textAlign: 'center',
              opacity: flipOp,
              transform: `scale(${0.86 + flipOp * 0.14})`,
            }}
          >
            <div
              style={{
                fontSize: 240,
                fontWeight: 950,
                letterSpacing: '-0.04em',
                color: '#38bdf8',
                lineHeight: 0.88,
                textShadow: '0 16px 60px rgba(0,0,0,0.8), 0 0 60px rgba(56,189,248,0.6)',
              }}
            >
              RTL
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT_MONO,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: '0.28em',
                color: '#f8fafc',
              }}
            >
              30 LANGUAGES · FULL MIRROR
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
