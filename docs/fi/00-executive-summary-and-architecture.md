# 00. Tiivistelmä ja arkkitehtuuri

> Tilannekuva (`as_of_date`): `2026-12-30` | Laajuus: globaali tutkimusdata, 30 kielen i18n, interaktiivinen 3D-maapallo ja Civilization-heksakartta

## 1. Visio

**Global Humanoid Map** kokoaa globaalin humanoidirobotiikan ekosysteemin yhdelle interaktiiviselle maailmankartalle, joka tukee **30 kieltä** (mukaan lukien arabian, heprean ja persian RTL-suunnat). Jokainen maa, kaupunkikeskus, yliopisto, robottivalmistaja (OEM), toimittaja ja avoimen lähdekoodin tietovarasto yhdistää ristiin kuusi osa-aluetta:

1. **Tutkimus ja tieteelliset artikkelit**: OpenAlex- ja arXiv-julkaisut linkitettyinä 600 geopaikannettuun instituutioon (ROR + WGS84).
2. **Avoimen lähdekoodin pino**: Laitteisto, simulointi/RL, koko kehon hallinta (WBC), VLA-mallit, tietoaineistot ja teleoperaatiotietovarastot.
3. **Markkinakoko ja robottikatalogi**: Instituutioiden ennusteet (Goldman Sachs, Morgan Stanley, TrendForce), osaluetteloiden (BOM) purkuanalyysit ja 145 seurattua alustaa.
4. **Pääomavirrat**: 101 rahoituskierrosta, yrityskauppaa (M&A), listautumista (IPO) ja valtion ohjausrahastoa yhteensä $33.5B edestä.
5. **Politiikat ja standardit**: Kansalliset strategiat ja globaalit turvallisuusstandardit, mukaan lukien `ISO 10218:2025` ja `ISO 25785-1`.
6. **Media ja ajankohtaiset uutiset**: 564 monikielistä uutisartikkelia 195 julkaisijalta sekä 107 kanavaa, podcastia ja konferenssia.

![VLA- ja manipulaatiotutkimus ajoi julkaisujen 23x kasvuun vuosina 2010-2026](visuals/02_research_surge_small_multiples.png)
*Lähteet: OpenAlex API -indeksoidut teokset (2010-2026), koottuna tiedostossa `data/trends.json`.*

![Vuotuinen humanoidirahoitus nousi 32x vuosina 2023-2025 Kiinan ja Yhdysvaltojen jakaessa johtoaseman](visuals/04_global_capital_and_leadership.png)
*Lähteet: Global Humanoid Atlas -investointiseuranta (`data/investments.json`) ja OpenAlex/Atlas-maakohtaiset mittarit (`data/countries.json`).*

## 2. Tietoarkkitehtuuri

- Kanoniset JSON-tietoaineistot hakemistossa `data/*.json` toimivat ainoana totuuden lähteenä.
- RFC 7946 GeoJSON -tasot hakemistossa `data/geo/*.geojson` koodaavat koordinaatit tiukasti muodossa `[lng, lat]`.
- `scripts/validate_data.py` varmistaa koordinaattien järkevyyden, viite-eheyden ja 30 kielialueen avainten täydellisyyden CI-putkessa ennen jokaista GitHub Pages -koontia.
- `scripts/sync_web_assets.py` paketoi hakemistot `data/`, `i18n/`, `docs/` sekä tiedostot `docs/visuals/*.png` hakemistoon `web/public/content/`.

## 3. Kaksoiskarttakokemus ja 30 kielen i18n

- **Atlas 3D-maapallo (MapLibre GL JS v5)**: Google Trends -tyylinen koropleettivarjostus, 128 aktiivista kaupunkikeskusta, kattavat kohdistinkortit, ilmakehän kehä ja robottivalokuvat.
- **Civilization 4X -heksakartta (HTML5 Canvas)**: `karpathy.ai/usaciv`-sivuston inspiroima kartta, joka kuvaa todelliset tutkimus-, laitteisto-, rahoitus- ja avoimen lähdekoodin mittarit biomeiksi, aluerajoiksi, kauppareiteiksi, kaupunginosiksi ja ihmeiksi.
- **30 kielen lokalisointi**: Täydellinen käyttöliittymäsanasto tiedostossa `i18n/ui-messages-30lang.json`, lokalisoidut maiden nimet `Intl.DisplayNames`-rajapinnalla sekä monikieliset tutkimuspainokset (`ko`, `en`, `ja`, `zh-Hans`).
