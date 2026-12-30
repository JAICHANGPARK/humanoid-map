# 07. Robotiikan, humanoidien ja cheetaroidien taksonomia sekä 30 kielen sanastostrategia

> Jäsennelty data: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 ydintermiä), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 kielialuetta x 35+ ydinavainta)

## 1. Robotiikan rakennemuotojen taksonomia

```mermaid
flowchart TD
  R["Robotti (ISO 8373:2021)"] --> IND["Teollisuusrobotti / Cobot"]
  R --> MOB["Mobiilirobotti / AMR / Mobiilimanipulaattori"]
  R --> LEG["Jalkarobotti ja bioinspiroitu"]
  R --> WEAR["Eksoskeleton / Pehmeä robotti"]

  LEG --> HUM["Humanoidirobotti"]
  LEG --> QUAD["Nelijalkainen robotti"]
  LEG --> HEX["Kuusijalkainen (Hexapod)"]

  HUM --> BIP["Kaksijalkainen humanoidi (Atlas, Optimus, G1)"]
  HUM --> WHL["Pyörällinen humanoidi (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Androidi / Gynoidi (Ameca, Sara)"]
  HUM --> CEN["Kentaurirobotti (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Gepardi-inspiroitu huippunopea nelijalkainen:\nSogang Cheetaroid, MIT Cheetah, KAIST Hound -sukulinja)"]
```

## 2. Usein sekoitetut ydintermit

| Termi | ISO-standardi? | Ydinmääritelmä | Edustavat esimerkit |
| :--- | :---: | :--- | :--- |
| **Robotti** | `ISO 8373:2021` | Toimilaitteilla varustettu mekanismi, joka kykenee autonomiseen liikkumiseen tai manipulaatioon fyysisessä maailmassa | Kattaa kaikki robottiluokat |
| **Robotiikka** | `ISO 8373:2021` | Tiede, tekniikka ja teollisuus, joka yhdistää mekaniikan, elektroniikan, säätötekniikan ja tekoälyn | Koko akateeminen ja teollinen ala |
| **Embodied AI (Ruumiillistunut tekoäly)** | Ei-standardi (tutkimus/politiikka) | Tekoäly, joka oppii fyysisessä vuorovaikutuksessa ympäristön kanssa kehon välityksellä (Kiina: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI (Fysikaalinen tekoäly)** | Ei-standardi (teollisuus) | Maailmamallit ja robottien perustamallitekoäly, jotka mallintavat fysiikan lakeja ja dynamiikkaa | NVIDIA Cosmos, GR00T |
| **Humanoidi** | `ISO 8373` / `25785-1` | Robotti, jolla on **ihmisenkaltainen toiminnallinen morfologia** (pää, vartalo, kaksi käsivartta, jalat tai pyörät) | Optimus, Atlas, Unitree G1, Figure |
| **Androidi** | Ei-standardi (yleiskäyttö) | Humanoidin alaluokka, joka on suunniteltu muistuttamaan läheisesti ihmisen ihoa, ilmeitä ja ulkonäköä | Ameca, Clone Alpha, Sara |
| **Gynoidi** | Ei-standardi (yleiskäyttö) | Naishahmoinen androidi | Sosiaaliset ja näyttelyandroidit |
| **Pyörällinen humanoidi** | Ei-standardi (teollisuus) | Humanoidin ylävartalo yhdistettynä kaikkiin suuntiin liikkuvaan pyöräalustaan lähiajan tehdas-ROI:n saavuttamiseksi | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Nelijalkainen (Quadruped)** | `ISO 25785-1` (CD) | Nelijalkainen dynaamisesti kävelevä robotti | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Ei-standardi (alueellinen/sukulinjatermi)** | Katso erillinen osio alla | Sogang Cheetaroid, MIT Cheetah -sukulinja |

## 3. Miksi "Cheetaroid" on tärkeä humanoidikartalla

1. **Termin tarkka alkuperä**:
   - **Cheetaroid** tunnetaan Etelä-Koreassa parhaiten katastrofipelastukseen suunnatun, bioinspiroidun huippunopean nelijalkaisen robottiprojektin nimenä, jota johti **prof. Kyoungchul Kongin tiimi Sogangin yliopistossa (Sogang University)**.
   - Yleisessä keskustelussa termiä käytetään myös epävirallisesti kuvaamaan gepardista inspiroitunutta huippunopeiden nelijalkaisten robottien sukulinjaa, johon kuuluvat **MIT Cheetah** (prof. Sangbae Kim) ja **KAIST Hound** (prof. Hae-Won Park). Koska kyseessä **ei ole ISO-standardin mukainen termi**, verkkokäyttöliittymä merkitsee sen alueelliseksi/sukulinjatermiksi ja linkittää sen yläluokkaan (`Quadruped Robot`).
2. **Nykyaikaisten sähköisten humanoidien teknologinen edeltäjä**:
   - MIT Cheetah -sukulinjan pioneerityönä kehittämät **Quasi-Direct Drive (QDD)** -toimilaitteet ja **Convex MPC** sekä ETH ANYmal- ja KAIST Hound -alustojen massiivisesti rinnakkaiset **RL Sim-to-Real** -putket mahdollistivat suoraan nykyaikaisten sähköisten kaksijalkaisten humanoidien, kuten Unitree H1/G1:n, Berkeley Humanoidin ja Digitin, nopean nousun.
   - Vastaavasti `data/robots.json` merkitsee edustavat nelijalkaiset alustat tunnisteella `form_factor: "quadruped_cheetahroid"`, jotta käyttäjät voivat kytkeä ne kartalla erikseen päälle ja pois.

## 4. 30 kielen lokalisointiohjeet

- **Kotimainen käännös + alkuperäinen lyhenne**: Kansainväliset lyhenteet, kuten `VLA`, `QDD`, `Sim2Real` ja `WBC`, esitetään paikallisella tekstillä yhdessä lyhenteen kanssa (esim. `(VLA)`), jotta sekä kehittäjät että yleislukijat voivat silmäillä tekstiä nopeasti (esimerkiksi koreaksi `비전-언어-행동 모델 (VLA)`, arabiaksi `نموذج الرؤية واللغة والفعل (VLA)`).
- **Alueellisten kontekstihuomautusten säilyttäminen**: Kulttuurisidonnaiset käsitteet, kuten Kiinan `具身智能 (Embodied AI)` ja Korean `치타로이드 (Cheetaroid)`, säilyttävät `regional_note`-kentän kaikissa lokalisoiduissa käyttöliittymänäkymissä.
- **RTL-varmistus**: Arabian (`ar`), heprean (`he`) ja persian (`fa`) näkymissä käytetään `<bdi>`-elementtiä tai CSS-sääntöä `unicode-bidi: isolate`, jotta sekoitetut lyhenteet (`(VLA)`, `(QDD)`) ja numerot eivät koskaan riko kaksisuuntaista asettelua.
