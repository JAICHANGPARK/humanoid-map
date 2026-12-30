# 00. Sammanfattning och arkitektur

> Ögonblicksbild (`as_of_date`): `2026-12-30` | Omfattning: globala forskningsdata, i18n på 30 språk, interaktiv 3D-glob och Civilization-hexkarta

## 1. Vision

**Global Humanoid Map** integrerar det globala ekosystemet för humanoid robotik i en enda interaktiv världsatlas med stöd för **30 språk** (inklusive arabiska, hebreiska och persiska med höger-till-vänster-skrift, RTL). Varje land, stadsnav, universitet, robot-OEM, leverantör och repositorium med öppen källkod korslänkar sex evidensspår:

1. **Forskning och artiklar**: Publikationer från OpenAlex och arXiv länkade till 600 geoplacerade institutioner (ROR + WGS84).
2. **Stack med öppen källkod**: Hårdvara, simulering/RL, helkroppsreglering (WBC), VLA-modeller, dataset och teleoperationsrepositorier.
3. **Marknadsstorlek och robotkatalog**: Institutionella prognoser (Goldman Sachs, Morgan Stanley, TrendForce), BOM-nedbrytning och 145 spårade plattformar.
4. **Kapitalflöden**: 101 finansieringsrundor, M&A-affärer, börsintroduktioner (IPO) och statliga vägledningsfonder på totalt $33.5B spårade.
5. **Policyer och standarder**: Nationella strategier och globala säkerhetsstandarder inklusive `ISO 10218:2025` och `ISO 25785-1`.
6. **Media och direktrapporterade nyheter**: 564 flerspråkiga nyhetsartiklar från 195 utgivare samt 107 kanaler, poddar och konferenser.

![Forskning inom VLA och manipulation drev en 23x ökning av publikationer från 2010 till 2026](visuals/02_research_surge_small_multiples.png)
*Källor: Indexerade verk i OpenAlex API (2010 till 2026), aggregerade i `data/trends.json`.*

![Årlig finansiering för humanoider ökade 32x från 2023 till 2025 när Kina och USA delade ledarskapet](visuals/04_global_capital_and_leadership.png)
*Källor: Investeringsspåraren i Global Humanoid Atlas (`data/investments.json`) och landsmått från OpenAlex/Atlas (`data/countries.json`).*

## 2. Dataarkitektur

- Kanoniska JSON-dataset i `data/*.json` fungerar som den enda sanningskällan.
- RFC 7946 GeoJSON-lager i `data/geo/*.geojson` kodar strikt koordinater som `[lng, lat]`.
- `scripts/validate_data.py` säkerställer koordinatrimlighet, referentiell integritet och nyckelfullständighet för 30 språk i CI före varje GitHub Pages-bygge.
- `scripts/sync_web_assets.py` paketerar `data/`, `i18n/`, `docs/` och `docs/visuals/*.png` i `web/public/content/`.

## 3. Dubbel kartupplevelse och i18n på 30 språk

- **Atlas 3D Globe (MapLibre GL JS v5)**: Koropletskuggning i Google Trends-stil, 128 aktiva stadsnav, detaljrika hovringskort, atmosfärisk rand och robotfotografier.
- **Civilization 4X Hex Map (HTML5 Canvas)**: Inspirerad av `karpathy.ai/usaciv`, där verkliga mått för forskning, hårdvara, finansiering och öppen källkod mappas till biomer, territoriegränser, handelskorridorer, distrikt och underverk.
- **Lokalisering på 30 språk**: Komplett UI-ordlista i `i18n/ui-messages-30lang.json`, lokaliserade landsnamn via `Intl.DisplayNames` och flerspråkiga forskningsutgåvor (`ko`, `en`, `ja`, `zh-Hans`).
