# 00. Executive Summary and Architecture

> Snapshot (`as_of_date`): `2026-12-30` | Scope: global research data, 30-language i18n, interactive 3D Globe and Civilization hex map

## 1. Vision

**Global Humanoid Map** integrates the global humanoid robotics ecosystem onto a single interactive world atlas supporting **30 languages** (including Arabic, Hebrew, and Persian RTL). Every country, city hub, university, robot OEM, supplier, and open-source repository cross-links six evidence tracks:

1. **Research and papers**: OpenAlex and arXiv publications linked to 600 geolocated institutions (ROR + WGS84).
2. **Open-source stack**: Hardware, simulation/RL, whole-body control (WBC), VLA models, datasets, and teleoperation repos.
3. **Market size and robot catalog**: Institutional forecasts (Goldman Sachs, Morgan Stanley, TrendForce), BOM teardown, and 145 tracked platforms.
4. **Capital flows**: 101 funding rounds, M&A deals, IPOs, and state guidance funds totaling $33.5B tracked.
5. **Policies and standards**: National strategies and global safety standards including `ISO 10218:2025` and `ISO 25785-1`.
6. **Media and live news**: 564 multi-language news articles across 195 publishers plus 107 channels, podcasts, and conferences.

![VLA and manipulation research drove a 23x publication surge from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API indexed works (2010 to 2026), aggregated in `data/trends.json`.*

![Annual humanoid funding jumped 32x from 2023 to 2025 as China and the US split leadership](visuals/04_global_capital_and_leadership.png)
*Sources: Global Humanoid Atlas investment tracker (`data/investments.json`) and OpenAlex/Atlas country metrics (`data/countries.json`).*

## 2. Data architecture

- Canonical JSON datasets in `data/*.json` serve as the single source of truth.
- RFC 7946 GeoJSON layers in `data/geo/*.geojson` strictly encode coordinates as `[lng, lat]`.
- `scripts/validate_data.py` enforces coordinate sanity, referential integrity, and 30-locale key completeness in CI before every GitHub Pages build.
- `scripts/sync_web_assets.py` bundles `data/`, `i18n/`, `docs/`, and `docs/visuals/*.png` into `web/public/content/`.

## 3. Dual map experience and 30-language i18n

- **Atlas 3D Globe (MapLibre GL JS v5)**: Google Trends-style choropleth shading, 128 active city hubs, rich hover cards, atmospheric rim, and robot photography.
- **Civilization 4X Hex Map (HTML5 Canvas)**: Inspired by `karpathy.ai/usaciv`, mapping real research, hardware, funding, and open-source metrics onto biomes, territory borders, trade corridors, districts, and wonders.
- **30-language localization**: Complete UI dictionary in `i18n/ui-messages-30lang.json`, localized country names via `Intl.DisplayNames`, and multi-language research editions (`ko`, `en`, `ja`, `zh-Hans`).
