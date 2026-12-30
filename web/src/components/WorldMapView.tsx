import { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { Eye, Globe, Layers, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  LAYER_META,
  type GeoJsonFC,
  type HumanoidDatasetBundle,
  type LayerKey,
  type SelectedEntity,
} from '../types/data';
import { DetailDrawer } from './DetailDrawer';

interface WorldMapViewProps {
  data: HumanoidDatasetBundle;
  theme: 'dark' | 'light';
  selected: SelectedEntity | null;
  onSelect: (entity: SelectedEntity | null) => void;
  t: (key: string, fallback?: string) => string;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
}

const ALL_LAYERS: LayerKey[] = [
  'country',
  'robot_oem',
  'institution',
  'opensource',
  'investment',
  'policy',
];

const DARK_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';
const LIGHT_STYLE = 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json';

function featureId(props: Record<string, any>): string {
  const layer = props.layer as LayerKey;
  if (layer === 'country') return props.country_code;
  if (layer === 'institution') return props.openalex_id;
  return props.id;
}

function featureLabel(props: Record<string, any>): string {
  return props.name_en || props.name || props.entity || props.title || props.id || 'Item';
}

export function WorldMapView({
  data,
  theme,
  selected,
  onSelect,
  t,
  formatNumber,
  formatUSD,
}: WorldMapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const [enabledLayers, setEnabledLayers] = useState<Record<LayerKey, boolean>>({
    country: true,
    robot_oem: true,
    institution: true,
    opensource: true,
    investment: true,
    policy: true,
  });
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [formFactorFilter, setFormFactorFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isGlobe, setIsGlobe] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; title: string; sub: string; color: string } | null>(
    null
  );

  const regions = useMemo(
    () => Array.from(new Set(data.countries.map((c) => c.region))).sort(),
    [data.countries]
  );

  const countryRegionMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of data.countries) m.set(c.country_code, c.region);
    return m;
  }, [data.countries]);

  const filteredGeo = useMemo<GeoJsonFC>(() => {
    const features = data.allLayersGeo.features.filter((f) => {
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
      return true;
    });
    return { type: 'FeatureCollection', features };
  }, [data.allLayersGeo, enabledLayers, regionFilter, formFactorFilter, countryRegionMap]);

  const layerCounts = useMemo(() => {
    const counts: Record<LayerKey, number> = {
      country: 0,
      robot_oem: 0,
      institution: 0,
      opensource: 0,
      investment: 0,
      policy: 0,
    };
    for (const f of data.allLayersGeo.features) {
      const l = f.properties?.layer as LayerKey;
      if (l in counts) counts[l] += 1;
    }
    return counts;
  }, [data.allLayersGeo]);

  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: { layer: LayerKey; id: string; label: string; sub: string; lat: number; lng: number; cc: string }[] = [];
    for (const f of data.allLayersGeo.features) {
      const p = f.properties || {};
      const layer = p.layer as LayerKey;
      const label = featureLabel(p);
      const sub = `${p.company || p.org || p.city || p.region || ''} ${p.country_code || ''}`.trim();
      if (label.toLowerCase().includes(q) || sub.toLowerCase().includes(q)) {
        hits.push({
          layer,
          id: featureId(p),
          label,
          sub,
          lng: f.geometry.coordinates[0],
          lat: f.geometry.coordinates[1],
          cc: p.country_code || '',
        });
      }
      if (hits.length >= 12) break;
    }
    return hits;
  }, [searchQuery, data.allLayersGeo]);

  // Helper to attach source & layers whenever style loads
  const attachDataLayers = (map: maplibregl.Map, geo: GeoJsonFC) => {
    if (map.getSource('humanoid-data')) {
      (map.getSource('humanoid-data') as maplibregl.GeoJSONSource).setData(geo as any);
      return;
    }

    map.addSource('humanoid-data', {
      type: 'geojson',
      data: geo as any,
    });

    // Outer ambient glow for countries
    map.addLayer({
      id: 'layer-country-halo',
      type: 'circle',
      source: 'humanoid-data',
      filter: ['==', ['get', 'layer'], 'country'],
      paint: {
        'circle-color': LAYER_META.country.color,
        'circle-opacity': 0.16,
        'circle-blur': 0.65,
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'humanoid_works_2020_2026'], 500],
          100,
          12,
          2500,
          22,
          6000,
          30,
          13000,
          42,
        ],
      },
    });

    // Crisp markers for all 6 layers
    map.addLayer({
      id: 'layer-points',
      type: 'circle',
      source: 'humanoid-data',
      paint: {
        'circle-color': [
          'match',
          ['get', 'layer'],
          'country',
          LAYER_META.country.color,
          'robot_oem',
          LAYER_META.robot_oem.color,
          'institution',
          LAYER_META.institution.color,
          'opensource',
          LAYER_META.opensource.color,
          'investment',
          LAYER_META.investment.color,
          'policy',
          LAYER_META.policy.color,
          '#94a3b8',
        ],
        'circle-radius': [
          'match',
          ['get', 'layer'],
          'country',
          [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'humanoid_works_2020_2026'], 500],
            100,
            6,
            5000,
            11,
            13000,
            15,
          ],
          'investment',
          [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'amount_usd_m'], 50],
            20,
            5,
            500,
            8,
            1500,
            12,
          ],
          'robot_oem',
          6.5,
          'institution',
          5.8,
          'opensource',
          5.5,
          'policy',
          6.2,
          5.5,
        ],
        'circle-opacity': 0.9,
        'circle-stroke-width': 1.4,
        'circle-stroke-color': theme === 'dark' ? '#070b14' : '#ffffff',
      },
    });

    // Labels for countries at lower zoom
    map.addLayer({
      id: 'layer-country-labels',
      type: 'symbol',
      source: 'humanoid-data',
      filter: ['==', ['get', 'layer'], 'country'],
      layout: {
        'text-field': ['get', 'country_code'],
        'text-size': 10,
        'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
        'text-allow-overlap': false,
      },
      paint: {
        'text-color': theme === 'dark' ? '#e2e8f0' : '#0f172a',
        'text-halo-color': theme === 'dark' ? '#070b14' : '#ffffff',
        'text-halo-width': 1.2,
      },
    });

    map.on('mouseenter', 'layer-points', () => {
      map.getCanvas().style.cursor = 'pointer';
    });

    map.on('mousemove', 'layer-points', (e) => {
      const f = e.features?.[0];
      if (!f) return;
      const p = (f.properties || {}) as Record<string, any>;
      const layer = (p.layer as LayerKey) || 'country';
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        title: featureLabel(p),
        sub: `${LAYER_META[layer]?.fallbackLabel || layer} · ${p.city || p.region || p.country_code || ''}`,
        color: LAYER_META[layer]?.color || '#38bdf8',
      });
    });

    map.on('mouseleave', 'layer-points', () => {
      map.getCanvas().style.cursor = '';
      setTooltip(null);
    });

    map.on('click', 'layer-points', (e) => {
      const f = e.features?.[0];
      if (!f || f.geometry.type !== 'Point') return;
      const p = (f.properties || {}) as Record<string, any>;
      const layer = p.layer as LayerKey;
      const [lng, lat] = f.geometry.coordinates;
      onSelect({
        layer,
        id: featureId(p),
        lat,
        lng,
        country_code: p.country_code || '',
      });
    });
  };

  // Initialize MapLibre
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: theme === 'dark' ? DARK_STYLE : LIGHT_STYLE,
      center: [22, 26],
      zoom: 1.55,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'bottom-right');

    map.on('load', () => {
      attachDataLayers(map, filteredGeo);
      setMapReady(true);
    });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update theme style
  const prevThemeRef = useRef(theme);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    setMapReady(false);
    map.setStyle(theme === 'dark' ? DARK_STYLE : LIGHT_STYLE);
    map.once('styledata', () => {
      if (isGlobe) {
        try {
          (map as any).setProjection({ type: 'globe' });
        } catch {
          // ignore older fallback
        }
      }
      attachDataLayers(map, filteredGeo);
      setMapReady(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  // Update GeoJSON when filters change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const src = map.getSource('humanoid-data') as maplibregl.GeoJSONSource | undefined;
    if (src) {
      src.setData(filteredGeo as any);
    }
  }, [filteredGeo, mapReady]);

  // Toggle 2D / 3D Globe
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    try {
      (map as any).setProjection({ type: isGlobe ? 'globe' : 'mercator' });
    } catch {
      // ignore if projection unsupported
    }
  }, [isGlobe, mapReady]);

  // Fly to selected entity
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selected) return;
    map.flyTo({
      center: [selected.lng, selected.lat],
      zoom: selected.layer === 'country' ? 3.6 : 6.2,
      speed: 1.25,
      essential: true,
    });
  }, [selected]);

  const toggleLayer = (key: LayerKey) => {
    setEnabledLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetView = () => {
    setRegionFilter('ALL');
    setFormFactorFilter('ALL');
    setSearchQuery('');
    setEnabledLayers({
      country: true,
      robot_oem: true,
      institution: true,
      opensource: true,
      investment: true,
      policy: true,
    });
    onSelect(null);
    mapRef.current?.flyTo({ center: [22, 26], zoom: 1.55, speed: 1.2 });
  };

  return (
    <div className="map-wrapper">
      <div ref={containerRef} className="map-canvas" />

      {/* Top KPI Strip */}
      <div className="kpi-strip">
        <div className="kpi-chip">
          <strong>{data.countries.length}</strong>
          <span>{t('layer_countries', 'Countries')}</span>
        </div>
        <div className="kpi-chip">
          <strong style={{ color: '#c084fc' }}>{data.robots.length}</strong>
          <span>{t('layer_robots', 'Robots')}</span>
        </div>
        <div className="kpi-chip">
          <strong style={{ color: '#34d399' }}>{data.institutions.length}</strong>
          <span>{t('layer_institutions', 'Universities')}</span>
        </div>
        <div className="kpi-chip">
          <strong style={{ color: '#fbbf24' }}>{data.papers.length}</strong>
          <span>{t('metric_papers', 'Papers')}</span>
        </div>
        <div className="kpi-chip">
          <strong style={{ color: '#fb7185' }}>{data.opensource.length}</strong>
          <span>{t('layer_opensource', 'Repos')}</span>
        </div>
        <div className="kpi-chip">
          <strong>30</strong>
          <span>Locales</span>
        </div>
      </div>

      {/* Collapsible Layer & Filter Dock */}
      {!dockOpen ? (
        <button type="button" className="map-dock-toggle" onClick={() => setDockOpen(true)}>
          <SlidersHorizontal size={15} />
          <span>Layers & Filters</span>
        </button>
      ) : (
        <div className="map-dock">
          <div className="dock-header">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Layers size={14} /> Layers ({filteredGeo.features.length})
            </span>
            <button
              type="button"
              className="icon-btn"
              style={{ width: 24, height: 24 }}
              onClick={() => setDockOpen(false)}
              aria-label="Collapse controls"
            >
              <X size={13} />
            </button>
          </div>

          <div className="search-box">
            <Search size={14} />
            <input
              type="text"
              className="search-input"
              placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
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
                  className="search-item"
                  onClick={() => {
                    onSelect({
                      layer: h.layer,
                      id: h.id,
                      lat: h.lat,
                      lng: h.lng,
                      country_code: h.cc,
                    });
                    setSearchQuery('');
                  }}
                >
                  <span className="dot" style={{ background: LAYER_META[h.layer].color }} />
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontWeight: 600, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                      {h.label}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{h.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="layer-list">
            {ALL_LAYERS.map((key) => {
              const m = LAYER_META[key];
              const active = enabledLayers[key];
              return (
                <div
                  key={key}
                  className={`layer-row ${active ? 'enabled' : ''}`}
                  onClick={() => toggleLayer(key)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="layer-row-left">
                    <span className="dot" style={{ background: active ? m.color : '#475569' }} />
                    <span>{t(m.labelKey, m.fallbackLabel)}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="layer-count">{layerCounts[key]}</span>
                    <Eye size={13} color={active ? m.color : '#64748b'} />
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <div className="dock-header" style={{ marginBottom: 6 }}>
              Region
            </div>
            <select
              className="dock-select"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
            >
              <option value="ALL">{t('filter_all', 'All Regions')}</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="dock-header" style={{ marginBottom: 6 }}>
              Robot Form Factor
            </div>
            <select
              className="dock-select"
              value={formFactorFilter}
              onChange={(e) => setFormFactorFilter(e.target.value)}
            >
              <option value="ALL">All Form Factors</option>
              <option value="bipedal_humanoid">Bipedal Humanoid</option>
              <option value="wheeled_humanoid">Wheeled Humanoid</option>
              <option value="upper_body_humanoid">Upper-Body Humanoid</option>
              <option value="android">Android</option>
              <option value="quadruped_cheetahroid">Cheetaroid / Quadruped Ref.</option>
            </select>
          </div>

          <div className="dock-actions">
            <button
              type="button"
              className={`pill-btn ${isGlobe ? 'active' : ''}`}
              onClick={() => setIsGlobe((g) => !g)}
            >
              <Globe size={13} />
              <span>{isGlobe ? '3D Globe' : '2D Map'}</span>
            </button>
            <button type="button" className="pill-btn" onClick={resetView}>
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}

      {/* Hover Tooltip */}
      {tooltip && (
        <div className="map-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          <strong style={{ color: tooltip.color }}>{tooltip.title}</strong>
          <span>{tooltip.sub}</span>
        </div>
      )}

      {/* Detail Slide-Over Drawer */}
      <DetailDrawer
        selected={selected}
        data={data}
        onClose={() => onSelect(null)}
        onSelect={onSelect}
        formatNumber={formatNumber}
        formatUSD={formatUSD}
        t={t}
      />
    </div>
  );
}
