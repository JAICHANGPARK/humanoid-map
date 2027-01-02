#!/usr/bin/env python3
"""Build map-ready big-data JSON and GeoJSON datasets from OpenAlex/arXiv harvests & curated datasets.

Uses only Python 3 standard library.
Outputs:
  - data/institutions.json        (up to 500 geolocated universities/labs)
  - data/papers.json              (compact JSON, 3,000-4,000+ deduplicated works)
  - data/trends.json              (2010-2026 yearly OpenAlex publication trends)
  - data/countries.json           (enriched with OpenAlex 4-track stats + supply_chain count)
  - data/geo/institutions.geojson
  - data/geo/countries.geojson
  - data/geo/robots_and_companies.geojson
  - data/geo/supply_chain.geojson
  - data/geo/global_all_layers.geojson (7 layers, compact JSON)
"""

from __future__ import annotations

import html
import json
import re
from collections import defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
RAW_DIR = DATA_DIR / "raw"
GEO_DIR = DATA_DIR / "geo"

# Curated landmark humanoid & legged robotics labs linked by OpenAlex institution short ID (45+)
CURATED_LABS: dict[str, dict[str, Any]] = {
    "I63966007": {"notable_labs": ["MIT Biomimetic Robotics Lab", "CSAIL", "Improbable AI"], "notable_researchers": ["Sangbae Kim", "Russ Tedrake", "Pulkit Agrawal"]},
    "I74973139": {"notable_labs": ["CMU Robotics Institute", "LeCAR Lab"], "notable_researchers": ["Guanya Shi", "Deepak Pathak", "Howie Choset", "Kris Kitani"]},
    "I95457486": {"notable_labs": ["Hybrid Robotics Lab", "BAIR", "AUTOLAB"], "notable_researchers": ["Koushil Sreenath", "Sergey Levine", "Pieter Abbeel", "Ken Goldberg"]},
    "I97018004": {"notable_labs": ["IRIS Lab", "The Movement Lab (TML)", "Stanford AI Lab"], "notable_researchers": ["Chelsea Finn", "Karen Liu", "Shuran Song", "Monroe Kennedy III"]},
    "I36258959": {"notable_labs": ["UCSD Contextual Robotics", "Su Lab", "Xiaolong Wang Lab"], "notable_researchers": ["Xiaolong Wang", "Hao Su", "Henrik Christensen"]},
    "I161318765": {"notable_labs": ["UCLA RoMeLa"], "notable_researchers": ["Dennis Hong"]},
    "I86519309": {"notable_labs": ["UT Austin HCRL", "RPL"], "notable_researchers": ["Luis Sentis", "Yuke Zhu", "Peter Stone"]},
    "I130701444": {"notable_labs": ["Georgia Tech LID / IRIM"], "notable_researchers": ["Seth Hutchinson", "Sehoon Ha", "Aaron Ames (alumnus)"]},
    "I122411786": {"notable_labs": ["Caltech AMBER Lab"], "notable_researchers": ["Aaron Ames"]},
    "I201448701": {"notable_labs": ["UW Robotics & State Estimation Lab", "WEIRD Lab"], "notable_researchers": ["Dieter Fox", "Abhishek Gupta", "Joshua Smith"]},
    "I27837315": {"notable_labs": ["Michigan Bipedal Robotics Lab", "ROAHM"], "notable_researchers": ["Jessy Grizzle", "Ram Vasudevan"]},
    "I131249849": {"notable_labs": ["Oregon State Dynamic Robotics Lab"], "notable_researchers": ["Jonathan Hurst", "Alan Fern"]},
    "I205783295": {"notable_labs": ["Cornell EmPRISE Lab", "Robot Learning Lab"], "notable_researchers": ["Sanjiban Choudhury", "Tapomayukh Bhattacharjee"]},
    "I157725225": {"notable_labs": ["UIUC Motion Control & Robotics"], "notable_researchers": ["Shenyong Ma", "Kris Hauser"]},
    "I78577930": {"notable_labs": ["Columbia ROAM / Creative Machines"], "notable_researchers": ["Matei Ciocarlie", "Hod Lipson", "Shuran Song (adjunct)"]},
    "I79576946": {"notable_labs": ["UPenn GRASP Lab"], "notable_researchers": ["Michael Posa", "Vijay Kumar", "Dinesh Jayaraman"]},
    "I136199984": {"notable_labs": ["Harvard Biodesign & Microrobotics"], "notable_researchers": ["Robert Wood", "Conor Walsh"]},
    "I1304085615": {"notable_labs": ["NVIDIA GEAR Lab", "NVIDIA Seattle Robotics"], "notable_researchers": ["Linxi (Jim) Fan", "Yuke Zhu", "Dieter Fox"]},
    "I1291425158": {"notable_labs": ["Google DeepMind Robotics"], "notable_researchers": ["Vincent Vanhoucke", "Kanishka Rao", "Ted Xiao"]},
    "I35440088": {"notable_labs": ["Robotic Systems Lab (RSL)", "ETH AI Center", "SRL"], "notable_researchers": ["Marco Hutter", "Stelian Coros", "Robert Katzschmann"]},
    "I5124864": {"notable_labs": ["LASA", "BioRob", "CREATE Lab"], "notable_researchers": ["Aude Billard", "Auke Ijspeert", "Josie Hughes"]},
    "I99065089": {"notable_labs": ["IIIS", "Dept. of Automation"], "notable_researchers": ["Huazhe Xu", "Hang Zhao", "Jianyu Chen", "Fuchun Sun"]},
    "I20231570": {"notable_labs": ["CFCS", "Embodied AI Lab"], "notable_researchers": ["He Wang", "Song-Chun Zhu"]},
    "I183067930": {"notable_labs": ["MVIG", "Shanghai AI Lab collab"], "notable_researchers": ["Cewu Lu", "Hongyang Li", "Weinan Zhang"]},
    "I76130692": {"notable_labs": ["Zhejiang Univ. State Key Lab of Fluid Power & Mechatronics"], "notable_researchers": ["Qian Yu", "Hongwei Wang"]},
    "I204983213": {"notable_labs": ["HIT State Key Lab of Robotics and System"], "notable_researchers": ["Hong Liu", "Jie Zhao"]},
    "I126520041": {"notable_labs": ["USTC Multi-Agent & Robotics Lab"], "notable_researchers": ["Xiaoping Chen"]},
    "I3045169105": {"notable_labs": ["SUSTech Robotics Institute"], "notable_researchers": ["Zhengyi Luo (alumnus)", "Wei Zhang"]},
    "I889458895": {"notable_labs": ["HKU MMLab / Embodied AI"], "notable_researchers": ["Ping Luo", "Jia Pan"]},
    "I200769079": {"notable_labs": ["HKUST Aerial & Legged Robotics"], "notable_researchers": ["Shaojie Shen", "Ping Tan"]},
    "I157485424": {"notable_labs": ["HUBO Lab", "DRCD Lab"], "notable_researchers": ["Jun-Ho Oh", "Hae-Won Park", "Jemin Hwangbo"]},
    "I139264467": {"notable_labs": ["DYROS (Dynamic Robotic Systems Lab)"], "notable_researchers": ["Jaeheung Park", "Frank C. Park"]},
    "I123900574": {"notable_labs": ["POSTECH Robotics"], "notable_researchers": ["Wan Kyun Chung", "Keehoon Kim"]},
    "I158107962": {"notable_labs": ["KIST Center for Intelligent & Interactive Robotics"], "notable_researchers": ["Nak Young Chong"]},
    "I74801974": {"notable_labs": ["JSK Lab (Jouhou System Kougaku)"], "notable_researchers": ["Masayuki Inaba", "Kei Okada", "Kunihiko Suzuki"]},
    "I150744194": {"notable_labs": ["Humanoid Robotics Institute (HRI)"], "notable_researchers": ["Atsuo Takanishi"]},
    "I98285908": {"notable_labs": ["Osaka Univ. Intelligent Robotics Lab"], "notable_researchers": ["Hiroshi Ishiguro", "Minoru Asada"]},
    "I114531698": {"notable_labs": ["Tokyo Tech / Institute of Science Tokyo"], "notable_researchers": ["Gen Endo"]},
    "I203770922": {"notable_labs": ["CNRS-AIST JRL (Joint Robotics Laboratory)"], "notable_researchers": ["Abderrahmane Kheddar", "Fumio Kanehiro"]},
    "I62916508": {"notable_labs": ["MIRMI (TU Munich)"], "notable_researchers": ["Sami Haddadin", "Gordon Cheng"]},
    "I102335020": {"notable_labs": ["KIT H2T (High Performance Humanoid Tech)"], "notable_researchers": ["Tamim Asfour"]},
    "I135140700": {"notable_labs": ["Bonn Humanoid Robots Lab"], "notable_researchers": ["Maren Bennewitz", "Sven Behnke"]},
    "I149899117": {"notable_labs": ["MPI for Intelligent Systems"], "notable_researchers": ["Bernhard Schölkopf", "Ludovic Righetti"]},
    "I2898391981": {"notable_labs": ["DLR Institute of Robotics and Mechatronics"], "notable_researchers": ["Alin Albu-Schäffer", "Christian Ott"]},
    "I1294671590": {"notable_labs": ["LAAS-CNRS (Gepetto Team)"], "notable_researchers": ["Nicolas Mansard", "Olivier Stasse"]},
    "I1326498283": {"notable_labs": ["Inria (Willow / Flowers / Larsen)"], "notable_researchers": ["Justin Carpentier", "Pierre-Yves Oudeyer"]},
    "I30771326": {"notable_labs": ["IIT (Istituto Italiano di Tecnologia)"], "notable_researchers": ["Giorgio Metta", "Daniele Pucci", "Nikos Tsagarakis"]},
    "I98358874": {"notable_labs": ["TU Delft Cognitive Robotics"], "notable_researchers": ["Jens Kober", "Cosimo Della Santina"]},
    "I98677209": {"notable_labs": ["Edinburgh Centre for Robotics"], "notable_researchers": ["Sethu Vijayakumar"]},
    "I47508984": {"notable_labs": ["Imperial College Robot Learning Lab"], "notable_researchers": ["Edward Johns", "Andrew Davison"]},
    "I40120149": {"notable_labs": ["Oxford Robotics Institute"], "notable_researchers": ["Ingmar Posner", "Ioannis Havoutis"]},
    "I165932596": {"notable_labs": ["NUS Advanced Robotics Centre"], "notable_researchers": ["Marcelo H. Ang Jr.", "David Hsu"]},
    "I172675005": {"notable_labs": ["NTU Robotic Research Centre"], "notable_researchers": ["Pham Quang Cuong"]},
    "I185261750": {"notable_labs": ["Toronto Robotics Institute / Vector"], "notable_researchers": ["Florian Shkurti", "Animesh Garg"]},
    "I16733864": {"notable_labs": ["NTU Taiwan Robot Lab"], "notable_researchers": ["Li-Chen Fu"]},
}

# Expanded curated landmark timeline (2002-2026, 30+ seminal works)
CURATED_LANDMARK_PAPERS: list[dict[str, Any]] = [
    {"id": "curated-kajita-preview-2003", "title": "Biped Walking Pattern Generation by using Preview Control of Zero-Moment Point", "year": 2003, "published_date": "2003-09-14", "citations": 2800, "url": "https://doi.org/10.1109/ROBOT.2003.1241826", "doi": "10.1109/ROBOT.2003.1241826", "arxiv_id": None, "category": "humanoid_wbc_teleop", "venue": "ICRA", "authors": ["Shuuji Kajita", "Fumio Kanehiro", "Kenji Kaneko", "Kazuhito Yokoi", "Hirohisa Hirukawa"], "institution_ids": ["I203770922"], "country_codes": ["JP"], "source": "curated_landmark"},
    {"id": "curated-honda-asimo-2002", "title": "Development of ASIMO: A New Humanoid Robot", "year": 2002, "published_date": "2002-10-01", "citations": 1500, "url": "https://global.honda/en/tech/ASIMO/", "doi": None, "arxiv_id": None, "category": "humanoid_general", "venue": "IROS / Honda", "authors": ["Yoshiaki Sakagami", "Ryujin Watanabe", "Chiaki Aoyama", "Shinichi Matsunaga"], "institution_ids": [], "country_codes": ["JP"], "source": "curated_landmark"},
    {"id": "curated-pratt-capture-point-2006", "title": "Capture Point: A Step toward Humanoid Push Recovery", "year": 2006, "published_date": "2006-12-01", "citations": 1650, "url": "https://doi.org/10.1109/ICHR.2006.321385", "doi": "10.1109/ICHR.2006.321385", "arxiv_id": None, "category": "humanoid_wbc_teleop", "venue": "IEEE-RAS Humanoids", "authors": ["Jerry Pratt", "John Carff", "Sergey Drakunov", "Ambarish Goswami"], "institution_ids": [], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-kuindersma-atlas-2016", "title": "Optimization-based locomotion planning, estimation, and control design for the Atlas humanoid robot", "year": 2016, "published_date": "2016-01-01", "citations": 1150, "url": "https://doi.org/10.1007/s10514-015-9479-3", "doi": "10.1007/s10514-015-9479-3", "arxiv_id": None, "category": "humanoid_wbc_teleop", "venue": "Autonomous Robots", "authors": ["Scott Kuindersma", "Robin Deits", "Maurice Fallon", "Andrés Valenzuela", "Hongkai Dai", "Russ Tedrake"], "institution_ids": ["I63966007"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-drc-hubo-2016", "title": "Team KAIST's Approach to the DARPA Robotics Challenge Finals", "year": 2016, "published_date": "2016-05-01", "citations": 320, "url": "https://doi.org/10.1002/rob.21656", "doi": "10.1002/rob.21656", "arxiv_id": None, "category": "humanoid_general", "venue": "Journal of Field Robotics", "authors": ["Jun-Ho Oh", "Tae-Jin Lim", "Inhyeok Kim", "Jeongsoo Lee"], "institution_ids": ["I157485424"], "country_codes": ["KR"], "source": "curated_landmark"},
    {"id": "curated-mit-cheetah-mpc-2018", "title": "Dynamic Locomotion in the MIT Cheetah 3 Through Convex Model-Predictive Control", "year": 2018, "published_date": "2018-10-01", "citations": 1400, "url": "https://doi.org/10.1109/IROS.2018.8594448", "doi": "10.1109/IROS.2018.8594448", "arxiv_id": None, "category": "quadruped_qdd_mpc", "venue": "IROS", "authors": ["Jared Di Carlo", "Patrick M. Wensing", "Benjamin Katz", "Gerardo Bledt", "Sangbae Kim"], "institution_ids": ["I63966007"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-mini-cheetah-2019", "title": "Mini Cheetah: A Platform for Pushing the Limits of Dynamic Quadruped Control", "year": 2019, "published_date": "2019-05-01", "citations": 950, "url": "https://doi.org/10.1109/ICRA.2019.8793865", "doi": "10.1109/ICRA.2019.8793865", "arxiv_id": None, "category": "quadruped_qdd_mpc", "venue": "ICRA", "authors": ["Benjamin Katz", "Jared Di Carlo", "Sangbae Kim"], "institution_ids": ["I63966007"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-eth-anymal-rl-2019", "title": "Learning agile and dynamic motor skills for legged robots", "year": 2019, "published_date": "2019-01-16", "citations": 1800, "url": "https://doi.org/10.1126/scirobotics.aau5872", "doi": "10.1126/scirobotics.aau5872", "arxiv_id": "1901.08652", "category": "bipedal_rl_locomotion", "venue": "Science Robotics", "authors": ["Jemin Hwangbo", "Joonho Lee", "Alexey Dosovitskiy", "Dario Bellicoso", "Vassilios Tsounis", "Vladlen Koltun", "Marco Hutter"], "institution_ids": ["I35440088", "I157485424"], "country_codes": ["CH", "KR"], "source": "curated_landmark"},
    {"id": "curated-openai-rubik-2019", "title": "Solving Rubik's Cube with a Robot Hand", "year": 2019, "published_date": "2019-10-16", "citations": 1350, "url": "https://arxiv.org/abs/1910.07113", "doi": None, "arxiv_id": "1910.07113", "category": "dexterous_manipulation", "venue": "arXiv", "authors": ["OpenAI", "Ilge Akkaya", "Marcin Andrychowicz", "Maciek Chociej", "Mateusz Litwin"], "institution_ids": [], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-cassie-rl-2021", "title": "Reinforcement Learning for Robust Parameterized Locomotion Control of Bipedal Robots", "year": 2021, "published_date": "2021-05-01", "citations": 420, "url": "https://arxiv.org/abs/2103.14295", "doi": None, "arxiv_id": "2103.14295", "category": "bipedal_rl_locomotion", "venue": "ICRA", "authors": ["Zhongyu Li", "Xuxin Cheng", "Xue Bin Peng", "Pieter Abbeel", "Sergey Levine", "Glen Berseth", "Koushil Sreenath"], "institution_ids": ["I95457486"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-rudin-walk-minutes-2022", "title": "Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning", "year": 2022, "published_date": "2022-01-01", "citations": 820, "url": "https://arxiv.org/abs/2109.11978", "doi": None, "arxiv_id": "2109.11978", "category": "bipedal_rl_locomotion", "venue": "CoRL", "authors": ["Nikita Rudin", "David Hoeller", "Philipp Reist", "Marco Hutter"], "institution_ids": ["I35440088"], "country_codes": ["CH"], "source": "curated_landmark"},
    {"id": "curated-rt1-2022", "title": "RT-1: Robotics Transformer for Real-World Control at Scale", "year": 2022, "published_date": "2022-12-13", "citations": 1250, "url": "https://arxiv.org/abs/2212.06817", "doi": None, "arxiv_id": "2212.06817", "category": "vla_embodied_ai", "venue": "RSS", "authors": ["Anthony Brohan", "Noah Brown", "Justice Carbajal", "Yevgen Chebotar", "Sergey Levine"], "institution_ids": ["I1291425158"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-rt2-2023", "title": "RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control", "year": 2023, "published_date": "2023-07-28", "citations": 1400, "url": "https://arxiv.org/abs/2307.15818", "doi": None, "arxiv_id": "2307.15818", "category": "vla_embodied_ai", "venue": "CoRL", "authors": ["Anthony Brohan", "Noah Brown", "Justice Carbajal", "Yevgen Chebotar", "Chelsea Finn", "Karol Hausman"], "institution_ids": ["I1291425158", "I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-diffusion-policy-2023", "title": "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion", "year": 2023, "published_date": "2023-03-07", "citations": 1650, "url": "https://arxiv.org/abs/2303.04137", "doi": None, "arxiv_id": "2303.04137", "category": "vla_embodied_ai", "venue": "RSS / IJRR", "authors": ["Cheng Chi", "Siyuan Feng", "Yilun Du", "Zhenjia Xu", "Eric Cousineau", "Benjamin Burchfiel", "Shuran Song"], "institution_ids": ["I78577930", "I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-act-aloha-2023", "title": "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware", "year": 2023, "published_date": "2023-04-26", "citations": 920, "url": "https://arxiv.org/abs/2304.13705", "doi": None, "arxiv_id": "2304.13705", "category": "humanoid_wbc_teleop", "venue": "RSS", "authors": ["Tony Z. Zhao", "Vikash Kumar", "Sergey Levine", "Chelsea Finn"], "institution_ids": ["I97018004", "I95457486"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-mobile-aloha-2024", "title": "Mobile ALOHA: Learning Bimanual Mobile Manipulation with Low-Cost Whole-Body Teleoperation", "year": 2024, "published_date": "2024-01-04", "citations": 520, "url": "https://arxiv.org/abs/2401.02117", "doi": None, "arxiv_id": "2401.02117", "category": "humanoid_wbc_teleop", "venue": "CoRL", "authors": ["Zipeng Fu", "Tony Z. Zhao", "Chelsea Finn"], "institution_ids": ["I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-kaist-hound-2023", "title": "HOUND: A High-Speed Quadruped Robot with Mixed-Integer Actuator Optimization", "year": 2023, "published_date": "2023-12-01", "citations": 50, "url": "https://arxiv.org/abs/2312.16368", "doi": None, "arxiv_id": "2312.16368", "category": "quadruped_qdd_mpc", "venue": "arXiv", "authors": ["Young-Ha Shin", "Seungwoo Hong", "Sangwoo Woo", "Hae-Won Park"], "institution_ids": ["I157485424"], "country_codes": ["KR"], "source": "curated_landmark"},
    {"id": "curated-oxe-2023", "title": "Open X-Embodiment: Robotic Learning Datasets and RT-X Models", "year": 2023, "published_date": "2023-10-13", "citations": 1200, "url": "https://arxiv.org/abs/2310.08864", "doi": None, "arxiv_id": "2310.08864", "category": "vla_embodied_ai", "venue": "ICRA", "authors": ["Open X-Embodiment Collaboration"], "institution_ids": ["I1291425158", "I97018004", "I95457486", "I74973139"], "country_codes": ["US", "GB", "DE", "JP", "KR"], "source": "curated_landmark"},
    {"id": "curated-exbody-2024", "title": "Expressive Whole-Body Control for Humanoid Robots", "year": 2024, "published_date": "2024-02-26", "citations": 175, "url": "https://arxiv.org/abs/2402.16796", "doi": None, "arxiv_id": "2402.16796", "category": "humanoid_wbc_teleop", "venue": "RSS", "authors": ["Xuxin Cheng", "Yandong Ji", "Junming Chen", "Ruihan Yang", "Ge Yang", "Xiaolong Wang"], "institution_ids": ["I36258959"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-openvla-2024", "title": "OpenVLA: An Open-Source Vision-Language-Action Model", "year": 2024, "published_date": "2024-06-13", "citations": 650, "url": "https://arxiv.org/abs/2406.09246", "doi": None, "arxiv_id": "2406.09246", "category": "vla_embodied_ai", "venue": "CoRL", "authors": ["Moo Jin Kim", "Karl Pertsch", "Siddharth Karamcheti", "Ted Xiao", "Chelsea Finn", "Sergey Levine"], "institution_ids": ["I97018004", "I95457486"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-pi0-2024", "title": "pi0: A Vision-Language-Action Flow Model for General Robot Control", "year": 2024, "published_date": "2024-10-31", "citations": 450, "url": "https://arxiv.org/abs/2410.24164", "doi": None, "arxiv_id": "2410.24164", "category": "vla_embodied_ai", "venue": "RSS", "authors": ["Kevin Black", "Noah Brown", "Danny Driess", "Chelsea Finn", "Sergey Levine"], "institution_ids": ["I95457486", "I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-humanplus-2024", "title": "HumanPlus: Humanoid Shadowing and Imitation from Humans", "year": 2024, "published_date": "2024-06-14", "citations": 180, "url": "https://arxiv.org/abs/2406.10454", "doi": None, "arxiv_id": "2406.10454", "category": "humanoid_wbc_teleop", "venue": "CoRL", "authors": ["Zipeng Fu", "Qingqing Zhao", "Qi Wu", "Gordon Wetzstein", "Chelsea Finn"], "institution_ids": ["I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-omnih2o-2024", "title": "OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning", "year": 2024, "published_date": "2024-06-13", "citations": 160, "url": "https://arxiv.org/abs/2406.08858", "doi": None, "arxiv_id": "2406.08858", "category": "humanoid_wbc_teleop", "venue": "CoRL", "authors": ["Tairan He", "Zhengyi Luo", "Xuewen He", "Wenli Xiao", "Weinan Zhang", "Guanya Shi"], "institution_ids": ["I74973139", "I183067930"], "country_codes": ["US", "CN"], "source": "curated_landmark"},
    {"id": "curated-rdt1b-2024", "title": "RDT-1B: a Diffusion Foundation Model for Bimanual Manipulation", "year": 2024, "published_date": "2024-10-10", "citations": 220, "url": "https://arxiv.org/abs/2410.07864", "doi": None, "arxiv_id": "2410.07864", "category": "vla_embodied_ai", "venue": "ICLR", "authors": ["Songming Liu", "Lingxuan Wu", "Bangguo Li", "Hengkai Tan", "Huayu Chen", "Jun Zhu"], "institution_ids": ["I99065089"], "country_codes": ["CN"], "source": "curated_landmark"},
    {"id": "curated-cosmos-2025", "title": "Cosmos World Foundation Model Platform for Physical AI", "year": 2025, "published_date": "2025-01-07", "citations": 180, "url": "https://arxiv.org/abs/2501.03575", "doi": None, "arxiv_id": "2501.03575", "category": "vla_embodied_ai", "venue": "NVIDIA", "authors": ["NVIDIA", "Niket Agarwal", "Arslan Ali", "Maciej Bala", "Ming-Yu Liu"], "institution_ids": ["I1304085615"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-asap-2025", "title": "ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills", "year": 2025, "published_date": "2025-02-03", "citations": 90, "url": "https://arxiv.org/abs/2502.01143", "doi": None, "arxiv_id": "2502.01143", "category": "humanoid_wbc_teleop", "venue": "RSS", "authors": ["Tairan He", "Jiawei Gao", "Wenli Xiao", "Yuanhang Zhang", "Linxi Fan", "Yuke Zhu", "Guanya Shi"], "institution_ids": ["I74973139"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-agibot-world-2025", "title": "AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems", "year": 2025, "published_date": "2025-03-09", "citations": 70, "url": "https://arxiv.org/abs/2503.06669", "doi": None, "arxiv_id": "2503.06669", "category": "vla_embodied_ai", "venue": "IROS", "authors": ["AgiBot World Contributors", "Hongyang Li"], "institution_ids": ["I183067930"], "country_codes": ["CN"], "source": "curated_landmark"},
    {"id": "curated-gr00t-n1-2025", "title": "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots", "year": 2025, "published_date": "2025-03-18", "citations": 110, "url": "https://arxiv.org/abs/2503.14734", "doi": None, "arxiv_id": "2503.14734", "category": "vla_embodied_ai", "venue": "NVIDIA GEAR", "authors": ["NVIDIA GEAR Team", "Linxi Fan", "Yuke Zhu"], "institution_ids": ["I1304085615"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-pi05-2025", "title": "pi0.5: a Vision-Language-Action Model with Open-World Generalization", "year": 2025, "published_date": "2025-04-22", "citations": 65, "url": "https://arxiv.org/abs/2504.16054", "doi": None, "arxiv_id": "2504.16054", "category": "vla_embodied_ai", "venue": "Physical Intelligence", "authors": ["Physical Intelligence Team", "Chelsea Finn", "Sergey Levine"], "institution_ids": ["I95457486", "I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-helix-2025", "title": "Helix: A Vision-Language-Action Model for Generalist Humanoid Control", "year": 2025, "published_date": "2025-02-20", "citations": 45, "url": "https://www.figure.ai/news/helix", "doi": None, "arxiv_id": None, "category": "vla_embodied_ai", "venue": "Figure AI", "authors": ["Figure AI Team"], "institution_ids": [], "country_codes": ["US"], "source": "curated_landmark"},
    {"id": "curated-twist-2025", "title": "TWIST: Teleoperated Whole-Body Imitation System", "year": 2025, "published_date": "2025-05-05", "citations": 30, "url": "https://arxiv.org/abs/2505.02833", "doi": None, "arxiv_id": "2505.02833", "category": "humanoid_wbc_teleop", "venue": "arXiv", "authors": ["Yanjie Ze", "Zixuan Chen", "João Pedro Araújo", "Zi-ang Cao", "Xue Bin Peng", "Jiajun Wu", "C. Karen Liu"], "institution_ids": ["I97018004"], "country_codes": ["US"], "source": "curated_landmark"},
]


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data: Any, compact: bool = False) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if compact:
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    else:
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def short_id(openalex_url: str | None) -> str | None:
    if not openalex_url:
        return None
    return openalex_url.rstrip("/").split("/")[-1]


def norm_title(t: str) -> str:
    return re.sub(r"\W+", " ", t.lower()).strip()


def strip_arxiv_ver(aid: str) -> str:
    return re.sub(r"v\d+$", "", aid.strip())


def parse_country_group_by(path: Path) -> dict[str, int]:
    if not path.exists():
        return {}
    data = load_json(path)
    out: dict[str, int] = {}
    for row in data.get("group_by", []):
        raw_key = row.get("key") or ""
        cc = raw_key.rstrip("/").split("/")[-1].upper()
        if len(cc) == 2 and cc.isalpha():
            out[cc] = int(row.get("count", 0))
    return out


def parse_inst_group_by(path: Path) -> dict[str, int]:
    if not path.exists():
        return {}
    data = load_json(path)
    out: dict[str, int] = {}
    for row in data.get("group_by", []):
        iid = short_id(row.get("key"))
        if iid and iid.startswith("I"):
            out[iid] = int(row.get("count", 0))
    return out


def parse_year_group_by(path: Path) -> dict[int, int]:
    if not path.exists():
        return {}
    data = load_json(path)
    out: dict[int, int] = {}
    for row in data.get("group_by", []):
        k = str(row.get("key") or "").strip()
        if k.isdigit():
            out[int(k)] = int(row.get("count", 0))
    return out


def build_trends() -> dict[str, Any]:
    hum = parse_year_group_by(RAW_DIR / "openalex_trend_humanoid.json")
    loco = parse_year_group_by(RAW_DIR / "openalex_trend_locomotion.json")
    manip = parse_year_group_by(RAW_DIR / "openalex_trend_manipulation.json")
    vla = parse_year_group_by(RAW_DIR / "openalex_trend_vla.json")
    rob = parse_year_group_by(RAW_DIR / "openalex_trend_robotics.json")
    years = sorted(set(hum) | set(loco) | set(manip) | set(vla) | set(rob) | set(range(2010, 2027)))
    yearly = [
        {
            "year": y,
            "humanoid": hum.get(y, 0),
            "locomotion": loco.get(y, 0),
            "manipulation": manip.get(y, 0),
            "vla": vla.get(y, 0),
            "robotics": rob.get(y, 0),
        }
        for y in years
        if 2010 <= y <= 2026
    ]
    payload = {
        "as_of_date": "2026-12-30",
        "source": "OpenAlex strict title/abstract & curated topic aggregations (2010-2026)",
        "methodology": {
            "provider": "OpenAlex (CC0)",
            "counting_rule": "Full counting per participating country/institution for multi-author works; country and institution totals are not mutually exclusive.",
            "tracks": {
                "humanoid": {
                    "label": "Humanoid Robot (Strict)",
                    "scope": "Title & Abstract exact phrase (excludes passing full-text mentions)",
                    "query": 'title_and_abstract.search:"humanoid robot"',
                    "country_window": "2020-2026",
                },
                "vla": {
                    "label": "Vision-Language-Action (VLA)",
                    "scope": "Title & Abstract exact phrase",
                    "query": 'title_and_abstract.search:"vision-language-action"',
                    "country_window": "2020-2026",
                },
                "locomotion": {
                    "label": "Robotic Locomotion & Control",
                    "scope": "OpenAlex curated Topic T10879 (bipedal, quadruped & legged control)",
                    "query": "topics.id:T10879",
                    "country_window": "2020-2026",
                },
                "manipulation": {
                    "label": "Robot Manipulation & Learning",
                    "scope": "OpenAlex curated Topic T10653 (grasping, hands & manipulation)",
                    "query": "topics.id:T10653",
                    "country_window": "2020-2026",
                },
                "robotics": {
                    "label": "General Robotics (Benchmark)",
                    "scope": "Title & Abstract keyword 'robotics' (broad discipline benchmark)",
                    "query": "title_and_abstract.search:robotics",
                    "country_window": "2020-2026",
                },
            },
        },
        "totals": {
            "humanoid": sum(r["humanoid"] for r in yearly),
            "locomotion": sum(r["locomotion"] for r in yearly),
            "manipulation": sum(r["manipulation"] for r in yearly),
            "vla": sum(r["vla"] for r in yearly),
            "robotics": sum(r["robotics"] for r in yearly),
        },
        "yearly": yearly,
    }
    save_json(DATA_DIR / "trends.json", payload)
    return payload


def build_institutions() -> tuple[list[dict[str, Any]], set[str]]:
    humanoid_counts = parse_inst_group_by(RAW_DIR / "openalex_humanoid_top_institutions.json")
    loco_counts = parse_inst_group_by(RAW_DIR / "openalex_locomotion_top_institutions.json")
    manip_counts = parse_inst_group_by(RAW_DIR / "openalex_manipulation_top_institutions.json")
    vla_counts = parse_inst_group_by(RAW_DIR / "openalex_vla_top_institutions.json")
    rob_counts = parse_inst_group_by(RAW_DIR / "openalex_robotics_top_institutions.json")

    institutions: list[dict[str, Any]] = []
    seen_ids: set[str] = set()

    batch_files = sorted(
        RAW_DIR.glob("openalex_institutions_batch*.json"),
        key=lambda p: int(re.search(r"batch(\d+)", p.name).group(1)) if re.search(r"batch(\d+)", p.name) else 999,
    )
    for p in batch_files:
        batch = load_json(p)
        for inst in batch.get("results", []):
            iid = short_id(inst.get("id"))
            if not iid or iid in seen_ids:
                continue
            geo = inst.get("geo") or {}
            lat = geo.get("latitude")
            lng = geo.get("longitude")
            if lat is None or lng is None:
                continue
            cc = (inst.get("country_code") or geo.get("country_code") or "").upper()
            if len(cc) != 2:
                continue
            curated = CURATED_LABS.get(iid, {})
            institutions.append({
                "openalex_id": iid,
                "ror": inst.get("ror"),
                "name": inst.get("display_name"),
                "country_code": cc,
                "city": geo.get("city") or geo.get("region") or "",
                "country_name": geo.get("country") or "",
                "lat": round(float(lat), 5),
                "lng": round(float(lng), 5),
                "type": inst.get("type") or "education",
                "humanoid_works_2020_2026": humanoid_counts.get(iid, 0),
                "locomotion_works_2020_2026": loco_counts.get(iid, 0),
                "manipulation_works_2020_2026": manip_counts.get(iid, 0),
                "vla_works_2020_2026": vla_counts.get(iid, 0),
                "robotics_works_2020_2026": rob_counts.get(iid, 0),
                "total_works_count": int(inst.get("works_count") or 0),
                "total_cited_by_count": int(inst.get("cited_by_count") or 0),
                "notable_labs": curated.get("notable_labs", []),
                "notable_researchers": curated.get("notable_researchers", []),
                "homepage_url": inst.get("homepage_url"),
            })
            seen_ids.add(iid)

    institutions.sort(
        key=lambda x: (
            x["humanoid_works_2020_2026"],
            x["locomotion_works_2020_2026"] + x["manipulation_works_2020_2026"],
            x["total_cited_by_count"],
        ),
        reverse=True,
    )
    save_json(DATA_DIR / "institutions.json", institutions, compact=True)
    return institutions, seen_ids


def normalize_venue_and_group(raw_venue: str | None, source: str) -> tuple[str | None, str]:
    v = (raw_venue or "").strip()
    vl = v.lower()
    if not v:
        if source == "arxiv":
            return "arXiv cs.RO", "arXiv Preprint"
        return None, "Other Peer-Reviewed"
    if "humanoid robots" in vl or "ieee-ras humanoids" in vl or re.search(r"\bhumanoids\b", vl):
        return "IEEE-RAS Humanoids", "IEEE-RAS Humanoids"
    if "international conference on robotics and automation" in vl or re.search(r"\bicra\b", vl):
        return "IEEE ICRA", "IEEE ICRA"
    if "intelligent robots and systems" in vl or re.search(r"\biros\b", vl):
        return "IEEE/RSJ IROS", "IEEE/RSJ IROS"
    if "transactions on robotics" in vl or "t-ro" in vl:
        return "IEEE T-RO", "IEEE T-RO"
    if "robotics and automation letters" in vl or "ra-l" in vl:
        return "IEEE RA-L", "IEEE RA-L"
    if "computer vision and pattern recognition" in vl or re.search(r"\bcvpr\b", vl):
        return "IEEE/CVF CVPR", "IEEE Other"
    if "international conference on computer vision" in vl or re.search(r"\biccv\b", vl):
        return "IEEE/CVF ICCV", "IEEE Other"
    if "pattern analysis and machine intelligence" in vl or "tpami" in vl:
        return "IEEE TPAMI", "IEEE Other"
    if "ieee access" in vl:
        return "IEEE Access", "IEEE Other"
    if "ieee" in vl:
        short = re.sub(r"\s*/\s*Proceedings.*", "", v).replace("Proceedings - ", "").strip()
        return (short[:48] if len(short) > 48 else short), "IEEE Other"
    if "science robotics" in vl:
        return "Science Robotics", "Science Robotics"
    if "international journal of robotics research" in vl or re.search(r"\bijrr\b", vl):
        return "IJRR", "IJRR"
    if "robotics: science and systems" in vl or re.search(r"\brss\b", vl):
        return "RSS", "RSS"
    if "conference on robot learning" in vl or re.search(r"\bcorl\b", vl):
        return "CoRL", "CoRL"
    if "neural information processing systems" in vl or "neurips" in vl:
        return "NeurIPS", "AI Top (NeurIPS/ICLR/ICML)"
    if "learning representations" in vl or re.search(r"\biclr\b", vl):
        return "ICLR", "AI Top (NeurIPS/ICLR/ICML)"
    if "international conference on machine learning" in vl or re.search(r"\bicml\b", vl):
        return "ICML", "AI Top (NeurIPS/ICLR/ICML)"
    if "nature" in vl:
        return v[:40], "Nature Portfolio"
    if "arxiv" in vl or source == "arxiv":
        return "arXiv cs.RO", "arXiv Preprint"
    return (v[:48] if len(v) > 48 else v), "Other Peer-Reviewed"


def infer_venue_from_arxiv_meta(comment: str, journal_ref: str) -> str | None:
    blob = f"{journal_ref or ''} {comment or ''}"
    if not blob.strip():
        return None
    patterns = [
        (r"humanoids\s*(?:20\d{2})?|ieee-ras\s+humanoids", "IEEE-RAS Humanoids"),
        (r"\bicra\s*(?:20\d{2})?\b", "IEEE ICRA"),
        (r"\biros\s*(?:20\d{2})?\b", "IEEE/RSJ IROS"),
        (r"\bra-l\b|robotics\s+and\s+automation\s+letters", "IEEE RA-L"),
        (r"\bt-ro\b|transactions\s+on\s+robotics", "IEEE T-RO"),
        (r"science\s+robotics", "Science Robotics"),
        (r"\bijrr\b|international\s+journal\s+of\s+robotics\s+research", "IJRR"),
        (r"\bcorl\s*(?:20\d{2})?\b|conference\s+on\s+robot\s+learning", "CoRL"),
        (r"\brss\s*(?:20\d{2})?\b|robotics:\s*science\s+and\s+systems", "RSS"),
        (r"\bcvpr\s*(?:20\d{2})?\b", "IEEE/CVF CVPR"),
        (r"\biccv\s*(?:20\d{2})?\b", "IEEE/CVF ICCV"),
        (r"\bneurips\s*(?:20\d{2})?\b", "NeurIPS"),
        (r"\biclr\s*(?:20\d{2})?\b", "ICLR"),
        (r"\bicml\s*(?:20\d{2})?\b", "ICML"),
    ]
    if journal_ref and journal_ref.strip():
        for pat, label in patterns:
            if re.search(pat, journal_ref, re.IGNORECASE):
                return label
    if re.search(r"accept|publish|appear|camera[\s-]*ready|final\s+version|proceedings", comment or "", re.IGNORECASE):
        for pat, label in patterns:
            if re.search(pat, comment or "", re.IGNORECASE):
                return label
    return None


def infer_title_category(title: str, default_cat: str) -> str:
    tl = title.lower()
    if any(k in tl for k in ("vision-language-action", "vla", "foundation model", "rt-2", "embodied ai")):
        return "vla_embodied_ai"
    if any(k in tl for k in ("dexterous", "in-hand", "tactile", "grasp", "manipulation", "bimanual")):
        return "dexterous_manipulation"
    if any(k in tl for k in ("bipedal", "locomotion", "walking", "running", "gait", "quadruped", "mpc", "push recovery")):
        return "bipedal_rl_locomotion"
    if any(k in tl for k in ("teleoperat", "retarget", "whole-body")):
        return "humanoid_wbc_teleop"
    if "safety" in tl or "hri" in tl:
        return "safety_hri"
    return default_cat


def infer_oa_category(fname: str) -> str:
    n = fname.lower()
    if "venue_" in n:
        return "humanoid_general"
    if "bipedal" in n or "sim2real" in n:
        return "bipedal_rl_locomotion"
    if "vla" in n or "world_model" in n:
        return "vla_embodied_ai"
    if "wbc" in n or "teleop" in n:
        return "humanoid_wbc_teleop"
    if "dexterous" in n:
        return "dexterous_manipulation"
    if "qdd" in n:
        return "quadruped_qdd_mpc"
    if "safety" in n:
        return "safety_hri"
    return "humanoid_general"


def infer_arxiv_category(fname: str) -> str:
    n = fname.lower()
    if "bipedal" in n or "quadruped" in n or "sim2real" in n:
        return "bipedal_rl_locomotion"
    if "vla" in n or "embodied" in n:
        return "vla_embodied_ai"
    if "dexterous" in n or "tactile" in n:
        return "dexterous_manipulation"
    if "wbc" in n or "teleop" in n:
        return "humanoid_wbc_teleop"
    return "humanoid_arxiv_recent"


def load_arxiv_enrichment() -> dict[str, dict[str, Any]]:
    enrich_map: dict[str, dict[str, Any]] = {}
    for ep in sorted(RAW_DIR.glob("openalex_arxiv_enrich_batch*.json")):
        try:
            payload = load_json(ep)
        except Exception:
            continue
        for w in payload.get("results", []):
            doi = (w.get("doi") or "").lower()
            m = re.search(r"arxiv\.(\d{4}\.\d{4,5})", doi)
            if not m:
                continue
            aid_base = m.group(1)
            inst_ids: list[str] = []
            country_codes: list[str] = []
            for auth in w.get("authorships", []):
                for inst in auth.get("institutions", []):
                    iid = short_id(inst.get("id"))
                    if iid and iid not in inst_ids:
                        inst_ids.append(iid)
                    cc = (inst.get("country_code") or "").upper()
                    if len(cc) == 2 and cc not in country_codes:
                        country_codes.append(cc)
                for cc_raw in auth.get("countries", []):
                    cc = (cc_raw or "").upper()
                    if len(cc) == 2 and cc not in country_codes:
                        country_codes.append(cc)
            cites = w.get("cited_by_count")
            enrich_map[aid_base] = {
                "institution_ids": inst_ids,
                "country_codes": country_codes,
                "citations": int(cites) if isinstance(cites, int) else None,
            }
    return enrich_map


def build_papers(known_inst_ids: set[str]) -> list[dict[str, Any]]:
    papers: list[dict[str, Any]] = []
    seen_urls: set[str] = set()
    seen_titles: set[str] = set()
    seen_dois: set[str] = set()
    seen_arxiv: set[str] = set()
    paper_by_title: dict[str, dict[str, Any]] = {}
    paper_by_doi: dict[str, dict[str, Any]] = {}
    arxiv_enrich = load_arxiv_enrichment()

    # 1) Curated landmarks first
    for p in CURATED_LANDMARK_PAPERS:
        p = dict(p)
        tn = norm_title(p["title"])
        seen_titles.add(tn)
        seen_urls.add(p["url"])
        if p.get("doi"):
            dk = str(p["doi"]).replace("https://doi.org/", "").lower().strip()
            seen_dois.add(dk)
            paper_by_doi[dk] = p
        if p.get("arxiv_id"):
            seen_arxiv.add(strip_arxiv_ver(p["arxiv_id"]))
        clean_v, v_grp = normalize_venue_and_group(p.get("venue"), "curated_landmark")
        p["venue"] = clean_v or p.get("venue")
        p["venue_group"] = v_grp
        paper_by_title[tn] = p
        papers.append(p)

    # 2) All OpenAlex paper harvest files
    oa_files = sorted(
        p for p in RAW_DIR.glob("openalex_*.json")
        if "by_country" not in p.name
        and "top_institutions" not in p.name
        and "institutions_batch" not in p.name
        and "trend_" not in p.name
        and "arxiv_enrich" not in p.name
    )
    for fpath in oa_files:
        payload = load_json(fpath)
        base_category = infer_oa_category(fpath.name)
        is_venue_file = "venue_" in fpath.name or "expanded" in fpath.name
        for w in payload.get("results", []):
            wid = short_id(w.get("id"))
            title = re.sub(r"\s+", " ", (w.get("display_name") or "").strip())
            if not title or len(title) < 6:
                continue
            tn = norm_title(title)
            if tn in seen_titles:
                continue
            doi = w.get("doi")
            oa_url = (w.get("open_access") or {}).get("oa_url")
            loc = w.get("primary_location") or {}
            loc_url = loc.get("landing_page_url")
            raw_venue = ((loc.get("source") or {}).get("display_name") or "").strip() or None
            if is_venue_file and not raw_venue:
                if "humanoids" in fpath.name:
                    raw_venue = "IEEE-RAS Humanoids"
                elif "tro" in fpath.name:
                    raw_venue = "IEEE T-RO"
                elif "ral" in fpath.name:
                    raw_venue = "IEEE RA-L"
                elif "icra" in fpath.name:
                    raw_venue = "IEEE ICRA"
                elif "iros" in fpath.name:
                    raw_venue = "IEEE/RSJ IROS"
                elif "science_robotics" in fpath.name:
                    raw_venue = "Science Robotics"
                elif "ijrr" in fpath.name:
                    raw_venue = "IJRR"
            venue, venue_group = normalize_venue_and_group(raw_venue, "openalex")
            category = infer_title_category(title, base_category) if is_venue_file else base_category
            url = doi or oa_url or loc_url or f"https://openalex.org/{wid}"
            if url in seen_urls:
                continue

            authors: list[str] = []
            inst_ids: list[str] = []
            country_codes: list[str] = []
            for auth in w.get("authorships", []):
                aname = ((auth.get("author") or {}).get("display_name") or "").strip()
                if aname and len(authors) < 8:
                    authors.append(aname)
                for inst in auth.get("institutions", []):
                    iid = short_id(inst.get("id"))
                    if iid and iid not in inst_ids:
                        inst_ids.append(iid)
                    cc = (inst.get("country_code") or "").upper()
                    if len(cc) == 2 and cc not in country_codes:
                        country_codes.append(cc)
                for cc_raw in auth.get("countries", []):
                    cc = (cc_raw or "").upper()
                    if len(cc) == 2 and cc not in country_codes:
                        country_codes.append(cc)

            clean_doi = doi.replace("https://doi.org/", "").strip() if doi else None
            seen_titles.add(tn)
            seen_urls.add(url)
            rec = {
                "id": f"openalex-{wid}",
                "title": title,
                "year": w.get("publication_year"),
                "published_date": w.get("publication_date"),
                "citations": int(w.get("cited_by_count") or 0),
                "url": url,
                "doi": clean_doi,
                "arxiv_id": None,
                "category": category,
                "venue": venue,
                "venue_group": venue_group,
                "authors": authors,
                "institution_ids": [i for i in inst_ids if i in known_inst_ids][:8],
                "country_codes": country_codes[:8],
                "source": "openalex",
            }
            paper_by_title[tn] = rec
            if clean_doi:
                dk = clean_doi.lower()
                seen_dois.add(dk)
                paper_by_doi[dk] = rec
            papers.append(rec)

    # 2b) OpenReview accepted conference/workshop harvest files
    for fpath in sorted(RAW_DIR.glob("openreview_*.json")):
        payload = load_json(fpath)
        for p in payload.get("papers", []):
            title = re.sub(r"\s+", " ", html.unescape(p.get("title") or "")).strip()
            fid = (p.get("id") or "").strip()
            if not title or not fid or len(title) < 8:
                continue
            tn = norm_title(title)
            raw_venue = html.unescape(p.get("venue") or "").strip()
            venue, venue_group = normalize_venue_and_group(raw_venue, "openreview")
            # Preserve Oral/Spotlight/Poster tags when normalized venue is short
            if any(tag in raw_venue.lower() for tag in ("oral", "spotlight", "best paper")) and venue:
                tag_m = re.search(r"\b(oral|spotlight|best paper)\b", raw_venue, re.IGNORECASE)
                if tag_m and tag_m.group(1).lower() not in venue.lower():
                    venue = f"{venue} ({tag_m.group(1).title()})"
            if tn in seen_titles:
                existing = paper_by_title.get(tn)
                if existing and (existing.get("venue_group") in (None, "arXiv Preprint", "Other Peer-Reviewed")):
                    if venue_group not in ("arXiv Preprint", "Other Peer-Reviewed"):
                        existing["venue"] = venue
                        existing["venue_group"] = venue_group
                continue
            url = p.get("url") or f"https://openreview.net/forum?id={fid}"
            if url in seen_urls:
                continue
            seen_titles.add(tn)
            seen_urls.add(url)
            rec = {
                "id": f"openreview-{fid}",
                "title": title,
                "year": p.get("year"),
                "published_date": p.get("published_date"),
                "citations": None,
                "url": url,
                "doi": None,
                "arxiv_id": None,
                "category": infer_title_category(title, "humanoid_general"),
                "venue": venue or raw_venue[:48],
                "venue_group": venue_group,
                "authors": (p.get("authors") or [])[:8],
                "institution_ids": [],
                "country_codes": [],
                "source": "openreview",
            }
            paper_by_title[tn] = rec
            papers.append(rec)

    # 2c) Crossref peer-reviewed journals & conference proceedings
    for fpath in sorted(RAW_DIR.glob("crossref_*.json")):
        payload = load_json(fpath)
        for p in payload.get("papers", []):
            title = re.sub(r"\s+", " ", html.unescape(p.get("title") or "")).strip()
            doi = (p.get("doi") or "").strip()
            if not title or not doi or len(title) < 8:
                continue
            tn = norm_title(title)
            dk = doi.lower()
            cites = p.get("citations") if isinstance(p.get("citations"), int) else 0
            venue, venue_group = normalize_venue_and_group(html.unescape(p.get("venue") or ""), "crossref")
            if tn in seen_titles or dk in seen_dois:
                existing = paper_by_doi.get(dk) or paper_by_title.get(tn)
                if existing:
                    if not existing.get("doi"):
                        existing["doi"] = doi
                        paper_by_doi[dk] = existing
                    cur_c = existing.get("citations") if isinstance(existing.get("citations"), int) else 0
                    if cites > cur_c:
                        existing["citations"] = cites
                    if existing.get("venue_group") in (None, "arXiv Preprint", "Other Peer-Reviewed") and venue_group not in ("arXiv Preprint", "Other Peer-Reviewed"):
                        existing["venue"] = venue
                        existing["venue_group"] = venue_group
                continue
            url = f"https://doi.org/{doi}"
            if url in seen_urls:
                continue
            safe_slug = re.sub(r"[^a-zA-Z0-9._-]+", "-", doi).strip("-")[:72]
            seen_titles.add(tn)
            seen_dois.add(dk)
            seen_urls.add(url)
            rec = {
                "id": f"crossref-{safe_slug}",
                "title": title,
                "year": p.get("year"),
                "published_date": p.get("published_date"),
                "citations": cites if cites > 0 else None,
                "url": url,
                "doi": doi,
                "arxiv_id": None,
                "category": infer_title_category(title, "humanoid_general"),
                "venue": venue,
                "venue_group": venue_group,
                "authors": (p.get("authors") or [])[:8],
                "institution_ids": [],
                "country_codes": [],
                "source": "crossref",
            }
            paper_by_title[tn] = rec
            paper_by_doi[dk] = rec
            papers.append(rec)

    # 3) All arXiv harvest files
    arxiv_files = sorted(RAW_DIR.glob("arxiv_*.json"))
    for fpath in arxiv_files:
        payload = load_json(fpath)
        category = infer_arxiv_category(fpath.name)
        for p in payload.get("papers", []):
            title = re.sub(r"\s+", " ", (p.get("title") or "").strip())
            if not title or len(title) < 6:
                continue
            tn = norm_title(title)
            aid = (p.get("id") or "").strip()
            aid_base = strip_arxiv_ver(aid) if aid else ""
            if tn in seen_titles or (aid_base and aid_base in seen_arxiv):
                continue
            url = f"https://arxiv.org/abs/{aid}" if aid else p.get("pdf_url")
            if not url or url in seen_urls:
                continue
            pub = p.get("published") or ""
            year = int(pub[:4]) if len(pub) >= 4 and pub[:4].isdigit() else None
            enr = arxiv_enrich.get(aid_base, {})
            mapped_insts = [i for i in enr.get("institution_ids", []) if i in known_inst_ids][:8]
            cc_list = enr.get("country_codes", [])[:8]
            cites = enr.get("citations")
            promoted = infer_venue_from_arxiv_meta(p.get("comment") or "", p.get("journal_ref") or "")
            venue, venue_group = normalize_venue_and_group(promoted or "arXiv cs.RO", "arxiv" if not promoted else "openalex")
            seen_titles.add(tn)
            seen_urls.add(url)
            if aid_base:
                seen_arxiv.add(aid_base)
            papers.append({
                "id": f"arxiv-{aid_base or aid}",
                "title": title,
                "year": year,
                "published_date": pub[:10] if len(pub) >= 10 else pub,
                "citations": cites if (isinstance(cites, int) and cites > 0) else None,
                "url": url,
                "doi": p.get("doi"),
                "arxiv_id": aid,
                "category": category,
                "venue": venue,
                "venue_group": venue_group,
                "authors": (p.get("authors") or [])[:8],
                "institution_ids": mapped_insts,
                "country_codes": cc_list,
                "source": "arxiv",
            })

    # Sort: landmarks & peer-reviewed highest cited first, then newest arXiv
    def _src_rank(src: str) -> int:
        if src == "curated_landmark":
            return 3
        if src == "openalex":
            return 2
        if src in ("openreview", "crossref"):
            return 1
        return 0

    papers.sort(
        key=lambda x: (
            _src_rank(x["source"]),
            x["citations"] if isinstance(x["citations"], int) else -1,
            x["published_date"] or "",
        ),
        reverse=True,
    )
    save_json(DATA_DIR / "papers.json", papers, compact=True)
    return papers


def enrich_countries(
    institutions: list[dict[str, Any]],
    robots: list[dict[str, Any]],
    supply_chain: list[dict[str, Any]],
    investments: list[dict[str, Any]],
    opensource: list[dict[str, Any]],
    policies: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    countries = load_json(DATA_DIR / "countries.json")
    hum_cc = parse_country_group_by(RAW_DIR / "openalex_humanoid_by_country.json")
    loco_cc = parse_country_group_by(RAW_DIR / "openalex_locomotion_by_country.json")
    manip_cc = parse_country_group_by(RAW_DIR / "openalex_manipulation_by_country.json")
    vla_cc = parse_country_group_by(RAW_DIR / "openalex_vla_by_country.json")
    rob_cc = parse_country_group_by(RAW_DIR / "openalex_robotics_by_country.json")

    inst_by_cc = defaultdict(int)
    for x in institutions:
        inst_by_cc[x["country_code"]] += 1

    robots_by_cc = defaultdict(int)
    companies_by_cc: dict[str, set[str]] = defaultdict(set)
    for r in robots:
        robots_by_cc[r["country_code"]] += 1
        companies_by_cc[r["country_code"]].add(r["company"])

    sc_by_cc = defaultdict(int)
    for s in supply_chain:
        sc_by_cc[s["country_code"]] += 1

    inv_usd_by_cc = defaultdict(float)
    inv_cnt_by_cc = defaultdict(int)
    for inv in investments:
        cc = inv["country_code"]
        inv_cnt_by_cc[cc] += 1
        amt = inv.get("amount_usd_m")
        if isinstance(amt, (int, float)):
            inv_usd_by_cc[cc] += float(amt)

    os_by_cc = defaultdict(int)
    for o in opensource:
        os_by_cc[o["country_code"]] += 1

    pol_by_cc = defaultdict(int)
    for p in policies:
        pol_by_cc[p["country_code"]] += 1

    for c in countries:
        cc = c["country_code"]
        c["humanoid_works_2020_2026"] = hum_cc.get(cc, 0)
        c["locomotion_works_2020_2026"] = loco_cc.get(cc, 0)
        c["manipulation_works_2020_2026"] = manip_cc.get(cc, 0)
        c["vla_works_2020_2026"] = vla_cc.get(cc, 0)
        c["robotics_works_2020_2026"] = rob_cc.get(cc, 0)
        c["mapped_institutions_count"] = inst_by_cc.get(cc, 0)
        c["tracked_robots_count"] = robots_by_cc.get(cc, 0)
        c["tracked_companies_count"] = len(companies_by_cc.get(cc, set()))
        c["tracked_supply_chain_count"] = sc_by_cc.get(cc, 0)
        c["tracked_opensource_count"] = os_by_cc.get(cc, 0)
        c["tracked_policies_count"] = pol_by_cc.get(cc, 0)
        c["tracked_funding_rounds_count"] = inv_cnt_by_cc.get(cc, 0)
        c["tracked_funding_usd_m"] = round(inv_usd_by_cc.get(cc, 0.0), 1)

    save_json(DATA_DIR / "countries.json", countries)
    return countries


def pt_feature(lng: float, lat: float, props: dict[str, Any]) -> dict[str, Any]:
    return {
        "type": "Feature",
        "geometry": {"type": "Point", "coordinates": [float(lng), float(lat)]},
        "properties": props,
    }


def build_geojsons(
    countries: list[dict[str, Any]],
    institutions: list[dict[str, Any]],
    robots: list[dict[str, Any]],
    supply_chain: list[dict[str, Any]],
    opensource: list[dict[str, Any]],
    investments: list[dict[str, Any]],
    policies: list[dict[str, Any]],
    stocks: list[dict[str, Any]] | None = None,
    deployments: list[dict[str, Any]] | None = None,
    companies: list[dict[str, Any]] | None = None,
) -> None:
    stocks = stocks or []
    deployments = deployments or []
    companies = companies or []

    inst_features = [pt_feature(i["lng"], i["lat"], {**i, "layer": "institution"}) for i in institutions]
    save_json(GEO_DIR / "institutions.geojson", {"type": "FeatureCollection", "features": inst_features}, compact=True)

    country_features = [pt_feature(c["lng"], c["lat"], {**c, "layer": "country"}) for c in countries]
    save_json(GEO_DIR / "countries.geojson", {"type": "FeatureCollection", "features": country_features}, compact=True)

    robot_features = [pt_feature(r["lng"], r["lat"], {**r, "layer": "robot_oem"}) for r in robots]
    save_json(GEO_DIR / "robots_and_companies.geojson", {"type": "FeatureCollection", "features": robot_features}, compact=True)

    sc_features = [pt_feature(s["lng"], s["lat"], {**s, "name": s["company"], "layer": "supply_chain"}) for s in supply_chain]
    save_json(GEO_DIR / "supply_chain.geojson", {"type": "FeatureCollection", "features": sc_features}, compact=True)

    os_features = [pt_feature(o["lng"], o["lat"], {**o, "layer": "opensource"}) for o in opensource]
    inv_features = [pt_feature(x["lng"], x["lat"], {**x, "layer": "investment"}) for x in investments]
    pol_features = [pt_feature(p["lng"], p["lat"], {**p, "layer": "policy"}) for p in policies]

    stock_features = [
        pt_feature(
            s["lng"],
            s["lat"],
            {
                "id": s["id"],
                "ticker": s["ticker"],
                "company": s["company"],
                "name": f"{s['company']} ({s['ticker']})",
                "country_code": s["country_code"],
                "city": s["city"],
                "lat": s["lat"],
                "lng": s["lng"],
                "exchange": s["exchange"],
                "currency": s["currency"],
                "sector": s["sector"],
                "humanoid_role": s["humanoid_role"],
                "price": s["price"],
                "return_1y_pct": s.get("return_1y_pct"),
                "high_52w": s.get("high_52w"),
                "low_52w": s.get("low_52w"),
                "price_as_of": s.get("price_as_of"),
                "yahoo_url": s.get("yahoo_url"),
                "layer": "stock",
            },
        )
        for s in stocks
    ]

    deployment_features = [
        pt_feature(
            d["lng"],
            d["lat"],
            {
                **d,
                "name": f"{d['customer']} · {d['site_name']}",
                "layer": "deployment",
            },
        )
        for d in deployments
    ]

    company_features = [
        pt_feature(
            c["lng"],
            c["lat"],
            {
                "id": c["id"],
                "name": c["name"],
                "native_name": c.get("native_name"),
                "country_code": c["country_code"],
                "city": c["city"],
                "lat": c["lat"],
                "lng": c["lng"],
                "founded_year": c.get("founded_year"),
                "company_type": c.get("company_type"),
                "listing_status": c.get("listing_status"),
                "ticker": c.get("ticker"),
                "stage": c.get("stage"),
                "flagship_robots": c.get("flagship_robots", []),
                "tracked_funding_usd_m": c.get("tracked_funding_usd_m"),
                "latest_valuation_usd_m": c.get("latest_valuation_usd_m"),
                "official_url": c.get("official_url"),
                "layer": "company",
            },
        )
        for c in companies
    ]

    all_features = (
        country_features
        + robot_features
        + sc_features
        + inst_features
        + os_features
        + inv_features
        + pol_features
        + stock_features
        + deployment_features
        + company_features
    )
    save_json(GEO_DIR / "global_all_layers.geojson", {"type": "FeatureCollection", "features": all_features}, compact=True)


def main() -> None:
    import sys

    GEO_DIR.mkdir(parents=True, exist_ok=True)
    geo_only = "--geo-only" in sys.argv[1:]

    robots = load_json(DATA_DIR / "robots.json")
    supply_chain = load_json(DATA_DIR / "supply_chain.json") if (DATA_DIR / "supply_chain.json").exists() else []
    opensource = load_json(DATA_DIR / "opensource.json")
    investments = load_json(DATA_DIR / "investments.json")
    policies = load_json(DATA_DIR / "policies.json")
    stocks = load_json(DATA_DIR / "stocks.json") if (DATA_DIR / "stocks.json").exists() else []
    deployments = load_json(DATA_DIR / "deployments.json") if (DATA_DIR / "deployments.json").exists() else []
    companies = load_json(DATA_DIR / "companies.json") if (DATA_DIR / "companies.json").exists() else []

    if geo_only:
        countries = load_json(DATA_DIR / "countries.json")
        institutions = load_json(DATA_DIR / "institutions.json")
        build_geojsons(
            countries,
            institutions,
            robots,
            supply_chain,
            opensource,
            investments,
            policies,
            stocks=stocks,
            deployments=deployments,
            companies=companies,
        )
        total_geo = (
            len(countries) + len(robots) + len(supply_chain)
            + len(institutions) + len(opensource) + len(investments)
            + len(policies) + len(stocks) + len(deployments) + len(companies)
        )
        print("GeoJSON-only rebuild complete:")
        print(f"  countries     : {len(countries)}")
        print(f"  robots        : {len(robots)}")
        print(f"  supply_chain  : {len(supply_chain)}")
        print(f"  institutions  : {len(institutions)}")
        print(f"  opensource    : {len(opensource)}")
        print(f"  investments   : {len(investments)}")
        print(f"  policies      : {len(policies)}")
        print(f"  stocks        : {len(stocks)}")
        print(f"  deployments   : {len(deployments)}")
        print(f"  companies     : {len(companies)}")
        print(f"  total points  : {total_geo}")
        return

    trends = build_trends()
    institutions, known_ids = build_institutions()
    papers = build_papers(known_ids)
    countries = enrich_countries(institutions, robots, supply_chain, investments, opensource, policies)
    build_geojsons(
        countries,
        institutions,
        robots,
        supply_chain,
        opensource,
        investments,
        policies,
        stocks=stocks,
        deployments=deployments,
        companies=companies,
    )

    total_geo = (
        len(countries) + len(robots) + len(supply_chain)
        + len(institutions) + len(opensource) + len(investments)
        + len(policies) + len(stocks) + len(deployments) + len(companies)
    )
    print("Build complete:")
    print(f"  trends.json       : {len(trends['yearly'])} years (totals={trends['totals']})")
    print(f"  institutions.json : {len(institutions)}")
    print(f"  papers.json       : {len(papers)}")
    print(f"  countries.json    : {len(countries)}")
    print(f"  robots.json       : {len(robots)}")
    print(f"  supply_chain.json : {len(supply_chain)}")
    print(f"  opensource.json   : {len(opensource)}")
    print(f"  investments.json  : {len(investments)}")
    print(f"  policies.json     : {len(policies)}")
    print(f"  stocks.json       : {len(stocks)}")
    print(f"  deployments.json  : {len(deployments)}")
    print(f"  companies.json    : {len(companies)}")
    print(f"  total map points  : {total_geo}")


if __name__ == "__main__":
    main()
