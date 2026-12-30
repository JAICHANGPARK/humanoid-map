import React, { useId } from 'react';

export interface RobotBlueprintArtProps {
  formFactor: string;
  uid: string;
  hasLidar?: boolean;
  isLinearActuator?: boolean;
  hasDexterousHands?: boolean;
  compact?: boolean;
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function BlueprintDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`bp-shell-${id}`} x1="15%" y1="0%" x2="88%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'var(--bp-shell-hi)' }} />
        <stop offset="52%" style={{ stopColor: 'var(--bp-shell-mid)' }} />
        <stop offset="100%" style={{ stopColor: 'var(--bp-shell-lo)' }} />
      </linearGradient>
      <linearGradient id={`bp-shell-h-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: 'var(--bp-shell-lo)' }} />
        <stop offset="28%" style={{ stopColor: 'var(--bp-shell-hi)' }} />
        <stop offset="72%" style={{ stopColor: 'var(--bp-shell-mid)' }} />
        <stop offset="100%" style={{ stopColor: 'var(--bp-shell-lo)' }} />
      </linearGradient>
      <linearGradient id={`bp-metal-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'var(--bp-metal-hi)' }} />
        <stop offset="55%" style={{ stopColor: 'var(--bp-metal-mid)' }} />
        <stop offset="100%" style={{ stopColor: 'var(--bp-metal-lo)' }} />
      </linearGradient>
      <linearGradient id={`bp-metal-v-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'var(--bp-metal-hi)' }} />
        <stop offset="100%" style={{ stopColor: 'var(--bp-metal-lo)' }} />
      </linearGradient>
      <linearGradient id={`bp-visor-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'var(--bp-visor-hi)' }} />
        <stop offset="60%" style={{ stopColor: 'var(--bp-visor-lo)' }} />
        <stop offset="100%" style={{ stopColor: '#020617' }} />
      </linearGradient>
      <radialGradient id={`bp-shadow-${id}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" style={{ stopColor: 'var(--bp-shadow)', stopOpacity: 0.42 }} />
        <stop offset="65%" style={{ stopColor: 'var(--bp-shadow)', stopOpacity: 0.14 }} />
        <stop offset="100%" style={{ stopColor: 'var(--bp-shadow)', stopOpacity: 0 }} />
      </radialGradient>
    </defs>
  );
}

interface JointDrumProps {
  cx: number;
  cy: number;
  r: number;
  id: string;
  compact?: boolean;
  accent?: boolean;
  bolts?: boolean;
}

function JointDrum({ cx, cy, r, id, compact, accent = true, bolts = false }: JointDrumProps) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={`url(#bp-metal-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={compact ? 1.05 : 0.9}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.72}
        fill="var(--bp-core)"
        stroke={accent ? 'var(--bp-accent)' : 'var(--bp-seam)'}
        strokeWidth={compact ? 0.9 : 1.05}
        opacity={accent ? 0.92 : 0.7}
      />
      {!compact && bolts && r >= 6 && (
        <>
          <circle cx={cx} cy={cy - r * 0.56} r={0.55} fill="var(--bp-shell-hi)" opacity={0.75} />
          <circle cx={cx + r * 0.56} cy={cy} r={0.55} fill="var(--bp-shell-hi)" opacity={0.75} />
          <circle cx={cx} cy={cy + r * 0.56} r={0.55} fill="var(--bp-shell-hi)" opacity={0.75} />
          <circle cx={cx - r * 0.56} cy={cy} r={0.55} fill="var(--bp-shell-hi)" opacity={0.75} />
        </>
      )}
      <circle cx={cx} cy={cy} r={r * 0.32} fill={`url(#bp-shell-${id})`} stroke="var(--bp-stroke)" strokeWidth={0.55} />
    </g>
  );
}

function MechanicalHand({
  x,
  y,
  side,
  id,
  dexterous,
  compact,
  scale = 1,
}: {
  x: number;
  y: number;
  side: -1 | 1;
  id: string;
  dexterous?: boolean;
  compact?: boolean;
  scale?: number;
}) {
  const strokeW = compact ? 0.85 : 0.72;
  const fingerTip = dexterous && !compact ? 'var(--bp-accent)' : 'var(--bp-metal-lo)';
  return (
    <g transform={`translate(${x}, ${y}) scale(${side * scale}, ${scale})`}>
      {/* Palm shell */}
      <path
        d="M -3.8 0 L 4.2 0 L 5.2 5.4 L 3.8 8.2 L -3.6 8.2 L -4.8 4.4 Z"
        fill={`url(#bp-shell-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />
      {!compact && (
        <rect x="-2.2" y="2.2" width="4.4" height="3.2" rx="0.8" fill="var(--bp-core)" opacity="0.72" />
      )}
      {/* Thumb */}
      <path
        d="M 4.4 3.4 L 7.4 5.8 L 6.8 9.2"
        fill="none"
        stroke="var(--bp-stroke)"
        strokeWidth={compact ? 1.5 : 1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.8" cy="9.2" r={compact ? 0.75 : 0.9} fill={fingerTip} />
      {/* Four articulated fingers */}
      {!compact ? (
        <>
          <path d="M 3.0 8.2 L 3.3 13.6 L 2.8 16.0" fill="none" stroke="var(--bp-stroke)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 0.9 8.2 L 1.0 14.4 L 0.8 17.0" fill="none" stroke="var(--bp-stroke)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -1.2 8.2 L -1.3 13.9 L -1.4 16.3" fill="none" stroke="var(--bp-stroke)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -3.1 7.8 L -3.4 12.2 L -3.4 14.3" fill="none" stroke="var(--bp-stroke)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="2.8" cy="16.0" r="0.72" fill={fingerTip} />
          <circle cx="0.8" cy="17.0" r="0.72" fill={fingerTip} />
          <circle cx="-1.4" cy="16.3" r="0.72" fill={fingerTip} />
          <circle cx="-3.4" cy="14.3" r="0.65" fill={fingerTip} />
        </>
      ) : (
        <>
          <path d="M -2.2 8.2 L -2.2 14.4 L 1.8 14.8 L 3.0 8.2 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth="0.7" />
        </>
      )}
    </g>
  );
}

function CrownLidarPuck({ cx, topY, id, compact }: { cx: number; topY: number; id: string; compact?: boolean }) {
  return (
    <g>
      <rect
        x={cx - 6.5}
        y={topY - 5.5}
        width="13"
        height="6"
        rx="2"
        fill={`url(#bp-metal-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={compact ? 0.9 : 0.75}
      />
      <rect x={cx - 6.2} y={topY - 3.8} width="12.4" height="2.4" fill="var(--bp-visor-lo)" />
      <line
        x1={cx - 5.5}
        y1={topY - 2.6}
        x2={cx + 5.5}
        y2={topY - 2.6}
        stroke="var(--bp-accent)"
        strokeWidth={compact ? 0.9 : 1.05}
        strokeLinecap="round"
        opacity="0.92"
      />
    </g>
  );
}

function BipedalHumanoidArt({
  id,
  hasLidar,
  isLinearActuator,
  hasDexterousHands,
  compact,
}: Omit<RobotBlueprintArtProps, 'formFactor' | 'uid'> & { id: string }) {
  const sw = compact ? 1.25 : 0.98;
  const seam = compact ? 0.5 : 0.62;
  return (
    <svg viewBox="0 0 180 210" className="bp-art-svg" aria-hidden="true">
      <BlueprintDefs id={id} />

      {/* Ground contact shadow */}
      <ellipse cx="90" cy="197.5" rx="44" ry="4.6" fill={`url(#bp-shadow-${id})`} />

      {/* Rear internal spine & waist oblique struts */}
      <rect x="81" y="81" width="18" height="20" rx="2.5" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.85} />
      <line x1="84" y1="82" x2="80" y2="99" stroke="var(--bp-core)" strokeWidth="2.4" />
      <line x1="96" y1="82" x2="100" y2="99" stroke="var(--bp-core)" strokeWidth="2.4" />
      <rect x="75" y="40" width="30" height="12" rx="4" fill="var(--bp-core)" opacity="0.4" />

      {/* Neck gimbal column */}
      <rect x="84.5" y="38.5" width="11" height="11" rx="2" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.85} />
      {!compact && (
        <>
          <line x1="86.5" y1="41" x2="93.5" y2="41" stroke="var(--bp-seam)" strokeWidth="0.8" />
          <line x1="86.5" y1="44" x2="93.5" y2="44" stroke="var(--bp-accent)" strokeWidth="0.85" opacity="0.85" />
          <line x1="86.5" y1="47" x2="93.5" y2="47" stroke="var(--bp-seam)" strokeWidth="0.8" />
        </>
      )}

      {/* Optional Crown 3D LiDAR puck */}
      {hasLidar && <CrownLidarPuck cx={90} topY={14.5} id={id} compact={compact} />}

      {/* Head helmet */}
      <path
        d="M 79 16 C 83 12.6, 97 12.6, 101 16 L 103.8 23.5 L 102.6 33.5 C 101.6 38.2, 96.5 41.2, 90 41.2 C 83.5 41.2, 78.4 38.2, 77.4 33.5 L 76.2 23.5 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Panoramic optical visor */}
      <path
        d="M 78.2 21.8 C 82 19.6, 98 19.6, 101.8 21.8 L 101.2 31.2 C 97.6 33.6, 82.4 33.6, 78.8 31.2 Z"
        fill={`url(#bp-visor-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={compact ? 0.8 : 0.72}
      />
      {/* Visor specular & stereo optics */}
      <path d="M 81 22.8 Q 90 21.4 98.5 22.8" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" strokeLinecap="round" />
      <circle cx="85" cy="26.8" r={compact ? 1.5 : 1.75} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="0.9" />
      <circle cx="95" cy="26.8" r={compact ? 1.5 : 1.75} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="0.9" />
      {!compact && (
        <>
          <circle cx="85" cy="26.8" r="0.55" fill="#93c5fd" />
          <circle cx="95" cy="26.8" r="0.55" fill="#93c5fd" />
          <circle cx="90" cy="26.8" r="0.9" fill="var(--bp-accent)" opacity="0.7" />
          <line x1="90" y1="13.8" x2="90" y2="19.6" stroke="var(--bp-seam)" strokeWidth={seam} />
          <line x1="82" y1="36.6" x2="98" y2="36.6" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.65" />
        </>
      )}

      {/* Shoulders, arms, forearms, hands */}
      {([-1, 1] as const).map((side) => {
        const sx = 90 + side * 34;
        const sy = 56;
        const ex = 90 + side * 44;
        const ey = 87;
        const wx = 90 + side * 48;
        const wy = 117;
        return (
          <g key={side}>
            {/* Shoulder inner mount */}
            <rect
              x={side === -1 ? sx : sx - 10}
              y={50}
              width="10"
              height="12"
              rx="2"
              fill={`url(#bp-metal-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw * 0.8}
            />
            {/* Upper arm sculpted armor */}
            <path
              d={`M ${sx - side * 5} ${sy + 4} L ${sx + side * 6.5} ${sy + 2} L ${ex + side * 5.2} ${ey - 2} L ${ex - side * 4.8} ${ey - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {!compact && (
              <line
                x1={sx + side * 1.5}
                y1={sy + 8}
                x2={ex + side * 0.6}
                y2={ey - 7}
                stroke="var(--bp-seam)"
                strokeWidth={seam}
                opacity="0.7"
              />
            )}
            {/* Forearm sculpted housing */}
            <path
              d={`M ${ex - side * 5.0} ${ey + 3} L ${ex + side * 5.2} ${ey + 2} L ${wx + side * 3.8} ${wy - 2} L ${wx - side * 3.8} ${wy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {!compact && (
              <rect
                x={ex + side * 0.4 - 2}
                y={ey + 9}
                width="4"
                height="13"
                rx="1.5"
                fill={`url(#bp-metal-${id})`}
                stroke="var(--bp-seam)"
                strokeWidth="0.55"
                opacity="0.85"
              />
            )}
            {/* Layered shoulder pauldron */}
            <path
              d={`M ${sx - side * 6.5} ${sy - 9.2} Q ${sx + side * 7} ${sy - 11.5} ${sx + side * 9.5} ${sy + 1.5} L ${sx + side * 4.5} ${sy + 4} Q ${sx} ${sy - 3.5} ${sx - side * 6} ${sy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <JointDrum cx={sx} cy={sy} r={7.2} id={id} compact={compact} bolts />
            <JointDrum cx={ex} cy={ey} r={5.4} id={id} compact={compact} />
            {/* Wrist drum */}
            <rect
              x={wx - 4}
              y={wy - 3.2}
              width="8"
              height="4.6"
              rx="1.6"
              fill={`url(#bp-metal-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw * 0.78}
            />
            <MechanicalHand x={wx} y={wy + 1.5} side={side} id={id} dexterous={hasDexterousHands} compact={compact} />
          </g>
        );
      })}

      {/* Sculpted main chest chassis */}
      <path
        d="M 62 49.5 L 74 46.5 L 106 46.5 L 118 49.5 L 115.5 76.5 L 104 86.5 L 76 86.5 L 64.5 76.5 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Left/Right chamfered pectoral plates */}
      <path
        d="M 65.5 52.5 L 86 52.5 L 86 67 L 69 72 Z"
        fill={`url(#bp-shell-${id})`}
        stroke="var(--bp-seam)"
        strokeWidth={seam}
        strokeLinejoin="round"
      />
      <path
        d="M 114.5 52.5 L 94 52.5 L 94 67 L 111 72 Z"
        fill={`url(#bp-shell-${id})`}
        stroke="var(--bp-seam)"
        strokeWidth={seam}
        strokeLinejoin="round"
      />
      {/* Central titanium compute/battery bay */}
      <rect
        x="82"
        y="54"
        width="16"
        height="27"
        rx="2.6"
        fill="var(--bp-core)"
        stroke="var(--bp-stroke)"
        strokeWidth={compact ? 0.75 : 0.7}
      />
      {/* Subtle cobalt power status bar */}
      <line x1="85.5" y1="58" x2="94.5" y2="58" stroke="var(--bp-accent)" strokeWidth={compact ? 1.5 : 1.7} strokeLinecap="round" />
      {!compact && (
        <>
          <line x1="85" y1="63" x2="95" y2="63" stroke="var(--bp-seam)" strokeWidth="0.9" opacity="0.85" />
          <line x1="85" y1="66" x2="95" y2="66" stroke="var(--bp-seam)" strokeWidth="0.9" opacity="0.85" />
          <line x1="85" y1="69" x2="95" y2="69" stroke="var(--bp-seam)" strokeWidth="0.9" opacity="0.85" />
          <line x1="85" y1="72" x2="95" y2="72" stroke="var(--bp-seam)" strokeWidth="0.9" opacity="0.85" />
          <rect x="85.5" y="75" width="9" height="3.2" rx="1" fill="var(--bp-metal-mid)" opacity="0.65" />
          {/* Rib/abdomen seam */}
          <path d="M 73 79 L 82 79 M 98 79 L 107 79" stroke="var(--bp-seam)" strokeWidth={seam} />
        </>
      )}

      {/* Pelvis assembly */}
      <path
        d="M 70 97.5 L 110 97.5 L 112 110 L 96 119.5 L 84 119.5 L 68 110 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <rect x="84.5" y="100" width="11" height="14" rx="2" fill={`url(#bp-metal-${id})`} stroke="var(--bp-seam)" strokeWidth="0.65" />

      {/* Legs: hip drum, sculpted thigh, optional linear roller-screw drive, knee drum, shin, ankle, split-sole foot */}
      {([-1, 1] as const).map((side) => {
        const hx = 90 + side * 16;
        const hy = 112;
        const kx = 90 + side * 20;
        const ky = 153;
        const ax = 90 + side * 22;
        const ay = 186;
        return (
          <g key={side}>
            {/* Thigh armor */}
            <path
              d={`M ${hx - side * 7.8} ${hy + 2} L ${hx + side * 9.8} ${hy + 2} L ${kx + side * 7.6} ${ky - 2} L ${kx - side * 6.5} ${ky - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {isLinearActuator && !compact ? (
              <g>
                {/* Exposed linear roller-screw drive cylinder recess */}
                <rect
                  x={side === -1 ? hx - 1 : hx - 4.5}
                  y={hy + 10}
                  width="5.5"
                  height="25"
                  rx="1.8"
                  fill="var(--bp-core)"
                  opacity="0.88"
                />
                <line
                  x1={side === -1 ? hx + 1.75 : hx - 1.75}
                  y1={hy + 12}
                  x2={side === -1 ? hx + 1.75 : hx - 1.75}
                  y2={hy + 33}
                  stroke="var(--bp-metal-hi)"
                  strokeWidth="2.1"
                  strokeDasharray="1.8 1.2"
                />
                <line
                  x1={side === -1 ? hx + 1.75 : hx - 1.75}
                  y1={hy + 24}
                  x2={side === -1 ? hx + 1.75 : hx - 1.75}
                  y2={hy + 33}
                  stroke="var(--bp-accent)"
                  strokeWidth="1.2"
                  opacity="0.8"
                />
              </g>
            ) : (
              !compact && (
                <path
                  d={`M ${hx + side * 1.5} ${hy + 10} L ${kx + side * 1.2} ${ky - 9}`}
                  stroke="var(--bp-seam)"
                  strokeWidth={seam}
                  opacity="0.7"
                />
              )
            )}

            {/* Shin contoured armor */}
            <path
              d={`M ${kx - side * 6.5} ${ky + 4} L ${kx + side * 7.8} ${ky + 4} L ${ax + side * 5.6} ${ay - 1} L ${ax - side * 5.2} ${ay - 1} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {!compact && (
              <>
                <rect
                  x={ax + side * 0.4 - 2.6}
                  y={ky + 11}
                  width="5.2"
                  height="16"
                  rx="1.6"
                  fill={`url(#bp-metal-${id})`}
                  stroke="var(--bp-seam)"
                  strokeWidth="0.55"
                />
                <line x1={ax + side * 0.4} y1={ky + 13} x2={ax + side * 0.4} y2={ky + 25} stroke="var(--bp-core)" strokeWidth="0.8" opacity="0.55" />
              </>
            )}

            {/* Ankle clevis */}
            <rect
              x={ax - 5.2}
              y={ay - 2.6}
              width="10.4"
              height="6"
              rx="1.8"
              fill={`url(#bp-metal-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw * 0.8}
            />
            {/* Split-sole mechanical foot resting flush on y=196 */}
            <path
              d={`M ${ax - side * 6.2} 190 L ${ax + side * 7.2} 190 L ${ax + side * 11.4} 194.2 L ${ax + side * 11.4} 196 L ${ax - side * 8.2} 196 L ${ax - side * 8.2} 193.5 Z`}
              fill={`url(#bp-metal-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <line x1={ax - side * 7.5} y1="194.5" x2={ax + side * 10.6} y2="194.5" stroke="var(--bp-core)" strokeWidth="1.2" />

            <JointDrum cx={hx} cy={hy} r={6.8} id={id} compact={compact} bolts />
            <JointDrum cx={kx} cy={ky} r={5.8} id={id} compact={compact} bolts />
          </g>
        );
      })}
    </svg>
  );
}

function WheeledHumanoidArt({
  id,
  hasLidar,
  hasDexterousHands,
  compact,
}: Omit<RobotBlueprintArtProps, 'formFactor' | 'uid'> & { id: string }) {
  const sw = compact ? 1.25 : 0.98;
  const seam = compact ? 0.5 : 0.62;
  return (
    <svg viewBox="0 0 180 210" className="bp-art-svg" aria-hidden="true">
      <BlueprintDefs id={id} />

      <ellipse cx="90" cy="197.5" rx="54" ry="5" fill={`url(#bp-shadow-${id})`} />

      {/* Twin-rail vertical telescoping lift column */}
      <rect x="78" y="90" width="24" height="63" rx="2.5" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw} />
      <rect x="85.5" y="92" width="9" height="58" rx="1.5" fill="var(--bp-core)" opacity="0.88" />
      {!compact && (
        <>
          <line x1="81.5" y1="95" x2="81.5" y2="148" stroke="var(--bp-shell-hi)" strokeWidth="1.1" opacity="0.7" />
          <line x1="98.5" y1="95" x2="98.5" y2="148" stroke="var(--bp-shell-hi)" strokeWidth="1.1" opacity="0.7" />
          {[100, 108, 116, 124, 132, 140].map((yy) => (
            <line key={yy} x1="87.2" y1={yy} x2="92.8" y2={yy} stroke="var(--bp-seam)" strokeWidth="0.9" opacity="0.75" />
          ))}
        </>
      )}

      {/* Collar flange on AMR top deck */}
      <path d="M 68 146 L 112 146 L 116 154 L 64 154 Z" fill={`url(#bp-shell-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.9} strokeLinejoin="round" />

      {/* Neck & optional LiDAR */}
      <rect x="84.5" y="38.5" width="11" height="11" rx="2" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.85} />
      {hasLidar && <CrownLidarPuck cx={90} topY={14.5} id={id} compact={compact} />}

      {/* Head helmet */}
      <path
        d="M 79 16 C 83 12.6, 97 12.6, 101 16 L 103.6 23.5 L 102.4 33.5 C 101.4 38.2, 96.5 41.2, 90 41.2 C 83.5 41.2, 78.6 38.2, 77.6 33.5 L 76.4 23.5 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
      />
      <path
        d="M 78.4 22 C 82 19.8, 98 19.8, 101.6 22 L 101 31.2 C 97.6 33.5, 82.4 33.5, 79 31.2 Z"
        fill={`url(#bp-visor-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth="0.72"
      />
      <circle cx="85" cy="26.8" r={compact ? 1.5 : 1.75} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="0.9" />
      <circle cx="95" cy="26.8" r={compact ? 1.5 : 1.75} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="0.9" />

      {/* Dual 7-DOF manipulator arms */}
      {([-1, 1] as const).map((side) => {
        const sx = 90 + side * 32;
        const sy = 56;
        const ex = 90 + side * 45;
        const ey = 88;
        const wx = 90 + side * 40;
        const wy = 117;
        return (
          <g key={side}>
            <path
              d={`M ${sx - side * 4.5} ${sy + 3} L ${sx + side * 6.5} ${sy + 1} L ${ex + side * 5.2} ${ey - 2} L ${ex - side * 4.8} ${ey - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d={`M ${ex - side * 4.8} ${ey + 3} L ${ex + side * 5.0} ${ey + 2} L ${wx + side * 4.0} ${wy - 2} L ${wx - side * 3.8} ${wy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d={`M ${sx - side * 6} ${sy - 9} Q ${sx + side * 7} ${sy - 11} ${sx + side * 9} ${sy + 1.5} L ${sx + side * 4} ${sy + 4} Q ${sx} ${sy - 3} ${sx - side * 5.5} ${sy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
            />
            <JointDrum cx={sx} cy={sy} r={6.8} id={id} compact={compact} bolts />
            <JointDrum cx={ex} cy={ey} r={5.2} id={id} compact={compact} />
            <rect x={wx - 4} y={wy - 3.2} width="8" height="4.6" rx="1.6" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.78} />
            <MechanicalHand x={wx} y={wy + 1.5} side={side} id={id} dexterous={hasDexterousHands} compact={compact} />
          </g>
        );
      })}

      {/* Sculpted upper torso */}
      <path
        d="M 63 49.5 L 74 46.5 L 106 46.5 L 117 49.5 L 113 84 L 102 93 L 78 93 L 67 84 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <rect x="82.5" y="54" width="15" height="26" rx="2.4" fill="var(--bp-core)" stroke="var(--bp-stroke)" strokeWidth="0.7" />
      <line x1="86" y1="58" x2="94" y2="58" stroke="var(--bp-accent)" strokeWidth={compact ? 1.5 : 1.7} strokeLinecap="round" />
      {!compact && (
        <>
          <line x1="85.5" y1="63" x2="94.5" y2="63" stroke="var(--bp-seam)" strokeWidth="0.9" />
          <line x1="85.5" y1="66.5" x2="94.5" y2="66.5" stroke="var(--bp-seam)" strokeWidth="0.9" />
          <line x1="85.5" y1="70" x2="94.5" y2="70" stroke="var(--bp-seam)" strokeWidth="0.9" />
          <line x1="68" y1="55" x2="80" y2="67" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.65" />
          <line x1="112" y1="55" x2="100" y2="67" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.65" />
        </>
      )}

      {/* Low-profile AMR wheeled base */}
      <path
        d="M 46 154 L 134 154 L 141 163 L 141 180 C 141 183, 138 185, 135 185 L 45 185 C 42 185, 39 183, 39 180 L 39 163 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Top chamfer bevel */}
      <line x1="48" y1="158.5" x2="132" y2="158.5" stroke="var(--bp-seam)" strokeWidth={seam} />
      {/* Recessed 360-degree safety LiDAR band */}
      <rect x="42" y="164" width="96" height="8.5" rx="2" fill="var(--bp-visor-lo)" stroke="var(--bp-stroke)" strokeWidth="0.7" />
      <line x1="46" y1="168.2" x2="134" y2="168.2" stroke="var(--bp-accent)" strokeWidth={compact ? 1.4 : 1.7} strokeLinecap="round" opacity="0.92" />
      {/* Center status panel */}
      <rect x="77" y="175.5" width="26" height="5" rx="1.5" fill={`url(#bp-metal-${id})`} stroke="var(--bp-seam)" strokeWidth="0.55" />

      {/* Heavy-duty wheel pods resting flush on y=196 */}
      {[56, 124].map((wx) => (
        <g key={wx}>
          <rect x={wx - 11.5} y="181" width="23" height="10" rx="3" fill="var(--bp-core)" stroke="var(--bp-stroke)" strokeWidth={sw * 0.8} />
          <circle cx={wx} cy="187.5" r="8.5" fill="#1e293b" stroke="var(--bp-stroke)" strokeWidth={sw} />
          <circle cx={wx} cy="187.5" r="4.6" fill={`url(#bp-metal-${id})`} stroke="var(--bp-seam)" strokeWidth="0.75" />
          <circle cx={wx} cy="187.5" r="2.0" fill="var(--bp-accent)" />
        </g>
      ))}
      {/* Small center omni stabilizer wheel */}
      <rect x="85.5" y="184" width="9" height="12" rx="3" fill="#1e293b" stroke="var(--bp-stroke)" strokeWidth={sw * 0.7} />
    </svg>
  );
}

function QuadrupedArt({
  id,
  hasLidar,
  compact,
}: Omit<RobotBlueprintArtProps, 'formFactor' | 'uid'> & { id: string }) {
  const sw = compact ? 1.25 : 0.98;
  const seam = compact ? 0.5 : 0.62;
  return (
    <svg viewBox="0 0 210 165" className="bp-art-svg" aria-hidden="true">
      <BlueprintDefs id={id} />

      <ellipse cx="104" cy="153.5" rx="68" ry="5" fill={`url(#bp-shadow-${id})`} />

      {/* Far-side background legs for orthographic depth */}
      <g opacity="0.5">
        {/* Far rear leg */}
        <path d="M 68 69 L 76 69 L 60 107 L 51 104 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.78} strokeLinejoin="round" />
        <path d="M 52 105 L 59 107 L 76 144 L 70 146 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.78} strokeLinejoin="round" />
        <circle cx="73" cy="145" r="3.6" fill="var(--bp-core)" stroke="var(--bp-stroke)" strokeWidth="0.7" />
        {/* Far front leg */}
        <path d="M 148 69 L 156 69 L 141 107 L 132 104 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.78} strokeLinejoin="round" />
        <path d="M 133 105 L 141 107 L 158 144 L 152 146 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.78} strokeLinejoin="round" />
        <circle cx="155" cy="145" r="3.6" fill="var(--bp-core)" stroke="var(--bp-stroke)" strokeWidth="0.7" />
      </g>

      {/* Low-profile grab rail */}
      <path d="M 76 52 L 80 47.5 L 122 47.5 L 126 52" fill="none" stroke={`url(#bp-metal-${id})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Dorsal 3D LiDAR puck */}
      {hasLidar && <CrownLidarPuck cx={143} topY={51.5} id={id} compact={compact} />}

      {/* Main horizontal avionics chassis facing right */}
      <path
        d="M 44 59 L 54 51.5 L 153 51.5 L 166 57.5 L 168 69 L 160 79.5 L 51 79.5 L 42 71 Z"
        fill={`url(#bp-shell-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Top deck panel strip */}
      <path d="M 55 51.5 L 152 51.5 L 159 56.5 L 50 56.5 Z" fill="var(--bp-shell-hi)" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.88" />
      {/* Dark recessed belly skid & battery bay */}
      <path d="M 62 72.5 L 136 72.5 L 132 79.5 L 66 79.5 Z" fill="var(--bp-core)" opacity="0.86" />
      <line x1="76" y1="76" x2="122" y2="76" stroke="var(--bp-accent)" strokeWidth={compact ? 1.1 : 1.3} strokeLinecap="round" opacity="0.82" />
      {/* Side armor cooling vents */}
      <rect x="74" y="60.5" width="44" height="9" rx="2" fill="var(--bp-core)" opacity="0.72" />
      {!compact &&
        [79, 85, 91, 97, 103, 109, 113].map((vx) => (
          <line key={vx} x1={vx} y1="62.2" x2={vx - 2.5} y2="67.8" stroke="var(--bp-metal-hi)" strokeWidth="1.05" />
        ))}
      {/* Front angled stereo depth camera head */}
      <path
        d="M 157 57.5 L 175 60.5 L 174 71.5 L 158 75 Z"
        fill={`url(#bp-visor-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <circle cx="166.5" cy="65.8" r={compact ? 2.1 : 2.5} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="1.05" />
      {!compact && <circle cx="166.5" cy="65.8" r="0.8" fill="#93c5fd" />}

      {/* Near-side rear leg */}
      <g>
        <path
          d="M 50 71 L 64 71 L 46 111 L 34 107 Z"
          fill={`url(#bp-shell-${id})`}
          stroke="var(--bp-stroke)"
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M 36 108 L 44 111 L 58 147 L 51 149 Z"
          fill={`url(#bp-metal-${id})`}
          stroke="var(--bp-stroke)"
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx="54.5" cy="147.6" r="4.4" fill="#1e293b" stroke="var(--bp-stroke)" strokeWidth={sw * 0.9} />
        <JointDrum cx={57} cy={71} r={9.2} id={id} compact={compact} bolts />
        <JointDrum cx={40} cy={109} r={5.8} id={id} compact={compact} />
      </g>

      {/* Near-side front leg */}
      <g>
        <path
          d="M 131 71 L 145 71 L 127 111 L 115 107 Z"
          fill={`url(#bp-shell-${id})`}
          stroke="var(--bp-stroke)"
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M 117 108 L 125 111 L 139 147 L 132 149 Z"
          fill={`url(#bp-metal-${id})`}
          stroke="var(--bp-stroke)"
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx="135.5" cy="147.6" r="4.4" fill="#1e293b" stroke="var(--bp-stroke)" strokeWidth={sw * 0.9} />
        <JointDrum cx={138} cy={71} r={9.2} id={id} compact={compact} bolts />
        <JointDrum cx={121} cy={109} r={5.8} id={id} compact={compact} />
      </g>
    </svg>
  );
}

function UpperBodyHumanoidArt({
  id,
  hasLidar,
  hasDexterousHands,
  compact,
}: Omit<RobotBlueprintArtProps, 'formFactor' | 'uid'> & { id: string }) {
  const sw = compact ? 1.25 : 0.98;
  const seam = compact ? 0.5 : 0.62;
  return (
    <svg viewBox="0 0 200 175" className="bp-art-svg" aria-hidden="true">
      <BlueprintDefs id={id} />

      <ellipse cx="100" cy="161.5" rx="58" ry="4.5" fill={`url(#bp-shadow-${id})`} />

      {/* Neck & optional LiDAR */}
      <rect x="93.5" y="45" width="13" height="12" rx="2" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.85} />
      {hasLidar && <CrownLidarPuck cx={100} topY={17} id={id} compact={compact} />}

      {/* Head */}
      <path
        d="M 88 18.5 C 93 14.8, 107 14.8, 112 18.5 L 115 26.5 L 113.5 38 C 112.5 43.2, 107 46.5, 100 46.5 C 93 46.5, 87.5 43.2, 86.5 38 L 85 26.5 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
      />
      <path
        d="M 87.2 25 C 91.5 22.6, 108.5 22.6, 112.8 25 L 112 35.5 C 108 38, 92 38, 88 35.5 Z"
        fill={`url(#bp-visor-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth="0.72"
      />
      <circle cx="94.5" cy="30.2" r={compact ? 1.6 : 1.9} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="0.95" />
      <circle cx="105.5" cy="30.2" r={compact ? 1.6 : 1.9} fill="#0b1220" stroke="var(--bp-accent)" strokeWidth="0.95" />

      {/* Dual 7-DOF arms */}
      {([-1, 1] as const).map((side) => {
        const sx = 100 + side * 38;
        const sy = 67;
        const ex = 100 + side * 56;
        const ey = 101;
        const wx = 100 + side * 48;
        const wy = 132;
        return (
          <g key={side}>
            <path
              d={`M ${sx - side * 5} ${sy + 3} L ${sx + side * 7.5} ${sy + 1} L ${ex + side * 6} ${ey - 2} L ${ex - side * 5.2} ${ey - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d={`M ${ex - side * 5.2} ${ey + 3} L ${ex + side * 5.8} ${ey + 2} L ${wx + side * 4.2} ${wy - 2} L ${wx - side * 4.2} ${wy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d={`M ${sx - side * 7} ${sy - 10} Q ${sx + side * 8} ${sy - 12} ${sx + side * 11} ${sy + 2} L ${sx + side * 5} ${sy + 4.5} Q ${sx} ${sy - 3.5} ${sx - side * 6.5} ${sy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
            />
            <JointDrum cx={sx} cy={sy} r={8.0} id={id} compact={compact} bolts />
            <JointDrum cx={ex} cy={ey} r={6.0} id={id} compact={compact} />
            <rect x={wx - 4.4} y={wy - 3.4} width="8.8" height="4.8" rx="1.6" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.78} />
            <MechanicalHand x={wx} y={wy + 1.5} side={side} id={id} dexterous={hasDexterousHands} compact={compact} scale={1.06} />
          </g>
        );
      })}

      {/* Sculpted wide upper torso */}
      <path
        d="M 68 57 L 82 53.5 L 118 53.5 L 132 57 L 126 105 L 114 117 L 86 117 L 74 105 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <rect x="91" y="62.5" width="18" height="31" rx="2.8" fill="var(--bp-core)" stroke="var(--bp-stroke)" strokeWidth="0.72" />
      <line x1="95" y1="67.5" x2="105" y2="67.5" stroke="var(--bp-accent)" strokeWidth={compact ? 1.6 : 1.8} strokeLinecap="round" />
      {!compact && (
        <>
          <line x1="94.5" y1="73" x2="105.5" y2="73" stroke="var(--bp-seam)" strokeWidth="0.95" />
          <line x1="94.5" y1="77" x2="105.5" y2="77" stroke="var(--bp-seam)" strokeWidth="0.95" />
          <line x1="94.5" y1="81" x2="105.5" y2="81" stroke="var(--bp-seam)" strokeWidth="0.95" />
          <line x1="73" y1="64" x2="88" y2="79" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.65" />
          <line x1="127" y1="64" x2="112" y2="79" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.65" />
        </>
      )}

      {/* Lower flange & CNC machined pedestal mounting plate */}
      <rect x="82" y="117" width="36" height="20" rx="2.5" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw} />
      <rect x="58" y="137" width="84" height="15" rx="2.5" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw} />
      <line x1="60" y1="141.5" x2="140" y2="141.5" stroke="var(--bp-shell-hi)" strokeWidth="0.9" opacity="0.55" />
      {/* Hex mounting bolts */}
      {[67, 81, 119, 133].map((bx) => (
        <circle key={bx} cx={bx} cy="146.5" r="2.1" fill="var(--bp-core)" stroke="var(--bp-seam)" strokeWidth="0.7" />
      ))}
      {/* Leveling mount feet flush on y=160 */}
      <rect x="64" y="152" width="16" height="8" rx="1.5" fill="#1e293b" stroke="var(--bp-stroke)" strokeWidth={sw * 0.75} />
      <rect x="120" y="152" width="16" height="8" rx="1.5" fill="#1e293b" stroke="var(--bp-stroke)" strokeWidth={sw * 0.75} />
    </svg>
  );
}

function AndroidArt({
  id,
  hasDexterousHands,
  compact,
}: Omit<RobotBlueprintArtProps, 'formFactor' | 'uid'> & { id: string }) {
  const sw = compact ? 1.2 : 0.92;
  const seam = compact ? 0.45 : 0.56;
  return (
    <svg viewBox="0 0 180 210" className="bp-art-svg" aria-hidden="true">
      <BlueprintDefs id={id} />

      <ellipse cx="90" cy="197.5" rx="38" ry="4.4" fill={`url(#bp-shadow-${id})`} />

      {/* Exposed multi-ring titanium neck */}
      <rect x="85.8" y="38.5" width="8.4" height="12" rx="2" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.8} />
      {!compact && (
        <>
          <line x1="86.5" y1="42" x2="93.5" y2="42" stroke="var(--bp-accent)" strokeWidth="0.8" opacity="0.8" />
          <line x1="86.5" y1="45.5" x2="93.5" y2="45.5" stroke="var(--bp-seam)" strokeWidth="0.75" />
        </>
      )}

      {/* Sculpted porcelain-composite bionic head */}
      <path
        d="M 81.5 16.5 C 85.5 12, 94.5 12, 98.5 16.5 C 101 20, 100.8 29, 98.8 34 C 96.8 38.6, 93.4 41.2, 90 41.2 C 86.6 41.2, 83.2 38.6, 81.2 34 C 79.2 29, 79 20, 81.5 16.5 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
      />
      {/* Delicate industrial temple seam & facial optics */}
      <path d="M 80.5 23 Q 85.2 21.8 88.2 23.2" fill="none" stroke="var(--bp-seam)" strokeWidth="0.65" opacity="0.55" />
      <path d="M 99.5 23 Q 94.8 21.8 91.8 23.2" fill="none" stroke="var(--bp-seam)" strokeWidth="0.65" opacity="0.55" />
      <ellipse cx="86.3" cy="26.2" rx="1.95" ry="1.05" fill="var(--bp-visor-lo)" />
      <ellipse cx="93.7" cy="26.2" rx="1.95" ry="1.05" fill="var(--bp-visor-lo)" />
      <circle cx="86.3" cy="26.2" r="0.68" fill="var(--bp-accent)" />
      <circle cx="93.7" cy="26.2" r="0.68" fill="var(--bp-accent)" />
      {!compact && (
        <>
          <path d="M 90 25.5 L 90 31.4" stroke="var(--bp-seam)" strokeWidth="0.55" opacity="0.5" />
          <path d="M 87.2 34.4 Q 90 35.1 92.8 34.4" fill="none" stroke="var(--bp-seam)" strokeWidth="0.58" opacity="0.55" />
          <path d="M 81.2 21.0 Q 84 17.8 90 17.6 Q 96 17.8 98.8 21.0" fill="none" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.45" />
        </>
      )}

      {/* Sculpted curved collar yoke & waist column */}
      <path d="M 78 48.5 Q 90 52.5 102 48.5 L 101 52 L 79 52 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.72} />
      <path d="M 81.5 83 L 98.5 83 L 96.5 101 L 83.5 101 Z" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.85} />

      {/* Arms */}
      {([-1, 1] as const).map((side) => {
        const sx = 90 + side * 29;
        const sy = 55;
        const ex = 90 + side * 38;
        const ey = 87;
        const wx = 90 + side * 42;
        const wy = 117;
        return (
          <g key={side}>
            <path
              d={`M ${sx - side * 4} ${sy + 2} L ${sx + side * 5.2} ${sy + 2} L ${ex + side * 4.2} ${ey - 2} L ${ex - side * 3.8} ${ey - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
            />
            <path
              d={`M ${ex - side * 3.8} ${ey + 2} L ${ex + side * 4.0} ${ey + 2} L ${wx + side * 3.0} ${wy - 2} L ${wx - side * 3.0} ${wy - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
            />
            <JointDrum cx={sx} cy={sy} r={5.4} id={id} compact={compact} />
            <JointDrum cx={ex} cy={ey} r={4.2} id={id} compact={compact} />
            <rect x={wx - 3.2} y={wy - 2.6} width="6.4" height="3.8" rx="1.4" fill={`url(#bp-metal-${id})`} stroke="var(--bp-stroke)" strokeWidth={sw * 0.72} />
            <MechanicalHand x={wx} y={wy + 1.2} side={side} id={id} dexterous={hasDexterousHands} compact={compact} scale={0.92} />
          </g>
        );
      })}

      {/* Sculpted curved thorax */}
      <path
        d="M 67 51 C 74 47.5, 106 47.5, 113 51 C 115 62, 110 77, 103 86 L 77 86 C 70 77, 65 62, 67 51 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
      />
      <path d="M 73 56 Q 90 62 107 56" fill="none" stroke="var(--bp-seam)" strokeWidth={seam} opacity="0.72" />
      <circle cx="90" cy="66" r={compact ? 2.4 : 2.8} fill="var(--bp-core)" stroke="var(--bp-accent)" strokeWidth="1" />

      {/* Refined pelvis */}
      <path
        d="M 74 99 L 106 99 L 109 111 L 94 120 L 86 120 L 71 111 Z"
        fill={`url(#bp-shell-h-${id})`}
        stroke="var(--bp-stroke)"
        strokeWidth={sw}
      />

      {/* Slender sculpted legs */}
      {([-1, 1] as const).map((side) => {
        const hx = 90 + side * 14;
        const hy = 113;
        const kx = 90 + side * 16;
        const ky = 154;
        const ax = 90 + side * 18;
        const ay = 187;
        return (
          <g key={side}>
            <path
              d={`M ${hx - side * 6.4} ${hy + 2} L ${hx + side * 8.6} ${hy + 2} L ${kx + side * 6.2} ${ky - 2} L ${kx - side * 5.2} ${ky - 2} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
            />
            <path
              d={`M ${kx - side * 5.2} ${ky + 3} L ${kx + side * 6.2} ${ky + 3} L ${ax + side * 4.5} ${ay - 1} L ${ax - side * 4.0} ${ay - 1} Z`}
              fill={`url(#bp-shell-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
            />
            <path
              d={`M ${ax - side * 4.8} 190.5 L ${ax + side * 6.5} 190.5 L ${ax + side * 9.8} 194.5 L ${ax + side * 9.8} 196 L ${ax - side * 6.2} 196 Z`}
              fill={`url(#bp-metal-${id})`}
              stroke="var(--bp-stroke)"
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <JointDrum cx={hx} cy={hy} r={5.2} id={id} compact={compact} />
            <JointDrum cx={kx} cy={ky} r={4.4} id={id} compact={compact} />
          </g>
        );
      })}
    </svg>
  );
}

export function RobotBlueprintArt({
  formFactor,
  uid,
  hasLidar,
  isLinearActuator,
  hasDexterousHands,
  compact,
}: RobotBlueprintArtProps) {
  const reactId = useId();
  const id = sanitizeId(`${uid}-${reactId}`);

  if (formFactor === 'quadruped_cheetahroid') {
    return <QuadrupedArt id={id} hasLidar={hasLidar} compact={compact} />;
  }
  if (formFactor === 'wheeled_humanoid') {
    return <WheeledHumanoidArt id={id} hasLidar={hasLidar} hasDexterousHands={hasDexterousHands} compact={compact} />;
  }
  if (formFactor === 'upper_body_humanoid') {
    return <UpperBodyHumanoidArt id={id} hasLidar={hasLidar} hasDexterousHands={hasDexterousHands} compact={compact} />;
  }
  if (formFactor === 'android') {
    return <AndroidArt id={id} hasDexterousHands={hasDexterousHands} compact={compact} />;
  }
  return (
    <BipedalHumanoidArt
      id={id}
      hasLidar={hasLidar}
      isLinearActuator={isLinearActuator}
      hasDexterousHands={hasDexterousHands}
      compact={compact}
    />
  );
}
