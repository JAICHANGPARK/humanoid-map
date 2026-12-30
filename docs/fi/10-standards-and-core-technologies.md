# 10. Humanoidien yleiset standardit, Kiinan avoimen lähdekoodin alustat ja ydinteknologiapino

> `as_of_date`: `2026-12-30`
> Linkitetyt tietoaineistot: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Tämä raportti kokoaa yhteen (1) Kiinan vuoden 2026 kansalliset ja toimialakohtaiset humanoidistandardit (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) Kiinan keskeisimmät avoimen lähdekoodin humanoidiviitealustat (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) kansainväliset turvallisuus- ja yhteentoimivuusstandardit (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) sekä (4) **7-kerroksisen humanoidien yleisen teknologiapinon** laitteiston toimilaitteista fyysiseen tekoälyyn (Physical AI).

---

## 1. Kiinan humanoidien yleiset standardit (`MIIT/TC8` · `HEIS 2026`)

Teollisuus- ja tietotekniikkaministeriön (MIIT), SAMR/SAC:n sekä **humanoidirobottien ja ruumiillistuneen tekoälyn standardoinnin teknisen komitean (`MIIT/TC8`)** johdolla Kiina toteuttaa maailman ensimmäistä koko teknologiapinon kattavaa kansallista humanoidistandardiohjelmaa. **`HEIS 2026`**-viitekehys tähtää **100+ keskeiseen standardiin vuoteen 2028 mennessä** kuudella osa-alueella:

1. **Perusyhteensopivuus**: terminologia, yksilölliset digitaaliset tunnisteet ja koodaussäännöt
2. **Aivomainen ja älykäs laskenta**: isoaivo-/pikkuaivo-tekoälyarkkitehtuurit, koulutusputket ja datan elinkaari
3. **Raajat ja komponentit**: integroidut sähkönivelet, näppärät kädet, rakennemoduulit ja rajapinnat
4. **Kokonaiset koneet ja järjestelmät**: integrointiprotokollat, ympäristösopeutuvuus sekä simulointi- ja kenttäarviointi
5. **Käyttöskenaariot**: strukturoitujen ja puolistrukturoitujen ympäristöjen käyttöönottosäännöt (valmistus, logistiikka, hoiva, palvelut)
6. **Turvallisuus ja etiikka**: törmäysturvallisuus, kyberturvallisuus, koneen identiteetin ilmoittaminen ja tunnesiteen syntymistä ehkäisevät suojatoimet

| Standardi | Taso | Soveltamisala | Käytännön vaikutus |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Kansallinen | Simulointitestausalustat | Standardoi virtuaalisen validoinnin ennen fyysistä käyttöönottoa |
| **`GB/T 48317` -sarja** | Kansallinen | Humanoidien yleiset sekä havainnointi-, suunnittelu-, liikkeenhallinta- ja manipulaatiovaatimukset | Yhteinen järjestelmätason tekninen perusvaatimus |
| **`SJ/T 12353`** | Toimiala | Fyysisten koulutusympäristöjen rakentaminen | Standardoi tiedonkeruutilojen tilaratkaisut (esim. Shanghai) |
| **`SJ/T 12354`** | Toimiala | Ruumiillistuneen tekoälyn koulutusdatan hallinta | Sääntelee keruuta, puhdistusta, annotointia ja elinkaaren tietoturvaa |
| **`SJ/T 12355`** | Toimiala | **Älykkyysluokitus (`L0–L5`)** | Arvioi tasot L0 (esiasetettu) - L5 (itsekehittyvä autonomia) 4-akselisen tutkakaavion avulla (havainnointi, päätöksenteko, suoritus, yhteistyö) |
| **`SJ/T 12356`** | Toimiala | Integroidut sähkökäyttöiset nivelet | Yhdenmukaistaa mekaaniset/tiedonsiirtorajapinnat, EMC:n ja turvallisuustestausmenetelmät |
| **`SJ/T 12357`** | Toimiala | Monisormiset näppärät kädet | Määrittelee yhteiset tartuntavoiman, ohjausrajapinnan, palautteen ja hyötykuorman mittarit |

Viralliset lähteet: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Kiinan avoimen lähdekoodin humanoidiviitealustat

| Alusta (Organisaatio / Kaupunki) | Tyyppi | Keskeiset avoimet tietovarastot | Tekniset kohokohdat |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Kansallinen avoin alusta (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Täysikokoiset CAD-mallit/käsikirjat, **kevyt ROS-riippumaton C++-ohjaus** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Kansallinen avoin alusta | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Sähköisen humanoidin URDF/dokumentaatio, **IsaacLab RL + MuJoCo sim-to-sim**, ruumiillistumien välinen `XR-1`-VLA, **RoboMIND**-vertailuaineisto |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Kaupallinen avoimen lähdekoodin pino | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Täydellinen osaluettelo (BOM), STEP/CAD, kokoonpano-ohjeet (SOP), **`AimRT`** C++-väliohjelmisto (ROS 2/gRPC/HTTP), `AgiBot World`-liikeratakorpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto -tutkimuslaitteistostandardi | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Edulliset G1/H1/R1-alustat yhdistettynä CycloneDDS SDK:hon ja MuJoCo/IsaacLab-koulutusputkiin |

---

## 3. Globaalit turvallisuus-, etiikka- ja yhteentoimivuusstandardit

### 3.1 Miksi perinteinen `STO` ei riitä humanoideille
Staattisesti vakaissa teollisuusrobottikäsivarsissa tai pyörillä liikkuvissa AMR-roboteissa moottorivääntömomentin katkaisu **`STO (Safe Torque Off)`**-toiminnolla pysäyttää koneen turvallisesti. Sen sijaan 40–90 kg painavassa **dynaamisesti vakaassa humanoidissa** äkillinen vääntömomentin poisto aiheuttaa hallitsemattoman luhistumisen ja liike-energian aiheuttaman törmäysvaaran. Kehittyvät standardit, kuten **`ISO 25785-1`**, painottavat siksi **turvallista aktiivista vaimennusta (Safe Active Damping)**, hallittuja polvistumis- ja pysäköintisiirtymiä, **kaatumisalueen suojaetäisyyksiä**, kaksoisenkoodereita sekä vikaturvallisia mekaanisia jarruja.

| Standardi / Viitekehys | Toimielin / Alue | Tila | Keskeinen painopiste |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Osat 1 & 2) | ISO/TC 299 (Globaali) | Julkaistu (2025) | Sovellusturvallisuusperiaate, sisällyttää `ISO/TS 15066` -yhteistyörobottien raja-arvot, lisää kyberturvallisuusvaatimukset |
| **`ISO 25785-1`** | ISO/TC 299 (Globaali) | Luonnos (CD) | Dynaamisesti vakaat teolliset mobiilirobotit (aktiivinen vakaus, kaatumisalueet, luhistumisvaarat) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Globaali) | Julkaistu | Ohjauksen suoritustaso (PL), toiminnallinen turvallisuus (SIL) ja robottien kyberturvallisuus |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Julkaistu | Yhdysvaltain teollisuusrobottiturvallisuus ja kaupallisten AMR-robottien sähkö-, akku- ja toiminnallinen turvallisuus |
| **Koneasetus `(EU) 2023/1230` & EU:n tekoälysäädös (EU AI Act)** | Euroopan unioni | Pakollinen tammikuussa 2027 | Pakollinen vaatimustenmukaisuuden arviointi tekoälypohjaisille turvallisuustoiminnoille ja kyberturvallisuudelle |
| **`IEEE 1872 / 1872.1` & `7000`-sarja** | IEEE SA (Globaali) | Julkaistu | Robottien tehtäväkuvausontologiat ja eettisesti linjattu järjestelmäsuunnittelu |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Julkaistu | Monitoimittajaisten robottilaivastojen yhteentoimivuus (ovet, hissit, liikenne, lataus) |

---

## 4. 7-kerroksinen humanoidien ydinteknologiapino

| Kerros | Vastuualue | Keskeiset standardit / Teknologiat | Avoimen lähdekoodin esimerkit tässä atlaksessa |
| :---: | :--- | :--- | :--- |
| **L1. Toimilaitteet ja mekaniikka** | Vääntömomenttitiheys, takaisinajettavuus, rajapinnat | QDD, harmoninen vaihde, planeettarullaruuvi, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Reaaliaikainen kenttäväylä ja tehonsyöttö** | 1 kHz+ deterministiset nivelohjaussilmukat | **EtherCAT** (koko keho), **CAN-FD** (`ISO 11898-1`, kädet/solmut), 48–72V väylä | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematiikka- ja fysiikkaformaatit** | Simulointi- ja digitaalisen kaksosen kuvaukset | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Ajonaikainen väliohjelmisto** | Solmujen välinen viestintä ja laitteistoabstraktio | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-riippumaton C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Liikkuminen ja WBC** | Tasapaino, törmäyksestä palautuminen, liikkeenseuranta | ZMP, Convex MPC + QP WBC, rinnakkainen RL sim-to-real, teleoperaatio/uudelleenkohdistus | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Näkö-kieliohjeista jatkuviksi toiminnoiksi | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Lokitus- ja tietoaineistoformaatit** | Multimodaalinen tallennus ja ruumiillistumien välinen koulutus | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
