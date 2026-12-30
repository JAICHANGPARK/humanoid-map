import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  MapPin,
  Network,
  RotateCcw,
  Star,
} from 'lucide-react';
import type {
  HumanoidDatasetBundle,
  OpenSourceRecord,
  RobotRecord,
  ViewTab,
} from '../types/data';

interface RoadmapViewProps {
  data: HumanoidDatasetBundle;
  onNavigateTab: (tab: ViewTab) => void;
  onOpenDoc: (filename: string) => void;
  onOpenOkf: () => void;
  onLocateRepo: (repo: OpenSourceRecord) => void;
  onLocateRobot: (robot: RobotRecord) => void;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

type TrackId = 'all' | 'explorer' | 'ai' | 'hardware' | 'strategy';

interface StageDef {
  id: string;
  num: string;
  titleKey: string;
  titleFallback: string;
  descKey: string;
  descFallback: string;
  tracks: Exclude<TrackId, 'all'>[];
  repoIds: string[];
  robotIds: string[];
  docs: { filename: string; label: string }[];
  tabLink?: { tab: ViewTab; labelKey: string; fallback: string };
  showOkfButton?: boolean;
}

const STORAGE_KEY = 'humanoid_map_roadmap_v1';

const STAGES: StageDef[] = [
  {
    id: 'stage-01',
    num: '01',
    titleKey: 'rm_s1_title',
    titleFallback: 'Stage 01 · Foundations, Taxonomy & Terminology',
    descKey: 'rm_s1_desc',
    descFallback:
      'Learn how ISO 8373 classifies robots, humanoids, wheeled humanoids, androids, and why the cheetah-inspired QDD quadruped lineage unlocked modern electric bipeds.',
    tracks: ['explorer', 'ai', 'hardware', 'strategy'],
    repoIds: [],
    robotIds: ['unitree-r1'],
    docs: [{ filename: '07-robotics-taxonomy-and-glossary.md', label: '07. Taxonomy' }],
    tabLink: { tab: 'media', labelKey: 'rm_open_glossary', fallback: 'Open glossary' },
    showOkfButton: true,
  },
  {
    id: 'stage-02',
    num: '02',
    titleKey: 'rm_s2_title',
    titleFallback: 'Stage 02 · Hardware Anatomy, Actuators & BOM',
    descKey: 'rm_s2_desc',
    descFallback:
      'Inspect why actuators (55%) and dexterous hands (18%) dominate cost, compare QDD rotary joints vs planetary roller screws, and explore open-hardware humanoids.',
    tracks: ['explorer', 'hardware'],
    repoIds: ['toddlerbot', 'gh-unitreerobotics-unitree-sdk2'],
    robotIds: ['berkeley-humanoid-platform', 'kscale-kbot', 'unitree-r1', 'engineai-pm01'],
    docs: [{ filename: '03-global-market-size-and-robots.md', label: '03. Market & BOM' }],
    tabLink: { tab: 'robots', labelKey: 'nav_robots', fallback: 'Robots' },
  },
  {
    id: 'stage-03',
    num: '03',
    titleKey: 'rm_s3_title',
    titleFallback: 'Stage 03 · Physics Simulation & Sim-to-Real RL',
    descKey: 'rm_s3_desc',
    descFallback:
      'Start at $0 hardware cost using MuJoCo, MuJoCo Playground, Unitree RL Gym, and Humanoid-Gym to train bipedal walking and recovery policies in parallel.',
    tracks: ['explorer', 'ai'],
    repoIds: [
      'mujoco',
      'mujoco-playground',
      'gh-google-deepmind-mujoco-menagerie',
      'unitree-rl-gym',
      'humanoid-gym',
      'gh-unitreerobotics-unitree-sim-isaaclab',
    ],
    robotIds: [],
    docs: [{ filename: '01-research-landscape-and-papers.md', label: '01. Research' }],
    tabLink: { tab: 'research', labelKey: 'nav_research', fallback: 'Research' },
  },
  {
    id: 'stage-04',
    num: '04',
    titleKey: 'rm_s4_title',
    titleFallback: 'Stage 04 · Whole-Body Control & Middleware',
    descKey: 'rm_s4_desc',
    descFallback:
      'Bridge simulation to real hardware with rigid-body dynamics (Pinocchio), optimal control (OCS2, MJPC), ros2_control, and Unitree SDK2.',
    tracks: ['ai', 'hardware'],
    repoIds: [
      'pinocchio',
      'ocs2',
      'mujoco-mpc',
      'gh-unitreerobotics-unitree-sdk2',
      'gh-ros-controls-ros2-control',
      'openloong-dyn-control',
    ],
    robotIds: [],
    docs: [{ filename: '02-opensource-and-repositories.md', label: '02. Open source' }],
    tabLink: { tab: 'opensource', labelKey: 'nav_opensource', fallback: 'Open source' },
  },
  {
    id: 'stage-05',
    num: '05',
    titleKey: 'rm_s5_title',
    titleFallback: 'Stage 05 · Teleoperation, Datasets & VLA Models',
    descKey: 'rm_s5_desc',
    descFallback:
      'Collect demonstrations and fine-tune generalist vision-language-action policies using LeRobot, OpenPi (pi0), OpenVLA, Mobile ALOHA, and AgiBot-World.',
    tracks: ['ai'],
    repoIds: [
      'lerobot',
      'openpi',
      'openvla',
      'gh-markfzp-mobile-aloha',
      'agibot-world',
      'gh-unitreerobotics-xr-teleoperate',
      'humanplus',
    ],
    robotIds: [],
    docs: [{ filename: '02-opensource-and-repositories.md', label: '02. Open source' }],
    tabLink: { tab: 'opensource', labelKey: 'nav_opensource', fallback: 'Open source' },
  },
  {
    id: 'stage-06',
    num: '06',
    titleKey: 'rm_s6_title',
    titleFallback: 'Stage 06 · Safety Standards, Market & Global Ecosystem',
    descKey: 'rm_s6_desc',
    descFallback:
      "Navigate ISO 10218:2025, draft ISO 25785-1 dynamic zoning, EU Machinery Regulation (2027), China's 4-cluster supply chain, and global capital flows.",
    tracks: ['explorer', 'strategy'],
    repoIds: [],
    robotIds: ['unitree-g1', 'unitree-h1', 'booster-t1', 'tesla-optimus', 'figure-03'],
    docs: [
      { filename: '05-global-policies-and-regulations.md', label: '05. Policies & ISO' },
      { filename: '09-china-humanoid-deep-dive.md', label: '09. China Deep Dive' },
    ],
    tabLink: { tab: 'capital', labelKey: 'nav_capital', fallback: 'Capital' },
    showOkfButton: true,
  },
];

const BUDGET_TIERS = [
  {
    key: 'rm_tier0_title',
    fallback: 'Tier 0 ($0): Simulation only',
    stack: 'MuJoCo, MuJoCo Playground, Unitree RL Gym, Humanoid-Gym, Isaac Lab, LeRobot tutorials',
    goal: 'Train a bipedal walking & push-recovery policy in simulation and reproduce a VLA baseline.',
  },
  {
    key: 'rm_tier1_title',
    fallback: 'Tier 1 ($250 to $1,000): Desktop arm & teleop',
    stack: 'SO-100 / SO-101 dual arms, USB cameras, LeRobot leader-follower teleop, OpenPi / ACT',
    goal: 'Record 50 to 100 real-world manipulation episodes and deploy your first learned policy.',
  },
  {
    key: 'rm_tier2_title',
    fallback: 'Tier 2 ($5,000 to $16,000): Entry bipedal humanoid',
    stack: 'Unitree R1 ($5.9k+), Berkeley Humanoid Lite, K-Bot, EngineAI PM01 (~$12k), Unitree G1 ($16k+)',
    goal: 'Run sim-to-real locomotion, whole-body SDK control, and custom dexterous hand tests.',
  },
  {
    key: 'rm_tier3_title',
    fallback: 'Tier 3 ($30,000+): Full-size pilot & fleet',
    stack: 'Booster T1 (~$30k), Unitree H1 ($90k), Optimus / Figure / Walker enterprise pilots, ISO 10218:2025 cell',
    goal: 'Industrial safety validation, heterogeneous data collection, and multi-robot fleet deployment.',
  },
];

function loadCompleted(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function RoadmapView({
  data,
  onNavigateTab,
  onOpenDoc,
  onOpenOkf,
  onLocateRepo,
  onLocateRobot,
  formatNumber,
  t,
}: RoadmapViewProps) {
  const [track, setTrack] = useState<TrackId>('all');
  const [completed, setCompleted] = useState<string[]>(() => loadCompleted());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // ignore storage errors
    }
  }, [completed]);

  const repoById = useMemo(
    () => new Map(data.opensource.map((o) => [o.id, o])),
    [data.opensource]
  );

  const robotById = useMemo(
    () => new Map(data.robots.map((r) => [r.id, r])),
    [data.robots]
  );

  const visibleStages = useMemo(
    () => (track === 'all' ? STAGES : STAGES.filter((s) => s.tracks.includes(track))),
    [track]
  );

  const doneCount = completed.filter((id) => STAGES.some((s) => s.id === id)).length;
  const pct = Math.round((doneCount / STAGES.length) * 100);

  const toggleStage = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const trackTabs: { id: TrackId; key: string; fallback: string }[] = [
    { id: 'all', key: 'rm_track_all', fallback: 'All tracks' },
    { id: 'explorer', key: 'rm_track_explorer', fallback: 'Explorer' },
    { id: 'ai', key: 'rm_track_ai', fallback: 'AI & Simulation' },
    { id: 'hardware', key: 'rm_track_hardware', fallback: 'Hardware & BOM' },
    { id: 'strategy', key: 'rm_track_strategy', fallback: 'Strategy & Capital' },
  ];

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('roadmap_title', 'Humanoid Robotics Roadmap')}</h1>
            <p className="page-subtitle">
              {t(
                'roadmap_subtitle',
                'Structured 6-stage learning and building path wired directly to live repositories, papers, hardware platforms, and standards in this atlas.'
              )}
            </p>
          </div>
          <div className="roadmap-header-actions">
            <button type="button" className="export-btn" onClick={onOpenOkf}>
              <Network size={14} /> {t('rm_open_okf', 'Explore OKF graph')}
            </button>
            <button type="button" className="export-btn" onClick={() => onNavigateTab('map')}>
              <MapPin size={14} /> {t('rm_open_tab', 'Explore in atlas')}
            </button>
          </div>
        </div>

        {/* Track Filter + Progress Bar */}
        <div className="roadmap-toolbar">
          <div className="segmented" role="group" aria-label={t('nav_roadmap', 'Roadmap')}>
            {trackTabs.map((tr) => (
              <button
                key={tr.id}
                type="button"
                className={`seg-btn ${track === tr.id ? 'active' : ''}`}
                onClick={() => setTrack(tr.id)}
              >
                {t(tr.key, tr.fallback)}
              </button>
            ))}
          </div>

          <div className="roadmap-progress">
            <span className="num">
              <strong>{doneCount} / {STAGES.length}</strong> {t('roadmap_completed', 'completed')} ({pct}%)
            </span>
            <div className="roadmap-progress-track" aria-label={t('roadmap_progress', 'Progress')}>
              <div className="roadmap-progress-fill" style={{ width: `${pct}%` }} />
            </div>
            {doneCount > 0 && (
              <button
                type="button"
                className="text-action"
                onClick={() => setCompleted([])}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <RotateCcw size={12} /> {t('roadmap_reset', 'Reset progress')}
              </button>
            )}
          </div>
        </div>

        {/* 6-Stage Interactive Timeline */}
        <section className="roadmap-list" aria-label={t('roadmap_title', 'Humanoid Robotics Roadmap')}>
          {visibleStages.map((stage) => {
            const isDone = completed.includes(stage.id);
            const repos = stage.repoIds
              .map((id) => repoById.get(id))
              .filter((r): r is OpenSourceRecord => Boolean(r));
            const robots = stage.robotIds
              .map((id) => robotById.get(id))
              .filter((r): r is RobotRecord => Boolean(r));

            return (
              <article
                key={stage.id}
                className={`roadmap-stage ${isDone ? 'done' : ''}`}
              >
                <div className="roadmap-rail">
                  <span className="roadmap-step-num num">{stage.num}</span>
                  <button
                    type="button"
                    className={`roadmap-check-btn ${isDone ? 'checked' : ''}`}
                    onClick={() => toggleStage(stage.id)}
                    aria-pressed={isDone}
                    title={isDone ? t('roadmap_done', 'Done') : t('roadmap_mark_done', 'Mark done')}
                  >
                    {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    <span>{isDone ? t('roadmap_done', 'Done') : t('roadmap_mark_done', 'Mark done')}</span>
                  </button>
                </div>

                <div className="roadmap-content">
                  <h2 className="roadmap-stage-title">{t(stage.titleKey, stage.titleFallback)}</h2>
                  <p className="roadmap-stage-desc">{t(stage.descKey, stage.descFallback)}</p>

                  {repos.length > 0 && (
                    <div className="roadmap-chip-group">
                      <span className="roadmap-group-label">{t('nav_opensource', 'Open source')}</span>
                      <div className="roadmap-chips">
                        {repos.map((repo) => (
                          <div key={repo.id} className="roadmap-chip">
                            <a href={repo.repo_url} target="_blank" rel="noreferrer" className="roadmap-chip-link">
                              <strong>{repo.name}</strong>
                              {typeof repo.stars === 'number' && repo.stars > 0 && (
                                <span className="roadmap-star num">
                                  <Star size={11} fill="currentColor" aria-hidden="true" />
                                  {formatNumber(repo.stars)}
                                </span>
                              )}
                              <ExternalLink size={11} aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              className="roadmap-pin-btn"
                              onClick={() => onLocateRepo(repo)}
                              title={t('show_on_map', 'Show on map')}
                              aria-label={`${repo.name} ${t('show_on_map', 'Show on map')}`}
                            >
                              <MapPin size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {robots.length > 0 && (
                    <div className="roadmap-chip-group">
                      <span className="roadmap-group-label">{t('nav_robots', 'Robots')}</span>
                      <div className="roadmap-chips">
                        {robots.map((robot) => (
                          <button
                            key={robot.id}
                            type="button"
                            className="roadmap-chip roadmap-chip-btn"
                            onClick={() => onLocateRobot(robot)}
                          >
                            <MapPin size={12} />
                            <strong>{robot.name}</strong>
                            {robot.estimated_price_usd && (
                              <span className="roadmap-price num">{robot.estimated_price_usd}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="roadmap-actions">
                    {stage.docs.map((doc) => (
                      <button
                        key={doc.filename}
                        type="button"
                        className="text-action"
                        onClick={() => onOpenDoc(doc.filename)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        <BookOpen size={13} />
                        <span>{t('rm_read_report', 'Read report')}: {doc.label}</span>
                      </button>
                    ))}
                    {stage.tabLink && (
                      <button
                        type="button"
                        className="text-action"
                        onClick={() => onNavigateTab(stage.tabLink!.tab)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        <MapPin size={13} />
                        <span>{t(stage.tabLink.labelKey, stage.tabLink.fallback)}</span>
                      </button>
                    )}
                    {stage.showOkfButton && (
                      <button
                        type="button"
                        className="text-action"
                        onClick={onOpenOkf}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        <Network size={13} />
                        <span>{t('rm_open_okf', 'Explore OKF graph')}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Budget Entry Guide */}
        <section style={{ marginTop: 40 }}>
          <h2 className="section-heading">{t('rm_budget_heading', 'Starter hardware and budget tiers')}</h2>
          <div className="table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>{t('rm_col_tier', 'Tier')}</th>
                  <th>{t('rm_col_stack', 'Recommended hardware & stack')}</th>
                  <th>{t('rm_col_goal', 'Milestone')}</th>
                </tr>
              </thead>
              <tbody>
                {BUDGET_TIERS.map((tier) => (
                  <tr key={tier.key}>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <strong>{t(tier.key, tier.fallback)}</strong>
                    </td>
                    <td>{tier.stack}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{tier.goal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
