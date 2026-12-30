# Global Humanoid Map (`humanoid-map`)

> **Live Web Service (GitHub Pages):** https://jaichangpark.github.io/humanoid-map/  
> **Research Docs Archive:** https://github.com/JAICHANGPARK/humanoid-map/tree/main/docs

전 세계 휴머노이드 로봇 생태계(**연구/논문 · 오픈소스 · 시장규모 · 투자 · 정책/표준 · 소셜/YouTube · 다국어 용어사전**)를 세계지도 위에 통합 시각화하는 **30개 언어 지원 인터랙티브 웹 서비스** 및 사전 딥리서치 데이터 저장소입니다.

## 주요 기능 (GitHub Pages 웹 앱)

- **인터랙티브 2D / 3D 글로브 세계지도 (`MapLibre GL JS`)**: **7개 레이어**(국가 92 · 로봇 145 · 공급망 91 · 대학/연구소 500 · 오픈소스 286 · 투자 101 · 정책/ISO 표준 62 = **총 1,277개 지도 핀**) + 활성 도시 허브 + 코로플레스 음영 실시간 전환
- **빅데이터 규모 카탈로그 (총 5,006건 검증 레코드)**: 논문 **2,959편**(OpenAlex/arXiv/랜드마크) + 2010–2026 연도별 추이, **글로벌 뉴스 564건**(195개 언론사 · 한/영/일/독 RSS, 출처명/도메인 명시), GitHub 라이브 스타 검증 오픈소스 **286개**, 글로벌 핵심 부품/반도체 공급망 **91개사**, 용어사전 **82개**, 미디어/학회/저널 **107개** — 전 뷰 **검색·다중 필터·정렬·더 보기 페이지네이션·CSV/JSON 내보내기** 지원
- **출처 투명성 & 링크 전수 감사**: `scripts/audit_urls.py`로 하이재킹/만료/404/IP 리다이렉트 링크 전수 감사 및 제거, 모든 투자·정책·뉴스 레코드에 `source_name`과 도메인 배지 명시
- **30개 언어 i18n + RTL 지원**: 영어·한국어·중국어(간/번)·일본어·유럽어·동남아어·인도어 및 아랍어(`ar`)/히브리어(`he`)/페르시아어(`fa`) RTL 자동 전환 (`121 UI 키 × 30개 언어 = 3,630 번역`)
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
