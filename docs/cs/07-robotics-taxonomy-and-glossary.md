# 07. Taxonomie robotiky, humanoidů a cheetaroidů a strategie glosáře pro 30 jazyků

> Strukturovaná data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 klíčových pojmů), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 lokalizací x 35+ klíčových hesel)

## 1. Taxonomie konstrukčního provedení v robotice

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Průmyslový robot / Kobot"]
  R --> MOB["Mobilní robot / AMR / Mobilní manipulátor"]
  R --> LEG["Kráčející a bio-inspirovaný robot"]
  R --> WEAR["Exoskeleton / Měkký robot"]

  LEG --> HUM["Humanoidní robot"]
  LEG --> QUAD["Čtyřnohý robot"]
  LEG --> HEX["Hexapod"]

  HUM --> BIP["Bipedální humanoid (Atlas, Optimus, G1)"]
  HUM --> WHL["Kolový humanoid (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Robot typu kentaur (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Vysokorychlostní čtyřnohý robot inspirovaný gepardem:\nlinie Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Často zaměňované základní pojmy

| Pojem | Norma ISO? | Základní definice | Reprezentativní příklady |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Poháněný mechanismus schopný autonomní lokomoce nebo manipulace ve fyzickém světě | Pokrývá všechny kategorie robotů |
| **Robotika** | `ISO 8373:2021` | Věda, inženýrství a průmysl spojující mechaniku, elektroniku, řízení a AI | Celý akademický a průmyslový obor |
| **Embodied AI** | Nestandardizovaný (výzkum/politika) | AI, která se učí prostřednictvím fyzické interakce s prostředím skrze tělo (Čína: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Nestandardizovaný (průmysl) | Modely světa a základová AI pro roboty zachycující fyzikální zákony a dynamiku | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot s **funkční morfologií podobnou člověku** (hlava, trup, dvě paže, nohy nebo kola) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Nestandardizovaný (běžné užití) | Podtřída humanoida navržená tak, aby se co nejvíce podobala lidské kůži, výrazům a vzhledu | Ameca, Clone Alpha, Sara |
| **Gynoid** | Nestandardizovaný (běžné užití) | Android s ženským lidským vzhledem | Sociální/výstavní androidi |
| **Kolový humanoid** | Nestandardizovaný (průmysl) | Humanoidní horní část těla spojená s všesměrovou kolovou základnou pro krátkodobou návratnost v továrnách | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Kvadruped** | `ISO 25785-1` (CD) | Čtyřnohý dynamicky kráčející robot | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Nestandardizovaný (regionální/linijní pojem)** | Viz samostatná sekce níže | Sogang Cheetaroid, linie MIT Cheetah |

## 3. Proč je „Cheetaroid“ na mapě humanoidů důležitý

1. **Přesný původ pojmu**:
   - **Cheetaroid** je v Jižní Koreji nejznámější jako název projektu bio-inspirovaného vysokorychlostního čtyřnohého robota pro zásahy při katastrofách, který vede tým **prof. Kyoungchula Konga na Sogang University**.
   - V běžné diskusi se také neformálně používá k označení linie vysokorychlostních čtyřnohých robotů inspirovaných gepardem, kam patří **MIT Cheetah** (prof. Sangbae Kim) a **KAIST Hound** (prof. Hae-Won Park). Protože nejde o **standardizovaný pojem ISO**, webové rozhraní jej označuje jako regionální/linijní pojem a propojuje jej s jeho nadřazenou třídou (`Quadruped Robot`).
2. **Technologický předchůdce moderních elektrických humanoidů**:
   - Aktuátory **Quasi-Direct Drive (QDD)** a **Convex MPC**, s nimiž přišla linie MIT Cheetah, společně s masivně paralelními pipeline **RL Sim-to-Real** z ETH ANYmal a KAIST Hound přímo umožnily rychlý vzestup moderních elektrických bipedálních humanoidů, jako jsou Unitree H1/G1, Berkeley Humanoid a Digit.
   - V souladu s tím `data/robots.json` označuje reprezentativní čtyřnohé platformy značkou `form_factor: "quadruped_cheetahroid"`, aby je uživatelé mohli na mapě přepínat samostatně.

## 4. Pokyny pro lokalizaci do 30 jazyků

- **Překlad do cílového jazyka + původní zkratka**: Mezinárodní zkratky jako `VLA`, `QDD`, `Sim2Real` a `WBC` se vykreslují s přeloženým textem spolu se zkratkou `(VLA)`, aby se v nich vývojáři i běžní čtenáři rychle zorientovali (například korejsky `비전-언어-행동 모델 (VLA)`, arabsky `نموذج الرؤية واللغة والفعل (VLA)`).
- **Zachování regionálních kontextových poznámek**: Kulturně specifické koncepty jako čínské `具身智能 (Embodied AI)` a korejské `치타로이드 (Cheetaroid)` si v lokalizovaných zobrazeních UI zachovávají pole `regional_note`.
- **Ověření RTL**: Zobrazení pro arabštinu (`ar`), hebrejštinu (`he`) a perštinu (`fa`) používají `<bdi>` nebo CSS `unicode-bidi: isolate`, aby smíšené zkratky (`(VLA)`, `(QDD)`) a čísla nikdy nerozbily obousměrné rozvržení.
