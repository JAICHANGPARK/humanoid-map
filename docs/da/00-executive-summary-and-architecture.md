# 00. Ledelsesresumé og arkitektur

> Snapshot (`as_of_date`): `2026-12-30` | Omfang: globale forskningsdata, i18n på 30 sprog, interaktiv 3D-globus og Civilization-heksagonkort

## 1. Vision

**Global Humanoid Map** samler det globale økosystem for humanoid robotteknologi i ét enkelt interaktivt verdensatlas, der understøtter **30 sprog** (herunder arabisk, hebraisk og persisk RTL). Hvert land, byhub, universitet, robot-OEM, leverandør og open source-repository krydshenviser til seks evidensspor:

1. **Forskning og artikler**: OpenAlex- og arXiv-publikationer knyttet til 600 geolokaliserede institutioner (ROR + WGS84).
2. **Open source-stack**: Hardware, simulering/RL, helkropsstyring (WBC), VLA-modeller, datasæt og teleoperations-repositories.
3. **Markedsstørrelse og robotkatalog**: Institutionelle prognoser (Goldman Sachs, Morgan Stanley, TrendForce), BOM-nedbrydning og 145 sporede platforme.
4. **Kapitalstrømme**: 101 finansieringsrunder, M&A-aftaler, IPO'er og statslige styringsfonde på i alt $33.5B sporet.
5. **Politikker og standarder**: Nationale strategier og globale sikkerhedsstandarder, herunder `ISO 10218:2025` og `ISO 25785-1`.
6. **Medier og live-nyheder**: 564 flersprogede nyhedsartikler på tværs af 195 udgivere samt 107 kanaler, podcasts og konferencer.

![VLA- og manipulationsforskning drev en 23x stigning i publikationer fra 2010 til 2026](visuals/02_research_surge_small_multiples.png)
*Kilder: Værker indekseret i OpenAlex API (2010 til 2026), aggregeret i `data/trends.json`.*

![Årlig humanoid-finansiering steg 32x fra 2023 til 2025, mens Kina og USA delte førerpositionen](visuals/04_global_capital_and_leadership.png)
*Kilder: Global Humanoid Atlas' investeringstracker (`data/investments.json`) og landemålinger fra OpenAlex/Atlas (`data/countries.json`).*

## 2. Dataarkitektur

- Kanoniske JSON-datasæt i `data/*.json` fungerer som den eneste sandhedskilde.
- RFC 7946 GeoJSON-lag i `data/geo/*.geojson` koder konsekvent koordinater som `[lng, lat]`.
- `scripts/validate_data.py` håndhæver koordinatvalidering, referentiel integritet og fuldstændighed af nøgler på tværs af alle 30 sprog i CI før hvert GitHub Pages-build.
- `scripts/sync_web_assets.py` pakker `data/`, `i18n/`, `docs/` og `docs/visuals/*.png` ind i `web/public/content/`.

## 3. Dobbelt kortoplevelse og i18n på 30 sprog

- **Atlas 3D-globus (MapLibre GL JS v5)**: Koroplet-skygning i Google Trends-stil, 128 aktive byhubs, informationsrige hover-kort, atmosfærisk rand og robotfotografi.
- **Civilization 4X-heksagonkort (HTML5 Canvas)**: Inspireret af `karpathy.ai/usaciv`, hvor reelle forsknings-, hardware-, finansierings- og open source-målinger kortlægges på biomer, territoriegrænser, handelskorridorer, distrikter og vidundere.
- **Lokalisering til 30 sprog**: Komplet UI-ordbog i `i18n/ui-messages-30lang.json`, lokaliserede landenavne via `Intl.DisplayNames` og flersprogede forskningsudgaver (`ko`, `en`, `ja`, `zh-Hans`).
