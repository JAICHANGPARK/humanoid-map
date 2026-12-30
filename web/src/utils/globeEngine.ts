import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import type {
  DeploymentRecord,
  HumanoidDatasetBundle,
  SelectedEntity,
  StockRecord,
} from '../types/data';
import {
  NUMERIC_TO_ISO2,
  buildCityHubs,
  computeCountryActivityScores,
  type CityHubRecord,
} from './atlasMetrics';

export type GlobeFlowKind = 'deployment' | 'research' | 'supply' | 'opensource';

export interface GlobeLandDot {
  x: number;
  y: number;
  z: number;
  lat: number;
  lng: number;
  countryCode: string;
  activity: number;
}

export interface GlobeStar {
  nx: number; // 0..1
  ny: number; // 0..1
  size: number;
  alpha: number;
  phase: number;
}

export interface GlobeArc {
  id: string;
  kind: GlobeFlowKind;
  fromLabel: string;
  toLabel: string;
  fromCC: string;
  toCC: string;
  fromLat: number;
  fromLng: number;
  toLat: number;
  toLng: number;
  title: string;
  subtitle: string;
  color: string;
  points: [number, number, number][];
  phaseOffset: number;
  speed: number;
  targetEntity?: SelectedEntity;
}

export interface GlobeBeacon {
  id: string;
  kind: 'city_hub' | 'deployment' | 'stock';
  label: string;
  countryCode: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  z: number;
  height: number;
  color: string;
  score: number;
  hub?: CityHubRecord;
  deployment?: DeploymentRecord;
  stock?: StockRecord;
}

export const FLOW_COLORS: Record<GlobeFlowKind, string> = {
  deployment: '#E879F9', // luminous magenta-violet
  research: '#38BDF8',   // electric sky cyan
  supply: '#FBBF24',     // warm amber gold
  opensource: '#34D399', // emerald open-source graph
};

const DEG2RAD = Math.PI / 180;

export function latLngToVec3(lat: number, lng: number): [number, number, number] {
  const phi = lat * DEG2RAD;
  const lam = lng * DEG2RAD;
  const cosPhi = Math.cos(phi);
  return [cosPhi * Math.sin(lam), Math.sin(phi), cosPhi * Math.cos(lam)];
}

export function angularDistanceRad(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const p1 = lat1 * DEG2RAD;
  const p2 = lat2 * DEG2RAD;
  const dLat = (lat2 - lat1) * DEG2RAD;
  const dLng = (lng2 - lng1) * DEG2RAD;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(p1) * Math.cos(p2) * sinDLng * sinDLng;
  return 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

function greatCircleKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  return angularDistanceRad(lat1, lng1, lat2, lng2) * 6371;
}

export function buildArcPoints(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
  segments = 32
): [number, number, number][] {
  const a = latLngToVec3(lat1, lng1);
  const b = latLngToVec3(lat2, lng2);
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);
  const maxAlt = Math.max(0.09, Math.min(0.36, 0.08 + omega * 0.16));

  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    let x: number;
    let y: number;
    let z: number;
    if (sinOmega < 1e-4) {
      x = a[0] + (b[0] - a[0]) * t;
      y = a[1] + (b[1] - a[1]) * t;
      z = a[2] + (b[2] - a[2]) * t;
      const len = Math.hypot(x, y, z) || 1;
      x /= len;
      y /= len;
      z /= len;
    } else {
      const k1 = Math.sin((1 - t) * omega) / sinOmega;
      const k2 = Math.sin(t * omega) / sinOmega;
      x = a[0] * k1 + b[0] * k2;
      y = a[1] * k1 + b[1] * k2;
      z = a[2] * k1 + b[2] * k2;
    }
    const alt = 1 + maxAlt * Math.sin(Math.PI * t);
    pts.push([x * alt, y * alt, z * alt]);
  }
  return pts;
}

interface BBoxPoly {
  iso2: string;
  rings: number[][][];
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

function pointInRing(lon: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

interface CachedDotBase {
  x: number;
  y: number;
  z: number;
  lat: number;
  lng: number;
  countryCode: string;
}

let cachedLandBase: CachedDotBase[] | null = null;

function getLandDotBase(): CachedDotBase[] {
  if (cachedLandBase) return cachedLandBase;
  const topo = worldAtlasRaw as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topo, topo.objects.countries) as any;

  const polys: BBoxPoly[] = [];
  for (const f of fc.features || []) {
    const idStr = String(f.id ?? '').padStart(3, '0');
    if (idStr === '010') continue; // omit Antarctica for cleaner visual balance
    const iso2 = NUMERIC_TO_ISO2[idStr] || '';
    if (!iso2 || !f.geometry) continue;
    const rawPolys: number[][][][] =
      f.geometry.type === 'Polygon'
        ? [f.geometry.coordinates]
        : f.geometry.type === 'MultiPolygon'
          ? f.geometry.coordinates
          : [];
    for (const rings of rawPolys) {
      const outer = rings[0];
      if (!outer || outer.length < 3) continue;
      let minLon = Infinity;
      let maxLon = -Infinity;
      let minLat = Infinity;
      let maxLat = -Infinity;
      for (const pt of outer) {
        if (pt[0] < minLon) minLon = pt[0];
        if (pt[0] > maxLon) maxLon = pt[0];
        if (pt[1] < minLat) minLat = pt[1];
        if (pt[1] > maxLat) maxLat = pt[1];
      }
      polys.push({ iso2, rings, minLon, maxLon, minLat, maxLat });
    }
  }

  // Bucket polygons by 15-degree latitude bands for super fast startup (< 30ms)
  const bands: BBoxPoly[][] = Array.from({ length: 12 }, () => []);
  for (const p of polys) {
    const b0 = Math.max(0, Math.min(11, Math.floor((p.minLat + 90) / 15)));
    const b1 = Math.max(0, Math.min(11, Math.floor((p.maxLat + 90) / 15)));
    for (let b = b0; b <= b1; b++) bands[b].push(p);
  }

  const N = 8400;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const out: CachedDotBase[] = [];

  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const lat = Math.asin(y) / DEG2RAD;
    if (lat < -58 || lat > 80) continue;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const lng = Math.atan2(x, z) / DEG2RAD;

    const band = bands[Math.max(0, Math.min(11, Math.floor((lat + 90) / 15)))];
    let hitCC: string | null = null;
    for (let k = 0; k < band.length; k++) {
      const p = band[k];
      if (lng < p.minLon || lng > p.maxLon || lat < p.minLat || lat > p.maxLat) continue;
      if (pointInRing(lng, lat, p.rings[0])) {
        let inHole = false;
        for (let h = 1; h < p.rings.length; h++) {
          if (pointInRing(lng, lat, p.rings[h])) {
            inHole = true;
            break;
          }
        }
        if (!inHole) {
          hitCC = p.iso2;
          break;
        }
      }
    }
    if (hitCC) {
      out.push({ x, y, z, lat, lng, countryCode: hitCC });
    }
  }

  cachedLandBase = out;
  return out;
}

export function buildGlobeLandDots(data: HumanoidDatasetBundle): GlobeLandDot[] {
  const base = getLandDotBase();
  const scores = computeCountryActivityScores(data.countries);
  return base.map((d) => ({
    ...d,
    activity: scores.get(d.countryCode) ?? 0,
  }));
}

export function buildGlobeStars(count = 150): GlobeStar[] {
  const stars: GlobeStar[] = [];
  let s = 42197;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    stars.push({
      nx: rand(),
      ny: rand(),
      size: 0.6 + rand() * 1.4,
      alpha: 0.2 + rand() * 0.65,
      phase: rand() * Math.PI * 2,
    });
  }
  return stars;
}

function hashPhase(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return (h % 1000) / 1000;
}

export function buildGlobeBeacons(
  data: HumanoidDatasetBundle,
  cityHubs: CityHubRecord[]
): GlobeBeacon[] {
  const beacons: GlobeBeacon[] = [];
  const usedCoords: [number, number][] = [];

  for (const h of cityHubs.slice(0, 56)) {
    const [x, y, z] = latLngToVec3(h.lat, h.lng);
    let color = '#38BDF8';
    if (h.deployments_count > 0) color = FLOW_COLORS.deployment;
    else if (h.stocks_count >= 2) color = '#34D399';
    else if (h.robots_count >= 2) color = '#FB923C';
    else if (h.institutions_count >= 3) color = FLOW_COLORS.research;
    beacons.push({
      id: `hub:${h.id}`,
      kind: 'city_hub',
      label: h.city,
      countryCode: h.country_code,
      lat: h.lat,
      lng: h.lng,
      x,
      y,
      z,
      height: 0.035 + (h.score / 100) * 0.21,
      color,
      score: h.score,
      hub: h,
    });
    usedCoords.push([h.lat, h.lng]);
  }

  // Ensure notable standalone deployment sites also shine on the globe
  for (const d of data.deployments || []) {
    if (usedCoords.some(([la, ln]) => Math.hypot(la - d.lat, ln - d.lng) < 1.2)) continue;
    const [x, y, z] = latLngToVec3(d.lat, d.lng);
    beacons.push({
      id: `dep:${d.id}`,
      kind: 'deployment',
      label: `${d.customer} (${d.city})`,
      countryCode: d.country_code,
      lat: d.lat,
      lng: d.lng,
      x,
      y,
      z,
      height: 0.09,
      color: FLOW_COLORS.deployment,
      score: 62,
      deployment: d,
    });
    usedCoords.push([d.lat, d.lng]);
  }

  return beacons;
}

export function buildGlobeArcs(
  data: HumanoidDatasetBundle,
  cityHubs: CityHubRecord[]
): GlobeArc[] {
  const arcs: GlobeArc[] = [];
  const robotById = new Map(data.robots.map((r) => [r.id, r]));
  const compByName = new Map(
    (data.companies || []).map((c) => [c.name.toLowerCase(), c])
  );

  // 1. Factory Deployment Arcs (OEM HQ -> Customer Factory Site)
  let depCount = 0;
  for (const d of data.deployments || []) {
    if (depCount >= 18) break;
    const r = robotById.get(d.robot_id);
    const c = compByName.get(d.oem.toLowerCase());
    const fromLat = r?.lat ?? c?.lat;
    const fromLng = r?.lng ?? c?.lng;
    const fromCC = r?.country_code ?? c?.country_code ?? d.country_code;
    const fromCity = r?.city ?? c?.city ?? d.oem;
    if (typeof fromLat !== 'number' || typeof fromLng !== 'number') continue;
    if (greatCircleKm(fromLat, fromLng, d.lat, d.lng) < 120) continue;
    arcs.push({
      id: `arc-dep-${d.id}`,
      kind: 'deployment',
      fromLabel: `${d.oem} (${fromCity.split(',')[0]})`,
      toLabel: `${d.customer} · ${d.city.split(',')[0]}`,
      fromCC,
      toCC: d.country_code,
      fromLat,
      fromLng,
      toLat: d.lat,
      toLng: d.lng,
      title: `${d.robot_name} -> ${d.customer}`,
      subtitle: d.site_name,
      color: FLOW_COLORS.deployment,
      points: buildArcPoints(fromLat, fromLng, d.lat, d.lng, 34),
      phaseOffset: hashPhase(d.id),
      speed: 0.14 + (depCount % 4) * 0.018,
      targetEntity: {
        layer: 'deployment',
        id: d.id,
        lat: d.lat,
        lng: d.lng,
        country_code: d.country_code,
      },
    });
    depCount += 1;
  }

  // 2. International Co-Authored Research Arcs (Top cited cross-border papers)
  const instById = new Map(data.institutions.map((i) => [i.openalex_id, i]));
  const sortedPapers = [...data.papers]
    .filter((p) => (p.institution_ids || []).length >= 2)
    .sort((a, b) => (b.citations || 0) - (a.citations || 0));

  const seenPaperPairs = new Set<string>();
  let resCount = 0;
  for (const p of sortedPapers) {
    if (resCount >= 16) break;
    const insts = p.institution_ids
      .map((id) => instById.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    let found = false;
    for (let i = 0; i < insts.length && !found; i++) {
      for (let j = i + 1; j < insts.length && !found; j++) {
        const a = insts[i];
        const b = insts[j];
        if (a.country_code === b.country_code) continue;
        if (greatCircleKm(a.lat, a.lng, b.lat, b.lng) < 600) continue;
        const pairKey = [a.city, b.city].sort().join('|');
        if (seenPaperPairs.has(pairKey)) continue;
        seenPaperPairs.add(pairKey);
        arcs.push({
          id: `arc-res-${p.id}-${resCount}`,
          kind: 'research',
          fromLabel: a.city,
          toLabel: b.city,
          fromCC: a.country_code,
          toCC: b.country_code,
          fromLat: a.lat,
          fromLng: a.lng,
          toLat: b.lat,
          toLng: b.lng,
          title: p.title.length > 52 ? `${p.title.slice(0, 50)}...` : p.title,
          subtitle: `${a.country_code} <-> ${b.country_code}${p.year ? ` (${p.year})` : ''}`,
          color: FLOW_COLORS.research,
          points: buildArcPoints(a.lat, a.lng, b.lat, b.lng, 36),
          phaseOffset: hashPhase(p.id),
          speed: 0.12 + (resCount % 5) * 0.014,
          targetEntity: {
            layer: 'institution',
            id: a.openalex_id,
            lat: a.lat,
            lng: a.lng,
            country_code: a.country_code,
          },
        });
        resCount += 1;
        found = true;
      }
    }
  }

  // 3. Real Hardware & Actuator Supply Chain Arcs (supply_chain.json used_by -> OEM HQ)
  const GENERIC_OEM_NAMES = new Set([
    'humanoid',
    'robotics',
    'robot',
    'global',
    'industrial',
    'china',
    'us',
    'europe',
  ]);
  const normalizeOemKey = (raw: string) =>
    raw.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();

  type OemLoc = {
    id: string;
    name: string;
    city: string;
    country_code: string;
    lat: number;
    lng: number;
  };
  const oemMap = new Map<string, OemLoc>();
  for (const c of data.companies || []) {
    const k = normalizeOemKey(c.name);
    if (k && !GENERIC_OEM_NAMES.has(k)) {
      oemMap.set(k, {
        id: c.id,
        name: c.name,
        city: c.city,
        country_code: c.country_code,
        lat: c.lat,
        lng: c.lng,
      });
    }
  }
  for (const r of data.robots) {
    const ck = normalizeOemKey(r.company);
    if (ck && !GENERIC_OEM_NAMES.has(ck) && !oemMap.has(ck)) {
      oemMap.set(ck, {
        id: r.id,
        name: r.company,
        city: r.city,
        country_code: r.country_code,
        lat: r.lat,
        lng: r.lng,
      });
    }
    const rk = normalizeOemKey(r.name);
    if (rk.length >= 5 && !GENERIC_OEM_NAMES.has(rk)) {
      oemMap.set(rk, {
        id: r.id,
        name: `${r.company} ${r.name}`,
        city: r.city,
        country_code: r.country_code,
        lat: r.lat,
        lng: r.lng,
      });
    }
  }
  const oemEntries = [...oemMap.entries()].sort((a, b) => b[0].length - a[0].length);
  const matchOemTarget = (usedBy: string): OemLoc | null => {
    const raw = normalizeOemKey(usedBy);
    if (!raw || GENERIC_OEM_NAMES.has(raw)) return null;
    const exact = oemMap.get(raw);
    if (exact) return exact;
    for (const [key, val] of oemEntries) {
      if (key.length < 5 || GENERIC_OEM_NAMES.has(key)) continue;
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp(`\\b${escaped}\\b`, 'i').test(raw)) return val;
    }
    return null;
  };

  const seenSupplyPairs = new Set<string>();
  let supIdx = 0;
  for (const s of data.supplyChain || []) {
    for (const targetLabel of s.used_by || []) {
      const m = matchOemTarget(targetLabel);
      if (!m) continue;
      if (greatCircleKm(s.lat, s.lng, m.lat, m.lng) < 120) continue;
      const pairKey = `${s.id}->${m.id}`;
      if (seenSupplyPairs.has(pairKey)) continue;
      seenSupplyPairs.add(pairKey);
      arcs.push({
        id: `arc-sup-${s.id}-${supIdx}`,
        kind: 'supply',
        fromLabel: `${s.company} (${s.city.split(',')[0]})`,
        toLabel: `${m.name} (${m.city.split(',')[0]})`,
        fromCC: s.country_code,
        toCC: m.country_code,
        fromLat: s.lat,
        fromLng: s.lng,
        toLat: m.lat,
        toLng: m.lng,
        title: `${s.company} -> ${m.name}`,
        subtitle: `${s.category.replaceAll('_', ' ')} (${s.tier})`,
        color: FLOW_COLORS.supply,
        points: buildArcPoints(s.lat, s.lng, m.lat, m.lng, 32),
        phaseOffset: hashPhase(pairKey),
        speed: 0.11 + (supIdx % 4) * 0.015,
        targetEntity: {
          layer: 'supply_chain',
          id: s.id,
          lat: s.lat,
          lng: s.lng,
          country_code: s.country_code,
        },
      });
      supIdx += 1;
    }
  }

  // 4. Real Open-Source Dependency & Co-Paper Arcs (oss_graph.json edges -> opensource.json coords)
  const repoById = new Map(data.opensource.map((o) => [o.id, o]));
  const relationRank: Record<string, number> = {
    builds_on: 3,
    shared_paper: 2,
    same_ecosystem: 1,
  };
  const sortedEdges = [...(data.ossGraph?.edges || [])].sort((a, b) => {
    const rDiff = (relationRank[b.relation] || 0) - (relationRank[a.relation] || 0);
    if (rDiff !== 0) return rDiff;
    return (b.weight || 0) - (a.weight || 0);
  });

  const seenOssCities = new Set<string>();
  let ossIdx = 0;
  for (const e of sortedEdges) {
    if (ossIdx >= 18) break;
    const a = repoById.get(e.source);
    const b = repoById.get(e.target);
    if (!a || !b || a.id === b.id) continue;
    if (greatCircleKm(a.lat, a.lng, b.lat, b.lng) < 400) continue;
    const cityPair = [a.city, b.city].sort().join('|');
    if (seenOssCities.has(cityPair)) continue;
    seenOssCities.add(cityPair);
    arcs.push({
      id: `arc-oss-${ossIdx}`,
      kind: 'opensource',
      fromLabel: `${a.name} (${a.city.split(',')[0]})`,
      toLabel: `${b.name} (${b.city.split(',')[0]})`,
      fromCC: a.country_code,
      toCC: b.country_code,
      fromLat: a.lat,
      fromLng: a.lng,
      toLat: b.lat,
      toLng: b.lng,
      title: `${a.name} -> ${b.name}`,
      subtitle: `${e.relation.replaceAll('_', ' ')} · ${a.country_code} <-> ${b.country_code}`,
      color: FLOW_COLORS.opensource,
      points: buildArcPoints(a.lat, a.lng, b.lat, b.lng, 32),
      phaseOffset: hashPhase(`${a.id}-${b.id}`),
      speed: 0.13 + (ossIdx % 3) * 0.018,
      targetEntity: {
        layer: 'opensource',
        id: a.id,
        lat: a.lat,
        lng: a.lng,
        country_code: a.country_code,
      },
    });
    ossIdx += 1;
  }

  return arcs;
}
