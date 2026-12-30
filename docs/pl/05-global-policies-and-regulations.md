# 05. Globalne polityki, regulacje bezpieczeństwa i etyki oraz normy dla robotyki humanoidalnej

> Dane ustrukturyzowane: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 polityki, konsorcja i normy międzynarodowe)

## 1. Międzynarodowe normy bezpieczeństwa (ISO/TC 299, Genewa)

| Norma | Status | Kluczowy zakres i znaczenie dla humanoidów |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Części 1 i 2) | **Opublikowana (2025)** | Pierwsza pełna rewizja od 2011 roku. Wprowadza **zasadę bezpieczeństwa aplikacji (Application-Safety Principle)** obejmującą całą celę wdrożeniową zamiast samego robota, wchłania zasady dla robotów współpracujących (`ISO/TS 15066`) oraz dodaje wymagania cyberbezpieczeństwa robotów. Przyjęcie w USA: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Projekt (CD)** | Wypełnia lukę w normach dla kołowych AGV/AMR poprzez dedykowany zbiór zasad dla **dynamicznie stabilnych przemysłowych robotów mobilnych** (dwunożnych, czworonożnych, balansujących humanoidów). Definiuje zagrożenia upadkiem przy utracie zasilania, dopuszczalne siły kolizji oraz **dynamiczne strefowanie (Dynamic Zoning)**. |

## 2. Macierz porównawcza regionalnych strategii politycznych

| Kraj / Region | Flagowa polityka lub agencja | Model zarządzania | Kluczowe cechy (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Chiny (`CN`)** | Wytyczne MIIT, normy Humanoid & Embodied AI | Państwowa masowa produkcja i standaryzacja | Cel 100+ norm krajowych do 2028 roku; **zasady etyczne (trwałe oznaczanie tożsamości maszyny, obowiązkowy wyłącznik imitacji emocji, zabezpieczenia przed uzależnieniem emocjonalnym)** oraz kontrole eksportowe komponentów sprzętowych dla robotów kroczących. |
| **Korea Południowa (`KR`)** | K-Humanoid Alliance (M.AX), wytyczne bezpieczeństwa humanoidów | Konsorcjum publiczno-prywatne | Kierowana przez MOTIE koalicja 40+ partnerów przemysłowych, akademickich i badawczych (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) przeznaczająca **KRW 1T+ do 2030 roku**. Przygotowuje pierwsze w Korei wytyczne bezpieczeństwa współpracy z humanoidami bez wygrodzeń w 2026 roku. |
| **Stany Zjednoczone (`US`)** | Podejście rynkowe + NSF/DARPA + reshoring | Prywatny VC i zastosowania podwójne (dual-use) | Napędzana przez big tech i startupy komercjalizacja modeli bazowych, reshoring łańcucha dostaw oraz wdrożenie `ANSI/A3 R15.06-2025`. |
| **Japonia (`JP`)** | Moonshot Goal 3, NEDO | B+R ukierunkowane na wyzwania społeczne | Długofalowe B+R nad robotami AI (horyzont 2050) dla współistnienia ludzi i robotów w starzejącym się społeczeństwie, chroniące kluczowe przewagi w precyzyjnych przekładniach i sensorach. |
| **Unia Europejska (`EU/BE`)** | Rozporządzenie maszynowe `(EU) 2023/1230`, EU AI Act | Regulacyjne i antropocentryczne | **Obowiązkowe egzekwowanie rozpoczyna się 20 stycznia 2027 roku**. Wymaga prawnej certyfikacji funkcji bezpieczeństwa opartych na AI oraz cyberbezpieczeństwa; AI Omnibus upraszcza ocenę zgodności ucieleśnionej AI wysokiego ryzyka w ramach rozporządzenia maszynowego. |
| **Niemcy (`DE`)** | Robotics Institute Germany (RIG) | Rozproszona krajowa sieć B+R | Finansowanie zalążkowe BMBF w wysokości EUR 20M+ łączące 14 instytucji, w tym TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer oraz Max Planck. |
| **Wielka Brytania (`GB`)** | ARIA (Zręczność i lokomocja robotów) | B+R wysokiego ryzyka i wysokiej nagrody | Ukierunkowane granty na zręczność dotykową, przełomy w lokomocji oraz ośrodki komercjalizacji. |
| **Francja (`FR`)** | France 2030 / PEPR Robotics | Suwerenność technologiczna | Inicjatywa oparta na CNRS, Inria i CEA na rzecz energooszczędnej ucieleśnionej AI oraz suwerennego europejskiego ekosystemu humanoidalnego. |
| **Singapur (`SG`)** | National Robotics Programme (NRP) | Poligony testowe i interoperacyjność | Prowadzi rozwój standardów wielorobotowych flot `Open-RMF`, wdrożeń szpitalnych i logistycznych oraz integrację bezpieczeństwa pracy MOM. |
| **Indie (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Produkcja i rozwój ekosystemu | Cel na 2030 rok w postaci globalnego centrum Physical AI, łączący normy BIS, piaskownice regulacyjne i popyt zamówień publicznych. |
| **Arabia Saudyjska i ZEA (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Kapitał suwerenny i inteligentne miasta | Kapitał na dużą skalę (Prosperity7), badania MBZUAI oraz poligony terenowe NEOM i inteligentnych miast. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | Publiczno-prywatne B+R | Bezpośrednie inwestycje kapitału publicznego (BDC, InBC) w komercyjnych graczy humanoidalnych, takich jak Sanctuary AI. |
| **Australia (`AU`)** | National Robotics Strategy (DISR) | Nacisk na robotykę terenową | Robotyka górnicza i rolnicza do trudnych środowisk oraz transformacja bezpieczeństwa pracy. |
| **Tajwan (`TW`)** | Polityka półprzewodników i inteligentnych maszyn | Globalne centrum komponentów | Czipy AI (TSMC) oraz precyzyjne łożyska, sensory i infrastruktura produkcyjna Foxconn/Delta. |

## 3. Punkty kontrolne geopolityki i kontroli eksportu

- **Bifurkacja łańcucha dostaw**: chińskie kontrole magnesów ziem rzadkich, niskokosztowych siłowników oraz komponentów sprzętowych dla robotów kroczących wobec amerykańskich i sojuszniczych kontroli bezpieczeństwa na moc obliczeniową AI, narzędzia symulacyjne i zaawansowane sensory.
- **Wykorzystanie na mapie**: filtruj `policies.json` według `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`), aby porównywać regiony o wysokim poziomie regulacji (EU, CN, KR) z regionami rynkowymi (US, NO).
