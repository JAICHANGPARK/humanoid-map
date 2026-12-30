import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONO, FONT_SANS, SPRING_BOUNCY } from '../theme';

const STROBE_SCRIPTS = ['EN', '한국어', '日本語', '中文', 'العربية'];

export const V2Shot07: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat A (0..84): Interactive Roadmap & OKF Knowledge Graph
  if (frame < 84) {
    const whipIn = interpolate(frame, [0, 10], [1, 0], { easing: Easing.out(Easing.exp), extrapolateRight: 'clamp' });
    const whipOut = interpolate(frame, [76, 84], [0, 1], { easing: Easing.in(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const slideX = whipIn * 640 - whipOut * 640;
    const panX = interpolate(frame, [0, 84], [70, -70]);
    const bigP = spring({ frame: frame - 3, fps, config: SPRING_BOUNCY });

    return (
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, rgba(129,140,248,0.22), #060814 70%)', fontFamily: FONT_SANS, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: -120, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '1150px', transform: `translateX(${slideX}px)` }}>
          <img
            src={staticFile('captures_v2/v2_roadmap.png')}
            alt="Interactive Roadmap & OKF Knowledge Graph"
            style={{
              width: 1920,
              height: 1147,
              objectFit: 'cover',
              transform: `rotateY(-12deg) rotateX(6deg) scale(1.20) translateX(${panX}px)`,
              filter: 'brightness(0.45) contrast(1.22) saturate(1.18)',
            }}
          />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(4,7,14,0.48) 0%, rgba(4,7,14,0.18) 50%, rgba(4,7,14,0.82) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transform: `scale(${0.86 + 0.14 * bigP}) translateX(${slideX * 0.35}px)` }}>
          <div style={{ fontSize: 190, fontWeight: 950, letterSpacing: '-0.05em', lineHeight: 0.88, color: '#a5b4fc', textShadow: '0 20px 70px rgba(0,0,0,0.85), 0 0 60px rgba(129,140,248,0.55)' }}>
            ROADMAP
          </div>
          <div style={{ marginTop: 18, fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, letterSpacing: '0.24em', color: '#f8fafc' }}>
            OKF KNOWLEDGE GRAPH · 5,316 RECORDS
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat B (84..168): Script strobe -> 3D horizontal mirror-flip into Arabic Full 30-Language Research Docs!
  const lf = frame - 84;
  const strobeDone = lf >= 25;
  const scriptIdx = Math.min(STROBE_SCRIPTS.length - 1, Math.floor(lf / 5));
  const flipP = interpolate(lf, [25, 42], [180, 0], { easing: Easing.out(Easing.exp), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flipOp = interpolate(lf, [25, 31], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exitOp = interpolate(lf, [74, 84], [1, 0], { easing: Easing.in(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, #102448 0%, #050a14 70%)', fontFamily: FONT_SANS, opacity: exitOp, overflow: 'hidden' }}>
      {!strobeDone ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, letterSpacing: '0.28em', color: '#38bdf8', marginBottom: 16 }}>
            341 UI KEYS × 30 LANGUAGES
          </div>
          <div style={{ fontSize: 210, fontWeight: 950, color: '#ffffff', letterSpacing: '-0.03em', textShadow: '0 0 60px rgba(56,189,248,0.65)' }}>
            {STROBE_SCRIPTS[scriptIdx]}
          </div>
        </div>
      ) : (
        <div style={{ position: 'absolute', inset: 0, perspective: '1200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: -80, opacity: flipOp, transform: `rotateY(${flipP}deg) scale(1.16)`, backfaceVisibility: 'hidden' }}>
            <img src={staticFile('captures_v2/v2_docs_ar_rtl.png')} alt="30-Language Arabic RTL Research Docs" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.36) contrast(1.26) saturate(1.16)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(14,165,233,0.18) 0%, rgba(3,7,18,0.72) 100%)' }} />
          </div>
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', opacity: flipOp, transform: `scale(${0.86 + flipOp * 0.14})` }}>
            <div style={{ fontSize: 220, fontWeight: 950, letterSpacing: '-0.045em', color: '#38bdf8', lineHeight: 0.88, textShadow: '0 16px 60px rgba(0,0,0,0.82), 0 0 60px rgba(56,189,248,0.6)' }}>
              30 LANG
            </div>
            <div style={{ marginTop: 14, fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, letterSpacing: '0.26em', color: '#f8fafc' }}>
              FULL RESEARCH DOCS &amp; RTL
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
