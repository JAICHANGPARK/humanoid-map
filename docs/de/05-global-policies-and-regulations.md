# 05. Globale Richtlinien, Sicherheits- und Ethikvorschriften sowie Normen für humanoide Robotik

> Strukturierte Daten: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 Richtlinien, Konsortien und internationale Normen)

## 1. Internationale Sicherheitsnormen (ISO/TC 299, Genf)

| Norm | Status | Kernbereich und Relevanz für Humanoide |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Teile 1 & 2) | **Veröffentlicht (2025)** | Erste vollständige Überarbeitung seit 2011. Führt das **Anwendungssicherheitsprinzip (Application-Safety Principle)** ein, das die gesamte Einsatzzelle statt nur den einzelnen Roboter abdeckt, integriert Regeln für kollaborative Roboter (`ISO/TS 15066`) und ergänzt Anforderungen an die Roboter-Cybersicherheit. US-Übernahme: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Entwurf (CD)** | Schließt die Lücke bei Normen für radbasierte AGV/AMR durch ein eigenes Regelwerk für **dynamisch stabile mobile Industrieroboter** (Zweibeiner, Vierbeiner, balancierende Humanoide). Definiert Umsturzgefahren bei Stromausfall, zulässige Kollisionskräfte und **Dynamische Zonierung (Dynamic Zoning)**. |

## 2. Regionale Vergleichsmatrix der politischen Strategien

| Land / Region | Leitstrategie oder Behörde | Governance-Modell | Zentrale Merkmale (2024-2027) |
| :--- | :--- | :--- | :--- |
| **China (`CN`)** | MIIT-Leitlinien, Humanoid- & Embodied-AI-Normen | Staatlich geführte Massenproduktion & Normung | Ziel von 100+ nationalen Normen bis 2028; **Ethikregeln (dauerhafte Maschinenidentitäts-Kennzeichnung, verpflichtender Abschaltknopf für Emotionsimitation, Schutzmechanismen gegen emotionale Abhängigkeit)** sowie Exportkontrollen für Komponenten von Laufrobotern. |
| **Südkorea (`KR`)** | K-Humanoid Alliance (M.AX), Humanoid-Sicherheitsleitlinien | Öffentlich-privates Konsortium | Vom MOTIE geleitete Koalition aus 40+ Industrie-, Hochschul- und Forschungspartnern (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) mit Zusagen von **KRW 1T+ bis 2030**. Vorbereitung von Koreas erster Sicherheitsleitlinie für schutzzaunfreie Humanoid-Kollaboration im Jahr 2026. |
| **Vereinigte Staaten (`US`)** | Marktgeführt + NSF/DARPA + Reshoring | Privates VC & Dual-Use | Von Big Tech und Startups getriebene Kommerzialisierung von Basismodellen, Rückverlagerung von Lieferketten (Reshoring) und Übernahme von `ANSI/A3 R15.06-2025`. |
| **Japan (`JP`)** | Moonshot Goal 3, NEDO | Gesellschaftsorientierte F&E | Langfristige KI-Roboter-F&E (Ziel 2050) für die Mensch-Roboter-Koexistenz in einer alternden Gesellschaft unter Schutz der Kernstärken bei Präzisionsgetrieben und Sensoren. |
| **Europäische Union (`EU/BE`)** | Maschinenverordnung `(EU) 2023/1230`, EU AI Act | Regulierungsorientiert & menschenzentriert | **Verbindliche Durchsetzung beginnt am 20. Januar 2027**. Erfordert eine rechtliche Zertifizierung KI-basierter Sicherheitsfunktionen und der Cybersicherheit; der AI Omnibus vereinheitlicht die Konformitätsbewertung für hochriskante verkörperte KI unter der Maschinenverordnung. |
| **Deutschland (`DE`)** | Robotics Institute Germany (RIG) | Dezentrales nationales F&E-Netzwerk | BMBF-Anschubfinanzierung von EUR 20M+, die 14 Institutionen vereint, darunter TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer und Max Planck. |
| **Vereinigtes Königreich (`GB`)** | ARIA (Robot Dexterity & Locomotion) | High-Risk-, High-Reward-F&E | Gezielte Fördermittel für taktile Fingerfertigkeit, Durchbrüche bei der Fortbewegung und Kommerzialisierungs-Hubs. |
| **Frankreich (`FR`)** | France 2030 / PEPR Robotics | Technologiesouveränität | Von CNRS, Inria und CEA getragene Initiative für energieeffiziente verkörperte KI und ein souveränes europäisches Humanoid-Ökosystem. |
| **Singapur (`SG`)** | National Robotics Programme (NRP) | Testfeld & Interoperabilität | Führend bei `Open-RMF`-Standards für Multi-Roboter-Flotten, Einsätzen in Krankenhäusern/Logistik und der Integration in die Arbeitsplatzsicherheit des MOM. |
| **Indien (`IN`)** | MeitY National Robotics Strategy & IndiaAI | Fertigungs- & Ökosystemwachstum | Ziel eines globalen Physical-AI-Hubs bis 2030 durch Kombination von BIS-Normen, regulatorischen Sandboxes und öffentlicher Beschaffungsnachfrage. |
| **Saudi-Arabien & VAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Staatskapital & Smart Cities | Großvolumiges Kapital (Prosperity7), MBZUAI-Forschung sowie NEOM- und Smart-City-Feldtestfelder. |
| **Kanada (`CA`)** | Pan-Canadian AI Strategy | Öffentlich-private F&E | Direkte Investitionen öffentlichen Kapitals (BDC, InBC) in kommerzielle Humanoid-Anbieter wie Sanctuary AI. |
| **Australien (`AU`)** | National Robotics Strategy (DISR) | Fokus auf Feldrobotik | Bergbau- und Agrarrobotik für raue Umgebungen neben der Anpassung der Arbeitssicherheitsvorschriften. |
| **Taiwan (`TW`)** | Halbleiter- & Smart-Machinery-Politik | Globaler Komponenten-Hub | KI-Chips (TSMC) sowie Präzisionslager, Sensoren und Fertigungsinfrastruktur von Foxconn/Delta. |

## 3. Geopolitische und exportkontrollrechtliche Prüfpunkte

- **Zweiteilung der Lieferketten**: Chinas Kontrollen für Seltenerdmagnete, kostengünstige Aktuatoren und Komponenten für Laufroboter stehen Sicherheitskontrollen der USA und ihrer Verbündeten bei KI-Rechenleistung, Simulationstools und hochentwickelten Sensoren gegenüber.
- **Kartennutzung**: Filtern Sie `policies.json` nach `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`), um stark regulierte Regionen (EU, CN, KR) mit marktgeführten Regionen (US, NO) zu vergleichen.
