import type { SpringConfig } from 'remotion';

export const PALETTE = {
  darkBg: '#090d16',
  darkCard: '#111827',
  darkBorder: 'rgba(148, 163, 184, 0.24)',
  darkText: '#f4f7fb',
  darkMuted: '#94a3b8',

  lightBg: '#f6f8fb',
  lightCard: '#ffffff',
  lightBorder: '#d5dde8',
  lightText: '#0f172a',
  lightMuted: '#475569',

  blue: '#3b82f6',
  blueDeep: '#1d4ed8',
  cyan: '#38bdf8',
  teal: '#14b8a6',
  tealDeep: '#0f766e',
  orange: '#f97316',
  orangeDeep: '#c2410c',
  amber: '#f59e0b',
  amberDeep: '#b45309',
  rose: '#f43f5e',
  roseDeep: '#be123c',
  violet: '#8b5cf6',
  violetDeep: '#6d28d9',
  indigo: '#818cf8',
  indigoDeep: '#4338ca',
} as const;

export const FONT_SANS =
  '"Plus Jakarta Sans", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Apple SD Gothic Neo", sans-serif';

export const FONT_MONO =
  '"SF Mono", "JetBrains Mono", Menlo, Monaco, monospace';

export const SPRING_SNAPPY: Partial<SpringConfig> = {
  damping: 16,
  stiffness: 180,
  mass: 0.75,
};

export const SPRING_SMOOTH: Partial<SpringConfig> = {
  damping: 22,
  stiffness: 110,
  mass: 0.9,
};

export const SPRING_BOUNCY: Partial<SpringConfig> = {
  damping: 11,
  stiffness: 170,
  mass: 0.65,
};

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const easeOutCubic = (t: number) => {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
};

export const easeOutExpo = (t: number) => {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};

export const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export interface CaptionCue {
  start: number;
  end: number;
  text: string;
}

export interface SceneTiming {
  id: string;
  title: string;
  theme: string;
  start: number;
  end: number;
  duration: number;
  lead_in: number;
  tail_out: number;
  narration_start: number;
  narration_end: number;
  narration_duration: number;
  audio_file: string;
  text: string;
  captions: CaptionCue[];
}

export interface TimingData {
  fps: number;
  width: number;
  height: number;
  total_duration: number;
  scenes: SceneTiming[];
  captions: CaptionCue[];
}
