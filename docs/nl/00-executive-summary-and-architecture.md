# 00. Managementsamenvatting en architectuur

> Peildatum (`as_of_date`): `2026-12-30` | Reikwijdte: wereldwijde onderzoeksdata, i18n voor 30 talen, interactieve 3D Globe en Civilization hex-kaart

## 1. Visie

**Global Humanoid Map** integreert het wereldwijde ecosysteem voor humanoïde robotica in één interactieve wereldatlas die **30 talen** ondersteunt (waaronder Arabisch, Hebreeuws en Perzisch in RTL). Elk land, elke stadshub, universiteit, robot-OEM, leverancier en open-source repository verbindt zes bewijslijnen:

1. **Onderzoek en papers**: OpenAlex- en arXiv-publicaties gekoppeld aan 600 geogelokaliseerde instellingen (ROR + WGS84).
2. **Open-source stack**: Hardware, simulatie/RL, whole-body control (WBC), VLA-modellen, datasets en teleoperatie-repository's.
3. **Marktomvang en robotcatalogus**: Institutionele prognoses (Goldman Sachs, Morgan Stanley, TrendForce), BOM-analyse en 145 gevolgde platformen.
4. **Kapitaalstromen**: 101 financieringsrondes, M&A-deals, IPO's en staatsfondsen voor sturing met een totaal van $33.5B gevolgd.
5. **Beleid en normen**: Nationale strategieën en wereldwijde veiligheidsnormen waaronder `ISO 10218:2025` en `ISO 25785-1`.
6. **Media en live nieuws**: 564 meertalige nieuwsartikelen van 195 uitgevers plus 107 kanalen, podcasts en conferenties.

![VLA- en manipulatieonderzoek leidden tot een 23x stijging van publicaties van 2010 tot 2026](visuals/02_research_surge_small_multiples.png)
*Bronnen: Geïndexeerde werken uit de OpenAlex API (2010 tot 2026), geaggregeerd in `data/trends.json`.*

![De jaarlijkse financiering voor humanoïde robots steeg 32x van 2023 tot 2025 terwijl China en de VS het leiderschap deelden](visuals/04_global_capital_and_leadership.png)
*Bronnen: Investeringstracker van de Global Humanoid Atlas (`data/investments.json`) en landenstatistieken van OpenAlex/Atlas (`data/countries.json`).*

## 2. Data-architectuur

- Canonieke JSON-datasets in `data/*.json` fungeren als de enige bron van waarheid.
- RFC 7946 GeoJSON-lagen in `data/geo/*.geojson` coderen coördinaten strikt als `[lng, lat]`.
- `scripts/validate_data.py` controleert in CI vóór elke GitHub Pages-build de geldigheid van coördinaten, referentiële integriteit en de volledigheid van sleutels voor alle 30 locales.
- `scripts/sync_web_assets.py` bundelt `data/`, `i18n/`, `docs/` en `docs/visuals/*.png` naar `web/public/content/`.

## 3. Dubbele kaartervaring en i18n voor 30 talen

- **Atlas 3D Globe (MapLibre GL JS v5)**: Choropleetarcering in de stijl van Google Trends, 128 actieve stadshubs, uitgebreide hoverkaarten, atmosferische rand en robotfotografie.
- **Civilization 4X Hex Map (HTML5 Canvas)**: Geïnspireerd door `karpathy.ai/usaciv`, waarbij echte onderzoeks-, hardware-, financierings- en open-sourcecijfers worden afgebeeld op biomen, landsgrenzen, handelscorridors, districten en wereldwonderen.
- **Lokalisatie in 30 talen**: Volledig UI-woordenboek in `i18n/ui-messages-30lang.json`, gelokaliseerde landnamen via `Intl.DisplayNames` en meertalige onderzoeksuitgaven (`ko`, `en`, `ja`, `zh-Hans`).
