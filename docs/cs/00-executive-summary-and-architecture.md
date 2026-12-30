# 00. Shrnutí a architektura

> Snímek (`as_of_date`): `2026-12-30` | Rozsah: globální výzkumná data, i18n pro 30 jazyků, interaktivní 3D glóbus a hexová mapa ve stylu Civilization

## 1. Vize

**Global Humanoid Map** integruje globální ekosystém humanoidní robotiky do jediného interaktivního světového atlasu s podporou **30 jazyků** (včetně arabštiny, hebrejštiny a perštiny se směrem RTL). Každá země, městské centrum, univerzita, výrobce robotů (OEM), dodavatel a open-source repozitář vzájemně propojuje šest oblastí důkazů:

1. **Výzkum a vědecké články**: Publikace z OpenAlex a arXiv propojené s 600 geolokovanými institucemi (ROR + WGS84).
2. **Open-source stack**: Repozitáře pro hardware, simulace/RL, řízení celého těla (WBC), modely VLA, datové sady a teleoperaci.
3. **Velikost trhu a katalog robotů**: Institucionální prognózy (Goldman Sachs, Morgan Stanley, TrendForce), analýzy kusovníku (BOM) a 145 sledovaných platforem.
4. **Kapitálové toky**: 101 kol financování, transakcí M&A, IPO a státních podpůrných fondů v celkové sledované výši $33.5B.
5. **Politiky a normy**: Národní strategie a globální bezpečnostní normy včetně `ISO 10218:2025` a `ISO 25785-1`.
6. **Média a aktuální zprávy**: 564 vícejazyčných zpravodajských článků od 195 vydavatelů a 107 kanálů, podcastů a konferencí.

![Výzkum v oblasti VLA a manipulace způsobil 23x nárůst publikací v letech 2010 až 2026](visuals/02_research_surge_small_multiples.png)
*Zdroje: Díla indexovaná v OpenAlex API (2010 až 2026), agregovaná v `data/trends.json`.*

![Roční financování humanoidních robotů vyskočilo 32x mezi lety 2023 a 2025, zatímco Čína a USA si rozdělily vedení](visuals/04_global_capital_and_leadership.png)
*Zdroje: Sledování investic Global Humanoid Atlas (`data/investments.json`) a metriky zemí z OpenAlex/Atlas (`data/countries.json`).*

## 2. Datová architektura

- Kanonické datové sady JSON v `data/*.json` slouží jako jediný zdroj pravdy.
- Vrstvy GeoJSON podle RFC 7946 v `data/geo/*.geojson` striktně kódují souřadnice jako `[lng, lat]`.
- Skript `scripts/validate_data.py` vynucuje v CI kontrolu platnosti souřadnic, referenční integritu a úplnost klíčů pro 30 lokalizací před každým sestavením GitHub Pages.
- Skript `scripts/sync_web_assets.py` sdružuje `data/`, `i18n/`, `docs/` a `docs/visuals/*.png` do `web/public/content/`.

## 3. Dvojí mapové prostředí a i18n ve 30 jazycích

- **3D glóbus Atlas (MapLibre GL JS v5)**: Kartogramové stínování ve stylu Google Trends, 128 aktivních městských center, podrobné karty při najetí kurzorem, atmosférický okraj a fotografie robotů.
- **4X hexová mapa Civilization (HTML5 Canvas)**: Inspirováno `karpathy.ai/usaciv`, mapuje reálné metriky výzkumu, hardwaru, financování a open-source na biomy, hranice území, obchodní koridory, čtvrti a divy světa.
- **Lokalizace do 30 jazyků**: Kompletní slovník UI v `i18n/ui-messages-30lang.json`, lokalizované názvy zemí pomocí `Intl.DisplayNames` a vícejazyčné edice výzkumu (`ko`, `en`, `ja`, `zh-Hans`).
