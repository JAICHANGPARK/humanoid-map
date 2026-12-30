#!/usr/bin/env python3
"""Generate a self-contained interactive HTML graph viewer for an OKF v0.3 bundle.

Adapts the official open-knowledge-format reference viewer (Apache-2.0) to work
standalone without installing the reference_agent package. Resolves both body
Markdown links (OKF v0.3 §6.1) and in-bundle path fields (OKF v0.3 §6.4).
"""

from __future__ import annotations

import argparse
import json
import os
import re
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import unquote

import yaml

_INDEX_NAME = "index.md"
_LOG_NAME = "log.md"
_LINK_RE = re.compile(r"(?<!!)\[[^\]]*\]\(\s*<?([^)\s>]+\.md)(?:#[^)\s>]*)?>?(?:\s+\"[^\"]*\")?\s*\)")
_SCHEME_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")
_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
_DATETIME_RE = re.compile(r"^\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}:\d{2}(\.\d+)?([Zz]|[+-]\d{2}:\d{2})$")

_TYPE_PALETTE = {
    "Dataset": "#2563eb",
    "Research Report": "#7c3aed",
    "Regional Analysis": "#0891b2",
    "Policy": "#d97706",
    "Standard": "#dc2626",
    "Taxonomy": "#059669",
    "Metric": "#db2777",
    "Playbook": "#4f46e5",
    "Reference": "#475569",
    "BigQuery Dataset": "#8b5cf6",
    "BigQuery Table": "#3b82f6",
}
_DEFAULT_NODE_COLOR = "#64748b"


class _Loader(yaml.SafeLoader):
    pass


_Loader.yaml_implicit_resolvers = {
    ch: [(tag, rx) for tag, rx in resolvers if tag != "tag:yaml.org,2002:timestamp"]
    for ch, resolvers in yaml.SafeLoader.yaml_implicit_resolvers.items()
}


def _parse_ts(value: Any) -> datetime | None:
    if not isinstance(value, str):
        return None
    try:
        if _DATE_RE.match(value):
            return datetime.fromisoformat(value + "T00:00:00+00:00")
        if _DATETIME_RE.match(value):
            return datetime.fromisoformat(value.upper().replace("Z", "+00:00"))
    except ValueError:
        return None
    return None


def _split_frontmatter(text: str) -> tuple[dict[str, Any], str] | None:
    lines = text.lstrip("\ufeff").splitlines()
    if not lines or lines[0].rstrip("\r") != "---":
        return None
    for idx in range(1, len(lines)):
        if lines[idx].rstrip("\r") == "---":
            raw_yaml = "\n".join(lines[1:idx])
            body = "\n".join(lines[idx + 1 :])
            meta = yaml.load(raw_yaml, Loader=_Loader) or {}
            if not isinstance(meta, dict):
                return None
            return meta, body
    return None


def _normalize_verified(fm: dict[str, Any]) -> list[dict[str, Any]]:
    raw = fm.get("verified")
    if not raw:
        return []
    items = raw if isinstance(raw, list) else [raw]
    return [x for x in items if isinstance(x, dict) and x.get("by") and x.get("at")]


def _trust_tier(fm: dict[str, Any]) -> str:
    gen = fm.get("generated")
    gen_at = _parse_ts(gen.get("at")) if isinstance(gen, dict) else None
    current = []
    for ev in _normalize_verified(fm):
        ev_at = _parse_ts(ev.get("at"))
        if ev_at is None:
            continue
        if gen_at is None or ev_at >= gen_at:
            current.append(ev)
    if not current:
        return "unverified"
    if any(str(ev.get("by", "")).startswith("human:") for ev in current):
        return "human-reviewed"
    return "machine-confirmed"


def _is_stale(fm: dict[str, Any], now: datetime) -> bool:
    raw = fm.get("stale_after")
    if raw is None or raw == "":
        return False
    ts = _parse_ts(raw)
    if ts is None:
        return True
    return now >= ts


def _resolve_concept_id(target: str, doc_dir: Path, bundle_root: Path) -> str | None:
    if not isinstance(target, str) or not target:
        return None
    if _SCHEME_RE.match(target) or target.startswith("//"):
        return None
    clean = unquote(target.split("#", 1)[0].split("?", 1)[0])
    if not clean.endswith(".md"):
        return None
    base = bundle_root if clean.startswith("/") else doc_dir
    candidate = Path(os.path.normpath(base / clean.lstrip("/")))
    try:
        rel = candidate.resolve().relative_to(bundle_root.resolve()).as_posix()
    except ValueError:
        return None
    if rel.endswith(".md"):
        rel = rel[:-3]
    if rel.endswith("/index") or rel in ("index", "log") or rel.endswith("/log"):
        return None
    return rel or None


def _extract_edges(body: str, fm: dict[str, Any], doc_dir: Path, bundle_root: Path) -> list[tuple[str, str]]:
    out: list[tuple[str, str]] = []
    seen: set[tuple[str, str]] = set()
    # Body Markdown links (§6.1)
    for m in _LINK_RE.finditer(body):
        cid = _resolve_concept_id(m.group(1), doc_dir, bundle_root)
        if cid and (cid, "link") not in seen:
            seen.add((cid, "link"))
            out.append((cid, "link"))
    # Path fields (§6.4)
    for key in ("resource", "superseded_by", "computation"):
        cid = _resolve_concept_id(fm.get(key), doc_dir, bundle_root)
        if cid and (cid, key) not in seen:
            seen.add((cid, key))
            out.append((cid, key))
    sources = fm.get("sources") or []
    if isinstance(sources, dict):
        sources = [sources]
    if isinstance(sources, list):
        for s in sources:
            if isinstance(s, dict):
                cid = _resolve_concept_id(s.get("resource"), doc_dir, bundle_root)
                if cid and (cid, "source") not in seen:
                    seen.add((cid, "source"))
                    out.append((cid, "source"))
    return out


@dataclass
class Concept:
    id: str
    type: str
    title: str
    description: str
    resource: str
    tags: list[str]
    body: str
    status: str = "stable"
    generated: dict[str, Any] = field(default_factory=dict)
    verified: list[dict[str, Any]] = field(default_factory=list)
    stale_after: str = ""
    sources: list[dict[str, Any]] = field(default_factory=list)
    trust_tier: str = "unverified"
    stale: bool = False
    links_to: list[tuple[str, str]] = field(default_factory=list)

    def to_node(self) -> dict[str, Any]:
        return {
            "data": {
                "id": self.id,
                "label": self.title or self.id,
                "type": self.type,
                "description": self.description,
                "resource": self.resource,
                "tags": self.tags,
                "status": self.status,
                "generated": self.generated,
                "verified": self.verified,
                "stale_after": self.stale_after,
                "sources": self.sources,
                "trust_tier": self.trust_tier,
                "stale": self.stale,
                "color": _TYPE_PALETTE.get(self.type, _DEFAULT_NODE_COLOR),
                "size": 28 + min(42, len(self.body) // 350),
            }
        }


def _walk_concepts(bundle_root: Path, now: datetime) -> list[Concept]:
    concepts: list[Concept] = []
    for md_path in sorted(bundle_root.rglob("*.md")):
        parts = md_path.relative_to(bundle_root).parts
        if any(p.startswith(".") for p in parts):
            continue
        if md_path.name in (_INDEX_NAME, _LOG_NAME):
            continue
        parsed = _split_frontmatter(md_path.read_text(encoding="utf-8"))
        if parsed is None:
            continue
        fm, body = parsed
        ctype = fm.get("type")
        if not isinstance(ctype, str) or not ctype.strip():
            continue
        tags_raw = fm.get("tags") or []
        tags = [str(t) for t in (tags_raw if isinstance(tags_raw, list) else [tags_raw])]
        sources_raw = fm.get("sources") or []
        if isinstance(sources_raw, dict):
            sources_raw = [sources_raw]
        sources = [s for s in sources_raw if isinstance(s, dict)]
        cid = "/".join(md_path.relative_to(bundle_root).with_suffix("").parts)
        concepts.append(
            Concept(
                id=cid,
                type=ctype.strip(),
                title=str(fm.get("title") or cid),
                description=str(fm.get("description") or ""),
                resource=str(fm.get("resource") or ""),
                tags=tags,
                body=body,
                status=str(fm.get("status") or "stable"),
                generated=fm.get("generated") if isinstance(fm.get("generated"), dict) else {},
                verified=_normalize_verified(fm),
                stale_after=str(fm.get("stale_after") or ""),
                sources=sources,
                trust_tier=_trust_tier(fm),
                stale=_is_stale(fm, now),
                links_to=_extract_edges(body, fm, md_path.parent, bundle_root),
            )
        )
    return concepts


def _build_graph(concepts: list[Concept]) -> dict[str, Any]:
    ids = {c.id for c in concepts}
    nodes = [c.to_node() for c in concepts]
    edges: list[dict[str, Any]] = []
    seen_edges: set[tuple[str, str]] = set()
    for c in concepts:
        for target, kind in c.links_to:
            if target == c.id or target not in ids:
                continue
            key = (c.id, target)
            if key in seen_edges:
                continue
            seen_edges.add(key)
            edges.append({"data": {"id": f"{c.id}__{target}", "source": c.id, "target": target, "kind": kind}})
    return {
        "nodes": nodes,
        "edges": edges,
        "bodies": {c.id: c.body for c in concepts},
        "types": sorted({c.type for c in concepts}),
        "palette": _TYPE_PALETTE,
    }


_HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OKF Bundle Viewer</title>
<script src="https://cdn.jsdelivr.net/npm/cytoscape@3.28.1/dist/cytoscape.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/marked@12.0.0/marked.min.js"></script>
<style>
* { box-sizing: border-box; }
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif; font-size: 14px; color: #0f172a; background: #f8fafc; display: flex; flex-direction: column; height: 100vh; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 16px; background: #fff; border-bottom: 1px solid #e2e8f0; flex-shrink: 0; }
.title strong { font-size: 16px; margin-right: 8px; }
.muted { color: #64748b; font-size: 12px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; }
.controls input, .controls select, .controls button { font-size: 13px; padding: 5px 8px; border: 1px solid #cbd5e1; border-radius: 6px; background: #fff; }
.controls input { width: 220px; }
.controls button { cursor: pointer; background: #f1f5f9; }
.controls button:hover { background: #e2e8f0; }
main { display: flex; flex: 1; min-height: 0; }
#graph { flex: 1 1 56%; background: #fff; border-right: 1px solid #e2e8f0; min-width: 0; position: relative; }
#legend { position: absolute; left: 12px; bottom: 12px; background: rgba(255,255,255,0.92); border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; display: flex; flex-wrap: wrap; gap: 6px 10px; max-width: calc(100% - 24px); font-size: 11px; pointer-events: none; }
.legend-item { display: inline-flex; align-items: center; gap: 5px; }
.legend-dot { width: 9px; height: 9px; border-radius: 50%; border: 1px solid #0f172a; }
#detail { flex: 0 0 44%; overflow-y: auto; padding: 18px 24px; background: #fff; }
#detail-empty { text-align: center; margin-top: 40px; }
.detail-header { margin-bottom: 12px; }
.detail-header h1 { font-size: 20px; margin: 6px 0 4px; font-weight: 700; }
.type-chip { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 600; color: #fff; background: #64748b; text-transform: uppercase; letter-spacing: 0.4px; }
.badges { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 10px; }
.badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; }
.badge.status-stable { background: #ecfdf5; border-color: #6ee7b7; color: #065f46; }
.badge.status-draft { background: #fffbeb; border-color: #fcd34d; color: #92400e; }
.badge.status-deprecated { background: #fef2f2; border-color: #fca5a5; color: #991b1b; }
.badge.trust-human-reviewed { background: #eff6ff; border-color: #93c5fd; color: #1e40af; }
.badge.trust-machine-confirmed { background: #f5f3ff; border-color: #c4b5fd; color: #5b21b6; }
.badge.trust-unverified { background: #f1f5f9; border-color: #cbd5e1; color: #475569; }
dl.frontmatter { display: grid; grid-template-columns: 90px 1fr; row-gap: 6px; column-gap: 12px; margin: 10px 0 14px; font-size: 13px; }
dl.frontmatter dt { color: #64748b; font-weight: 600; }
dl.frontmatter dd { margin: 0; }
dl.frontmatter a { color: #2563eb; word-break: break-word; }
.tag { display: inline-block; padding: 1px 6px; margin: 0 4px 2px 0; border-radius: 4px; background: #f1f5f9; color: #475569; font-size: 11px; }
.sources-list { margin: 0; padding-left: 16px; }
#detail-body { line-height: 1.65; }
#detail-body h1 { font-size: 17px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-top: 20px; }
#detail-body h2 { font-size: 15px; margin-top: 16px; }
#detail-body table { border-collapse: collapse; width: 100%; margin: 10px 0; font-size: 12.5px; }
#detail-body th, #detail-body td { border: 1px solid #e2e8f0; padding: 6px 8px; text-align: left; vertical-align: top; }
#detail-body th { background: #f8fafc; font-weight: 600; }
#detail-body code { background: #f1f5f9; padding: 1px 4px; border-radius: 4px; font-size: 12px; }
#detail-body pre { background: #0f172a; color: #e2e8f0; padding: 12px; border-radius: 6px; overflow-x: auto; }
#detail-body pre code { background: transparent; padding: 0; color: inherit; }
#detail-body a.internal { color: #2563eb; font-weight: 500; text-decoration: none; border-bottom: 1px dashed #2563eb; }
#detail-body a.external { color: #0f766e; }
#detail-backlinks { margin-top: 24px; padding-top: 12px; border-top: 1px solid #e2e8f0; }
#detail-backlinks h2 { font-size: 14px; margin: 0 0 8px; }
#backlinks-list { margin: 0; padding-left: 18px; }
#backlinks-list a { color: #2563eb; cursor: pointer; text-decoration: underline; }
@media (max-width: 900px) { main { flex-direction: column; } #graph { flex: none; height: 42vh; border-right: none; border-bottom: 1px solid #e2e8f0; } #detail { flex: 1; } }
</style>
</head>
<body>
<header>
  <div class="title">
    <strong id="bundle-name"></strong>
    <span class="muted" id="bundle-stats"></span>
  </div>
  <div class="controls">
    <input id="search" type="search" placeholder="검색: 제목 / ID / 태그">
    <select id="filter-type"><option value="">All types</option></select>
    <select id="layout">
      <option value="cose">cose (force)</option>
      <option value="concentric">concentric</option>
      <option value="breadthfirst">breadth-first</option>
      <option value="circle">circle</option>
      <option value="grid">grid</option>
    </select>
    <button id="reset">Reset view</button>
  </div>
</header>
<main>
  <section id="graph"><div id="legend"></div></section>
  <section id="detail">
    <div id="detail-empty" class="muted">노드를 클릭해 상세 내용을 확인하세요.</div>
    <article id="detail-content" hidden>
      <header class="detail-header">
        <span class="type-chip" id="detail-type"></span>
        <h1 id="detail-title"></h1>
        <div class="muted" id="detail-id"></div>
      </header>
      <div class="badges" id="detail-badges"></div>
      <dl class="frontmatter">
        <dt>Description</dt><dd id="detail-description"></dd>
        <dt>Resource</dt><dd id="detail-resource"></dd>
        <dt>Tags</dt><dd id="detail-tags"></dd>
        <dt>Generated</dt><dd id="detail-generated"></dd>
        <dt>Verified</dt><dd id="detail-verified"></dd>
        <dt>Sources</dt><dd id="detail-sources"></dd>
      </dl>
      <hr>
      <div id="detail-body"></div>
      <section id="detail-backlinks" hidden>
        <h2>Cited by</h2>
        <ul id="backlinks-list"></ul>
      </section>
    </article>
  </section>
</main>
<script>
window.BUNDLE_NAME = __BUNDLE_NAME__;
window.BUNDLE = __BUNDLE_DATA__;
</script>
<script>
(function () {
  const bundle = window.BUNDLE;
  const bundleName = window.BUNDLE_NAME;
  document.title = `${bundleName} — OKF v0.3 Viewer`;
  document.getElementById("bundle-name").textContent = bundleName;
  document.getElementById("bundle-stats").textContent =
    `OKF v0.3 · ${bundle.nodes.length} concepts · ${bundle.edges.length} links`;

  const typeSelect = document.getElementById("filter-type");
  const legend = document.getElementById("legend");
  for (const t of bundle.types) {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    typeSelect.appendChild(opt);
    const item = document.createElement("span");
    item.className = "legend-item";
    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.style.background = bundle.palette[t] || "#64748b";
    item.appendChild(dot);
    item.appendChild(document.createTextNode(t));
    legend.appendChild(item);
  }

  const backlinks = {};
  for (const edge of bundle.edges) {
    const { source, target } = edge.data;
    (backlinks[target] ||= []).push(source);
  }
  const nodeIndex = {};
  for (const n of bundle.nodes) nodeIndex[n.data.id] = n.data;

  const cy = cytoscape({
    container: document.getElementById("graph"),
    elements: [...bundle.nodes, ...bundle.edges],
    style: [
      {
        selector: "node",
        style: {
          "background-color": "data(color)",
          "label": "data(label)",
          "color": "#0f172a",
          "font-size": 10,
          "text-valign": "bottom",
          "text-margin-y": 4,
          "text-wrap": "wrap",
          "text-max-width": 120,
          "width": "data(size)",
          "height": "data(size)",
          "border-width": 1,
          "border-color": "#0f172a",
        },
      },
      { selector: "node[?stale]", style: { "border-width": 2, "border-color": "#b91c1c", "border-style": "dashed" } },
      { selector: 'node[status = "deprecated"]', style: { "opacity": 0.55 } },
      { selector: "node:selected", style: { "border-width": 3, "border-color": "#f59e0b" } },
      {
        selector: "edge",
        style: {
          "width": 1.2,
          "line-color": "#cbd5e1",
          "target-arrow-color": "#cbd5e1",
          "target-arrow-shape": "triangle",
          "curve-style": "bezier",
          "arrow-scale": 0.75,
        },
      },
      { selector: "edge:selected", style: { "line-color": "#f59e0b", "target-arrow-color": "#f59e0b", "width": 2.4 } },
      { selector: ".dim", style: { "opacity": 0.12 } },
    ],
    layout: { name: "cose", animate: false, padding: 30 },
    wheelSensitivity: 0.25,
  });

  function clearSelection() {
    cy.elements().unselect();
    document.getElementById("detail-content").hidden = true;
    document.getElementById("detail-empty").hidden = false;
  }

  cy.on("tap", "node", (evt) => showDetail(evt.target.id()));
  cy.on("tap", (evt) => { if (evt.target === cy) clearSelection(); });
  document.getElementById("layout").addEventListener("change", (e) => {
    cy.layout({ name: e.target.value, animate: false, padding: 30 }).run();
  });
  document.getElementById("reset").addEventListener("click", () => {
    cy.fit(null, 30);
    document.getElementById("search").value = "";
    typeSelect.value = "";
    cy.elements().removeClass("dim");
  });

  function applyFilters() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    const t = typeSelect.value;
    if (!q && !t) { cy.elements().removeClass("dim"); return; }
    cy.nodes().forEach((n) => {
      const d = n.data();
      const hay = `${d.label || ""} ${d.id} ${(d.tags || []).join(" ")}`.toLowerCase();
      const matchQ = !q || hay.includes(q);
      const matchT = !t || d.type === t;
      n.toggleClass("dim", !(matchQ && matchT));
    });
    cy.edges().forEach((edge) => {
      edge.toggleClass("dim", edge.source().hasClass("dim") || edge.target().hasClass("dim"));
    });
  }
  document.getElementById("search").addEventListener("input", applyFilters);
  typeSelect.addEventListener("change", applyFilters);

  function makeBadge(text, cls) {
    const span = document.createElement("span");
    span.className = "badge " + cls;
    span.textContent = text;
    return span;
  }
  function formatActorEvent(ev) {
    if (!ev || !ev.by) return "—";
    return ev.at ? `${ev.by} · ${ev.at}` : String(ev.by);
  }
  function resolveTarget(href, fromId) {
    let path = href.split("#")[0];
    if (!path.endsWith(".md") || /^[a-z][a-z0-9+.-]*:/i.test(path)) return null;
    try { path = decodeURIComponent(path); } catch { return null; }
    const parts = path.startsWith("/") ? [] : fromId.split("/").slice(0, -1);
    for (const seg of path.split("/")) {
      if (seg === "" || seg === ".") continue;
      if (seg === "..") { if (!parts.length) return null; parts.pop(); }
      else parts.push(seg);
    }
    return parts.join("/").slice(0, -3);
  }
  function rewriteInternalLinks(root, fromId) {
    root.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href) return;
      const target = resolveTarget(href, fromId);
      if (target && nodeIndex[target]) {
        a.className = "internal";
        a.setAttribute("href", "javascript:void(0)");
        a.addEventListener("click", (e) => { e.preventDefault(); showDetail(target); });
        return;
      }
      a.className = "external";
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
  }

  function showDetail(conceptId) {
    const data = nodeIndex[conceptId];
    if (!data) return;
    const node = cy.getElementById(conceptId);
    cy.elements().unselect();
    node.select();

    document.getElementById("detail-empty").hidden = true;
    document.getElementById("detail-content").hidden = false;
    const typeEl = document.getElementById("detail-type");
    typeEl.textContent = data.type;
    typeEl.style.background = data.color;
    document.getElementById("detail-title").textContent = data.label;
    document.getElementById("detail-id").textContent = conceptId + ".md";
    document.getElementById("detail-description").textContent = data.description || "—";

    const resEl = document.getElementById("detail-resource");
    resEl.innerHTML = "";
    if (data.resource) {
      if (/^https?:\\/\\//.test(data.resource)) {
        const a = document.createElement("a");
        a.href = data.resource;
        a.textContent = data.resource;
        a.target = "_blank";
        a.rel = "noopener";
        resEl.appendChild(a);
      } else {
        resEl.textContent = data.resource;
      }
    } else {
      resEl.textContent = "—";
    }

    const tagsEl = document.getElementById("detail-tags");
    tagsEl.innerHTML = "";
    if ((data.tags || []).length) {
      for (const tag of data.tags) {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = tag;
        tagsEl.appendChild(span);
      }
    } else tagsEl.textContent = "—";

    const badgesEl = document.getElementById("detail-badges");
    badgesEl.innerHTML = "";
    const status = data.status || "stable";
    badgesEl.appendChild(makeBadge(status, "status-" + status));
    const tier = data.trust_tier || "unverified";
    badgesEl.appendChild(makeBadge(tier.replace(/-/g, " "), "trust-" + tier));

    document.getElementById("detail-generated").textContent = formatActorEvent(data.generated);
    const verified = data.verified || [];
    document.getElementById("detail-verified").textContent =
      verified.length ? verified.map(formatActorEvent).join("; ") : "—";

    const sourcesEl = document.getElementById("detail-sources");
    sourcesEl.innerHTML = "";
    const sources = data.sources || [];
    if (sources.length) {
      const ul = document.createElement("ul");
      ul.className = "sources-list";
      for (const s of sources) {
        const li = document.createElement("li");
        const label = s.title || s.resource || s.id || "source";
        if (s.resource && /^https?:\\/\\//.test(s.resource)) {
          const a = document.createElement("a");
          a.href = s.resource;
          a.textContent = label;
          a.target = "_blank";
          a.rel = "noopener";
          li.appendChild(a);
        } else {
          li.textContent = s.resource ? `${label} (${s.resource})` : label;
        }
        ul.appendChild(li);
      }
      sourcesEl.appendChild(ul);
    } else sourcesEl.textContent = "—";

    const body = bundle.bodies[conceptId] || "";
    const bodyEl = document.getElementById("detail-body");
    bodyEl.innerHTML = marked.parse(body, { breaks: false, gfm: true });
    rewriteInternalLinks(bodyEl, conceptId);

    const bl = backlinks[conceptId] || [];
    const blSection = document.getElementById("detail-backlinks");
    const blList = document.getElementById("backlinks-list");
    blList.innerHTML = "";
    if (bl.length) {
      blSection.hidden = false;
      for (const src of bl) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.textContent = nodeIndex[src]?.label || src;
        a.addEventListener("click", () => showDetail(src));
        li.appendChild(a);
        const muted = document.createElement("span");
        muted.className = "muted";
        muted.textContent = ` (${src})`;
        li.appendChild(muted);
        blList.appendChild(li);
      }
    } else blSection.hidden = true;

    cy.animate({ center: { eles: node }, zoom: Math.max(cy.zoom(), 0.95) }, { duration: 180 });
  }

  const initial =
    bundle.nodes.find((n) => n.data.id === "research/ecosystem-overview") ||
    bundle.nodes[0];
  if (initial) showDetail(initial.data.id);
})();
</script>
</body>
</html>
"""


def generate_visualization(bundle_root: Path, out_path: Path, bundle_name: str | None = None) -> dict[str, int]:
    bundle_root = bundle_root.resolve()
    out_path = out_path.resolve()
    if not bundle_root.is_dir():
        raise FileNotFoundError(f"Bundle directory not found: {bundle_root}")
    concepts = _walk_concepts(bundle_root, datetime.now(timezone.utc))
    graph = _build_graph(concepts)
    name = bundle_name or bundle_root.name
    html = _HTML_TEMPLATE.replace("__BUNDLE_NAME__", json.dumps(name, ensure_ascii=False)).replace(
        "__BUNDLE_DATA__", json.dumps(graph, ensure_ascii=False, default=str)
    )
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding="utf-8")
    return {"concepts": len(concepts), "edges": len(graph["edges"]), "bytes": len(html.encode("utf-8"))}


def main() -> None:
    parser = argparse.ArgumentParser(description="Build interactive HTML viewer for an OKF v0.3 bundle.")
    parser.add_argument("--bundle", type=Path, required=True, help="Bundle root directory")
    parser.add_argument("--out", type=Path, help="Output HTML path (default: <bundle>/viz.html)")
    parser.add_argument("--name", help="Display name in viewer header")
    args = parser.parse_args()
    out = args.out or (args.bundle / "viz.html")
    stats = generate_visualization(args.bundle, out, bundle_name=args.name)
    print(f"Generated {out}: {stats['concepts']} concepts, {stats['edges']} edges, {stats['bytes']:,} bytes")


if __name__ == "__main__":
    main()
