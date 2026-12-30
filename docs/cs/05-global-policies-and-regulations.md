# 05. Globální politiky, bezpečnostní a etické předpisy a normy pro humanoidní robotiku

> Strukturovaná data: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 politik, konsorcií a mezinárodních norem)

## 1. Mezinárodní bezpečnostní normy (ISO/TC 299, Ženeva)

| Norma | Stav | Klíčový rozsah a relevance pro humanoidy |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Části 1 a 2) | **Publikováno (2025)** | První úplná revize od roku 2011. Zavádí **princip bezpečnosti aplikace (Application-Safety Principle)** pokrývající celou nasazenou buňku namísto samostatného robota, integruje pravidla pro kolaborativní roboty (`ISO/TS 15066`) a přidává požadavky na kybernetickou bezpečnost robotů. Převzetí v USA: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Návrh (CD)** | Řeší mezeru v normách pro kolové AGV/AMR pomocí samostatného souboru pravidel pro **dynamicky stabilní průmyslové mobilní roboty** (bipedy, čtyřnohé roboty, balancující humanoidy). Definuje rizika pádu při výpadku napájení, přípustné kolizní síly a **dynamické zónování (Dynamic Zoning)**. |

## 2. Srovnávací matice regionálních politických strategií

| Země / Region | Vlajková politika nebo agentura | Model řízení | Klíčové charakteristiky (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Čína (`CN`)** | Směrnice MIIT, normy pro humanoidy a ztělesněnou AI | Státem řízená masová výroba a standardizace | Cíl 100+ národních norem do roku 2028; **etická pravidla (trvalé označování identity stroje, povinný vypínač napodobování emocí, pojistky proti emocionální závislosti)** a vývozní kontroly komponent pro kráčející hardware. |
| **Jižní Korea (`KR`)** | K-Humanoid Alliance (M.AX), Bezpečnostní pokyny pro humanoidy | Veřejno-soukromé konsorcium | Koalice 40+ průmyslových, akademických a výzkumných partnerů pod vedením MOTIE (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) se závazkem **KRW 1T+ do roku 2030**. Příprava prvních korejských bezpečnostních pokynů pro spolupráci s humanoidy bez oplocení v roce 2026. |
| **Spojené státy (`US`)** | Tržně řízený přístup + NSF/DARPA + reshoring | Soukromý VC kapitál a dvojí užití | Komercializace základových modelů tažená velkými technologickými firmami a startupy, návrat dodavatelských řetězců (reshoring) a přijetí normy `ANSI/A3 R15.06-2025`. |
| **Japonsko (`JP`)** | Moonshot Goal 3, NEDO | Výzkum a vývoj zaměřený na společenské výzvy | Dlouhodobý výzkum a vývoj AI robotů (cíl 2050) pro soužití člověka a robota ve stárnoucí společnosti při ochraně klíčových silných stránek v přesných reduktorech a senzorech. |
| **Evropská unie (`EU/BE`)** | Nařízení o strojních zařízeních `(EU) 2023/1230`, EU AI Act | Regulační a zaměřený na člověka | **Povinné vymáhání začíná 20. ledna 2027**. Vyžaduje zákonnou certifikaci bezpečnostních funkcí založených na AI a kybernetické bezpečnosti; AI Omnibus zjednodušuje posuzování shody vysoce rizikové ztělesněné AI podle nařízení o strojních zařízeních. |
| **Německo (`DE`)** | Robotics Institute Germany (RIG) | Distribuovaná národní síť VaV | Počáteční financování BMBF ve výši EUR 20M+ sdružující 14 institucí včetně TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer a Max Planck. |
| **Spojené království (`GB`)** | ARIA (Robot Dexterity & Locomotion) | Vysoce rizikový VaV s vysokým potenciálem | Cílené granty na taktilní obratnost, průlomy v lokomoci a komercializační centra. |
| **Francie (`FR`)** | France 2030 / PEPR Robotics | Technologická suverenita | Úsilí ukotvené v CNRS, Inria a CEA zaměřené na energeticky účinnou ztělesněnou AI a suverénní evropský ekosystém humanoidů. |
| **Singapur (`SG`)** | National Robotics Programme (NRP) | Testovací polygony a interoperabilita | Vede standardy pro flotily více robotů `Open-RMF`, nasazení v nemocnicích a logistice a integraci bezpečnosti práce podle MOM. |
| **Indie (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Výroba a růst ekosystému | Cíl stát se do roku 2030 globálním centrem Physical AI spojením norem BIS, regulačních sandboxů a poptávky veřejných zakázek. |
| **Saúdská Arábie a SAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Suverénní kapitál a chytrá města | Rozsáhlý kapitál (Prosperity7), výzkum MBZUAI a terénní testovací polygony v NEOM a chytrých městech. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | Veřejno-soukromý VaV | Přímé investice veřejného kapitálu (BDC, InBC) do komerčních hráčů v oblasti humanoidů, jako je Sanctuary AI. |
| **Austrálie (`AU`)** | National Robotics Strategy (DISR) | Zaměření na terénní robotiku | Těžební a zemědělská robotika v náročném prostředí spolu s přechodem na novou bezpečnost na pracovišti. |
| **Tchaj-wan (`TW`)** | Politika polovodičů a chytrých strojů | Globální komponentové centrum | AI čipy (TSMC) plus přesná ložiska, senzory a výrobní infrastruktura Foxconn/Delta. |

## 3. Geopolitické body a kontroly vývozu

- **Rozštěpení dodavatelského řetězce**: Čínské kontroly magnetů ze vzácných zemin, nízkonákladových aktuátorů a komponent pro kráčející hardware versus bezpečnostní kontroly USA a spojenců na AI výpočetní výkon, simulační nástroje a pokročilé senzory.
- **Použití v mapě**: Filtrujte `policies.json` podle `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) a porovnejte vysoce regulované regiony (EU, CN, KR) s regiony řízenými trhem (US, NO).
