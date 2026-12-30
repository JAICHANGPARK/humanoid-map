# 00. Sintesi esecutiva e architettura

> Snapshot (`as_of_date`): `2026-12-30` | Ambito: dati di ricerca globali, i18n in 30 lingue, Globo 3D interattivo e mappa esagonale Civilization

## 1. Visione

**Global Humanoid Map** integra l'ecosistema globale della robotica umanoide in un unico atlante mondiale interattivo che supporta **30 lingue** (incluse le lingue RTL arabo, ebraico e persiano). Ogni paese, hub cittadino, università, OEM robotico, fornitore e repository open-source collega in modo incrociato sei tracce di evidenza:

1. **Ricerca e articoli scientifici**: pubblicazioni OpenAlex e arXiv collegate a 600 istituzioni geolocalizzate (ROR + WGS84).
2. **Stack open-source**: hardware, simulazione/RL, controllo dell'intero corpo (WBC), modelli VLA, dataset e repository di teleoperazione.
3. **Dimensione del mercato e catalogo robot**: previsioni istituzionali (Goldman Sachs, Morgan Stanley, TrendForce), analisi BOM e 145 piattaforme monitorate.
4. **Flussi di capitale**: 101 round di finanziamento, operazioni M&A, IPO e fondi statali di indirizzo per un totale monitorato di $33.5B.
5. **Politiche e standard**: strategie nazionali e standard globali di sicurezza tra cui `ISO 10218:2025` e `ISO 25785-1`.
6. **Media e notizie live**: 564 articoli di notizie multilingue da 195 testate, più 107 canali, podcast e conferenze.

![La ricerca su VLA e manipolazione ha guidato un incremento di 23x delle pubblicazioni dal 2010 al 2026](visuals/02_research_surge_small_multiples.png)
*Fonti: lavori indicizzati dall'API OpenAlex (dal 2010 al 2026), aggregati in `data/trends.json`.*

![I finanziamenti annuali agli umanoidi sono cresciuti di 32x dal 2023 al 2025 mentre Cina e Stati Uniti si dividono la leadership](visuals/04_global_capital_and_leadership.png)
*Fonti: tracker degli investimenti del Global Humanoid Atlas (`data/investments.json`) e metriche per paese OpenAlex/Atlas (`data/countries.json`).*

## 2. Architettura dei dati

- I dataset JSON canonici in `data/*.json` fungono da unica fonte di verità.
- I livelli GeoJSON RFC 7946 in `data/geo/*.geojson` codificano rigorosamente le coordinate come `[lng, lat]`.
- `scripts/validate_data.py` verifica la validità delle coordinate, l'integrità referenziale e la completezza delle chiavi per tutte le 30 lingue in CI prima di ogni build di GitHub Pages.
- `scripts/sync_web_assets.py` impacchetta `data/`, `i18n/`, `docs/` e `docs/visuals/*.png` in `web/public/content/`.

## 3. Doppia esperienza cartografica e i18n in 30 lingue

- **Globo 3D Atlas (MapLibre GL JS v5)**: ombreggiatura coropletica in stile Google Trends, 128 hub cittadini attivi, schede informative al passaggio del mouse, alone atmosferico e fotografie dei robot.
- **Mappa esagonale Civilization 4X (HTML5 Canvas)**: ispirata a `karpathy.ai/usaciv`, proietta metriche reali di ricerca, hardware, finanziamenti e open-source su biomi, confini territoriali, corridoi commerciali, distretti e meraviglie.
- **Localizzazione in 30 lingue**: dizionario completo dell'interfaccia utente in `i18n/ui-messages-30lang.json`, nomi dei paesi localizzati tramite `Intl.DisplayNames` ed edizioni multilingue della ricerca (`ko`, `en`, `ja`, `zh-Hans`).
