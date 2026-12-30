# Global Humanoid Map (`humanoid-map`)

> **Live Web Service (GitHub Pages):** https://jaichangpark.github.io/humanoid-map/  
> **Research Docs Archive:** https://github.com/JAICHANGPARK/humanoid-map/tree/main/docs

전 세계 휴머노이드 로봇 생태계(**연구/논문 · 오픈소스 · 시장규모 · 투자 · 정책/표준 · 소셜/YouTube · 다국어 용어사전**)를 세계지도 위에 통합 시각화하는 **30개 언어 지원 인터랙티브 웹 서비스** 및 사전 딥리서치 데이터 저장소입니다.

## 주요 기능 (GitHub Pages 웹 앱)

- **인터랙티브 2D / 3D 글로브 세계지도 (`MapLibre GL JS`)**: 6개 레이어(국가 · 휴머노이드 로봇 · 대학/연구소 · 오픈소스 · 투자 · 정책/ISO 표준) 실시간 토글, 검색 비행 이동, 지역/폼팩터 필터
- **6대 축 국가 상세 드로어**: 국가/도시/대학/로봇/정책 핀 클릭 시 논문 수, 투자금, 소속 연구소, 연결된 OpenAlex/arXiv 논문 링크 즉시 탐색
- **30개 언어 i18n + RTL 지원**: 영어·한국어·중국어(간/번)·일본어·유럽어·동남아어·인도어 및 아랍어(`ar`)/히브리어(`he`)/페르시아어(`fa`) RTL 자동 전환
- **시장 전망 · 오픈소스 · 투자/정책 · 미디어 · 용어사전(치타로이드 포함) · 내장 리서치 문서 뷰어**

## 디렉토리 구조

```text
humanoid-map/
├── .github/workflows/deploy-pages.yml  # 데이터 검증 + Vite 빌드 + GitHub Pages 자동 배포
├── .licenses/                          # OpenAlex & arXiv API 이용약관 고지 기록
├── docs/                               # 전체 딥리서치 보고서 (README + 00~08)
├── data/                               # 정본 JSON 데이터셋 & RFC 7946 GeoJSON (data/geo/)
├── i18n/                               # 30개 언어 로케일/스키마/번역 사전
├── scripts/                            # 수집 · 빌드 · 검증 · 웹 자산 동기화 스크립트
└── web/                                # Vite + React 19 + TypeScript + MapLibre GL JS 웹 앱
```

## 로컬 실행

```bash
# 1) 데이터셋 및 30개 언어 완전성 검증
python3 scripts/validate_data.py

# 2) 웹 서비스 개발 서버 실행 (자동으로 data/, i18n/, docs/ 동기화)
cd web
npm install
npm run dev

# 3) GitHub Pages 배포용 정적 빌드
npm run build
```

## 데이터 재수집 & 갱신

```bash
python3 scripts/refresh_papers.py       # OpenAlex / arXiv 재수집 + 빌드 + 검증 (uv 필요)
python3 scripts/build_research_datasets.py
python3 scripts/validate_data.py
```

## 데이터 출처 및 라이선스 고지

- **OpenAlex**: `literature-search-openalex` 스킬 CLI를 통해 수집되었습니다. 이용약관은 https://help.openalex.org/ 에서 확인하며, 링크된 개별 논문의 라이선스를 별도로 확인하세요.
- **arXiv**: `literature-search-arxiv` 스킬 CLI를 통해 수집되었습니다. API 이용약관은 https://info.arxiv.org/help/api/index.html 에서 확인하며, 각 프리프린트의 라이선스 조건을 확인하세요.
- 고지 기록 파일: [`.licenses/literature_search_openalex_LICENSE.txt`](.licenses/literature_search_openalex_LICENSE.txt), [`.licenses/literature_search_arxiv_LICENSE.txt`](.licenses/literature_search_arxiv_LICENSE.txt)
- 시장 규모 및 투자 수치는 `2026-12-30` 기준 공개 보도·증권사 전망·정부 발표를 집계한 것이며, 조건부 목표액/추정치는 별도 표기되어 있습니다.
