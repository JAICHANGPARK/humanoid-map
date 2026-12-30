---
type: Playbook
title: "Data Refresh & Build Pipeline"
description: "OpenAlex·arXiv 논문, GitHub 오픈소스 스타, RSS 뉴스를 재수집하고 정본 JSON·GeoJSON·웹 자산을 갱신하는 표준 실행 절차."
tags: [playbook, pipeline, refresh, openalex, github]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: readme
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/README.md
    title: "humanoid-map README.md"
    author: "team:humanoid-map"
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
---

# Trigger

정기 주기 업데이트(월간/분기별) 또는 신규 arXiv 프리프린트·GitHub 스타·뉴스·큐레이션 데이터를 `data/`와 GitHub Pages 웹 앱에 반영해야 할 때 사용합니다.[^readme][^doc-08]

# Steps

## 자동 주기 수집 (GitHub Actions, Python 3.12 stdlib)

별도 서버나 커스텀 시크릿 없이 GitHub Actions 스케줄로 자동 수집·검증·커밋 후 GitHub Pages 배포까지 체이닝됩니다.

- **6시간 주기 뉴스 수집** (`.github/workflows/refresh-news.yml`, 매일 `03:15 / 09:15 / 15:15 / 21:15 KST`): 10개 로보틱스·테크 직접 RSS + 6개 언어(`en/ko/zh/ja/de/fr`) Google News RSS를 롤링 아카이브(최대 1,200건)로 병합하고 이미지 검증 후 자동 커밋·푸시
- **일간 자동 수집** (`.github/workflows/refresh-daily.yml`, 매일 `01:30 UTC / 10:30 KST`): RSS 뉴스(+이미지), Yahoo Finance 주가, GitHub GraphQL 스타/포크, 최신 arXiv `cs.RO` 프리프린트 수집 → `validate_data.py` 통과 시 자동 커밋·푸시
- **주간 딥 수집** (`.github/workflows/refresh-weekly.yml`, 매주 일요일 `03:00 UTC / 12:00 KST`): 일간 항목 + OpenAlex 연도/국가/기관 집계 + IEEE/최상위 학회 논문(`harvest_ieee_and_top_venues.py`) + 연표(`timeline.json`) 재빌드
- **자동 배포 체이닝** (`.github/workflows/deploy-pages.yml`): `workflow_run` 트리거로 데이터 갱신 워크플로 성공 직후 Pages 자동 재빌드·배포
- 선택 시크릿: `OPENALEX_API_KEY` (설정 시 OpenAlex 일일 쿼터 상향, 미설정 시 무료 익명 버짓으로 폴백)

## 로컬 수동 실행

```bash
# 일간 갱신 (뉴스, 주가, GitHub, 최신 arXiv, GeoJSON, 기술 스택, OSS 그래프, 검증)
python3 scripts/refresh_live_data.py --mode daily

# 주간 딥 갱신 (OpenAlex + IEEE 학회 + 연표 포함)
python3 scripts/refresh_live_data.py --mode weekly

# 개별 소스만 갱신
python3 scripts/refresh_live_data.py --mode news
python3 scripts/refresh_live_data.py --mode stocks
python3 scripts/refresh_live_data.py --mode github
python3 scripts/refresh_live_data.py --mode arxiv
python3 scripts/refresh_live_data.py --mode openalex
```

**OKF 번들 검증 및 그래프 재생성** (문서·온톨로지 변경 시):
```bash
python3 scripts/build_okf_viz.py --bundle okf --out okf/viz.html --name "Global Humanoid Map OKF"
python3 scripts/validate_okf.py okf --strict
```

# Related Concepts

- [데이터 검증 및 URL 위생 플레이북](data-validation-and-url-hygiene.md), [데이터 출처 및 라이선스](../references/data-sources-and-licenses.md), [생태계 총괄 요약](../research/ecosystem-overview.md)

[^readme]: humanoid-map README.md
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
