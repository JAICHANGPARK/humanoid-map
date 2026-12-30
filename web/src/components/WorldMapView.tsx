import { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { Search, SlidersHorizontal, X } from 'lucide-react';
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
  locale: string;
  selected: SelectedEntity | null;
  onSelect: (entity: SelectedEntity | null) => void;
  t: (key: string, fallback?: string) => string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formFactorLabel: (ff: string) => string;
  stageLabel: (stage: string) => string;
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

const LIGHT_STYLE = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';
const DARK_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

function featureId(props: Record<string, any>): string {
  const layer = props.layer as LayerKey;
  if (layer === 'country') return props.country_code;
  if (layer === 'institution') return props.openalex_id;
  return props.id;
}

function featureLabel(props: Record<string, any>): string {
  return props.localized_name || props.name_en || props.name || props.entity || props.title || props.id || '';
}

export function WorldMapView({
  data,
  theme,
  locale,
  selected,
  onSelect,
  t,
  countryName,
  formFactorLabel,
  stageLabel,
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
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; title: string; sub: string } | null>(null);

  const regions = useMemo(
    () => Array.from(new Set(data.countries.map((c) => c.region))).sort(),
    [data.countries]
  );

  const countryRegionMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of data.countries) m.set(c.country_code, c.region);
    return m;
  }, [data.countries]);

  const topCountries = useMemo(
    () => [...data.countries].sort((a, b) => b.humanoid_works_2020_2026 - a.humanoid_works_2020_2026).slice(0, 10),
    [data.countries]
  );

  const filteredGeo = useMemo<GeoJsonFC>(() => {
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
        return {
          ...f,
          properties: {
            ...p,
            localized_name: localized,
            map_label: mapLabel,
            localized_layer: t(LAYER_META[layer]?.labelKey || layer, LAYER_META[layer]?.fallbackLabel || layer),
          },
        };
      });
    return { type: 'FeatureCollection', features };
  }, [data.allLayersGeo, enabledLayers, regionFilter, formFactorFilter, countryRegionMap, countryName, locale, t]);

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
      const localized = layer === 'country' ? countryName(p.country_code, p.name_en) : p.name || p.entity || p.title || '';
      const rawEn = p.name_en || p.name || p.entity || p.title || '';
      const sub = `${p.company || p.org || p.city || p.region || ''} ${countryName(p.country_code || '')}`.trim();
      if (
        localized.toLowerCase().includes(q) ||
        rawEn.toLowerCase().includes(q) ||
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
      if (hits.length >= 10) break;
    }
    return hits;
  }, [searchQuery, data.allLayersGeo, countryName]);

  const attachDataLayers = (map: maplibregl.Map, geo: GeoJsonFC, currentTheme: 'dark' | 'light') => {
    const cCountry = currentTheme === 'dark' ? '#60A5FA' : '#1D4ED8';
    const cRobot = currentTheme === 'dark' ? '#FB923C' : '#C2410C';
    const cInst = currentTheme === 'dark' ? '#2DD4BF' : '#0F766E';
    const cOs = currentTheme === 'dark' ? '#FBBF24' : '#B45309';
    const cInv = currentTheme === 'dark' ? '#FB7185' : '#BE123C';
    const cPol = currentTheme === 'dark' ? '#818CF8' : '#4338CA';
    const stroke = currentTheme === 'dark' ? '#11151C' : '#FFFFFF';
    const textInk = currentTheme === 'dark' ? '#E8EDF5' : '#11161F';
    const halo = currentTheme === 'dark' ? '#11151C' : '#FFFFFF';

    if (map.getSource('humanoid-data')) {
      (map.getSource('humanoid-data') as maplibregl.GeoJSONSource).setData(geo as any);
      return;
    }

    map.addSource('humanoid-data', { type: 'geojson', data: geo as any });

    map.addLayer({
      id: 'layer-country-halo',
      type: 'circle',
      source: 'humanoid-data',
      filter: ['==', ['get', 'layer'], 'country'],
      paint: {
        'circle-color': cCountry,
        'circle-opacity': currentTheme === 'dark' ? 0.14 : 0.09,
        'circle-stroke-color': cCountry,
        'circle-stroke-opacity': currentTheme === 'dark' ? 0.35 : 0.25,
        'circle-stroke-width': 1,
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'humanoid_works_2020_2026'], 500],
          100,
          12,
          2500,
          20,
          6000,
          28,
          13000,
          38,
        ],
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
          cCountry,
          'robot_oem',
          cRobot,
          'institution',
          cInst,
          'opensource',
          cOs,
          'investment',
          cInv,
          'policy',
          cPol,
          '#64748b',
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
            10,
            13000,
            13,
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
            11,
          ],
          'robot_oem',
          6.5,
          'institution',
          5.8,
          'opensource',
          5.5,
          'policy',
          6,
          5.5,
        ],
        'circle-opacity': 0.92,
        'circle-stroke-width': 1.5,
        'circle-stroke-color': stroke,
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
        'text-offset': [0, 1.4],
        'text-anchor': 'top',
        'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
        'text-allow-overlap': false,
      },
      paint: {
        'text-color': textInk,
        'text-halo-color': halo,
        'text-halo-width': 1.4,
      },
    });

    map.on('mouseenter', 'layer-points', () => {
      map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mousemove', 'layer-points', (e) => {
      const f = e.features?.[0];
      if (!f) return;
      const p = (f.properties || {}) as Record<string, any>;
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        title: featureLabel(p),
        sub: `${p.localized_layer || p.layer} · ${p.city || p.region || p.country_code || ''}`,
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
      const [lng, lat] = f.geometry.coordinates;
      onSelect({
        layer: p.layer as LayerKey,
        id: featureId(p),
        lat,
        lng,
        country_code: p.country_code || '',
      });
    });
  };

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: theme === 'dark' ? DARK_STYLE : LIGHT_STYLE,
      center: [22, 24],
      zoom: 1.55,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'bottom-right');
    map.on('load', () => {
      attachDataLayers(map, filteredGeo, theme);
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
          // ignore
        }
      }
      attachDataLayers(map, filteredGeo, theme);
      setMapReady(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const src = map.getSource('humanoid-data') as maplibregl.GeoJSONSource | undefined;
    if (src) src.setData(filteredGeo as any);
  }, [filteredGeo, mapReady, locale]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    try {
      (map as any).setProjection({ type: isGlobe ? 'globe' : 'mercator' });
    } catch {
      // ignore
    }
  }, [isGlobe, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selected) return;
    map.flyTo({
      center: [selected.lng, selected.lat],
      zoom: selected.layer === 'country' ? 3.5 : 5.8,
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
    mapRef.current?.flyTo({ center: [22, 24], zoom: 1.55, speed: 1.1 });
  };

  return (
    <div className="atlas-layout">
      <aside className={`atlas-rail ${mobileRailOpen ? 'open' : ''}`} aria-label={t('layers', 'Layers')}>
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

        <div className="summary-grid">
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.countries.length)}</span>
            <span className="summary-caption">{t('layer_countries', 'Countries')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.robots.length)}</span>
            <span className="summary-caption">{t('layer_robots', 'Robots')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.institutions.length)}</span>
            <span className="summary-caption">{t('layer_institutions', 'Universities')}</span>
          </div>
          <div className="summary-cell">
            <span className="summary-num num">{formatNumber(data.papers.length)}</span>
            <span className="summary-caption">{t('papers', 'Papers')}</span>
          </div>
        </div>

        <div className="rail-section">
          <div className="rail-controls-row">
            <span className="rail-label">{t('layers', 'Layers')}</span>
            <span className="layer-total num">{formatNumber(filteredGeo.features.length)}</span>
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

          <div className="rail-controls-row" style={{ marginTop: 6 }}>
            <div className="segmented" role="group" aria-label="Projection">
              <button
                type="button"
                className={`seg-btn ${!isGlobe ? 'active' : ''}`}
                onClick={() => setIsGlobe(false)}
              >
                {t('map_2d', '2D map')}
              </button>
              <button
                type="button"
                className={`seg-btn ${isGlobe ? 'active' : ''}`}
                onClick={() => setIsGlobe(true)}
              >
                {t('map_3d', '3D globe')}
              </button>
            </div>
            <button type="button" className="text-action" onClick={resetAll}>
              {t('reset', 'Reset')}
            </button>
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
                <span>{countryName(c.country_code, c.name_en)}</span>
                <span className="layer-total num">{formatNumber(c.humanoid_works_2020_2026)}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="map-stage">
        <button
          type="button"
          className="mobile-rail-trigger"
          onClick={() => setMobileRailOpen(true)}
        >
          <SlidersHorizontal size={15} />
          <span>{t('open_filters', 'Filters')}</span>
        </button>

        <div ref={containerRef} className="map-canvas" />

        {tooltip && (
          <div className="map-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
            <strong>{tooltip.title}</strong>
            <span>{tooltip.sub}</span>
          </div>
        )}
      </div>

      <DetailDrawer
        selected={selected}
        data={data}
        onClose={() => onSelect(null)}
        onSelect={onSelect}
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
