# Bundle History

## 2026-12-30

* **Creation**: `humanoid-map` 저장소의 리서치 문서(`docs/00`–`09`), 정본 데이터셋(`data/*.json`, `data/geo/*.geojson`, 5,106건), 다국어 자산(`i18n/`, 30개 언어)을 기반으로 OKF v0.3 번들을 초기화했습니다. 총 34개 개념 문서(8개 디렉토리), 9개 `index.md`, 인터랙티브 그래프 뷰어(`viz.html`)를 생성했습니다.
* **Data Notes**: 초기 서술형 문서(`docs/00`–`07`, `docs/09`)의 확장 이전 수치(예: 500개 기관, 51종 로봇, 36개 오픈소스, 5,006건)와 현재 정본 데이터(`scripts/validate_data.py` 기준: 600개 기관, 145종 로봇, 286개 오픈소스, 5,106건) 간 차이를 각 개념 문서에 명시했습니다.
* **Trust Status**: 모든 개념은 본 실행에서 신규 생성되었으며 사람 검증(`verified`) 기록이 없으므로 `unverified` 상태입니다. 저장소 루트 `LICENSE` 파일이 없어 루트 `index.md`의 `license` 필드는 생략했습니다.
* **Dataset Expansion Sync**: `companies.json`(92), `stocks.json`(85), `timeline.json`(294 events), `oss_graph.json`(110 nodes / 252 edges) 신규 개념 4건을 추가해 총 **38개 개념 문서**로 확장하고, `robots.json`(152), `opensource.json`(305), `policies.json`(72), `glossary.json`(96), `ui-messages-30lang.json`(316 keys), `global_all_layers.geojson`(1,413 features), 총 **5,333건** 기준으로 집계를 갱신했습니다.
