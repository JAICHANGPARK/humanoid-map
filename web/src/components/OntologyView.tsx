import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Code2,
  Compass,
  Download,
  ExternalLink,
  GitBranch,
  Info,
  Layers,
  MapPin,
  RotateCcw,
  Route,
  Search,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type {
  OntologyClassDef,
  OntologyDataset,
  OntologyEdge,
  OntologyNode,
  OntologyPredicateDef,
} from '../types/data';

interface OntologyViewProps {
  ontology: OntologyDataset;
  locale: string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
  onLocateNode: (node: OntologyNode) => void;
  onOpenDoc: (filename: string) => void;
}

type OntologyMode = 'explorer' | 'schema' | 'path';
type InspectorTab = 'links' | 'turtle' | 'jsonld';

interface AdjEdge {
  edge: OntologyEdge;
  otherId: string;
  direction: 'out' | 'in';
}

interface PlacedNode {
  node: OntologyNode;
  x: number;
  y: number;
  ring: 0 | 1 | 2;
  angle: number;
}

const BASE = import.meta.env.BASE_URL;
const SVG_W = 920;
const SVG_H = 600;
const CX = SVG_W / 2;
const CY = SVG_H / 2;

function shortenUri(uri: string): string {
  return uri.replace('https://jaichangpark.github.io/humanoid-map/resource/', 'hmr:');
}

function buildTurtleSnippet(
  node: OntologyNode,
  adj: AdjEdge[],
  nodeById: Map<string, OntologyNode>,
  predById: Map<string, OntologyPredicateDef>
): string {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
  const lines: string[] = [
    '@prefix hm:  <https://jaichangpark.github.io/humanoid-map/ontology#> .',
    '@prefix hmr: <https://jaichangpark.github.io/humanoid-map/resource/> .',
    '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .',
    '',
    `${shortenUri(node.uri)} a hm:${node.cls} ;`,
    `    rdfs:label "${esc(node.label)}"@en${node.label_ko ? ` , "${esc(node.label_ko)}"@ko` : ''} ;`,
  ];
  if (node.country_code) {
    lines.push(`    hm:countryCode "${node.country_code}" ;`);
  }
  const outEdges = adj.filter((a) => a.direction === 'out').slice(0, 14);
  for (const a of outEdges) {
    const target = nodeById.get(a.otherId);
    const pred = predById.get(a.edge.p);
    if (!target || !pred) continue;
    lines.push(`    hm:${pred.id} ${shortenUri(target.uri)} ; # ${target.label}`);
  }
  const last = lines[lines.length - 1];
  lines[lines.length - 1] = last.replace(/ ;\s*(#.*)?$/, (_m, c) => ` .${c ? ' ' + c : ''}`);
  if (adj.filter((a) => a.direction === 'out').length > 14) {
    lines.push(`# ... +${adj.filter((a) => a.direction === 'out').length - 14} more outgoing triples`);
  }
  const inEdges = adj.filter((a) => a.direction === 'in').slice(0, 8);
  if (inEdges.length > 0) {
    lines.push('');
    lines.push('# Incoming references (다른 개체가 이 개체를 가리키는 관계)');
    for (const a of inEdges) {
      const src = nodeById.get(a.otherId);
      const pred = predById.get(a.edge.p);
      if (!src || !pred) continue;
      lines.push(`${shortenUri(src.uri)} hm:${pred.id} ${shortenUri(node.uri)} . # ${src.label}`);
    }
  }
  return lines.join('\n');
}

function buildJsonLdSnippet(
  node: OntologyNode,
  adj: AdjEdge[],
  nodeById: Map<string, OntologyNode>
): string {
  const out: Record<string, unknown> = {
    '@context': {
      hm: 'https://jaichangpark.github.io/humanoid-map/ontology#',
      hmr: 'https://jaichangpark.github.io/humanoid-map/resource/',
      label: 'http://www.w3.org/2000/01/rdf-schema#label',
    },
    '@id': shortenUri(node.uri),
    '@type': `hm:${node.cls}`,
    label: node.label,
  };
  if (node.country_code) out.countryCode = node.country_code;
  const grouped = new Map<string, string[]>();
  for (const a of adj) {
    if (a.direction !== 'out') continue;
    const tgt = nodeById.get(a.otherId);
    if (!tgt) continue;
    const arr = grouped.get(a.edge.p) || [];
    if (arr.length < 6) arr.push(shortenUri(tgt.uri));
    grouped.set(a.edge.p, arr);
  }
  for (const [p, vals] of grouped.entries()) {
    out[p] = vals.length === 1 ? vals[0] : vals;
  }
  return JSON.stringify(out, null, 2);
}

function findShortestPath(
  startId: string,
  endId: string,
  adjById: Map<string, AdjEdge[]>,
  predById: Map<string, OntologyPredicateDef>,
  excludeGeo: boolean
): AdjEdge[] | null {
  if (startId === endId) return [];
  const visited = new Set<string>([startId]);
  const parent = new Map<string, { prev: string; step: AdjEdge }>();
  const queue: string[] = [startId];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    const neighbors = adjById.get(cur) || [];
    for (const step of neighbors) {
      if (excludeGeo && predById.get(step.edge.p)?.geo) continue;
      const nxt = step.otherId;
      if (visited.has(nxt)) continue;
      visited.add(nxt);
      parent.set(nxt, { prev: cur, step });
      if (nxt === endId) {
        const path: AdjEdge[] = [];
        let back = endId;
        while (back !== startId) {
          const info = parent.get(back)!;
          path.unshift(info.step);
          back = info.prev;
        }
        return path;
      }
      queue.push(nxt);
    }
  }
  return null;
}

const EXAMPLE_PATHS: { start: string; end: string; labelKo: string; labelEn: string }[] = [
  { start: 'robot:tesla-optimus', end: 'stock:stk-tsla', labelKo: 'Optimus → TSLA 주식', labelEn: 'Optimus → TSLA' },
  { start: 'robot:unitree-g1', end: 'repo:lerobot', labelKo: 'Unitree G1 → LeRobot', labelEn: 'Unitree G1 → LeRobot' },
  { start: 'robot:figure-03', end: 'supply:sc-nvidia', labelKo: 'Figure 02/03 → NVIDIA', labelEn: 'Figure 02/03 → NVIDIA' },
  { start: 'robot:rainbow-rby1', end: 'company:comp-hyundai', labelKo: 'RB-Y1 → 현대차그룹', labelEn: 'RB-Y1 → Hyundai' },
];

export function OntologyView({
  ontology,
  locale,
  countryName,
  formatNumber,
  onLocateNode,
  onOpenDoc,
}: OntologyViewProps) {
  const isKo = locale.startsWith('ko');
  const [mode, setMode] = useState<OntologyMode>('explorer');
  const [showGuide, setShowGuide] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(
    ontology.presets[0]?.focus_id || ontology.nodes[0]?.id || 'robot:tesla-optimus'
  );
  const [activePresetId, setActivePresetId] = useState<string | null>(ontology.presets[0]?.id || null);
  const [walkTrail, setWalkTrail] = useState<string[]>([
    ontology.presets[0]?.focus_id || 'robot:tesla-optimus',
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<string>('ALL');
  const [hopDepth, setHopDepth] = useState<1 | 2>(1);
  const [showGeoLinks, setShowGeoLinks] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('links');
  const [zoom, setZoom] = useState(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Schema view state
  const [selectedSchemaClass, setSelectedSchemaClass] = useState<string>('Robot');

  // Path Finder state
  const [pathStartId, setPathStartId] = useState('robot:unitree-g1');
  const [pathEndId, setPathEndId] = useState('repo:lerobot');
  const [pathExcludeGeo, setPathExcludeGeo] = useState(true);
  const [pathStartQuery, setPathStartQuery] = useState('');
  const [pathEndQuery, setPathEndQuery] = useState('');

  const nodeById = useMemo(
    () => new Map(ontology.nodes.map((n) => [n.id, n])),
    [ontology.nodes]
  );
  const classById = useMemo(
    () => new Map(ontology.schema.classes.map((c) => [c.id, c])),
    [ontology.schema.classes]
  );
  const predById = useMemo(
    () => new Map(ontology.schema.predicates.map((p) => [p.id, p])),
    [ontology.schema.predicates]
  );

  const adjById = useMemo(() => {
    const map = new Map<string, AdjEdge[]>();
    for (const e of ontology.edges) {
      let outArr = map.get(e.s);
      if (!outArr) {
        outArr = [];
        map.set(e.s, outArr);
      }
      outArr.push({ edge: e, otherId: e.t, direction: 'out' });

      let inArr = map.get(e.t);
      if (!inArr) {
        inArr = [];
        map.set(e.t, inArr);
      }
      inArr.push({ edge: e, otherId: e.s, direction: 'in' });
    }
    return map;
  }, [ontology.edges]);

  const clsLabel = (clsId: string) => {
    const c = classById.get(clsId);
    if (!c) return clsId;
    return isKo ? c.label_ko : c.label_en;
  };
  const clsColor = (clsId: string) => classById.get(clsId)?.color || '#64748B';
  const nodeLabel = (n: OntologyNode) => (isKo && n.label_ko ? n.label_ko : n.label);
  const predLabel = (p: OntologyPredicateDef, dir: 'out' | 'in') =>
    dir === 'out'
      ? isKo ? p.label_ko : p.label_en
      : isKo ? p.inverse_ko : p.inverse_en;

  const selectedNode = nodeById.get(selectedId) || ontology.nodes[0];
  const selectedAdj = useMemo(() => adjById.get(selectedNode.id) || [], [adjById, selectedNode.id]);

  // Show geo links automatically when user explicitly focuses a Country node
  const effectiveShowGeo = showGeoLinks || selectedNode.cls === 'Country';

  const focusNode = (id: string, presetId: string | null = null) => {
    if (!nodeById.has(id)) return;
    setSelectedId(id);
    setActivePresetId(presetId);
    setWalkTrail((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      const existing = prev.indexOf(id);
      if (existing >= 0) return prev.slice(0, existing + 1);
      return [...prev.slice(-6), id];
    });
    setMode('explorer');
  };

  // Search suggestions
  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && classFilter === 'ALL') return [];
    return ontology.nodes
      .filter((n) => {
        if (classFilter !== 'ALL' && n.cls !== classFilter) return false;
        if (!q) return true;
        return (
          n.label.toLowerCase().includes(q) ||
          (n.label_ko || '').toLowerCase().includes(q) ||
          (n.subtitle || '').toLowerCase().includes(q) ||
          n.id.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.degree - a.degree)
      .slice(0, 12);
  }, [ontology.nodes, searchQuery, classFilter]);

  // Build deterministic radial ego-graph layout
  const egoGraph = useMemo(() => {
    const filtered1 = selectedAdj.filter((a) => {
      const pd = predById.get(a.edge.p);
      if (!effectiveShowGeo && pd?.geo) return false;
      return true;
    });

    // Prioritize semantic non-geo relations and higher-degree nodes
    const sorted1 = [...filtered1].sort((a, b) => {
      const ag = predById.get(a.edge.p)?.geo ? 1 : 0;
      const bg = predById.get(b.edge.p)?.geo ? 1 : 0;
      if (ag !== bg) return ag - bg;
      const na = nodeById.get(a.otherId);
      const nb = nodeById.get(b.otherId);
      return (nb?.degree || 0) - (na?.degree || 0);
    });

    const ring1Cap = 22;
    const seen = new Set<string>([selectedNode.id]);
    const ring1Items: AdjEdge[] = [];
    for (const item of sorted1) {
      if (seen.has(item.otherId)) continue;
      if (ring1Items.length >= ring1Cap) break;
      seen.add(item.otherId);
      ring1Items.push(item);
    }

    // Group ring 1 by class so similar entity types sit neatly together
    ring1Items.sort((a, b) => {
      const ca = nodeById.get(a.otherId)?.cls || '';
      const cb = nodeById.get(b.otherId)?.cls || '';
      if (ca !== cb) return ca.localeCompare(cb);
      return a.edge.p.localeCompare(b.edge.p);
    });

    const placed: PlacedNode[] = [{ node: selectedNode, x: CX, y: CY, ring: 0, angle: 0 }];
    const placedMap = new Map<string, PlacedNode>([[selectedNode.id, placed[0]]]);
    const graphEdges: { s: string; t: string; p: string; ring: 1 | 2; label: string }[] = [];

    const r1 = hopDepth === 2 ? 158 : 195;
    ring1Items.forEach((item, idx) => {
      const n = nodeById.get(item.otherId);
      if (!n) return;
      const angle = (idx / Math.max(1, ring1Items.length)) * Math.PI * 2 - Math.PI / 2;
      const px = CX + Math.cos(angle) * r1;
      const py = CY + Math.sin(angle) * r1;
      const pn: PlacedNode = { node: n, x: px, y: py, ring: 1, angle };
      placed.push(pn);
      placedMap.set(n.id, pn);
      const pd = predById.get(item.edge.p);
      graphEdges.push({
        s: item.edge.s,
        t: item.edge.t,
        p: item.edge.p,
        ring: 1,
        label: pd ? (isKo ? pd.label_ko : pd.label_en) : item.edge.p,
      });
    });

    // Optional 2-hop outer ripple ring (capped cleanly at 16 semantic nodes)
    if (hopDepth === 2) {
      const r2 = 258;
      const candidates2: { parentAngle: number; step: AdjEdge; score: number }[] = [];
      for (const r1Item of ring1Items) {
        const pn = placedMap.get(r1Item.otherId);
        if (!pn) continue;
        const nAdj = adjById.get(r1Item.otherId) || [];
        let perParent = 0;
        for (const step of nAdj) {
          if (seen.has(step.otherId)) continue;
          const pd = predById.get(step.edge.p);
          if (pd?.geo) continue; // keep 2-hop strictly semantic
          const other = nodeById.get(step.otherId);
          if (!other) continue;
          candidates2.push({
            parentAngle: pn.angle,
            step,
            score: other.degree + (step.edge.p === 'listedAs' || step.edge.p === 'developedBy' || step.edge.p === 'deployedAt' ? 20 : 0),
          });
          perParent += 1;
          if (perParent >= 3) break;
        }
      }
      candidates2.sort((a, b) => b.score - a.score);
      const ring2Picked: typeof candidates2 = [];
      for (const c of candidates2) {
        if (seen.has(c.step.otherId)) continue;
        seen.add(c.step.otherId);
        ring2Picked.push(c);
        if (ring2Picked.length >= 16) break;
      }
      ring2Picked.sort((a, b) => a.parentAngle - b.parentAngle);
      ring2Picked.forEach((c, idx) => {
        const n = nodeById.get(c.step.otherId);
        if (!n) return;
        const angle = (idx / Math.max(1, ring2Picked.length)) * Math.PI * 2 - Math.PI / 2 + 0.14;
        const px = CX + Math.cos(angle) * r2;
        const py = CY + Math.sin(angle) * r2;
        const pn: PlacedNode = { node: n, x: px, y: py, ring: 2, angle };
        placed.push(pn);
        placedMap.set(n.id, pn);
        const pd = predById.get(c.step.edge.p);
        graphEdges.push({
          s: c.step.edge.s,
          t: c.step.edge.t,
          p: c.step.edge.p,
          ring: 2,
          label: pd ? (isKo ? pd.label_ko : pd.label_en) : c.step.edge.p,
        });
      });
    }

    return {
      placed,
      placedMap,
      edges: graphEdges,
      hiddenCount: Math.max(0, filtered1.length - ring1Items.length),
      totalGeoHidden: effectiveShowGeo ? 0 : selectedAdj.length - filtered1.length,
    };
  }, [selectedNode, selectedAdj, hopDepth, effectiveShowGeo, nodeById, predById, adjById, isKo]);

  // Grouped links for the right-hand inspector
  const groupedInspectorLinks = useMemo(() => {
    const groups = new Map<string, { pred: OntologyPredicateDef; direction: 'out' | 'in'; items: { node: OntologyNode; note?: string }[] }>();
    for (const a of selectedAdj) {
      const pd = predById.get(a.edge.p);
      const other = nodeById.get(a.otherId);
      if (!pd || !other) continue;
      const gKey = `${a.direction}:${a.edge.p}`;
      let g = groups.get(gKey);
      if (!g) {
        g = { pred: pd, direction: a.direction, items: [] };
        groups.set(gKey, g);
      }
      g.items.push({ node: other, note: a.edge.note });
    }
    return Array.from(groups.values()).sort((a, b) => {
      if (a.pred.geo !== b.pred.geo) return a.pred.geo ? 1 : -1;
      return b.items.length - a.items.length;
    });
  }, [selectedAdj, predById, nodeById]);

  // Live triple example for the beginner explainer card
  const sampleTriple = useMemo(() => {
    const best =
      selectedAdj.find((a) => !predById.get(a.edge.p)?.geo && a.direction === 'out') ||
      selectedAdj.find((a) => !predById.get(a.edge.p)?.geo) ||
      selectedAdj[0];
    if (!best) return null;
    const s = nodeById.get(best.edge.s);
    const t = nodeById.get(best.edge.t);
    const p = predById.get(best.edge.p);
    if (!s || !t || !p) return null;
    return { s, p, t };
  }, [selectedAdj, nodeById, predById]);

  const turtleSnippet = useMemo(
    () => (inspectorTab === 'turtle' ? buildTurtleSnippet(selectedNode, selectedAdj, nodeById, predById) : ''),
    [inspectorTab, selectedNode, selectedAdj, nodeById, predById]
  );
  const jsonldSnippet = useMemo(
    () => (inspectorTab === 'jsonld' ? buildJsonLdSnippet(selectedNode, selectedAdj, nodeById) : ''),
    [inspectorTab, selectedNode, selectedAdj, nodeById]
  );

  // Path finder computation
  const pathResult = useMemo(() => {
    if (mode !== 'path') return null;
    if (!nodeById.has(pathStartId) || !nodeById.has(pathEndId)) return null;
    return findShortestPath(pathStartId, pathEndId, adjById, predById, pathExcludeGeo);
  }, [mode, pathStartId, pathEndId, adjById, predById, pathExcludeGeo, nodeById]);

  const pathStartHits = useMemo(() => {
    const q = pathStartQuery.trim().toLowerCase();
    if (!q) return [];
    return ontology.nodes
      .filter((n) => n.label.toLowerCase().includes(q) || (n.label_ko || '').toLowerCase().includes(q))
      .slice(0, 8);
  }, [ontology.nodes, pathStartQuery]);

  const pathEndHits = useMemo(() => {
    const q = pathEndQuery.trim().toLowerCase();
    if (!q) return [];
    return ontology.nodes
      .filter((n) => n.label.toLowerCase().includes(q) || (n.label_ko || '').toLowerCase().includes(q))
      .slice(0, 8);
  }, [ontology.nodes, pathEndQuery]);

  const activeSchemaClassDef: OntologyClassDef | undefined = classById.get(selectedSchemaClass);
  const activeSchemaPreds = useMemo(() => {
    return ontology.schema.predicates.filter(
      (p) => p.domain.includes(selectedSchemaClass) || p.range.includes(selectedSchemaClass)
    );
  }, [ontology.schema.predicates, selectedSchemaClass]);

  const activePreset = ontology.presets.find((p) => p.id === activePresetId);

  return (
    <div className="page-scroll">
      <div className="ont-page">
      {/* Header */}
      <header className="ont-header">
        <div>
          <h1 className="ont-title">
            {isKo ? '휴머노이드 온톨로지 & 지식 그래프' : 'Humanoid Ontology & Knowledge Graph'}
          </h1>
          <p className="ont-subtitle">
            {isKo
              ? '로봇·기업·공급망·AI 칩·오픈소스·논문·투자·상장주·정책을 W3C 표준 관계로 연결했습니다.'
              : 'W3C OWL/RDF/JSON-LD knowledge graph connecting robots, OEMs, supply chain, compute chips, open source, papers, capital, equities, and policies.'}
          </p>
        </div>
        <div className="ont-downloads">
          <a className="ont-dl-btn" href={`${BASE}content/ontology/schema.ttl`} download>
            <Download size={13} /> schema.ttl
          </a>
          <a className="ont-dl-btn" href={`${BASE}content/ontology/humanoid-kg.ttl`} download>
            <Download size={13} /> humanoid-kg.ttl
          </a>
          <a className="ont-dl-btn" href={`${BASE}content/ontology/humanoid-kg.jsonld`} download>
            <Download size={13} /> .jsonld
          </a>
          <a className="ont-dl-btn" href={`${BASE}content/data/ontology.json`} download>
            <Download size={13} /> ontology.json
          </a>
          <button
            type="button"
            className="ont-dl-btn ont-dl-btn--doc"
            onClick={() => onOpenDoc('12-ontology-and-knowledge-graph.md')}
          >
            <BookOpen size={13} /> {isKo ? '입문 가이드' : 'Guide'}
          </button>
        </div>
      </header>

      {/* Beginner 30-second explainer card */}
      <section className="ont-guide-card">
        <button
          type="button"
          className="ont-guide-toggle"
          onClick={() => setShowGuide((v) => !v)}
          aria-expanded={showGuide}
        >
          <span className="ont-guide-toggle-left">
            <Info size={16} />
            <strong>
              {isKo
                ? '온톨로지가 처음이신가요? 30초 만에 이해하기'
                : 'New to ontologies? Understand it in 30 seconds'}
            </strong>
          </span>
          {showGuide ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {showGuide && (
          <div className="ont-guide-body">
            <p className="ont-guide-copy">
              {isKo ? (
                <>
                  일반 <strong>엑셀 표</strong>는 로봇 목록, 회사 목록, 주식 목록을 <em>서랍에 따로</em> 넣어둡니다.
                  반면 <strong>온톨로지(Ontology)</strong>는 모든 데이터를 <strong>“주어 → 관계 → 목적어”</strong>라는
                  하나의 문장(트리플)으로 엮어 둔 <strong>지식 지도</strong>입니다. 그래서 어떤 로봇을 클릭해도
                  제조사, 칩 공급사, 공장 실증, 오픈소스, 상장주식까지 한 번에 따라갈 수 있습니다.
                </>
              ) : (
                <>
                  A spreadsheet stores robots, companies, and stocks in <em>separate tables</em>. An{' '}
                  <strong>Ontology</strong> connects every entity with typed{' '}
                  <strong>Subject → Predicate → Object</strong> sentences (triples) so you can trace from a
                  robot to its OEM, silicon vendor, factory deployment, open-source stack, and public stock.
                </>
              )}
            </p>
            {sampleTriple && (
              <div className="ont-triple-demo" aria-label="Live triple example">
                <span className="ont-triple-tag">{isKo ? '실시간 예시' : 'Live triple'}</span>
                <button
                  type="button"
                  className="ont-triple-node"
                  style={{ borderColor: clsColor(sampleTriple.s.cls) }}
                  onClick={() => focusNode(sampleTriple.s.id)}
                >
                  <span className="ont-dot" style={{ background: clsColor(sampleTriple.s.cls) }} />
                  <span>{nodeLabel(sampleTriple.s)}</span>
                </button>
                <span className="ont-triple-pred" style={{ color: sampleTriple.p.color }}>
                  — {isKo ? sampleTriple.p.label_ko : sampleTriple.p.label_en} →
                </span>
                <button
                  type="button"
                  className="ont-triple-node"
                  style={{ borderColor: clsColor(sampleTriple.t.cls) }}
                  onClick={() => focusNode(sampleTriple.t.id)}
                >
                  <span className="ont-dot" style={{ background: clsColor(sampleTriple.t.cls) }} />
                  <span>{nodeLabel(sampleTriple.t)}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* KPI Strip */}
      <section className="ont-kpi-strip" aria-label="Ontology summary statistics">
        <div className="ont-kpi">
          <span className="ont-kpi-val num">{ontology.stats.total_classes}</span>
          <span className="ont-kpi-lbl">{isKo ? '클래스 (개념 종류)' : 'Classes'}</span>
        </div>
        <div className="ont-kpi">
          <span className="ont-kpi-val num">{ontology.stats.total_predicates}</span>
          <span className="ont-kpi-lbl">{isKo ? '관계 (연결 종류)' : 'Predicates'}</span>
        </div>
        <div className="ont-kpi">
          <span className="ont-kpi-val num">{formatNumber(ontology.stats.total_nodes)}</span>
          <span className="ont-kpi-lbl">{isKo ? '지식 노드 (웹 그래프)' : 'Graph Nodes'}</span>
        </div>
        <div className="ont-kpi">
          <span className="ont-kpi-val num">{formatNumber(ontology.stats.total_edges)}</span>
          <span className="ont-kpi-lbl">
            {isKo ? '의미 연결선' : 'Semantic Edges'}
          </span>
        </div>
        <div className="ont-kpi">
          <span className="ont-kpi-val num">{formatNumber(ontology.stats.full_ttl_triples)}</span>
          <span className="ont-kpi-lbl">{isKo ? '전체 RDF 트리플 (.ttl)' : 'Full RDF Triples'}</span>
        </div>
      </section>

      {/* Mode Switcher */}
      <div className="ont-mode-bar">
        <div className="segmented" role="tablist" aria-label="Ontology views">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'explorer'}
            className={`seg-btn ${mode === 'explorer' ? 'active' : ''}`}
            onClick={() => setMode('explorer')}
          >
            <Compass size={14} style={{ marginInlineEnd: 6 }} />
            {isKo ? '지식 탐색기' : 'Explorer'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'schema'}
            className={`seg-btn ${mode === 'schema' ? 'active' : ''}`}
            onClick={() => setMode('schema')}
          >
            <Layers size={14} style={{ marginInlineEnd: 6 }} />
            {isKo ? '설계도 (스키마)' : 'Schema (TBox)'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'path'}
            className={`seg-btn ${mode === 'path' ? 'active' : ''}`}
            onClick={() => setMode('path')}
          >
            <Route size={14} style={{ marginInlineEnd: 6 }} />
            {isKo ? '관계 경로 찾기' : 'Path Finder'}
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE EXPLORER */}
      {mode === 'explorer' && (
        <section className="ont-explorer">
          {/* Guided Presets */}
          <div className="ont-presets">
            <span className="ont-presets-lbl">{isKo ? '추천 탐색 시나리오:' : 'Guided scenarios:'}</span>
            <div className="ont-preset-chips">
              {ontology.presets.map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  className={`ont-chip ${activePresetId === pr.id ? 'active' : ''}`}
                  onClick={() => focusNode(pr.focus_id, pr.id)}
                >
                  {isKo ? pr.label_ko : pr.label_en}
                </button>
              ))}
            </div>
            {activePreset && (
              <p className="ont-preset-desc">
                {isKo ? activePreset.description_ko : activePreset.description_en}
              </p>
            )}
          </div>

          {/* Search & Controls Toolbar */}
          <div className="ont-toolbar">
            <div className="ont-search-box">
              <Search size={14} className="ont-search-icon" aria-hidden="true" />
              <input
                type="text"
                className="text-input ont-search-input"
                placeholder={isKo ? '로봇, 기업, 칩, 오픈소스, 개념 검색...' : 'Search robot, company, chip, repo, concept...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search ontology nodes"
              />
              {searchHits.length > 0 && (
                <div className="ont-search-pop">
                  {searchHits.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      className="ont-search-item"
                      onClick={() => {
                        focusNode(hit.id);
                        setSearchQuery('');
                      }}
                    >
                      <span className="ont-dot" style={{ background: clsColor(hit.cls) }} />
                      <span className="ont-search-item-name">{nodeLabel(hit)}</span>
                      <span className="ont-search-item-meta">{clsLabel(hit.cls)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <select
              className="select-input ont-cls-select"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              aria-label="Filter search by class"
            >
              <option value="ALL">{isKo ? '모든 종류' : 'All classes'}</option>
              {ontology.schema.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {isKo ? c.label_ko : c.label_en} ({c.count})
                </option>
              ))}
            </select>

            <div className="segmented" role="group" aria-label="Hop depth">
              <button
                type="button"
                className={`seg-btn ${hopDepth === 1 ? 'active' : ''}`}
                onClick={() => setHopDepth(1)}
              >
                {isKo ? '1단계' : '1-hop'}
              </button>
              <button
                type="button"
                className={`seg-btn ${hopDepth === 2 ? 'active' : ''}`}
                onClick={() => setHopDepth(2)}
              >
                {isKo ? '2단계 확장' : '2-hop'}
              </button>
            </div>

            <label className="ont-geo-check">
              <input
                type="checkbox"
                checked={showGeoLinks}
                onChange={(e) => setShowGeoLinks(e.target.checked)}
              />
              <span>{isKo ? '국가 선 표시' : 'Country links'}</span>
            </label>

            <div className="ont-zoom-group">
              <button type="button" className="icon-btn" onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))} aria-label="Zoom in">
                <ZoomIn size={14} />
              </button>
              <button type="button" className="icon-btn" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))} aria-label="Zoom out">
                <ZoomOut size={14} />
              </button>
              <button type="button" className="icon-btn" onClick={() => setZoom(1)} aria-label="Reset zoom">
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* Walk Breadcrumb */}
          <div className="ont-breadcrumb" aria-label="Navigation trail">
            <span className="ont-bc-lbl">{isKo ? '탐색 경로:' : 'Trail:'}</span>
            {walkTrail.map((tid, idx) => {
              const tn = nodeById.get(tid);
              if (!tn) return null;
              return (
                <span key={`${tid}-${idx}`} className="ont-bc-item">
                  {idx > 0 && <ChevronRight size={13} className="ont-bc-sep" />}
                  <button
                    type="button"
                    className={`ont-bc-btn ${tid === selectedNode.id ? 'active' : ''}`}
                    onClick={() => focusNode(tid)}
                  >
                    <span className="ont-dot" style={{ background: clsColor(tn.cls) }} />
                    {nodeLabel(tn).slice(0, 26)}
                  </button>
                </span>
              );
            })}
          </div>

          {/* Graph + Inspector Grid */}
          <div className="ont-grid">
            <div className="ont-canvas-card">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                className="ont-svg"
                role="img"
                aria-label={`Ontology radial graph centered on ${selectedNode.label}`}
              >
                <defs>
                  <marker id="ont-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0,1.5 L9,5 L0,8.5 z" fill="currentColor" opacity="0.55" />
                  </marker>
                </defs>
                <g transform={`translate(${CX} ${CY}) scale(${zoom}) translate(${-CX} ${-CY})`}>
                  {/* Subtle guide rings */}
                  <circle cx={CX} cy={CY} r={hopDepth === 2 ? 158 : 195} className="ont-ring" />
                  {hopDepth === 2 && <circle cx={CX} cy={CY} r={258} className="ont-ring ont-ring--outer" />}

                  {/* Edges */}
                  {egoGraph.edges.map((e, idx) => {
                    const sn = egoGraph.placedMap.get(e.s);
                    const tn = egoGraph.placedMap.get(e.t);
                    if (!sn || !tn) return null;
                    const pd = predById.get(e.p);
                    const color = pd?.color || '#64748B';
                    const isHot = hoveredId === e.s || hoveredId === e.t;
                    const mx = (sn.x + tn.x) / 2;
                    const my = (sn.y + tn.y) / 2;
                    const dx = tn.x - sn.x;
                    const dy = tn.y - sn.y;
                    const len = Math.hypot(dx, dy) || 1;
                    const padS = sn.ring === 0 ? 28 : sn.ring === 1 ? 14 : 10;
                    const padT = tn.ring === 0 ? 30 : tn.ring === 1 ? 17 : 12;
                    const x1 = sn.x + (dx / len) * padS;
                    const y1 = sn.y + (dy / len) * padS;
                    const x2 = tn.x - (dx / len) * padT;
                    const y2 = tn.y - (dy / len) * padT;
                    return (
                      <g key={`${e.s}-${e.p}-${e.t}-${idx}`}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={color}
                          strokeOpacity={e.ring === 2 ? (isHot ? 0.85 : 0.28) : isHot ? 0.95 : 0.55}
                          strokeWidth={isHot ? 2.4 : e.ring === 2 ? 1.1 : 1.6}
                          strokeDasharray={pd?.geo ? '4 3' : undefined}
                          markerEnd="url(#ont-arrow)"
                          style={{ color }}
                        />
                        {(e.ring === 1 && (isHot || egoGraph.placed.length <= 13)) && (
                          <g transform={`translate(${mx} ${my})`}>
                            <rect x={-44} y={-9} width={88} height={18} rx={9} className="ont-edge-pill" />
                            <text textAnchor="middle" dominantBaseline="central" className="ont-edge-txt" fill={color}>
                              {e.label.length > 14 ? e.label.slice(0, 13) + '…' : e.label}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {egoGraph.placed.map((pn) => {
                    const color = clsColor(pn.node.cls);
                    const r = pn.ring === 0 ? 26 : pn.ring === 1 ? 13 : 9;
                    const lbl = nodeLabel(pn.node);
                    const shortLbl = lbl.length > (pn.ring === 0 ? 24 : 18) ? lbl.slice(0, pn.ring === 0 ? 23 : 17) + '…' : lbl;
                    const textBelow = pn.ring === 0 || Math.sin(pn.angle) > 0.35;
                    const textY = pn.ring === 0 ? r + 18 : textBelow ? r + 13 : -r - 7;
                    return (
                      <g
                        key={pn.node.id}
                        transform={`translate(${pn.x} ${pn.y})`}
                        className="ont-node-g"
                        onClick={() => focusNode(pn.node.id)}
                        onMouseEnter={() => setHoveredId(pn.node.id)}
                        onMouseLeave={() => setHoveredId((prev) => (prev === pn.node.id ? null : prev))}
                        role="button"
                        tabIndex={0}
                        aria-label={`${clsLabel(pn.node.cls)}: ${lbl}`}
                        onKeyDown={(ev) => {
                          if (ev.key === 'Enter' || ev.key === ' ') {
                            ev.preventDefault();
                            focusNode(pn.node.id);
                          }
                        }}
                      >
                        <circle
                          r={r + (hoveredId === pn.node.id ? 4 : 0)}
                          fill={color}
                          fillOpacity={pn.ring === 2 ? 0.72 : 0.94}
                          stroke="var(--surface)"
                          strokeWidth={pn.ring === 0 ? 3.5 : 2}
                        />
                        {pn.ring === 0 && (
                          <circle r={r + 8} fill="none" stroke={color} strokeOpacity={0.28} strokeWidth={2} />
                        )}
                        <text
                          y={textY}
                          textAnchor="middle"
                          className={`ont-node-lbl ${pn.ring === 0 ? 'ont-node-lbl--center' : pn.ring === 2 ? 'ont-node-lbl--outer' : ''}`}
                        >
                          {shortLbl}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Canvas footer legend / counts */}
              <div className="ont-canvas-footer">
                <span>
                  {isKo
                    ? '노드를 클릭하면 그 개체를 중심으로 그래프가 다시 펼쳐집니다.'
                    : 'Click any node to re-center the knowledge graph around it.'}
                </span>
                <span className="ont-canvas-note">
                  {egoGraph.hiddenCount > 0 && (isKo ? `우측 목록에 +${egoGraph.hiddenCount}개 더 있음 ` : `+${egoGraph.hiddenCount} more in inspector `)}
                  {egoGraph.totalGeoHidden > 0 && (isKo ? `(국가 선 ${egoGraph.totalGeoHidden}개 숨김)` : `(${egoGraph.totalGeoHidden} country links hidden)`)}
                </span>
              </div>
            </div>

            {/* Right Inspector */}
            <aside className="ont-inspector">
              <div className="ont-ins-head">
                <span className="ont-cls-badge" style={{ background: `${clsColor(selectedNode.cls)}1A`, color: clsColor(selectedNode.cls), borderColor: `${clsColor(selectedNode.cls)}44` }}>
                  <span className="ont-dot" style={{ background: clsColor(selectedNode.cls) }} />
                  {clsLabel(selectedNode.cls)}
                </span>
                <h2 className="ont-ins-title">{nodeLabel(selectedNode)}</h2>
                {selectedNode.label_ko && selectedNode.label !== selectedNode.label_ko && (
                  <div className="ont-ins-alt">{isKo ? selectedNode.label : selectedNode.label_ko}</div>
                )}
                {selectedNode.subtitle && <p className="ont-ins-sub">{selectedNode.subtitle}</p>}
                <div className="ont-ins-uri">
                  <code>{shortenUri(selectedNode.uri)}</code>
                  <span className="num">· {selectedNode.degree} {isKo ? '연결' : 'links'}</span>
                </div>

                {selectedNode.metrics && Object.keys(selectedNode.metrics).length > 0 && (
                  <div className="ont-metric-pills">
                    {Object.entries(selectedNode.metrics).map(([mk, mv]) => (
                      <span key={mk} className="ont-metric-pill">
                        <span className="ont-metric-k">{mk.replace(/_/g, ' ')}</span>
                        <strong className="num">{String(mv)}</strong>
                      </span>
                    ))}
                  </div>
                )}

                <div className="ont-ins-actions">
                  {selectedNode.map_layer && typeof selectedNode.lat === 'number' && typeof selectedNode.lng === 'number' && (
                    <button type="button" className="ont-act-btn" onClick={() => onLocateNode(selectedNode)}>
                      <MapPin size={13} /> {isKo ? '지도에서 보기' : 'Show on map'}
                    </button>
                  )}
                  {selectedNode.url && (
                    <a className="ont-act-btn" href={selectedNode.url} target="_blank" rel="noreferrer">
                      <ExternalLink size={13} /> {isKo ? '출처 열기' : 'Source'}
                    </a>
                  )}
                </div>
              </div>

              <div className="ont-ins-tabs">
                <button
                  type="button"
                  className={`ont-ins-tab ${inspectorTab === 'links' ? 'active' : ''}`}
                  onClick={() => setInspectorTab('links')}
                >
                  <GitBranch size={13} /> {isKo ? '연결 목록' : 'Links'}
                </button>
                <button
                  type="button"
                  className={`ont-ins-tab ${inspectorTab === 'turtle' ? 'active' : ''}`}
                  onClick={() => setInspectorTab('turtle')}
                >
                  <Code2 size={13} /> Turtle (.ttl)
                </button>
                <button
                  type="button"
                  className={`ont-ins-tab ${inspectorTab === 'jsonld' ? 'active' : ''}`}
                  onClick={() => setInspectorTab('jsonld')}
                >
                  <Code2 size={13} /> JSON-LD
                </button>
              </div>

              <div className="ont-ins-body">
                {inspectorTab === 'links' && (
                  <div className="ont-link-groups">
                    {groupedInspectorLinks.map((grp) => (
                      <div key={`${grp.direction}:${grp.pred.id}`} className="ont-link-group">
                        <div className="ont-link-grp-head">
                          <span className="ont-dot" style={{ background: grp.pred.color }} />
                          <strong>{predLabel(grp.pred, grp.direction)}</strong>
                          <code className="ont-pred-id">{grp.direction === 'out' ? `${grp.pred.id} →` : `← ${grp.pred.id}`}</code>
                          <span className="ont-grp-cnt num">{grp.items.length}</span>
                        </div>
                        <div className="ont-link-pills">
                          {grp.items.slice(0, 30).map((item, idx) => (
                            <button
                              key={`${item.node.id}-${idx}`}
                              type="button"
                              className="ont-link-pill"
                              onClick={() => focusNode(item.node.id)}
                              title={item.note ? `${item.node.label} (${item.note})` : item.node.label}
                            >
                              <span className="ont-dot" style={{ background: clsColor(item.node.cls) }} />
                              <span>{nodeLabel(item.node)}</span>
                              {item.node.country_code && item.node.cls !== 'Country' && (
                                <span className="ont-cc">{item.node.country_code}</span>
                              )}
                            </button>
                          ))}
                          {grp.items.length > 30 && (
                            <span className="ont-more-hint">
                              +{grp.items.length - 30} {isKo ? '개 더' : 'more'}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {inspectorTab === 'turtle' && (
                  <pre className="ont-code"><code>{turtleSnippet}</code></pre>
                )}

                {inspectorTab === 'jsonld' && (
                  <pre className="ont-code"><code>{jsonldSnippet}</code></pre>
                )}
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* MODE 2: SCHEMA / TBOX */}
      {mode === 'schema' && (
        <section className="ont-schema">
          <div className="ont-schema-grid">
            <div className="ont-schema-classes">
              <h2 className="ont-sec-title">
                {isKo ? '14개 핵심 클래스 (데이터의 종류)' : '14 Core Classes (Entity Types)'}
              </h2>
              <p className="ont-sec-desc">
                {isKo
                  ? '카드를 클릭하면 이 종류와 연결되는 관계(화살표)와 대표 개체들이 오른쪽에 표시됩니다.'
                  : 'Click a class to inspect all outgoing/incoming predicates and sample entities.'}
              </p>
              <div className="ont-class-grid">
                {ontology.schema.classes.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`ont-class-card ${selectedSchemaClass === c.id ? 'active' : ''}`}
                    style={{ borderColor: selectedSchemaClass === c.id ? c.color : undefined }}
                    onClick={() => setSelectedSchemaClass(c.id)}
                  >
                    <div className="ont-class-top">
                      <span className="ont-dot" style={{ background: c.color }} />
                      <strong className="ont-class-name">{isKo ? c.label_ko : c.label_en}</strong>
                      <span className="ont-class-cnt num">{c.count}</span>
                    </div>
                    <div className="ont-class-meta">
                      <code>hm:{c.id}</code>
                      <span>→ {c.schema_mapping}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {activeSchemaClassDef && (
              <aside className="ont-schema-detail">
                <span className="ont-cls-badge" style={{ background: `${activeSchemaClassDef.color}1A`, color: activeSchemaClassDef.color, borderColor: `${activeSchemaClassDef.color}44` }}>
                  hm:{activeSchemaClassDef.id} · {activeSchemaClassDef.schema_mapping}
                </span>
                <h3 className="ont-ins-title">{isKo ? activeSchemaClassDef.label_ko : activeSchemaClassDef.label_en}</h3>
                <p className="ont-ins-sub">
                  {isKo ? activeSchemaClassDef.description_ko : activeSchemaClassDef.description_en}
                </p>

                <h4 className="ont-sub-h">{isKo ? '연결된 관계 (Predicates)' : 'Connected Predicates'}</h4>
                <div className="ont-schema-rels">
                  {activeSchemaPreds.map((p) => {
                    const isDom = p.domain.includes(activeSchemaClassDef.id);
                    const isRng = p.range.includes(activeSchemaClassDef.id);
                    return (
                      <div key={p.id} className="ont-schema-rel-row">
                        <span className="ont-dot" style={{ background: p.color }} />
                        <div className="ont-schema-rel-main">
                          <strong>{isKo ? p.label_ko : p.label_en}</strong> <code>hm:{p.id}</code>
                          <div className="ont-schema-rel-sig">
                            {isDom ? p.domain.join('|') : `(${p.domain.join('|')})`} → {isRng ? p.range.join('|') : `(${p.range.join('|')})`}
                          </div>
                        </div>
                        <span className="num ont-grp-cnt">{p.count}</span>
                      </div>
                    );
                  })}
                </div>

                <h4 className="ont-sub-h">{isKo ? '대표 개체 (클릭해서 탐색)' : 'Sample Entities'}</h4>
                <div className="ont-link-pills">
                  {activeSchemaClassDef.sample_ids.map((sid) => {
                    const sn = nodeById.get(sid);
                    if (!sn) return null;
                    return (
                      <button key={sid} type="button" className="ont-link-pill" onClick={() => focusNode(sid)}>
                        <span className="ont-dot" style={{ background: activeSchemaClassDef.color }} />
                        {nodeLabel(sn)}
                      </button>
                    );
                  })}
                </div>
              </aside>
            )}
          </div>

          <div className="ont-pred-table-wrap">
            <h2 className="ont-sec-title">{isKo ? '전체 16개 관계 사전' : 'All 16 Object Properties (Predicates)'}</h2>
            <table className="ont-table">
              <thead>
                <tr>
                  <th>{isKo ? '관계 (Predicate)' : 'Predicate'}</th>
                  <th>{isKo ? '출발 (주어 Domain)' : 'Domain'}</th>
                  <th>{isKo ? '도착 (목적어 Range)' : 'Range'}</th>
                  <th>{isKo ? '설명' : 'Description'}</th>
                  <th style={{ textAlign: 'right' }}>{isKo ? '건수' : 'Count'}</th>
                </tr>
              </thead>
              <tbody>
                {ontology.schema.predicates.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="ont-dot" style={{ background: p.color, marginInlineEnd: 6 }} />
                      <strong>{isKo ? p.label_ko : p.label_en}</strong>
                      <div className="ont-muted"><code>hm:{p.id}</code></div>
                    </td>
                    <td>{p.domain.map((d) => clsLabel(d)).join(', ')}</td>
                    <td>{p.range.map((r) => clsLabel(r)).join(', ')}</td>
                    <td>{isKo ? p.description_ko : p.description_en}</td>
                    <td style={{ textAlign: 'right' }} className="num">{formatNumber(p.count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* MODE 3: PATH FINDER */}
      {mode === 'path' && (
        <section className="ont-path-section">
          <div className="ont-path-intro">
            <h2 className="ont-sec-title">
              {isKo ? '두 개체는 어떻게 연결되어 있을까?' : 'How are two entities connected?'}
            </h2>
            <p className="ont-sec-desc">
              {isKo
                ? '출발과 도착을 고르면 온톨로지 그래프에서 가장 짧은 의미 연결 경로를 자동으로 찾아드립니다.'
                : 'Pick a start and target entity to compute the shortest semantic path across the knowledge graph.'}
            </p>
            <div className="ont-preset-chips">
              {EXAMPLE_PATHS.map((ep) => (
                <button
                  key={`${ep.start}-${ep.end}`}
                  type="button"
                  className={`ont-chip ${pathStartId === ep.start && pathEndId === ep.end ? 'active' : ''}`}
                  onClick={() => {
                    setPathStartId(ep.start);
                    setPathEndId(ep.end);
                  }}
                >
                  {isKo ? ep.labelKo : ep.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="ont-path-pickers">
            <div className="ont-picker">
              <label className="ont-picker-lbl">{isKo ? '출발 (Start)' : 'Start'}</label>
              <div className="ont-selected-pill">
                <span className="ont-dot" style={{ background: clsColor(nodeById.get(pathStartId)?.cls || '') }} />
                <strong>{nodeById.get(pathStartId) ? nodeLabel(nodeById.get(pathStartId)!) : pathStartId}</strong>
              </div>
              <div className="ont-search-box">
                <Search size={14} className="ont-search-icon" />
                <input
                  type="text"
                  className="text-input ont-search-input"
                  placeholder={isKo ? '출발 개체 변경 검색...' : 'Search start entity...'}
                  value={pathStartQuery}
                  onChange={(e) => setPathStartQuery(e.target.value)}
                />
                {pathStartHits.length > 0 && (
                  <div className="ont-search-pop">
                    {pathStartHits.map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        className="ont-search-item"
                        onClick={() => {
                          setPathStartId(hit.id);
                          setPathStartQuery('');
                        }}
                      >
                        <span className="ont-dot" style={{ background: clsColor(hit.cls) }} />
                        <span className="ont-search-item-name">{nodeLabel(hit)}</span>
                        <span className="ont-search-item-meta">{clsLabel(hit.cls)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="ont-path-arrow-mid" aria-hidden="true">
              <ArrowRight size={20} />
            </div>

            <div className="ont-picker">
              <label className="ont-picker-lbl">{isKo ? '도착 (Target)' : 'Target'}</label>
              <div className="ont-selected-pill">
                <span className="ont-dot" style={{ background: clsColor(nodeById.get(pathEndId)?.cls || '') }} />
                <strong>{nodeById.get(pathEndId) ? nodeLabel(nodeById.get(pathEndId)!) : pathEndId}</strong>
              </div>
              <div className="ont-search-box">
                <Search size={14} className="ont-search-icon" />
                <input
                  type="text"
                  className="text-input ont-search-input"
                  placeholder={isKo ? '도착 개체 변경 검색...' : 'Search target entity...'}
                  value={pathEndQuery}
                  onChange={(e) => setPathEndQuery(e.target.value)}
                />
                {pathEndHits.length > 0 && (
                  <div className="ont-search-pop">
                    {pathEndHits.map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        className="ont-search-item"
                        onClick={() => {
                          setPathEndId(hit.id);
                          setPathEndQuery('');
                        }}
                      >
                        <span className="ont-dot" style={{ background: clsColor(hit.cls) }} />
                        <span className="ont-search-item-name">{nodeLabel(hit)}</span>
                        <span className="ont-search-item-meta">{clsLabel(hit.cls)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <label className="ont-geo-check" style={{ marginTop: 10 }}>
            <input
              type="checkbox"
              checked={pathExcludeGeo}
              onChange={(e) => setPathExcludeGeo(e.target.checked)}
            />
            <span>
              {isKo
                ? '기술·비즈니스 관계 우선 (단순 국가 경유 제외)'
                : 'Prefer semantic links (exclude trivial country hops)'}
            </span>
          </label>

          <div className="ont-path-result">
            {pathResult === null ? (
              <div className="ont-empty-path">
                {isKo
                  ? '직접적인 비지리 경로를 찾지 못했습니다. 위 체크박스를 해제해 국가 경유 경로도 확인해 보세요.'
                  : 'No semantic path found. Try unchecking the country filter to allow geographic hops.'}
              </div>
            ) : pathResult.length === 0 ? (
              <div className="ont-empty-path">
                {isKo ? '출발과 도착이 같은 개체입니다.' : 'Start and target are the same entity.'}
              </div>
            ) : (
              <>
                <div className="ont-path-summary">
                  <strong>
                    {isKo
                      ? `총 ${pathResult.length}단계 연결 경로를 찾았습니다`
                      : `Found a ${pathResult.length}-hop semantic path`}
                  </strong>
                </div>
                <div className="ont-chain">
                  <button type="button" className="ont-chain-card" onClick={() => focusNode(pathStartId)}>
                    <span className="ont-cls-micro" style={{ color: clsColor(nodeById.get(pathStartId)?.cls || '') }}>
                      {clsLabel(nodeById.get(pathStartId)?.cls || '')}
                    </span>
                    <strong>{nodeById.get(pathStartId) ? nodeLabel(nodeById.get(pathStartId)!) : pathStartId}</strong>
                    {nodeById.get(pathStartId)?.country_code && (
                      <span className="ont-muted">{countryName(nodeById.get(pathStartId)!.country_code!)}</span>
                    )}
                  </button>
                  {pathResult.map((step, idx) => {
                    const nextNode = nodeById.get(step.otherId);
                    const pd = predById.get(step.edge.p);
                    if (!nextNode || !pd) return null;
                    return (
                      <div key={`${step.otherId}-${idx}`} className="ont-chain-step">
                        <div className="ont-chain-edge" style={{ color: pd.color }}>
                          <span>{predLabel(pd, step.direction)}</span>
                          <ArrowRight size={15} />
                        </div>
                        <button type="button" className="ont-chain-card" onClick={() => focusNode(nextNode.id)}>
                          <span className="ont-cls-micro" style={{ color: clsColor(nextNode.cls) }}>
                            {clsLabel(nextNode.cls)}
                          </span>
                          <strong>{nodeLabel(nextNode)}</strong>
                          {nextNode.country_code && nextNode.cls !== 'Country' && (
                            <span className="ont-muted">{countryName(nextNode.country_code)}</span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>
      )}
      </div>
    </div>
  );
}
