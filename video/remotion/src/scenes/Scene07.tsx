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
import { FONT_MONO, FONT_SANS, SPRING_BOUNCY, SPRING_SNAPPY } from '../theme';

const SCRIPTS = [
  { text: 'Humanoid Map', lang: 'EN' },
  { text: '휴머노이드 맵', lang: 'KO' },
  { text: 'ヒューマノイドマップ', lang: 'JA' },
  { text: '人形机器人地图', lang: 'ZH' },
  { text: 'خريطة الروبوتات البشرية', lang: 'AR · RTL' },
];

const LOCALE_MARQUEE = [
  'EN · English',
  'KO · 한국어',
  'ZH-HANS · 简体中文',
  'ZH-HANT · 繁體中文',
  'JA · 日本語',
  'AR · العربية (RTL)',
  'HE · עברית (RTL)',
  'FA · فارسی (RTL)',
  'DE · Deutsch',
  'FR · Français',
  'ES · Español',
  'PT · Português',
  'IT · Italiano',
  'NL · Nederlands',
  'SV · Svenska',
  'NO · Norsk',
  'DA · Dansk',
  'FI · Suomi',
  'PL · Polski',
  'CS · Čeština',
  'RU · Русский',
  'UK · Українська',
  'TR · Türkçe',
  'HI · हिन्दी',
  'BN · বাংলা',
  'VI · Tiếng Việt',
  'TH · ไทย',
  'ID · Bahasa Indonesia',
  'MS · Bahasa Melayu',
  'FIL · Filipino',
];

export const Scene07: React.FC<{ durationInFrames: number }> = ({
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

  // Vertical slot-machine script morph every ~48 frames
  const scriptDur = 48;
  const sIdx = Math.floor(frame / scriptDur) % SCRIPTS.length;
  const localF = frame % scriptDur;
  const sIn = spring({ frame: localF, fps, config: SPRING_BOUNCY });
  const currentScript = SCRIPTS[sIdx];

  const kP = spring({ frame: frame - 4, fps, config: SPRING_SNAPPY });
  const aP = spring({ frame: frame - 12, fps, config: SPRING_SNAPPY });
  const eP = spring({ frame: frame - 20, fps, config: SPRING_SNAPPY });

  // Marquee scroll speed (continuous deterministic pixel shift)
  const marqueeOffset = -(frame * 2.2) % 3400;

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(122deg, #090e18 0%, #101828 47.8%, #eef2f7 48%, #f8fafc 100%)',
        fontFamily: FONT_SANS,
        opacity: enterP * exitOp,
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'relative', zIndex: 10, padding: '44px 68px 0' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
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
                background: 'rgba(59,130,246,0.16)',
                border: '1px solid rgba(96,165,250,0.36)',
                color: '#93c5fd',
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              GLOBAL FIRST · 30 LANGUAGES &amp; RTL
            </div>
            <h2
              style={{
                marginTop: 10,
                fontSize: 48,
                fontWeight: 850,
                letterSpacing: '-0.03em',
                color: '#f8fafc',
                lineHeight: 1.06,
              }}
            >
              Native i18n, RTL &amp; Dual Themes
            </h2>

            {/* Slot-machine Script Morph Pill */}
            <div
              style={{
                marginTop: 14,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 18px',
                borderRadius: 12,
                background: 'rgba(15, 23, 42, 0.88)',
                border: '1px solid rgba(96,165,250,0.36)',
                overflow: 'hidden',
                height: 46,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: 6,
                  background: '#1d4ed8',
                  color: '#ffffff',
                }}
              >
                {currentScript.lang}
              </span>
              <span
                style={{
                  fontSize: 21,
                  fontWeight: 700,
                  color: '#f8fafc',
                  transform: `translateY(${(1 - sIn) * 26}px)`,
                  opacity: sIn,
                  display: 'inline-block',
                }}
              >
                {currentScript.text}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 32, marginRight: 16 }}>
            {['3,630 UI Strings', 'AR / HE / FA RTL', 'OKF v0.3 Bundle'].map((lbl) => (
              <div
                key={lbl}
                style={{
                  padding: '10px 18px',
                  borderRadius: 12,
                  background: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  color: '#0f172a',
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 750,
                  boxShadow: '0 8px 22px rgba(15,23,42,0.08)',
                }}
              >
                {lbl}
              </div>
            ))}
          </div>
        </div>

        {/* 3D Fanned Language Stack */}
        <div style={{ position: 'relative', height: 560, marginTop: 10 }}>
          {/* Korean Dark */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 12 + (1 - kP) * 34,
              width: 740,
              height: 458,
              opacity: kP,
              zIndex: 10,
            }}
          >
            <BrowserCard3D
              src={staticFile('captures/locale_ko_dark.png')}
              addr="한국어 (ko) · Dark Mode"
              variant="dark"
              rotateY={8}
              scale={0.96 + kP * 0.04}
            />
            <span
              style={{
                position: 'absolute',
                bottom: -18,
                left: 22,
                padding: '6px 15px',
                borderRadius: 999,
                background: '#0f172a',
                color: '#93c5fd',
                border: '1px solid rgba(96,165,250,0.45)',
                fontSize: 13.5,
                fontWeight: 750,
              }}
            >
              Korean · Dark Theme
            </span>
          </div>

          {/* English Light */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 12 + (1 - eP) * 34,
              width: 740,
              height: 458,
              opacity: eP,
              zIndex: 12,
            }}
          >
            <BrowserCard3D
              src={staticFile('captures/atlas_light.png')}
              addr="English (en) · Light Mode"
              variant="light"
              rotateY={-8}
              scale={0.96 + eP * 0.04}
            />
            <span
              style={{
                position: 'absolute',
                bottom: -18,
                right: 22,
                padding: '6px 15px',
                borderRadius: 999,
                background: '#0f766e',
                color: '#ffffff',
                fontSize: 13.5,
                fontWeight: 750,
              }}
            >
              English · Architectural Paper
            </span>
          </div>

          {/* Arabic Full RTL Center Foreground */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 72 + (1 - aP) * 44,
              width: 770,
              height: 468,
              marginLeft: -385,
              opacity: aP,
              zIndex: 30,
            }}
          >
            <BrowserCard3D
              src={staticFile('captures/locale_ar_rtl.png')}
              addr="العربية (ar) · dir=&quot;rtl&quot;"
              variant="light"
              accentBorder="#2563eb"
              scale={0.95 + aP * 0.05}
              sheenProgress={interpolate(frame, [30, 76], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
              style={{
                boxShadow:
                  '0 32px 74px rgba(15,23,42,0.28), 0 0 0 2px rgba(37,99,235,0.45)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                bottom: -18,
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '7px 18px',
                borderRadius: 999,
                background: '#1d4ed8',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 800,
                boxShadow: '0 8px 20px rgba(29,78,216,0.42)',
                whiteSpace: 'nowrap',
              }}
            >
              Arabic · LTR ⇄ RTL Full Mirror
            </span>
          </div>
        </div>
      </div>

      {/* Infinite 30-Language Ticker Marquee cleanly above caption safe zone */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 856,
          height: 54,
          background: 'rgba(10, 15, 25, 0.90)',
          borderTop: '1px solid rgba(148,163,184,0.22)',
          borderBottom: '1px solid rgba(148,163,184,0.22)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 28,
            whiteSpace: 'nowrap',
            transform: `translateX(${marqueeOffset}px)`,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 700,
            color: '#cbd5e1',
          }}
        >
          {[...LOCALE_MARQUEE, ...LOCALE_MARQUEE].map((item, idx) => (
            <span
              key={idx}
              style={{
                color: item.includes('RTL') ? '#7dd3fc' : '#e2e8f0',
              }}
            >
              {item}
              <span style={{ color: 'rgba(148,163,184,0.45)', marginLeft: 28 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <SpringCursor
        rippleColor="#3b82f6"
        waypoints={[
          { frame: 36, x: 420, y: 460 },
          { frame: 84, x: 960, y: 480, click: true },
          { frame: 156, x: 1460, y: 440, click: true },
          { frame: 230, x: 960, y: 520 },
        ]}
      />
    </AbsoluteFill>
  );
};
