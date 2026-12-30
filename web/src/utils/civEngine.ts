import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import type { CountryRecord, HumanoidDatasetBundle } from '../types/data';
import {
  NUMERIC_TO_ISO2,
  buildCityHubs,
  computeCountryActivityScores,
  type CityHubRecord,
} from './atlasMetrics';

export type CivLens =
  | 'terrain'
  | 'activity'
  | 'science'
  | 'production'
  | 'gold'
  | 'stocks'
  | 'culture';

export type CivBiome =
  | 'ocean'
  | 'coast'
  | 'plains'
  | 'forest'
  | 'tundra'
  | 'desert'
  | 'jungle';

export type CivDistrict = 'campus' | 'industrial' | 'commercial' | 'commons';

export type CivResourceKind =
  | 'factory'
  | 'supply'
  | 'lab'
  | 'capital'
  | 'oss'
  | 'exchange'
  | 'deployment'
  | 'wonder';

export interface CivEmpire {
  countryCode: string;
  name: string;
  primary: string;
  secondary: string;
  activity: number;
  science: number;
  production: number;
  gold: number;
  culture: number;
  stocksCount: number;
  stocksAvgReturn: number | null;
  deploymentsCount: number;
  robots: number;
  papers: number;
  institutions: number;
  fundingUsdM: number;
  opensource: number;
  country: CountryRecord;
}

export interface CivHex {
  index: number;
  col: number;
  row: number;
  cx: number; // world pixel center X (in hex space)
  cy: number; // world pixel center Y (in hex space)
  lat: number;
  lng: number;
  isLand: boolean;
  countryCode: string | null;
  biome: CivBiome;
  hill: boolean;
  mountain: boolean;
  lens: {
    activity: number;
    science: number;
    production: number;
    gold: number;
    stocks: number;
    culture: number;
  };
  yields: {
    science: number;
    production: number;
    gold: number;
    culture: number;
  };
  cityId: string | null;
  resource: CivResourceKind | null;
  wonderName: string | null;
}

export interface CivCity {
  id: string;
  city: string;
  countryCode: string;
  col: number;
  row: number;
  cx: number;
  cy: number;
  lat: number;
  lng: number;
  population: number;
  isCapital: boolean;
  score: number;
  districts: CivDistrict[];
  hub: CityHubRecord;
  primary: string;
  secondary: string;
}

export interface CivRoute {
  fromCityId: string;
  toCityId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind: 'supply' | 'research';
}

export interface CivBorderEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}

export interface CivWorld {
  cols: number;
  rows: number;
  hexRadius: number;
  worldW: number;
  worldH: number;
  hexes: CivHex[];
  empires: CivEmpire[];
  empireMap: Map<string, CivEmpire>;
  cities: CivCity[];
  cityByHex: Map<number, CivCity>;
  routes: CivRoute[];
  borders: CivBorderEdge[];
  totals: {
    science: number;
    production: number;
    gold: number;
    stocks: number;
    deployments: number;
    culture: number;
  };
}

export const COLS = 192;
export const ROWS = 92;
export const HEX_R = 9;
const LON_MIN = -172;
const LON_MAX = 178;
const LAT_MIN = -54;
const LAT_MAX = 72;
const SQRT3 = Math.sqrt(3);
const HEX_DLAT = (LAT_MAX - LAT_MIN) / (ROWS - 1);
const HEX_DLNG = (LON_MAX - LON_MIN) / (COLS - 0.5);

// Distinct authentic Civ banner palettes for leading robotics nations
const NATION_PALETTES: Record<string, [string, string]> = {
  CN: ['#b83232', '#f3d06b'],
  US: ['#2858a8', '#f2ede0'],
  KR: ['#137a7f', '#e9f6f5'],
  JP: ['#c23b5a', '#fff5f7'],
  DE: ['#b88924', '#1c1917'],
  GB: ['#5f46a8', '#f3e8ff'],
  FR: ['#2c5299', '#e0ebff'],
  CH: ['#b32944', '#ffffff'],
  CA: ['#c44d2d', '#fff3eb'],
  IT: ['#247a4c', '#ecfdf5'],
  IL: ['#1d6fb8', '#f0f9ff'],
  NO: ['#1e4e79', '#f1f5f9'],
  SE: ['#25589e', '#f5c84c'],
  NL: ['#c96218', '#fff7ed'],
  ES: ['#b55d1c', '#fef3c7'],
  IN: ['#c76818', '#fff7ed'],
  SG: ['#b83a4b', '#f8fafc'],
  AU: ['#1d5e4b', '#f5d061'],
  TW: ['#2a6b9e', '#e0f2fe'],
  HK: ['#9e2f50', '#fef2f2'],
  FI: ['#2d5d8a', '#f1f5f9'],
  DK: ['#a8323e', '#fff1f2'],
  PL: ['#a83f4f', '#f8fafc'],
  RU: ['#475569', '#e2e8f0'],
  BR: ['#2a7f4e', '#f3d06b'],
  AE: ['#8f6a24', '#fefce8'],
  SA: ['#1e6f4a', '#ecfdf5'],
};

const FALLBACK_PALETTES: [string, string][] = [
  ['#4e6a85', '#f1f5f9'],
  ['#5b6f52', '#f0fdf4'],
  ['#7a5b4a', '#fef3c7'],
  ['#5f5a7a', '#f3e8ff'],
  ['#4a7378', '#ecfeff'],
  ['#7c5a5a', '#fff1f2'],
];

function paletteForCountry(cc: string): [string, string] {
  if (NATION_PALETTES[cc]) return NATION_PALETTES[cc];
  let h = 0;
  for (let i = 0; i < cc.length; i++) h = (h * 31 + cc.charCodeAt(i)) >>> 0;
  return FALLBACK_PALETTES[h % FALLBACK_PALETTES.length];
}

function hash2d(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

interface BBoxPoly {
  iso2: string;
  rings: number[][][];
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

let cachedPolys: BBoxPoly[] | null = null;

function unwrapRing(ring: number[][]): number[][] {
  if (ring.length === 0) return ring;
  const out: number[][] = [[ring[0][0], ring[0][1]]];
  for (let i = 1; i < ring.length; i++) {
    const prevLng = out[i - 1][0];
    let lng = ring[i][0];
    while (lng - prevLng > 180) lng -= 360;
    while (lng - prevLng < -180) lng += 360;
    out.push([lng, ring[i][1]]);
  }
  return out;
}

function getLandPolygons(): BBoxPoly[] {
  if (cachedPolys) return cachedPolys;
  const topo = worldAtlasRaw as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topo, topo.objects.countries) as any;
  const out: BBoxPoly[] = [];
  for (const f of fc.features || []) {
    const idStr = String(f.id ?? '').padStart(3, '0');
    if (idStr === '010') continue; // skip Antarctica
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
      const unwrappedRings = rings.map((r, ri) => {
        const ur = unwrapRing(r);
        if (ri === 0 || ur.length === 0) return ur;
        const refLon = outer[0][0];
        let shift = 0;
        while (ur[0][0] + shift - refLon > 180) shift -= 360;
        while (ur[0][0] + shift - refLon < -180) shift += 360;
        return shift === 0 ? ur : ur.map(([x, y]) => [x + shift, y]);
      });
      const uOuter = unwrappedRings[0];
      let minLon = Infinity;
      let maxLon = -Infinity;
      let minLat = Infinity;
      let maxLat = -Infinity;
      for (const pt of uOuter) {
        if (pt[0] < minLon) minLon = pt[0];
        if (pt[0] > maxLon) maxLon = pt[0];
        if (pt[1] < minLat) minLat = pt[1];
        if (pt[1] > maxLat) maxLat = pt[1];
      }
      out.push({ iso2, rings: unwrappedRings, minLon, maxLon, minLat, maxLat });
    }
  }
  cachedPolys = out;
  return out;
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

function lookupCountryAt(lon: number, lat: number, polys: BBoxPoly[]): string | null {
  for (const p of polys) {
    if (lat < p.minLat || lat > p.maxLat) continue;
    let qLon: number;
    if (lon >= p.minLon && lon <= p.maxLon) {
      qLon = lon;
    } else if (p.maxLon > 180 && lon + 360 >= p.minLon && lon + 360 <= p.maxLon) {
      qLon = lon + 360;
    } else if (p.minLon < -180 && lon - 360 >= p.minLon && lon - 360 <= p.maxLon) {
      qLon = lon - 360;
    } else {
      continue;
    }
    if (pointInRing(qLon, lat, p.rings[0])) {
      let inHole = false;
      for (let h = 1; h < p.rings.length; h++) {
        if (pointInRing(qLon, lat, p.rings[h])) {
          inHole = true;
          break;
        }
      }
      if (!inHole) return p.iso2;
    }
  }
  return null;
}

function isArid(lat: number, lon: number): boolean {
  // Sahara / Arabia / Iran
  if (lat >= 14 && lat <= 33 && lon >= -16 && lon <= 62) return true;
  // Central Asia steppe/desert
  if (lat >= 36 && lat <= 46 && lon >= 56 && lon <= 102) return true;
  // US Southwest / Northern Mexico
  if (lat >= 23 && lat <= 38 && lon >= -118 && lon <= -101) return true;
  // Australian Outback
  if (lat >= -31 && lat <= -19 && lon >= 117 && lon <= 141) return true;
  // Atacama / Namibia
  if (lat >= -28 && lat <= -18 && lon >= -72 && lon <= -67) return true;
  if (lat >= -28 && lat <= -19 && lon >= 14 && lon <= 23) return true;
  return false;
}

function pickBiome(lat: number, lon: number, h: number): CivBiome {
  if (Math.abs(lat) > 58) return 'tundra';
  if (isArid(lat, lon)) return 'desert';
  if (Math.abs(lat) < 14) return h > 0.25 ? 'jungle' : 'plains';
  if (Math.abs(lat) > 43 && Math.abs(lat) <= 58) return h > 0.35 ? 'forest' : 'plains';
  return h > 0.62 ? 'forest' : 'plains';
}

export function hexCenter(col: number, row: number): { cx: number; cy: number } {
  const xStep = SQRT3 * HEX_R;
  const yStep = 1.5 * HEX_R;
  const offset = row % 2 === 1 ? xStep / 2 : 0;
  return {
    cx: HEX_R + col * xStep + offset,
    cy: HEX_R + row * yStep,
  };
}

export function hexCorners(cx: number, cy: number, r: number = HEX_R): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const angle = ((60 * i - 30) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return pts;
}

// Odd-r offset neighbors in order matching hex edges (0..5)
// Edge i connects corner i to corner (i+1)%6
// Pointy-top corners start at -30 deg (NE=0, E=1, SE=2, SW=3, W=4, NW=5)
// So edge 0->1 is E, 1->2 is SE, 2->3 is SW, 3->4 is W, 4->5 is NW, 5->0 is NE
const EVEN_ROW_DIRS: [number, number][] = [
  [1, 0],   // edge 0->1 (E)
  [0, 1],   // edge 1->2 (SE)
  [-1, 1],  // edge 2->3 (SW)
  [-1, 0],  // edge 3->4 (W)
  [-1, -1], // edge 4->5 (NW)
  [0, -1],  // edge 5->0 (NE)
];
const ODD_ROW_DIRS: [number, number][] = [
  [1, 0],   // edge 0->1 (E)
  [1, 1],   // edge 1->2 (SE)
  [0, 1],   // edge 2->3 (SW)
  [-1, 0],  // edge 3->4 (W)
  [0, -1],  // edge 4->5 (NW)
  [1, -1],  // edge 5->0 (NE)
];

function hexDist(c1: number, r1: number, c2: number, r2: number): number {
  const x1 = c1 - (r1 - (r1 & 1)) / 2;
  const z1 = r1;
  const y1 = -x1 - z1;
  const x2 = c2 - (r2 - (r2 & 1)) / 2;
  const z2 = r2;
  const y2 = -x2 - z2;
  return (Math.abs(x1 - x2) + Math.abs(y1 - y2) + Math.abs(z1 - z2)) / 2;
}

const WORLD_W = HEX_R * 2 + (COLS - 0.5) * SQRT3 * HEX_R;
const WORLD_H = HEX_R * 2 + (ROWS - 1) * 1.5 * HEX_R;

function hexToLatLng(col: number, row: number): { lat: number; lng: number } {
  return {
    lat: LAT_MAX - row * HEX_DLAT,
    lng: LON_MIN + (col + (row % 2 === 1 ? 0.5 : 0)) * HEX_DLNG,
  };
}

function latLngToColRow(lat: number, lng: number): { col: number; row: number } {
  const clampedLat = Math.max(LAT_MIN, Math.min(LAT_MAX, lat));
  const clampedLng = Math.max(LON_MIN, Math.min(LON_MAX, lng));
  const row = Math.max(0, Math.min(ROWS - 1, Math.round((LAT_MAX - clampedLat) / HEX_DLAT)));
  const col = Math.max(
    0,
    Math.min(COLS - 1, Math.round((clampedLng - LON_MIN) / HEX_DLNG - (row % 2 === 1 ? 0.5 : 0)))
  );
  return { col, row };
}

function geoDistDeg(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const cos = Math.cos(((lat1 + lat2) * 0.5 * Math.PI) / 180);
  return Math.hypot(lat1 - lat2, (lng1 - lng2) * cos);
}

const SUB_HEX_OFFSETS: [number, number][] = [
  [0.28, 0],
  [-0.28, 0],
  [0.14, 0.25],
  [-0.14, 0.25],
  [0.14, -0.25],
  [-0.14, -0.25],
];

const SEED_SAMPLE_OFFSETS: [number, number][] = [
  [0, 0],
  [0.35, 0],
  [-0.35, 0],
  [0, 0.35],
  [0, -0.35],
  [0.25, 0.25],
  [-0.25, -0.25],
  [0.25, -0.25],
  [-0.25, 0.25],
];

const WONDERS: { cityMatch: string | string[]; cc: string; name: string }[] = [
  { cityMatch: 'beijing', cc: 'CN', name: 'X-Humanoid Tiangong' },
  { cityMatch: 'shanghai', cc: 'CN', name: 'Zhangjiang Training Ground' },
  { cityMatch: 'shenzhen', cc: 'CN', name: 'Nanshan Robot Valley' },
  { cityMatch: 'hangzhou', cc: 'CN', name: 'Unitree Mass-Fab' },
  { cityMatch: 'san francisco', cc: 'US', name: 'Bay Area Embodied AI' },
  { cityMatch: ['boston', 'cambridge'], cc: 'US', name: 'MIT & Boston Dynamics' },
  { cityMatch: 'seoul', cc: 'KR', name: 'K-Humanoid Alliance' },
  { cityMatch: 'zurich', cc: 'CH', name: 'ETH Robotic Systems' },
];

const CORRIDOR_PAIRS: [string, string, 'supply' | 'research'][] = [
  ['beijing', 'shanghai', 'research'],
  ['shanghai', 'hangzhou', 'supply'],
  ['hangzhou', 'shenzhen', 'supply'],
  ['shenzhen', 'san francisco', 'supply'],
  ['san francisco', 'boston', 'research'],
  ['boston', 'zurich', 'research'],
  ['boston', 'london', 'research'],
  ['zurich', 'munich', 'supply'],
  ['london', 'paris', 'research'],
  ['seoul', 'tokyo', 'research'],
  ['seoul', 'shenzhen', 'supply'],
  ['tokyo', 'san francisco', 'supply'],
  ['shanghai', 'seoul', 'supply'],
  ['singapore', 'shenzhen', 'supply'],
];

export function buildCivWorld(
  data: HumanoidDatasetBundle,
  countryName: (cc: string, fallbackEn?: string) => string
): CivWorld {
  const polys = getLandPolygons();
  const scores = computeCountryActivityScores(data.countries);

  const stockStatsByCC = new Map<string, { count: number; returns: number[] }>();
  for (const s of data.stocks || []) {
    let b = stockStatsByCC.get(s.country_code);
    if (!b) {
      b = { count: 0, returns: [] };
      stockStatsByCC.set(s.country_code, b);
    }
    b.count += 1;
    if (typeof s.return_1y_pct === 'number' && Number.isFinite(s.return_1y_pct)) {
      b.returns.push(s.return_1y_pct);
    }
  }
  const deployByCC = new Map<string, number>();
  for (const d of data.deployments || []) {
    deployByCC.set(d.country_code, (deployByCC.get(d.country_code) || 0) + 1);
  }

  // Build empires
  const empires: CivEmpire[] = data.countries
    .map((c) => {
      const [primary, secondary] = paletteForCountry(c.country_code);
      const sb = stockStatsByCC.get(c.country_code);
      const stocksAvgReturn =
        sb && sb.returns.length > 0
          ? Number((sb.returns.reduce((a, b) => a + b, 0) / sb.returns.length).toFixed(1))
          : null;
      return {
        countryCode: c.country_code,
        name: countryName(c.country_code, c.name_en),
        primary,
        secondary,
        activity: scores.get(c.country_code) ?? 0,
        science: (c.humanoid_works_2020_2026 || 0) + (c.locomotion_works_2020_2026 || 0),
        production: (c.tracked_robots_count || 0) + (c.tracked_supply_chain_count || 0),
        gold: c.tracked_funding_usd_m || 0,
        culture: (c.tracked_opensource_count || 0) + (c.tracked_policies_count || 0),
        stocksCount: sb?.count || 0,
        stocksAvgReturn,
        deploymentsCount: deployByCC.get(c.country_code) || 0,
        robots: c.tracked_robots_count || 0,
        papers: c.humanoid_works_2020_2026 || 0,
        institutions: c.mapped_institutions_count || 0,
        fundingUsdM: c.tracked_funding_usd_m || 0,
        opensource: c.tracked_opensource_count || 0,
        country: c,
      };
    })
    .sort((a, b) => b.activity - a.activity);

  const empireMap = new Map<string, CivEmpire>();
  for (const e of empires) empireMap.set(e.countryCode, e);

  const maxSci = Math.max(1, ...empires.map((e) => e.science));
  const maxProd = Math.max(1, ...empires.map((e) => e.production));
  const maxGold = Math.max(1, ...empires.map((e) => e.gold));
  const maxStocks = Math.max(1, ...empires.map((e) => e.stocksCount));
  const maxCult = Math.max(1, ...empires.map((e) => e.culture));

  const log100 = (v: number, m: number) =>
    v > 0 && m > 0 ? Math.min(100, Math.round((Math.log10(1 + v) / Math.log10(1 + m)) * 100)) : 0;

  // Build hex grid with odd-row offset and 7-point sub-hex land sampling
  const hexes: CivHex[] = new Array(COLS * ROWS);
  const countryHexCount = new Map<string, number>();
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const { lat, lng } = hexToLatLng(col, row);
      const { cx, cy } = hexCenter(col, row);
      let cc = lookupCountryAt(lng, lat, polys);
      if (!cc) {
        const hits = new Map<string, number>();
        let bestCc: string | null = null;
        let bestHits = 0;
        for (const [ox, oy] of SUB_HEX_OFFSETS) {
          const c2 = lookupCountryAt(lng + ox * HEX_DLNG, lat + oy * HEX_DLAT, polys);
          if (!c2) continue;
          const n = (hits.get(c2) || 0) + 1;
          hits.set(c2, n);
          if (n > bestHits) {
            bestHits = n;
            bestCc = c2;
          }
        }
        if (bestHits >= 2) cc = bestCc;
      }
      const h = hash2d(col * 0.9, row * 1.1);
      const isLand = Boolean(cc);
      const biome: CivBiome = isLand ? pickBiome(lat, lng, h) : 'ocean';
      const emp = cc ? empireMap.get(cc) : undefined;
      if (cc) countryHexCount.set(cc, (countryHexCount.get(cc) || 0) + 1);
      hexes[row * COLS + col] = {
        index: row * COLS + col,
        col,
        row,
        cx,
        cy,
        lat,
        lng,
        isLand,
        countryCode: cc,
        biome,
        hill: isLand && h > 0.72 && h <= 0.9,
        mountain: isLand && h > 0.93 && biome !== 'jungle' && Math.abs(lat) > 10,
        lens: {
          activity: emp ? emp.activity : 0,
          science: emp ? log100(emp.science, maxSci) : 0,
          production: emp ? log100(emp.production, maxProd) : 0,
          gold: emp ? log100(emp.gold, maxGold) : 0,
          stocks: emp ? log100(emp.stocksCount, maxStocks) : 0,
          culture: emp ? log100(emp.culture, maxCult) : 0,
        },
        yields: { science: 0, production: 0, gold: 0, culture: 0 },
        cityId: null,
        resource: null,
        wonderName: null,
      };
    }
  }

  // Build CityHubRecord list early so 0-hex country seeding can anchor on leading hubs
  const allHubs = buildCityHubs(data);
  const leadHubByCC = new Map<string, CityHubRecord>();
  for (const hub of allHubs) {
    if (!leadHubByCC.has(hub.country_code)) {
      leadHubByCC.set(hub.country_code, hub);
    }
  }

  // Seed 0-hex tracked nations (e.g., SG, HK, IL, SI, LU) BEFORE coastal ocean marking
  for (const emp of empires) {
    if ((countryHexCount.get(emp.countryCode) || 0) > 0) continue;
    const leadHub = leadHubByCC.get(emp.countryCode);
    if (!leadHub && emp.activity < 5) continue;
    const tLat = leadHub ? leadHub.lat : emp.country.lat;
    const tLng = leadHub ? leadHub.lng : emp.country.lng;
    if (!Number.isFinite(tLat) || !Number.isFinite(tLng)) continue;

    let chosen: CivHex | null = null;
    // Pass 1: nearest hex whose polygon touches emp.countryCode without erasing another tracked country's last hex
    let bestPolyD = Infinity;
    for (const hx of hexes) {
      const d = geoDistDeg(tLat, tLng, hx.lat, hx.lng);
      if (d > 2.5 || d >= bestPolyD) continue;
      if (hx.countryCode && empireMap.has(hx.countryCode) && (countryHexCount.get(hx.countryCode) || 0) <= 1) continue;
      for (const [ox, oy] of SEED_SAMPLE_OFFSETS) {
        if (lookupCountryAt(hx.lng + ox * HEX_DLNG, hx.lat + oy * HEX_DLAT, polys) === emp.countryCode) {
          bestPolyD = d;
          chosen = hx;
          break;
        }
      }
    }

    // Pass 2: tiny city-states omitted from 110m atlas (e.g. SG/HK) that actually have a city hub
    if (!chosen && leadHub) {
      let bestWater: CivHex | null = null;
      let bestWaterD = Infinity;
      let bestAny: CivHex | null = null;
      let bestAnyD = Infinity;
      for (const hx of hexes) {
        const d = geoDistDeg(tLat, tLng, hx.lat, hx.lng);
        if (!hx.isLand && d < bestWaterD) {
          bestWaterD = d;
          bestWater = hx;
        }
        if (d < bestAnyD && (!hx.countryCode || (countryHexCount.get(hx.countryCode) || 0) > 1)) {
          bestAnyD = d;
          bestAny = hx;
        }
      }
      chosen = bestWater && bestWaterD <= 1.25 ? bestWater : bestAny;
    }

    if (chosen) {
      if (chosen.countryCode) {
        countryHexCount.set(
          chosen.countryCode,
          Math.max(0, (countryHexCount.get(chosen.countryCode) || 1) - 1)
        );
      }
      chosen.isLand = true;
      chosen.countryCode = emp.countryCode;
      chosen.biome = pickBiome(chosen.lat, chosen.lng, hash2d(chosen.col * 0.9, chosen.row * 1.1));
      chosen.hill = false;
      chosen.mountain = false;
      chosen.lens = {
        activity: emp.activity,
        science: log100(emp.science, maxSci),
        production: log100(emp.production, maxProd),
        gold: log100(emp.gold, maxGold),
        stocks: log100(emp.stocksCount, maxStocks),
        culture: log100(emp.culture, maxCult),
      };
      countryHexCount.set(emp.countryCode, 1);
    }
  }

  // Mark coastal ocean hexes
  for (let row = 0; row < ROWS; row++) {
    const dirs = row % 2 === 1 ? ODD_ROW_DIRS : EVEN_ROW_DIRS;
    for (let col = 0; col < COLS; col++) {
      const hx = hexes[row * COLS + col];
      if (hx.isLand) continue;
      for (const [dc, dr] of dirs) {
        const nc = col + dc;
        const nr = row + dr;
        if (nc >= 0 && nc < COLS && nr >= 0 && nr < ROWS) {
          if (hexes[nr * COLS + nc].isLand) {
            hx.biome = 'coast';
            break;
          }
        }
      }
    }
  }

  // Build Cities with strict same-country, distance-sorted, metro-deduplicated placement
  const orderedHubs: { hub: CityHubRecord; mustPlace: boolean }[] = [];
  const seenHubIds = new Set<string>();
  const top25 = new Set(empires.slice(0, 25).map((e) => e.countryCode));
  for (const cc of top25) {
    const lead = leadHubByCC.get(cc);
    if (lead && !seenHubIds.has(lead.id)) {
      orderedHubs.push({ hub: lead, mustPlace: true });
      seenHubIds.add(lead.id);
    }
  }
  for (const hub of allHubs) {
    if (seenHubIds.has(hub.id)) continue;
    orderedHubs.push({ hub, mustPlace: false });
    seenHubIds.add(hub.id);
  }
  orderedHubs.sort((a, b) => {
    if (b.hub.score !== a.hub.score) return b.hub.score - a.hub.score;
    return Number(b.mustPlace) - Number(a.mustPlace);
  });

  // Precompute city supply chain counts
  const supplyByCity = new Map<string, number>();
  for (const s of data.supplyChain) {
    const key = `${s.country_code}:${s.city.toLowerCase()}`;
    supplyByCity.set(key, (supplyByCity.get(key) || 0) + 1);
  }

  const occupied = new Set<number>();
  const cities: CivCity[] = [];
  const cityByHex = new Map<number, CivCity>();
  const bestByCountry = new Map<string, CivCity>();
  const placedByCC = new Map<string, CivCity[]>();

  const MAX_CITIES = 56;
  const SAME_COUNTRY_MIN_DEG = 0.78;
  const MAX_DISPLACE_DEG = 1.25;

  for (const { hub, mustPlace } of orderedHubs) {
    if (!mustPlace && cities.length >= MAX_CITIES) continue;

    // Skip sub-hex metro satellites of an already-placed higher-scoring city in the same country
    const sameCC = placedByCC.get(hub.country_code) || [];
    if (
      !mustPlace &&
      sameCC.some((p) => geoDistDeg(hub.lat, hub.lng, p.lat, p.lng) < SAME_COUNTRY_MIN_DEG)
    ) {
      continue;
    }

    const base = latLngToColRow(hub.lat, hub.lng);
    const cands: { hx: CivHex; d: number }[] = [];
    for (let dr = -3; dr <= 3; dr++) {
      for (let dc = -3; dc <= 3; dc++) {
        const nc = base.col + dc;
        const nr = base.row + dr;
        if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
        const idx = nr * COLS + nc;
        if (occupied.has(idx)) continue;
        const hx = hexes[idx];
        if (!hx.isLand || hx.countryCode !== hub.country_code) continue;
        cands.push({ hx, d: geoDistDeg(hub.lat, hub.lng, hx.lat, hx.lng) });
      }
    }
    cands.sort((a, b) => a.d - b.d);

    const limit = mustPlace ? 4.0 : MAX_DISPLACE_DEG;
    let chosenHex: CivHex | null = cands.find((c) => c.d <= limit)?.hx ?? null;

    // Fallback for mustPlace capitals only: closest unoccupied hex of the SAME country anywhere
    if (!chosenHex && mustPlace) {
      let bestD = Infinity;
      for (const hx of hexes) {
        if (!hx.isLand || hx.countryCode !== hub.country_code || occupied.has(hx.index)) continue;
        const d = geoDistDeg(hub.lat, hub.lng, hx.lat, hx.lng);
        if (d < bestD) {
          bestD = d;
          chosenHex = hx;
        }
      }
    }

    if (!chosenHex) continue;
    const hx = chosenHex;
    const bestIdx = hx.index;
    occupied.add(bestIdx);
    hx.cityId = hub.id;
    hx.mountain = false; // Cities don't sit on impassable peaks

    const scCount = supplyByCity.get(`${hub.country_code}:${hub.city.toLowerCase()}`) || 0;
    const districts: CivDistrict[] = [];
    if (hub.institutions_count > 0) districts.push('campus');
    if (hub.robots_count > 0 || scCount > 0) districts.push('industrial');
    if (hub.funding_usd_m > 0) districts.push('commercial');
    if (hub.opensource_count > 0) districts.push('commons');

    const pop = Math.max(
      2,
      Math.min(
        24,
        Math.round(
          2 +
            hub.score * 0.14 +
            Math.log10(1 + hub.robots_count * 4 + hub.institutions_count * 3 + scCount * 3) * 4
        )
      )
    );
    const [primary, secondary] = paletteForCountry(hub.country_code);
    const isCap = !bestByCountry.has(hub.country_code);

    const cityObj: CivCity = {
      id: hub.id,
      city: hub.city,
      countryCode: hub.country_code,
      col: hx.col,
      row: hx.row,
      cx: hx.cx,
      cy: hx.cy,
      lat: hub.lat,
      lng: hub.lng,
      population: pop,
      isCapital: isCap,
      score: hub.score,
      districts,
      hub,
      primary,
      secondary,
    };
    cities.push(cityObj);
    cityByHex.set(bestIdx, cityObj);
    sameCC.push(cityObj);
    placedByCC.set(hub.country_code, sameCC);
    if (isCap) bestByCountry.set(hub.country_code, cityObj);

    // Assign local tile yields & elevate nearby lens glow
    const sciY = Math.max(1, Math.min(9, Math.round(Math.log10(1 + hub.humanoid_papers) * 2.2)));
    const prodY = Math.max(1, Math.min(9, Math.min(9, hub.robots_count + scCount)));
    const goldY = hub.funding_usd_m > 0 ? Math.max(1, Math.min(9, Math.round(Math.log10(1 + hub.funding_usd_m) * 2.4))) : 0;
    const cultY = hub.opensource_count > 0 ? Math.max(1, Math.min(9, Math.round(Math.log10(1 + hub.opensource_count) * 4))) : 0;

    hx.yields = { science: sciY, production: prodY, gold: goldY, culture: cultY };

    // Check wonder match
    const lc = hub.city.toLowerCase();
    const wMatch = WONDERS.find((w) => {
      if (w.cc !== hub.country_code) return false;
      const matches = Array.isArray(w.cityMatch) ? w.cityMatch : [w.cityMatch];
      return matches.some((m) => lc.includes(m));
    });
    if (wMatch) {
      hx.resource = 'wonder';
      hx.wonderName = wMatch.name;
    }

    // Spread glow + resource tokens to adjacent land hexes
    const adjDirs = hx.row % 2 === 1 ? ODD_ROW_DIRS : EVEN_ROW_DIRS;
    for (let d = 0; d < adjDirs.length; d++) {
      const nc = hx.col + adjDirs[d][0];
      const nr = hx.row + adjDirs[d][1];
      if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
      const nh = hexes[nr * COLS + nc];
      if (!nh.isLand) continue;
      nh.lens.activity = Math.min(100, Math.round(nh.lens.activity * 0.72 + hub.score * 0.28 + 12));
      nh.lens.science = Math.min(100, Math.max(nh.lens.science, Math.round((sciY / 9) * 100)));
      nh.lens.production = Math.min(100, Math.max(nh.lens.production, Math.round((prodY / 9) * 100)));
      nh.lens.gold = Math.min(100, Math.max(nh.lens.gold, Math.round((goldY / 9) * 100)));
      nh.lens.stocks = Math.min(
        100,
        Math.max(nh.lens.stocks, hub.stocks_count > 0 ? Math.min(100, 35 + hub.stocks_count * 12) : 0)
      );
      nh.lens.culture = Math.min(100, Math.max(nh.lens.culture, Math.round((cultY / 9) * 100)));
      if (!nh.cityId && !nh.resource && d === 0 && hub.robots_count >= 2) {
        nh.resource = 'factory';
      } else if (!nh.cityId && !nh.resource && d === 2 && scCount >= 2) {
        nh.resource = 'supply';
      } else if (!nh.cityId && !nh.resource && d === 4 && hub.institutions_count >= 4) {
        nh.resource = 'lab';
      } else if (!nh.cityId && !nh.resource && d === 1 && hub.funding_usd_m >= 500) {
        nh.resource = 'capital';
      } else if (!nh.cityId && !nh.resource && d === 3 && hub.opensource_count >= 5) {
        nh.resource = 'oss';
      } else if (!nh.cityId && !nh.resource && d === 5 && hub.stocks_count >= 1) {
        nh.resource = 'exchange';
      } else if (!nh.cityId && !nh.resource && hub.deployments_count >= 1) {
        nh.resource = 'deployment';
      }
    }
    // Elevate city hex itself to max local prominence
    hx.lens.activity = Math.max(hx.lens.activity, hub.score);
  }

  // Secondary slight falloff within radius 2 for major capitals
  for (const city of cities) {
    if (city.score < 55) continue;
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const nc = city.col + dc;
        const nr = city.row + dr;
        if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
        if (hexDist(city.col, city.row, nc, nr) !== 2) continue;
        const nh = hexes[nr * COLS + nc];
        if (!nh.isLand) continue;
        nh.lens.activity = Math.min(100, Math.max(nh.lens.activity, Math.round(city.score * 0.72)));
      }
    }
  }

  // Precompute Civ Territory Borders between different tracked nations (or nation vs water/untracked)
  const borders: CivBorderEdge[] = [];
  for (let row = 0; row < ROWS; row++) {
    const dirs = row % 2 === 1 ? ODD_ROW_DIRS : EVEN_ROW_DIRS;
    for (let col = 0; col < COLS; col++) {
      const hx = hexes[row * COLS + col];
      if (!hx.countryCode) continue;
      const emp = empireMap.get(hx.countryCode);
      if (!emp) continue;
      const corners = hexCorners(hx.cx, hx.cy, HEX_R);
      for (let e = 0; e < 6; e++) {
        const nc = col + dirs[e][0];
        const nr = row + dirs[e][1];
        const neighborCc =
          nc >= 0 && nc < COLS && nr >= 0 && nr < ROWS
            ? hexes[nr * COLS + nc].countryCode
            : null;
        if (neighborCc !== hx.countryCode) {
          const c1 = corners[e];
          const c2 = corners[(e + 1) % 6];
          borders.push({
            x1: c1[0],
            y1: c1[1],
            x2: c2[0],
            y2: c2[1],
            color: emp.primary,
          });
        }
      }
    }
  }

  // Build glowing Trade & Research Corridors between existing cities
  const corridorAliases: Record<string, string[]> = {
    boston: ['boston', 'cambridge'],
  };
  const findCityByName = (needle: string): CivCity | undefined => {
    const candidates = corridorAliases[needle] || [needle];
    for (const q of candidates) {
      const found = cities.find((c) => c.city.toLowerCase().includes(q));
      if (found) return found;
    }
    return undefined;
  };
  const routes: CivRoute[] = [];
  for (const [a, b, kind] of CORRIDOR_PAIRS) {
    const ca = findCityByName(a);
    const cb = findCityByName(b);
    if (!ca || !cb || ca.id === cb.id) continue;
    routes.push({
      fromCityId: ca.id,
      toCityId: cb.id,
      x1: ca.cx,
      y1: ca.cy,
      x2: cb.cx,
      y2: cb.cy,
      kind,
    });
  }

  // Global Yield Totals
  const totals = {
    science: data.countries.reduce((s, c) => s + (c.humanoid_works_2020_2026 || 0), 0),
    production: data.robots.length + data.supplyChain.length,
    gold: data.countries.reduce((s, c) => s + (c.tracked_funding_usd_m || 0), 0),
    stocks: (data.stocks || []).length,
    deployments: (data.deployments || []).length,
    culture: data.opensource.length + data.policies.length,
  };

  return {
    cols: COLS,
    rows: ROWS,
    hexRadius: HEX_R,
    worldW: WORLD_W,
    worldH: WORLD_H,
    hexes,
    empires,
    empireMap,
    cities,
    cityByHex,
    routes,
    borders,
    totals,
  };
}
