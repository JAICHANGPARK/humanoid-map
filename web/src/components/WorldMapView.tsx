import { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Pause,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  LAYER_META,
  type ChoroplethMetric,
  type DeploymentRecord,
  type GeoJsonFC,
  type HumanoidDatasetBundle,
  type InstitutionRecord,
  type LayerKey,
  type PaperRecord,
  type SelectedEntity,
  type StockRecord,
  type TimelineEvent,
} from '../types/data';
import {
  buildCityHubs,
  buildTimelineChoroplethGeoJSON,
  buildWorldChoroplethGeoJSON,
  computeCountryActivityScores,
  getRampPalette,
  loadHighResWorldAtlas,
  type CityHubRecord,
} from '../utils/atlasMetrics';
import { DetailDrawer } from './DetailDrawer';
import { CountryFlag } from './CountryFlag';
import { SECTOR_META, StockSparkline, formatPrice } from './StocksSection';

interface WorldMapViewProps {
  data: HumanoidDatasetBundle;
  theme: 'dark' | 'light';
  locale: string;
  selected: SelectedEntity | null;
  onSelect: (entity: SelectedEntity | null) => void;
  focusedPaper?: PaperRecord | null;
  onClearFocusedPaper?: () => void;
  timelineLaunch?: { year: number; autoPlay: boolean; nonce: number } | null;
  onClearTimelineLaunch?: () => void;
  onOpenDoc?: (filename: string) => void;
  mapMode?: 'globe' | 'atlas' | 'civ';
  onMapModeChange?: (mode: 'globe' | 'atlas' | 'civ') => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
}

const ALL_LAYERS: LayerKey[] = [
  'city_hub',
  'robot_oem',
  'deployment',
  'stock',
  'supply_chain',
  'institution',
  'opensource',
  'investment',
  'policy',
  'company',
  'country',
];

const LIGHT_STYLE = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';
const DARK_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

type PinGroupMode = 'none' | 'cluster' | 'country';
const PIN_GROUP_STORAGE_KEY = 'humanoid-map-pin-group';
const EMPTY_FC: GeoJsonFC = { type: 'FeatureCollection', features: [] };

const GROUP_BREAKDOWN_META: { prop: string; layer: LayerKey }[] = [
  { prop: 'robot_count', layer: 'robot_oem' },
  { prop: 'stock_count', layer: 'stock' },
  { prop: 'inst_count', layer: 'institution' },
  { prop: 'supply_count', layer: 'supply_chain' },
  { prop: 'oss_count', layer: 'opensource' },
  { prop: 'deploy_count', layer: 'deployment' },
  { prop: 'inv_count', layer: 'investment' },
  { prop: 'pol_count', layer: 'policy' },
  { prop: 'company_count', layer: 'company' },
];

const LAYER_TO_COUNT_PROP: Partial<Record<LayerKey, string>> = {
  robot_oem: 'robot_count',
  stock: 'stock_count',
  institution: 'inst_count',
  supply_chain: 'supply_count',
  opensource: 'oss_count',
  deployment: 'deploy_count',
  investment: 'inv_count',
  policy: 'pol_count',
  company: 'company_count',
};

const TL_CAT_COLOR: Record<string, string> = {
  robot: '#C2410C',
  research: '#1D4ED8',
  company: '#0F766E',
  policy: '#6D28D9',
  capital: '#B45309',
};

const TL_CAT_LABEL: Record<string, { en: string; ko: string }> = {
  robot: { en: 'Robot', ko: '로봇' },
  research: { en: 'Research', ko: '연구' },
  company: { en: 'Company', ko: '기업' },
  policy: { en: 'Policy / ISO', ko: '정책·표준' },
  capital: { en: 'Capital', ko: '투자' },
};

type HoverState =
  | {
      kind: 'country';
      x: number;
      y: number;
      name: string;
      cc: string;
      hasData: boolean;
      score: number;
      metricVal: number;
      papers: number;
      robots: number;
      insts: number;
      funding: number;
      stocksCount: number;
      stocksAvg1y: number | null;
      sampleTickers: string;
      deploymentsCount: number;
      sampleRobots: string;
    }
  | {
      kind: 'timeline_event';
      x: number;
      y: number;
      ev: TimelineEvent;
    }
  | {
      kind: 'city';
      x: number;
      y: number;
      hub: CityHubRecord;
    }
  | {
      kind: 'cluster';
      x: number;
      y: number;
      count: number;
      breakdown: { label: string; count: number; color: string }[];
    }
  | {
      kind: 'country_group';
      x: number;
      y: number;
      cc: string;
      name: string;
      count: number;
      breakdown: { label: string; count: number; color: string }[];
    }
  | {
      kind: 'pin';
      x: number;
      y: number;
      title: string;
      sub: string;
      detail: string;
      color: string;
      imageUrl?: string;
      countryCode?: string;
      stock?: StockRecord;
      deployment?: DeploymentRecord;
    };

function featureId(props: Record<string, any>): string {
  const layer = props.layer as LayerKey;
  if (layer === 'country') return props.country_code;
  if (layer === 'institution') return props.openalex_id;
  return props.id;
}

function buildFillExpression(metric: ChoroplethMetric, theme: 'light' | 'dark'): any[] {
  const ramp = getRampPalette(metric, theme);
  const interp: any[] = ['interpolate', ['linear'], ['to-number', ['get', 'metric_value'], 0]];
  for (const [stop, color] of ramp.stops) {
    interp.push(stop, color);
  }
  return [
    'case',
    ['!', ['to-boolean', ['get', 'has_data']]],
    ramp.base,
    ['<=', ['to-number', ['get', 'metric_value'], 0], 0],
    ramp.base,
    interp,
  ];
}

function applyProjectionAndSky(
  map: maplibregl.Map,
  globe: boolean,
  theme: 'light' | 'dark'
) {
  try {
    (map as any).setProjection({ type: globe ? 'globe' : 'mercator' });
  } catch {
    // ignore if unsupported
  }
  try {
    if (globe) {
      (map as any).setSky(
        theme === 'dark'
          ? {
              'sky-color': '#090D16',
              'horizon-color': '#1E3A5F',
              'sky-horizon-blend': 0.55,
              'atmosphere-blend': 0.78,
            }
          : {
              'sky-color': '#DCE4EF',
              'horizon-color': '#F1F5F9',
              'sky-horizon-blend': 0.6,
              'atmosphere-blend': 0.72,
            }
      );
    } else {
      (map as any).setSky(undefined);
    }
  } catch {
    // ignore if sky unsupported
  }
}

function firstSymbolLayerId(map: maplibregl.Map): string | undefined {
  const layers = map.getStyle()?.layers || [];
  for (const l of layers) {
    if (l.type === 'symbol') return l.id;
  }
  return undefined;
}

function choroplethBeforeLayerId(map: maplibregl.Map): string | undefined {
  const layers = map.getStyle()?.layers || [];
  for (const l of layers) {
    if (l.id === 'water' || (l.type === 'fill' && (l as any)['source-layer'] === 'water')) {
      return l.id;
    }
  }
  return firstSymbolLayerId(map);
}

function interpolateGreatCircle(
  a: [number, number],
  b: [number, number],
  steps = 28
): [number, number][] {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const lat1 = toRad(a[1]);
  const lng1 = toRad(a[0]);
  const lat2 = toRad(b[1]);
  const lng2 = toRad(b[0]);
  const sinDLat = Math.sin((lat2 - lat1) / 2);
  const sinDLng = Math.sin((lng2 - lng1) / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  const d = 2 * Math.asin(Math.min(1, Math.sqrt(h)));
  if (d < 1e-4) return [a, b];
  const sinD = Math.sin(d);
  const coords: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const A = Math.sin((1 - f) * d) / sinD;
    const B = Math.sin(f * d) / sinD;
    const x = A * Math.cos(lat1) * Math.cos(lng1) + B * Math.cos(lat2) * Math.cos(lng2);
    const y = A * Math.cos(lat1) * Math.sin(lng1) + B * Math.cos(lat2) * Math.sin(lng2);
    const z = A * Math.sin(lat1) + B * Math.sin(lat2);
    coords.push([toDeg(Math.atan2(y, x)), toDeg(Math.atan2(z, Math.sqrt(x * x + y * y)))]);
  }
  return coords;
}

export function WorldMapView({
  data,
  theme,
  locale,
  selected,
  onSelect,
  focusedPaper = null,
  onClearFocusedPaper,
  timelineLaunch = null,
  onClearTimelineLaunch,
  onOpenDoc,
  mapMode = 'atlas',
  onMapModeChange,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
  formatNumber,
  formatUSD,
}: WorldMapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const hoveredCountryIdRef = useRef<number | string | null>(null);
  const isPointerDownRef = useRef(false);
  const lastUserActivityRef = useRef<number>(0);
  const isAutoSpinFrameRef = useRef(false);
  const selectedRef = useRef(selected);
  const focusedPaperRef = useRef(focusedPaper);
  const [mapReady, setMapReady] = useState(false);

  const [choroplethMetric, setChoroplethMetric] = useState<ChoroplethMetric>('activity');
  const [enabledLayers, setEnabledLayers] = useState<Record<LayerKey, boolean>>({
    country: false,
    city_hub: true,
    robot_oem: true,
    deployment: true,
    stock: true,
    supply_chain: true,
    institution: true,
    opensource: true,
    investment: true,
    policy: true,
    company: false,
  });
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [formFactorFilter, setFormFactorFilter] = useState('ALL');
  const [stockSectorFilter, setStockSectorFilter] = useState('ALL');
  const [instTypeFilter, setInstTypeFilter] = useState<'ALL' | 'education' | 'company' | 'facility' | 'other'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [pinGroupMode, setPinGroupMode] = useState<PinGroupMode>(() => {
    try {
      const saved = window.localStorage.getItem(PIN_GROUP_STORAGE_KEY);
      if (saved === 'none' || saved === 'cluster' || saved === 'country') return saved;
    } catch {
      // ignore
    }
    return 'none';
  });
  const pinGroupModeRef = useRef<PinGroupMode>(pinGroupMode);
  const isKo = locale.startsWith('ko');
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [timelinePlaying, setTimelinePlaying] = useState(false);
  const [timelineSpeed, setTimelineSpeed] = useState<0.5 | 1 | 2>(1);
  const [timelineFollow, setTimelineFollow] = useState(false);
  const [timelineYearIdx, setTimelineYearIdx] = useState(0);
  const [highResReady, setHighResReady] = useState(false);
  const timelineOpenRef = useRef(timelineOpen);
  useEffect(() => {
    timelineOpenRef.current = timelineOpen;
  }, [timelineOpen]);

  useEffect(() => {
    let active = true;
    loadHighResWorldAtlas().then((ok) => {
      if (active && ok) setHighResReady(true);
    });
    return () => {
      active = false;
    };
  }, []);
  const [isGlobe, setIsGlobe] = useState(true);
  const [isSpinning, setIsSpinning] = useState<boolean>(true);
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [hover, setHover] = useState<HoverState | null>(null);
  const hoverRef = useRef<HoverState | null>(hover);

  useEffect(() => {
    pinGroupModeRef.current = pinGroupMode;
    try {
      window.localStorage.setItem(PIN_GROUP_STORAGE_KEY, pinGroupMode);
    } catch {
      // ignore
    }
  }, [pinGroupMode]);

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  useEffect(() => {
    focusedPaperRef.current = focusedPaper;
  }, [focusedPaper]);

  useEffect(() => {
    hoverRef.current = hover;
  }, [hover]);

  const regions = useMemo(
    () => Array.from(new Set(data.countries.map((c) => c.region))).sort(),
    [data.countries]
  );

  const countryRegionMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of data.countries) m.set(c.country_code, c.region);
    return m;
  }, [data.countries]);

  const activityScores = useMemo(
    () => computeCountryActivityScores(data.countries),
    [data.countries]
  );

  const cityHubs = useMemo(() => buildCityHubs(data), [data]);

  const topCountries = useMemo(
    () =>
      [...data.countries]
        .sort((a, b) => (activityScores.get(b.country_code) ?? 0) - (activityScores.get(a.country_code) ?? 0))
        .slice(0, 10),
    [data.countries, activityScores]
  );

  const choroplethGeo = useMemo(
    () => buildWorldChoroplethGeoJSON(data, choroplethMetric, countryName),
    [data, choroplethMetric, countryName, highResReady]
  );

  const timelineSnapshots = data.timeline?.yearly_snapshots || [];
  const maxTimelineIdx = Math.max(0, timelineSnapshots.length - 1);
  const activeSnap = timelineSnapshots[Math.min(timelineYearIdx, maxTimelineIdx)];
  const activeTimelineYear = activeSnap?.year ?? 2026;
  const activeTimelineEra = useMemo(
    () =>
      data.timeline?.eras?.find((e) => e.id === activeSnap?.era_id) ??
      data.timeline?.eras?.[data.timeline.eras.length - 1],
    [data.timeline?.eras, activeSnap?.era_id]
  );
  const activeYearEvents = useMemo(
    () => (data.timeline?.events || []).filter((ev) => ev.year === activeTimelineYear),
    [data.timeline?.events, activeTimelineYear]
  );

  const activeChoroplethGeo = useMemo(
    () =>
      timelineOpen && activeSnap
        ? buildTimelineChoroplethGeoJSON(data, activeSnap, countryName)
        : choroplethGeo,
    [timelineOpen, activeSnap, data, countryName, choroplethGeo, highResReady]
  );

  const timelineEventsGeo = useMemo<GeoJsonFC>(() => {
    if (!timelineOpen) return EMPTY_FC;
    const features = (data.timeline?.events || [])
      .filter((ev) => ev.year <= activeTimelineYear && Number.isFinite(ev.lat) && Number.isFinite(ev.lng))
      .map((ev) => ({
        type: 'Feature' as const,
        geometry: { type: 'Point' as const, coordinates: [ev.lng, ev.lat] as [number, number] },
        properties: {
          event_id: ev.id,
          year: ev.year,
          country_code: ev.country_code,
          entity_name: ev.entity_name,
          title: isKo ? ev.title_ko : ev.title_en,
          category: ev.category,
          cat_color: TL_CAT_COLOR[ev.category] || '#1D4ED8',
          is_active: ev.year === activeTimelineYear,
          is_landmark: ev.impact === 'landmark',
        },
      }));
    return { type: 'FeatureCollection', features };
  }, [timelineOpen, data.timeline?.events, activeTimelineYear, isKo]);

  // Handle cross-tab launch from HistoryTimelineView
  useEffect(() => {
    if (!timelineLaunch || timelineSnapshots.length === 0) return;
    setTimelineOpen(true);
    const idx = timelineSnapshots.findIndex((s) => s.year >= timelineLaunch.year);
    const targetIdx = idx >= 0 ? idx : maxTimelineIdx;
    setTimelineYearIdx(timelineLaunch.autoPlay && targetIdx >= maxTimelineIdx ? 0 : targetIdx);
    setTimelinePlaying(timelineLaunch.autoPlay);
    setIsSpinning(false);
    setHover(null);
    onClearTimelineLaunch?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timelineLaunch?.nonce]);

  // Playback interval timer
  useEffect(() => {
    if (!timelineOpen || !timelinePlaying) return;
    const ms = timelineSpeed === 2 ? 520 : timelineSpeed === 0.5 ? 1650 : 980;
    const timer = window.setInterval(() => {
      setTimelineYearIdx((prev) => {
        if (prev >= maxTimelineIdx) {
          setTimelinePlaying(false);
          return maxTimelineIdx;
        }
        return prev + 1;
      });
    }, ms);
    return () => window.clearInterval(timer);
  }, [timelineOpen, timelinePlaying, timelineSpeed, maxTimelineIdx]);

  // Optional camera follow during timeline playback
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !timelineOpen || !timelineFollow || activeYearEvents.length === 0) return;
    const target = activeYearEvents.find((e) => e.impact === 'landmark') || activeYearEvents[0];
    map.easeTo({
      center: [target.lng, target.lat],
      zoom: Math.max(map.getZoom(), 3.2),
      duration: 750,
    });
  }, [timelineOpen, timelineFollow, activeTimelineYear, activeYearEvents, mapReady]);

  const cityHubGeo = useMemo<GeoJsonFC>(() => {
    const features = cityHubs
      .filter(() => enabledLayers.city_hub)
      .filter((h) => {
        if (regionFilter === 'ALL') return true;
        return (countryRegionMap.get(h.country_code) || '') === regionFilter;
      })
      .map((h) => ({
        type: 'Feature' as const,
        geometry: { type: 'Point' as const, coordinates: [h.lng, h.lat] as [number, number] },
        properties: {
          layer: 'city_hub',
          id: h.id,
          city: h.city,
          country_code: h.country_code,
          score: h.score,
          robots_count: h.robots_count,
          institutions_count: h.institutions_count,
          opensource_count: h.opensource_count,
          investments_count: h.investments_count,
          stocks_count: h.stocks_count,
          deployments_count: h.deployments_count,
          humanoid_papers: h.humanoid_papers,
          funding_usd_m: h.funding_usd_m,
          top_entities: h.top_entities.join(', '),
        },
      }));
    return { type: 'FeatureCollection', features };
  }, [cityHubs, enabledLayers.city_hub, regionFilter, countryRegionMap]);

  const filteredGeo = useMemo<GeoJsonFC>(() => {
    const coordCount = new Map<string, number>();
    const features = data.allLayersGeo.features
      .filter((f) => {
        const p = f.properties || {};
        const layer = p.layer as LayerKey;
        if (!enabledLayers[layer]) return false;
        if (regionFilter !== 'ALL') {
          const cc = p.country_code || '';
          const reg = p.region || countryRegionMap.get(cc) || '';
          if (reg !== regionFilter) return false;
        }
        if (layer === 'robot_oem' && formFactorFilter !== 'ALL') {
          if (p.form_factor !== formFactorFilter) return false;
        }
        if (layer === 'stock' && stockSectorFilter !== 'ALL') {
          if (p.sector !== stockSectorFilter) return false;
        }
        if (layer === 'institution' && instTypeFilter !== 'ALL') {
          const it = String(p.type || '');
          if (instTypeFilter === 'other') {
            if (it === 'education' || it === 'company' || it === 'facility') return false;
          } else if (it !== instTypeFilter) {
            return false;
          }
        }
        return true;
      })
      .map((f) => {
        const p = f.properties || {};
        const layer = p.layer as LayerKey;
        const localized =
          layer === 'country'
            ? countryName(p.country_code, p.name_en)
            : p.name || p.entity || p.title || p.id;
        const mapLabel =
          layer === 'country' && (locale === 'ar' || locale === 'he' || locale === 'fa')
            ? p.country_code
            : localized;
        let coords: [number, number] = f.geometry.coordinates;
        if (layer === 'stock' || layer === 'deployment') {
          const key = `${layer}:${coords[0].toFixed(4)}:${coords[1].toFixed(4)}`;
          const idx = coordCount.get(key) || 0;
          coordCount.set(key, idx + 1);
          if (idx > 0) {
            const angle = idx * 2.399963229728653;
            const radius = 0.022 * Math.sqrt(idx);
            coords = [
              coords[0] + Math.cos(angle) * radius,
              coords[1] + Math.sin(angle) * radius,
            ];
          }
        }
        return {
          ...f,
          geometry: coords === f.geometry.coordinates ? f.geometry : { ...f.geometry, coordinates: coords },
          properties: {
            ...p,
            localized_name: localized,
            map_label: mapLabel,
            localized_layer: t(LAYER_META[layer]?.labelKey || layer, LAYER_META[layer]?.fallbackLabel || layer),
          },
        };
      });
    return { type: 'FeatureCollection', features };
  }, [data.allLayersGeo, enabledLayers, regionFilter, formFactorFilter, stockSectorFilter, instTypeFilter, countryRegionMap, countryName, locale, t]);

  const countryGroupGeo = useMemo<GeoJsonFC>(() => {
    const countryByCode = new Map(data.countries.map((c) => [c.country_code, c]));
    const buckets = new Map<
      string,
      {
        sumLng: number;
        sumLat: number;
        count: number;
        counts: Record<string, number>;
      }
    >();
    for (const f of filteredGeo.features) {
      const p = f.properties || {};
      const layer = p.layer as LayerKey;
      if (layer === 'country') continue;
      const cc = String(p.country_code || '');
      if (!cc) continue;
      const [lng, lat] = f.geometry.coordinates;
      let b = buckets.get(cc);
      if (!b) {
        b = {
          sumLng: 0,
          sumLat: 0,
          count: 0,
          counts: {
            robot_count: 0,
            stock_count: 0,
            inst_count: 0,
            supply_count: 0,
            oss_count: 0,
            deploy_count: 0,
            inv_count: 0,
            pol_count: 0,
            company_count: 0,
          },
        };
        buckets.set(cc, b);
      }
      b.sumLng += lng;
      b.sumLat += lat;
      b.count += 1;
      const countProp = LAYER_TO_COUNT_PROP[layer];
      if (countProp) b.counts[countProp] += 1;
    }
    const features = [...buckets.entries()]
      .filter(([, b]) => b.count > 0)
      .map(([cc, b]) => {
        const rec = countryByCode.get(cc);
        const lng = rec && Number.isFinite(rec.lng) ? rec.lng : b.sumLng / b.count;
        const lat = rec && Number.isFinite(rec.lat) ? rec.lat : b.sumLat / b.count;
        return {
          type: 'Feature' as const,
          geometry: { type: 'Point' as const, coordinates: [lng, lat] as [number, number] },
          properties: {
            country_code: cc,
            localized_name: countryName(cc, rec?.name_en || cc),
            total_count: b.count,
            lat,
            lng,
            ...b.counts,
          },
        };
      });
    return { type: 'FeatureCollection', features };
  }, [filteredGeo, data.countries, countryName]);

  const focusedInsts = useMemo<InstitutionRecord[]>(() => {
    if (!focusedPaper) return [];
    const byId = new Map(data.institutions.map((i) => [i.openalex_id, i]));
    return focusedPaper.institution_ids
      .map((id) => byId.get(id))
      .filter((x): x is InstitutionRecord => Boolean(x));
  }, [focusedPaper, data.institutions]);

  const collabGeo = useMemo(() => {
    const features: any[] = [];
    if (focusedInsts.length >= 2) {
      const pairs: [InstitutionRecord, InstitutionRecord][] = [];
      if (focusedInsts.length <= 5) {
        for (let i = 0; i < focusedInsts.length; i++) {
          for (let j = i + 1; j < focusedInsts.length; j++) {
            pairs.push([focusedInsts[i], focusedInsts[j]]);
          }
        }
      } else {
        for (let i = 1; i < Math.min(focusedInsts.length, 16); i++) {
          pairs.push([focusedInsts[0], focusedInsts[i]]);
        }
      }
      for (const [a, b] of pairs) {
        features.push({
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: interpolateGreatCircle([a.lng, a.lat], [b.lng, b.lat]),
          },
          properties: { kind: 'arc' },
        });
      }
    }
    for (const inst of focusedInsts) {
      features.push({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [inst.lng, inst.lat] },
        properties: {
          kind: 'node',
          openalex_id: inst.openalex_id,
          name: inst.name,
          org_type: inst.type,
          city: inst.city,
          country_code: inst.country_code,
        },
      });
    }
    return { type: 'FeatureCollection', features };
  }, [focusedInsts]);

  const layerCounts = useMemo(() => {
    const counts: Record<LayerKey, number> = {
      country: 0,
      city_hub: cityHubs.length,
      robot_oem: 0,
      deployment: 0,
      stock: 0,
      supply_chain: 0,
      institution: 0,
      opensource: 0,
      investment: 0,
      policy: 0,
      company: 0,
    };
    for (const f of data.allLayersGeo.features) {
      const l = f.properties?.layer as LayerKey;
      if (l in counts) counts[l] += 1;
    }
    return counts;
  }, [data.allLayersGeo, cityHubs.length]);

  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: { layer: LayerKey; id: string; label: string; sub: string; lat: number; lng: number; cc: string }[] = [];
    for (const h of cityHubs) {
      if (h.city.toLowerCase().includes(q) || countryName(h.country_code).toLowerCase().includes(q)) {
        hits.push({
          layer: 'city_hub',
          id: h.id,
          label: h.city,
          sub: `${t('city_hub', 'City hub')} · ${countryName(h.country_code)}`,
          lat: h.lat,
          lng: h.lng,
          cc: h.country_code,
        });
      }
      if (hits.length >= 4) break;
    }
    for (const f of data.allLayersGeo.features) {
      const p = f.properties || {};
      const layer = p.layer as LayerKey;
      const localized = layer === 'country' ? countryName(p.country_code, p.name_en) : p.name || p.entity || p.title || '';
      const rawEn = p.name_en || p.name || p.entity || p.title || '';
      const extraText =
        layer === 'stock'
          ? `${p.ticker || ''} ${p.exchange || ''} ${p.company || ''} ${p.humanoid_role || ''}`
          : layer === 'deployment'
            ? `${p.customer || ''} ${p.site_name || ''} ${p.robot_name || ''}`
            : layer === 'company'
              ? `${p.ticker || ''} ${(p.flagship_robots || []).join(' ')}`
              : '';
      const sub =
        layer === 'stock'
          ? `${p.ticker || ''} · ${p.exchange || ''} · ${countryName(p.country_code || '')}`
          : `${p.company || p.org || p.city || p.region || ''} ${countryName(p.country_code || '')}`.trim();
      if (
        localized.toLowerCase().includes(q) ||
        rawEn.toLowerCase().includes(q) ||
        extraText.toLowerCase().includes(q) ||
        sub.toLowerCase().includes(q)
      ) {
        hits.push({
          layer,
          id: featureId(p),
          label: localized,
          sub,
          lng: f.geometry.coordinates[0],
          lat: f.geometry.coordinates[1],
          cc: p.country_code || '',
        });
      }
      if (hits.length >= 16) break;
    }
    return hits;
  }, [searchQuery, cityHubs, data.allLayersGeo, countryName, t]);

  const attachLayers = (
    map: maplibregl.Map,
    polyGeo: any,
    hubGeo: GeoJsonFC,
    pinGeo: GeoJsonFC,
    countryGrpGeo: GeoJsonFC,
    currentTheme: 'dark' | 'light',
    currentMetric: ChoroplethMetric,
    currentGroupMode: PinGroupMode,
    currentTimelineOpen: boolean
  ) => {
    const beforeId = choroplethBeforeLayerId(map);
    const ramp = getRampPalette(currentMetric, currentTheme);

    const cRobot = currentTheme === 'dark' ? '#FB923C' : '#C2410C';
    const cSupply = currentTheme === 'dark' ? '#4ADE80' : '#15803D';
    const cInst = currentTheme === 'dark' ? '#2DD4BF' : '#0F766E';
    const cOs = currentTheme === 'dark' ? '#FBBF24' : '#B45309';
    const cInv = currentTheme === 'dark' ? '#FB7185' : '#BE123C';
    const cPol = currentTheme === 'dark' ? '#818CF8' : '#4338CA';
    const cStockPos = currentTheme === 'dark' ? '#34D399' : '#059669';
    const cStockNeg = currentTheme === 'dark' ? '#FB7185' : '#E11D48';
    const cDeploy = currentTheme === 'dark' ? '#C084FC' : '#9333EA';
    const cCompany = currentTheme === 'dark' ? '#38BDF8' : '#0284C7';
    const cHub = currentTheme === 'dark' ? '#60A5FA' : '#1967D2';
    const stroke = currentTheme === 'dark' ? '#11151C' : '#FFFFFF';
    const textInk = currentTheme === 'dark' ? '#E8EDF5' : '#11161F';

    // 1. World Choropleth Polygons (Google Trends style)
    if (!map.getSource('world-choropleth')) {
      map.addSource('world-choropleth', { type: 'geojson', data: polyGeo });

      map.addLayer(
        {
          id: 'choropleth-fill',
          type: 'fill',
          source: 'world-choropleth',
          paint: {
            'fill-color': buildFillExpression(currentMetric, currentTheme) as any,
            'fill-opacity': [
              'interpolate',
              ['linear'],
              ['zoom'],
              5.5,
              [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                0.9,
                ['get', 'has_data'],
                0.76,
                0.4,
              ],
              7.2,
              [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                0.38,
                ['get', 'has_data'],
                0.28,
                0.12,
              ],
              8.3,
              0,
            ],
          },
        },
        beforeId
      );

      map.addLayer(
        {
          id: 'choropleth-outline',
          type: 'line',
          source: 'world-choropleth',
          paint: {
            'line-color': [
              'case',
              ['boolean', ['feature-state', 'hover'], false],
              ramp.hoverStroke,
              ramp.stroke,
            ],
            'line-width': [
              'case',
              ['boolean', ['feature-state', 'hover'], false],
              1.6,
              0.6,
            ],
            'line-opacity': [
              'interpolate',
              ['linear'],
              ['zoom'],
              4.5,
              ['case', ['boolean', ['feature-state', 'hover'], false], 0.95, 0.8],
              6.4,
              ['case', ['boolean', ['feature-state', 'hover'], false], 0.45, 0.25],
              7.2,
              0,
            ],
          },
        },
        beforeId
      );
    }

    // 2. Active City Hubs (concentric subtle pulse rings)
    if (!map.getSource('city-hubs')) {
      map.addSource('city-hubs', {
        type: 'geojson',
        data: (!currentTimelineOpen && currentGroupMode === 'none' ? hubGeo : EMPTY_FC) as any,
      });

      map.addLayer({
        id: 'city-hub-ring',
        type: 'circle',
        source: 'city-hubs',
        paint: {
          'circle-color': cHub,
          'circle-opacity': currentTheme === 'dark' ? 0.2 : 0.14,
          'circle-stroke-color': cHub,
          'circle-stroke-opacity': currentTheme === 'dark' ? 0.65 : 0.45,
          'circle-stroke-width': 1.2,
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'score'], 20],
            10,
            9,
            50,
            15,
            100,
            23,
          ],
        },
      });

      map.addLayer({
        id: 'city-hub-core',
        type: 'circle',
        source: 'city-hubs',
        paint: {
          'circle-color': cHub,
          'circle-opacity': 0.9,
          'circle-stroke-color': stroke,
          'circle-stroke-width': 1.5,
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'score'], 20],
            10,
            4,
            50,
            6,
            100,
            8.5,
          ],
        },
      });
    }

    // 3. Individual Entity Pins
    if (!map.getSource('humanoid-data')) {
      map.addSource('humanoid-data', {
        type: 'geojson',
        data: (!currentTimelineOpen && currentGroupMode === 'none' ? pinGeo : EMPTY_FC) as any,
      });

      map.addLayer({
        id: 'stock-halo',
        type: 'circle',
        source: 'humanoid-data',
        filter: ['==', ['get', 'layer'], 'stock'],
        paint: {
          'circle-color': [
            'case',
            ['<', ['to-number', ['coalesce', ['get', 'return_1y_pct'], 0]], 0],
            cStockNeg,
            cStockPos,
          ],
          'circle-opacity': 0.24,
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 1, 7, 5, 11, 9, 14],
        },
      });

      map.addLayer({
        id: 'layer-points',
        type: 'circle',
        source: 'humanoid-data',
        paint: {
          'circle-color': [
            'match',
            ['get', 'layer'],
            'country',
            cHub,
            'robot_oem',
            cRobot,
            'deployment',
            cDeploy,
            'stock',
            [
              'case',
              ['<', ['to-number', ['coalesce', ['get', 'return_1y_pct'], 0]], 0],
              cStockNeg,
              cStockPos,
            ],
            'supply_chain',
            cSupply,
            'institution',
            cInst,
            'opensource',
            cOs,
            'investment',
            cInv,
            'policy',
            cPol,
            'company',
            cCompany,
            '#64748b',
          ],
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            1,
            [
              'match',
              ['get', 'layer'],
              'country', 4.5,
              'deployment', 4.2,
              'stock', 3.8,
              'investment', 3.4,
              'robot_oem', 3.4,
              'company', 3.2,
              'supply_chain', 2.8,
              'institution', 2.4,
              'opensource', 2.2,
              'policy', 2.8,
              2.5,
            ],
            5,
            [
              'match',
              ['get', 'layer'],
              'country', 6.5,
              'deployment', 7,
              'stock', 6.8,
              'investment', 6.2,
              'robot_oem', 6,
              'company', 5.8,
              'supply_chain', 5.4,
              'institution', 4.8,
              'opensource', 4.4,
              'policy', 5,
              4.8,
            ],
            9,
            [
              'match',
              ['get', 'layer'],
              'country', 8,
              'deployment', 8.5,
              'stock', 8.2,
              'investment', 8,
              'robot_oem', 7.5,
              'company', 7.2,
              'supply_chain', 7,
              'institution', 6.4,
              'opensource', 6,
              'policy', 6.5,
              6,
            ],
          ],
          'circle-opacity': 0.92,
          'circle-stroke-width': 1.2,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'stock-ticker-labels',
        type: 'symbol',
        source: 'humanoid-data',
        minzoom: 3.6,
        filter: ['==', ['get', 'layer'], 'stock'],
        layout: {
          'text-field': ['get', 'ticker'],
          'text-size': 10,
          'text-offset': [0, 1.25],
          'text-anchor': 'top',
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': textInk,
          'text-halo-color': stroke,
          'text-halo-width': 1.4,
        },
      });

      map.addLayer({
        id: 'layer-country-labels',
        type: 'symbol',
        source: 'humanoid-data',
        filter: ['==', ['get', 'layer'], 'country'],
        layout: {
          'text-field': ['coalesce', ['get', 'map_label'], ['get', 'country_code']],
          'text-size': 11,
          'text-offset': [0, 1.3],
          'text-anchor': 'top',
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': textInk,
          'text-halo-color': stroke,
          'text-halo-width': 1.4,
        },
      });
    }

    // 3b. Native Clustered Pins Source & Layers
    if (!map.getSource('humanoid-clustered')) {
      map.addSource('humanoid-clustered', {
        type: 'geojson',
        data: (!currentTimelineOpen && currentGroupMode === 'cluster' ? pinGeo : EMPTY_FC) as any,
        cluster: true,
        clusterMaxZoom: 9,
        clusterRadius: 46,
        clusterProperties: {
          robot_count: ['+', ['case', ['==', ['get', 'layer'], 'robot_oem'], 1, 0]],
          stock_count: ['+', ['case', ['==', ['get', 'layer'], 'stock'], 1, 0]],
          inst_count: ['+', ['case', ['==', ['get', 'layer'], 'institution'], 1, 0]],
          supply_count: ['+', ['case', ['==', ['get', 'layer'], 'supply_chain'], 1, 0]],
          oss_count: ['+', ['case', ['==', ['get', 'layer'], 'opensource'], 1, 0]],
          deploy_count: ['+', ['case', ['==', ['get', 'layer'], 'deployment'], 1, 0]],
          inv_count: ['+', ['case', ['==', ['get', 'layer'], 'investment'], 1, 0]],
          pol_count: ['+', ['case', ['==', ['get', 'layer'], 'policy'], 1, 0]],
          company_count: ['+', ['case', ['==', ['get', 'layer'], 'company'], 1, 0]],
        },
      });

      map.addLayer({
        id: 'cluster-halo',
        type: 'circle',
        source: 'humanoid-clustered',
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': [
            'step',
            ['get', 'point_count'],
            '#2563EB',
            10, '#0F766E',
            30, '#C2410C',
            80, '#BE123C',
          ],
          'circle-opacity': currentTheme === 'dark' ? 0.24 : 0.16,
          'circle-radius': [
            'step',
            ['get', 'point_count'],
            20,
            10, 25,
            30, 30,
            80, 35,
          ],
        },
      });

      map.addLayer({
        id: 'cluster-circles',
        type: 'circle',
        source: 'humanoid-clustered',
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': [
            'step',
            ['get', 'point_count'],
            '#2563EB',
            10, '#0F766E',
            30, '#C2410C',
            80, '#BE123C',
          ],
          'circle-radius': [
            'step',
            ['get', 'point_count'],
            14,
            10, 18,
            30, 22,
            80, 26,
          ],
          'circle-stroke-width': 1.8,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: 'humanoid-clustered',
        filter: ['has', 'point_count'],
        layout: {
          'text-field': ['get', 'point_count_abbreviated'],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 12,
          'text-allow-overlap': true,
        },
        paint: {
          'text-color': '#FFFFFF',
        },
      });

      map.addLayer({
        id: 'clustered-stock-halo',
        type: 'circle',
        source: 'humanoid-clustered',
        filter: ['all', ['!', ['has', 'point_count']], ['==', ['get', 'layer'], 'stock']],
        paint: {
          'circle-color': [
            'case',
            ['<', ['to-number', ['coalesce', ['get', 'return_1y_pct'], 0]], 0],
            cStockNeg,
            cStockPos,
          ],
          'circle-opacity': 0.24,
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 1, 7, 5, 11, 9, 14],
        },
      });

      map.addLayer({
        id: 'clustered-unclustered-points',
        type: 'circle',
        source: 'humanoid-clustered',
        filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-color': [
            'match',
            ['get', 'layer'],
            'country', cHub,
            'robot_oem', cRobot,
            'deployment', cDeploy,
            'stock', [
              'case',
              ['<', ['to-number', ['coalesce', ['get', 'return_1y_pct'], 0]], 0],
              cStockNeg,
              cStockPos,
            ],
            'supply_chain', cSupply,
            'institution', cInst,
            'opensource', cOs,
            'investment', cInv,
            'policy', cPol,
            'company', cCompany,
            '#64748b',
          ],
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            1,
            [
              'match',
              ['get', 'layer'],
              'country', 4.5,
              'deployment', 4.2,
              'stock', 3.8,
              'investment', 3.4,
              'robot_oem', 3.4,
              'company', 3.2,
              'supply_chain', 2.8,
              'institution', 2.4,
              'opensource', 2.2,
              'policy', 2.8,
              2.5,
            ],
            5,
            [
              'match',
              ['get', 'layer'],
              'country', 6.5,
              'deployment', 7,
              'stock', 6.8,
              'investment', 6.2,
              'robot_oem', 6,
              'company', 5.8,
              'supply_chain', 5.4,
              'institution', 4.8,
              'opensource', 4.4,
              'policy', 5,
              4.8,
            ],
            9,
            [
              'match',
              ['get', 'layer'],
              'country', 8,
              'deployment', 8.5,
              'stock', 8.2,
              'investment', 8,
              'robot_oem', 7.5,
              'company', 7.2,
              'supply_chain', 7,
              'institution', 6.4,
              'opensource', 6,
              'policy', 6.5,
              6,
            ],
          ],
          'circle-opacity': 0.92,
          'circle-stroke-width': 1.2,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'clustered-stock-labels',
        type: 'symbol',
        source: 'humanoid-clustered',
        minzoom: 3.6,
        filter: ['all', ['!', ['has', 'point_count']], ['==', ['get', 'layer'], 'stock']],
        layout: {
          'text-field': ['get', 'ticker'],
          'text-size': 10,
          'text-offset': [0, 1.25],
          'text-anchor': 'top',
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': textInk,
          'text-halo-color': stroke,
          'text-halo-width': 1.4,
        },
      });
    }

    // 3c. Country-Level Rollup Bubbles Source & Layers
    if (!map.getSource('humanoid-country-groups')) {
      map.addSource('humanoid-country-groups', {
        type: 'geojson',
        data: (!currentTimelineOpen && currentGroupMode === 'country' ? countryGrpGeo : EMPTY_FC) as any,
      });

      map.addLayer({
        id: 'country-group-halo',
        type: 'circle',
        source: 'humanoid-country-groups',
        paint: {
          'circle-color': [
            'step',
            ['get', 'total_count'],
            '#1D4ED8',
            10, '#0F766E',
            30, '#C2410C',
            80, '#BE123C',
          ],
          'circle-opacity': currentTheme === 'dark' ? 0.24 : 0.16,
          'circle-radius': [
            'step',
            ['get', 'total_count'],
            20,
            10, 25,
            30, 30,
            80, 35,
          ],
        },
      });

      map.addLayer({
        id: 'country-group-bubbles',
        type: 'circle',
        source: 'humanoid-country-groups',
        paint: {
          'circle-color': [
            'step',
            ['get', 'total_count'],
            '#1D4ED8',
            10, '#0F766E',
            30, '#C2410C',
            80, '#BE123C',
          ],
          'circle-radius': [
            'step',
            ['get', 'total_count'],
            14,
            10, 18,
            30, 22,
            80, 26,
          ],
          'circle-stroke-width': 1.8,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'country-group-count',
        type: 'symbol',
        source: 'humanoid-country-groups',
        layout: {
          'text-field': ['to-string', ['get', 'total_count']],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 12,
          'text-allow-overlap': true,
        },
        paint: {
          'text-color': '#FFFFFF',
        },
      });

      map.addLayer({
        id: 'country-group-label',
        type: 'symbol',
        source: 'humanoid-country-groups',
        minzoom: 2.3,
        layout: {
          'text-field': ['get', 'localized_name'],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 11,
          'text-offset': [0, 2.05],
          'text-anchor': 'top',
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': textInk,
          'text-halo-color': stroke,
          'text-halo-width': 1.6,
        },
      });
    }

    // 3d. Historical Timeline Playback Source & Layers
    if (!map.getSource('timeline-events')) {
      map.addSource('timeline-events', {
        type: 'geojson',
        data: (currentTimelineOpen ? timelineEventsGeo : EMPTY_FC) as any,
      });

      map.addLayer({
        id: 'timeline-past-dots',
        type: 'circle',
        source: 'timeline-events',
        filter: ['!', ['get', 'is_active']],
        paint: {
          'circle-color': ['get', 'cat_color'],
          'circle-opacity': 0.55,
          'circle-radius': ['case', ['get', 'is_landmark'], 5.2, 3.8],
          'circle-stroke-width': 1,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'timeline-active-halo',
        type: 'circle',
        source: 'timeline-events',
        filter: ['==', ['get', 'is_active'], true],
        paint: {
          'circle-color': ['get', 'cat_color'],
          'circle-opacity': 0.28,
          'circle-radius': ['case', ['get', 'is_landmark'], 18, 14],
        },
      });

      map.addLayer({
        id: 'timeline-active-pins',
        type: 'circle',
        source: 'timeline-events',
        filter: ['==', ['get', 'is_active'], true],
        paint: {
          'circle-color': ['get', 'cat_color'],
          'circle-opacity': 0.96,
          'circle-radius': ['case', ['get', 'is_landmark'], 9, 7],
          'circle-stroke-width': 2,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'timeline-active-labels',
        type: 'symbol',
        source: 'timeline-events',
        filter: ['all', ['==', ['get', 'is_active'], true], ['==', ['get', 'is_landmark'], true]],
        layout: {
          'text-field': ['get', 'entity_name'],
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-size': 11,
          'text-offset': [0, 1.35],
          'text-anchor': 'top',
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': textInk,
          'text-halo-color': stroke,
          'text-halo-width': 1.5,
        },
      });
    }

    // 4. Focused Paper Co-Author Collaboration Arcs & Highlighted Nodes
    if (!map.getSource('paper-collab')) {
      map.addSource('paper-collab', { type: 'geojson', data: collabGeo as any });

      map.addLayer({
        id: 'paper-collab-arcs',
        type: 'line',
        source: 'paper-collab',
        filter: ['==', ['get', 'kind'], 'arc'],
        paint: {
          'line-color': currentTheme === 'dark' ? '#38BDF8' : '#1D4ED8',
          'line-width': 2.4,
          'line-opacity': 0.85,
          'line-dasharray': [2, 1.5],
        },
      });

      map.addLayer({
        id: 'paper-collab-halo',
        type: 'circle',
        source: 'paper-collab',
        filter: ['==', ['get', 'kind'], 'node'],
        paint: {
          'circle-color': [
            'match',
            ['get', 'org_type'],
            'company', currentTheme === 'dark' ? '#FB923C' : '#C2410C',
            currentTheme === 'dark' ? '#2DD4BF' : '#0F766E',
          ],
          'circle-opacity': 0.25,
          'circle-radius': 16,
        },
      });

      map.addLayer({
        id: 'paper-collab-pins',
        type: 'circle',
        source: 'paper-collab',
        filter: ['==', ['get', 'kind'], 'node'],
        paint: {
          'circle-color': [
            'match',
            ['get', 'org_type'],
            'company', currentTheme === 'dark' ? '#FB923C' : '#C2410C',
            currentTheme === 'dark' ? '#2DD4BF' : '#0F766E',
          ],
          'circle-radius': 8,
          'circle-stroke-width': 2.2,
          'circle-stroke-color': stroke,
        },
      });

      map.addLayer({
        id: 'paper-collab-labels',
        type: 'symbol',
        source: 'paper-collab',
        filter: ['==', ['get', 'kind'], 'node'],
        layout: {
          'text-field': ['get', 'name'],
          'text-size': 11,
          'text-offset': [0, 1.35],
          'text-anchor': 'top',
          'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
          'text-allow-overlap': true,
        },
        paint: {
          'text-color': textInk,
          'text-halo-color': stroke,
          'text-halo-width': 1.6,
        },
      });
    }
  };

  // Initialize MapLibre once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: theme === 'dark' ? DARK_STYLE : LIGHT_STYLE,
      center: [42, 26],
      zoom: 1.7,
      minZoom: 0.7,
      maxZoom: 12,
      dragRotate: true,
      touchPitch: true,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'bottom-right');

    const markActivity = () => {
      lastUserActivityRef.current = performance.now();
    };
    const onPointerDown = () => {
      isPointerDownRef.current = true;
      lastUserActivityRef.current = performance.now();
    };
    const onPointerUp = () => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;
      lastUserActivityRef.current = performance.now();
    };

    map.on('mousedown', onPointerDown);
    map.on('touchstart', onPointerDown);
    map.on('wheel', markActivity);
    map.on('dragstart', markActivity);
    map.on('zoomstart', markActivity);
    map.on('pitchstart', markActivity);
    map.on('rotatestart', markActivity);
    map.on('click', markActivity);
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);
    window.addEventListener('touchcancel', onPointerUp);

    map.on('load', () => {
      applyProjectionAndSky(map, true, theme);
      attachLayers(
        map,
        activeChoroplethGeo,
        cityHubGeo,
        filteredGeo,
        countryGroupGeo,
        theme,
        choroplethMetric,
        pinGroupModeRef.current,
        timelineOpenRef.current
      );
      lastUserActivityRef.current = 0;
      setMapReady(true);
    });
    mapRef.current = map;
    const stageEl = stageRef.current;
    let rafId = 0;
    const ro = stageEl
      ? new ResizeObserver(() => {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => map.resize());
        })
      : null;
    if (stageEl && ro) ro.observe(stageEl);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchend', onPointerUp);
      window.removeEventListener('touchcancel', onPointerUp);
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close mobile filter rail on Escape
  useEffect(() => {
    if (!mobileRailOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileRailOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileRailOpen]);

  // Theme switch rebuilds style & reattaches layers
  const prevThemeRef = useRef(theme);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    setMapReady(false);
    map.setStyle(theme === 'dark' ? DARK_STYLE : LIGHT_STYLE);
    map.once('style.load', () => {
      applyProjectionAndSky(map, isGlobe, theme);
      attachLayers(
        map,
        activeChoroplethGeo,
        cityHubGeo,
        filteredGeo,
        countryGroupGeo,
        theme,
        choroplethMetric,
        pinGroupModeRef.current,
        timelineOpenRef.current
      );
      setMapReady(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  // Keep GeoJSON sources and choropleth ramp reactive
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const polySrc = map.getSource('world-choropleth') as maplibregl.GeoJSONSource | undefined;
    if (polySrc) {
      polySrc.setData(activeChoroplethGeo as any);
      const ramp = getRampPalette(timelineOpen ? 'activity' : choroplethMetric, theme);
      map.setPaintProperty('choropleth-fill', 'fill-color', buildFillExpression(timelineOpen ? 'activity' : choroplethMetric, theme) as any);
      map.setPaintProperty('choropleth-outline', 'line-color', [
        'case',
        ['boolean', ['feature-state', 'hover'], false],
        ramp.hoverStroke,
        ramp.stroke,
      ] as any);
    }
    const hubSrc = map.getSource('city-hubs') as maplibregl.GeoJSONSource | undefined;
    if (hubSrc) hubSrc.setData((!timelineOpen && pinGroupMode === 'none' ? cityHubGeo : EMPTY_FC) as any);
    const pinSrc = map.getSource('humanoid-data') as maplibregl.GeoJSONSource | undefined;
    if (pinSrc) pinSrc.setData((!timelineOpen && pinGroupMode === 'none' ? filteredGeo : EMPTY_FC) as any);
    const clusterSrc = map.getSource('humanoid-clustered') as maplibregl.GeoJSONSource | undefined;
    if (clusterSrc) clusterSrc.setData((!timelineOpen && pinGroupMode === 'cluster' ? filteredGeo : EMPTY_FC) as any);
    const countryGrpSrc = map.getSource('humanoid-country-groups') as maplibregl.GeoJSONSource | undefined;
    if (countryGrpSrc) countryGrpSrc.setData((!timelineOpen && pinGroupMode === 'country' ? countryGroupGeo : EMPTY_FC) as any);
    const timelineSrc = map.getSource('timeline-events') as maplibregl.GeoJSONSource | undefined;
    if (timelineSrc) timelineSrc.setData((timelineOpen ? timelineEventsGeo : EMPTY_FC) as any);
    const collabSrc = map.getSource('paper-collab') as maplibregl.GeoJSONSource | undefined;
    if (collabSrc) collabSrc.setData(collabGeo as any);
  }, [activeChoroplethGeo, cityHubGeo, filteredGeo, countryGroupGeo, timelineEventsGeo, collabGeo, choroplethMetric, pinGroupMode, timelineOpen, theme, mapReady, locale]);

  useEffect(() => {
    setHover(null);
  }, [pinGroupMode]);

  // Fit globe camera to focused paper's co-author institutions
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || focusedInsts.length === 0) return;
    setEnabledLayers((prev) => (prev.institution ? prev : { ...prev, institution: true }));
    if (focusedInsts.length === 1) {
      map.flyTo({ center: [focusedInsts[0].lng, focusedInsts[0].lat], zoom: 4.5, speed: 1.2, essential: true });
      return;
    }
    const lngs = focusedInsts.map((i) => i.lng);
    const lats = focusedInsts.map((i) => i.lat);
    const spanLng = Math.max(...lngs) - Math.min(...lngs);
    const spanLat = Math.max(...lats) - Math.min(...lats);
    if (spanLng < 1 && spanLat < 1) {
      map.flyTo({ center: [focusedInsts[0].lng, focusedInsts[0].lat], zoom: 5, speed: 1.2, essential: true });
    } else if (spanLng > 180) {
      // Trans-Pacific collaboration: zoom out cleanly centered on average
      map.flyTo({ center: [180, (Math.min(...lats) + Math.max(...lats)) / 2], zoom: 1.45, speed: 1.1, essential: true });
    } else {
      map.fitBounds(
        [
          [Math.min(...lngs), Math.min(...lats)],
          [Math.max(...lngs), Math.max(...lats)],
        ],
        { padding: { top: 140, bottom: 90, left: 70, right: 70 }, maxZoom: 5.5, duration: 900 }
      );
    }
  }, [focusedInsts, mapReady]);

  // Attach unified hover & click handlers referencing fresh closures
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const clearCountryHover = () => {
      if (hoveredCountryIdRef.current !== null && map.getSource('world-choropleth')) {
        map.setFeatureState(
          { source: 'world-choropleth', id: hoveredCountryIdRef.current },
          { hover: false }
        );
        hoveredCountryIdRef.current = null;
      }
    };

    const querySafe = (pt: maplibregl.Point, ids: string[]) => {
      const existing = ids.filter((id) => Boolean(map.getLayer(id)));
      return existing.length > 0 ? map.queryRenderedFeatures(pt, { layers: existing }) : [];
    };

    const extractBreakdown = (props: Record<string, any>) =>
      GROUP_BREAKDOWN_META.map(({ prop, layer }) => ({
        label: t(LAYER_META[layer]?.labelKey || layer, LAYER_META[layer]?.fallbackLabel || layer),
        count: Number(props[prop] || 0),
        color: LAYER_META[layer]?.color || '#64748B',
      }))
        .filter((item) => item.count > 0)
        .sort((a, b) => b.count - a.count);

    const handleMove = (e: maplibregl.MapMouseEvent) => {
      // Priority 00: Historical Timeline event pins
      const tlHits = querySafe(e.point, ['timeline-active-pins', 'timeline-past-dots']);
      if (tlHits.length > 0) {
        const eid = String(tlHits[0].properties?.event_id || '');
        const ev = (data.timeline?.events || []).find((x) => x.id === eid);
        if (ev) {
          clearCountryHover();
          map.getCanvas().style.cursor = 'pointer';
          setHover({ kind: 'timeline_event', x: e.point.x, y: e.point.y, ev });
          return;
        }
      }

      // Priority 0a: Country-level rollup bubbles
      const countryGrpHits = querySafe(e.point, ['country-group-bubbles']);
      if (countryGrpHits.length > 0) {
        clearCountryHover();
        map.getCanvas().style.cursor = 'pointer';
        const p = (countryGrpHits[0].properties || {}) as Record<string, any>;
        setHover({
          kind: 'country_group',
          x: e.point.x,
          y: e.point.y,
          cc: String(p.country_code || ''),
          name: String(p.localized_name || p.country_code || ''),
          count: Number(p.total_count || 0),
          breakdown: extractBreakdown(p),
        });
        return;
      }

      // Priority 0b: Cluster bubbles
      const clusterHits = querySafe(e.point, ['cluster-circles']);
      if (clusterHits.length > 0) {
        clearCountryHover();
        map.getCanvas().style.cursor = 'pointer';
        const p = (clusterHits[0].properties || {}) as Record<string, any>;
        setHover({
          kind: 'cluster',
          x: e.point.x,
          y: e.point.y,
          count: Number(p.point_count || 0),
          breakdown: extractBreakdown(p),
        });
        return;
      }

      // Priority 1: Individual entity pins
      const pinHits = querySafe(e.point, ['layer-points', 'clustered-unclustered-points']);
      if (pinHits.length > 0) {
        clearCountryHover();
        map.getCanvas().style.cursor = 'pointer';
        const p = (pinHits[0].properties || {}) as Record<string, any>;
        const layer = (p.layer as LayerKey) || 'robot_oem';
        let detail = '';
        let imageUrl: string | undefined;
        let stock: StockRecord | undefined;
        let deployment: DeploymentRecord | undefined;
        let color = LAYER_META[layer]?.color || '#1D4ED8';
        if (layer === 'robot_oem') {
          const parts = [p.company, p.dof ? `${p.dof} ${t('dof', 'DOF')}` : '', p.estimated_price_usd || ''].filter(Boolean);
          detail = parts.join(' · ');
          const matchedRobot = data.robots.find((r) => r.id === featureId(p));
          imageUrl = p.image_url || matchedRobot?.image_url || undefined;
        } else if (layer === 'stock') {
          stock = data.stocks.find((s) => s.id === featureId(p));
          if (stock) {
            color = (stock.return_1y_pct ?? 0) < 0 ? '#E11D48' : '#059669';
            detail = stock.humanoid_role;
          }
        } else if (layer === 'deployment') {
          deployment = data.deployments.find((d) => d.id === featureId(p));
          if (deployment) {
            detail = deployment.verified_metrics;
          }
        } else if (layer === 'company') {
          const parts = [
            p.stage ? stageLabel(String(p.stage)) : '',
            p.ticker ? String(p.ticker) : '',
            typeof p.tracked_funding_usd_m === 'number' ? formatUSD(p.tracked_funding_usd_m) : '',
          ].filter(Boolean);
          detail = parts.join(' · ');
        } else if (layer === 'supply_chain') {
          detail = `${p.tier || ''} · ${String(p.category || '').replaceAll('_', ' ')}`;
        } else if (layer === 'institution') {
          detail = `${formatNumber(p.humanoid_works_2020_2026 || 0)} ${t('humanoid_papers', 'Humanoid papers')}`;
        } else if (layer === 'investment') {
          detail = `${p.round_type || ''} · ${formatUSD(typeof p.amount_usd_m === 'number' ? p.amount_usd_m : null)}`;
        } else if (layer === 'opensource') {
          detail = `${p.org || ''} · ${p.license || ''}`;
        } else if (layer === 'policy') {
          detail = `${p.year || ''} · ${p.status || ''}`;
        }
        setHover({
          kind: 'pin',
          x: e.point.x,
          y: e.point.y,
          title: p.localized_name || p.name || p.title || '',
          sub: `${p.localized_layer || layer}${p.city ? ` · ${p.city}` : ''}`,
          detail,
          color,
          imageUrl,
          countryCode: p.country_code || '',
          stock,
          deployment,
        });
        return;
      }

      // Priority 2: Active City Hubs
      const hubHits = querySafe(e.point, ['city-hub-core', 'city-hub-ring']);
      if (hubHits.length > 0) {
        clearCountryHover();
        map.getCanvas().style.cursor = 'pointer';
        const id = hubHits[0].properties?.id;
        const hub = cityHubs.find((h) => h.id === id);
        if (hub) {
          setHover({ kind: 'city', x: e.point.x, y: e.point.y, hub });
          return;
        }
      }

      // Priority 3: Country Choropleth Polygon (dissolved at metro zoom >= 8)
      const polyHits = map.getZoom() < 8 ? querySafe(e.point, ['choropleth-fill']) : [];
      if (polyHits.length > 0) {
        const hit = polyHits[0];
        const p = (hit.properties || {}) as Record<string, any>;
        const fid = hit.id ?? null;
        if (hoveredCountryIdRef.current !== fid) {
          clearCountryHover();
          if (fid !== null) {
            hoveredCountryIdRef.current = fid;
            map.setFeatureState({ source: 'world-choropleth', id: fid }, { hover: true });
          }
        }
        map.getCanvas().style.cursor = p.has_data ? 'pointer' : 'default';
        setHover({
          kind: 'country',
          x: e.point.x,
          y: e.point.y,
          name: p.localized_name || p.country_code || '',
          cc: p.country_code || '',
          hasData: Boolean(p.has_data),
          score: Number(p.activity_index || 0),
          metricVal: Number(p.metric_value || 0),
          papers: Number(p.humanoid_papers || 0),
          robots: Number(p.tracked_robots_count || 0),
          insts: Number(p.mapped_institutions_count || 0),
          funding: Number(p.tracked_funding_usd_m || 0),
          stocksCount: Number(p.stocks_count || 0),
          stocksAvg1y:
            p.stocks_avg_1y_pct !== null && p.stocks_avg_1y_pct !== undefined && p.stocks_avg_1y_pct !== ''
              ? Number(p.stocks_avg_1y_pct)
              : null,
          sampleTickers: p.sample_tickers || '',
          deploymentsCount: Number(p.deployments_count || 0),
          sampleRobots: p.sample_robots || '',
        });
        return;
      }

      clearCountryHover();
      map.getCanvas().style.cursor = '';
      setHover(null);
    };

    const handleLeave = () => {
      clearCountryHover();
      setHover(null);
    };

    const handleClick = (e: maplibregl.MapMouseEvent) => {
      const tlHits = querySafe(e.point, ['timeline-active-pins', 'timeline-past-dots']);
      if (tlHits.length > 0) {
        const eid = String(tlHits[0].properties?.event_id || '');
        const ev = (data.timeline?.events || []).find((x) => x.id === eid);
        if (ev) {
          clearCountryHover();
          setHover(null);
          onSelect({
            layer: 'country',
            id: ev.country_code,
            lat: ev.lat,
            lng: ev.lng,
            country_code: ev.country_code,
          });
          return;
        }
      }

      const countryGrpHits = querySafe(e.point, ['country-group-bubbles']);
      if (countryGrpHits.length > 0) {
        const p = (countryGrpHits[0].properties || {}) as Record<string, any>;
        const cc = String(p.country_code || '');
        if (cc) {
          clearCountryHover();
          setHover(null);
          onSelect({
            layer: 'country',
            id: cc,
            lat: Number(p.lat || 0),
            lng: Number(p.lng || 0),
            country_code: cc,
          });
        }
        return;
      }

      const clusterHits = querySafe(e.point, ['cluster-circles']);
      if (clusterHits.length > 0 && clusterHits[0].geometry.type === 'Point') {
        const clusterId = Number(clusterHits[0].properties?.cluster_id);
        const coords = clusterHits[0].geometry.coordinates as [number, number];
        const src = map.getSource('humanoid-clustered') as maplibregl.GeoJSONSource | undefined;
        if (src && Number.isFinite(clusterId)) {
          src
            .getClusterExpansionZoom(clusterId)
            .then((zoom) => {
              map.easeTo({
                center: coords,
                zoom: Math.min(11, zoom + 0.6),
                duration: 480,
              });
            })
            .catch(() => {
              map.easeTo({ center: coords, zoom: Math.min(11, map.getZoom() + 1.8), duration: 420 });
            });
        }
        return;
      }

      const pinHits = querySafe(e.point, ['layer-points', 'clustered-unclustered-points']);
      if (pinHits.length > 0 && pinHits[0].geometry.type === 'Point') {
        const p = (pinHits[0].properties || {}) as Record<string, any>;
        const [lng, lat] = pinHits[0].geometry.coordinates;
        clearCountryHover();
        setHover(null);
        onSelect({
          layer: p.layer as LayerKey,
          id: featureId(p),
          lat,
          lng,
          country_code: p.country_code || '',
        });
        return;
      }

      const hubHits = querySafe(e.point, ['city-hub-core', 'city-hub-ring']);
      if (hubHits.length > 0) {
        const id = hubHits[0].properties?.id;
        const hub = cityHubs.find((h) => h.id === id);
        if (hub) {
          clearCountryHover();
          setHover(null);
          onSelect({
            layer: 'city_hub',
            id: hub.id,
            lat: hub.lat,
            lng: hub.lng,
            country_code: hub.country_code,
          });
          return;
        }
      }

      const polyHits = map.getZoom() < 8 ? querySafe(e.point, ['choropleth-fill']) : [];
      if (polyHits.length > 0) {
        const p = (polyHits[0].properties || {}) as Record<string, any>;
        if (p.has_data && p.country_code) {
          clearCountryHover();
          setHover(null);
          onSelect({
            layer: 'country',
            id: p.country_code,
            lat: Number(p.lat),
            lng: Number(p.lng),
            country_code: p.country_code,
          });
        }
      }
    };

    const handleMoveStartLeave = () => {
      if (!isAutoSpinFrameRef.current) handleLeave();
    };

    map.on('mousemove', handleMove);
    map.on('mouseleave', handleLeave);
    map.on('movestart', handleMoveStartLeave);
    map.on('dragstart', handleLeave);
    map.on('click', handleClick);

    return () => {
      map.off('mousemove', handleMove);
      map.off('mouseleave', handleLeave);
      map.off('movestart', handleMoveStartLeave);
      map.off('dragstart', handleLeave);
      map.off('click', handleClick);
    };
  }, [mapReady, cityHubs, data.robots, data.stocks, data.deployments, onSelect, t, stageLabel, formatNumber, formatUSD]);

  // Projection & atmospheric sky switch
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    applyProjectionAndSky(map, isGlobe, theme);
  }, [isGlobe, theme, mapReady]);

  // Natural real-Earth idle rotation (West -> East) on 3D globe
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !isGlobe || !isSpinning) return;

    const IDLE_RESUME_MS = 1400;
    const BASE_DEG_PER_SEC = 3.6;
    const EASE_IN_SEC = 0.8;
    const ZOOM_FULL_SPEED = 2.8;
    const ZOOM_STOP = 4.8;

    let rafId = 0;
    let last = performance.now();
    let currentSpeed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const idleEnough =
        lastUserActivityRef.current === 0 || now - lastUserActivityRef.current >= IDLE_RESUME_MS;
      const cameraBusy =
        Boolean((map as any).isEasing?.()) || map.isZooming() || map.isRotating();
      const eligible =
        !isPointerDownRef.current &&
        !hoverRef.current &&
        !selectedRef.current &&
        !focusedPaperRef.current &&
        idleEnough &&
        !cameraBusy;

      const zoomFactor = Math.max(
        0,
        Math.min(1, (ZOOM_STOP - map.getZoom()) / (ZOOM_STOP - ZOOM_FULL_SPEED))
      );

      if (eligible && zoomFactor > 0) {
        const targetSpeed = BASE_DEG_PER_SEC * zoomFactor;
        const step = (BASE_DEG_PER_SEC / EASE_IN_SEC) * dt;
        currentSpeed = Math.min(targetSpeed, currentSpeed + step);
      } else {
        currentSpeed = 0;
      }

      if (currentSpeed > 0.005 && dt > 0) {
        const c = map.getCenter();
        let nextLng = c.lng - currentSpeed * dt;
        if (nextLng < -180) nextLng += 360;
        if (nextLng > 180) nextLng -= 360;
        isAutoSpinFrameRef.current = true;
        try {
          map.setCenter([nextLng, c.lat]);
        } finally {
          isAutoSpinFrameRef.current = false;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isGlobe, isSpinning, mapReady]);

  // Fly to selected entity, auto-enable its layer if needed, and clear any open hover card
  useEffect(() => {
    if (selected) {
      setHover(null);
      if (selected.layer !== 'country') {
        setEnabledLayers((prev) => (prev[selected.layer] ? prev : { ...prev, [selected.layer]: true }));
      }
    }
    const map = mapRef.current;
    if (!map || !selected) return;
    map.flyTo({
      center: [selected.lng, selected.lat],
      zoom:
        selected.layer === 'country'
          ? 3.4
          : selected.layer === 'city_hub'
            ? 5.6
            : selected.layer === 'stock'
              ? 6.6
              : 6.2,
      speed: 1.2,
      essential: true,
    });
  }, [selected]);

  const toggleLayer = (key: LayerKey) => {
    setEnabledLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => {
    setRegionFilter('ALL');
    setFormFactorFilter('ALL');
    setStockSectorFilter('ALL');
    setInstTypeFilter('ALL');
    setPinGroupMode('none');
    setTimelineOpen(false);
    setTimelinePlaying(false);
    setSearchQuery('');
    onClearFocusedPaper?.();
    setChoroplethMetric('activity');
    setIsGlobe(true);
    lastUserActivityRef.current = 0;
    setIsSpinning(true);
    setEnabledLayers({
      country: false,
      city_hub: true,
      robot_oem: true,
      deployment: true,
      stock: true,
      supply_chain: true,
      institution: true,
      opensource: true,
      investment: true,
      policy: true,
      company: false,
    });
    onSelect(null);
    mapRef.current?.flyTo({ center: [42, 26], zoom: 1.7, speed: 1.1 });
  };

  // Clamp hover card position cleanly inside map stage
  const getHoverStyle = (x: number, y: number, hasMedia = false): React.CSSProperties => {
    const w = stageRef.current?.clientWidth || 1000;
    const h = stageRef.current?.clientHeight || 600;
    const cardW = 268;
    const cardH = hasMedia ? 260 : 220;
    const left = x + 16 + cardW > w ? Math.max(12, x - cardW - 14) : x + 16;
    const top = y + 16 + cardH > h ? Math.max(12, y - cardH - 12) : Math.max(12, y - 24);
    return { left, top };
  };

  const activeRamp = getRampPalette(choroplethMetric, theme);
  const activeMetricLabel =
    choroplethMetric === 'activity'
      ? t('metric_activity', 'Activity index')
      : choroplethMetric === 'papers'
        ? t('humanoid_papers', 'Humanoid papers')
        : choroplethMetric === 'funding'
          ? t('tracked_funding', 'Tracked funding')
          : choroplethMetric === 'stocks'
            ? t('metric_stocks', 'Public robotics stocks')
            : choroplethMetric === 'deployments'
              ? t('metric_deployments', 'Factory deployments')
              : t('layer_robots', 'Robots');

  return (
    <div className="atlas-layout" data-has-sheet={selected ? 'true' : 'false'}>
      {mobileRailOpen && (
        <div
          className="rail-backdrop"
          aria-hidden="true"
          onClick={() => setMobileRailOpen(false)}
        />
      )}
      <aside
        id="atlas-filter-rail"
        className={`atlas-rail ${mobileRailOpen ? 'open' : ''}`}
        aria-label={t('layers', 'Layers')}
      >
        <div className="rail-section">
          {mobileRailOpen && (
            <div className="rail-controls-row">
              <span className="rail-label">{t('open_filters', 'Filters')}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileRailOpen(false)}
                aria-label={t('close', 'Close')}
              >
                <X size={15} />
              </button>
            </div>
          )}

          <div className="search-wrap">
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              className="text-input"
              placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
              aria-label={t('search_placeholder', 'Search robots, labs, countries...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchHits.length > 0 && (
            <div className="search-results">
              {searchHits.map((h) => (
                <button
                  key={`${h.layer}-${h.id}`}
                  type="button"
                  className="search-hit"
                  onClick={() => {
                    onSelect({
                      layer: h.layer,
                      id: h.id,
                      lat: h.lat,
                      lng: h.lng,
                      country_code: h.cc,
                    });
                    setSearchQuery('');
                    setMobileRailOpen(false);
                  }}
                >
                  <span
                    className="series-dot"
                    style={{ background: LAYER_META[h.layer].color, marginTop: 6 }}
                  />
                  <span>
                    <strong style={{ display: 'block', fontWeight: 600 }}>{h.label}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>{h.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rail-section">
          <label className="rail-label" htmlFor="choropleth-metric">
            {t('color_by', 'Map shading')}
          </label>
          <select
            id="choropleth-metric"
            className="native-select"
            value={choroplethMetric}
            onChange={(e) => setChoroplethMetric(e.target.value as ChoroplethMetric)}
          >
            <option value="activity">{t('metric_activity', 'Activity index')}</option>
            <option value="papers">{t('humanoid_papers', 'Humanoid papers')}</option>
            <option value="funding">{t('tracked_funding', 'Tracked funding')}</option>
            <option value="robots">{t('layer_robots', 'Robots')}</option>
            <option value="stocks">{t('metric_stocks', 'Public robotics stocks')}</option>
            <option value="deployments">{t('metric_deployments', 'Factory deployments')}</option>
          </select>
        </div>

        <div className="summary-grid">
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.countries.length)}</span>
            <span className="summary-caption">{t('layer_countries', 'Countries')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(cityHubs.length)}</span>
            <span className="summary-caption">{t('layer_cities', 'Active cities')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.robots.length)}</span>
            <span className="summary-caption">{t('layer_robots', 'Robots')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.stocks.length)}</span>
            <span className="summary-caption">{t('layer_stocks', 'Public stocks')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.deployments.length)}</span>
            <span className="summary-caption">{t('layer_deployments', 'Factory deployments')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.institutions.length)}</span>
            <span className="summary-caption">{t('layer_institutions', 'Universities')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.papers.length)}</span>
            <span className="summary-caption">{t('papers', 'Papers')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.supplyChain.length)}</span>
            <span className="summary-caption">{t('layer_supply_chain', 'Supply chain')}</span>
          </div>
        </div>

        <div className="rail-section">
          <span className="rail-label" style={{ display: 'block', marginBottom: 6 }}>
            {isKo ? '핀 그룹핑' : 'Pin grouping'}
          </span>
          <div className="segmented" role="group" aria-label={isKo ? '핀 그룹핑' : 'Pin grouping'} style={{ width: '100%' }}>
            <button
              type="button"
              className={`seg-btn ${pinGroupMode === 'none' ? 'active' : ''}`}
              aria-pressed={pinGroupMode === 'none'}
              style={{ flex: 1 }}
              onClick={() => setPinGroupMode('none')}
            >
              {isKo ? '개별' : 'Pins'}
            </button>
            <button
              type="button"
              className={`seg-btn ${pinGroupMode === 'cluster' ? 'active' : ''}`}
              aria-pressed={pinGroupMode === 'cluster'}
              style={{ flex: 1 }}
              onClick={() => setPinGroupMode('cluster')}
            >
              {isKo ? '클러스터' : 'Cluster'}
            </button>
            <button
              type="button"
              className={`seg-btn ${pinGroupMode === 'country' ? 'active' : ''}`}
              aria-pressed={pinGroupMode === 'country'}
              style={{ flex: 1 }}
              onClick={() => setPinGroupMode('country')}
            >
              {isKo ? '국가별' : 'By country'}
            </button>
          </div>
        </div>

        <div className="rail-section">
          <div className="rail-controls-row">
            <span className="rail-label">{t('layers', 'Layers')}</span>
            <span className="layer-total num">{formatNumber(filteredGeo.features.length + cityHubGeo.features.length)}</span>
          </div>
          <div className="layer-list">
            {ALL_LAYERS.map((key) => {
              const m = LAYER_META[key];
              return (
                <label key={key} className="layer-check">
                  <span className="layer-check-main">
                    <input
                      type="checkbox"
                      checked={enabledLayers[key]}
                      onChange={() => toggleLayer(key)}
                    />
                    <span className="series-dot" style={{ background: m.color }} />
                    <span>{t(m.labelKey, m.fallbackLabel)}</span>
                  </span>
                  <span className="layer-total num">{formatNumber(layerCounts[key])}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="rail-section">
          <label className="rail-label" htmlFor="region-filter">
            {t('region', 'Region')}
          </label>
          <select
            id="region-filter"
            className="native-select"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
          >
            <option value="ALL">{t('all_regions', 'All regions')}</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <label className="rail-label" htmlFor="inst-type-filter" style={{ marginTop: 4 }}>
            {t('inst_type', 'Organization type')}
          </label>
          <select
            id="inst-type-filter"
            className="native-select"
            value={instTypeFilter}
            onChange={(e) => setInstTypeFilter(e.target.value as 'ALL' | 'education' | 'company' | 'facility' | 'other')}
          >
            <option value="ALL">{t('inst_all', 'All types')}</option>
            <option value="education">{t('inst_university', 'Universities')}</option>
            <option value="company">{t('inst_company', 'Companies')}</option>
            <option value="facility">{t('inst_lab', 'Research labs')}</option>
            <option value="other">{t('inst_other', 'Gov & nonprofit')}</option>
          </select>

          <label className="rail-label" htmlFor="form-filter" style={{ marginTop: 4 }}>
            {t('form_factor', 'Form factor')}
          </label>
          <select
            id="form-filter"
            className="native-select"
            value={formFactorFilter}
            onChange={(e) => setFormFactorFilter(e.target.value)}
          >
            <option value="ALL">{t('all_form_factors', 'All form factors')}</option>
            <option value="bipedal_humanoid">{t('ff_bipedal', 'Bipedal humanoid')}</option>
            <option value="wheeled_humanoid">{t('ff_wheeled', 'Wheeled humanoid')}</option>
            <option value="upper_body_humanoid">{t('ff_upper', 'Upper-body humanoid')}</option>
            <option value="android">{t('ff_android', 'Android')}</option>
            <option value="quadruped_cheetahroid">{t('ff_cheetaroid', 'Cheetaroid / quadruped')}</option>
          </select>

          {enabledLayers.stock && (
            <>
              <label className="rail-label" htmlFor="stock-sector-filter" style={{ marginTop: 4 }}>
                {t('stock_sector_filter', 'Stock sector')}
              </label>
              <select
                id="stock-sector-filter"
                className="native-select"
                value={stockSectorFilter}
                onChange={(e) => setStockSectorFilter(e.target.value)}
              >
                <option value="ALL">{t('stocks_all_sectors', 'All sectors')}</option>
                {SECTOR_META.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {t(sec.key, sec.fallback)}
                  </option>
                ))}
              </select>
            </>
          )}

          <div className="rail-controls-row" style={{ marginTop: 6, flexWrap: 'wrap' }}>
            <div className="segmented" role="group" aria-label="Projection">
              <button
                type="button"
                className={`seg-btn ${isGlobe ? 'active' : ''}`}
                aria-pressed={isGlobe}
                onClick={() => setIsGlobe(true)}
              >
                {t('map_3d', '3D globe')}
              </button>
              <button
                type="button"
                className={`seg-btn ${!isGlobe ? 'active' : ''}`}
                aria-pressed={!isGlobe}
                onClick={() => {
                  setIsGlobe(false);
                  setIsSpinning(false);
                }}
              >
                {t('map_2d', '2D map')}
              </button>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              {isGlobe && (
                <button
                  type="button"
                  className="text-action"
                  aria-pressed={isSpinning}
                  onClick={() =>
                    setIsSpinning((s) => {
                      const next = !s;
                      if (next) lastUserActivityRef.current = 0;
                      return next;
                    })
                  }
                  style={{ fontWeight: isSpinning ? 700 : 500 }}
                >
                  {isSpinning ? '⏸ ' : '↻ '}
                  {t('auto_spin', 'Spin')}
                </button>
              )}
              <button type="button" className="text-action" onClick={resetAll}>
                {t('reset', 'Reset')}
              </button>
            </div>
          </div>
        </div>

        <div className="rail-section rail-section-last">
          <span className="rail-label">{t('top_countries', 'Top countries')}</span>
          <div className="country-quick-list">
            {topCountries.map((c) => (
              <button
                key={c.country_code}
                type="button"
                className={`country-quick-row ${
                  selected?.layer === 'country' && selected.id === c.country_code ? 'active' : ''
                }`}
                onClick={() => {
                  onSelect({
                    layer: 'country',
                    id: c.country_code,
                    lat: c.lat,
                    lng: c.lng,
                    country_code: c.country_code,
                  });
                  setMobileRailOpen(false);
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                  <CountryFlag code={c.country_code} size="sm" label={countryName(c.country_code, c.name_en)} />
                  <span>{countryName(c.country_code, c.name_en)}</span>
                </span>
                <span className="layer-total num">{activityScores.get(c.country_code) ?? 0}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="map-stage" ref={stageRef} data-timeline={timelineOpen ? 'true' : 'false'} onMouseLeave={() => setHover(null)}>
        <button
          type="button"
          className="mobile-rail-trigger"
          aria-expanded={mobileRailOpen}
          aria-controls="atlas-filter-rail"
          onClick={() => setMobileRailOpen(true)}
        >
          <SlidersHorizontal size={15} />
          <span>{t('open_filters', 'Filters')}</span>
        </button>

        <div ref={containerRef} className="map-canvas" />

        {focusedPaper && focusedInsts.length > 0 && (
          <div className="paper-collab-banner" role="region" aria-label={t('coauthor_map', 'Paper author locations')}>
            <div className="paper-collab-head">
              <div>
                <div className="rail-label" style={{ marginBottom: 2 }}>
                  {t('coauthor_map', 'Paper author locations')} ({focusedInsts.length})
                </div>
                <div className="paper-collab-title">
                  <a href={focusedPaper.url} target="_blank" rel="noreferrer">
                    {focusedPaper.title} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onClearFocusedPaper?.()}
                aria-label={t('close', 'Close')}
              >
                <X size={15} />
              </button>
            </div>
            <div className="affil-chips">
              {focusedInsts.map((inst) => (
                <button
                  key={inst.openalex_id}
                  type="button"
                  className={`affil-chip ${inst.type === 'company' ? 'company' : ''}`}
                  onClick={() =>
                    onSelect({
                      layer: 'institution',
                      id: inst.openalex_id,
                      lat: inst.lat,
                      lng: inst.lng,
                      country_code: inst.country_code,
                    })
                  }
                >
                  <MapPin size={10} />
                  <span>
                    {inst.name} ({inst.city}, {inst.country_code})
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View Mode Switcher: Atlas Map <-> Live Globe <-> Civilization 4X Hex Map */}
        {onMapModeChange && (
          <div className="map-mode-switch" role="group" aria-label="Map view mode">
            <button
              type="button"
              className={`map-mode-btn ${mapMode === 'atlas' ? 'active' : ''}`}
              onClick={() => onMapModeChange('atlas')}
              aria-pressed={mapMode === 'atlas'}
            >
              {t('mode_atlas', 'Atlas Map')}
            </button>
            <button
              type="button"
              className={`map-mode-btn ${mapMode === 'globe' ? 'active' : ''}`}
              onClick={() => onMapModeChange('globe')}
              aria-pressed={mapMode === 'globe'}
            >
              ✦ {t('mode_globe', 'Live Globe')}
            </button>
            <button
              type="button"
              className={`map-mode-btn ${mapMode === 'civ' ? 'active' : ''}`}
              onClick={() => onMapModeChange('civ')}
              aria-pressed={mapMode === 'civ'}
            >
              ★ {t('mode_civ', 'Civ Map')}
            </button>
            <button
              type="button"
              className={`map-mode-btn ${timelineOpen ? 'active' : ''}`}
              aria-pressed={timelineOpen}
              onClick={() => {
                if (timelineOpen) {
                  setTimelineOpen(false);
                  setTimelinePlaying(false);
                } else {
                  setTimelineOpen(true);
                  setIsSpinning(false);
                  if (timelineYearIdx >= maxTimelineIdx || timelineYearIdx === 0) {
                    setTimelineYearIdx(0);
                    setTimelinePlaying(true);
                  }
                  setHover(null);
                }
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <Clock size={12} />
              <span>{isKo ? '연혁' : 'History'}</span>
            </button>
            {isGlobe && (
              <button
                type="button"
                className={`map-mode-btn ${isSpinning ? 'active' : ''}`}
                aria-pressed={isSpinning}
                title={t('auto_spin', 'Spin')}
                onClick={() =>
                  setIsSpinning((s) => {
                    const next = !s;
                    if (next) lastUserActivityRef.current = 0;
                    return next;
                  })
                }
                style={{ minWidth: 34, paddingInline: 8 }}
              >
                {isSpinning ? '⏸' : '↻'}
              </button>
            )}
          </div>
        )}

        {/* Google Trends-style Choropleth Legend */}
        <div className="choropleth-legend" aria-label={t('color_by', 'Map shading')}>
          <div className="legend-title">{activeMetricLabel}</div>
          <div className="legend-bar" style={{ background: activeRamp.gradientCss }} />
          <div className="legend-scale">
            <span>{t('low', 'Low')} (0)</span>
            <span>{t('high', 'High')} (100)</span>
          </div>
        </div>

        {/* Floating Quick Pin Grouping Switch */}
        {!timelineOpen && (
          <div className="map-group-switch" role="group" aria-label={isKo ? '핀 그룹핑' : 'Pin grouping'}>
            <button
              type="button"
              className={`map-mode-btn ${pinGroupMode === 'none' ? 'active' : ''}`}
              aria-pressed={pinGroupMode === 'none'}
              onClick={() => setPinGroupMode('none')}
            >
              {isKo ? '개별' : 'Pins'}
            </button>
            <button
              type="button"
              className={`map-mode-btn ${pinGroupMode === 'cluster' ? 'active' : ''}`}
              aria-pressed={pinGroupMode === 'cluster'}
              onClick={() => setPinGroupMode('cluster')}
            >
              {isKo ? '클러스터' : 'Cluster'}
            </button>
            <button
              type="button"
              className={`map-mode-btn ${pinGroupMode === 'country' ? 'active' : ''}`}
              aria-pressed={pinGroupMode === 'country'}
              onClick={() => setPinGroupMode('country')}
            >
              {isKo ? '국가별' : 'By country'}
            </button>
          </div>
        )}

        {/* Live Map History Timeline Playback Dock */}
        {timelineOpen && activeSnap && (
          <div className="map-timeline-dock" role="region" aria-label={isKo ? '연혁 지도 재생' : 'Map history playback'}>
            <div className="map-tl-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flexWrap: 'wrap' }}>
                <span className="map-tl-year num">{activeTimelineYear}</span>
                {activeTimelineEra && (
                  <span className="map-tl-era">
                    {isKo ? activeTimelineEra.title_ko : activeTimelineEra.title_en}
                  </span>
                )}
              </div>
              <div className="map-tl-stats num">
                <span>{t('layer_robots', 'Robots')} <strong>{formatNumber(activeSnap.cumulative_robots)}</strong></span>
                <span>{isKo ? '기업' : 'Co.'} <strong>{formatNumber(activeSnap.cumulative_companies)}</strong></span>
                <span>{isKo ? '투자' : 'Fund'} <strong>{activeSnap.cumulative_funding_usd_m > 0 ? formatUSD(activeSnap.cumulative_funding_usd_m) : '-'}</strong></span>
                <span>{isKo ? '사건' : 'Ev.'} <strong>{formatNumber(activeSnap.cumulative_events)}</strong></span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => {
                  setTimelineOpen(false);
                  setTimelinePlaying(false);
                }}
                aria-label={t('close', 'Close')}
                style={{ width: 26, height: 26 }}
              >
                <X size={14} />
              </button>
            </div>

            <div className="map-tl-controls">
              <button
                type="button"
                className="primary-btn map-tl-play-btn"
                onClick={() => {
                  if (!timelinePlaying && timelineYearIdx >= maxTimelineIdx) {
                    setTimelineYearIdx(0);
                  }
                  setTimelinePlaying((p) => !p);
                }}
              >
                {timelinePlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{timelinePlaying ? (isKo ? '정지' : 'Pause') : (isKo ? '재생' : 'Play')}</span>
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 28, height: 28 }}
                disabled={timelineYearIdx <= 0}
                onClick={() => {
                  setTimelinePlaying(false);
                  setTimelineYearIdx((i) => Math.max(0, i - 1));
                }}
                aria-label="Previous year"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 28, height: 28 }}
                disabled={timelineYearIdx >= maxTimelineIdx}
                onClick={() => {
                  setTimelinePlaying(false);
                  setTimelineYearIdx((i) => Math.min(maxTimelineIdx, i + 1));
                }}
                aria-label="Next year"
              >
                <ChevronRight size={14} />
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 28, height: 28 }}
                onClick={() => {
                  setTimelinePlaying(false);
                  setTimelineYearIdx(0);
                }}
                aria-label="Reset timeline"
              >
                <RotateCcw size={13} />
              </button>

              <input
                type="range"
                className="map-tl-slider"
                min={0}
                max={maxTimelineIdx}
                value={Math.min(timelineYearIdx, maxTimelineIdx)}
                onChange={(e) => {
                  setTimelinePlaying(false);
                  setTimelineYearIdx(Number(e.target.value));
                }}
                aria-label={isKo ? '연도 선택' : 'Select year'}
              />

              <button
                type="button"
                className={`map-tl-toggle ${timelineSpeed === 2 ? 'active' : ''}`}
                onClick={() => setTimelineSpeed((s) => (s === 0.5 ? 1 : s === 1 ? 2 : 0.5))}
                title={isKo ? '재생 속도' : 'Playback speed'}
              >
                {timelineSpeed}x
              </button>
              <button
                type="button"
                className={`map-tl-toggle ${timelineFollow ? 'active' : ''}`}
                onClick={() => setTimelineFollow((f) => !f)}
                title={isKo ? '사건 위치 자동 추적' : 'Follow events'}
                aria-pressed={timelineFollow}
              >
                <Navigation size={11} />
                <span>{isKo ? '추적' : 'Follow'}</span>
              </button>
            </div>

            {activeYearEvents.length > 0 ? (
              <div className="map-tl-events">
                {activeYearEvents.slice(0, 8).map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="map-tl-chip"
                    onClick={() => {
                      mapRef.current?.flyTo({
                        center: [ev.lng, ev.lat],
                        zoom: Math.max(mapRef.current.getZoom(), 4.2),
                        speed: 1.2,
                      });
                    }}
                    title={isKo ? ev.summary_ko : ev.summary_en}
                  >
                    <span className="series-dot" style={{ background: TL_CAT_COLOR[ev.category] || '#1D4ED8' }} />
                    <CountryFlag code={ev.country_code} size="sm" label={countryName(ev.country_code)} />
                    <span>{isKo ? ev.title_ko : ev.title_en}</span>
                  </button>
                ))}
              </div>
            ) : activeTimelineEra ? (
              <div className="map-tl-empty">
                {isKo ? activeTimelineEra.summary_ko : activeTimelineEra.summary_en}
              </div>
            ) : null}
          </div>
        )}

        {/* Rich Hover Card */}
        {hover && hover.kind === 'country' && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div className="hover-card-title-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                  <CountryFlag code={hover.cc} size="md" label={hover.name} />
                  <h3 className="hover-card-title">{hover.name}</h3>
                </span>
                {hover.hasData && (
                  <span className="hover-card-score num">{hover.metricVal} / 100</span>
                )}
              </div>
              {hover.hasData ? (
                <div className="hover-meter">
                  <div
                    className="hover-meter-fill"
                    style={{
                      width: `${Math.max(4, hover.metricVal)}%`,
                      background: activeRamp.stops[activeRamp.stops.length - 2][1],
                    }}
                  />
                </div>
              ) : (
                <div className="hover-card-sub">{t('no_data', 'No tracked data')}</div>
              )}
            </div>

            {hover.hasData && (
              <>
                <div className="hover-grid">
                  <div className="hover-stat">
                    <strong className="num">{formatNumber(hover.papers)}</strong>
                    <span>{t('humanoid_papers', 'Papers')}</span>
                  </div>
                  <div className="hover-stat">
                    <strong className="num">{formatNumber(hover.robots)}</strong>
                    <span>{t('layer_robots', 'Robots')}</span>
                  </div>
                  <div className="hover-stat">
                    <strong className="num">{formatNumber(hover.insts)}</strong>
                    <span>{t('layer_institutions', 'Universities')}</span>
                  </div>
                  <div className="hover-stat">
                    <strong className="num">
                      {hover.funding > 0 ? formatUSD(hover.funding) : '-'}
                    </strong>
                    <span>{t('tracked_funding', 'Funding')}</span>
                  </div>
                  <div className="hover-stat">
                    <strong className="num">
                      {formatNumber(hover.stocksCount)}
                      {hover.stocksAvg1y !== null && (
                        <span
                          className={hover.stocksAvg1y >= 0 ? 'stock-ret-pos' : 'stock-ret-neg'}
                          style={{ marginInlineStart: 5, fontSize: 11, fontWeight: 600 }}
                        >
                          {hover.stocksAvg1y >= 0 ? '+' : ''}
                          {hover.stocksAvg1y.toFixed(1)}%
                        </span>
                      )}
                    </strong>
                    <span>{t('layer_stocks', 'Public stocks')}</span>
                  </div>
                  <div className="hover-stat">
                    <strong className="num">{formatNumber(hover.deploymentsCount)}</strong>
                    <span>{t('layer_deployments', 'Factory deployments')}</span>
                  </div>
                </div>
                <div className="hover-card-foot">
                  {choroplethMetric === 'stocks' && hover.sampleTickers ? (
                    <div className="num">{hover.sampleTickers}</div>
                  ) : hover.sampleRobots ? (
                    <div>{hover.sampleRobots}</div>
                  ) : null}
                  {choroplethMetric !== 'stocks' && hover.sampleTickers && (
                    <div className="num" style={{ color: 'var(--text-muted)', fontSize: 11.5 }}>
                      {t('layer_stocks', 'Public stocks')}: {hover.sampleTickers}
                    </div>
                  )}
                  <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
                </div>
              </>
            )}
          </div>
        )}

        {hover && hover.kind === 'timeline_event' && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div className="hover-card-title-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                  <span
                    className="series-dot"
                    style={{ background: TL_CAT_COLOR[hover.ev.category] || '#1D4ED8' }}
                  />
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: TL_CAT_COLOR[hover.ev.category] || '#1D4ED8' }}>
                    {isKo ? TL_CAT_LABEL[hover.ev.category]?.ko : TL_CAT_LABEL[hover.ev.category]?.en}
                  </span>
                </span>
                <span className="hover-card-score num">{hover.ev.year}</span>
              </div>
              <h3 className="hover-card-title" style={{ marginTop: 4 }}>
                {isKo ? hover.ev.title_ko : hover.ev.title_en}
              </h3>
              <div className="hover-card-sub" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                <CountryFlag code={hover.ev.country_code} size="sm" label={countryName(hover.ev.country_code)} />
                <span>{countryName(hover.ev.country_code)}{hover.ev.city ? ` · ${hover.ev.city}` : ''}</span>
              </div>
            </div>
            <div className="hover-card-foot">
              <div style={{ lineHeight: 1.45 }}>{isKo ? hover.ev.summary_ko : hover.ev.summary_en}</div>
              <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
            </div>
          </div>
        )}

        {hover && hover.kind === 'cluster' && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div className="hover-card-title-row">
                <h3 className="hover-card-title">{isKo ? '그룹 클러스터' : 'Cluster group'}</h3>
                <span className="hover-card-score num">{formatNumber(hover.count)}</span>
              </div>
              <div className="hover-card-sub">
                {isKo ? `총 ${formatNumber(hover.count)}개 항목 포함` : `${formatNumber(hover.count)} mapped items`}
              </div>
            </div>
            {hover.breakdown.length > 0 && (
              <div className="hover-grid">
                {hover.breakdown.slice(0, 6).map((b) => (
                  <div key={b.label} className="hover-stat">
                    <strong className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <span className="series-dot" style={{ background: b.color }} />
                      {formatNumber(b.count)}
                    </strong>
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="hover-card-foot">
              <div className="hover-card-hint">
                {isKo ? '클릭하여 확대 및 펼치기' : 'Click to zoom and expand'}
              </div>
            </div>
          </div>
        )}

        {hover && hover.kind === 'country_group' && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div className="hover-card-title-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                  <CountryFlag code={hover.cc} size="md" label={hover.name} />
                  <h3 className="hover-card-title">{hover.name}</h3>
                </span>
                <span className="hover-card-score num">{formatNumber(hover.count)}</span>
              </div>
              <div className="hover-card-sub">
                {isKo ? `총 ${formatNumber(hover.count)}개 핀 묶음` : `${formatNumber(hover.count)} grouped items`}
              </div>
            </div>
            {hover.breakdown.length > 0 && (
              <div className="hover-grid">
                {hover.breakdown.slice(0, 6).map((b) => (
                  <div key={b.label} className="hover-stat">
                    <strong className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <span className="series-dot" style={{ background: b.color }} />
                      {formatNumber(b.count)}
                    </strong>
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="hover-card-foot">
              <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
            </div>
          </div>
        )}

        {hover && hover.kind === 'city' && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div className="hover-card-title-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                  <CountryFlag code={hover.hub.country_code} size="md" label={countryName(hover.hub.country_code)} />
                  <h3 className="hover-card-title">{hover.hub.city}</h3>
                </span>
                <span className="hover-card-score num">{hover.hub.score} / 100</span>
              </div>
              <div className="hover-card-sub">
                {t('city_hub', 'City hub')} · {countryName(hover.hub.country_code)}
              </div>
              <div className="hover-meter">
                <div
                  className="hover-meter-fill"
                  style={{ width: `${Math.max(5, hover.hub.score)}%`, background: '#1967D2' }}
                />
              </div>
            </div>
            <div className="hover-grid">
              <div className="hover-stat">
                <strong className="num">{formatNumber(hover.hub.robots_count)}</strong>
                <span>{t('layer_robots', 'Robots')}</span>
              </div>
              <div className="hover-stat">
                <strong className="num">{formatNumber(hover.hub.institutions_count)}</strong>
                <span>{t('layer_institutions', 'Universities')}</span>
              </div>
              <div className="hover-stat">
                <strong className="num">{formatNumber(hover.hub.stocks_count)}</strong>
                <span>{t('layer_stocks', 'Public stocks')}</span>
              </div>
              <div className="hover-stat">
                <strong className="num">
                  {hover.hub.funding_usd_m > 0 ? formatUSD(hover.hub.funding_usd_m) : '-'}
                </strong>
                <span>{t('tracked_funding', 'Funding')}</span>
              </div>
            </div>
            <div className="hover-card-foot">
              <div>{hover.hub.top_entities.join(', ')}</div>
              {hover.hub.deployments_count > 0 && (
                <div className="num" style={{ color: '#7E22CE', fontSize: 11.5, marginTop: 2 }}>
                  {t('layer_deployments', 'Factory deployments')}: {hover.hub.deployments_count}
                </div>
              )}
              <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
            </div>
          </div>
        )}

        {hover && hover.kind === 'pin' && hover.stock && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div className="hover-card-title-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                  <CountryFlag code={hover.stock.country_code} size="sm" label={countryName(hover.stock.country_code)} />
                  <h3 className="hover-card-title">{hover.stock.company}</h3>
                </span>
                <span className="stock-cc num">{hover.stock.ticker}</span>
              </div>
              <div className="hover-card-sub">
                {hover.stock.exchange} · {hover.stock.city}, {countryName(hover.stock.country_code)}
              </div>
            </div>
            <div className="hover-stock-row">
              <div>
                <div className="num" style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
                  {formatPrice(hover.stock.price, hover.stock.currency)}
                </div>
                {hover.stock.return_1y_pct !== null && (
                  <div
                    className={`num ${hover.stock.return_1y_pct >= 0 ? 'stock-ret-pos' : 'stock-ret-neg'}`}
                    style={{ fontWeight: 700, fontSize: 12 }}
                  >
                    {hover.stock.return_1y_pct >= 0 ? '+' : ''}
                    {hover.stock.return_1y_pct.toFixed(1)}% (1Y)
                  </div>
                )}
              </div>
              <StockSparkline
                values={hover.stock.sparkline_1y}
                retPct={hover.stock.return_1y_pct}
                width={96}
                height={28}
              />
            </div>
            <div className="hover-card-foot">
              <div>{hover.stock.humanoid_role}</div>
              <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
            </div>
          </div>
        )}

        {hover && hover.kind === 'pin' && !hover.stock && hover.deployment && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y)}>
            <div className="hover-card-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <CountryFlag code={hover.deployment.country_code} size="sm" label={countryName(hover.deployment.country_code)} />
                <h3 className="hover-card-title">{hover.deployment.customer}</h3>
              </div>
              <div className="hover-card-sub">
                {hover.deployment.site_name} · {hover.deployment.city}
              </div>
            </div>
            <div className="hover-card-foot">
              <div style={{ fontWeight: 600, color: 'var(--text)' }}>
                {hover.deployment.robot_name} ({hover.deployment.oem})
              </div>
              <div style={{ marginTop: 3 }}>{hover.deployment.verified_metrics}</div>
              <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
            </div>
          </div>
        )}

        {hover && hover.kind === 'pin' && !hover.stock && !hover.deployment && (
          <div className="hover-card" style={getHoverStyle(hover.x, hover.y, Boolean(hover.imageUrl))}>
            {hover.imageUrl && (
              <img
                src={hover.imageUrl}
                alt={hover.title}
                className="hover-card-media"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
            <div className="hover-card-head" style={{ borderBottom: hover.detail ? undefined : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                {hover.countryCode && (
                  <CountryFlag code={hover.countryCode} size="sm" label={countryName(hover.countryCode)} />
                )}
                <span className="series-dot" style={{ background: hover.color }} />
                <h3 className="hover-card-title">{hover.title}</h3>
              </div>
              <div className="hover-card-sub">{hover.sub}</div>
            </div>
            {hover.detail && (
              <div className="hover-card-foot">
                <div className="num">{hover.detail}</div>
                <div className="hover-card-hint">{t('click_for_details', 'Click for full profile')}</div>
              </div>
            )}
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
