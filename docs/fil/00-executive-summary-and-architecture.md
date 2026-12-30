# 00. Buod na Pang-ehekutibo at Arkitektura

> Snapshot (`as_of_date`): `2026-12-30` | Saklaw: pandaigdigang datos ng pananaliksik, i18n sa 30 wika, interaktibong 3D Globe at Civilization hex map

## 1. Bisyon

Pinagsasama ng **Global Humanoid Map** ang pandaigdigang ecosystem ng humanoid robotics sa iisang interaktibong atlas ng mundo na sumusuporta sa **30 wika** (kabilang ang Arabic, Hebrew, at Persian RTL). Bawat bansa, city hub, unibersidad, OEM ng robot, supplier, at open-source na repository ay nag-uugnay ng anim na track ng ebidensya:

1. **Pananaliksik at mga papel**: Mga publikasyon sa OpenAlex at arXiv na nakaugnay sa 600 geolocated na institusyon (ROR + WGS84).
2. **Open-source stack**: Hardware, simulation/RL, whole-body control (WBC), mga modelong VLA, mga dataset, at mga repository ng teleoperation.
3. **Laki ng merkado at katalogo ng robot**: Mga pagtataya ng institusyon (Goldman Sachs, Morgan Stanley, TrendForce), pagsusuri ng BOM, at 145 sinusubaybayang plataporma.
4. **Daloy ng kapital**: 101 round ng pagpopondo, mga kasunduan sa M&A, mga IPO, at mga pondo ng paggabay ng estado na may kabuuang $33.5B na sinusubaybayan.
5. **Mga patakaran at pamantayan**: Mga pambansang estratehiya at pandaigdigang pamantayan sa kaligtasan kabilang ang `ISO 10218:2025` at `ISO 25785-1`.
6. **Media at live na balita**: 564 artikulo ng balita sa maraming wika sa 195 publisher kasama ang 107 channel, podcast, at kumperensya.

![Ang pananaliksik sa VLA at manipulasyon ay nagdulot ng 23x na pagtaas ng publikasyon mula 2010 hanggang 2026](visuals/02_research_surge_small_multiples.png)
*Mga pinagmulan: Mga akdang na-index ng OpenAlex API (2010 hanggang 2026), pinagsama-sama sa `data/trends.json`.*

![Ang taunang pagpopondo sa humanoid ay tumalon ng 32x mula 2023 hanggang 2025 habang pinaghatian ng China at US ang pamumuno](visuals/04_global_capital_and_leadership.png)
*Mga pinagmulan: Tagasubaybay ng pamumuhunan ng Global Humanoid Atlas (`data/investments.json`) at mga sukatan ng bansa sa OpenAlex/Atlas (`data/countries.json`).*

## 2. Arkitektura ng datos

- Ang mga kanonikal na JSON dataset sa `data/*.json` ay nagsisilbing iisang pinagmulan ng katotohanan.
- Ang mga RFC 7946 GeoJSON layer sa `data/geo/*.geojson` ay mahigpit na nag-e-encode ng mga coordinate bilang `[lng, lat]`.
- Ang `scripts/validate_data.py` ay nagpapatupad ng pagiging makatwiran ng mga coordinate, integridad ng sanggunian, at pagkakumpleto ng key sa 30 locale sa CI bago ang bawat build ng GitHub Pages.
- Pinagsasama-sama ng `scripts/sync_web_assets.py` ang `data/`, `i18n/`, `docs/`, at `docs/visuals/*.png` sa `web/public/content/`.

## 3. Dalawahang karanasan sa mapa at i18n sa 30 wika

- **Atlas 3D Globe (MapLibre GL JS v5)**: Istilong Google Trends na choropleth shading, 128 aktibong city hub, masaganang hover card, atmospheric rim, at potograpiya ng robot.
- **Civilization 4X Hex Map (HTML5 Canvas)**: Hango sa `karpathy.ai/usaciv`, na nagmamapa ng totoong pananaliksik, hardware, pagpopondo, at mga sukatan ng open-source sa mga biome, hangganan ng teritoryo, koridor ng kalakalan, distrito, at kababalaghan.
- **Lokalisasyon sa 30 wika**: Kumpletong diksyunaryo ng UI sa `i18n/ui-messages-30lang.json`, naka-localize na mga pangalan ng bansa sa pamamagitan ng `Intl.DisplayNames`, at mga edisyon ng pananaliksik sa maraming wika (`ko`, `en`, `ja`, `zh-Hans`).
