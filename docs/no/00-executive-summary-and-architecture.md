# 00. Ledersammendrag og arkitektur

> Øyeblikksbilde (`as_of_date`): `2026-12-30` | Omfang: globale forskningsdata, i18n på 30 språk, interaktiv 3D-globus og Civilization-heksagonkart

## 1. Visjon

**Global Humanoid Map** integrerer det globale økosystemet for humanoid robotikk på ett enkelt interaktivt verdensatlas med støtte for **30 språk** (inkludert arabisk, hebraisk og persisk RTL). Hvert land, byknutepunkt, universitet, robot-OEM, leverandør og åpen kildekode-repositorium krysslenker seks kunnskapsspor:

1. **Forskning og artikler**: OpenAlex- og arXiv-publikasjoner knyttet til 600 geoplasserte institusjoner (ROR + WGS84).
2. **Åpen kildekode-stakk**: Maskinvare, simulering/RL, helkroppskontroll (WBC), VLA-modeller, datasett og teleoperasjonsrepositorier.
3. **Markedsstørrelse og robotkatalog**: Institusjonelle prognoser (Goldman Sachs, Morgan Stanley, TrendForce), BOM-nedbrytning og 145 sporede plattformer.
4. **Kapitalstrømmer**: 101 finansieringsrunder, M&A-avtaler, børsnoteringer (IPO) og statlige veiledningsfond på til sammen $33.5B sporet.
5. **Retningslinjer og standarder**: Nasjonale strategier og globale sikkerhetsstandarder, inkludert `ISO 10218:2025` og `ISO 25785-1`.
6. **Medier og direkte nyheter**: 564 flerspråklige nyhetsartikler på tvers av 195 utgivere samt 107 kanaler, podkaster og konferanser.

![VLA- og manipulasjonsforskning drev en 23x økning i publikasjoner fra 2010 til 2026](visuals/02_research_surge_small_multiples.png)
*Kilder: OpenAlex API-indekserte arbeider (2010 til 2026), aggregert i `data/trends.json`.*

![Årlig finansiering til humanoider hoppet 32x fra 2023 til 2025 mens Kina og USA delte ledelsen](visuals/04_global_capital_and_leadership.png)
*Kilder: Global Humanoid Atlas-investeringssporing (`data/investments.json`) og OpenAlex/Atlas-landmålinger (`data/countries.json`).*

## 2. Dataarkitektur

- Kanoniske JSON-datasett i `data/*.json` fungerer som den eneste sannhetskilden.
- RFC 7946 GeoJSON-lag i `data/geo/*.geojson` koder koordinater strengt som `[lng, lat]`.
- `scripts/validate_data.py` håndhever koordinatkontroll, referanseintegritet og nøkkelkompletthet for 30 språk i CI før hvert GitHub Pages-bygg.
- `scripts/sync_web_assets.py` pakker `data/`, `i18n/`, `docs/` og `docs/visuals/*.png` inn i `web/public/content/`.

## 3. Dobbel kartopplevelse og i18n på 30 språk

- **Atlas 3D-globus (MapLibre GL JS v5)**: Google Trends-inspirert koroplett-skyggelegging, 128 aktive byknutepunkter, rike svevekort, atmosfærisk rand og robotfotografi.
- **Civilization 4X-heksagonkart (HTML5 Canvas)**: Inspirert av `karpathy.ai/usaciv`, som kartlegger reelle målinger for forskning, maskinvare, finansiering og åpen kildekode til biomer, territoriegrenser, handelskorridorer, distrikter og underverker.
- **Lokalisering på 30 språk**: Komplett UI-ordbok i `i18n/ui-messages-30lang.json`, lokaliserte landnavn via `Intl.DisplayNames` og flerspråklige forskningsutgaver (`ko`, `en`, `ja`, `zh-Hans`).
