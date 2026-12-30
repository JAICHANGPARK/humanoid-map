import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import type { HumanoidDatasetBundle, SelectedEntity } from '../types/data';
import {
  buildCityHubs,
  computeCountryActivityScores,
  type CityHubRecord,
} from '../utils/atlasMetrics';
import {
  FLOW_COLORS,
  buildGlobeArcs,
  buildGlobeBeacons,
  buildGlobeLandDots,
  buildGlobeStars,
  type GlobeArc,
  type GlobeBeacon,
  type GlobeFlowKind,
} from '../utils/globeEngine';
import { DetailDrawer } from './DetailDrawer';
import { CountryFlag } from './CountryFlag';

export type MapMode = 'globe' | 'atlas' | 'civ';

interface LiveGlobeViewProps {
  data: HumanoidDatasetBundle;
  locale: string;
  selected: SelectedEntity | null;
  onSelect: (entity: SelectedEntity | null) => void;
  onOpenDoc?: (filename: string) => void;
  onMapModeChange: (mode: MapMode) => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
}

type HoverTarget =
  | {
      kind: 'beacon';
      x: number;
      y: number;
      beacon: GlobeBeacon;
    }
  | {
      kind: 'country';
      x: number;
      y: number;
      countryCode: string;
      score: number;
      papers: number;
      robots: number;
      stocks: number;
      funding: number;
    };

const DEG2RAD = Math.PI / 180;
const MIN_ZOOM = 0.72;
const MAX_ZOOM = 2.25;
const MAX_PITCH = 1.15;
const DEFAULT_YAW = -2.0; // starts facing East Asia / Korea / Japan / China (~115°E)
const DEFAULT_PITCH = 0.36; // slight northern hemisphere tilt
const DEFAULT_ZOOM = 1.0;

function rotateVec(
  x: number,
  y: number,
  z: number,
  cosY: number,
  sinY: number,
  cosP: number,
  sinP: number
): [number, number, number] {
  // Yaw around Y axis (rotate world relative to camera looking along +Z)
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;
  // Pitch around X axis
  const y2 = y * cosP - z1 * sinP;
  const z2 = y * sinP + z1 * cosP;
  return [x1, y2, z2];
}

function yawForLng(lngDeg: number): number {
  return -lngDeg * DEG2RAD;
}

function shortestYawDelta(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function hexToRgba(hex: string, alpha: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

interface ScreenArcPt {
  x: number;
  y: number;
  z: number;
  vis: boolean;
}

function sampleArcScreen(screenPts: ScreenArcPt[], t: number): ScreenArcPt {
  const maxIdx = screenPts.length - 1;
  const clamped = Math.max(0, Math.min(1, t));
  const f = clamped * maxIdx;
  const i0 = Math.floor(f);
  const i1 = Math.min(maxIdx, i0 + 1);
  const u = f - i0;
  const a = screenPts[i0];
  const b = screenPts[i1];
  return {
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
    z: a.z + (b.z - a.z) * u,
    vis: u < 0.5 ? a.vis : b.vis,
  };
}

export function LiveGlobeView({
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
}: LiveGlobeViewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [flowFilter, setFlowFilter] = useState<'ALL' | GlobeFlowKind>('ALL');
  const [isSpinning, setIsSpinning] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [hover, setHover] = useState<HoverTarget | null>(null);
  const [tickerIdx, setTickerIdx] = useState(0);

  const cityHubs = useMemo(() => buildCityHubs(data), [data]);
  const activityScores = useMemo(
    () => computeCountryActivityScores(data.countries),
    [data.countries]
  );
  const countryMap = useMemo(
    () => new Map(data.countries.map((c) => [c.country_code, c])),
    [data.countries]
  );
  const stockCountByCC = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of data.stocks || []) m.set(s.country_code, (m.get(s.country_code) || 0) + 1);
    return m;
  }, [data.stocks]);

  const landDots = useMemo(() => buildGlobeLandDots(data), [data]);
  const stars = useMemo(() => buildGlobeStars(170), []);
  const beacons = useMemo(() => buildGlobeBeacons(data, cityHubs), [data, cityHubs]);
  const allArcs = useMemo(() => buildGlobeArcs(data, cityHubs), [data, cityHubs]);

  const activeArcs = useMemo(
    () => (flowFilter === 'ALL' ? allArcs : allArcs.filter((a) => a.kind === flowFilter)),
    [allArcs, flowFilter]
  );

  // Refs for 60fps animation without React re-renders
  const camRef = useRef({
    yaw: DEFAULT_YAW,
    pitch: DEFAULT_PITCH,
    zoom: DEFAULT_ZOOM,
    velYaw: 0,
    velPitch: 0,
    targetYaw: DEFAULT_YAW,
    targetPitch: DEFAULT_PITCH,
    targetZoom: DEFAULT_ZOOM,
    flying: false,
  });
  const dragRef = useRef({
    active: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    lastInteract: 0,
  });
  const projectedBeaconsRef = useRef<{ b: GlobeBeacon; sx: number; sy: number; z: number }[]>([]);
  const projectedDotsRef = useRef<{ cc: string; sx: number; sy: number; z: number }[]>([]);

  const hoverRef = useRef<HoverTarget | null>(hover);
  const selectedRef = useRef<SelectedEntity | null>(selected);
  const isSpinningRef = useRef(isSpinning);
  const activeArcsRef = useRef(activeArcs);
  const beaconsRef = useRef(beacons);
  const landDotsRef = useRef(landDots);

  useEffect(() => {
    hoverRef.current = hover;
  }, [hover]);
  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);
  useEffect(() => {
    isSpinningRef.current = isSpinning;
  }, [isSpinning]);
  useEffect(() => {
    activeArcsRef.current = activeArcs;
  }, [activeArcs]);
  useEffect(() => {
    beaconsRef.current = beacons;
  }, [beacons]);
  useEffect(() => {
    landDotsRef.current = landDots;
  }, [landDots]);

  const flyTo = useCallback((lat: number, lng: number, zoom?: number) => {
    const cam = camRef.current;
    cam.targetYaw = yawForLng(lng);
    cam.targetPitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, lat * DEG2RAD * 0.85));
    if (zoom !== undefined) {
      cam.targetZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
    } else {
      cam.targetZoom = Math.max(cam.zoom, 1.15);
    }
    cam.velYaw = 0;
    cam.velPitch = 0;
    cam.flying = true;
  }, []);

  // Fly smoothly whenever selected entity changes
  useEffect(() => {
    if (!selected) return;
    setHover(null);
    flyTo(selected.lat, selected.lng, selected.layer === 'country' ? 1.12 : 1.38);
  }, [selected, flyTo]);

  // Reset ticker index when filter changes
  useEffect(() => {
    setTickerIdx(0);
  }, [flowFilter]);

  // Cycle live activity ticker card every 4.5s
  useEffect(() => {
    if (activeArcs.length <= 1) return;
    const id = window.setInterval(() => {
      setTickerIdx((i) => (i + 1) % activeArcs.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [activeArcs.length]);

  const currentTickerArc: GlobeArc | null =
    activeArcs.length > 0 ? activeArcs[tickerIdx % activeArcs.length] : null;

  // Main 60fps GitHub-Globe Canvas loop
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();
    let spinSpeed = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const cw = stage.clientWidth;
      const ch = stage.clientHeight;
      if (cw <= 0 || ch <= 0) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        canvas.style.width = `${cw}px`;
        canvas.style.height = `${ch}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      // Update camera physics
      const cam = camRef.current;
      if (cam.flying) {
        const k = 1 - Math.exp(-dt * 4.5);
        const dyaw = shortestYawDelta(cam.yaw, cam.targetYaw);
        const dpitch = cam.targetPitch - cam.pitch;
        const dzoom = cam.targetZoom - cam.zoom;
        cam.yaw += dyaw * k;
        cam.pitch += dpitch * k;
        cam.zoom += dzoom * k;
        if (Math.abs(dyaw) < 0.003 && Math.abs(dpitch) < 0.003 && Math.abs(dzoom) < 0.003) {
          cam.yaw = cam.targetYaw;
          cam.pitch = cam.targetPitch;
          cam.zoom = cam.targetZoom;
          cam.flying = false;
        }
      } else if (!dragRef.current.active) {
        // Momentum decay after drag
        if (Math.abs(cam.velYaw) > 0.0001 || Math.abs(cam.velPitch) > 0.0001) {
          cam.yaw += cam.velYaw;
          cam.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, cam.pitch + cam.velPitch));
          cam.velYaw *= Math.pow(0.9, dt * 60);
          cam.velPitch *= Math.pow(0.9, dt * 60);
        }

        // Natural real-Earth West -> East idle rotation
        const idleOk =
          dragRef.current.lastInteract === 0 || now - dragRef.current.lastInteract > 1200;
        const shouldSpin =
          isSpinningRef.current && !hoverRef.current && !selectedRef.current && idleOk;
        const targetSpeed = shouldSpin ? 0.085 : 0; // ~4.87 deg/s silky showcase rotation
        const ease = 1 - Math.exp(-dt * (shouldSpin ? 1.8 : 6));
        spinSpeed += (targetSpeed - spinSpeed) * ease;
        if (spinSpeed > 0.0005) {
          cam.yaw += spinSpeed * dt;
        }
      } else {
        spinSpeed = 0;
      }

      const cosY = Math.cos(cam.yaw);
      const sinY = Math.sin(cam.yaw);
      const cosP = Math.cos(cam.pitch);
      const sinP = Math.sin(cam.pitch);

      const cx = cw * 0.5;
      const cy = ch * (cw < 640 ? 0.45 : 0.49);
      const baseR = Math.min(cw * (cw < 640 ? 0.4 : 0.36), ch * 0.41);
      const R = baseR * cam.zoom;
      const timeSec = now * 0.001;

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Deep midnight-cosmos background gradient
      const bg = ctx.createRadialGradient(cx, cy, R * 0.25, cx, cy, Math.max(cw, ch) * 0.85);
      bg.addColorStop(0, '#0C1E42');
      bg.addColorStop(0.45, '#061229');
      bg.addColorStop(1, '#020814');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);

      // 2. Subtle twinkling starfield
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const sx = st.nx * cw;
        const sy = st.ny * ch;
        const dist = Math.hypot(sx - cx, sy - cy);
        if (dist < R * 0.99) continue;
        const tw = 0.65 + 0.35 * Math.sin(timeSec * 1.4 + st.phase);
        ctx.fillStyle = `rgba(219, 234, 254, ${(st.alpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, st.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Outer Fresnel atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.32);
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      halo.addColorStop(0.4, 'rgba(37, 99, 235, 0.16)');
      halo.addColorStop(0.75, 'rgba(30, 58, 138, 0.04)');
      halo.addColorStop(1, 'rgba(2, 8, 20, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // 4. Translucent dark ocean sphere body
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.34,
        cy - R * 0.36,
        R * 0.08,
        cx,
        cy,
        R
      );
      sphereGrad.addColorStop(0, '#132B59');
      sphereGrad.addColorStop(0.55, '#081836');
      sphereGrad.addColorStop(0.88, '#051026');
      sphereGrad.addColorStop(1, '#092452');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // 5. Back-hemisphere faint dots (subtle glass-globe depth)
      const dots = landDotsRef.current;
      const hoverCC =
        hoverRef.current?.kind === 'country'
          ? hoverRef.current.countryCode
          : hoverRef.current?.kind === 'beacon'
            ? hoverRef.current.beacon.countryCode
            : null;
      const selectedCC = selectedRef.current?.country_code || null;

      ctx.fillStyle = 'rgba(71, 118, 214, 0.13)';
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const [, y2, z2] = rotateVec(d.x, d.y, d.z, cosY, sinY, cosP, sinP);
        if (z2 >= 0) continue;
        const x2 = d.x * cosY + d.z * sinY;
        ctx.fillRect(cx + x2 * R - 0.8, cy - y2 * R - 0.8, 1.6, 1.6);
      }

      // 6. Faint latitude / longitude graticule on front sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.08)';
      ctx.lineWidth = 0.8;

      for (const lat of [-30, 0, 30, 60]) {
        const phi = lat * DEG2RAD;
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        ctx.beginPath();
        let started = false;
        for (let lng = -180; lng <= 180; lng += 6) {
          const lam = lng * DEG2RAD;
          const [rx, ry, rz] = rotateVec(cp * Math.sin(lam), sp, cp * Math.cos(lam), cosY, sinY, cosP, sinP);
          if (rz < 0) {
            started = false;
            continue;
          }
          const sx = cx + rx * R;
          const sy = cy - ry * R;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.stroke();
      }
      for (let lng = -180; lng < 180; lng += 30) {
        const lam = lng * DEG2RAD;
        const sl = Math.sin(lam);
        const cl = Math.cos(lam);
        ctx.beginPath();
        let started = false;
        for (let lat = -75; lat <= 75; lat += 6) {
          const phi = lat * DEG2RAD;
          const cp = Math.cos(phi);
          const sp = Math.sin(phi);
          const [rx, ry, rz] = rotateVec(cp * sl, sp, cp * cl, cosY, sinY, cosP, sinP);
          if (rz < 0) {
            started = false;
            continue;
          }
          const sx = cx + rx * R;
          const sy = cy - ry * R;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.stroke();
      }

      // 7. Front-hemisphere Fibonacci land dots batched into 5 fill calls for 60/120fps
      const frontDots: { cc: string; sx: number; sy: number; z: number }[] = [];
      const dotBuckets: [number, number, number][][] = [[], [], [], [], []];
      const zoomSqrt = Math.min(1.25, Math.sqrt(cam.zoom));
      const focusR = 2.25 * Math.min(1.3, cam.zoom);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const [rx, ry, rz] = rotateVec(d.x, d.y, d.z, cosY, sinY, cosP, sinP);
        if (rz < -0.02) continue;
        const sx = cx + rx * R;
        const sy = cy - ry * R;
        const isFocus = d.countryCode === hoverCC || d.countryCode === selectedCC;

        if (isFocus) {
          dotBuckets[4].push([sx, sy, focusR]);
        } else if (d.activity >= 70) {
          dotBuckets[3].push([sx, sy, (1.25 + (d.activity / 100) * 1.15) * zoomSqrt]);
        } else if (d.activity >= 40) {
          dotBuckets[2].push([sx, sy, (1.25 + (d.activity / 100) * 1.15) * zoomSqrt]);
        } else if (d.activity > 0) {
          dotBuckets[1].push([sx, sy, (1.25 + (d.activity / 100) * 1.15) * zoomSqrt]);
        } else {
          dotBuckets[0].push([sx, sy, 1.25 * zoomSqrt]);
        }

        if (rz > 0.08 && d.activity > 0) {
          frontDots.push({ cc: d.countryCode, sx, sy, z: rz });
        }
      }
      projectedDotsRef.current = frontDots;

      const bucketColors = [
        'rgba(74, 102, 158, 0.34)',
        'rgba(65, 112, 206, 0.56)',
        'rgba(79, 148, 255, 0.76)',
        'rgba(96, 195, 255, 0.92)',
        'rgba(186, 230, 253, 0.98)',
      ];
      for (let b = 0; b < 5; b++) {
        const list = dotBuckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = bucketColors[b];
        ctx.beginPath();
        for (let k = 0; k < list.length; k++) {
          const [sx, sy, r] = list[k];
          ctx.moveTo(sx + r, sy);
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // Subtle inner atmosphere rim highlight
      const rim = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
      rim.addColorStop(0, 'rgba(56, 189, 248, 0)');
      rim.addColorStop(0.86, 'rgba(56, 189, 248, 0.07)');
      rim.addColorStop(1, 'rgba(125, 211, 252, 0.42)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Thin crisp edge stroke around the globe
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.36)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 8. Animated 3D elevated parabolic arcs + travelling light beams + landing ripples
      const arcs = activeArcsRef.current;
      ctx.lineCap = 'round';
      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i];
        const pts = arc.points;
        const n = pts.length;
        const screenPts: { x: number; y: number; z: number; vis: boolean }[] = new Array(n);
        let anyVisible = false;
        for (let k = 0; k < n; k++) {
          const [px, py, pz] = pts[k];
          const [rx, ry, rz] = rotateVec(px, py, pz, cosY, sinY, cosP, sinP);
          // Elevated arc points stay visible slightly past the horizon limb
          const dist2 = rx * rx + ry * ry;
          const vis = rz > 0 || dist2 > 0.995;
          if (vis) anyVisible = true;
          screenPts[k] = { x: cx + rx * R, y: cy - ry * R, z: rz, vis };
        }
        if (!anyVisible) continue;

        // Subtle base arc guide
        ctx.strokeStyle = hexToRgba(arc.color, 0.22);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        let started = false;
        for (let k = 0; k < n; k++) {
          const sp = screenPts[k];
          if (!sp.vis) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(sp.x, sp.y);
            started = true;
          } else {
            ctx.lineTo(sp.x, sp.y);
          }
        }
        ctx.stroke();

        // Continuous sub-pixel travelling light beam (zero vertex snapping)
        const tailLen = 0.28;
        const rawT = (timeSec * arc.speed + arc.phaseOffset) % 1.45;
        if (rawT <= 1.0 + tailLen) {
          const headT = Math.min(1.0, rawT);
          const tailT = Math.max(0.0, rawT - tailLen);
          const tailPt = sampleArcScreen(screenPts, tailT);
          const headPt = sampleArcScreen(screenPts, headT);
          const maxIdx = n - 1;
          const firstInner = Math.floor(tailT * maxIdx) + 1;
          const lastInner = Math.ceil(headT * maxIdx) - 1;

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          if (Math.hypot(headPt.x - tailPt.x, headPt.y - tailPt.y) > 0.5 && (tailPt.vis || headPt.vis)) {
            const grad = ctx.createLinearGradient(tailPt.x, tailPt.y, headPt.x, headPt.y);
            grad.addColorStop(0, hexToRgba(arc.color, 0));
            grad.addColorStop(0.65, hexToRgba(arc.color, 0.72));
            grad.addColorStop(1, '#FFFFFF');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            let s2 = false;
            if (tailPt.vis) {
              ctx.moveTo(tailPt.x, tailPt.y);
              s2 = true;
            }
            for (let k = firstInner; k <= lastInner; k++) {
              const sp = screenPts[k];
              if (!sp.vis) {
                s2 = false;
                continue;
              }
              if (!s2) {
                ctx.moveTo(sp.x, sp.y);
                s2 = true;
              } else {
                ctx.lineTo(sp.x, sp.y);
              }
            }
            if (headPt.vis) {
              if (!s2) ctx.moveTo(headPt.x, headPt.y);
              else ctx.lineTo(headPt.x, headPt.y);
            }
            ctx.stroke();
          }

          // Smooth sub-pixel comet tip spark (fades gently as it lands)
          if (rawT <= 1.02 && headPt.vis) {
            const tipAlpha = rawT > 0.9 ? Math.max(0, 1 - (rawT - 0.9) / 0.12) : 1;
            ctx.fillStyle = hexToRgba(arc.color, 0.36 * tipAlpha);
            ctx.beginPath();
            ctx.arc(headPt.x, headPt.y, 4.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = `rgba(255,255,255,${tipAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(headPt.x, headPt.y, 1.9, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }

        // Overlapping expanding landing ripple ring as the beam glides into destination
        if (rawT >= 0.98 && rawT <= 1.38) {
          const rip = (rawT - 0.98) / 0.4;
          const dest = screenPts[n - 1];
          if (dest.vis && dest.z > 0.05) {
            ctx.strokeStyle = hexToRgba(arc.color, (1 - rip) * 0.85);
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(dest.x, dest.y, 2.5 + rip * 16, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      // 9. Depth-sorted 3D radial hub light spikes & clean Tier-1 labels
      const bs = beaconsRef.current;
      const projBeacons: { b: GlobeBeacon; sx: number; sy: number; tx: number; ty: number; z: number }[] = [];
      for (let i = 0; i < bs.length; i++) {
        const b = bs[i];
        const [rx, ry, rz] = rotateVec(b.x, b.y, b.z, cosY, sinY, cosP, sinP);
        if (rz < 0.05) continue;
        const alt = 1 + b.height;
        const sx = cx + rx * R;
        const sy = cy - ry * R;
        const tx = cx + rx * R * alt;
        const ty = cy - ry * R * alt;
        projBeacons.push({ b, sx, sy, tx, ty, z: rz });
      }
      projBeacons.sort((a, b) => a.z - b.z);
      projectedBeaconsRef.current = projBeacons.map(({ b, sx, sy, z }) => ({ b, sx, sy, z }));

      const labelBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
      ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < projBeacons.length; i++) {
        const { b, sx, sy, tx, ty, z } = projBeacons[i];
        const isHov = hoverRef.current?.kind === 'beacon' && hoverRef.current.beacon.id === b.id;
        const alpha = 0.4 + 0.6 * Math.min(1, z * 1.4);

        // Glowing base halo on globe surface
        ctx.fillStyle = hexToRgba(b.color, (isHov ? 0.55 : 0.28) * alpha);
        ctx.beginPath();
        ctx.arc(sx, sy, isHov ? 9 : 4 + (b.score / 100) * 3, 0, Math.PI * 2);
        ctx.fill();

        // Radial light pillar rising into space
        const pillarGrad = ctx.createLinearGradient(sx, sy, tx, ty);
        pillarGrad.addColorStop(0, hexToRgba(b.color, 0.9 * alpha));
        pillarGrad.addColorStop(1, '#FFFFFF');
        ctx.strokeStyle = pillarGrad;
        ctx.lineWidth = isHov ? 2.6 : 1.5 + (b.score / 100) * 1.1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        // Bright beacon tip
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(tx, ty, isHov ? 3 : 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Clean collision-free labels for major hubs facing camera
        if (b.kind === 'city_hub' && z > 0.38 && (b.score >= 42 || isHov || cam.zoom > 1.35)) {
          const text = b.label;
          const tw = ctx.measureText(text).width;
          const px = tx + 6;
          const py = ty - 2;
          const box = { x1: px - 4, y1: py - 8, x2: px + tw + 6, y2: py + 8 };
          const overlaps =
            !isHov &&
            labelBoxes.some(
              (o) => !(box.x2 < o.x1 || box.x1 > o.x2 || box.y2 < o.y1 || box.y1 > o.y2)
            );
          if (!overlaps && labelBoxes.length < 14) {
            labelBoxes.push(box);
            ctx.fillStyle = `rgba(6, 17, 38, ${(isHov ? 0.92 : 0.72 * alpha).toFixed(2)})`;
            ctx.beginPath();
            ctx.roundRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1, 4);
            ctx.fill();
            ctx.strokeStyle = hexToRgba(b.color, isHov ? 0.9 : 0.45 * alpha);
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.fillStyle = `rgba(241, 245, 249, ${(isHov ? 1 : 0.9 * alpha).toFixed(2)})`;
            ctx.fillText(text, px + 1, py);
          }
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Hit-test pointer against front-facing beacons then land dots
  const pickAt = useCallback(
    (clientX: number, clientY: number): HoverTarget | null => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return null;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      let bestBeacon: GlobeBeacon | null = null;
      let bestBDist = 15;
      for (const item of projectedBeaconsRef.current) {
        const d = Math.hypot(item.sx - x, item.sy - y);
        if (d < bestBDist) {
          bestBDist = d;
          bestBeacon = item.b;
        }
      }
      if (bestBeacon) {
        return { kind: 'beacon', x, y, beacon: bestBeacon };
      }

      let bestCC: string | null = null;
      let bestDDist = 14;
      for (const item of projectedDotsRef.current) {
        const d = Math.hypot(item.sx - x, item.sy - y);
        if (d < bestDDist) {
          bestDDist = d;
          bestCC = item.cc;
        }
      }
      if (bestCC) {
        const c = countryMap.get(bestCC);
        if (c) {
          return {
            kind: 'country',
            x,
            y,
            countryCode: bestCC,
            score: activityScores.get(bestCC) ?? 0,
            papers: c.humanoid_works_2020_2026 || 0,
            robots: c.tracked_robots_count || 0,
            stocks: stockCountByCC.get(bestCC) || 0,
            funding: c.tracked_funding_usd_m || 0,
          };
        }
      }
      return null;
    },
    [countryMap, activityScores, stockCountByCC]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    camRef.current.flying = false;
    camRef.current.velYaw = 0;
    camRef.current.velPitch = 0;
    dragRef.current = {
      active: true,
      moved: false,
      lastX: e.clientX,
      lastY: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      lastInteract: performance.now(),
    };
    (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      if (Math.hypot(e.clientX - dragRef.current.startX, e.clientY - dragRef.current.startY) > 4) {
        dragRef.current.moved = true;
      }
      const sens = 0.0055 / Math.sqrt(camRef.current.zoom);
      const dYaw = dx * sens;
      const dPitch = dy * sens;
      camRef.current.yaw += dYaw;
      camRef.current.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, camRef.current.pitch + dPitch));
      camRef.current.velYaw = dYaw;
      camRef.current.velPitch = dPitch;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      dragRef.current.lastInteract = performance.now();
      setHover(null);
      return;
    }
    setHover(pickAt(e.clientX, e.clientY));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    dragRef.current.lastInteract = performance.now();
    if (wasMoved) return;

    const hit = pickAt(e.clientX, e.clientY);
    if (!hit) return;
    setHover(null);
    if (hit.kind === 'beacon') {
      const b = hit.beacon;
      if (b.kind === 'city_hub' && b.hub) {
        onSelect({
          layer: 'city_hub',
          id: b.hub.id,
          lat: b.hub.lat,
          lng: b.hub.lng,
          country_code: b.hub.country_code,
        });
      } else if (b.kind === 'deployment' && b.deployment) {
        onSelect({
          layer: 'deployment',
          id: b.deployment.id,
          lat: b.deployment.lat,
          lng: b.deployment.lng,
          country_code: b.deployment.country_code,
        });
      }
    } else {
      const c = countryMap.get(hit.countryCode);
      if (c) {
        onSelect({
          layer: 'country',
          id: c.country_code,
          lat: c.lat,
          lng: c.lng,
          country_code: c.country_code,
        });
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    camRef.current.flying = false;
    dragRef.current.lastInteract = performance.now();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    camRef.current.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, camRef.current.zoom * factor));
  };

  // Unified search (cities, countries, robots, stock tickers, deployments)
  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: { key: string; label: string; sub: string; cc: string; onPick: () => void }[] = [];
    for (const s of data.stocks || []) {
      if (s.ticker.toLowerCase().includes(q) || s.company.toLowerCase().includes(q)) {
        hits.push({
          key: `s-${s.id}`,
          label: `${s.company} (${s.ticker})`,
          sub: `${s.exchange} · ${s.city}`,
          cc: s.country_code,
          onPick: () => {
            onSelect({ layer: 'stock', id: s.id, lat: s.lat, lng: s.lng, country_code: s.country_code });
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 4) break;
    }
    for (const r of data.robots) {
      if (r.name.toLowerCase().includes(q) || r.company.toLowerCase().includes(q)) {
        hits.push({
          key: `r-${r.id}`,
          label: r.name,
          sub: `${r.company} · ${r.city}`,
          cc: r.country_code,
          onPick: () => {
            onSelect({ layer: 'robot_oem', id: r.id, lat: r.lat, lng: r.lng, country_code: r.country_code });
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 8) break;
    }
    for (const h of cityHubs) {
      if (h.city.toLowerCase().includes(q)) {
        hits.push({
          key: `h-${h.id}`,
          label: h.city,
          sub: `${t('city_hub', 'City hub')} · ${countryName(h.country_code)}`,
          cc: h.country_code,
          onPick: () => {
            onSelect({ layer: 'city_hub', id: h.id, lat: h.lat, lng: h.lng, country_code: h.country_code });
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 11) break;
    }
    for (const c of data.countries) {
      if (
        countryName(c.country_code, c.name_en).toLowerCase().includes(q) ||
        c.name_en.toLowerCase().includes(q) ||
        c.country_code.toLowerCase() === q
      ) {
        hits.push({
          key: `c-${c.country_code}`,
          label: countryName(c.country_code, c.name_en),
          sub: `${t('metric_activity', 'Activity index')} ${activityScores.get(c.country_code) ?? 0}/100`,
          cc: c.country_code,
          onPick: () => {
            onSelect({
              layer: 'country',
              id: c.country_code,
              lat: c.lat,
              lng: c.lng,
              country_code: c.country_code,
            });
            setSearchQuery('');
          },
        });
      }
      if (hits.length >= 14) break;
    }
    return hits;
  }, [searchQuery, data, cityHubs, activityScores, countryName, onSelect, t]);

  const flowButtons: { id: 'ALL' | GlobeFlowKind; label: string; color?: string }[] = [
    { id: 'ALL', label: t('globe_flow_all', 'All flows') },
    { id: 'deployment', label: t('globe_flow_deployments', 'Deployments'), color: FLOW_COLORS.deployment },
    { id: 'research', label: t('globe_flow_research', 'Research'), color: FLOW_COLORS.research },
    { id: 'supply', label: t('globe_flow_supply', 'Supply chain'), color: FLOW_COLORS.supply },
    { id: 'opensource', label: t('layer_opensource', 'Open source'), color: FLOW_COLORS.opensource },
  ];

  const resetView = () => {
    const cam = camRef.current;
    cam.targetYaw = DEFAULT_YAW;
    cam.targetPitch = DEFAULT_PITCH;
    cam.targetZoom = DEFAULT_ZOOM;
    cam.flying = true;
    dragRef.current.lastInteract = 0;
    setIsSpinning(true);
    onSelect(null);
  };

  const stageW = stageRef.current?.clientWidth || 1000;
  const stageH = stageRef.current?.clientHeight || 600;

  return (
    <div className="globe-shell" data-has-sheet={selected ? 'true' : 'false'}>
      <div className="globe-stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          className="globe-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            dragRef.current.active = false;
            setHover(null);
          }}
          onWheel={handleWheel}
          role="img"
          aria-label="Interactive 3D global humanoid robotics live network globe"
        />

        {/* Floating Top HUD */}
        <header className="globe-topbar">
          <div className="globe-top-left">
            <div className="globe-search-wrap">
              <Search size={13} aria-hidden="true" />
              <input
                type="text"
                className="globe-search-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchHits.length > 0 && (
                <div className="globe-search-pop">
                  {searchHits.map((h) => (
                    <button key={h.key} type="button" className="globe-search-item" onClick={h.onPick}>
                      <span className="globe-search-row">
                        <CountryFlag code={h.cc} size="sm" label={countryName(h.cc)} />
                        <strong>{h.label}</strong>
                      </span>
                      <span className="globe-search-sub">{h.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="globe-kpi-strip num">
              <span><strong>{formatNumber(data.countries.length)}</strong> {t('layer_countries', 'Countries')}</span>
              <span className="globe-kpi-sep">·</span>
              <span><strong>{formatNumber(data.robots.length)}</strong> {t('layer_robots', 'Robots')}</span>
              <span className="globe-kpi-sep">·</span>
              <span><strong>{formatNumber(data.stocks.length)}</strong> {t('layer_stocks', 'Stocks')}</span>
              <span className="globe-kpi-sep">·</span>
              <span><strong>{formatNumber(data.deployments.length)}</strong> {t('layer_deployments', 'Deployments')}</span>
            </div>
          </div>

          <div className="globe-mode-switch" role="group" aria-label="Map view mode">
            <button
              type="button"
              className="globe-mode-btn"
              onClick={() => onMapModeChange('atlas')}
            >
              {t('mode_atlas', 'Atlas Map')}
            </button>
            <button type="button" className="globe-mode-btn active" aria-pressed="true">
              <Sparkles size={12} /> {t('mode_globe', 'Live Globe')}
            </button>
            <button
              type="button"
              className="globe-mode-btn"
              onClick={() => onMapModeChange('civ')}
            >
              ★ {t('mode_civ', 'Civ Map')}
            </button>
            <button
              type="button"
              className={`globe-mode-btn globe-spin-btn ${isSpinning ? 'active' : ''}`}
              aria-pressed={isSpinning}
              title={t('auto_spin', 'Spin')}
              onClick={() => {
                setIsSpinning((s) => {
                  const next = !s;
                  if (next) dragRef.current.lastInteract = 0;
                  return next;
                });
              }}
            >
              {isSpinning ? <Pause size={12} /> : <Play size={12} />}
            </button>
          </div>
        </header>

        {/* Bottom-Left Live Ticker & Flow Filters */}
        <div className="globe-dock">
          {currentTickerArc && (
            <button
              type="button"
              className="globe-ticker"
              onClick={() => {
                if (currentTickerArc.targetEntity) {
                  onSelect(currentTickerArc.targetEntity);
                } else {
                  flyTo(currentTickerArc.toLat, currentTickerArc.toLng, 1.32);
                }
              }}
            >
              <span
                className="globe-ticker-dot"
                style={{ background: currentTickerArc.color, boxShadow: `0 0 10px ${currentTickerArc.color}` }}
              />
              <span className="globe-ticker-body">
                <strong className="globe-ticker-title">{currentTickerArc.title}</strong>
                <span className="globe-ticker-sub">
                  {currentTickerArc.fromLabel} → {currentTickerArc.toLabel} · {currentTickerArc.subtitle}
                </span>
              </span>
            </button>
          )}

          <div className="globe-filter-row" role="toolbar" aria-label="Globe data flows">
            {flowButtons.map((fb) => (
              <button
                key={fb.id}
                type="button"
                className={`globe-filter-btn ${flowFilter === fb.id ? 'active' : ''}`}
                onClick={() => setFlowFilter(fb.id)}
              >
                {fb.color && <span className="globe-flow-dot" style={{ background: fb.color }} />}
                <span>{fb.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom-Right Zoom & Reset Controls */}
        <div className="globe-zoom-controls">
          <button
            type="button"
            className="globe-icon-btn"
            aria-label="Zoom in"
            onClick={() => {
              camRef.current.flying = false;
              camRef.current.zoom = Math.min(MAX_ZOOM, camRef.current.zoom * 1.2);
            }}
          >
            <Plus size={14} />
          </button>
          <button
            type="button"
            className="globe-icon-btn"
            aria-label="Zoom out"
            onClick={() => {
              camRef.current.flying = false;
              camRef.current.zoom = Math.max(MIN_ZOOM, camRef.current.zoom * 0.83);
            }}
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            className="globe-icon-btn"
            aria-label={t('reset', 'Reset')}
            onClick={resetView}
          >
            <RotateCcw size={13} />
          </button>
        </div>

        {/* Glass Hover Tooltip */}
        {hover && (
          <div
            className="globe-tooltip"
            style={{
              left: hover.x + 16 + 240 > stageW ? Math.max(12, hover.x - 252) : hover.x + 16,
              top: hover.y + 16 + 150 > stageH ? Math.max(58, hover.y - 140) : Math.max(58, hover.y - 20),
            }}
          >
            {hover.kind === 'beacon' && hover.beacon.hub && (
              <>
                <div className="globe-tt-head">
                  <CountryFlag code={hover.beacon.countryCode} size="sm" label={countryName(hover.beacon.countryCode)} />
                  <strong>{hover.beacon.hub.city}</strong>
                  <span className="globe-tt-score num">{hover.beacon.hub.score}/100</span>
                </div>
                <div className="globe-tt-sub">{countryName(hover.beacon.countryCode)}</div>
                <div className="globe-tt-grid num">
                  <span>{t('layer_robots', 'Robots')} <strong>{hover.beacon.hub.robots_count}</strong></span>
                  <span>{t('humanoid_papers', 'Papers')} <strong>{formatNumber(hover.beacon.hub.humanoid_papers)}</strong></span>
                  <span>{t('layer_stocks', 'Stocks')} <strong>{hover.beacon.hub.stocks_count}</strong></span>
                  <span>{t('layer_deployments', 'Deployments')} <strong>{hover.beacon.hub.deployments_count}</strong></span>
                </div>
              </>
            )}
            {hover.kind === 'beacon' && hover.beacon.deployment && (
              <>
                <div className="globe-tt-head">
                  <CountryFlag code={hover.beacon.countryCode} size="sm" label={countryName(hover.beacon.countryCode)} />
                  <strong>{hover.beacon.deployment.customer}</strong>
                </div>
                <div className="globe-tt-sub">
                  {hover.beacon.deployment.robot_name} · {hover.beacon.deployment.site_name}
                </div>
              </>
            )}
            {hover.kind === 'country' && (
              <>
                <div className="globe-tt-head">
                  <CountryFlag code={hover.countryCode} size="sm" label={countryName(hover.countryCode)} />
                  <strong>{countryName(hover.countryCode)}</strong>
                  <span className="globe-tt-score num">{hover.score}/100</span>
                </div>
                <div className="globe-tt-grid num">
                  <span>{t('humanoid_papers', 'Papers')} <strong>{formatNumber(hover.papers)}</strong></span>
                  <span>{t('layer_robots', 'Robots')} <strong>{hover.robots}</strong></span>
                  <span>{t('layer_stocks', 'Stocks')} <strong>{hover.stocks}</strong></span>
                  <span>{t('tracked_funding', 'Funding')} <strong>{hover.funding > 0 ? formatUSD(hover.funding) : '-'}</strong></span>
                </div>
              </>
            )}
            <div className="globe-tt-hint">{t('click_for_details', 'Click for full profile')}</div>
          </div>
        )}
      </div>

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
