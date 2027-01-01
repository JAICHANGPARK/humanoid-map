import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-50m.json';
import type {
  ChoroplethMetric,
  CountryRecord,
  HumanoidDatasetBundle,
  TimelineYearSnapshot,
} from '../types/data';

// Complete ISO 3166-1 numeric -> alpha-2 map for world-atlas countries-50m.json
export const NUMERIC_TO_ISO2: Record<string, string> = {
  '004': 'AF', '008': 'AL', '010': 'AQ', '012': 'DZ', '016': 'AS', '020': 'AD',
  '024': 'AO', '028': 'AG', '031': 'AZ', '032': 'AR', '036': 'AU', '040': 'AT',
  '044': 'BS', '048': 'BH', '050': 'BD', '051': 'AM', '052': 'BB', '056': 'BE',
  '060': 'BM', '064': 'BT', '068': 'BO', '070': 'BA', '072': 'BW', '076': 'BR',
  '084': 'BZ', '090': 'SB', '092': 'VG', '096': 'BN', '100': 'BG', '104': 'MM',
  '108': 'BI', '112': 'BY', '116': 'KH', '120': 'CM', '124': 'CA', '132': 'CV',
  '136': 'KY', '140': 'CF', '144': 'LK', '148': 'TD', '152': 'CL', '156': 'CN',
  '158': 'TW', '170': 'CO', '174': 'KM', '178': 'CG', '180': 'CD', '184': 'CK',
  '188': 'CR', '191': 'HR', '192': 'CU', '196': 'CY', '203': 'CZ', '204': 'BJ',
  '208': 'DK', '212': 'DM', '214': 'DO', '218': 'EC', '222': 'SV', '226': 'GQ',
  '231': 'ET', '232': 'ER', '233': 'EE', '234': 'FO', '238': 'FK', '242': 'FJ',
  '246': 'FI', '248': 'AX', '250': 'FR', '258': 'PF', '260': 'TF', '262': 'DJ',
  '266': 'GA', '268': 'GE', '270': 'GM', '275': 'PS', '276': 'DE', '288': 'GH',
  '296': 'KI', '300': 'GR', '304': 'GL', '308': 'GD', '316': 'GU', '320': 'GT',
  '324': 'GN', '328': 'GY', '332': 'HT', '336': 'VA', '340': 'HN', '344': 'HK',
  '348': 'HU', '352': 'IS', '356': 'IN', '360': 'ID', '364': 'IR', '368': 'IQ',
  '372': 'IE', '376': 'IL', '380': 'IT', '384': 'CI', '388': 'JM', '392': 'JP',
  '398': 'KZ', '400': 'JO', '404': 'KE', '408': 'KP', '410': 'KR', '414': 'KW',
  '417': 'KG', '418': 'LA', '422': 'LB', '426': 'LS', '428': 'LV', '430': 'LR',
  '434': 'LY', '438': 'LI', '440': 'LT', '442': 'LU', '446': 'MO', '450': 'MG',
  '454': 'MW', '458': 'MY', '462': 'MV', '466': 'ML', '470': 'MT', '478': 'MR',
  '480': 'MU', '484': 'MX', '492': 'MC', '496': 'MN', '498': 'MD', '499': 'ME',
  '500': 'MS', '504': 'MA', '508': 'MZ', '512': 'OM', '516': 'NA', '520': 'NR',
  '524': 'NP', '528': 'NL', '531': 'CW', '533': 'AW', '534': 'SX', '540': 'NC',
  '548': 'VU', '554': 'NZ', '558': 'NI', '562': 'NE', '566': 'NG', '570': 'NU', '578': 'NO',
  '580': 'MP', '583': 'FM', '584': 'MH', '585': 'PW', '586': 'PK', '591': 'PA',
  '598': 'PG', '600': 'PY', '604': 'PE', '608': 'PH', '616': 'PL', '620': 'PT',
  '624': 'GW', '626': 'TL', '630': 'PR', '634': 'QA', '642': 'RO', '643': 'RU',
  '646': 'RW', '652': 'BL', '654': 'SH', '659': 'KN', '660': 'AI', '662': 'LC',
  '663': 'MF', '666': 'PM', '670': 'VC', '674': 'SM', '678': 'ST', '682': 'SA',
  '686': 'SN', '688': 'RS', '690': 'SC', '694': 'SL', '702': 'SG', '703': 'SK',
  '704': 'VN', '705': 'SI', '706': 'SO', '710': 'ZA', '716': 'ZW', '724': 'ES',
  '728': 'SS', '729': 'SD', '732': 'EH', '740': 'SR', '748': 'SZ', '752': 'SE',
  '756': 'CH', '760': 'SY', '762': 'TJ', '764': 'TH', '768': 'TG', '776': 'TO',
  '780': 'TT', '784': 'AE', '788': 'TN', '792': 'TR', '795': 'TM', '796': 'TC',
  '800': 'UG', '804': 'UA', '807': 'MK', '818': 'EG', '826': 'GB', '831': 'GG',
  '832': 'JE', '833': 'IM', '834': 'TZ', '840': 'US', '850': 'VI', '854': 'BF',
  '858': 'UY', '860': 'UZ', '862': 'VE', '876': 'WF', '882': 'WS', '887': 'YE',
  '894': 'ZM',
};

export interface RampPalette {
  base: string;
  stops: [number, string][];
  stroke: string;
  hoverStroke: string;
  gradientCss: string;
}

export function getRampPalette(metric: ChoroplethMetric, theme: 'light' | 'dark'): RampPalette {
  if (theme === 'dark') {
    if (metric === 'papers') {
      return {
        base: '#1B2230',
        stops: [[0, '#1B2230'], [15, '#134E4A'], [40, '#0F766E'], [68, '#14B8A6'], [100, '#5EEAD4']],
        stroke: '#2E3A4E',
        hoverStroke: '#FFFFFF',
        gradientCss: 'linear-gradient(90deg, #134E4A, #0F766E, #14B8A6, #5EEAD4)',
      };
    }
    if (metric === 'funding') {
      return {
        base: '#1B2230',
        stops: [[0, '#1B2230'], [15, '#4C0519'], [40, '#9F1239'], [68, '#E11D48'], [100, '#FDA4AF']],
        stroke: '#2E3A4E',
        hoverStroke: '#FFFFFF',
        gradientCss: 'linear-gradient(90deg, #4C0519, #9F1239, #E11D48, #FDA4AF)',
      };
    }
    if (metric === 'robots') {
      return {
        base: '#1B2230',
        stops: [[0, '#1B2230'], [15, '#7C2D12'], [40, '#C2410C'], [68, '#F97316'], [100, '#FDBA74']],
        stroke: '#2E3A4E',
        hoverStroke: '#FFFFFF',
        gradientCss: 'linear-gradient(90deg, #7C2D12, #C2410C, #F97316, #FDBA74)',
      };
    }
    if (metric === 'stocks') {
      return {
        base: '#1B2230',
        stops: [[0, '#1B2230'], [15, '#064E3B'], [40, '#047857'], [68, '#10B981'], [100, '#6EE7B7']],
        stroke: '#2E3A4E',
        hoverStroke: '#FFFFFF',
        gradientCss: 'linear-gradient(90deg, #064E3B, #047857, #10B981, #6EE7B7)',
      };
    }
    if (metric === 'deployments') {
      return {
        base: '#1B2230',
        stops: [[0, '#1B2230'], [15, '#3B0764'], [40, '#6B21A8'], [68, '#A855F7'], [100, '#E9D5FF']],
        stroke: '#2E3A4E',
        hoverStroke: '#FFFFFF',
        gradientCss: 'linear-gradient(90deg, #3B0764, #6B21A8, #A855F7, #E9D5FF)',
      };
    }
    return {
      base: '#1B2230',
      stops: [[0, '#1B2230'], [15, '#1E3A5F'], [40, '#1D4ED8'], [68, '#3B82F6'], [100, '#93C5FD']],
      stroke: '#2E3A4E',
      hoverStroke: '#FFFFFF',
      gradientCss: 'linear-gradient(90deg, #1E3A5F, #1D4ED8, #3B82F6, #93C5FD)',
    };
  }

  // Light mode Google Trends-style clean ramps
  if (metric === 'papers') {
    return {
      base: '#EEF2F6',
      stops: [[0, '#EEF2F6'], [15, '#CCFBF1'], [40, '#5EEAD4'], [68, '#14B8A6'], [88, '#0F766E'], [100, '#115E59']],
      stroke: '#CBD5E1',
      hoverStroke: '#0F172A',
      gradientCss: 'linear-gradient(90deg, #CCFBF1, #5EEAD4, #14B8A6, #0F766E, #115E59)',
    };
  }
  if (metric === 'funding') {
    return {
      base: '#F1EFF2',
      stops: [[0, '#F1EFF2'], [15, '#FFE4E6'], [40, '#FDA4AF'], [68, '#F43F5E'], [88, '#BE123C'], [100, '#881337']],
      stroke: '#CBD5E1',
      hoverStroke: '#0F172A',
      gradientCss: 'linear-gradient(90deg, #FFE4E6, #FDA4AF, #F43F5E, #BE123C, #881337)',
    };
  }
  if (metric === 'robots') {
    return {
      base: '#F3F0EC',
      stops: [[0, '#F3F0EC'], [15, '#FFEDD5'], [40, '#FDBA74'], [68, '#F97316'], [88, '#C2410C'], [100, '#9A3412']],
      stroke: '#CBD5E1',
      hoverStroke: '#0F172A',
      gradientCss: 'linear-gradient(90deg, #FFEDD5, #FDBA74, #F97316, #C2410C, #9A3412)',
    };
  }
  if (metric === 'stocks') {
    return {
      base: '#EEF2F6',
      stops: [[0, '#EEF2F6'], [15, '#D1FAE5'], [40, '#6EE7B7'], [68, '#10B981'], [88, '#047857'], [100, '#065F46']],
      stroke: '#CBD5E1',
      hoverStroke: '#0F172A',
      gradientCss: 'linear-gradient(90deg, #D1FAE5, #6EE7B7, #10B981, #047857, #065F46)',
    };
  }
  if (metric === 'deployments') {
    return {
      base: '#F2EFF6',
      stops: [[0, '#F2EFF6'], [15, '#F3E8FF'], [40, '#D8B4FE'], [68, '#A855F7'], [88, '#7E22CE'], [100, '#581C87']],
      stroke: '#CBD5E1',
      hoverStroke: '#0F172A',
      gradientCss: 'linear-gradient(90deg, #F3E8FF, #D8B4FE, #A855F7, #7E22CE, #581C87)',
    };
  }
  // Google Trends signature Cobalt ramp
  return {
    base: '#EEF2F6',
    stops: [[0, '#EEF2F6'], [15, '#D2E3FC'], [40, '#8AB4F8'], [68, '#4285F4'], [88, '#1967D2'], [100, '#174EA6']],
    stroke: '#CBD5E1',
    hoverStroke: '#0F172A',
    gradientCss: 'linear-gradient(90deg, #D2E3FC, #8AB4F8, #4285F4, #1967D2, #174EA6)',
  };
}

const safeNum = (v: unknown): number => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function computeCountryActivityScores(countries: CountryRecord[]): Map<string, number> {
  const maxPapers = Math.max(1, ...countries.map((c) => Math.log1p(safeNum(c.humanoid_works_2020_2026))));
  const maxRobots = Math.max(1, ...countries.map((c) => Math.log1p(safeNum(c.tracked_robots_count))));
  const maxFunding = Math.max(1, ...countries.map((c) => Math.log1p(safeNum(c.tracked_funding_usd_m))));
  const maxInst = Math.max(1, ...countries.map((c) => Math.log1p(safeNum(c.mapped_institutions_count))));
  const maxExtra = Math.max(
    1,
    ...countries.map((c) => Math.log1p(safeNum(c.tracked_opensource_count) + safeNum(c.tracked_policies_count)))
  );

  const raw = new Map<string, number>();
  let maxRaw = 0;
  for (const c of countries) {
    const score =
      0.35 * (Math.log1p(safeNum(c.humanoid_works_2020_2026)) / maxPapers) +
      0.25 * (Math.log1p(safeNum(c.tracked_robots_count)) / maxRobots) +
      0.2 * (Math.log1p(safeNum(c.tracked_funding_usd_m)) / maxFunding) +
      0.1 * (Math.log1p(safeNum(c.mapped_institutions_count)) / maxInst) +
      0.1 * (Math.log1p(safeNum(c.tracked_opensource_count) + safeNum(c.tracked_policies_count)) / maxExtra);
    raw.set(c.country_code, score);
    if (score > maxRaw) maxRaw = score;
  }

  const normalized = new Map<string, number>();
  for (const [cc, val] of raw.entries()) {
    normalized.set(cc, maxRaw > 0 ? Math.round((val / maxRaw) * 100) : 0);
  }
  return normalized;
}

function metricValueForCountry(
  c: CountryRecord,
  metric: ChoroplethMetric,
  activityMap: Map<string, number>,
  maxPapersLog: number,
  maxFundingLog: number,
  maxRobotsLog: number,
  stocksCount: number,
  maxStocksLog: number,
  deploymentsCount: number,
  maxDeploymentsLog: number
): number {
  if (metric === 'activity') return activityMap.get(c.country_code) ?? 0;
  if (metric === 'papers') {
    const v = safeNum(c.humanoid_works_2020_2026);
    return v > 0 ? Math.round((Math.log1p(v) / maxPapersLog) * 100) : 0;
  }
  if (metric === 'funding') {
    const v = safeNum(c.tracked_funding_usd_m);
    return v > 0 ? Math.round((Math.log1p(v) / maxFundingLog) * 100) : 0;
  }
  if (metric === 'stocks') {
    return stocksCount > 0 ? Math.round((Math.log1p(stocksCount) / maxStocksLog) * 100) : 0;
  }
  if (metric === 'deployments') {
    return deploymentsCount > 0 ? Math.round((Math.log1p(deploymentsCount) / maxDeploymentsLog) * 100) : 0;
  }
  const v = safeNum(c.tracked_robots_count);
  return v > 0 ? Math.round((Math.log1p(v) / maxRobotsLog) * 100) : 0;
}

function hasAntimeridianJump(ring: number[][]): boolean {
  for (let i = 1; i < ring.length; i++) {
    if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) return true;
  }
  return false;
}

function unwrapRing(ring: number[][], refLng?: number): number[][] {
  if (ring.length === 0) return ring;
  let startLng = ring[0][0];
  if (refLng !== undefined) {
    while (startLng - refLng > 180) startLng -= 360;
    while (startLng - refLng < -180) startLng += 360;
  }
  const out: number[][] = [[startLng, ring[0][1]]];
  for (let i = 1; i < ring.length; i++) {
    const prevLng = out[i - 1][0];
    let lng = ring[i][0];
    while (lng - prevLng > 180) lng -= 360;
    while (lng - prevLng < -180) lng += 360;
    out.push([lng, ring[i][1]]);
  }
  return out;
}

function clipRingHalfPlane(
  ring: number[][],
  boundary: number,
  keepLessThan: boolean
): number[][] | null {
  if (ring.length < 4) return null;
  const open = ring.slice(0, -1);
  const inside = (x: number) => (keepLessThan ? x <= boundary : x >= boundary);
  const out: number[][] = [];
  for (let i = 0; i < open.length; i++) {
    const prev = open[(i + open.length - 1) % open.length];
    const curr = open[i];
    const prevIn = inside(prev[0]);
    const currIn = inside(curr[0]);
    if (currIn !== prevIn) {
      const dx = curr[0] - prev[0];
      const t = dx === 0 ? 0 : (boundary - prev[0]) / dx;
      out.push([boundary, prev[1] + t * (curr[1] - prev[1])]);
    }
    if (currIn) {
      out.push([curr[0], curr[1]]);
    }
  }
  if (out.length < 3) return null;
  const closed: number[][] = [out[0]];
  for (let i = 1; i < out.length; i++) {
    if (out[i][0] !== closed[closed.length - 1][0] || out[i][1] !== closed[closed.length - 1][1]) {
      closed.push(out[i]);
    }
  }
  if (closed.length < 3) return null;
  const first = closed[0];
  const last = closed[closed.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    closed.push([first[0], first[1]]);
  }
  return closed.length >= 4 ? closed : null;
}

function shiftAndClampRing(ring: number[][], deltaLng: number): number[][] {
  return ring.map(([lng, lat]) => [Math.max(-180, Math.min(180, lng + deltaLng)), lat]);
}

function clipPolygonAtBoundary(
  poly: number[][][],
  boundary: number,
  keepLessThan: boolean,
  deltaLng: number
): number[][][] | null {
  const outer = clipRingHalfPlane(poly[0], boundary, keepLessThan);
  if (!outer) return null;
  const rings: number[][][] = [shiftAndClampRing(outer, deltaLng)];
  for (let h = 1; h < poly.length; h++) {
    const hole = clipRingHalfPlane(poly[h], boundary, keepLessThan);
    if (hole) rings.push(shiftAndClampRing(hole, deltaLng));
  }
  return rings;
}

function splitPolygonAtAntimeridian(poly: number[][][]): number[][][][] {
  if (!poly.length || !poly.some(hasAntimeridianJump)) return [poly];
  const unwrappedOuter = unwrapRing(poly[0]);
  const refLng = unwrappedOuter[0][0];
  const unwrappedPoly: number[][][] = [
    unwrappedOuter,
    ...poly.slice(1).map((h) => unwrapRing(h, refLng)),
  ];

  let minX = Infinity;
  let maxX = -Infinity;
  for (const [lng] of unwrappedOuter) {
    if (lng < minX) minX = lng;
    if (lng > maxX) maxX = lng;
  }

  if (minX >= -180 && maxX <= 180) return [unwrappedPoly];
  if (minX >= 180) return [unwrappedPoly.map((r) => shiftAndClampRing(r, -360))];
  if (maxX <= -180) return [unwrappedPoly.map((r) => shiftAndClampRing(r, 360))];

  const pieces: number[][][][] = [];
  if (maxX > 180) {
    const east = clipPolygonAtBoundary(unwrappedPoly, 180, true, 0);
    const west = clipPolygonAtBoundary(unwrappedPoly, 180, false, -360);
    if (east) pieces.push(east);
    if (west) pieces.push(west);
  } else if (minX < -180) {
    const west = clipPolygonAtBoundary(unwrappedPoly, -180, false, 0);
    const east = clipPolygonAtBoundary(unwrappedPoly, -180, true, 360);
    if (west) pieces.push(west);
    if (east) pieces.push(east);
  }
  return pieces.length > 0 ? pieces : [unwrappedPoly];
}

function splitAntimeridianGeometry(geom: any): any {
  if (!geom) return geom;
  if (geom.type === 'Polygon') {
    const pieces = splitPolygonAtAntimeridian(geom.coordinates);
    return pieces.length === 1
      ? { type: 'Polygon', coordinates: pieces[0] }
      : { type: 'MultiPolygon', coordinates: pieces };
  }
  if (geom.type === 'MultiPolygon') {
    const allPieces: number[][][][] = [];
    for (const poly of geom.coordinates as number[][][][]) {
      allPieces.push(...splitPolygonAtAntimeridian(poly));
    }
    return allPieces.length === 1
      ? { type: 'Polygon', coordinates: allPieces[0] }
      : { type: 'MultiPolygon', coordinates: allPieces };
  }
  return geom;
}

interface CachedWorldFeature {
  id: number;
  rawId: string;
  cc: string;
  fallbackName: string;
  geometry: any;
}

let cachedWorldFeatures: CachedWorldFeature[] | null = null;
let highResLoaded = false;
let highResPromise: Promise<boolean> | null = null;

function parseTopologyFeatures(rawTopo: any): CachedWorldFeature[] {
  const topology = rawTopo as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topology, topology.objects.countries) as any;
  return fc.features
    .filter((f: any) => String(f.id ?? '').padStart(3, '0') !== '010') // drop Antarctica
    .map((f: any, idx: number) => {
      const rawId = String(f.id ?? '').padStart(3, '0');
      const cc = NUMERIC_TO_ISO2[rawId] || '';
      return {
        id: idx + 1,
        rawId,
        cc,
        fallbackName: f.properties?.name || '',
        geometry: splitAntimeridianGeometry(f.geometry),
      };
    });
}

function getParsedWorldFeatures(): CachedWorldFeature[] {
  if (cachedWorldFeatures) return cachedWorldFeatures;
  cachedWorldFeatures = parseTopologyFeatures(worldAtlasRaw);
  return cachedWorldFeatures!;
}

/**
 * Progressively upgrades the world choropleth geometry from 1:50m to 1:10m
 * (world-atlas/countries-10m.json, split into a lazy chunk by Vite).
 */
export function loadHighResWorldAtlas(): Promise<boolean> {
  if (highResLoaded) return Promise.resolve(true);
  if (highResPromise) return highResPromise;
  highResPromise = import('world-atlas/countries-10m.json')
    .then((mod) => {
      const topo = (mod as any).default ?? mod;
      cachedWorldFeatures = parseTopologyFeatures(topo);
      highResLoaded = true;
      return true;
    })
    .catch(() => {
      highResPromise = null;
      return false;
    });
  return highResPromise;
}

export function buildWorldChoroplethGeoJSON(
  data: HumanoidDatasetBundle,
  metric: ChoroplethMetric,
  countryName: (cc: string, fallbackEn?: string) => string,
  _unwrapForMercator = true
) {
  const worldFeatures = getParsedWorldFeatures();

  const byCode = new Map<string, CountryRecord>();
  for (const c of data.countries) byCode.set(c.country_code, c);

  const robotsByCode = new Map<string, string[]>();
  for (const r of data.robots) {
    const arr = robotsByCode.get(r.country_code) || [];
    if (arr.length < 3) arr.push(r.name);
    robotsByCode.set(r.country_code, arr);
  }

  const stocksByCode = new Map<string, { count: number; returns: number[]; tickers: string[] }>();
  for (const s of data.stocks || []) {
    let b = stocksByCode.get(s.country_code);
    if (!b) {
      b = { count: 0, returns: [], tickers: [] };
      stocksByCode.set(s.country_code, b);
    }
    b.count += 1;
    if (typeof s.return_1y_pct === 'number' && Number.isFinite(s.return_1y_pct)) {
      b.returns.push(s.return_1y_pct);
    }
    if (b.tickers.length < 4) b.tickers.push(s.ticker);
  }

  const deploymentsByCode = new Map<string, number>();
  for (const d of data.deployments || []) {
    deploymentsByCode.set(d.country_code, (deploymentsByCode.get(d.country_code) || 0) + 1);
  }

  const newsByCode = new Map<string, number>();
  for (const n of data.news || []) {
    if (n.country_code) {
      newsByCode.set(n.country_code, (newsByCode.get(n.country_code) || 0) + 1);
    }
  }

  const activityMap = computeCountryActivityScores(data.countries);
  const maxPapersLog = Math.max(1, ...data.countries.map((c) => Math.log1p(safeNum(c.humanoid_works_2020_2026))));
  const maxFundingLog = Math.max(1, ...data.countries.map((c) => Math.log1p(safeNum(c.tracked_funding_usd_m))));
  const maxRobotsLog = Math.max(1, ...data.countries.map((c) => Math.log1p(safeNum(c.tracked_robots_count))));
  const maxStocksLog = Math.max(1, ...Array.from(stocksByCode.values()).map((b) => Math.log1p(b.count)));
  const maxDeploymentsLog = Math.max(1, ...Array.from(deploymentsByCode.values()).map((v) => Math.log1p(v)));

  const features = worldFeatures.map((wf) => {
    const cc = wf.cc;
    const record = cc ? byCode.get(cc) : undefined;
    const localized = cc ? countryName(cc, wf.fallbackName) : wf.fallbackName;
    const papers = record ? safeNum(record.humanoid_works_2020_2026) : 0;
    const funding = record ? safeNum(record.tracked_funding_usd_m) : 0;
    const robots = record ? safeNum(record.tracked_robots_count) : 0;
    const insts = record ? safeNum(record.mapped_institutions_count) : 0;
    const opensource = record ? safeNum(record.tracked_opensource_count) : 0;
    const stockBucket = cc ? stocksByCode.get(cc) : undefined;
    const stocksCount = stockBucket?.count || 0;
    const stocksAvg1y =
      stockBucket && stockBucket.returns.length > 0
        ? Number((stockBucket.returns.reduce((a, b) => a + b, 0) / stockBucket.returns.length).toFixed(1))
        : null;
    const deploymentsCount = cc ? deploymentsByCode.get(cc) || 0 : 0;
    const newsCount = cc ? newsByCode.get(cc) || 0 : 0;
    const hasData = Boolean(
      record && papers + funding + robots + insts + opensource + stocksCount + deploymentsCount > 0
    );
    const val = hasData && record
      ? metricValueForCountry(
          record,
          metric,
          activityMap,
          maxPapersLog,
          maxFundingLog,
          maxRobotsLog,
          stocksCount,
          maxStocksLog,
          deploymentsCount,
          maxDeploymentsLog
        )
      : 0;

    return {
      type: 'Feature',
      id: wf.id,
      geometry: wf.geometry,
      properties: {
        country_code: cc,
        localized_name: localized,
        has_data: hasData,
        metric_value: val,
        activity_index: hasData && record ? activityMap.get(cc) ?? 0 : 0,
        humanoid_papers: papers,
        tracked_funding_usd_m: funding,
        tracked_robots_count: robots,
        mapped_institutions_count: insts,
        tracked_opensource_count: opensource,
        stocks_count: stocksCount,
        stocks_avg_1y_pct: stocksAvg1y,
        sample_tickers: stockBucket?.tickers.join(', ') || '',
        deployments_count: deploymentsCount,
        news_count: newsCount,
        sample_robots: (cc ? robotsByCode.get(cc) : [])?.join(', ') || '',
        lat: record?.lat ?? 0,
        lng: record?.lng ?? 0,
      },
    };
  });

  return { type: 'FeatureCollection' as const, features };
}

export function buildTimelineChoroplethGeoJSON(
  data: HumanoidDatasetBundle,
  snapshot: TimelineYearSnapshot,
  countryName: (cc: string, fallbackEn?: string) => string
) {
  const worldFeatures = getParsedWorldFeatures();
  const byCode = new Map<string, CountryRecord>();
  for (const c of data.countries) byCode.set(c.country_code, c);

  const snaps = data.timeline?.yearly_snapshots || [];
  const finalSnap = snaps[snaps.length - 1] || snapshot;
  const finalStats = Object.values(finalSnap?.by_country || {});
  const maxRobotsLog = Math.max(1, ...finalStats.map((s) => Math.log1p(safeNum(s.cumulative_robots))));
  const maxCompaniesLog = Math.max(1, ...finalStats.map((s) => Math.log1p(safeNum(s.cumulative_companies))));
  const maxEventsLog = Math.max(1, ...finalStats.map((s) => Math.log1p(safeNum(s.cumulative_events))));
  const maxFundingLog = Math.max(1, ...finalStats.map((s) => Math.log1p(safeNum(s.cumulative_funding_usd_m))));

  const features = worldFeatures.map((wf) => {
    const cc = wf.cc;
    const record = cc ? byCode.get(cc) : undefined;
    const st = cc ? snapshot.by_country?.[cc] : undefined;
    const localized = cc ? countryName(cc, wf.fallbackName) : wf.fallbackName;
    const robots = st ? safeNum(st.cumulative_robots) : 0;
    const companies = st ? safeNum(st.cumulative_companies) : 0;
    const events = st ? safeNum(st.cumulative_events) : 0;
    const funding = st ? safeNum(st.cumulative_funding_usd_m) : 0;
    const rawScore = st
      ? 0.35 * (Math.log1p(robots) / maxRobotsLog) +
        0.25 * (Math.log1p(companies) / maxCompaniesLog) +
        0.2 * (Math.log1p(events) / maxEventsLog) +
        0.2 * (Math.log1p(funding) / maxFundingLog)
      : 0;
    const score = rawScore > 0 ? Math.min(100, Math.max(12, Math.round(rawScore * 100))) : 0;
    const hasData = score > 0;

    return {
      type: 'Feature',
      id: wf.id,
      geometry: wf.geometry,
      properties: {
        country_code: cc,
        localized_name: localized,
        has_data: hasData,
        metric_value: score,
        activity_index: score,
        humanoid_papers: snapshot.humanoid_papers || 0,
        tracked_funding_usd_m: funding,
        tracked_robots_count: robots,
        mapped_institutions_count: companies,
        tracked_opensource_count: 0,
        stocks_count: 0,
        stocks_avg_1y_pct: null,
        sample_tickers: '',
        deployments_count: events,
        news_count: 0,
        sample_robots: '',
        lat: record?.lat ?? 0,
        lng: record?.lng ?? 0,
      },
    };
  });

  return { type: 'FeatureCollection' as const, features };
}

export interface CityHubRecord {
  id: string;
  city: string;
  country_code: string;
  lat: number;
  lng: number;
  score: number;
  robots_count: number;
  institutions_count: number;
  opensource_count: number;
  investments_count: number;
  stocks_count: number;
  deployments_count: number;
  humanoid_papers: number;
  funding_usd_m: number;
  top_entities: string[];
  sample_tickers: string[];
  robot_ids: string[];
  institution_ids: string[];
  opensource_ids: string[];
  investment_ids: string[];
  stock_ids: string[];
  deployment_ids: string[];
}

function normalizeCity(raw: string): string {
  return (raw || '')
    .split('/')[0]
    .split(',')[0]
    .trim();
}

function normalizeCityKey(city: string): string {
  return city
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function buildCityHubs(data: HumanoidDatasetBundle): CityHubRecord[] {
  const buckets = new Map<
    string,
    {
      city: string;
      country_code: string;
      lats: number[];
      lngs: number[];
      humanoid_papers: number;
      funding_usd_m: number;
      top_entities: string[];
      sample_tickers: string[];
      robot_ids: string[];
      institution_ids: string[];
      opensource_ids: string[];
      investment_ids: string[];
      stock_ids: string[];
      deployment_ids: string[];
    }
  >();

  const touch = (cityRaw: string, cc: string, lat: number, lng: number) => {
    const city = normalizeCity(cityRaw);
    if (!city || !cc || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    const baseKey = `${cc}::${normalizeCityKey(city)}`;
    let key = baseKey;
    let suffix = 2;
    while (buckets.has(key)) {
      const cand = buckets.get(key)!;
      const meanLat = cand.lats.reduce((s, v) => s + v, 0) / cand.lats.length;
      const meanLng = cand.lngs.reduce((s, v) => s + v, 0) / cand.lngs.length;
      // Prevent distant same-named cities (e.g., Newark DE vs Newark NJ) from averaging together
      if (Math.hypot(lat - meanLat, lng - meanLng) <= 0.45) break;
      key = `${baseKey}#${suffix++}`;
    }
    let b = buckets.get(key);
    if (!b) {
      b = {
        city,
        country_code: cc,
        lats: [],
        lngs: [],
        humanoid_papers: 0,
        funding_usd_m: 0,
        top_entities: [],
        sample_tickers: [],
        robot_ids: [],
        institution_ids: [],
        opensource_ids: [],
        investment_ids: [],
        stock_ids: [],
        deployment_ids: [],
      };
      buckets.set(key, b);
    }
    b.lats.push(lat);
    b.lngs.push(lng);
    return b;
  };

  for (const r of data.robots) {
    const b = touch(r.city, r.country_code, r.lat, r.lng);
    if (!b) continue;
    b.robot_ids.push(r.id);
    if (b.top_entities.length < 4) b.top_entities.push(r.name);
  }
  for (const i of data.institutions) {
    const b = touch(i.city, i.country_code, i.lat, i.lng);
    if (!b) continue;
    b.institution_ids.push(i.openalex_id);
    b.humanoid_papers += i.humanoid_works_2020_2026 || 0;
    if (b.top_entities.length < 4) b.top_entities.push(i.name);
  }
  for (const o of data.opensource) {
    const b = touch(o.city, o.country_code, o.lat, o.lng);
    if (!b) continue;
    b.opensource_ids.push(o.id);
    if (b.top_entities.length < 4) b.top_entities.push(o.name);
  }
  for (const inv of data.investments) {
    const b = touch(inv.city, inv.country_code, inv.lat, inv.lng);
    if (!b) continue;
    b.investment_ids.push(inv.id);
    if (typeof inv.amount_usd_m === 'number') b.funding_usd_m += inv.amount_usd_m;
  }
  for (const s of data.stocks || []) {
    const b = touch(s.city, s.country_code, s.lat, s.lng);
    if (!b) continue;
    b.stock_ids.push(s.id);
    if (b.sample_tickers.length < 4) b.sample_tickers.push(s.ticker);
    if (b.top_entities.length < 4) b.top_entities.push(`${s.company} (${s.ticker})`);
  }
  for (const d of data.deployments || []) {
    const b = touch(d.city, d.country_code, d.lat, d.lng);
    if (!b) continue;
    b.deployment_ids.push(d.id);
    if (b.top_entities.length < 4) b.top_entities.push(`${d.customer} (${d.robot_name})`);
  }

  const rawList = Array.from(buckets.entries())
    .map(([key, b]) => {
      const entityTotal =
        b.robot_ids.length +
        b.institution_ids.length +
        b.opensource_ids.length +
        b.investment_ids.length +
        b.stock_ids.length +
        b.deployment_ids.length;
      if (entityTotal < 2 && b.humanoid_papers < 300 && b.funding_usd_m < 100) return null;
      const lat = b.lats.reduce((s, v) => s + v, 0) / b.lats.length;
      const lng = b.lngs.reduce((s, v) => s + v, 0) / b.lngs.length;
      const rawScore =
        Math.log1p(b.humanoid_papers) * 1.4 +
        b.robot_ids.length * 2.2 +
        b.institution_ids.length * 1.3 +
        Math.log1p(b.funding_usd_m) * 1.2 +
        b.opensource_ids.length * 0.5 +
        b.stock_ids.length * 1.4 +
        b.deployment_ids.length * 2.5;
      return {
        id: key,
        city: b.city,
        country_code: b.country_code,
        lat,
        lng,
        rawScore,
        robots_count: b.robot_ids.length,
        institutions_count: b.institution_ids.length,
        opensource_count: b.opensource_ids.length,
        investments_count: b.investment_ids.length,
        stocks_count: b.stock_ids.length,
        deployments_count: b.deployment_ids.length,
        humanoid_papers: b.humanoid_papers,
        funding_usd_m: Math.round(b.funding_usd_m),
        top_entities: b.top_entities,
        sample_tickers: b.sample_tickers,
        robot_ids: b.robot_ids,
        institution_ids: b.institution_ids,
        opensource_ids: b.opensource_ids,
        investment_ids: b.investment_ids,
        stock_ids: b.stock_ids,
        deployment_ids: b.deployment_ids,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const maxScore = Math.max(1, ...rawList.map((x) => x.rawScore));
  return rawList
    .map(({ rawScore, ...rest }) => ({
      ...rest,
      score: Math.round((rawScore / maxScore) * 100),
    }))
    .sort((a, b) => b.score - a.score);
}
