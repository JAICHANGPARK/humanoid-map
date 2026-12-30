import { useEffect, useState } from 'react';
import type { RobotRecord } from '../types/data';

interface RobotVisualProps {
  robot: RobotRecord;
  variant: 'hero' | 'thumb';
  formFactorLabel: (ff: string) => string;
  t: (key: string, fallback?: string) => string;
}

function BlueprintSilhouette({ formFactor }: { formFactor: string }) {
  const stroke = 'currentColor';
  if (formFactor === 'quadruped_cheetahroid') {
    return (
      <g stroke={stroke} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Torso */}
        <rect x="38" y="38" width="54" height="18" rx="4" fill="var(--surface)" />
        {/* Sensor head */}
        <path d="M92 43 L103 40 L105 49 L92 50 Z" fill="var(--surface)" />
        <circle cx="99" cy="44" r="1.4" fill="var(--accent)" stroke="none" />
        {/* Legs */}
        <path d="M46 56 L40 74 L46 92" />
        <path d="M54 56 L48 74 L54 92" opacity="0.55" />
        <path d="M84 56 L92 73 L86 92" />
        <path d="M76 56 L84 73 L78 92" opacity="0.55" />
        {/* Joints */}
        <circle cx="46" cy="56" r="2.2" fill="var(--accent)" stroke="none" />
        <circle cx="84" cy="56" r="2.2" fill="var(--accent)" stroke="none" />
        <circle cx="40" cy="74" r="1.8" fill="var(--surface)" />
        <circle cx="92" cy="73" r="1.8" fill="var(--surface)" />
        {/* Ground line */}
        <line x1="24" y1="92" x2="116" y2="92" strokeDasharray="3 3" opacity="0.45" />
      </g>
    );
  }

  if (formFactor === 'wheeled_humanoid') {
    return (
      <g stroke={stroke} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Head */}
        <rect x="61" y="13" width="18" height="14" rx="5" fill="var(--surface)" />
        <line x1="65" y1="20" x2="75" y2="20" stroke="var(--accent)" strokeWidth="2" />
        {/* Neck & torso */}
        <line x1="70" y1="27" x2="70" y2="32" />
        <path d="M54 32 L86 32 L82 60 L58 60 Z" fill="var(--surface)" />
        {/* Arms */}
        <path d="M54 35 L43 49 L40 66" />
        <path d="M86 35 L97 49 L100 66" />
        <circle cx="54" cy="35" r="2" fill="var(--accent)" stroke="none" />
        <circle cx="86" cy="35" r="2" fill="var(--accent)" stroke="none" />
        {/* Pedestal */}
        <rect x="64" y="60" width="12" height="18" fill="var(--surface)" />
        {/* Wheeled base */}
        <rect x="47" y="78" width="46" height="9" rx="3" fill="var(--surface)" />
        <circle cx="56" cy="88.5" r="4.5" fill="var(--surface)" />
        <circle cx="84" cy="88.5" r="4.5" fill="var(--surface)" />
        <circle cx="56" cy="88.5" r="1.4" fill="var(--accent)" stroke="none" />
        <circle cx="84" cy="88.5" r="1.4" fill="var(--accent)" stroke="none" />
        <line x1="24" y1="93" x2="116" y2="93" strokeDasharray="3 3" opacity="0.45" />
      </g>
    );
  }

  if (formFactor === 'upper_body_humanoid') {
    return (
      <g stroke={stroke} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Head */}
        <rect x="60" y="18" width="20" height="15" rx="6" fill="var(--surface)" />
        <line x1="65" y1="25" x2="75" y2="25" stroke="var(--accent)" strokeWidth="2" />
        {/* Torso */}
        <path d="M52 38 L88 38 L84 68 L56 68 Z" fill="var(--surface)" />
        {/* Arms */}
        <path d="M52 42 L38 56 L36 74" />
        <path d="M88 42 L102 56 L104 74" />
        <circle cx="52" cy="42" r="2.2" fill="var(--accent)" stroke="none" />
        <circle cx="88" cy="42" r="2.2" fill="var(--accent)" stroke="none" />
        <circle cx="38" cy="56" r="1.8" fill="var(--surface)" />
        <circle cx="102" cy="56" r="1.8" fill="var(--surface)" />
        {/* Mount plate */}
        <rect x="46" y="68" width="48" height="8" rx="2" fill="var(--surface)" />
        <line x1="34" y1="82" x2="106" y2="82" strokeDasharray="3 3" opacity="0.45" />
        <line x1="60" y1="76" x2="60" y2="82" />
        <line x1="80" y1="76" x2="80" y2="82" />
      </g>
    );
  }

  const isAndroid = formFactor === 'android';
  return (
    <g stroke={stroke} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Head */}
      {isAndroid ? (
        <>
          <ellipse cx="70" cy="19" rx="7.5" ry="9" fill="var(--surface)" />
          <circle cx="67.5" cy="17.5" r="0.9" fill="var(--accent)" stroke="none" />
          <circle cx="72.5" cy="17.5" r="0.9" fill="var(--accent)" stroke="none" />
          <path d="M67.5 22.5 Q70 24 72.5 22.5" strokeWidth="1" />
        </>
      ) : (
        <>
          <rect x="61" y="11" width="18" height="14" rx="5.5" fill="var(--surface)" />
          <line x1="65" y1="18" x2="75" y2="18" stroke="var(--accent)" strokeWidth="2" />
        </>
      )}
      <line x1="70" y1="26" x2="70" y2="30" />
      {/* Torso */}
      <path d="M55 30 L85 30 L80 56 L60 56 Z" fill="var(--surface)" />
      <rect x="63" y="36" width="14" height="9" rx="2" opacity="0.4" />
      {/* Arms */}
      <path d="M55 33 L44 48 L42 63" />
      <path d="M85 33 L96 48 L98 63" />
      <circle cx="55" cy="33" r="2.1" fill="var(--accent)" stroke="none" />
      <circle cx="85" cy="33" r="2.1" fill="var(--accent)" stroke="none" />
      <circle cx="44" cy="48" r="1.6" fill="var(--surface)" />
      <circle cx="96" cy="48" r="1.6" fill="var(--surface)" />
      {/* Legs */}
      <path d="M62 56 L60 74 L58 91" />
      <path d="M78 56 L80 74 L82 91" />
      <circle cx="62" cy="56" r="2" fill="var(--accent)" stroke="none" />
      <circle cx="78" cy="56" r="2" fill="var(--accent)" stroke="none" />
      <circle cx="60" cy="74" r="1.6" fill="var(--surface)" />
      <circle cx="80" cy="74" r="1.6" fill="var(--surface)" />
      {/* Feet */}
      <line x1="53" y1="91" x2="63" y2="91" strokeWidth="2.2" />
      <line x1="77" y1="91" x2="87" y2="91" strokeWidth="2.2" />
      {/* Ground line */}
      <line x1="24" y1="92" x2="116" y2="92" strokeDasharray="3 3" opacity="0.45" />
    </g>
  );
}

function RobotBlueprint({
  robot,
  variant,
  formFactorLabel,
  t,
}: RobotVisualProps) {
  if (variant === 'thumb') {
    return (
      <div className="robot-thumb-frame robot-thumb-blueprint" aria-hidden="true">
        <svg viewBox="20 6 100 92" className="robot-blueprint-thumb-svg">
          <BlueprintSilhouette formFactor={robot.form_factor} />
        </svg>
      </div>
    );
  }

  return (
    <div className="robot-visual-wrap">
      <div className="robot-visual-frame robot-visual-blueprint">
        <svg
          viewBox="0 0 280 120"
          className="robot-blueprint-svg"
          role="img"
          aria-label={`${robot.name} ${t('spec_blueprint', 'Schematic blueprint')}`}
        >
          {/* Architectural subtle grid */}
          <defs>
            <pattern id={`bp-grid-${robot.id}`} width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M 14 0 L 0 0 0 14" fill="none" stroke="var(--border)" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="280" height="120" fill={`url(#bp-grid-${robot.id})`} />

          {/* Centered silhouette */}
          <g transform="translate(70, 10)">
            <BlueprintSilhouette formFactor={robot.form_factor} />
          </g>

          {/* Left vertical height dimension line */}
          <g stroke="var(--text-muted)" strokeWidth="0.9" fill="var(--text-secondary)">
            <line x1="42" y1="20" x2="42" y2="102" />
            <line x1="37" y1="20" x2="47" y2="20" />
            <line x1="37" y1="102" x2="47" y2="102" />
          </g>
          <text
            x="33"
            y="64"
            textAnchor="end"
            fontSize="10"
            fill="var(--text-secondary)"
            fontFamily="var(--font-sans)"
          >
            {robot.height_cm ? `${robot.height_cm} cm` : 'H n/a'}
          </text>

          {/* Right spec callout lines */}
          <g fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-sans)">
            <text x="196" y="44" fontWeight="600" fill="var(--text)">
              {robot.dof ? `${robot.dof} DOF` : 'DOF n/a'}
            </text>
            <text x="196" y="60">
              {robot.weight_kg ? `${robot.weight_kg} kg` : 'Mass n/a'}
            </text>
            <text x="196" y="76">
              {robot.payload_kg ? `Payload ${robot.payload_kg} kg` : formFactorLabel(robot.form_factor)}
            </text>
          </g>
          <line x1="172" y1="41" x2="190" y2="41" stroke="var(--border-strong)" strokeWidth="0.8" />
          <line x1="172" y1="57" x2="190" y2="57" stroke="var(--border-strong)" strokeWidth="0.8" />
          <line x1="172" y1="73" x2="190" y2="73" stroke="var(--border-strong)" strokeWidth="0.8" />
        </svg>
      </div>
      <div className="robot-visual-caption">
        <span>{t('spec_blueprint', 'Schematic blueprint')}</span>
        <span>{formFactorLabel(robot.form_factor)}</span>
      </div>
    </div>
  );
}

export function RobotVisual(props: RobotVisualProps) {
  const { robot, variant, t } = props;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [robot.id, robot.image_url]);

  if (!robot.image_url || imgFailed) {
    return <RobotBlueprint {...props} />;
  }

  if (variant === 'thumb') {
    return (
      <div className="robot-thumb-frame">
        <img
          src={robot.image_url}
          alt={`${robot.name} (${robot.company})`}
          className="robot-thumb-img"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="robot-visual-wrap">
      <div className="robot-visual-frame">
        <img
          src={robot.image_url}
          alt={`${robot.name} (${robot.company})`}
          className="robot-visual-img"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      </div>
      <div className="robot-visual-caption">
        <span>{t('photo_credit', 'Source')}</span>
        <span>{robot.image_credit || robot.company}</span>
      </div>
    </div>
  );
}
