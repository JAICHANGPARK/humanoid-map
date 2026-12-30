import React from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONT_MONO, FONT_SANS } from '../theme';

const SRC_W = 2880;
const SRC_H = 1720;

export const V2Shot03: React.FC = () => {
  const frame = useCurrentFrame();
  const enterOp = interpolate(frame, [0, 12], [0, 1], { easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp' });
  const exitOp = interpolate(frame, [149, 162], [1, 0], { easing: Easing.in(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const panX = interpolate(frame, [0, 162], [460, -490], { easing: Easing.inOut(Easing.cubic) });
  const panY = interpolate(frame, [0, 162], [-20, 40], { easing: Easing.inOut(Easing.cubic) });
  const droneTilt = interpolate(frame, [0, 162], [32, 26]);
  const droneRoll = interpolate(frame, [0, 162], [-7, 4]);
  const zoom = interpolate(frame, [0, 26, 162], [2.2, 1.82, 1.98], { easing: Easing.out(Easing.cubic) });

  const showFirst = frame < 84;
  const f1 = interpolate(frame, [12, 26, 70, 84], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const f2 = interpolate(frame, [84, 98, 143, 156], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textDriftX = interpolate(frame, [0, 162], [120, -140]);

  return (
    <AbsoluteFill style={{ background: '#050a14', fontFamily: FONT_SANS, opacity: enterOp * exitOp, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -240, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '980px' }}>
        <div
          style={{
            width: 2400,
            height: 1050,
            overflow: 'hidden',
            position: 'relative',
            transform: `rotateX(${droneTilt}deg) rotateZ(${droneRoll}deg) scale(${zoom}) translate3d(${panX}px, ${panY}px, 0)`,
            transformOrigin: '50% 52%',
            boxShadow: '0 40px 120px rgba(0,0,0,0.8)',
          }}
        >
          <img
            src={staticFile('captures_v2/v2_civ_hex.png')}
            alt="4X Hex World Map Flyover"
            style={{
              position: 'absolute',
              width: 2400,
              height: (SRC_H / SRC_W) * 2400,
              left: 0,
              top: -(212 / SRC_W) * 2400,
              maxWidth: 'none',
              filter: 'contrast(1.15) saturate(1.24) brightness(0.96)',
            }}
          />
        </div>
      </div>

      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,10,20,0.92) 0%, rgba(5,10,20,0.28) 28%, rgba(5,10,20,0.0) 56%, rgba(5,10,20,0.82) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', transform: `translateX(${textDriftX * 0.25}px)` }}>
        {showFirst ? (
          <div style={{ textAlign: 'center', opacity: f1, transform: `scale(${0.92 + f1 * 0.08})` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, letterSpacing: '0.28em', color: '#fcd34d', textShadow: '0 4px 24px rgba(0,0,0,0.9)' }}>
              ENRICHED SPECS &amp; PRICING · 4X HEX MAP
            </div>
            <div style={{ fontSize: 158, fontWeight: 950, letterSpacing: '-0.045em', lineHeight: 0.92, color: '#ffffff', textShadow: '0 14px 48px rgba(0,0,0,0.85)' }}>
              152 HUMANOIDS
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', opacity: f2, transform: `scale(${0.92 + f2 * 0.08})` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, letterSpacing: '0.28em', color: '#38bdf8', textShadow: '0 4px 24px rgba(0,0,0,0.9)' }}>
              GLOBAL ECOSYSTEM NETWORK
            </div>
            <div style={{ fontSize: 128, fontWeight: 950, letterSpacing: '-0.045em', lineHeight: 0.92, color: '#ffffff', textShadow: '0 14px 48px rgba(0,0,0,0.85)' }}>
              92 COMPANIES · 91 SUPPLIERS
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
