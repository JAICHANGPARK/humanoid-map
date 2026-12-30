# 00. Résumé exécutif et architecture

> Instantané (`as_of_date`) : `2026-12-30` | Périmètre : données mondiales de recherche, i18n en 30 langues, globe 3D interactif et carte hexagonale Civilization

## 1. Vision

**Global Humanoid Map** réunit l'écosystème mondial de la robotique humanoïde sur un atlas mondial interactif unique prenant en charge **30 langues** (dont l'arabe, l'hébreu et le persan en RTL). Chaque pays, pôle urbain, université, constructeur OEM de robots, fournisseur et dépôt open-source relie six axes de preuves :

1. **Recherche et articles** : publications OpenAlex et arXiv reliées à 600 institutions géolocalisées (ROR + WGS84).
2. **Pile open-source** : matériel, simulation/RL, contrôle corps entier (WBC), modèles VLA, jeux de données et dépôts de téléopération.
3. **Taille du marché et catalogue de robots** : prévisions institutionnelles (Goldman Sachs, Morgan Stanley, TrendForce), analyse détaillée de la nomenclature (BOM) et 145 plateformes suivies.
4. **Flux de capitaux** : 101 tours de table, opérations M&A, IPO et fonds publics d'orientation totalisant $33.5B suivis.
5. **Politiques et normes** : stratégies nationales et normes mondiales de sécurité incluant `ISO 10218:2025` et `ISO 25785-1`.
6. **Médias et actualités en direct** : 564 articles multilingues issus de 195 éditeurs ainsi que 107 chaînes, podcasts et conférences.

![La recherche sur les modèles VLA et la manipulation a entraîné une multiplication par 23x des publications entre 2010 et 2026](visuals/02_research_surge_small_multiples.png)
*Sources : travaux indexés par l'API OpenAlex (2010 à 2026), agrégés dans `data/trends.json`.*

![Le financement annuel des humanoïdes a bondi de 32x entre 2023 et 2025 alors que la Chine et les États-Unis se partagent le leadership](visuals/04_global_capital_and_leadership.png)
*Sources : suivi des investissements du Global Humanoid Atlas (`data/investments.json`) et indicateurs par pays OpenAlex/Atlas (`data/countries.json`).*

## 2. Architecture des données

- Les jeux de données JSON canoniques dans `data/*.json` constituent la source de vérité unique.
- Les couches GeoJSON conformes à la RFC 7946 dans `data/geo/*.geojson` encodent strictement les coordonnées au format `[lng, lat]`.
- `scripts/validate_data.py` vérifie la cohérence des coordonnées, l'intégrité référentielle et l'exhaustivité des clés pour les 30 langues en CI avant chaque déploiement GitHub Pages.
- `scripts/sync_web_assets.py` regroupe `data/`, `i18n/`, `docs/` et `docs/visuals/*.png` dans `web/public/content/`.

## 3. Double expérience cartographique et i18n en 30 langues

- **Globe 3D Atlas (MapLibre GL JS v5)** : coloration choroplèthe de style Google Trends, 128 pôles urbains actifs, fiches de survol enrichies, halo atmosphérique et photographies de robots.
- **Carte hexagonale Civilization 4X (HTML5 Canvas)** : inspirée de `karpathy.ai/usaciv`, projetant les données réelles de recherche, matériel, financement et open-source sur des biomes, frontières territoriales, corridors commerciaux, districts et merveilles.
- **Localisation en 30 langues** : dictionnaire d'interface complet dans `i18n/ui-messages-30lang.json`, noms de pays localisés via `Intl.DisplayNames` et éditions multilingues des rapports (`ko`, `en`, `ja`, `zh-Hans`).
