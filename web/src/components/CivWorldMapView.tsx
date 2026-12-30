import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Coins,
  FlaskConical,
  Hammer,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  Route,
  Search,
  Sparkles,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import type { HumanoidDatasetBundle, SelectedEntity } from '../types/data';
import { buildCityHubs } from '../utils/atlasMetrics';
import {
  buildCivWorld,
  hexCorners,
  type CivBiome,
  type CivCity,
  type CivHex,
  type CivLens,
  type CivResourceKind,
  type CivWorld,
} from '../utils/civEngine';
import { DetailDrawer } from './DetailDrawer';
import { CountryFlag } from './CountryFlag';

interface CivWorldMapViewProps {
  data: HumanoidDatasetBundle;
  locale: string;
  selected: SelectedEntity | null;
  onSelect: (entity: SelectedEntity | null) => void;
  onOpenDoc?: (filename: string) => void;
  onMapModeChange: (mode: 'globe' | 'atlas' | 'civ') => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
}

const BIOME_FILL: Record<CivBiome, string> = {
  ocean: '#12314f',
  coast: '#1d4f73',
  plains: '#6f8f54',
  forest: '#416944',
  tundra: '#8b9ba6',
  desert: '#c4a66a',
  jungle: '#2f5f3c',
};

const BIOME_DARKEN: Record<CivBiome, string> = {
  ocean: '#0d263f',
  coast: '#17405e',
  plains: '#5a7643',
  forest: '#315235',
  tundra: '#6f7e89',
  desert: '#a88a50',
  jungle: '#22472d',
};

const LENS_RAMP: Record<Exclude<CivLens, 'terrain'>, string[]> = {
  activity: ['#1e3148', '#2a5a9e', '#3b82d6', '#e0a938', '#f5e08e'],
  science: ['#1a2e38', '#155e63', '#0ea5a5', '#38d9c0', '#a7f3e4'],
  production: ['#2e241b', '#7c3f1d', '#c26126', '#eb9834', '#fde08a'],
  gold: ['#2b2615', '#6b5719', '#a68726', '#d8b449', '#f7e599'],
  stocks: ['#132a24', '#065f46', '#10b981', '#34d399', '#a7f3d0'],
  culture: ['#2a1e38', '#5b3a8c', '#8b5cc4', '#c084f5', '#ecd5ff'],
};

const MIN_SCALE = 0.32;
const MAX_SCALE = 5.0;

const DISTRICT_COLOR = {
  campus: '#38bdf8',
  industrial: '#f59e0b',
  commercial: '#facc15',
  commons: '#c084fc',
};

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const k = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(r1 + (r2 - r1) * k)},${Math.round(g1 + (g2 - g1) * k)},${Math.round(b1 + (b2 - b1) * k)})`;
}

function sampleRamp(stops: string[], value0to100: number): string {
  if (value0to100 <= 0) return stops[0];
  const p = Math.max(0, Math.min(1, value0to100 / 100)) * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(p));
  return lerpColor(stops[idx], stops[idx + 1], p - idx);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function resourceGlyph(kind: CivResourceKind): { symbol: string; bg: string; fg: string } {
  switch (kind) {
    case 'wonder':
      return { symbol: '★', bg: '#f5d061', fg: '#1a1408' };
    case 'factory':
      return { symbol: '⚙', bg: '#c2571a', fg: '#fff7ed' };
    case 'supply':
      return { symbol: '◆', bg: '#1e7a50', fg: '#ecfdf5' };
    case 'lab':
      return { symbol: '▲', bg: '#0f766e', fg: '#e6fffb' };
    case 'capital':
      return { symbol: '●', bg: '#ca9a24', fg: '#1e1605' };
    case 'oss':
      return { symbol: '✦', bg: '#7c3aed', fg: '#f5f3ff' };
    case 'exchange':
      return { symbol: '$', bg: '#059669', fg: '#ecfdf5' };
    case 'deployment':
      return { symbol: '⚑', bg: '#9333ea', fg: '#faf5ff' };
  }
}

export function CivWorldMapView({
  data,
  locale,
  selected,
  onSelect,
  onOpenDoc,
  onMapModeChange,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
  formatNumber,
  formatUSD,
}: CivWorldMapViewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const minimapRef = useRef<HTMLCanvasElement | null>(null);
  const minimapBgRef = useRef<HTMLCanvasElement | null>(null);

  const [lens, setLens] = useState<CivLens>('terrain');
  const [showRoutes, setShowRoutes] = useState(true);
  const [showResources, setShowResources] = useState(true);
  const [showYields, setShowYields] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoverState, setHoverState] = useState<{
    hex: CivHex;
    city: CivCity | null;
    x: number;
    y: number;
  } | null>(null);

  const cityHubs = useMemo(() => buildCityHubs(data), [data]);
  const world: CivWorld = useMemo(() => buildCivWorld(data, countryName), [data, countryName]);

  // Camera stored in ref for buttery 60fps pan/zoom without re-rendering React tree
  const camRef = useRef({ x: 0, y: 0, scale: 0.72, initialized: false });
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{ dist: number; scale: number; midX: number; midY: number } | null>(null);
  const hoveredHexIdxRef = useRef<number>(-1);
  const renderRef = useRef<() => void>(() => {});

  const fitCamera = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const cw = el.clientWidth || 1000;
    const ch = el.clientHeight || 600;
    const fitScale = Math.min(cw / world.worldW, ch / (world.worldH * 0.94)) * 1.02;
    camRef.current = {
      x: cw / 2 - (world.worldW * 0.51) * fitScale,
      y: ch / 2 - (world.worldH * 0.45) * fitScale,
      scale: Math.max(0.32, Math.min(2.6, fitScale)),
      initialized: true,
    };
    renderRef.current();
  }, [world.worldW, world.worldH]);

  const panToWorld = useCallback((wx: number, wy: number, targetScale?: number) => {
    const el = stageRef.current;
    if (!el) return;
    const cw = el.clientWidth || 1000;
    const ch = el.clientHeight || 600;
    const sc = targetScale ? Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale)) : camRef.current.scale;
    camRef.current.scale = sc;
    camRef.current.x = cw / 2 - wx * sc;
    camRef.current.y = ch / 2 - wy * sc;
    renderRef.current();
  }, []);

  // Pre-render offscreen minimap terrain background when lens changes
  useEffect(() => {
    const mw = 176;
    const mh = 86;
    const off = document.createElement('canvas');
    off.width = mw;
    off.height = mh;
    const ctx = off.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0c233a';
    ctx.fillRect(0, 0, mw, mh);
    const sx = mw / world.worldW;
    const sy = mh / world.worldH;
    for (const hx of world.hexes) {
      if (!hx.isLand) continue;
      if (lens === 'terrain') {
        const emp = hx.countryCode ? world.empireMap.get(hx.countryCode) : undefined;
        ctx.fillStyle = emp && emp.activity > 15 ? lerpColor(BIOME_FILL[hx.biome], emp.primary, 0.42) : BIOME_FILL[hx.biome];
      } else {
        ctx.fillStyle = sampleRamp(LENS_RAMP[lens], hx.lens[lens]);
      }
      ctx.fillRect(hx.cx * sx - 0.9, hx.cy * sy - 0.9, 1.9, 1.9);
    }
    minimapBgRef.current = off;
  }, [world, lens]);

  // Main Canvas draw routine
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const cw = stage.clientWidth;
    const ch = stage.clientHeight;
    if (cw <= 0 || ch <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Deep ocean background with subtle radial vignette
    const grad = ctx.createRadialGradient(cw * 0.5, ch * 0.46, 40, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.72);
    grad.addColorStop(0, '#14385c');
    grad.addColorStop(1, '#081b2e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    const { x: camX, y: camY, scale } = camRef.current;
    ctx.save();
    ctx.translate(camX, camY);
    ctx.scale(scale, scale);

    const r = world.hexRadius;
    const rf = r / 16;
    const viewMinX = -camX / scale - r * 2;
    const viewMaxX = (cw - camX) / scale + r * 2;
    const viewMinY = -camY / scale - r * 2;
    const viewMaxY = (ch - camY) / scale + r * 2;

    // 2. Hex tiles
    const selectedCc = selected?.country_code || null;
    for (const hx of world.hexes) {
      if (hx.cx < viewMinX || hx.cx > viewMaxX || hx.cy < viewMinY || hx.cy > viewMaxY) continue;
      const corners = hexCorners(hx.cx, hx.cy, r + 0.35);
      ctx.beginPath();
      ctx.moveTo(corners[0][0], corners[0][1]);
      for (let i = 1; i < 6; i++) ctx.lineTo(corners[i][0], corners[i][1]);
      ctx.closePath();

      if (!hx.isLand) {
        ctx.fillStyle = BIOME_FILL[hx.biome];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.045)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
        continue;
      }

      if (lens === 'terrain') {
        const base = hx.hill ? BIOME_DARKEN[hx.biome] : BIOME_FILL[hx.biome];
        const emp = hx.countryCode ? world.empireMap.get(hx.countryCode) : undefined;
        // Tint active nations subtly with their Civ banner color while keeping biome texture readable
        if (emp && emp.activity > 12) {
          ctx.fillStyle = lerpColor(base, emp.primary, 0.28 + (emp.activity / 100) * 0.14);
        } else {
          ctx.fillStyle = base;
        }
      } else {
        ctx.fillStyle = sampleRamp(LENS_RAMP[lens], hx.lens[lens]);
      }
      ctx.fill();

      // Subtle highlight tint for currently selected country
      if (selectedCc && hx.countryCode === selectedCc) {
        ctx.fillStyle = 'rgba(236, 208, 142, 0.16)';
        ctx.fill();
      }

      ctx.strokeStyle = lens === 'terrain' ? 'rgba(15, 23, 35, 0.26)' : 'rgba(10, 18, 28, 0.35)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // Subtle relief glyphs (hills / mountains) in terrain lens
      if (lens === 'terrain' && hx.mountain && !hx.cityId && scale > 0.55) {
        ctx.fillStyle = 'rgba(235, 228, 210, 0.42)';
        ctx.beginPath();
        ctx.moveTo(hx.cx, hx.cy - 6 * rf);
        ctx.lineTo(hx.cx - 6 * rf, hx.cy + 4 * rf);
        ctx.lineTo(hx.cx + 6 * rf, hx.cy + 4 * rf);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 3. Civ Territory Borders (double stroke: dark shadow + empire color)
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.2 / Math.max(0.75, Math.min(2.2, scale));
    ctx.strokeStyle = 'rgba(6, 12, 20, 0.65)';
    ctx.beginPath();
    for (const b of world.borders) {
      if (Math.max(b.x1, b.x2) < viewMinX || Math.min(b.x1, b.x2) > viewMaxX) continue;
      if (Math.max(b.y1, b.y2) < viewMinY || Math.min(b.y1, b.y2) > viewMaxY) continue;
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
    }
    ctx.stroke();

    // Group colored strokes per nation
    const borderByColor = new Map<string, typeof world.borders>();
    for (const b of world.borders) {
      if (Math.max(b.x1, b.x2) < viewMinX || Math.min(b.x1, b.x2) > viewMaxX) continue;
      if (Math.max(b.y1, b.y2) < viewMinY || Math.min(b.y1, b.y2) > viewMaxY) continue;
      let list = borderByColor.get(b.color);
      if (!list) {
        list = [];
        borderByColor.set(b.color, list);
      }
      list.push(b);
    }
    ctx.lineWidth = 1.3 / Math.max(0.75, Math.min(2.0, scale));
    for (const [color, segs] of borderByColor) {
      ctx.strokeStyle = color;
      ctx.beginPath();
      for (const b of segs) {
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
      }
      ctx.stroke();
    }

    // 4. Trade & Research Corridors
    if (showRoutes) {
      for (const rt of world.routes) {
        const mx = (rt.x1 + rt.x2) / 2;
        const my = (rt.y1 + rt.y2) / 2 - Math.hypot(rt.x2 - rt.x1, rt.y2 - rt.y1) * 0.12;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(rt.x1, rt.y1);
        ctx.quadraticCurveTo(mx, my, rt.x2, rt.y2);
        ctx.strokeStyle = rt.kind === 'supply' ? 'rgba(245, 208, 97, 0.55)' : 'rgba(94, 234, 212, 0.52)';
        ctx.lineWidth = 1.8 / Math.max(0.7, scale);
        ctx.setLineDash([6 / Math.max(0.6, scale), 5 / Math.max(0.6, scale)]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Resource & Wonder Tokens
    if (showResources && scale >= 0.45) {
      for (const hx of world.hexes) {
        if (!hx.resource || hx.cityId) continue;
        if (hx.cx < viewMinX || hx.cx > viewMaxX || hx.cy < viewMinY || hx.cy > viewMaxY) continue;
        const g = resourceGlyph(hx.resource);
        ctx.beginPath();
        ctx.arc(hx.cx, hx.cy, Math.max(3.6, 6.2 * rf), 0, Math.PI * 2);
        ctx.fillStyle = g.bg;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.65)';
        ctx.lineWidth = Math.max(0.6, rf);
        ctx.stroke();
        ctx.fillStyle = g.fg;
        ctx.font = `bold ${Math.max(4.8, 7.5 * rf).toFixed(1)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(g.symbol, hx.cx, hx.cy + 0.5 * rf);
      }
    }

    // 6. Hovered hex golden outline
    if (hoveredHexIdxRef.current >= 0 && world.hexes[hoveredHexIdxRef.current]) {
      const h = world.hexes[hoveredHexIdxRef.current];
      const hc = hexCorners(h.cx, h.cy, r);
      ctx.beginPath();
      ctx.moveTo(hc[0][0], hc[0][1]);
      for (let i = 1; i < 6; i++) ctx.lineTo(hc[i][0], hc[i][1]);
      ctx.closePath();
      ctx.strokeStyle = '#ecd08e';
      ctx.lineWidth = 2.2 / Math.max(0.7, Math.min(2.2, scale));
      ctx.stroke();
    }

    // 7. Tile Yield Pips (when toggled on & zoomed in)
    if (showYields && scale >= 0.85) {
      for (const city of world.cities) {
        const hx = world.hexes[city.row * world.cols + city.col];
        if (!hx) continue;
        const yY = city.cy + 14 * rf;
        const items = (
          [
            [hx.yields.science, '#38bdf8'],
            [hx.yields.production, '#fb923c'],
            [hx.yields.gold, '#facc15'],
            [hx.yields.culture, '#c084fc'],
          ] as [number, string][]
        ).filter(([v]) => v > 0);
        const step = 11 * rf;
        const totalW = items.length * step;
        items.forEach(([v, col], idx) => {
          const px = city.cx - totalW / 2 + idx * step + step / 2;
          ctx.beginPath();
          ctx.arc(px, yY, 4.4 * rf, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(10, 18, 28, 0.88)';
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.lineWidth = Math.max(0.6, rf);
          ctx.stroke();
          ctx.fillStyle = col;
          ctx.font = `bold ${Math.max(4, 5.5 * rf).toFixed(1)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(v), px, yY + 0.4 * rf);
        });
      }
    }

    ctx.restore();

    // 8a. Draw all city anchor dots FIRST so they never overlap banner text
    const sortedCities = world.cities;
    for (let i = 0; i < sortedCities.length; i++) {
      const c = sortedCities[i];
      const sx = c.cx * scale + camX;
      const sy = c.cy * scale + camY;
      if (sx < -80 || sx > cw + 80 || sy < -30 || sy > ch + 30) continue;
      const isSelectedCity = selected?.layer === 'city_hub' && selected.id === c.id;
      const hx = world.hexes[c.row * world.cols + c.col];
      const isWonder = hx?.resource === 'wonder';
      ctx.beginPath();
      ctx.arc(sx, sy, isSelectedCity ? 5.5 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = isWonder ? '#f5d061' : c.primary;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // 8b. Crisp Screen-Space City Banners (collision-free, always above all dots!)
    const placedBoxes: [number, number, number, number][] = [];
    const maxBanners = scale >= 1.5 ? 56 : scale >= 0.95 ? 38 : 22;

    for (let i = 0; i < sortedCities.length; i++) {
      const c = sortedCities[i];
      const sx = c.cx * scale + camX;
      const sy = c.cy * scale + camY;
      if (sx < -80 || sx > cw + 80 || sy < -30 || sy > ch + 30) continue;

      const isSelectedCity = selected?.layer === 'city_hub' && selected.id === c.id;
      if (i >= maxBanners && !isSelectedCity) continue;

      const label = `${c.isCapital ? '★ ' : ''}${c.city}`;
      ctx.font = `600 11.5px "Palatino Linotype", Georgia, serif`;
      const tw = ctx.measureText(label).width;
      const popW = 20;
      const bw = popW + tw + 14;
      const bh = 20;
      const bx = sx - bw / 2;
      const by = sy - bh - 7;

      // Pixel-space collision test (always show selected city)
      if (!isSelectedCity) {
        let collides = false;
        for (const [px1, py1, px2, py2] of placedBoxes) {
          if (bx < px2 + 4 && bx + bw > px1 - 4 && by < py2 + 3 && by + bh + 9 > py1 - 3) {
            collides = true;
            break;
          }
        }
        if (collides) continue;
      }
      placedBoxes.push([bx, by, bx + bw, by + bh + 9]);

      // Banner shadow
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      drawRoundedRect(ctx, bx + 1, by + 2, bw, bh, 10);
      ctx.fill();

      // Banner fill
      ctx.fillStyle = c.primary;
      drawRoundedRect(ctx, bx, by, bw, bh, 10);
      ctx.fill();
      ctx.strokeStyle = isSelectedCity ? '#fde68a' : '#c9a45c';
      ctx.lineWidth = isSelectedCity ? 2 : 1.1;
      ctx.stroke();

      // Population badge circle
      ctx.beginPath();
      ctx.arc(bx + 10.5, by + bh / 2, 8.2, 0, Math.PI * 2);
      ctx.fillStyle = '#0e1722';
      ctx.fill();
      ctx.strokeStyle = '#c9a45c';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#f8efd4';
      ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(c.population), bx + 10.5, by + bh / 2 + 0.5);

      // City name
      ctx.fillStyle = c.secondary;
      ctx.font = '600 11px "Palatino Linotype", Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bx + popW + 4, by + bh / 2 + 0.5);

      // District mini dots beneath banner
      if (c.districts.length > 0 && scale >= 0.6) {
        const dw = c.districts.length * 7;
        c.districts.forEach((d, idx) => {
          ctx.beginPath();
          ctx.arc(sx - dw / 2 + idx * 7 + 3.5, by + bh + 4, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = DISTRICT_COLOR[d];
          ctx.fill();
          ctx.strokeStyle = '#09111c';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        });
      }
    }

    ctx.restore();

    // 9. Update Minimap overlay
    const mm = minimapRef.current;
    const mmBg = minimapBgRef.current;
    if (mm && mmBg) {
      const mctx = mm.getContext('2d');
      if (mctx) {
        mctx.clearRect(0, 0, mm.width, mm.height);
        mctx.drawImage(mmBg, 0, 0);
        const sx = mm.width / world.worldW;
        const sy = mm.height / world.worldH;
        const vx = (-camX / scale) * sx;
        const vy = (-camY / scale) * sy;
        const vw = (cw / scale) * sx;
        const vh = (ch / scale) * sy;
        mctx.strokeStyle = '#ecd08e';
        mctx.lineWidth = 1.4;
        mctx.strokeRect(Math.max(0.5, vx), Math.max(0.5, vy), Math.min(mm.width, vw), Math.min(mm.height, vh));
      }
    }
  }, [world, lens, showRoutes, showResources, showYields, selected]);

  useEffect(() => {
    renderRef.current = draw;
    draw();
  }, [draw]);

  // Initial fit + ResizeObserver
  useEffect(() => {
    if (!camRef.current.initialized) fitCamera();
    const ro = new ResizeObserver(() => {
      if (!camRef.current.initialized) fitCamera();
      else draw();
    });
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [fitCamera, draw]);

  // Fly camera when selected entity changes externally & clear hover card
  useEffect(() => {
    if (!selected) return;
    setHoverState(null);
    hoveredHexIdxRef.current = -1;
    const cityMatch = world.cities.find((c) => c.id === selected.id || (selected.layer === 'city_hub' && c.city === selected.id));
    if (cityMatch) {
      panToWorld(cityMatch.cx, cityMatch.cy, Math.max(camRef.current.scale, 1.15));
      return;
    }
    // Find nearest hex for country
    const emp = world.empires.find((e) => e.countryCode === selected.country_code);
    if (emp) {
      const cap = world.cities.find((c) => c.countryCode === emp.countryCode && c.isCapital);
      if (cap) panToWorld(cap.cx, cap.cy, Math.max(camRef.current.scale, 0.95));
    }
  }, [selected, world, panToWorld]);

  // Hit test screen coords -> closest hex center
  const pickHex = useCallback(
    (clientX: number, clientY: number): { hex: CivHex; city: CivCity | null; x: number; y: number } | null => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return null;
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const { x: camX, y: camY, scale } = camRef.current;
      const wx = (sx - camX) / scale;
      const wy = (sy - camY) / scale;

      const estRow = Math.round((wy - world.hexRadius) / (1.5 * world.hexRadius));
      let best: CivHex | null = null;
      let bestD2 = (world.hexRadius * 1.1) ** 2;
      for (let dr = -2; dr <= 2; dr++) {
        const nr = estRow + dr;
        if (nr < 0 || nr >= world.rows) continue;
        const offset = nr % 2 === 1 ? (Math.sqrt(3) * world.hexRadius) / 2 : 0;
        const estCol = Math.round((wx - world.hexRadius - offset) / (Math.sqrt(3) * world.hexRadius));
        for (let dc = -2; dc <= 2; dc++) {
          const nc = estCol + dc;
          if (nc < 0 || nc >= world.cols) continue;
          const hx = world.hexes[nr * world.cols + nc];
          const d2 = (hx.cx - wx) ** 2 + (hx.cy - wy) ** 2;
          if (d2 < bestD2) {
            bestD2 = d2;
            best = hx;
          }
        }
      }
      if (!best) return null;
      return {
        hex: best,
        city: world.cityByHex.get(best.index) || null,
        x: sx,
        y: sy,
      };
    },
    [world]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      pinchRef.current = { dist: Math.max(1, dist), scale: camRef.current.scale, midX, midY };
      dragRef.current.active = false;
      dragRef.current.moved = true;
      setHoverState(null);
      return;
    }
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: camRef.current.x,
      origY: camRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (pointersRef.current.size >= 2 && pinchRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const rect = stageRef.current?.getBoundingClientRect();
      if (rect) {
        const sx = midX - rect.left;
        const sy = midY - rect.top;
        const oldScale = camRef.current.scale;
        const newScale = Math.max(
          MIN_SCALE,
          Math.min(MAX_SCALE, pinchRef.current.scale * (dist / pinchRef.current.dist))
        );
        const wx = (sx - camRef.current.x) / oldScale;
        const wy = (sy - camRef.current.y) / oldScale;
        camRef.current.scale = newScale;
        camRef.current.x = sx - wx * newScale;
        camRef.current.y = sy - wy * newScale;
        draw();
      }
      setHoverState(null);
      return;
    }
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.hypot(dx, dy) > 4) dragRef.current.moved = true;
      camRef.current.x = dragRef.current.origX + dx;
      camRef.current.y = dragRef.current.origY + dy;
      draw();
      setHoverState(null);
      return;
    }
    if (e.pointerType === 'touch') return;
    const hit = pickHex(e.clientX, e.clientY);
    if (!hit) {
      if (hoveredHexIdxRef.current !== -1) {
        hoveredHexIdxRef.current = -1;
        draw();
      }
      setHoverState(null);
      return;
    }
    if (hoveredHexIdxRef.current !== hit.hex.index) {
      hoveredHexIdxRef.current = hit.hex.index;
      draw();
    }
    setHoverState(hit);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchRef.current = null;
    }
    const wasMoved = dragRef.current.moved;
    const wasActive = dragRef.current.active;
    dragRef.current.active = false;
    if (!wasActive || wasMoved) return;
    const hit = pickHex(e.clientX, e.clientY);
    if (!hit) return;
    if (hit.city) {
      setHoverState(null);
      hoveredHexIdxRef.current = -1;
      onSelect({
        layer: 'city_hub',
        id: hit.city.id,
        lat: hit.city.lat,
        lng: hit.city.lng,
        country_code: hit.city.countryCode,
      });
      return;
    }
    if (hit.hex.countryCode && world.empireMap.has(hit.hex.countryCode)) {
      const emp = world.empireMap.get(hit.hex.countryCode)!;
      setHoverState(null);
      hoveredHexIdxRef.current = -1;
      onSelect({
        layer: 'country',
        id: emp.countryCode,
        lat: emp.country.lat,
        lng: emp.country.lng,
        country_code: emp.countryCode,
      });
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) pinchRef.current = null;
    dragRef.current.active = false;
  };

  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const panStep = 64;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      camRef.current.x += panStep;
      draw();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      camRef.current.x -= panStep;
      draw();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      camRef.current.y += panStep;
      draw();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      camRef.current.y -= panStep;
      draw();
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      const el = stageRef.current;
      if (!el) return;
      const sc = camRef.current.scale;
      const ns = Math.min(MAX_SCALE, sc * 1.25);
      panToWorld((el.clientWidth / 2 - camRef.current.x) / sc, (el.clientHeight / 2 - camRef.current.y) / sc, ns);
    } else if (e.key === '-') {
      e.preventDefault();
      const el = stageRef.current;
      if (!el) return;
      const sc = camRef.current.scale;
      const ns = Math.max(MIN_SCALE, sc * 0.8);
      panToWorld((el.clientWidth / 2 - camRef.current.x) / sc, (el.clientHeight / 2 - camRef.current.y) / sc, ns);
    } else if (e.key === '0') {
      e.preventDefault();
      fitCamera();
    } else if (e.key === 'Escape') {
      if (leaderboardOpen) {
        e.preventDefault();
        setLeaderboardOpen(false);
      } else if (selected) {
        e.preventDefault();
        onSelect(null);
      }
    }
  };

  useEffect(() => {
    if (!leaderboardOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLeaderboardOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [leaderboardOpen]);

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const oldScale = camRef.current.scale;
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, oldScale * factor));
    const wx = (sx - camRef.current.x) / oldScale;
    const wy = (sy - camRef.current.y) / oldScale;
    camRef.current.scale = newScale;
    camRef.current.x = sx - wx * newScale;
    camRef.current.y = sy - wy * newScale;
    draw();
  };

  const handleMinimapClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mm = minimapRef.current;
    if (!mm) return;
    const rect = mm.getBoundingClientRect();
    const wx = ((e.clientX - rect.left) / rect.width) * world.worldW;
    const wy = ((e.clientY - rect.top) / rect.height) * world.worldH;
    panToWorld(wx, wy);
  };

  // Quick search
  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: { key: string; label: string; sub: string; onPick: () => void }[] = [];
    for (const c of world.cities) {
      if (c.city.toLowerCase().includes(q) || countryName(c.countryCode).toLowerCase().includes(q)) {
        hits.push({
          key: `c-${c.id}`,
          label: `${c.isCapital ? '★ ' : ''}${c.city}`,
          sub: `${countryName(c.countryCode)} · Pop ${c.population}`,
          onPick: () => {
            onSelect({ layer: 'city_hub', id: c.id, lat: c.lat, lng: c.lng, country_code: c.countryCode });
            panToWorld(c.cx, c.cy, Math.max(camRef.current.scale, 1.3));
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 6) break;
    }
    for (const e of world.empires) {
      if (e.name.toLowerCase().includes(q) || e.countryCode.toLowerCase() === q) {
        hits.push({
          key: `e-${e.countryCode}`,
          label: e.name,
          sub: `${t('activity_index', 'Dominance')} ${e.activity}/100`,
          onPick: () => {
            onSelect({
              layer: 'country',
              id: e.countryCode,
              lat: e.country.lat,
              lng: e.country.lng,
              country_code: e.countryCode,
            });
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 10) break;
    }
    for (const s of data.stocks || []) {
      if (
        s.ticker.toLowerCase().includes(q) ||
        s.company.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q)
      ) {
        hits.push({
          key: `s-${s.id}`,
          label: `${s.company} (${s.ticker})`,
          sub: `${s.exchange} · ${s.city}, ${countryName(s.country_code)}`,
          onPick: () => {
            onSelect({ layer: 'stock', id: s.id, lat: s.lat, lng: s.lng, country_code: s.country_code });
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 12) break;
    }
    return hits;
  }, [searchQuery, world, data.stocks, countryName, onSelect, panToWorld, t]);

  const lensList: { id: CivLens; label: string }[] = [
    { id: 'terrain', label: t('civ_lens_terrain', 'Terrain') },
    { id: 'activity', label: t('civ_lens_activity', 'Dominance') },
    { id: 'science', label: t('civ_science', 'Science') },
    { id: 'production', label: t('civ_production', 'Production') },
    { id: 'gold', label: t('civ_gold', 'Gold') },
    { id: 'stocks', label: t('civ_stocks', 'Markets') },
    { id: 'culture', label: t('civ_culture', 'Culture') },
  ];

  const hoverEmp = hoverState?.hex.countryCode ? world.empireMap.get(hoverState.hex.countryCode) : undefined;
  const stageW = stageRef.current?.clientWidth || 1000;
  const stageH = stageRef.current?.clientHeight || 600;

  return (
    <div className="civ-shell" data-has-sheet={selected ? 'true' : 'false'}>
      {/* Main Canvas Stage */}
      <div className="civ-stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          className="civ-canvas"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={(e) => {
            pointersRef.current.delete(e.pointerId);
            if (pointersRef.current.size < 2) pinchRef.current = null;
            dragRef.current.active = false;
            hoveredHexIdxRef.current = -1;
            setHoverState(null);
            draw();
          }}
          onKeyDown={handleCanvasKeyDown}
          onWheel={handleWheel}
          role="application"
          aria-label="Civilization-style humanoid robotics world hex map. Use arrow keys to pan, plus or minus to zoom, 0 to reset view, Escape to close panels."
        />

        {/* Top Civ Strategy HUD Bar */}
        <header className="civ-topbar">
          <div className="civ-brand-group">
            <span className="civ-emblem" aria-hidden="true">★</span>
            <span className="civ-era">{t('civ_era', 'Turn 2026 · Era of Embodied AI')}</span>
          </div>

          <button
            type="button"
            className="civ-yield-strip"
            aria-expanded={leaderboardOpen}
            onClick={() => setLeaderboardOpen((v) => !v)}
            title={t('civ_empires', 'Top Civilizations')}
          >
            <span className="civ-y civ-y-sci num">
              <FlaskConical size={13} /> {formatNumber(world.totals.science)}
            </span>
            <span className="civ-y civ-y-prod num">
              <Hammer size={13} /> {formatNumber(world.totals.production)}
            </span>
            <span className="civ-y civ-y-gold num">
              <Coins size={13} /> ${(world.totals.gold / 1000).toFixed(1)}B
            </span>
            <span className="civ-y civ-y-stk num">
              <TrendingUp size={13} /> {formatNumber(world.totals.stocks)}
            </span>
            <span className="civ-y civ-y-cult num">
              <Sparkles size={13} /> {formatNumber(world.totals.culture)}
            </span>
            <Trophy size={13} className="civ-y-trophy" />
          </button>

          <div className="civ-top-right">
            <div className="civ-search-wrap">
              <Search size={13} aria-hidden="true" />
              <input
                type="text"
                className="civ-search-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                aria-label={t('search_placeholder', 'Search robots, labs, countries...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchHits.length > 0 && (
                <div className="civ-search-pop">
                  {searchHits.map((h) => (
                    <button key={h.key} type="button" className="civ-search-item" onClick={h.onPick}>
                      <strong>{h.label}</strong>
                      <span>{h.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="civ-mode-switch" role="group" aria-label="Map view mode">
              <button type="button" className="civ-mode-btn" onClick={() => onMapModeChange('globe')}>
                ✦ {t('mode_globe', 'Live Globe')}
              </button>
              <button type="button" className="civ-mode-btn" onClick={() => onMapModeChange('atlas')}>
                {t('mode_atlas', 'Atlas Map')}
              </button>
              <button type="button" className="civ-mode-btn active" aria-pressed="true">
                {t('mode_civ', 'Civ Map')}
              </button>
            </div>
          </div>
        </header>

        {/* Leaderboard Popover */}
        {leaderboardOpen && (
          <div className="civ-leaderboard" role="dialog" aria-label={t('civ_empires', 'Top Civilizations')}>
            <div className="civ-lb-head">
              <span>{t('civ_empires', 'Top Civilizations')}</span>
              <button
                type="button"
                className="civ-icon-btn"
                onClick={() => setLeaderboardOpen(false)}
                aria-label={t('close', 'Close')}
              >
                <X size={14} />
              </button>
            </div>
            <div className="civ-lb-list">
              {world.empires.slice(0, 12).map((e, idx) => (
                <button
                  key={e.countryCode}
                  type="button"
                  className="civ-lb-row"
                  onClick={() => {
                    onSelect({
                      layer: 'country',
                      id: e.countryCode,
                      lat: e.country.lat,
                      lng: e.country.lng,
                      country_code: e.countryCode,
                    });
                    setLeaderboardOpen(false);
                  }}
                >
                  <span className="civ-lb-rank num">{idx + 1}</span>
                  <span className="civ-lb-swatch" style={{ background: e.primary }} />
                  <span className="civ-lb-name">{e.name}</span>
                  <span className="civ-lb-metrics num">
                    <span className="civ-y-sci">{formatNumber(e.papers)}</span>
                    <span className="civ-y-prod">{e.robots}</span>
                    <span className="civ-y-gold">{e.gold > 0 ? `$${(e.gold / 1000).toFixed(1)}B` : '-'}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Hover Tooltip */}
        {hoverState && (
          <div
            className="civ-tooltip"
            style={{
              left: hoverState.x + 16 + 248 > stageW ? Math.max(12, hoverState.x - 260) : hoverState.x + 16,
              top: hoverState.y + 16 + 170 > stageH ? Math.max(54, hoverState.y - 160) : Math.max(54, hoverState.y - 20),
            }}
          >
            <div className="civ-tt-head">
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {hoverState.hex.countryCode && (
                  <CountryFlag code={hoverState.hex.countryCode} size="sm" label={hoverEmp?.name || hoverState.hex.countryCode} />
                )}
                <span>
                  {hoverState.city
                    ? `${hoverState.city.isCapital ? '★ ' : ''}${hoverState.city.city}`
                    : hoverEmp
                      ? hoverEmp.name
                      : t(`civ_biome_${hoverState.hex.biome}`, hoverState.hex.biome)}
                </span>
              </strong>
              <span className="civ-tt-sub">
                {t(`civ_biome_${hoverState.hex.biome}`, hoverState.hex.biome)}
                {hoverEmp ? ` · ${hoverEmp.name}` : ''}
                {hoverState.city ? ` · Pop ${hoverState.city.population}` : ''}
              </span>
            </div>
            {hoverState.hex.wonderName && (
              <div className="civ-tt-wonder">★ {t('civ_wonders', 'Wonder')}: {hoverState.hex.wonderName}</div>
            )}
            {hoverState.city && (
              <div className="civ-tt-yields num">
                <span className="civ-y-sci">{t('civ_science', 'Science')} {formatNumber(hoverState.city.hub.humanoid_papers)}</span>
                <span className="civ-y-prod">{t('civ_production', 'Production')} {hoverState.city.hub.robots_count}</span>
                <span className="civ-y-gold">{t('civ_gold', 'Gold')} {hoverState.city.hub.funding_usd_m > 0 ? formatUSD(hoverState.city.hub.funding_usd_m) : '-'}</span>
                <span className="civ-y-stk">{t('civ_stocks', 'Markets')} {hoverState.city.hub.stocks_count}</span>
                <span className="civ-y-cult">{t('civ_culture', 'Culture')} {hoverState.city.hub.opensource_count}</span>
              </div>
            )}
            {!hoverState.city && hoverEmp && (
              <div className="civ-tt-yields num">
                <span className="civ-y-sci">{t('civ_science', 'Science')} {formatNumber(hoverEmp.papers)}</span>
                <span className="civ-y-prod">{t('civ_production', 'Production')} {hoverEmp.robots}</span>
                <span className="civ-y-gold">{t('civ_gold', 'Gold')} {hoverEmp.gold > 0 ? formatUSD(hoverEmp.gold) : '-'}</span>
                <span className="civ-y-stk">{t('civ_stocks', 'Markets')} {hoverEmp.stocksCount}</span>
                <span className="civ-y-cult">{t('civ_culture', 'Culture')} {hoverEmp.opensource}</span>
              </div>
            )}
            {hoverEmp && <div className="civ-tt-hint">{t('click_for_details', 'Click for full profile')}</div>}
          </div>
        )}

        {/* Bottom-Left Lens Dock (usaciv style) */}
        <div className="civ-lens-dock">
          {lens !== 'terrain' && (
            <div className="civ-legend-bar">
              <div
                className="civ-legend-grad"
                style={{
                  background: `linear-gradient(90deg, ${LENS_RAMP[lens].join(', ')})`,
                }}
              />
              <div className="civ-legend-labels">
                <span>{t('low', 'Low')}</span>
                <span>{lensList.find((l) => l.id === lens)?.label}</span>
                <span>{t('high', 'High')}</span>
              </div>
            </div>
          )}

          <div className="civ-dock-row" role="toolbar" aria-label="Civilization map lenses">
            {lensList.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`civ-dock-btn ${lens === l.id ? 'active' : ''}`}
                aria-pressed={lens === l.id}
                onClick={() => setLens(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="civ-dock-toggles">
            <button
              type="button"
              className={`civ-mini-toggle ${showRoutes ? 'active' : ''}`}
              aria-pressed={showRoutes}
              onClick={() => setShowRoutes((v) => !v)}
            >
              <Route size={12} /> {t('civ_routes', 'Routes')}
            </button>
            <button
              type="button"
              className={`civ-mini-toggle ${showResources ? 'active' : ''}`}
              aria-pressed={showResources}
              onClick={() => setShowResources((v) => !v)}
            >
              <Compass size={12} /> {t('civ_resources', 'Tokens')}
            </button>
            <button
              type="button"
              className={`civ-mini-toggle ${showYields ? 'active' : ''}`}
              aria-pressed={showYields}
              onClick={() => setShowYields((v) => !v)}
            >
              <Layers size={12} /> {t('civ_yields', 'Yields')}
            </button>
          </div>
        </div>

        {/* Bottom-Right Zoom + Minimap */}
        <div className="civ-bottom-right">
          <div className="civ-zoom-controls">
            <button
              type="button"
              className="civ-icon-btn"
              onClick={() => {
                const el = stageRef.current;
                if (!el) return;
                const sc = camRef.current.scale;
                const ns = Math.min(MAX_SCALE, sc * 1.25);
                const wx = (el.clientWidth / 2 - camRef.current.x) / sc;
                const wy = (el.clientHeight / 2 - camRef.current.y) / sc;
                panToWorld(wx, wy, ns);
              }}
              aria-label="Zoom in"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              className="civ-icon-btn"
              onClick={() => {
                const el = stageRef.current;
                if (!el) return;
                const sc = camRef.current.scale;
                const ns = Math.max(MIN_SCALE, sc * 0.8);
                const wx = (el.clientWidth / 2 - camRef.current.x) / sc;
                const wy = (el.clientHeight / 2 - camRef.current.y) / sc;
                panToWorld(wx, wy, ns);
              }}
              aria-label="Zoom out"
            >
              <Minus size={14} />
            </button>
            <button type="button" className="civ-icon-btn" onClick={fitCamera} aria-label={t('reset', 'Reset')}>
              <RotateCcw size={13} />
            </button>
          </div>

          <div className="civ-minimap-frame">
            <canvas
              ref={minimapRef}
              width={176}
              height={86}
              className="civ-minimap-canvas"
              onClick={handleMinimapClick}
              aria-label="World minimap"
            />
          </div>
        </div>
      </div>

      {/* Shared DetailDrawer on click */}
      <DetailDrawer
        selected={selected}
        data={data}
        locale={locale}
        cityHubs={cityHubs}
        onClose={() => onSelect(null)}
        onSelect={onSelect}
        onOpenDoc={onOpenDoc}
        t={t}
        countryName={countryName}
        formFactorLabel={formFactorLabel}
        stageLabel={stageLabel}
        formatNumber={formatNumber}
        formatUSD={formatUSD}
      />
    </div>
  );
}
