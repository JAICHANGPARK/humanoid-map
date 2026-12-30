# 00. Sumário Executivo e Arquitetura

> Snapshot (`as_of_date`): `2026-12-30` | Escopo: dados globais de pesquisa, i18n em 30 idiomas, Globo 3D interativo e mapa hexagonal Civilization

## 1. Visão

**Global Humanoid Map** integra o ecossistema global de robótica humanoide em um único atlas mundial interativo com suporte a **30 idiomas** (incluindo RTL em árabe, hebraico e persa). Cada país, polo urbano, universidade, OEM de robôs, fornecedor e repositório de código aberto interliga seis trilhas de evidência:

1. **Pesquisa e artigos**: publicações do OpenAlex e do arXiv vinculadas a 600 instituições geolocalizadas (ROR + WGS84).
2. **Pilha de código aberto**: repositórios de hardware, simulação/RL, controle de corpo inteiro (WBC), modelos VLA, conjuntos de dados e teleoperação.
3. **Tamanho de mercado e catálogo de robôs**: previsões institucionais (Goldman Sachs, Morgan Stanley, TrendForce), desmontagem de BOM e 145 plataformas monitoradas.
4. **Fluxos de capital**: 101 rodadas de financiamento, operações de M&A, IPOs e fundos estatais de fomento, totalizando $33.5B monitorados.
5. **Políticas e normas**: estratégias nacionais e normas globais de segurança, incluindo `ISO 10218:2025` e `ISO 25785-1`.
6. **Mídia e notícias em tempo real**: 564 artigos de notícias multilíngues em 195 veículos de imprensa, além de 107 canais, podcasts e conferências.

![A pesquisa em VLA e manipulação impulsionou um aumento de 23x nas publicações de 2010 a 2026](visuals/02_research_surge_small_multiples.png)
*Fontes: trabalhos indexados na OpenAlex API (2010 a 2026), agregados em `data/trends.json`.*

![O financiamento anual para humanoides saltou 32x de 2023 a 2025 enquanto a China e os EUA dividiram a liderança](visuals/04_global_capital_and_leadership.png)
*Fontes: rastreador de investimentos do Global Humanoid Atlas (`data/investments.json`) e métricas por país do OpenAlex/Atlas (`data/countries.json`).*

## 2. Arquitetura de dados

- Conjuntos de dados JSON canônicos em `data/*.json` atuam como fonte única de verdade.
- Camadas GeoJSON RFC 7946 em `data/geo/*.geojson` codificam estritamente as coordenadas como `[lng, lat]`.
- `scripts/validate_data.py` verifica a consistência das coordenadas, a integridade referencial e a completude das chaves nos 30 idiomas em CI antes de cada build do GitHub Pages.
- `scripts/sync_web_assets.py` empacota `data/`, `i18n/`, `docs/` e `docs/visuals/*.png` em `web/public/content/`.

## 3. Experiência de mapa duplo e i18n em 30 idiomas

- **Globo 3D do Atlas (MapLibre GL JS v5)**: sombreamento coroplético no estilo Google Trends, 128 polos urbanos ativos, cartões de visualização rápida detalhados, borda atmosférica e fotografias de robôs.
- **Mapa Hexagonal Civilization 4X (HTML5 Canvas)**: inspirado em `karpathy.ai/usaciv`, mapeando métricas reais de pesquisa, hardware, financiamento e código aberto em biomas, fronteiras territoriais, corredores comerciais, distritos e maravilhas.
- **Localização em 30 idiomas**: dicionário completo de UI em `i18n/ui-messages-30lang.json`, nomes de países localizados via `Intl.DisplayNames` e edições de pesquisa multilíngues (`ko`, `en`, `ja`, `zh-Hans`).
