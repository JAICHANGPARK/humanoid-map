# 05. Globale politikker, sikkerheds- og etikregler samt standarder for humanoid robotteknologi

> Strukturerede data: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 politikker, konsortier og internationale standarder)

## 1. Internationale sikkerhedsstandarder (ISO/TC 299, Genève)

| Standard | Status | Hovedområde og relevans for humanoider |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Del 1 & 2) | **Udgivet (2025)** | Første fulde revision siden 2011. Introducerer **Application-Safety Principle**, der dækker hele anvendelsescellen i stedet for den enkeltstående robot, optager regler for kollaborative robotter (`ISO/TS 15066`) og tilføjer krav til cybersikkerhed for robotter. Amerikansk implementering: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Udkast (CD)** | Udfylder hullet i standarderne for hjulbaserede AGV/AMR'er med et dedikeret regelsæt for **dynamisk stabile industrielle mobile robotter** (tobenede, firbenede, balancerende humanoider). Definerer sammenstyrtningsfarer ved strømsvigt, tilladte kollisionskræfter og **Dynamic Zoning**. |

## 2. Sammenligningsmatrice for regionale politikstrategier

| Land / Region | Flagskibspolitik eller -agentur | Styringsmodel | Nøglekarakteristika (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Kina (`CN`)** | MIIT-retningslinjer, Humanoid & Embodied AI-standarder | Statsstyret masseproduktion og standarder | Mål om 100+ nationale standarder inden 2028; **etiske regler (vedvarende mærkning af maskinidentitet, obligatorisk afbryder til følelsesefterligning, værn mod følelsesmæssig afhængighed)** og eksportkontrol på komponenter til benbaseret hardware. |
| **Sydkorea (`KR`)** | K-Humanoid Alliance (M.AX), retningslinjer for humanoid sikkerhed | Offentlig-privat konsortium | MOTIE-ledet koalition af 40+ industri-, akademiske og forskningspartnere (Hyundai, Samsung, LG, Rainbow, KAIST, SNU), der forpligter **KRW 1T+ frem til 2030**. Forbereder Koreas første sikkerhedsretningslinje for samarbejde med humanoide robotter uden sikkerhedshegn i 2026. |
| **USA (`US`)** | Markedsdrevet + NSF/DARPA + hjemtagning af produktion | Privat VC og dual-use | Big-tech- og startupdrevet kommercialisering af fundamentmodeller, hjemtagning af forsyningskæder samt implementering af `ANSI/A3 R15.06-2025`. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | F&U rettet mod samfundsudfordringer | Langsigtet AI-robot F&U (2050-mål) til sameksistens mellem mennesker og robotter i et aldrende samfund, der beskytter kernestyrker inden for præcisionsgear og sensorer. |
| **Den Europæiske Union (`EU/BE`)** | Maskinforordningen `(EU) 2023/1230`, EU AI Act | Regulatorisk og menneskecentreret | **Obligatorisk håndhævelse begynder 20. januar 2027**. Kræver lovpligtig certificering af AI-baserede sikkerhedsfunktioner og cybersikkerhed; AI Omnibus strømliner overensstemmelsesvurdering for højrisiko embodied AI under maskinforordningen. |
| **Tyskland (`DE`)** | Robotics Institute Germany (RIG) | Distribueret nationalt F&U-netværk | BMBF-startfinansiering på EUR 20M+, der forener 14 institutioner inklusive TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer og Max Planck. |
| **Storbritannien (`GB`)** | ARIA (Robot Dexterity & Locomotion) | Højrisiko, højt udbytte F&U | Målrettede bevillinger til taktil fingerfærdighed, gennembrud inden for lokomotion og kommercialiseringshubs. |
| **Frankrig (`FR`)** | France 2030 / PEPR Robotics | Teknologisk suverænitet | Indsats forankret i CNRS, Inria og CEA med fokus på energieffektiv embodied AI og et suverænt europæisk økosystem for humanoider. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testmiljø og interoperabilitet | Førende inden for `Open-RMF`-flådestandarder til flere robotter, udrulning på hospitaler/logistik og integration med MOM-arbejdsmiljøsikkerhed. |
| **Indien (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Produktion og økosystemvækst | Mål om at blive globalt Physical AI-hub i 2030 ved at kombinere BIS-standarder, regulatoriske sandkasser og offentlige indkøb. |
| **Saudi-Arabien og UAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Statslig kapital og smart cities | Storskalakapital (Prosperity7), MBZUAI-forskning og felttestmiljøer i NEOM/smart cities. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | Offentlig-privat F&U | Direkte offentlige kapitalinvesteringer (BDC, InBC) i kommercielle humanoid-aktører som Sanctuary AI. |
| **Australien (`AU`)** | National Robotics Strategy (DISR) | Fokus på feltrobotik | Robotter til minedrift i barske miljøer og landbrug sideløbende med omstilling af arbejdssikkerheden. |
| **Taiwan (`TW`)** | Politik for halvledere og intelligente maskiner | Globalt komponenthub | AI-chips (TSMC) samt præcisionslejer, sensorer og produktionsinfrastruktur hos Foxconn/Delta. |

## 3. Geopolitiske kontrolpunkter og eksportkontrol

- **Opsplitning af forsyningskæder**: Kinas eksportkontrol på sjældne jordartsmagneter, lavprisaktuatorer og komponenter til benbaseret hardware over for amerikansk og allieret sikkerhedskontrol på AI-regnekraft, simuleringsværktøjer og avancerede sensorer.
- **Anvendelse af kortet**: Filtrér `policies.json` efter `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) for at sammenligne stærkt regulerede regioner (EU, CN, KR) med markedsdrevne regioner (US, NO).
