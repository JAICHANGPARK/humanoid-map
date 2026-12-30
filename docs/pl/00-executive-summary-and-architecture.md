# 00. Podsumowanie wykonawcze i architektura

> Migawka (`as_of_date`): `2026-12-30` | Zakres: globalne dane badawcze, i18n dla 30 języków, interaktywny globus 3D i mapa heksagonalna Civilization

## 1. Wizja

**Global Humanoid Map** integruje globalny ekosystem robotyki humanoidalnej w jednym interaktywnym atlasie świata obsługującym **30 języków** (w tym arabski, hebrajski i perski w układzie RTL). Każdy kraj, ośrodek miejski, uniwersytet, producent OEM robotów, dostawca oraz repozytorium open-source łączy sześć ścieżek dowodowych:

1. **Badania i publikacje**: publikacje z OpenAlex i arXiv powiązane z 600 geolokalizowanymi instytucjami (ROR + WGS84).
2. **Stos open-source**: sprzęt otwarty, symulacja/RL, sterowanie całym ciałem (WBC), modele VLA, zbiory danych oraz repozytoria teleoperacji.
3. **Wielkość rynku i katalog robotów**: prognozy instytucjonalne (Goldman Sachs, Morgan Stanley, TrendForce), analiza kosztów BOM oraz 145 śledzonych platform.
4. **Przepływy kapitału**: 101 rund finansowania, transakcji M&A, IPO oraz państwowych funduszy celowych o łącznej śledzonej wartości $33.5B.
5. **Polityki i normy**: strategie krajowe oraz globalne normy bezpieczeństwa, w tym `ISO 10218:2025` i `ISO 25785-1`.
6. **Media i bieżące wiadomości**: 564 wielojęzyczne artykuły prasowe ze 195 wydawnictw oraz 107 kanałów, podcastów i konferencji.

![Badania nad VLA i manipulacją napędziły 23x wzrost liczby publikacji w latach 2010-2026](visuals/02_research_surge_small_multiples.png)
*Źródła: indeksowane prace z OpenAlex API (od 2010 do 2026), zagregowane w `data/trends.json`.*

![Roczne finansowanie robotów humanoidalnych wzrosło 32x między 2023 a 2025 rokiem, przy podziale przywództwa między Chiny a USA](visuals/04_global_capital_and_leadership.png)
*Źródła: rejestr inwestycji Global Humanoid Atlas (`data/investments.json`) oraz wskaźniki krajowe OpenAlex/Atlas (`data/countries.json`).*

## 2. Architektura danych

- Kanoniczne zbiory danych JSON w `data/*.json` pełnią rolę pojedynczego źródła prawdy.
- Warstwy GeoJSON zgodne ze specyfikacją RFC 7946 w `data/geo/*.geojson` ściśle kodują współrzędne jako `[lng, lat]`.
- `scripts/validate_data.py` weryfikuje poprawność współrzędnych, integralność referencyjną oraz kompletność kluczy dla 30 lokalizacji w CI przed każdym budowaniem GitHub Pages.
- `scripts/sync_web_assets.py` pakuje `data/`, `i18n/`, `docs/` oraz `docs/visuals/*.png` do `web/public/content/`.

## 3. Podwójny widok mapy i internacjonalizacja w 30 językach

- **Globus 3D Atlas (MapLibre GL JS v5)**: cieniowanie kartogramowe w stylu Google Trends, 128 aktywnych ośrodków miejskich, rozbudowane karty podglądu po najechaniu kursorem, poświata atmosferyczna oraz fotografie robotów.
- **Mapa heksagonalna Civilization 4X (HTML5 Canvas)**: inspirowana `karpathy.ai/usaciv`, odwzorowująca rzeczywiste metryki badań, sprzętu, finansowania i open-source na biomy, granice terytoriów, korytarze handlowe, dzielnice oraz cuda.
- **Lokalizacja w 30 językach**: kompletny słownik interfejsu użytkownika w `i18n/ui-messages-30lang.json`, zlokalizowane nazwy krajów przez `Intl.DisplayNames` oraz wielojęzyczne edycje raportów badawczych (`ko`, `en`, `ja`, `zh-Hans`).
