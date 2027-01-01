import { useEffect, useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Layers,
  LayoutGrid,
  MapPin,
  Network,
  RotateCcw,
  Search,
  Star,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { OpenSourceRecord, OssGraphDataset, PaperRecord, SoftwareStackDataset } from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { DonutChart, HorizontalBarChart, ScatterPlotChart, StackedColumnChart } from './Charts';

const OSS_CAT_COLOR: Record<string, string> = {
  simulation_rl: '#1D4ED8',
  vla_models: '#6D28D9',
  wbc_control: '#0F766E',
  teleoperation: '#C2410C',
  open_hardware: '#B45309',
  datasets: '#BE123C',
};

const REL_META: Record<string, { color: string; dash?: string; key: string; fallback: string }> = {
  builds_on: { color: '#1D4ED8', key: 'rel_builds_on', fallback: 'Builds on' },
  same_ecosystem: { color: '#0F766E', dash: '5 3', key: 'rel_same_ecosystem', fallback: 'Same ecosystem' },
  shared_paper: { color: '#C2410C', key: 'rel_shared_paper', fallback: 'Shared paper' },
  shared_platform: { color: '#94A3B8', dash: '2 3', key: 'rel_shared_platform', fallback: 'Shared robot' },
};

interface OpenSourceViewProps {
  repos: OpenSourceRecord[];
  ossGraph: OssGraphDataset;
  softwareStack: SoftwareStackDataset;
  papers: PaperRecord[];
  locale: string;
  initialFocusRepoId?: string | null;
  onClearFocusRepo?: () => void;
  onLocate: (repo: OpenSourceRecord) => void;
  countryName: (cc: string, fallbackEn?: string) => string;
  t: (key: string, fallback?: string) => string;
}

const CATEGORIES = [
  { id: 'ALL', key: 'all', fallback: 'All' },
  { id: 'open_hardware', key: 'oss_hardware', fallback: 'Hardware' },
  { id: 'simulation_rl', key: 'oss_simulation', fallback: 'Simulation' },
  { id: 'wbc_control', key: 'oss_control', fallback: 'Control' },
  { id: 'vla_models', key: 'track_vla', fallback: 'VLA' },
  { id: 'datasets', key: 'oss_datasets', fallback: 'Datasets' },
  { id: 'teleoperation', key: 'oss_teleop', fallback: 'Teleop' },
];

export function OpenSourceView({
  repos,
  ossGraph,
  softwareStack,
  papers,
  locale,
  initialFocusRepoId,
  onClearFocusRepo,
  onLocate,
  countryName,
  t,
}: OpenSourceViewProps) {
  const [viewMode, setViewMode] = useState<'directory' | 'stack' | 'graph'>(initialFocusRepoId ? 'graph' : 'directory');
  const [cat, setCat] = useState('ALL');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [techFilter, setTechFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'stars' | 'updated' | 'name'>('stars');
  const [query, setQuery] = useState('');
  const [onlyWithPaper, setOnlyWithPaper] = useState(false);
  const [limit, setLimit] = useState(48);
  const [catMetric, setCatMetric] = useState<'repos' | 'stars'>('repos');
  const [stackChartMode, setStackChartMode] = useState<'layer' | 'license'>('layer');
  const [swLayerFilter, setSwLayerFilter] = useState('ALL');

  const [relFilter, setRelFilter] = useState<string>('ALL');
  const [graphQuery, setGraphQuery] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(initialFocusRepoId || 'mujoco');
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (initialFocusRepoId) {
      setViewMode('graph');
      setSelectedNodeId(initialFocusRepoId);
      onClearFocusRepo?.();
    }
  }, [initialFocusRepoId, onClearFocusRepo]);

  const repoById = useMemo(() => new Map(repos.map((r) => [r.id, r])), [repos]);
  const paperById = useMemo(() => new Map(papers.map((p) => [p.id, p])), [papers]);
  const graphNodeById = useMemo(() => new Map(ossGraph.nodes.map((n) => [n.id, n])), [ossGraph.nodes]);

  const countries = useMemo(
    () => Array.from(new Set(repos.map((r) => r.country_code))).sort(),
    [repos]
  );

  const visibleEdges = useMemo(
    () =>
      ossGraph.edges.filter((e) => {
        if (relFilter !== 'ALL' && e.relation !== relFilter) return false;
        if (cat !== 'ALL') {
          const sn = graphNodeById.get(e.source);
          const tn = graphNodeById.get(e.target);
          if (sn?.category !== cat && tn?.category !== cat) return false;
        }
        return true;
      }),
    [ossGraph.edges, relFilter, cat, graphNodeById]
  );

  const activeNodeNeighbors = useMemo(() => {
    const nbrs = new Set<string>();
    if (!selectedNodeId) return nbrs;
    for (const e of visibleEdges) {
      if (e.source === selectedNodeId) nbrs.add(e.target);
      else if (e.target === selectedNodeId) nbrs.add(e.source);
    }
    return nbrs;
  }, [selectedNodeId, visibleEdges]);

  const selectedRepo = selectedNodeId ? repoById.get(selectedNodeId) || null : null;
  const selectedNode = selectedNodeId ? graphNodeById.get(selectedNodeId) || null : null;

  const groupedNeighbors = useMemo(() => {
    const groups: Record<string, { id: string; name: string; label: string; dir: string }[]> = {
      builds_on: [],
      same_ecosystem: [],
      shared_paper: [],
      shared_platform: [],
    };
    if (!selectedNodeId) return groups;
    for (const e of ossGraph.edges) {
      if (e.source !== selectedNodeId && e.target !== selectedNodeId) continue;
      const otherId = e.source === selectedNodeId ? e.target : e.source;
      const other = graphNodeById.get(otherId);
      if (!other) continue;
      const dir = e.relation === 'builds_on' ? (e.source === selectedNodeId ? '→' : '←') : '↔';
      if (!groups[e.relation]) groups[e.relation] = [];
      groups[e.relation].push({ id: otherId, name: other.name, label: e.label, dir });
    }
    return groups;
  }, [selectedNodeId, ossGraph.edges, graphNodeById]);

  const graphSearchHits = useMemo(() => {
    const q = graphQuery.trim().toLowerCase();
    if (!q) return [];
    return ossGraph.nodes
      .filter((n) => `${n.name} ${n.org} ${n.category}`.toLowerCase().includes(q))
      .slice(0, 6);
  }, [ossGraph.nodes, graphQuery]);

  const categoryDonut = useMemo(() => {
    const totals = new Map<string, number>();
    for (const r of repos) {
      totals.set(r.category, (totals.get(r.category) || 0) + (catMetric === 'stars' ? (r.stars || 0) : 1));
    }
    return CATEGORIES.filter((c) => c.id !== 'ALL')
      .map((c) => ({
        id: c.id,
        label: t(c.key, c.fallback),
        value: totals.get(c.id) || 0,
        color: OSS_CAT_COLOR[c.id] || '#64748B',
      }))
      .sort((a, b) => b.value - a.value);
  }, [repos, catMetric, t]);

  const totalMetricVal = useMemo(
    () => categoryDonut.reduce((s, x) => s + x.value, 0),
    [categoryDonut]
  );

  const topOssCountries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      counts.set(r.country_code, (counts.get(r.country_code) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, [repos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = repos.filter((r) => {
      if (cat !== 'ALL' && r.category !== cat) return false;
      if (countryFilter !== 'ALL' && r.country_code !== countryFilter) return false;
      if (techFilter !== 'ALL' && !(r.tech_stack || []).includes(techFilter)) return false;
      if (swLayerFilter !== 'ALL' && r.sw_layer !== swLayerFilter) return false;
      if (onlyWithPaper && (!r.paper_urls || r.paper_urls.length === 0)) return false;
      if (
        q &&
        !`${r.name} ${r.org} ${r.summary} ${r.platforms.join(' ')} ${(r.topics || []).join(' ')} ${(r.tech_stack || []).join(' ')} ${countryName(r.country_code)}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'updated') return (b.pushed_at || '').localeCompare(a.pushed_at || '');
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.stars ?? 0) - (a.stars ?? 0);
    });
  }, [repos, cat, countryFilter, techFilter, swLayerFilter, onlyWithPaper, sortBy, query, countryName]);

  const isKo = locale.startsWith('ko');
  const swLayerOrLicenseItems = useMemo(() => {
    if (stackChartMode === 'layer') {
      const counts = new Map<string, number>();
      for (const r of repos) {
        if (r.sw_layer) counts.set(r.sw_layer, (counts.get(r.sw_layer) || 0) + 1);
      }
      const palette = ['#1D4ED8', '#0F766E', '#6D28D9', '#C2410C', '#B45309', '#BE123C', '#0284C7', '#475569'];
      return softwareStack.layers.map((l, i) => ({
        id: l.id,
        badge: l.code,
        label: isKo ? l.name_ko : l.name_en,
        value: counts.get(l.id) || 0,
        color: palette[i % palette.length],
      }));
    }
    const counts = new Map<string, number>();
    for (const r of repos) {
      const raw = (r.license || '').trim();
      const norm =
        !raw || raw.toLowerCase().includes('see repo') || raw.toLowerCase().includes('check repo')
          ? 'Other / See repo'
          : raw.toLowerCase().includes('custom')
            ? 'Custom'
            : raw;
      counts.set(norm, (counts.get(norm) || 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([k, v]) => ({
        id: k,
        label: k,
        value: v,
        color: k === 'Apache-2.0' ? '#1D4ED8' : k === 'MIT' ? '#0F766E' : '#64748B',
      }));
  }, [repos, softwareStack.layers, stackChartMode, isKo]);

  const repoScatterPoints = useMemo(() => {
    return [...repos]
      .filter((r) => (r.stars || 0) > 0 && (r.forks || 0) > 0)
      .sort((a, b) => (b.stars || 0) - (a.stars || 0))
      .slice(0, 80)
      .map((r) => ({
        id: r.id,
        label: r.name,
        sublabel: `${r.org} · ${countryName(r.country_code)}`,
        x: r.stars as number,
        y: r.forks as number,
        color: OSS_CAT_COLOR[r.category] || '#64748B',
        group: r.category,
        meta: `${r.license} · ${r.language || ''}`,
      }));
  }, [repos, countryName]);

  const jumpToTech = (tag: string) => {
    setTechFilter((prev) => (prev === tag && viewMode === 'directory' ? 'ALL' : tag));
    setViewMode('directory');
    setLimit(48);
  };

  const topTechTags = softwareStack.tech_counts.slice(0, 18);
  const maxTechCount = Math.max(1, topTechTags[0]?.count || 1);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_opensource', 'Open source')}</h1>
            <p className="page-subtitle">
              <span className="num">{filtered.length}</span> / <span className="num">{repos.length}</span> ·{' '}
              <span className="num">{ossGraph.stats.repos_with_papers}</span> {t('with_linked_paper', 'With linked paper')} ·{' '}
              <span className="num">{ossGraph.stats.total_edges}</span> edges
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <div className="segmented" role="group" aria-label="View mode">
              <button
                type="button"
                className={`seg-btn ${viewMode === 'stack' ? 'active' : ''}`}
                aria-pressed={viewMode === 'stack'}
                onClick={() => setViewMode('stack')}
              >
                <Layers size={13} style={{ marginInlineEnd: 4 }} />
                {t('oss_stack_view', 'Tech stack')}
              </button>
              <button
                type="button"
                className={`seg-btn ${viewMode === 'graph' ? 'active' : ''}`}
                aria-pressed={viewMode === 'graph'}
                onClick={() => setViewMode('graph')}
              >
                <Network size={13} style={{ marginInlineEnd: 4 }} />
                {t('oss_graph_view', 'Relationship graph')}
              </button>
              <button
                type="button"
                className={`seg-btn ${viewMode === 'directory' ? 'active' : ''}`}
                aria-pressed={viewMode === 'directory'}
                onClick={() => setViewMode('directory')}
              >
                <LayoutGrid size={13} style={{ marginInlineEnd: 4 }} />
                {t('oss_directory_view', 'Directory')}
              </button>
            </div>
            <div className="segmented" role="group" aria-label="Category">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`seg-btn ${cat === c.id ? 'active' : ''}`}
                  aria-pressed={cat === c.id}
                  onClick={() => { setCat(c.id); setLimit(48); }}
                >
                  {t(c.key, c.fallback)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 8-Layer Humanoid Software & Open-Source Tech Stack View */}
        {viewMode === 'stack' && (
          <section className="sw-stack-section" style={{ marginBottom: 28 }}>
            <div className="chart-card" style={{ marginBottom: 20 }}>
              <div className="chart-head" style={{ flexWrap: 'wrap', gap: 10 }}>
                <h2 className="section-heading" style={{ margin: 0 }}>
                  {t('oss_stack_layers_title', '8-layer robotics software architecture (Hardware to Physical AI)')}
                </h2>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  <span className="num">{softwareStack.total_repos}</span> repos ·{' '}
                  <span className="num">{softwareStack.tech_counts.length}</span> technologies
                </span>
              </div>
              <div className="sw-stack-grid">
                {softwareStack.layers.map((layer) => (
                  <article key={layer.id} className="sw-layer-card">
                    <div className="sw-layer-head">
                      <span className="sw-layer-code">{layer.code}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 className="sw-layer-title">{isKo ? layer.name_ko : layer.name_en}</h3>
                        <div className="sw-layer-meta num">
                          {layer.repo_count} repos · {layer.total_stars.toLocaleString()} ★
                        </div>
                      </div>
                    </div>
                    <p className="sw-layer-purpose">{isKo ? layer.purpose_ko : layer.purpose_en}</p>
                    <div className="tech-stack-chips">
                      {layer.core_technologies.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          className={`tech-chip-btn ${techFilter === tech ? 'active' : ''}`}
                          onClick={() => jumpToTech(tech)}
                        >
                          {tech}
                        </button>
                      ))}
                    </div>
                    <div className="sw-std-tags">
                      {layer.key_standards.map((std) => (
                        <span key={std} className="sw-std-tag">{std}</span>
                      ))}
                    </div>
                    <div className="sw-rep-repos">
                      {layer.representative_repo_ids.map((rid) => {
                        const r = repoById.get(rid);
                        if (!r) return null;
                        return (
                          <button
                            key={rid}
                            type="button"
                            className="oss-neighbor-chip"
                            onClick={() => {
                              if (graphNodeById.has(r.id)) {
                                setSelectedNodeId(r.id);
                                setViewMode('graph');
                              } else {
                                window.open(r.repo_url, '_blank', 'noreferrer');
                              }
                            }}
                          >
                            {r.name}
                          </button>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-head" style={{ flexWrap: 'wrap', gap: 10 }}>
                <h2 className="section-heading" style={{ margin: 0 }}>
                  {t('oss_tech_stack_title', 'Humanoid software & open-source tech stack')}
                </h2>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Top {topTechTags.length} technologies by adoption
                </span>
              </div>
              <div className="price-compare-list">
                {topTechTags.map((item) => {
                  const pct = Math.max(6, Math.round((item.count / maxTechCount) * 100));
                  return (
                    <button
                      key={item.tag}
                      type="button"
                      className="price-compare-row"
                      onClick={() => jumpToTech(item.tag)}
                    >
                      <span className="price-robot-name">
                        <strong>{item.tag}</strong>
                      </span>
                      <span className="price-bar-track">
                        <span className="price-bar-fill" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
                      </span>
                      <span className="price-bar-val num">
                        {item.count} repos
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Interactive Open-Source Relationship Graph */}
        {viewMode === 'graph' && (
          <section className="oss-graph-section">
            <div className="oss-graph-toolbar">
              <div className="segmented" role="group" aria-label="Relation filter">
                <button
                  type="button"
                  className={`seg-btn ${relFilter === 'ALL' ? 'active' : ''}`}
                  aria-pressed={relFilter === 'ALL'}
                  onClick={() => setRelFilter('ALL')}
                >
                  {t('all', 'All')} ({ossGraph.edges.length})
                </button>
                {Object.entries(REL_META).map(([rel, rm]) => (
                  <button
                    key={rel}
                    type="button"
                    className={`seg-btn ${relFilter === rel ? 'active' : ''}`}
                    aria-pressed={relFilter === rel}
                    onClick={() => setRelFilter(rel)}
                  >
                    <span className="series-dot" style={{ background: rm.color, marginInlineEnd: 5 }} />
                    {t(rm.key, rm.fallback)} ({ossGraph.stats.edges_by_relation[rel] || 0})
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 6, alignItems: 'center', position: 'relative' }}>
                <div className="search-wrap oss-graph-search">
                  <Search size={14} aria-hidden="true" />
                  <input
                    type="text"
                    className="text-input"
                    placeholder="Focus repo..."
                    aria-label="Focus repository in graph"
                    value={graphQuery}
                    onChange={(e) => setGraphQuery(e.target.value)}
                  />
                </div>
                {graphSearchHits.length > 0 && (
                  <div className="oss-search-popover">
                    {graphSearchHits.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => {
                          setSelectedNodeId(h.id);
                          setGraphQuery('');
                        }}
                      >
                        <span className="series-dot" style={{ background: OSS_CAT_COLOR[h.category] }} />
                        <span>{h.name}</span>
                      </button>
                    ))}
                  </div>
                )}
                <button type="button" className="icon-btn" onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))} aria-label="Zoom in">
                  <ZoomIn size={15} />
                </button>
                <button type="button" className="icon-btn" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.2).toFixed(2)))} aria-label="Zoom out">
                  <ZoomOut size={15} />
                </button>
                <button type="button" className="icon-btn" onClick={() => { setZoom(1); setSelectedNodeId('mujoco'); setRelFilter('ALL'); setCat('ALL'); }} aria-label="Reset graph">
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>

            <div className="oss-graph-grid">
              <div className="oss-graph-stage">
                <svg
                  viewBox={`0 0 ${ossGraph.width} ${ossGraph.height}`}
                  className="oss-graph-svg"
                  role="img"
                  aria-label={t('oss_graph_title', 'Open-source ecosystem relationship graph')}
                >
                  <defs>
                    <marker id="oss-arrow" viewBox="0 0 10 10" refX="14" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M0,1 L10,5 L0,9 z" fill="#1D4ED8" fillOpacity="0.7" />
                    </marker>
                  </defs>
                  <g transform={`translate(${(ossGraph.width * (1 - zoom)) / 2}, ${(ossGraph.height * (1 - zoom)) / 2}) scale(${zoom})`}>
                    {visibleEdges.map((e, idx) => {
                      const s = graphNodeById.get(e.source);
                      const tn = graphNodeById.get(e.target);
                      if (!s || !tn) return null;
                      const rm = REL_META[e.relation] || REL_META.shared_platform;
                      const isIncident =
                        selectedNodeId !== null && (e.source === selectedNodeId || e.target === selectedNodeId);
                      const dimmed = selectedNodeId !== null && !isIncident;
                      return (
                        <line
                          key={`${e.source}-${e.target}-${e.relation}-${idx}`}
                          x1={s.x}
                          y1={s.y}
                          x2={tn.x}
                          y2={tn.y}
                          stroke={rm.color}
                          strokeWidth={isIncident ? 2.1 : 1.05}
                          strokeDasharray={rm.dash}
                          strokeOpacity={dimmed ? 0.08 : isIncident ? 0.92 : 0.38}
                          markerEnd={e.relation === 'builds_on' && !dimmed ? 'url(#oss-arrow)' : undefined}
                        />
                      );
                    })}

                    {ossGraph.nodes.map((n) => {
                      const col = OSS_CAT_COLOR[n.category] || '#64748B';
                      const r = Math.max(5.5, Math.min(15, 3.6 + Math.log10(Math.max(10, n.stars)) * 2.1));
                      const isSel = n.id === selectedNodeId;
                      const isNbr = activeNodeNeighbors.has(n.id);
                      const catMatch = cat === 'ALL' || n.category === cat;
                      const dimmed = (selectedNodeId !== null && !isSel && !isNbr) || !catMatch;
                      const showLabel = isSel || isNbr || n.degree >= 6 || n.stars >= 12000;
                      return (
                        <g
                          key={n.id}
                          style={{ cursor: 'pointer', opacity: dimmed ? 0.2 : 1 }}
                          onClick={() => setSelectedNodeId((prev) => (prev === n.id ? null : n.id))}
                        >
                          {n.linked_paper_count > 0 && (
                            <circle cx={n.x} cy={n.y} r={r + 3} fill="none" stroke="#C2410C" strokeWidth={1.1} strokeOpacity={0.75} />
                          )}
                          <circle
                            cx={n.x}
                            cy={n.y}
                            r={isSel ? r + 2 : r}
                            fill={col}
                            stroke={isSel ? '#111827' : '#FFFFFF'}
                            strokeWidth={isSel ? 2.2 : 1.2}
                          />
                          {showLabel && (
                            <text
                              x={n.x}
                              y={n.y - r - 4}
                              textAnchor="middle"
                              className="oss-node-label"
                              fontWeight={isSel ? 700 : 500}
                            >
                              {n.name.length > 20 ? n.name.slice(0, 19) + '…' : n.name}
                            </text>
                          )}
                          <title>{`${n.name} (${n.org}) · ★${n.stars.toLocaleString()} · ${n.degree} connections`}</title>
                        </g>
                      );
                    })}
                  </g>
                </svg>
                <div className="oss-graph-hint">
                  Orange ring = linked paper(s) · Click any node to highlight its 1-hop dependencies
                </div>
              </div>

              <aside className="oss-inspector">
                {selectedRepo && selectedNode ? (
                  <>
                    <div className="oss-inspector-head">
                      <span className="type-tag" style={{ background: OSS_CAT_COLOR[selectedRepo.category], color: '#fff', border: 'none' }}>
                        {selectedRepo.category.replaceAll('_', ' ')}
                      </span>
                      <span className="star-pill num">
                        <Star size={12} fill="currentColor" /> {(selectedRepo.stars || 0).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="oss-inspector-title">{selectedRepo.name}</h3>
                    <div className="dir-item-meta">
                      {selectedRepo.org} · {countryName(selectedRepo.country_code)} · {selectedRepo.license}
                    </div>
                    <p className="oss-inspector-body">{selectedRepo.summary}</p>
                    {(selectedRepo.tech_stack?.length || 0) > 0 && (
                      <div className="tech-stack-chips" style={{ marginBottom: 10 }}>
                        {(selectedRepo.tech_stack || []).map((tech) => (
                          <button
                            key={tech}
                            type="button"
                            className="tech-chip-btn"
                            onClick={() => jumpToTech(tech)}
                          >
                            {tech}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="inline-links">
                      <a href={selectedRepo.repo_url} target="_blank" rel="noreferrer" className="text-action" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        {t('view_on_github', 'View on GitHub')} <ExternalLink size={12} />
                      </a>
                      <button type="button" className="text-action" onClick={() => onLocate(selectedRepo)} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <MapPin size={12} /> {t('show_on_map', 'Show on map')}
                      </button>
                    </div>

                    {(selectedRepo.paper_urls?.length || 0) > 0 && (
                      <div className="oss-inspector-block">
                        <h4>{t('linked_papers_badge', 'Linked papers')} ({selectedRepo.paper_urls!.length})</h4>
                        <div className="oss-inspector-list">
                          {(selectedRepo.linked_paper_ids || []).map((pid) => {
                            const p = paperById.get(pid);
                            if (!p) return null;
                            return (
                              <a key={pid} href={p.url} target="_blank" rel="noreferrer" className="paper-link-chip">
                                <FileText size={11} />
                                <span>{p.title.length > 52 ? p.title.slice(0, 51) + '…' : p.title}</span>
                              </a>
                            );
                          })}
                          {(selectedRepo.paper_urls || [])
                            .filter((u) => !(selectedRepo.linked_paper_ids || []).some((pid) => paperById.get(pid)?.url === u))
                            .slice(0, 4)
                            .map((u) => (
                              <a key={u} href={u} target="_blank" rel="noreferrer" className="paper-link-chip">
                                <FileText size={11} />
                                <span>{u.includes('arxiv.org') ? `arXiv:${u.split('/').pop()}` : u.replace(/^https?:\/\//, '').slice(0, 40)}</span>
                              </a>
                            ))}
                        </div>
                      </div>
                    )}

                    {Object.entries(groupedNeighbors).map(([rel, items]) => {
                      if (!items.length) return null;
                      const rm = REL_META[rel] || REL_META.shared_platform;
                      return (
                        <div key={rel} className="oss-inspector-block">
                          <h4>
                            <span className="series-dot" style={{ background: rm.color, marginInlineEnd: 5 }} />
                            {t(rm.key, rm.fallback)} ({items.length})
                          </h4>
                          <div className="oss-neighbor-chips">
                            {items.slice(0, 12).map((it) => (
                              <button
                                key={`${rel}-${it.id}-${it.dir}`}
                                type="button"
                                className="oss-neighbor-chip"
                                onClick={() => setSelectedNodeId(it.id)}
                              >
                                <span style={{ color: rm.color }}>{it.dir}</span> {it.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>
                    Click any project node in the graph to inspect its linked papers, dependencies, and ecosystem neighbors.
                  </p>
                )}
              </aside>
            </div>
          </section>
        )}

        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_oss_by_category', 'Open source by category')}
              </h2>
              <div className="segmented" role="group" aria-label="Metric">
                <button
                  type="button"
                  className={`seg-btn ${catMetric === 'repos' ? 'active' : ''}`}
                  onClick={() => setCatMetric('repos')}
                >
                  {t('repositories', 'Repositories')}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${catMetric === 'stars' ? 'active' : ''}`}
                  onClick={() => setCatMetric('stars')}
                >
                  {t('stars', 'Stars')}
                </button>
              </div>
            </div>
            <DonutChart
              items={categoryDonut}
              centerValue={
                catMetric === 'stars'
                  ? `${Math.round(totalMetricVal / 1000)}k`
                  : String(totalMetricVal)
              }
              centerLabel={catMetric === 'stars' ? t('stars', 'Stars') : t('repositories', 'Repositories')}
              formatValue={(n) => (catMetric === 'stars' ? n.toLocaleString() : String(n))}
              activeId={cat}
              onSelect={(id) => {
                setCat((prev) => (prev === id ? 'ALL' : id));
                setLimit(48);
              }}
              ariaLabel={t('chart_oss_by_category', 'Open source by category')}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {t('chart_oss_by_country', 'Top countries by repositories')}
              </h2>
            </div>
            <StackedColumnChart
              categories={topOssCountries.map(([cc]) => ({
                id: cc,
                label: cc,
                sublabel: countryName(cc),
              }))}
              series={[
                {
                  id: 'repos',
                  label: t('repositories', 'Repositories'),
                  color: '#B45309',
                  values: topOssCountries.map(([, n]) => n),
                },
              ]}
              height={216}
              onBarClick={(cc) => {
                setCountryFilter((prev) => (prev === cc ? 'ALL' : cc));
                setLimit(48);
              }}
              ariaLabel={t('chart_oss_by_country', 'Top countries by repositories')}
            />
          </section>
        </div>

        <div className="chart-grid-two" style={{ marginBottom: 24 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {stackChartMode === 'layer'
                  ? (isKo ? '소프트웨어 스택 레이어 분포 (L0–L7)' : 'Software stack layers (L0–L7)')
                  : (isKo ? '오픈소스 라이선스 분포' : 'License distribution')}
              </h2>
              <div className="segmented" role="group" aria-label="Stack or license">
                <button
                  type="button"
                  className={`seg-btn ${stackChartMode === 'layer' ? 'active' : ''}`}
                  onClick={() => setStackChartMode('layer')}
                >
                  {isKo ? 'SW 스택' : 'SW Stack'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${stackChartMode === 'license' ? 'active' : ''}`}
                  onClick={() => setStackChartMode('license')}
                >
                  {isKo ? '라이선스' : 'License'}
                </button>
              </div>
            </div>
            <HorizontalBarChart
              items={swLayerOrLicenseItems}
              activeId={stackChartMode === 'layer' ? swLayerFilter : null}
              onBarClick={
                stackChartMode === 'layer'
                  ? (id) => {
                      setSwLayerFilter((prev) => (prev === id ? 'ALL' : id));
                      setLimit(48);
                    }
                  : undefined
              }
              ariaLabel={stackChartMode === 'layer' ? 'Software stack layers' : 'License distribution'}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '저장소 인기도 (Stars vs Forks)' : 'Repository popularity: Stars vs Forks'}
              </h2>
              <span className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Top {repoScatterPoints.length}
              </span>
            </div>
            <ScatterPlotChart
              points={repoScatterPoints}
              xLabel="GitHub Stars"
              yLabel="Forks"
              legend={CATEGORIES.filter((c) => c.id !== 'ALL').map((c) => ({
                id: c.id,
                label: t(c.key, c.fallback),
                color: OSS_CAT_COLOR[c.id] || '#64748B',
              }))}
              height={252}
              clickHint={t('click_dot_to_locate', 'Click point to locate on map')}
              onPointClick={(id) => {
                const found = repoById.get(id);
                if (found) onLocate(found);
              }}
              ariaLabel={isKo ? '저장소 인기도' : 'Repository popularity'}
            />
          </section>
        </div>

        <div className="compute-family-pills" style={{ marginBottom: 12 }}>
          <button
            type="button"
            className={`compute-family-pill ${techFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => { setTechFilter('ALL'); setLimit(48); }}
          >
            {t('all_tech_tags', 'All tech tags')} <span className="num">({repos.length})</span>
          </button>
          {softwareStack.tech_counts.slice(0, 14).map((item) => (
            <button
              key={item.tag}
              type="button"
              className={`compute-family-pill ${techFilter === item.tag ? 'active' : ''}`}
              onClick={() => { setTechFilter((prev) => (prev === item.tag ? 'ALL' : item.tag)); setLimit(48); }}
            >
              {item.tag} <span className="num">({item.count})</span>
            </button>
          ))}
        </div>

        <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', flex: '1 1 auto' }}>
            <div className="search-wrap" style={{ minWidth: 240, maxWidth: 340, flex: '1 1 240px' }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                className="text-input"
                placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setLimit(48); }}
              />
            </div>
            <select
              className="native-select"
              style={{ width: 165 }}
              value={countryFilter}
              onChange={(e) => { setCountryFilter(e.target.value); setLimit(48); }}
            >
              <option value="ALL">{t('all_countries', 'All countries')}</option>
              {countries.map((cc) => (
                <option key={cc} value={cc}>{countryName(cc)}</option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 165 }}
              value={techFilter}
              onChange={(e) => { setTechFilter(e.target.value); setLimit(48); }}
              aria-label={t('tech_stack_label', 'Tech stack')}
            >
              <option value="ALL">{t('all_tech_tags', 'All tech tags')}</option>
              {softwareStack.tech_counts.map((item) => (
                <option key={item.tag} value={item.tag}>
                  {item.tag} ({item.count})
                </option>
              ))}
            </select>
            <select
              className="native-select"
              style={{ width: 145 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'stars' | 'updated' | 'name')}
              aria-label={t('sort_by', 'Sort by')}
            >
              <option value="stars">{t('stars', 'Stars')}</option>
              <option value="updated">{t('date', 'Date')}</option>
              <option value="name">A–Z</option>
            </select>
            <label className="affil-check-label">
              <input
                type="checkbox"
                checked={onlyWithPaper}
                onChange={(e) => { setOnlyWithPaper(e.target.checked); setLimit(48); }}
              />
              <span>{t('with_linked_paper', 'With linked paper')} ({ossGraph.stats.repos_with_papers})</span>
            </label>
          </div>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadCsv('humanoid-map-opensource.csv', filtered)}
          >
            <Download size={14} /> {t('export_csv', 'Export CSV')}
          </button>
        </div>

        <div className="dir-grid">
          {filtered.slice(0, limit).map((o) => (
            <article key={o.id} className="dir-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <h2 className="dir-item-title">{o.name}</h2>
                {typeof o.stars === 'number' && o.stars > 0 && (
                  <span className="star-pill num">
                    <Star size={13} fill="currentColor" aria-hidden="true" />
                    {o.stars.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="dir-item-meta">
                {o.org}, {o.city}, {countryName(o.country_code)} · {o.license} · {o.language}
                {o.pushed_at ? ` · ${o.pushed_at}` : ''}
              </div>
              <p className="dir-item-body">{o.summary}</p>
              {(o.tech_stack?.length || 0) > 0 && (
                <div className="tech-stack-chips" style={{ marginBottom: 6 }}>
                  {(o.tech_stack || []).map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      className={`tech-chip-btn ${techFilter === tech ? 'active' : ''}`}
                      onClick={() => { setTechFilter((prev) => (prev === tech ? 'ALL' : tech)); setLimit(48); }}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              )}
              <div className="dir-item-meta">
                {t('supported_platforms', 'Supported platforms')}: {o.platforms.join(', ')}
                {typeof o.forks === 'number' && o.forks > 0 ? ` · ${o.forks.toLocaleString()} forks` : ''}
              </div>
              {(o.paper_urls?.length || 0) > 0 && (
                <div className="paper-code-row">
                  {(o.paper_urls || []).slice(0, 2).map((purl) => (
                    <a key={purl} href={purl} target="_blank" rel="noreferrer" className="paper-link-chip">
                      <FileText size={11} />
                      <span>{purl.includes('arxiv.org') ? `arXiv:${purl.split('/').pop()}` : 'Paper'}</span>
                    </a>
                  ))}
                </div>
              )}
              <div className="inline-links" style={{ marginTop: 4 }}>
                <a href={o.repo_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {t('view_on_github', 'View on GitHub')} <ExternalLink size={12} />
                </a>
                {graphNodeById.has(o.id) && (
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => {
                      setSelectedNodeId(o.id);
                      setViewMode('graph');
                    }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                  >
                    <Network size={12} /> {t('oss_graph_view', 'Graph')}
                  </button>
                )}
                <button
                  type="button"
                  className="text-action"
                  onClick={() => onLocate(o)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
                >
                  <MapPin size={13} /> {t('show_on_map', 'Show on map')}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length > limit && (
          <div className="pagination-bar pagination-bar-flush">
            <span>{t('showing_items', 'Showing')} {Math.min(limit, filtered.length)} {t('of_total', 'of')} {filtered.length}</span>
            <button type="button" className="export-btn" onClick={() => setLimit((n) => n + 48)}>
              {t('show_more', 'Show more')} (+48)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
