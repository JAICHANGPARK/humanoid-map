# 05. Wereldwijd beleid, veiligheids- en ethiekregelgeving en normen voor humanoïde robotica

> Gestructureerde data: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 beleidsmaatregelen, consortia en internationale normen)

## 1. Internationale veiligheidsnormen (ISO/TC 299, Genève)

| Norm | Status | Belangrijkste reikwijdte en relevantie voor humanoïden |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Delen 1 & 2) | **Gepubliceerd (2025)** | Eerste volledige herziening sinds 2011. Introduceert het **Application-Safety Principle** dat de volledige inzetcel omvat in plaats van alleen de opzichzelfstaande robot, integreert regels voor collaboratieve robots (`ISO/TS 15066`) en voegt eisen voor robotcyberbeveiliging toe. Amerikaanse adoptie: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Ontwerp (CD)** | Dicht de kloof in normen voor AGV/AMR op wielen met een specifiek regelboek voor **dynamisch stabiele industriële mobiele robots** (tweevoeters, viervoeters, balancerende humanoïden). Definieert valgevaren bij stroomuitval, toegestane botsingskrachten en **Dynamic Zoning**. |

## 2. Vergelijkingsmatrix van regionale beleidsstrategieën

| Land / Regio | Vlaggenschipbeleid of instantie | Bestuursmodel | Belangrijkste kenmerken (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | MIIT-richtlijnen, Humanoid & Embodied AI Standards | Staatsgeleide massaproductie & normen | Streefdoel van 100+ nationale normen tegen 2028; **ethische regels (permanente labeling van machine-identiteit, verplichte uitschakelschakelaar voor emotie-imitatie, waarborgen tegen emotionele afhankelijkheid)** en exportcontroles op componenten voor benenhardware. |
| **Zuid-Korea (`KR`)** | K-Humanoid Alliance (M.AX), Humanoid Safety Guidelines | Publiek-privaat consortium | Door MOTIE geleide coalitie van 40+ partners uit industrie, academische wereld en onderzoek (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) die **KRW 1T+ toezegt tot en met 2030**. Bereidt in 2026 Korea's eerste veiligheidsrichtlijn voor hekloze samenwerking met humanoïde robots voor. |
| **Verenigde Staten (`US`)** | Marktgeleid + NSF/DARPA + reshoring | Privaat durfkapitaal & dual-use | Commercialisering van fundamentmodellen gedreven door big tech en startups, terughalen van toeleveringsketens en adoptie van `ANSI/A3 R15.06-2025`. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | R&D voor maatschappelijke uitdagingen | Langetermijn-R&D voor AI-robots (doeljaar 2050) voor samenleven van mens en robot in een vergrijzende samenleving, met behoud van kernsterktes in precisiereductoren en sensoren. |
| **Europese Unie (`EU/BE`)** | Machineverordening `(EU) 2023/1230`, EU AI Act | Regulatoir & mensgericht | **Verplichte handhaving start op 20 januari 2027**. Vereist wettelijke certificering van op AI gebaseerde veiligheidsfuncties en cyberbeveiliging; de AI Omnibus stroomlijnt de conformiteit van hoog-risico belichaamde AI onder de Machineverordening. |
| **Duitsland (`DE`)** | Robotics Institute Germany (RIG) | Gedistribueerd nationaal R&D-netwerk | BMBF-startfinanciering van EUR 20M+ die 14 instellingen verbindt, waaronder TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer en Max Planck. |
| **Verenigd Koninkrijk (`GB`)** | ARIA (Robot Dexterity & Locomotion) | Hoog risico, hoog rendement R&D | Gerichte subsidies voor tactiele behendigheid, doorbraken in locomotie en commercialiseringshubs. |
| **Frankrijk (`FR`)** | France 2030 / PEPR Robotics | Technologische soevereiniteit | Inspanning verankerd in CNRS, Inria en CEA gericht op energiezuinige belichaamde AI en een soeverein Europees humanoïde ecosysteem. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Testomgeving & interoperabiliteit | Leidend in `Open-RMF`-normen voor multi-robotvloten, inzet in ziekenhuizen/logistiek en integratie met MOM-werkplekveiligheid. |
| **India (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Productie & ecosysteemgroei | Doel voor 2030 als wereldwijde Physical AI-hub door BIS-normen, regulatoire sandboxes en publieke aanbestedingsvraag te combineren. |
| **Saoedi-Arabië & VAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Staatskapitaal & slimme steden | Grootschalig kapitaal (Prosperity7), onderzoek aan MBZUAI en praktijktestomgevingen in NEOM en slimme steden. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | Publiek-private R&D | Directe publieke kapitaalinvesteringen (BDC, InBC) in commerciële humanoïde spelers zoals Sanctuary AI. |
| **Australië (`AU`)** | National Robotics Strategy (DISR) | Focus op veldrobotica | Mijnbouw- en landbouwrobotica voor extreme omgevingen naast de transitie in werkplekveiligheid. |
| **Taiwan (`TW`)** | Beleid voor halfgeleiders & slimme machines | Wereldwijde componentenhub | AI-chips (TSMC) plus precisielagers, sensoren en de productie-infrastructuur van Foxconn/Delta. |

## 3. Geopolitieke aandachtspunten & exportcontroles

- **Tweedeling in de toeleveringsketen**: Chinese exportcontroles op zeldzame-aardemagneten, goedkope actuatoren en componenten voor benenhardware versus Amerikaanse en geallieerde veiligheidscontroles op AI-rekenkracht, simulatietools en geavanceerde sensoren.
- **Kaartgebruik**: Filter `policies.json` op `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) om sterk gereguleerde regio's (EU, CN, KR) te contrasteren met marktgeleide regio's (US, NO).
