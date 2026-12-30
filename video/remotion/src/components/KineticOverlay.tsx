import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp01, easeOutCubic, FONT_MONO, FONT_SANS, PALETTE, type TimingData } from '../theme';

const CHAPTER_LABELS: Record<string, string> = {
  scene_01: '01 / OVERVIEW',
  scene_02: '02 / 3D ATLAS',
  scene_03: '03 / 4X HEX MAP',
  scene_04: '04 / RESEARCH',
  scene_05: '05 / HARDWARE BOM',
  scene_06: '06 / ECOSYSTEM',
  scene_07: '07 / 30 LANGUAGES',
  scene_08: '08 / LIVE ATLAS',
};

interface KineticOverlayProps {
  timing: TimingData;
}

export const KineticOverlay: React.FC<KineticOverlayProps> = ({ timing }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeScene =
    timing.scenes.find((s) => t >= s.start && t < s.end) ??
    timing.scenes[timing.scenes.length - 1];
  const isLight = activeScene.theme === 'light';
  const hideCornerTag =
    activeScene.id === 'scene_01' || activeScene.id === 'scene_08';

  const activeCap = timing.captions.find((c) => t >= c.start && t <= c.end);
  const words = activeCap ? activeCap.text.split(/\s+/) : [];
  const capDur = activeCap ? Math.max(0.2, activeCap.end - activeCap.start) : 1;
  const capProg = activeCap ? clamp01((t - activeCap.start) / capDur) : 0;
  const capAlpha = activeCap
    ? clamp01(
        Math.min(
          easeOutCubic((t - activeCap.start) / 0.14),
          easeOutCubic((activeCap.end - t) / 0.12),
        ),
      )
    : 0;

  return (
    <>
      {/* Subtle animated telemetry corner tags */}
      {!hideCornerTag && (
        <div
          style={{
            position: 'absolute',
            top: 26,
            right: 64,
            zIndex: 90,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '7px 15px',
            borderRadius: 999,
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.09em',
            background: isLight
              ? 'rgba(255, 255, 255, 0.86)'
              : 'rgba(13, 19, 31, 0.78)',
            color: isLight ? '#0f172a' : '#dbeafe',
            border: isLight
              ? '1px solid #cbd5e1'
              : '1px solid rgba(96, 165, 250, 0.28)',
            boxShadow: '0 8px 22px rgba(0,0,0,0.12)',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: isLight ? PALETTE.blueDeep : PALETTE.cyan,
              boxShadow: isLight ? 'none' : `0 0 10px ${PALETTE.cyan}`,
            }}
          />
          <span>{CHAPTER_LABELS[activeScene.id] ?? 'ATLAS'}</span>
        </div>
      )}

      {/* Word-highlighted kinetic caption pill strictly inside y=955..1055 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 30,
          zIndex: 120,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 96px',
          pointerEvents: 'none',
        }}
      >
        {activeCap && (
          <div
            style={{
              maxWidth: 1380,
              padding: '13px 28px',
              borderRadius: 14,
              background: 'rgba(8, 12, 20, 0.86)',
              border: '1px solid rgba(148, 163, 184, 0.24)',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.38)',
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 650,
              lineHeight: 1.32,
              letterSpacing: '-0.01em',
              textAlign: 'center',
              opacity: capAlpha,
              transform: `translateY(${(1 - capAlpha) * 8}px)`,
            }}
          >
            {words.map((w, idx) => {
              const wordThreshold = idx / Math.max(words.length, 1);
              const lit = capProg >= wordThreshold * 0.92;
              return (
                <span
                  key={`${idx}-${w}`}
                  style={{
                    color: lit ? '#ffffff' : 'rgba(203, 213, 225, 0.56)',
                    marginRight: idx < words.length - 1 ? 7 : 0,
                    display: 'inline-block',
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Multi-segment chapter progress bar at bottom edge */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          zIndex: 130,
          display: 'flex',
          gap: 3,
          padding: '0 2px',
          background: 'rgba(9, 13, 22, 0.35)',
        }}
      >
        {timing.scenes.map((sc) => {
          const frac = sc.duration / timing.total_duration;
          const fill = clamp01((t - sc.start) / sc.duration);
          const isCurr = t >= sc.start && t < sc.end;
          return (
            <div
              key={sc.id}
              style={{
                flex: frac,
                height: '100%',
                background: 'rgba(148, 163, 184, 0.25)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: '100%',
                  background: isCurr
                    ? 'linear-gradient(90deg, #3b82f6 0%, #14b8a6 55%, #f97316 100%)'
                    : '#60a5fa',
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};
