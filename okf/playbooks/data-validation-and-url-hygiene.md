---
type: Playbook
title: "Data Validation, Coordinate Sanity & URL Hygiene"
description: "validate_data.py와 audit_urls.py로 스키마, WGS84/RFC 7946 좌표, 차단 도메인, 출처 명시, 30개 언어 완전성을 검증하는 절차."
tags: [playbook, validation, quality, geojson, urls]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: validate-py
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/scripts/validate_data.py
    title: "scripts/validate_data.py"
    author: "team:humanoid-map"
  - id: readme
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/README.md
    title: "humanoid-map README.md"
    author: "team:humanoid-map"
---

# Trigger

데이터셋을 수정·재수집하거나 PR/GitHub Pages 배포 전에 데이터 무결성과 링크 안전성을 확인할 때 실행합니다.[^readme]

# Steps

1. **정본 데이터·GeoJSON·30개 언어 검증**:
   ```bash
   python3 scripts/validate_data.py
   ```
   검증 항목:[^validate-py]
   - 11개 핵심 JSON 배열 파일 + `trends.json` (최소 10년 이상) 비어 있지 않은 유효 JSON 확인
   - ISO-2 국가코드, `lat`/`lng` 범위, Null Island `(0, 0)` 금지, 권역별 경도 부호 검사, 국가 중심 대비 **Haversine 거리 이상치**(대국 7,000km / 일반국 4,500km) 검사
   - 5개 GeoJSON 파일의 RFC 7946 `[lng, lat]` 순서 및 `properties.lat`/`lng` 일치(`1e-4` 허용오차) 검사
   - 모든 `investments.json`·`policies.json`의 `source_name` 필수 표기, `news.json`의 6개 필수 필드 검사
   - 차단된 만료/하이재킹/IP 리다이렉트 URL 블록리스트 검사
   - 30개 고유 로케일 × `ui_labels`(15), `terms`(20), `ui_messages`(173) 결측 0건 검사
2. **외부 링크 전수 감사** (정기 점검 시):
   ```bash
   python3 scripts/audit_urls.py
   ```
   404·만료·하이재킹 링크를 식별해 제거하거나 공식 출처 URL로 교체합니다.[^readme]
3. **OKF 번들 적합성 검증**:
   ```bash
   python3 scripts/validate_okf.py okf --strict
   ```

# Related Concepts

- [데이터 갱신 파이프라인](data-refresh-pipeline.md), [GeoJSON 통합 레이어](../datasets/geojson-layers.md), [데이터 출처 및 라이선스](../references/data-sources-and-licenses.md)

[^validate-py]: scripts/validate_data.py
[^readme]: humanoid-map README.md
