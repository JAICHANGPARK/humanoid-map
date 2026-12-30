import { useEffect, useState } from 'react';
import type { RobotRecord } from '../types/data';
import { RobotBlueprintArt } from './RobotBlueprintArt';

interface RobotVisualProps {
  robot: RobotRecord;
  variant: 'hero' | 'thumb';
  formFactorLabel: (ff: string) => string;
  t: (key: string, fallback?: string) => string;
}

const STANDING_FORM_FACTORS = new Set(['bipedal_humanoid', 'wheeled_humanoid', 'android']);

function formatCompactCompute(robot: RobotRecord): string | null {
  const raw = robot.compute_gpu_soc || robot.compute_cpu;
  if (!raw) return null;
  const cleaned = raw
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/^NVIDIA\s+Jetson\s+AGX\s+/i, 'AGX ')
    .replace(/^NVIDIA\s+Jetson\s+/i, 'Jetson ')
    .replace(/^NVIDIA\s+/i, '')
    .replace(/\s*\/\s*.+$/, '')
    .replace(/^Discrete\s+edge\s+AI\s+GPU\s+module$/i, 'Edge AI GPU')
    .replace(/^Discrete\s+edge\s+AI\s+compute$/i, 'Edge AI SoC')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || null;
}

function formatCompactActuator(actuator?: string): string | null {
  if (!actuator) return null;
  const s = actuator.toLowerCase();
  if (/qdd/.test(s) && /cable/.test(s)) return 'Cable / QDD';
  if (/qdd/.test(s)) return 'QDD';
  if (/roller|ball\s*screw/.test(s) && /rotary/.test(s)) return 'Rotary + Screw';
  if (/roller|ball\s*screw/.test(s)) return 'Roller screw';
  if (/linear/.test(s) && /rotary/.test(s)) return 'Linear + Rotary';
  if (/linear/.test(s)) return 'Linear drive';
  if (/myofiber/.test(s)) return 'Myofiber';
  if (/hydraulic/.test(s) && /electric/.test(s)) return 'Hybrid hyd.';
  if (/hydraulic/.test(s)) return 'Hydraulic';
  if (/pneumatic/.test(s)) return 'Pneumatic';
  if (/telescopic/.test(s)) return 'Rotary + Lift';
  if (/harmonic|strain/.test(s)) return 'Harmonic';
  if (/cable|tendon/.test(s)) return 'Cable drive';
  if (/electric\s*rotary|rotary/.test(s)) return 'Electric rotary';
  const cleaned = actuator.replace(/\s*\([^)]*\)/g, '').trim();
  return cleaned.length > 14 ? `${cleaned.slice(0, 12).trim()}…` : cleaned;
}

function formatTops(tops?: number | null): string | null {
  if (!tops || !Number.isFinite(tops)) return null;
  return `${tops.toLocaleString('en-US')} TOPS`;
}

function formatCompactSensors(sensors?: string[]): string | null {
  if (!sensors || sensors.length === 0) return null;
  const short = sensors.slice(0, 2).map((s) =>
    s
      .replace(/^Head\s*&\s*wrist\s+/i, '')
      .replace(/^Optional\s+/i, '')
      .replace(/^Torso\s+force-control\s+sensors$/i, 'F/T')
      .replace(/\s+camera$/i, '')
      .replace(/\s+vision$/i, '')
      .replace(/\s+array$/i, '')
      .replace(/Joint encoders/i, 'Encoders')
      .trim(),
  );
  return short.filter(Boolean).join(' · ') || null;
}

function computeHeightMetrics(robot: RobotRecord): {
  scale: number;
  rulerPct: number;
  humanRefRatio: number | null;
} {
  if (!STANDING_FORM_FACTORS.has(robot.form_factor)) {
    const rulerPct = robot.form_factor === 'quadruped_cheetahroid' ? 58 : 76;
    return { scale: 1, rulerPct, humanRefRatio: null };
  }
  if (!robot.height_cm || robot.height_cm <= 0) {
    return { scale: 1, rulerPct: 82, humanRefRatio: null };
  }
  const clampedHeight = Math.max(115, Math.min(210, robot.height_cm));
  const scale = Math.max(0.76, Math.min(1, clampedHeight / 188));
  const rulerPct = Math.round(scale * 84);
  const showRef = robot.height_cm >= 100 && robot.height_cm <= 220;
  const humanRefRatio = showRef ? Math.min(1.08, Math.max(0.6, 175 / robot.height_cm)) : null;
  return { scale, rulerPct, humanRefRatio };
}

function RobotBlueprint({ robot, variant, formFactorLabel, t }: RobotVisualProps) {
  const hasLidar = (robot.sensors || []).some((s) => /lidar/i.test(s));
  const isLinearActuator = /linear|roller|screw|hydraulic/i.test(robot.actuator_type || '');
  const hasDexterousHands = Boolean(robot.hand_dof && !/none|gripper only/i.test(robot.hand_dof));

  if (variant === 'thumb') {
    return (
      <div className="robot-thumb-frame robot-thumb-blueprint" aria-hidden="true">
        <RobotBlueprintArt
          formFactor={robot.form_factor}
          uid={`th-${robot.id}`}
          hasLidar={hasLidar}
          isLinearActuator={isLinearActuator}
          hasDexterousHands={hasDexterousHands}
          compact
        />
      </div>
    );
  }

  const { scale, rulerPct, humanRefRatio } = computeHeightMetrics(robot);
  const actuatorChip = formatCompactActuator(robot.actuator_type);
  const topsChip = formatTops(robot.ai_tops);
  const compactCompute = formatCompactCompute(robot);
  const compactSensors = formatCompactSensors(robot.sensors);
  const isStanding = STANDING_FORM_FACTORS.has(robot.form_factor);
  const heightLabel = robot.height_cm ? `${robot.height_cm} cm` : 'H n/a';
  const showHumanRef = isStanding && humanRefRatio !== null && humanRefRatio <= 1.0 && Math.abs((robot.height_cm || 0) - 175) >= 8;

  const specRows: Array<{ primary: string; meta?: string; emphasize?: boolean }> = [
    {
      primary: robot.dof ? `${robot.dof} DOF` : 'DOF n/a',
      emphasize: true,
    },
    {
      primary: robot.weight_kg ? `${robot.weight_kg} kg` : 'Mass n/a',
      meta: robot.payload_kg ? `Payload ${robot.payload_kg} kg` : undefined,
    },
  ];

  if (compactCompute) {
    specRows.push({
      primary: compactCompute,
      meta: compactSensors || undefined,
    });
  } else if (actuatorChip) {
    specRows.push({
      primary: actuatorChip,
      meta: compactSensors || undefined,
    });
  } else if (compactSensors) {
    specRows.push({
      primary: compactSensors,
    });
  }

  return (
    <div className="robot-visual-wrap">
      <div
        className="robot-visual-frame robot-visual-blueprint"
        role="img"
        aria-label={`${robot.name} ${t('spec_blueprint', 'Schematic blueprint')}`}
      >
        <span className="bp-corner bp-corner-tl" aria-hidden="true" />
        <span className="bp-corner bp-corner-tr" aria-hidden="true" />
        <span className="bp-corner bp-corner-bl" aria-hidden="true" />
        <span className="bp-corner bp-corner-br" aria-hidden="true" />

        <div className="bp-header">
          <span className="bp-header-left">
            <span className="bp-dot" aria-hidden="true" />
            <span>
              {formFactorLabel(robot.form_factor)}
              {robot.release_year ? ` · ${robot.release_year}` : ''}
            </span>
          </span>
          <span className="bp-header-chips">
            {actuatorChip && <span className="bp-chip">{actuatorChip}</span>}
            {topsChip && <span className="bp-chip bp-chip-accent">{topsChip}</span>}
          </span>
        </div>

        <div className="bp-stage">
          <div className="bp-ruler-col">
            <div className="bp-ruler-track" style={{ height: `${rulerPct}%` }}>
              <span className="bp-ruler-cap bp-ruler-cap-top" />
              <span className="bp-ruler-cap bp-ruler-cap-bot" />
              <span className="bp-ruler-val num">{heightLabel}</span>
              {showHumanRef && humanRefRatio !== null && (
                <span
                  className="bp-human-ref"
                  style={{ bottom: `${Math.round(humanRefRatio * 100)}%` }}
                  aria-hidden="true"
                >
                  <span className="bp-human-ref-label num">175</span>
                </span>
              )}
            </div>
          </div>

          <div className="bp-art-col">
            <div className="bp-datum-line" aria-hidden="true" />
            <div
              className={`bp-art-scaler ${isStanding ? 'is-standing' : 'is-wide'}`}
              style={{ height: `${Math.round(scale * 96)}%` }}
            >
              <RobotBlueprintArt
                formFactor={robot.form_factor}
                uid={`hero-${robot.id}`}
                hasLidar={hasLidar}
                isLinearActuator={isLinearActuator}
                hasDexterousHands={hasDexterousHands}
              />
            </div>
          </div>

          <div className="bp-specs-col">
            {specRows.map((row, idx) => (
              <div key={idx} className={`bp-spec-item${row.emphasize ? ' is-primary' : ''}`}>
                <span className="bp-spec-leader" aria-hidden="true" />
                <div className="bp-spec-copy">
                  <span className="bp-spec-val num">{row.primary}</span>
                  {row.meta && <span className="bp-spec-meta">{row.meta}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="robot-visual-caption">
        <span>{t('spec_blueprint', 'Schematic blueprint')}</span>
        <span>
          {formFactorLabel(robot.form_factor)}
          {robot.release_year ? ` · ${robot.release_year}` : ''}
        </span>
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
