import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { DotMatrixBg } from './DotMatrixBg';
import { CleanCursor } from './CleanCursor';

const SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
const SERIF = 'Georgia, "Times New Roman", "Playfair Display", serif';

export const Beat02: React.FC = () => {
  const frame = useCurrentFrame();

  const enterOp = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });
  const exitOp = interpolate(frame, [158, 174], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stretch Figma bounding box to reveal blue italic serif "the map"
  const stretchP = interpolate(frame, [26, 76], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const serifP = interpolate(frame, [78, 108], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Box width smoothly stretches from 580px ("See more than") -> 940px ("See more than just the map")
  const boxW = 590 + stretchP * 395;

  return (
    <AbsoluteFill
      style={{
        background: '#f5f7fb',
        fontFamily: SANS,
        opacity: enterOp * exitOp,
        overflow: 'hidden',
      }}
    >
      <DotMatrixBg base="#f5f7fb" showDots={false} glowBottom glowOpacity={0.28} />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Crisp Figma Bounding Box with 4 square anchor handles */}
        <div
          style={{
            position: 'relative',
            width: boxW,
            height: 118,
            border: '1.5px solid #cbd5e1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            whiteSpace: 'nowrap',
            overflow: 'visible',
          }}
        >
          {/* 4 corner anchor handles */}
          {[
            { left: -4, top: -4 },
            { right: -4, top: -4 },
            { left: -4, bottom: -4 },
            { right: -4, bottom: -4 },
          ].map((pos, idx) => (
            <span
              key={idx}
              style={{
                position: 'absolute',
                width: 8,
                height: 8,
                background: '#94a3b8',
                border: '1px solid #ffffff',
                ...pos,
              }}
            />
          ))}

          <div
            style={{
              fontSize: 66,
              fontWeight: 450,
              letterSpacing: '-0.025em',
              color: '#111111',
              display: 'flex',
              alignItems: 'baseline',
              gap: 16,
              overflow: 'hidden',
              padding: '0 22px',
            }}
          >
            <span>See more than just</span>
            <span
              style={{
                opacity: interpolate(frame, [46, 70], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                transform: `translateY(${(1 - stretchP) * 14}px)`,
                fontFamily: serifP > 0.35 ? SERIF : SANS,
                fontStyle: serifP > 0.35 ? 'italic' : 'normal',
                fontWeight: serifP > 0.35 ? 400 : 450,
                fontSize: serifP > 0.35 ? 74 : 66,
                color: serifP > 0.2 ? '#4A80F5' : '#111111',
                letterSpacing: serifP > 0.35 ? '-0.01em' : '-0.025em',
              }}
            >
              the map
            </span>
          </div>
        </div>
      </div>

      <CleanCursor
        showFrameBox={frame >= 86}
        waypoints={[
          { frame: 4, x: 1180, y: 690 },
          { frame: 22, x: 1255, y: 540, click: true },
          { frame: 76, x: 1450, y: 540 },
          { frame: 94, x: 1090, y: 615, click: true },
          { frame: 148, x: 1110, y: 635 },
        ]}
      />
    </AbsoluteFill>
  );
};
