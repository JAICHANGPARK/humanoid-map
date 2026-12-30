import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import type {
  ChoroplethMetric,
  CountryRecord,
  HumanoidDatasetBundle,
} from '../types/data';

// Complete ISO 3166-1 numeric -> alpha-2 map for world-atlas countries-110m.json
export const NUMERIC_TO_ISO2: Record<string, string> = {
  '004': 'AF', '008': 'AL', '012': 'DZ', '024': 'AO', '010': 'AQ', '032': 'AR',
  '051': 'AM', '036': 'AU', '040': 'AT', '031': 'AZ', '044': 'BS', '050': 'BD',
  '112': 'BY', '056': 'BE', '084': 'BZ', '204': 'BJ', '064': 'BT', '068': 'BO',
  '070': 'BA', '072': 'BW', '076': 'BR', '096': 'BN', '100': 'BG', '854': 'BF',
  '108': 'BI', '116': 'KH', '120': 'CM', '124': 'CA', '140': 'CF', '148': 'TD',
  '152': 'CL', '156': 'CN', '170': 'CO', '178': 'CG', '180': 'CD', '188': 'CR',
  '384': 'CI', '191': 'HR', '192': 'CU', '196': 'CY', '203': 'CZ', '208': 'DK',
  '262': 'DJ', '214': 'DO', '218': 'EC', '818': 'EG', '222': 'SV', '226': 'GQ',
  '232': 'ER', '233': 'EE', '748': 'SZ', '231': 'ET', '238': 'FK', '242': 'FJ',
  '246': 'FI', '250': 'FR', '260': 'TF', '266': 'GA', '270': 'GM', '268': 'GE',
  '276': 'DE', '288': 'GH', '300': 'GR', '304': 'GL', '320': 'GT', '324': 'GN',
  '624': 'GW', '328': 'GY', '332': 'HT', '340': 'HN', '348': 'HU', '352': 'IS',
  '356': 'IN', '360': 'ID', '364': 'IR', '368': 'IQ', '372': 'IE', '376': 'IL',
  '380': 'IT', '388': 'JM', '392': 'JP', '400': 'JO', '398': 'KZ', '404': 'KE',
  '408': 'KP', '410': 'KR', '414': 'KW', '417': 'KG', '418': 'LA', '428': 'LV',
  '422': 'LB', '426': 'LS', '430': 'LR', '434': 'LY', '440': 'LT', '442': 'LU',
  '450': 'MG', '454': 'MW', '458': 'MY', '466': 'ML', '478': 'MR', '484': 'MX',
  '498': 'MD', '496': 'MN', '499': 'ME', '504': 'MA', '508': 'MZ', '104': 'MM',
  '516': 'NA', '524': 'NP', '528': 'NL', '540': 'NC', '554': 'NZ', '558': 'NI',
  '562': 'NE', '566': 'NG', '807': 'MK', '578': 'NO', '512': 'OM', '586': 'PK',
  '275': 'PS', '591': 'PA', '598': 'PG', '600': 'PY', '604': 'PE', '608': 'PH',
  '616': 'PL', '620': 'PT', '630': 'PR', '634': 'QA', '642': 'RO', '643': 'RU',
  '646': 'RW', '682': 'SA', '686': 'SN', '688': 'RS', '694': 'SL', '702': 'SG',
  '703': 'SK', '705': 'SI', '090': 'SB', '706': 'SO', '710': 'ZA', '728': 'SS',
  '724': 'ES', '144': 'LK', '729': 'SD', '740': 'SR', '752': 'SE', '756': 'CH',
  '760': 'SY', '158': 'TW', '762': 'TJ', '834': 'TZ', '764': 'TH', '626': 'TL',
  '768': 'TG', '780': 'TT', '788': 'TN', '792': 'TR', '795': 'TM', '800': 'UG',
  '804': 'UA', '784': 'AE', '826': 'GB', '840': 'US', '858': 'UY', '860': 'UZ',
  '548': 'VU', '862': 'VE', '704': 'VN', '732': 'EH', '887': 'YE', '894': 'ZM',
  '716': 'ZW', '344': 'HK',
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
  maxRobotsLog: number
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
  const v = safeNum(c.tracked_robots_count);
  return v > 0 ? Math.round((Math.log1p(v) / maxRobotsLog) * 100) : 0;
}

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

function sanitizeGeometry(geom: any): any {
  if (!geom) return geom;
  if (geom.type === 'Polygon') {
    return { ...geom, coordinates: geom.coordinates.map(unwrapRing) };
  }
  if (geom.type === 'MultiPolygon') {
    return {
      ...geom,
      coordinates: geom.coordinates.map((poly: number[][][]) => poly.map(unwrapRing)),
    };
  }
  return geom;
}

export function buildWorldChoroplethGeoJSON(
  data: HumanoidDatasetBundle,
  metric: ChoroplethMetric,
  countryName: (cc: string, fallbackEn?: string) => string,
  unwrapForMercator = true
) {
  const topology = worldAtlasRaw as unknown as Topology<{ countries: GeometryCollection }>;
  const fc = feature(topology, topology.objects.countries) as any;

  const byCode = new Map<string, CountryRecord>();
  for (const c of data.countries) byCode.set(c.country_code, c);

  const robotsByCode = new Map<string, string[]>();
  for (const r of data.robots) {
    const arr = robotsByCode.get(r.country_code) || [];
    if (arr.length < 3) arr.push(r.name);
    robotsByCode.set(r.country_code, arr);
  }

  const activityMap = computeCountryActivityScores(data.countries);
  const maxPapersLog = Math.max(1, ...data.countries.map((c) => Math.log1p(safeNum(c.humanoid_works_2020_2026))));
  const maxFundingLog = Math.max(1, ...data.countries.map((c) => Math.log1p(safeNum(c.tracked_funding_usd_m))));
  const maxRobotsLog = Math.max(1, ...data.countries.map((c) => Math.log1p(safeNum(c.tracked_robots_count))));

  const features = fc.features
    .filter((f: any) => String(f.id ?? '').padStart(3, '0') !== '010') // drop Antarctica
    .map((f: any, idx: number) => {
      const rawId = String(f.id ?? '').padStart(3, '0');
      const cc = NUMERIC_TO_ISO2[rawId] || '';
      const record = cc ? byCode.get(cc) : undefined;
      const localized = cc ? countryName(cc, f.properties?.name) : f.properties?.name || '';
      const papers = record ? safeNum(record.humanoid_works_2020_2026) : 0;
      const funding = record ? safeNum(record.tracked_funding_usd_m) : 0;
      const robots = record ? safeNum(record.tracked_robots_count) : 0;
      const insts = record ? safeNum(record.mapped_institutions_count) : 0;
      const opensource = record ? safeNum(record.tracked_opensource_count) : 0;
      const hasData = Boolean(record && papers + funding + robots + insts + opensource > 0);
      const val = hasData && record
        ? metricValueForCountry(record, metric, activityMap, maxPapersLog, maxFundingLog, maxRobotsLog)
        : 0;

      return {
        type: 'Feature',
        id: Number(rawId) || idx + 1000,
        geometry: unwrapForMercator ? sanitizeGeometry(f.geometry) : f.geometry,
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
          sample_robots: (cc ? robotsByCode.get(cc) : [])?.join(', ') || '',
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
  humanoid_papers: number;
  funding_usd_m: number;
  top_entities: string[];
  robot_ids: string[];
  institution_ids: string[];
  opensource_ids: string[];
  investment_ids: string[];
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
      robot_ids: string[];
      institution_ids: string[];
      opensource_ids: string[];
      investment_ids: string[];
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
        robot_ids: [],
        institution_ids: [],
        opensource_ids: [],
        investment_ids: [],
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

  const rawList = Array.from(buckets.entries())
    .map(([key, b]) => {
      const entityTotal =
        b.robot_ids.length + b.institution_ids.length + b.opensource_ids.length + b.investment_ids.length;
      if (entityTotal < 2 && b.humanoid_papers < 300 && b.funding_usd_m < 100) return null;
      const lat = b.lats.reduce((s, v) => s + v, 0) / b.lats.length;
      const lng = b.lngs.reduce((s, v) => s + v, 0) / b.lngs.length;
      const rawScore =
        Math.log1p(b.humanoid_papers) * 1.4 +
        b.robot_ids.length * 2.2 +
        b.institution_ids.length * 1.3 +
        Math.log1p(b.funding_usd_m) * 1.2 +
        b.opensource_ids.length * 0.5;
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
        humanoid_papers: b.humanoid_papers,
        funding_usd_m: Math.round(b.funding_usd_m),
        top_entities: b.top_entities,
        robot_ids: b.robot_ids,
        institution_ids: b.institution_ids,
        opensource_ids: b.opensource_ids,
        investment_ids: b.investment_ids,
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
