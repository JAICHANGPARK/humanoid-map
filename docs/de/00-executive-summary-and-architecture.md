# 00. Executive Summary und Architektur

> Snapshot (`as_of_date`): `2026-12-30` | Umfang: globale Forschungsdaten, i18n in 30 Sprachen, interaktiver 3D-Globus und Civilization-Hex-Karte

## 1. Vision

**Global Humanoid Map** integriert das globale Ökosystem der humanoiden Robotik auf einem einzigen interaktiven Weltatlas, der **30 Sprachen** unterstützt (einschließlich Arabisch, Hebräisch und Persisch mit RTL-Schreibrichtung). Jedes Land, jeder Stadt-Hub, jede Universität, jeder Roboter-OEM, jeder Zulieferer und jedes Open-Source-Repository verknüpft sechs Nachweisstränge:

1. **Forschung und Publikationen**: OpenAlex- und arXiv-Publikationen, verknüpft mit 600 geolokalisierten Institutionen (ROR + WGS84).
2. **Open-Source-Stack**: Hardware, Simulation/RL, Whole-Body Control (WBC), VLA-Modelle, Datensätze und Teleoperations-Repositories.
3. **Marktgröße und Roboterkatalog**: Institutionelle Prognosen (Goldman Sachs, Morgan Stanley, TrendForce), BOM-Aufschlüsselung und 145 erfasste Plattformen.
4. **Kapitalflüsse**: 101 Finanzierungsrunden, M&A-Transaktionen, Börsengänge (IPOs) und staatliche Lenkungsfonds mit einem erfassten Gesamtvolumen von $33.5B.
5. **Richtlinien und Normen**: Nationale Strategien sowie globale Sicherheitsnormen einschließlich `ISO 10218:2025` und `ISO 25785-1`.
6. **Medien und aktuelle Nachrichten**: 564 mehrsprachige Nachrichtenartikel aus 195 Publikationen sowie 107 Kanäle, Podcasts und Konferenzen.

![VLA- und Manipulationsforschung trieben von 2010 bis 2026 einen 23x Publikationsanstieg voran](visuals/02_research_surge_small_multiples.png)
*Quellen: In der OpenAlex API indexierte Arbeiten (2010 bis 2026), aggregiert in `data/trends.json`.*

![Die jährlichen Humanoid-Investitionen stiegen von 2023 bis 2025 um das 32x, während sich China und die USA die Führung teilten](visuals/04_global_capital_and_leadership.png)
*Quellen: Investment-Tracker des Global Humanoid Atlas (`data/investments.json`) und OpenAlex/Atlas-Länderkennzahlen (`data/countries.json`).*

## 2. Datenarchitektur

- Kanonische JSON-Datensätze in `data/*.json` dienen als Single Source of Truth.
- RFC-7946-GeoJSON-Layer in `data/geo/*.geojson` kodieren Koordinaten strikt als `[lng, lat]`.
- `scripts/validate_data.py` erzwingt Koordinatenplausibilität, referenzielle Integrität und die Vollständigkeit der Schlüssel für alle 30 Gebietsschemata in der CI vor jedem GitHub-Pages-Build.
- `scripts/sync_web_assets.py` bündelt `data/`, `i18n/`, `docs/` und `docs/visuals/*.png` in `web/public/content/`.

## 3. Duales Kartenerlebnis und i18n in 30 Sprachen

- **Atlas-3D-Globus (MapLibre GL JS v5)**: Choroplethen-Schattierung im Stil von Google Trends, 128 aktive Stadt-Hubs, detailreiche Hover-Karten, atmosphärischer Rand und Roboterfotografien.
- **Civilization-4X-Hex-Karte (HTML5 Canvas)**: Inspiriert von `karpathy.ai/usaciv`, bildet reale Forschungs-, Hardware-, Finanzierungs- und Open-Source-Kennzahlen auf Biome, Gebietsgrenzen, Handelskorridore, Distrikte und Weltwunder ab.
- **Lokalisierung in 30 Sprachen**: Vollständiges UI-Wörterbuch in `i18n/ui-messages-30lang.json`, lokalisierte Ländernamen über `Intl.DisplayNames` sowie mehrsprachige Forschungsausgaben (`ko`, `en`, `ja`, `zh-Hans`).
