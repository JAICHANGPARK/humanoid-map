# 00. Resumen ejecutivo y arquitectura

> Instantánea (`as_of_date`): `2026-12-30` | Alcance: datos globales de investigación, i18n en 30 idiomas, globo 3D interactivo y mapa hexagonal estilo Civilization

## 1. Visión

**Global Humanoid Map** integra el ecosistema global de robótica humanoide en un único atlas mundial interactivo compatible con **30 idiomas** (incluidos árabe, hebreo y persa en formato RTL). Cada país, polo urbano, universidad, OEM de robots, proveedor y repositorio de código abierto vincula de forma cruzada seis líneas de evidencia:

1. **Investigación y artículos**: publicaciones de OpenAlex y arXiv vinculadas a 600 instituciones geolocalizadas (ROR + WGS84).
2. **Stack de código abierto**: hardware, simulación/RL, control de cuerpo completo (WBC), modelos VLA, conjuntos de datos y repositorios de teleoperación.
3. **Tamaño de mercado y catálogo de robots**: pronósticos institucionales (Goldman Sachs, Morgan Stanley, TrendForce), desglose de BOM y 145 plataformas rastreadas.
4. **Flujos de capital**: 101 rondas de financiación, acuerdos de M&A, OPI (IPO) y fondos de orientación estatal por un total rastreado de $33.5B.
5. **Políticas y normas**: estrategias nacionales y normas globales de seguridad, incluidas `ISO 10218:2025` e `ISO 25785-1`.
6. **Medios y noticias en vivo**: 564 artículos de noticias multilingües en 195 editoriales, además de 107 canales, pódcasts y conferencias.

![La investigación en VLA y manipulación impulsó un aumento de 23x en publicaciones de 2010 a 2026](visuals/02_research_surge_small_multiples.png)
*Fuentes: trabajos indexados en la API de OpenAlex (2010 a 2026), agregados en `data/trends.json`.*

![La financiación anual de humanoides aumentó 32x de 2023 a 2025 mientras China y EE. UU. se dividieron el liderazgo](visuals/04_global_capital_and_leadership.png)
*Fuentes: rastreador de inversiones de Global Humanoid Atlas (`data/investments.json`) y métricas por país de OpenAlex/Atlas (`data/countries.json`).*

## 2. Arquitectura de datos

- Los conjuntos de datos JSON canónicos en `data/*.json` sirven como única fuente de verdad.
- Las capas GeoJSON RFC 7946 en `data/geo/*.geojson` codifican estrictamente las coordenadas como `[lng, lat]`.
- `scripts/validate_data.py` verifica la validez de las coordenadas, la integridad referencial y la completitud de claves en 30 configuraciones regionales en CI antes de cada compilación de GitHub Pages.
- `scripts/sync_web_assets.py` empaqueta `data/`, `i18n/`, `docs/` y `docs/visuals/*.png` dentro de `web/public/content/`.

## 3. Experiencia de mapa dual e i18n en 30 idiomas

- **Globo 3D del Atlas (MapLibre GL JS v5)**: sombreado coroplético estilo Google Trends, 128 polos urbanos activos, tarjetas emergentes enriquecidas, borde atmosférico y fotografía de robots.
- **Mapa hexagonal Civilization 4X (HTML5 Canvas)**: inspirado en `karpathy.ai/usaciv`, mapea métricas reales de investigación, hardware, financiación y código abierto sobre biomas, fronteras territoriales, corredores comerciales, distritos y maravillas.
- **Localización en 30 idiomas**: diccionario completo de interfaz de usuario en `i18n/ui-messages-30lang.json`, nombres de países localizados mediante `Intl.DisplayNames` y ediciones de investigación multilingües (`ko`, `en`, `ja`, `zh-Hans`).
