#!/usr/bin/env python3
"""Harvest & enrich 250-350+ verified real humanoid/embodied-AI GitHub repos via `gh api`.

Requires authenticated GitHub CLI (`gh auth status`).
Preserves all existing curated entries in `data/opensource.json`, adds a curated seed
list of flagship robotics repositories, discovers additional high-star repos via
GitHub Search API, enriches all metadata live via GraphQL, and geocodes accurately.
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
OPENSOURCE_PATH = DATA_DIR / "opensource.json"

# Seed list: (owner/repo, category, org_override, cc_override, city_override, lat, lng, platforms)
SEED_REPOS: list[tuple[str, str, str, str, str, float, float, list[str]]] = [
    # Simulation & RL
    ("google-deepmind/mujoco_menagerie", "simulation_rl", "Google DeepMind", "GB", "London", 51.5330, -0.1258, ["Multi-robot"]),
    ("leggedrobotics/legged_gym", "simulation_rl", "ETH Zurich (RSL)", "CH", "Zurich", 47.3769, 8.5417, ["ANYmal", "Legged"]),
    ("leggedrobotics/rsl_rl", "simulation_rl", "ETH Zurich (RSL)", "CH", "Zurich", 47.3769, 8.5417, ["Multi-robot"]),
    ("haosulab/ManiSkill", "simulation_rl", "UC San Diego (Su Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Multi-robot"]),
    ("ARISE-Initiative/robosuite", "simulation_rl", "UT Austin / Stanford", "US", "Austin, TX", 30.2849, -97.7341, ["Multi-robot"]),
    ("robocasa/robocasa", "simulation_rl", "UT Austin (RPL)", "US", "Austin, TX", 30.2849, -97.7341, ["Mobile Manipulators"]),
    ("google/brax", "simulation_rl", "Google Research", "US", "Mountain View, CA", 37.4220, -122.0841, ["Multi-robot"]),
    ("robfiras/loco-mujoco", "simulation_rl", "TU Darmstadt (IAS)", "DE", "Darmstadt", 49.8728, 8.6512, ["Unitree H1", "Atlas", "Talos"]),
    ("MyoHub/myosuite", "simulation_rl", "Meta AI / MyoHub", "US", "Menlo Park, CA", 37.4848, -122.1484, ["Musculoskeletal"]),
    ("newton-physics/newton", "simulation_rl", "NVIDIA / DeepMind / Disney", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Multi-robot"]),
    ("NVlabs/ProtoMotions", "simulation_rl", "NVIDIA GEAR / Toronto", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Humanoids"]),
    ("ZhengyiLuo/PHC", "simulation_rl", "Carnegie Mellon University", "US", "Pittsburgh, PA", 40.4432, -79.9428, ["SMPL / Humanoids"]),
    ("NVlabs/MaskedMimic", "simulation_rl", "NVIDIA Research", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Humanoids"]),
    ("NVlabs/HOVER", "simulation_rl", "NVIDIA GEAR / CMU", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Unitree H1"]),
    ("BoosterRobotics/booster_gym", "simulation_rl", "Booster Robotics", "CN", "Beijing", 39.9929, 116.3103, ["Booster T1"]),
    ("HybridRobotics/walk-these-ways", "simulation_rl", "MIT (Improbable AI Lab)", "US", "Cambridge, MA", 42.3601, -71.0942, ["Unitree Go1"]),
    ("Improbable-AI/walk-these-ways", "simulation_rl", "MIT (Improbable AI Lab)", "US", "Cambridge, MA", 42.3601, -71.0942, ["Unitree Go1"]),
    ("unitreerobotics/unitree_mujoco", "simulation_rl", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, ["Unitree G1", "Unitree H1", "Go2"]),
    ("unitreerobotics/unitree_rl_isaaclab", "simulation_rl", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, ["Unitree G1", "Unitree H1"]),
    ("chengxuxin/expressive-humanoid", "simulation_rl", "UC San Diego (Wang Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Unitree H1"]),
    ("Ericcsr/ExBody2", "simulation_rl", "UC San Diego (Wang Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Unitree G1", "Unitree H1"]),
    ("YanjieZe/TWIST", "simulation_rl", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["Unitree G1"]),
    ("FanShiqi/HumanoidGym", "simulation_rl", "RobotEra", "CN", "Beijing", 39.9929, 116.3103, ["STAR1", "XBot-L"]),
    ("limxdynamics/limx_rl_lab", "simulation_rl", "LimX Dynamics", "CN", "Shenzhen", 22.5871, 113.9720, ["TRON 1", "CL-1"]),
    ("Genesis-Embodied-AI/Genesis", "simulation_rl", "Genesis AI / CMU", "US", "Pittsburgh, PA", 40.4432, -79.9428, ["Multi-robot"]),
    ("NVIDIA/Cosmos", "simulation_rl", "NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Physical AI"]),
    ("nvidia-isaac/IsaacSim", "simulation_rl", "NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Multi-robot"]),
    ("isaac-sim/IsaacSim", "simulation_rl", "NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Multi-robot"]),
    ("nvidia-isaac/IsaacLab", "simulation_rl", "NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Multi-robot"]),
    ("google-deepmind/dm_control", "simulation_rl", "Google DeepMind", "GB", "London", 51.5330, -0.1258, ["Multi-robot"]),
    ("bulletphysics/bullet3", "simulation_rl", "Google / Bullet Physics", "US", "San Francisco, CA", 37.7749, -122.4194, ["Multi-robot"]),
    ("SAPIEN-sim/SAPIEN", "simulation_rl", "UC San Diego (Su Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Multi-robot"]),
    ("taichi-dev/taichi", "simulation_rl", "Taichi Graphics", "CN", "Beijing", 39.9841, 116.3074, ["Physics Sim"]),
    ("Farama-Foundation/Gymnasium", "simulation_rl", "Farama Foundation", "US", "San Francisco, CA", 37.7749, -122.4194, ["RL"]),
    ("simpler-env/SimplerEnv", "simulation_rl", "UC San Diego / Google", "US", "La Jolla, CA", 32.8801, -117.2340, ["VLA Eval"]),
    ("Lifelong-Robot-Learning/LIBERO", "simulation_rl", "UT Austin (RPL)", "US", "Austin, TX", 30.2849, -97.7341, ["Manipulation"]),
    ("RLinf/RLinf", "simulation_rl", "Tsinghua / Open Source", "CN", "Beijing", 40.0020, 116.3267, ["VLA RL"]),
    ("dexsuite/dexgym", "simulation_rl", "Open Source Robotics", "US", "San Francisco, CA", 37.7749, -122.4194, ["Dexterous Hand"]),
    ("facebookresearch/habitat-sim", "simulation_rl", "Meta FAIR", "US", "Menlo Park, CA", 37.4848, -122.1484, ["Embodied AI"]),
    ("facebookresearch/habitat-lab", "simulation_rl", "Meta FAIR", "US", "Menlo Park, CA", 37.4848, -122.1484, ["Embodied AI"]),
    ("allenai/ai2thor", "simulation_rl", "Allen Institute for AI", "US", "Seattle, WA", 47.6531, -122.3502, ["Embodied AI"]),
    ("StanfordVL/BEHAVIOR-1K", "simulation_rl", "Stanford Vision & Learning", "US", "Stanford, CA", 37.4275, -122.1697, ["Household Robots"]),
    # WBC & Control
    ("RobotLocomotion/drake", "wbc_control", "MIT / TRI", "US", "Cambridge, MA", 42.3601, -71.0942, ["Multi-robot"]),
    ("loco-3d/crocoddyl", "wbc_control", "LAAS-CNRS (Gepetto)", "FR", "Toulouse", 43.5621, 1.4773, ["TALOS", "ANYmal"]),
    ("stephane-caron/pink", "wbc_control", "Inria (Paris)", "FR", "Paris", 48.8422, 2.3452, ["Multi-robot"]),
    ("kevinzakka/mink", "wbc_control", "UC Berkeley / DeepMind", "US", "Berkeley, CA", 37.8719, -122.2585, ["Multi-robot"]),
    ("casadi/casadi", "wbc_control", "KU Leuven / CasADi", "BE", "Leuven", 50.8798, 4.7005, ["Optimal Control"]),
    ("unitreerobotics/unitree_sdk2", "wbc_control", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, ["Unitree G1", "Unitree H1", "Go2"]),
    ("unitreerobotics/unitree_ros2", "wbc_control", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, ["Unitree G1", "Go2"]),
    ("moveit/moveit2", "wbc_control", "PickNik Robotics", "US", "Boulder, CO", 40.0150, -105.2705, ["Multi-robot"]),
    ("ros-navigation/navigation2", "wbc_control", "Open Navigation", "US", "San Francisco, CA", 37.7749, -122.4194, ["Mobile Robots"]),
    ("mit-biomimetics/Cheetah-Software", "wbc_control", "MIT Biomimetic Robotics Lab", "US", "Cambridge, MA", 42.3601, -71.0942, ["MIT Cheetah 3", "Mini Cheetah"]),
    ("google-deepmind/mujoco_mpc", "wbc_control", "Google DeepMind", "GB", "London", 51.5330, -0.1258, ["Multi-robot"]),
    ("stack-of-tasks/pinocchio", "wbc_control", "LAAS-CNRS / Inria", "FR", "Toulouse", 43.5621, 1.4773, ["Multi-robot"]),
    ("ethz-adrl/control-toolbox", "wbc_control", "ETH Zurich (ADRL)", "CH", "Zurich", 47.3769, 8.5417, ["ANYmal", "Quadruped"]),
    ("jrl-umi3218/mc_rtc", "wbc_control", "CNRS-AIST JRL", "JP", "Tsukuba", 36.0649, 140.1351, ["HRP-4", "HRP-5P"]),
    ("dyros/tocabi_cc", "wbc_control", "Seoul National Univ. (DYROS)", "KR", "Seoul", 37.4599, 126.9519, ["TOCABI"]),
    ("ihmcrobotics/ihmc-open-robotics-software", "wbc_control", "IHMC", "US", "Pensacola, FL", 30.4098, -87.2169, ["Nadia", "Atlas"]),
    ("leggedrobotics/ocs2", "wbc_control", "ETH Zurich (RSL)", "CH", "Zurich", 47.3769, 8.5417, ["ANYmal", "Legged"]),
    ("ros-controls/ros2_control", "wbc_control", "ROS 2 Control Community", "DE", "Munich", 48.1351, 11.5820, ["Multi-robot"]),
    ("foxglove/sdk", "wbc_control", "Foxglove", "US", "San Francisco, CA", 37.7749, -122.4194, ["ROS 2"]),
    ("rerun-io/rerun", "wbc_control", "Rerun", "SE", "Stockholm", 59.3293, 18.0686, ["Robotics Viz"]),
    ("stephane-caron/lipm_walking_controller", "wbc_control", "Inria", "FR", "Paris", 48.8422, 2.3452, ["HRP-4", "Bipedal"]),
    ("qiayuanl/legged_control", "wbc_control", "UC Berkeley / SUSTech", "US", "Berkeley, CA", 37.8719, -122.2585, ["Unitree A1", "Go1"]),
    ("BoosterRobotics/booster_robotics_sdk", "wbc_control", "Booster Robotics", "CN", "Beijing", 39.9929, 116.3103, ["Booster T1", "K1"]),
    ("limxdynamics/tron1-rl-isaacgym", "wbc_control", "LimX Dynamics", "CN", "Shenzhen", 22.5871, 113.9720, ["TRON 1"]),
    # VLA & Embodied AI Models
    ("huggingface/lerobot", "vla_models", "Hugging Face", "FR", "Paris", 48.8566, 2.3522, ["SO-100", "ALOHA", "Reachy 2"]),
    ("Physical-Intelligence/openpi", "vla_models", "Physical Intelligence", "US", "San Francisco, CA", 37.7749, -122.4194, ["pi0", "ALOHA", "DROID"]),
    ("openvla/openvla", "vla_models", "Stanford / UC Berkeley", "US", "Stanford, CA", 37.4275, -122.1697, ["Multi-robot"]),
    ("NVIDIA/Isaac-GR00T", "vla_models", "NVIDIA GEAR", "US", "Santa Clara, CA", 37.3708, -121.9675, ["GR00T N1", "Unitree G1"]),
    ("thu-ml/RoboticsDiffusionTransformer", "vla_models", "Tsinghua University", "CN", "Beijing", 40.0020, 116.3267, ["RDT-1B", "Bimanual"]),
    ("real-stanford/diffusion_policy", "vla_models", "Stanford / Columbia", "US", "Stanford, CA", 37.4275, -122.1697, ["Multi-robot"]),
    ("tonyzhaozh/act", "vla_models", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["ALOHA"]),
    ("octo-models/octo", "vla_models", "UC Berkeley / Stanford", "US", "Berkeley, CA", 37.8719, -122.2585, ["Multi-robot"]),
    ("google-deepmind/robotics_transformer", "vla_models", "Google DeepMind", "US", "Mountain View, CA", 37.4220, -122.0841, ["RT-1"]),
    ("StarVLA/StarVLA", "vla_models", "Embodied AI Community", "CN", "Shanghai", 31.2304, 121.4737, ["VLA"]),
    ("InternRobotics/InternVLA-M1", "vla_models", "Shanghai AI Lab", "CN", "Shanghai", 31.1869, 121.6080, ["VLA"]),
    ("InternRobotics/InternNav", "vla_models", "Shanghai AI Lab", "CN", "Shanghai", 31.1869, 121.6080, ["Navigation"]),
    ("baaivision/RoboBrain", "vla_models", "BAAI", "CN", "Beijing", 39.9920, 116.3100, ["Embodied AI"]),
    ("OpenDriveLab/UniVLA", "vla_models", "Shanghai AI Lab", "CN", "Shanghai", 31.1869, 121.6080, ["VLA"]),
    ("YanjieZe/3D-Diffusion-Policy", "vla_models", "Tsinghua / Stanford", "CN", "Beijing", 40.0020, 116.3267, ["DP3"]),
    ("allenai/molmo", "vla_models", "Allen Institute for AI", "US", "Seattle, WA", 47.6531, -122.3502, ["VLM / Embodied"]),
    ("google-deepmind/open_x_embodiment", "vla_models", "Google DeepMind", "US", "Mountain View, CA", 37.4220, -122.0841, ["RT-X"]),
    ("MooJinKim/openvla-oft", "vla_models", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["OpenVLA"]),
    ("Dexmal/DexVLA", "vla_models", "Dexmal / PKU", "CN", "Beijing", 39.9929, 116.3103, ["Dexterous VLA"]),
    ("PKU-Alignment/OmniVLA", "vla_models", "Peking University", "CN", "Beijing", 39.9929, 116.3103, ["VLA"]),
    ("X-Humanoid/TienKung-Lab", "vla_models", "Beijing Humanoid Robot Center", "CN", "Beijing", 39.7918, 116.5110, ["Tiangong"]),
    ("microsoft/VIMA", "vla_models", "NVIDIA / Caltech / Stanford", "US", "Stanford, CA", 37.4275, -122.1697, ["VIMA"]),
    ("NVlabs/VIMA", "vla_models", "NVIDIA Research", "US", "Santa Clara, CA", 37.3708, -121.9675, ["VIMA"]),
    ("NVlabs/Eureka", "vla_models", "NVIDIA Research", "US", "Santa Clara, CA", 37.3708, -121.9675, ["RL Reward"]),
    ("voxposer/VoxPoser", "vla_models", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["Manipulation"]),
    ("huangwl18/ReKep", "vla_models", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["Keypoint VLA"]),
    # Datasets
    ("OpenDriveLab/AgiBot-World", "datasets", "AgiBot / Shanghai AI Lab", "CN", "Shanghai", 31.1869, 121.6080, ["AgiBot G1"]),
    ("droid-dataset/droid_policy_learning", "datasets", "Stanford / Berkeley / TRI", "US", "Stanford, CA", 37.4275, -122.1697, ["Franka"]),
    ("x-humanoid-robomind/RoboMIND", "datasets", "Beijing Humanoid Robot Center", "CN", "Beijing", 39.7918, 116.5110, ["Tiangong", "Franka"]),
    ("rail-berkeley/bridge_data_v2", "datasets", "UC Berkeley (RAIL)", "US", "Berkeley, CA", 37.8719, -122.2585, ["WidowX"]),
    ("real-stanford/universal_manipulation_interface", "datasets", "Stanford / Columbia", "US", "Stanford, CA", 37.4275, -122.1697, ["UMI"]),
    ("RoboTwin-Platform/RoboTwin", "datasets", "HKU / Shanghai AI Lab", "HK", "Hong Kong", 22.2840, 114.1378, ["Bimanual"]),
    ("embodied-arena/EAI", "datasets", "Embodied AI Community", "US", "Stanford, CA", 37.4275, -122.1697, ["Benchmark"]),
    # Teleoperation
    ("OpenTeleVision/TeleVision", "teleoperation", "UC San Diego (Wang Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Unitree H1", "GR-1"]),
    ("dexsuite/dex-retargeting", "teleoperation", "UC San Diego (Wang Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Dexterous Hand"]),
    ("yzqin/anyteleop", "teleoperation", "UC San Diego (Wang Lab)", "US", "La Jolla, CA", 32.8801, -117.2340, ["Multi-robot"]),
    ("wuphilaz/gello_software", "teleoperation", "UC Berkeley (RAIL)", "US", "Berkeley, CA", 37.8719, -122.2585, ["UR5", "Franka", "xArm"]),
    ("MarkFzp/mobile-aloha", "teleoperation", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["Mobile ALOHA"]),
    ("tonyzhaozh/aloha", "teleoperation", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["ALOHA"]),
    ("unitreerobotics/xr_teleoperate", "teleoperation", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, ["Unitree G1", "Unitree H1"]),
    ("unitreerobotics/avp_teleoperate", "teleoperation", "Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120, ["Unitree H1"]),
    ("LeCAR-Lab/human2humanoid", "teleoperation", "Carnegie Mellon University", "US", "Pittsburgh, PA", 40.4432, -79.9428, ["Unitree H1"]),
    ("zipengfu/humanplus", "teleoperation", "Stanford University", "US", "Stanford, CA", 37.4275, -122.1697, ["Unitree H1"]),
    # Open Hardware
    ("TheRobotStudio/SO-ARM100", "open_hardware", "TheRobotStudio / HF", "FR", "Paris", 48.8566, 2.3522, ["SO-100", "SO-101"]),
    ("shaw-lab/leap_hand", "open_hardware", "Carnegie Mellon University", "US", "Pittsburgh, PA", 40.4432, -79.9428, ["LEAP Hand"]),
    ("kennyshaw/LEAP_Hand_API", "open_hardware", "Carnegie Mellon University", "US", "Pittsburgh, PA", 40.4432, -79.9428, ["LEAP Hand"]),
    ("srl-ethz/orca_hand", "open_hardware", "ETH Zurich (SRL)", "CH", "Zurich", 47.3769, 8.5417, ["ORCA Hand"]),
    ("rhoban/OpenDuck", "open_hardware", "Rhoban / Bordeaux", "FR", "Bordeaux", 44.8378, -0.5792, ["Open Duck Mini"]),
    ("apirrone/Open_Duck_Mini", "open_hardware", "Open Duck Community", "FR", "Bordeaux", 44.8378, -0.5792, ["Open Duck Mini"]),
    ("kscalelabs/kbot", "open_hardware", "K-Scale Labs", "US", "Palo Alto, CA", 37.4419, -122.1430, ["K-Bot"]),
    ("pollen-robotics/reachy2_sdk", "open_hardware", "Pollen Robotics (HF)", "FR", "Bordeaux", 44.8378, -0.5792, ["Reachy 2"]),
    ("robotology/icub-main", "open_hardware", "IIT", "IT", "Genoa", 44.4744, 8.9022, ["iCub", "ergoCub"]),
    ("ROBOTIS-GIT/DynamixelSDK", "open_hardware", "ROBOTIS", "KR", "Seoul", 37.5608, 126.8266, ["DYNAMIXEL", "AI Worker"]),
    ("ROBOTIS-GIT/open_manipulator", "open_hardware", "ROBOTIS", "KR", "Seoul", 37.5608, 126.8266, ["OpenManipulator"]),
    ("open-dynamic-robot-initiative/open_robot_actuator_hardware", "open_hardware", "MPI / NYU (ODRI)", "DE", "Tubingen", 48.5364, 9.0574, ["Solo", "Bolt"]),
    ("google-research/open-dog", "open_hardware", "Open Source Robotics", "US", "San Francisco, CA", 37.7749, -122.4194, ["Quadruped"]),
    ("bittle-pet/OpenCat", "open_hardware", "Petoi", "US", "Pittsburgh, PA", 40.4406, -79.9959, ["Bittle"]),
    ("PetoiCamp/OpenCat", "open_hardware", "Petoi", "US", "Pittsburgh, PA", 40.4406, -79.9959, ["Bittle"]),
    ("poppy-project/poppy-humanoid", "open_hardware", "Inria (Flowers)", "FR", "Bordeaux", 44.8378, -0.5792, ["Poppy Humanoid"]),
    ("facebookresearch/digit", "open_hardware", "Meta FAIR", "US", "Menlo Park, CA", 37.4848, -122.1484, ["DIGIT Tactile"]),
    ("NVlabs/IsaacGymEnvs", "simulation_rl", "NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675, ["Multi-robot"]),
    ("open-rmf/rmf", "wbc_control", "Open Robotics (OSRF)", "SG", "Singapore", 1.3521, 103.8198, ["Fleet"]),
    ("ros2/ros2", "wbc_control", "Open Robotics (OSRF)", "US", "Mountain View, CA", 37.3861, -122.0839, ["Multi-robot"]),
    ("osrf/gazebo", "simulation_rl", "Open Robotics (OSRF)", "US", "Mountain View, CA", 37.3861, -122.0839, ["Multi-robot"]),
    ("gazebosim/gz-sim", "simulation_rl", "Open Robotics (OSRF)", "US", "Mountain View, CA", 37.3861, -122.0839, ["Multi-robot"]),
    ("pal-robotics/talos_robot", "open_hardware", "PAL Robotics", "ES", "Barcelona", 41.4040, 2.1924, ["TALOS"]),
    ("ANYbotics/anymal_b_simple_description", "open_hardware", "ANYbotics", "CH", "Zurich", 47.3769, 8.5417, ["ANYmal"]),
]

# Known org/owner login -> (org_name, country_code, city, lat, lng)
ORG_GEO: dict[str, tuple[str, str, str, float, float]] = {
    "unitreerobotics": ("Unitree Robotics", "CN", "Hangzhou", 30.2084, 120.2120),
    "agibot-tech": ("AgiBot", "CN", "Shanghai", 31.1869, 121.6080),
    "ubtechrobotics": ("UBTECH Robotics", "CN", "Shenzhen", 22.5871, 113.9720),
    "limxdynamics": ("LimX Dynamics", "CN", "Shenzhen", 22.5871, 113.9720),
    "boosterrobotics": ("Booster Robotics", "CN", "Beijing", 39.9929, 116.3103),
    "fourierintelligence": ("Fourier Intelligence", "CN", "Shanghai", 31.1869, 121.6080),
    "engineai-robotics": ("EngineAI", "CN", "Shenzhen", 22.5871, 113.9720),
    "deeprobotics": ("DEEP Robotics", "CN", "Hangzhou", 30.2741, 120.1551),
    "nvidia": ("NVIDIA", "US", "Santa Clara, CA", 37.3708, -121.9675),
    "nvidia-isaac": ("NVIDIA Isaac", "US", "Santa Clara, CA", 37.3708, -121.9675),
    "nvlabs": ("NVIDIA Research", "US", "Santa Clara, CA", 37.3708, -121.9675),
    "isaac-sim": ("NVIDIA Isaac", "US", "Santa Clara, CA", 37.3708, -121.9675),
    "google-deepmind": ("Google DeepMind", "GB", "London", 51.5330, -0.1258),
    "google-research": ("Google Research", "US", "Mountain View, CA", 37.4220, -122.0841),
    "google": ("Google", "US", "Mountain View, CA", 37.4220, -122.0841),
    "facebookresearch": ("Meta FAIR", "US", "Menlo Park, CA", 37.4848, -122.1484),
    "huggingface": ("Hugging Face", "FR", "Paris", 48.8566, 2.3522),
    "pollen-robotics": ("Pollen Robotics", "FR", "Bordeaux", 44.8378, -0.5792),
    "leggedrobotics": ("ETH Zurich (RSL)", "CH", "Zurich", 47.3769, 8.5417),
    "ethz-adrl": ("ETH Zurich (ADRL)", "CH", "Zurich", 47.3769, 8.5417),
    "srl-ethz": ("ETH Zurich (SRL)", "CH", "Zurich", 47.3769, 8.5417),
    "hybridrobotics": ("UC Berkeley (Hybrid Robotics)", "US", "Berkeley, CA", 37.8719, -122.2585),
    "rail-berkeley": ("UC Berkeley (RAIL)", "US", "Berkeley, CA", 37.8719, -122.2585),
    "berkeleyautomation": ("UC Berkeley (AUTOLAB)", "US", "Berkeley, CA", 37.8719, -122.2585),
    "real-stanford": ("Stanford University", "US", "Stanford, CA", 37.4275, -122.1697),
    "stanfordvl": ("Stanford University", "US", "Stanford, CA", 37.4275, -122.1697),
    "lecar-lab": ("Carnegie Mellon University", "US", "Pittsburgh, PA", 40.4432, -79.9428),
    "mit-biomimetics": ("MIT Biomimetic Robotics Lab", "US", "Cambridge, MA", 42.3601, -71.0942),
    "robotlocomotion": ("MIT / TRI", "US", "Cambridge, MA", 42.3601, -71.0942),
    "robotology": ("IIT", "IT", "Genoa", 44.4744, 8.9022),
    "robotis-git": ("ROBOTIS", "KR", "Seoul", 37.5608, 126.8266),
    "dyros": ("Seoul National Univ. (DYROS)", "KR", "Seoul", 37.4599, 126.9519),
    "jsk-ros-pkg": ("University of Tokyo (JSK)", "JP", "Tokyo", 35.7126, 139.7620),
    "stack-of-tasks": ("LAAS-CNRS", "FR", "Toulouse", 43.5621, 1.4773),
    "loco-3d": ("LAAS-CNRS", "FR", "Toulouse", 43.5621, 1.4773),
    "inria": ("Inria", "FR", "Paris", 48.8566, 2.3522),
    "pal-robotics": ("PAL Robotics", "ES", "Barcelona", 41.4040, 2.1924),
    "ros2": ("Open Robotics", "US", "Mountain View, CA", 37.3861, -122.0839),
    "ros-controls": ("ROS 2 Control", "DE", "Munich", 48.1351, 11.5820),
    "ros-planning": ("MoveIt / PickNik", "US", "Boulder, CO", 40.0150, -105.2705),
    "moveit": ("PickNik Robotics", "US", "Boulder, CO", 40.0150, -105.2705),
    "gazebosim": ("Open Robotics", "US", "Mountain View, CA", 37.3861, -122.0839),
    "open-rmf": ("Open Robotics (SG)", "SG", "Singapore", 1.3521, 103.8198),
    "osrf": ("Open Robotics", "US", "Mountain View, CA", 37.3861, -122.0839),
    "opendrivelab": ("Shanghai AI Lab", "CN", "Shanghai", 31.1869, 121.6080),
    "internrobotics": ("Shanghai AI Lab", "CN", "Shanghai", 31.1869, 121.6080),
    "thu-ml": ("Tsinghua University", "CN", "Beijing", 40.0020, 116.3267),
    "tsinghuarobotics": ("Tsinghua University", "CN", "Beijing", 40.0020, 116.3267),
    "baaivision": ("BAAI", "CN", "Beijing", 39.9920, 116.3100),
    "flagopen": ("BAAI", "CN", "Beijing", 39.9920, 116.3100),
    "x-humanoid": ("Beijing Humanoid Robot Center", "CN", "Beijing", 39.7918, 116.5110),
    "loongopen": ("Shanghai Humanoid Center", "CN", "Shanghai", 31.1869, 121.6080),
    "physical-intelligence": ("Physical Intelligence", "US", "San Francisco, CA", 37.7749, -122.4194),
    "openvla": ("Stanford / UC Berkeley", "US", "Stanford, CA", 37.4275, -122.1697),
    "allenai": ("Allen Institute for AI", "US", "Seattle, WA", 47.6531, -122.3502),
    "haosulab": ("UC San Diego (Su Lab)", "US", "La Jolla, CA", 32.8801, -117.2340),
    "microsoft": ("Microsoft Research", "US", "Redmond, WA", 47.6740, -122.1215),
    "boston-dynamics": ("Boston Dynamics", "US", "Waltham, MA", 42.3912, -71.2584),
    "bostondynamics": ("Boston Dynamics", "US", "Waltham, MA", 42.3912, -71.2584),
    "shadow-robot": ("Shadow Robot Company", "GB", "London", 51.5072, -0.1276),
    "ihmcrobotics": ("IHMC", "US", "Pensacola, FL", 30.4098, -87.2169),
    "anybotics": ("ANYbotics", "CH", "Zurich", 47.3769, 8.5417),
    "kscalelabs": ("K-Scale Labs", "US", "Palo Alto, CA", 37.4419, -122.1430),
    "galaxea-ai": ("Galaxea AI", "CN", "Beijing", 39.9929, 116.3103),
    "magiclab-robotics": ("MagicLab", "CN", "Suzhou", 31.2990, 120.5853),
    "therobotstudio": ("TheRobotStudio", "FR", "Paris", 48.8566, 2.3522),
    "cyberbotics": ("Cyberbotics (Webots)", "CH", "Lausanne", 46.5197, 6.6323),
    "coppeliarobotics": ("Coppelia Robotics", "CH", "Zurich", 47.3769, 8.5417),
    "dlr-rm": ("DLR", "DE", "Oberpfaffenhofen", 48.0867, 11.2800),
    "h2t": ("KIT (H2T)", "DE", "Karlsruhe", 49.0069, 8.4037),
    "tudelft": ("TU Delft", "NL", "Delft", 52.0116, 4.3571),
    "tum": ("TU Munich", "DE", "Munich", 48.1497, 11.5679),
    "epfl": ("EPFL", "CH", "Lausanne", 46.5191, 6.5668),
    "epfl-lasa": ("EPFL (LASA)", "CH", "Lausanne", 46.5191, 6.5668),
    "ut-austin": ("UT Austin", "US", "Austin, TX", 30.2849, -97.7341),
    "kaist": ("KAIST", "KR", "Daejeon", 36.3721, 127.3604),
    "rainbow-robotics": ("Rainbow Robotics", "KR", "Daejeon", 36.4250, 127.3920),
    "microsoft-robotics": ("Microsoft Research", "US", "Redmond, WA", 47.6740, -122.1215),
    "xiaomi-robotics": ("Xiaomi Robotics", "CN", "Beijing", 40.0566, 116.2995),
    "xiaomi": ("Xiaomi", "CN", "Beijing", 40.0566, 116.2995),
    "huawei": ("Huawei", "CN", "Shenzhen", 22.6510, 114.0600),
    "tencent-roboticsx": ("Tencent Robotics X", "CN", "Shenzhen", 22.5431, 114.0579),
    "astribot": ("Astribot", "CN", "Shenzhen", 22.5431, 114.0579),
    "dobot-arm": ("Dobot", "CN", "Shenzhen", 22.5431, 114.0579),
    "foxglove": ("Foxglove", "US", "San Francisco, CA", 37.7749, -122.4194),
    "rerun-io": ("Rerun", "SE", "Stockholm", 59.3293, 18.0686),
    "micro-ros": ("eProsima / micro-ROS", "ES", "Madrid", 40.4168, -3.7038),
    "eprosima": ("eProsima", "ES", "Madrid", 40.4168, -3.7038),
}

# Location text keyword -> (country_code, city, lat, lng)
LOC_KEYWORDS: list[tuple[str, str, str, float, float]] = [
    ("san francisco", "US", "San Francisco, CA", 37.7749, -122.4194),
    ("palo alto", "US", "Palo Alto, CA", 37.4419, -122.1430),
    ("stanford", "US", "Stanford, CA", 37.4275, -122.1697),
    ("berkeley", "US", "Berkeley, CA", 37.8719, -122.2585),
    ("mountain view", "US", "Mountain View, CA", 37.3861, -122.0839),
    ("santa clara", "US", "Santa Clara, CA", 37.3541, -121.9552),
    ("sunnyvale", "US", "Sunnyvale, CA", 37.3688, -122.0363),
    ("menlo park", "US", "Menlo Park, CA", 37.4529, -122.1817),
    ("san diego", "US", "San Diego, CA", 32.7157, -117.1611),
    ("la jolla", "US", "La Jolla, CA", 32.8801, -117.2340),
    ("los angeles", "US", "Los Angeles, CA", 34.0522, -118.2437),
    ("pasadena", "US", "Pasadena, CA", 34.1478, -118.1445),
    ("cambridge, ma", "US", "Cambridge, MA", 42.3736, -71.1097),
    ("boston", "US", "Boston, MA", 42.3601, -71.0589),
    ("pittsburgh", "US", "Pittsburgh, PA", 40.4406, -79.9959),
    ("seattle", "US", "Seattle, WA", 47.6062, -122.3321),
    ("austin", "US", "Austin, TX", 30.2672, -97.7431),
    ("new york", "US", "New York, NY", 40.7128, -74.0060),
    ("boulder", "US", "Boulder, CO", 40.0150, -105.2705),
    ("atlanta", "US", "Atlanta, GA", 33.7490, -84.3880),
    ("ann arbor", "US", "Ann Arbor, MI", 42.2808, -83.7430),
    ("philadelphia", "US", "Philadelphia, PA", 39.9526, -75.1652),
    ("chicago", "US", "Chicago, IL", 41.8781, -87.6298),
    ("ithaca", "US", "Ithaca, NY", 42.4440, -76.5019),
    ("champaign", "US", "Champaign, IL", 40.1164, -88.2434),
    ("urbana", "US", "Urbana, IL", 40.1106, -88.2073),
    ("california", "US", "San Francisco, CA", 37.7749, -122.4194),
    ("united states", "US", "San Francisco, CA", 37.7749, -122.4194),
    ("usa", "US", "San Francisco, CA", 37.7749, -122.4194),
    ("beijing", "CN", "Beijing", 39.9042, 116.4074),
    ("shanghai", "CN", "Shanghai", 31.2304, 121.4737),
    ("shenzhen", "CN", "Shenzhen", 22.5431, 114.0579),
    ("hangzhou", "CN", "Hangzhou", 30.2741, 120.1551),
    ("suzhou", "CN", "Suzhou", 31.2990, 120.5853),
    ("guangzhou", "CN", "Guangzhou", 23.1291, 113.2644),
    ("wuhan", "CN", "Wuhan", 30.5928, 114.3055),
    ("chengdu", "CN", "Chengdu", 30.5728, 104.0668),
    ("hefei", "CN", "Hefei", 31.8206, 117.2272),
    ("nanjing", "CN", "Nanjing", 32.0603, 118.7969),
    ("harbin", "CN", "Harbin", 45.8038, 126.5350),
    ("china", "CN", "Beijing", 39.9042, 116.4074),
    ("hong kong", "HK", "Hong Kong", 22.3193, 114.1694),
    ("taipei", "TW", "Taipei", 25.0330, 121.5654),
    ("taiwan", "TW", "Taipei", 25.0330, 121.5654),
    ("seoul", "KR", "Seoul", 37.5665, 126.9780),
    ("daejeon", "KR", "Daejeon", 36.3504, 127.3845),
    ("suwon", "KR", "Suwon", 37.2636, 127.0286),
    ("korea", "KR", "Seoul", 37.5665, 126.9780),
    ("tokyo", "JP", "Tokyo", 35.6762, 139.6503),
    ("osaka", "JP", "Osaka", 34.6937, 135.5023),
    ("kyoto", "JP", "Kyoto", 35.0116, 135.7681),
    ("tsukuba", "JP", "Tsukuba", 36.0835, 140.0764),
    ("japan", "JP", "Tokyo", 35.6762, 139.6503),
    ("singapore", "SG", "Singapore", 1.3521, 103.8198),
    ("zurich", "CH", "Zurich", 47.3769, 8.5417),
    ("zürich", "CH", "Zurich", 47.3769, 8.5417),
    ("lausanne", "CH", "Lausanne", 46.5197, 6.6323),
    ("switzerland", "CH", "Zurich", 47.3769, 8.5417),
    ("munich", "DE", "Munich", 48.1351, 11.5820),
    ("münchen", "DE", "Munich", 48.1351, 11.5820),
    ("berlin", "DE", "Berlin", 52.5200, 13.4050),
    ("karlsruhe", "DE", "Karlsruhe", 49.0069, 8.4037),
    ("stuttgart", "DE", "Stuttgart", 48.7758, 9.1829),
    ("darmstadt", "DE", "Darmstadt", 49.8728, 8.6512),
    ("germany", "DE", "Munich", 48.1351, 11.5820),
    ("paris", "FR", "Paris", 48.8566, 2.3522),
    ("toulouse", "FR", "Toulouse", 43.6047, 1.4442),
    ("bordeaux", "FR", "Bordeaux", 44.8378, -0.5792),
    ("lyon", "FR", "Lyon", 45.7640, 4.8357),
    ("france", "FR", "Paris", 48.8566, 2.3522),
    ("london", "GB", "London", 51.5072, -0.1276),
    ("oxford", "GB", "Oxford", 51.7520, -1.2577),
    ("cambridge, uk", "GB", "Cambridge", 52.2053, 0.1218),
    ("edinburgh", "GB", "Edinburgh", 55.9533, -3.1883),
    ("bristol", "GB", "Bristol", 51.4545, -2.5879),
    ("united kingdom", "GB", "London", 51.5072, -0.1276),
    ("uk", "GB", "London", 51.5072, -0.1276),
    ("genoa", "IT", "Genoa", 44.4056, 8.9463),
    ("genova", "IT", "Genoa", 44.4056, 8.9463),
    ("milan", "IT", "Milan", 45.4642, 9.1900),
    ("pisa", "IT", "Pisa", 43.7228, 10.4017),
    ("italy", "IT", "Milan", 45.4642, 9.1900),
    ("barcelona", "ES", "Barcelona", 41.3874, 2.1686),
    ("madrid", "ES", "Madrid", 40.4168, -3.7038),
    ("spain", "ES", "Madrid", 40.4168, -3.7038),
    ("delft", "NL", "Delft", 52.0116, 4.3571),
    ("amsterdam", "NL", "Amsterdam", 52.3676, 4.9041),
    ("netherlands", "NL", "Delft", 52.0116, 4.3571),
    ("stockholm", "SE", "Stockholm", 59.3293, 18.0686),
    ("sweden", "SE", "Stockholm", 59.3293, 18.0686),
    ("oslo", "NO", "Oslo", 59.9139, 10.7522),
    ("norway", "NO", "Oslo", 59.9139, 10.7522),
    ("helsinki", "FI", "Helsinki", 60.1699, 24.9384),
    ("finland", "FI", "Helsinki", 60.1699, 24.9384),
    ("copenhagen", "DK", "Copenhagen", 55.6761, 12.5683),
    ("denmark", "DK", "Copenhagen", 55.6761, 12.5683),
    ("vienna", "AT", "Vienna", 48.2082, 16.3738),
    ("austria", "AT", "Vienna", 48.2082, 16.3738),
    ("prague", "CZ", "Prague", 50.0755, 14.4378),
    ("warsaw", "PL", "Warsaw", 52.2297, 21.0122),
    ("poland", "PL", "Warsaw", 52.2297, 21.0122),
    ("belgium", "BE", "Brussels", 50.8503, 4.3517),
    ("toronto", "CA", "Toronto", 43.6532, -79.3832),
    ("montreal", "CA", "Montreal", 45.5017, -73.5673),
    ("vancouver", "CA", "Vancouver", 49.2827, -123.1207),
    ("canada", "CA", "Toronto", 43.6532, -79.3832),
    ("sydney", "AU", "Sydney", -33.8688, 151.2093),
    ("melbourne", "AU", "Melbourne", -37.8136, 144.9631),
    ("brisbane", "AU", "Brisbane", -27.4705, 153.0260),
    ("australia", "AU", "Sydney", -33.8688, 151.2093),
    ("tel aviv", "IL", "Tel Aviv", 32.0853, 34.7818),
    ("israel", "IL", "Tel Aviv", 32.0853, 34.7818),
    ("bangalore", "IN", "Bengaluru", 12.9716, 77.5946),
    ("bengaluru", "IN", "Bengaluru", 12.9716, 77.5946),
    ("delhi", "IN", "New Delhi", 28.6139, 77.2090),
    ("india", "IN", "Bengaluru", 12.9716, 77.5946),
    ("istanbul", "TR", "Istanbul", 41.0082, 28.9784),
    ("brazil", "BR", "São Paulo", -23.5505, -46.6333),
    ("são paulo", "BR", "São Paulo", -23.5505, -46.6333),
    ("mexico", "MX", "Mexico City", 19.4326, -99.1332),
    ("dubai", "AE", "Dubai", 25.2048, 55.2708),
    ("abu dhabi", "AE", "Abu Dhabi", 24.4539, 54.3773),
    ("riyadh", "SA", "Riyadh", 24.7136, 46.6753),
    ("moscow", "RU", "Moscow", 55.7558, 37.6173),
    ("kyiv", "UA", "Kyiv", 50.4501, 30.5234),
]

SEARCH_QUERIES: list[tuple[str, str]] = [
    ("humanoid robot stars:>35 archived:false fork:false", "open_hardware"),
    ("humanoid reinforcement learning stars:>25 archived:false fork:false", "simulation_rl"),
    ("vision-language-action robot stars:>25 archived:false fork:false", "vla_models"),
    ("dexterous hand robot stars:>25 archived:false fork:false", "open_hardware"),
    ("dexterous manipulation robot stars:>30 archived:false fork:false", "vla_models"),
    ("bipedal locomotion stars:>25 archived:false fork:false", "wbc_control"),
    ("whole-body control robot stars:>25 archived:false fork:false", "wbc_control"),
    ("robot teleoperation stars:>30 archived:false fork:false", "teleoperation"),
    ("quadruped robot ros2 stars:>25 archived:false fork:false", "wbc_control"),
    ("embodied ai robot stars:>50 archived:false fork:false", "vla_models"),
    ("robot dataset manipulation stars:>25 archived:false fork:false", "datasets"),
    ("unitree g1 OR h1 OR go2 stars:>25 archived:false fork:false", "simulation_rl"),
    ("mujoco humanoid OR legged stars:>20 archived:false fork:false", "simulation_rl"),
    ("isaac lab humanoid OR legged stars:>20 archived:false fork:false", "simulation_rl"),
    ("imitation learning robot manipulation stars:>30 archived:false fork:false", "vla_models"),
    ("tactile sensor robot stars:>30 archived:false fork:false", "open_hardware"),
]

ROBOTICS_ALLOW_RE = re.compile(
    r"\b(robot|robotics|humanoid|biped|bipedal|quadruped|legged|mujoco|isaac|ros2|ros 2|"
    r"teleop|teleoperation|retarget|dexterous|manipulat|vla|vision-language-action|"
    r"unitree|agibot|anymal|locomotion|embodied|actuator|urdf|mjcf|whole-body|wbc|"
    r"aloha|lerobot|openpi|gr00t|groot|tactile|gripper|exoskeleton)\b",
    re.IGNORECASE,
)

NOISE_BLOCK_RE = re.compile(
    r"\b(discord bot|telegram bot|trading bot|crypto|game engine|unity asset|blender addon|"
    r"minecraft|roblox|chatgpt wrapper|awesome-|interview questions|resume|homework)\b",
    re.IGNORECASE,
)


def parse_owner_repo(url: str) -> str | None:
    m = re.search(r"github\.com/([^/\s]+)/([^/\s#?]+)", url)
    if not m:
        return None
    owner, repo = m.group(1), m.group(2).removesuffix(".git")
    return f"{owner}/{repo}"


def gh_json(args: list[str]) -> Any:
    res = subprocess.run(
        ["gh", "api"] + args,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        timeout=60,
    )
    if res.returncode != 0:
        raise RuntimeError(res.stderr.strip()[:200])
    return json.loads(res.stdout)


def classify_repo(name: str, desc: str, topics: list[str], fallback_cat: str) -> str:
    text = f"{name} {desc} {' '.join(topics)}".lower()
    if any(k in text for k in ["teleop", "retarget", "aloha", "gello", "vr ", "apple vision", "mocap"]):
        return "teleoperation"
    if any(k in text for k in ["dataset", "benchmark", "colosseo", "robomind", "oxe", "open x"]):
        return "datasets"
    if any(k in text for k in ["vla", "vision-language-action", "diffusion policy", "imitation learning", "foundation model", "rt-1", "rt-2", "gr00t", "openpi", "lerobot"]):
        return "vla_models"
    if any(k in text for k in ["isaac", "mujoco", "gym", "sim-to-real", "sim2real", "simulation", "brax", "genesis", "gazebo", "habitat", "sapien", "bullet"]):
        return "simulation_rl"
    if any(k in text for k in ["mpc", "wbc", "whole-body", "pinocchio", "crocoddyl", "ros2", "ros 2", "control", "kinematics", "inverse kinematics", "moveit", "sdk"]):
        return "wbc_control"
    if any(k in text for k in ["hardware", "cad", "urdf", "3d print", "hand", "actuator", "servo", "humanoid robot", "open-source robot", "dynamixel", "biped"]):
        return "open_hardware"
    return fallback_cat


def geocode_owner(login: str, location_text: str | None) -> tuple[str, str, str, float, float] | None:
    lkey = login.lower()
    if lkey in ORG_GEO:
        return ORG_GEO[lkey]
    if location_text:
        lt = location_text.lower()
        for kw, cc, city, lat, lng in LOC_KEYWORDS:
            if kw in lt:
                return (login, cc, city, lat, lng)
    return None


def fetch_graphql_batch(full_names: list[str]) -> dict[str, dict[str, Any]]:
    fragments = []
    alias_map: dict[str, str] = {}
    for idx, fn in enumerate(full_names):
        parts = fn.split("/")
        if len(parts) != 2:
            continue
        owner, name = parts
        alias = f"r{idx}"
        alias_map[alias] = fn.lower()
        fragments.append(
            f'{alias}: repository(owner: "{owner}", name: "{name}") {{ '
            f"nameWithOwner url description stargazerCount forkCount pushedAt isArchived "
            f"primaryLanguage {{ name }} "
            f"licenseInfo {{ spdxId name }} "
            f"repositoryTopics(first: 10) {{ nodes {{ topic {{ name }} }} }} "
            f"owner {{ login ... on Organization {{ name location }} ... on User {{ name location }} }} "
            f"}}"
        )
    if not fragments:
        return {}
    query = "query { " + " ".join(fragments) + " }"
    res = subprocess.run(
        ["gh", "api", "graphql", "-f", f"query={query}"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        timeout=60,
    )
    if res.returncode != 0 and not res.stdout.strip():
        print(f"  [warn] graphql batch failed: {res.stderr.strip()[:160]}")
        return {}
    try:
        payload = json.loads(res.stdout)
    except json.JSONDecodeError:
        return {}
    data = payload.get("data") or {}
    out: dict[str, dict[str, Any]] = {}
    for alias, orig_key in alias_map.items():
        node = data.get(alias)
        if node and isinstance(node, dict):
            out[orig_key] = node
            out[node["nameWithOwner"].lower()] = node
    return out


def slug_id(full_name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", full_name.lower()).strip("-")


def main() -> None:
    existing: list[dict[str, Any]] = json.loads(OPENSOURCE_PATH.read_text(encoding="utf-8"))
    by_slug: dict[str, dict[str, Any]] = {}
    meta_hint: dict[str, dict[str, Any]] = {}

    for rec in existing:
        fn = parse_owner_repo(rec.get("repo_url", ""))
        if not fn:
            continue
        k = fn.lower()
        by_slug[k] = rec
        meta_hint[k] = {
            "full_name": fn,
            "id": rec["id"],
            "name": rec["name"],
            "category": rec["category"],
            "license": rec.get("license"),
            "org": rec.get("org"),
            "country_code": rec["country_code"],
            "city": rec.get("city", ""),
            "lat": rec["lat"],
            "lng": rec["lng"],
            "language": rec.get("language", ""),
            "platforms": rec.get("platforms", []),
            "summary": rec.get("summary", ""),
            "curated": True,
        }

    for fn, cat, org, cc, city, lat, lng, platforms in SEED_REPOS:
        k = fn.lower()
        if k in meta_hint:
            continue
        repo_name = fn.split("/")[-1]
        meta_hint[k] = {
            "full_name": fn,
            "id": f"gh-{slug_id(fn)}",
            "name": repo_name,
            "category": cat,
            "license": "",
            "org": org,
            "country_code": cc,
            "city": city,
            "lat": lat,
            "lng": lng,
            "language": "",
            "platforms": platforms,
            "summary": "",
            "curated": False,
        }

    print(f"Loaded {len(existing)} existing + seed total = {len(meta_hint)} repos before search.")

    discovered: dict[str, str] = {}
    for q, fallback_cat in SEARCH_QUERIES:
        print(f"-> Search: {q}")
        try:
            resp = gh_json([
                "-X", "GET", "search/repositories",
                "-f", f"q={q}",
                "-f", "sort=stars",
                "-f", "order=desc",
                "-f", "per_page=50",
            ])
            items = resp.get("items") or []
            added = 0
            for item in items:
                fn = item.get("full_name") or ""
                if not fn or fn.lower() in meta_hint or fn.lower() in discovered:
                    continue
                desc = item.get("description") or ""
                topics = item.get("topics") or []
                blob = f"{fn} {desc} {' '.join(topics)}"
                if NOISE_BLOCK_RE.search(blob) or not ROBOTICS_ALLOW_RE.search(blob):
                    continue
                discovered[fn.lower()] = fallback_cat
                meta_hint[fn.lower()] = {
                    "full_name": fn,
                    "id": f"gh-{slug_id(fn)}",
                    "name": item.get("name") or fn.split("/")[-1],
                    "category": classify_repo(fn, desc, topics, fallback_cat),
                    "license": ((item.get("license") or {}).get("spdx_id") or ""),
                    "org": (item.get("owner") or {}).get("login") or "",
                    "country_code": "",
                    "city": "",
                    "lat": None,
                    "lng": None,
                    "language": item.get("language") or "",
                    "platforms": [],
                    "summary": desc[:280],
                    "curated": False,
                    "discovered": True,
                }
                added += 1
            print(f"   +{added} relevant repos (of {len(items)} returned)")
        except Exception as e:
            print(f"   [warn] search failed: {e}")
        time.sleep(2.4)

    all_full_names = [v["full_name"] for v in meta_hint.values()]
    print(f"\nEnriching {len(all_full_names)} repos via GraphQL...")
    enriched: dict[str, dict[str, Any]] = {}
    batch_size = 35
    for i in range(0, len(all_full_names), batch_size):
        chunk = all_full_names[i : i + batch_size]
        res = fetch_graphql_batch(chunk)
        enriched.update(res)
        print(f"  enriched batch {i // batch_size + 1}/{(len(all_full_names) + batch_size - 1) // batch_size} (+{len(res)//2} nodes)")
        time.sleep(0.5)

    final_records: list[dict[str, Any]] = []
    seen_canonical: set[str] = set()
    skipped_unlocated = 0
    skipped_missing = 0

    for k, hint in meta_hint.items():
        node = enriched.get(k)
        if not node:
            # Keep original curated entries even if renamed/private
            if hint.get("curated"):
                rec = by_slug[k]
                canonical = rec["repo_url"].lower()
                if canonical not in seen_canonical:
                    seen_canonical.add(canonical)
                    final_records.append(rec)
            else:
                skipped_missing += 1
            continue

        canonical_name = node["nameWithOwner"]
        canonical_key = canonical_name.lower()
        if canonical_key in seen_canonical:
            continue

        owner_obj = node.get("owner") or {}
        owner_login = owner_obj.get("login") or ""
        owner_loc = owner_obj.get("location") or ""
        owner_name = owner_obj.get("name") or owner_login

        cc = hint.get("country_code") or ""
        city = hint.get("city") or ""
        lat = hint.get("lat")
        lng = hint.get("lng")
        org = hint.get("org") or owner_name

        if not cc or lat is None or lng is None:
            geo = geocode_owner(owner_login, owner_loc)
            if not geo:
                # Try description hints for major labs
                desc_l = (node.get("description") or "").lower()
                for lab_kw, l_cc, l_city, l_lat, l_lng in [
                    ("stanford", "US", "Stanford, CA", 37.4275, -122.1697),
                    ("berkeley", "US", "Berkeley, CA", 37.8719, -122.2585),
                    ("cmu", "US", "Pittsburgh, PA", 40.4432, -79.9428),
                    ("carnegie mellon", "US", "Pittsburgh, PA", 40.4432, -79.9428),
                    ("mit ", "US", "Cambridge, MA", 42.3601, -71.0942),
                    ("eth zurich", "CH", "Zurich", 47.3769, 8.5417),
                    ("tsinghua", "CN", "Beijing", 40.0020, 116.3267),
                    ("peking", "CN", "Beijing", 39.9929, 116.3103),
                    ("shanghai", "CN", "Shanghai", 31.2304, 121.4737),
                    ("shenzhen", "CN", "Shenzhen", 22.5431, 114.0579),
                    ("unitree", "CN", "Hangzhou", 30.2084, 120.2120),
                    ("kaist", "KR", "Daejeon", 36.3721, 127.3604),
                    ("seoul national", "KR", "Seoul", 37.4599, 126.9519),
                    ("tokyo", "JP", "Tokyo", 35.7126, 139.7620),
                    ("nvidia", "US", "Santa Clara, CA", 37.3708, -121.9675),
                    ("deepmind", "GB", "London", 51.5330, -0.1258),
                    ("oxford", "GB", "Oxford", 51.7520, -1.2577),
                    ("inria", "FR", "Paris", 48.8566, 2.3522),
                    ("tu delft", "NL", "Delft", 52.0116, 4.3571),
                    ("hku", "HK", "Hong Kong", 22.2840, 114.1378),
                    ("nus", "SG", "Singapore", 1.2966, 103.7764),
                ]:
                    if lab_kw in desc_l:
                        geo = (owner_name, l_cc, l_city, l_lat, l_lng)
                        break
            if not geo:
                skipped_unlocated += 1
                continue
            org_guess, cc, city, lat, lng = geo
            if not hint.get("org") or hint.get("org") == owner_login:
                org = org_guess if org_guess != owner_login else owner_name

        # Skip low-star discovered noise
        stars = int(node.get("stargazerCount") or 0)
        if hint.get("discovered") and stars < 30:
            continue

        topics = [
            t["topic"]["name"]
            for t in ((node.get("repositoryTopics") or {}).get("nodes") or [])
            if t and t.get("topic") and t["topic"].get("name")
        ][:8]

        spdx = ((node.get("licenseInfo") or {}).get("spdxId") or "").strip()
        lic = hint.get("license") if hint.get("curated") and hint.get("license") else (spdx or hint.get("license") or "See repo")
        if lic == "NOASSERTION":
            lic = "Custom"

        lang = (node.get("primaryLanguage") or {}).get("name") or hint.get("language") or "Multi"
        desc = (node.get("description") or "").strip()
        summary = hint["summary"] if hint.get("curated") and hint.get("summary") else (desc or f"Open-source robotics repository ({canonical_name}).")
        summary = re.sub(r"\s+", " ", summary)[:300]
        pushed = (node.get("pushedAt") or "")[:10]

        category = hint["category"] if hint.get("curated") else classify_repo(canonical_name, summary, topics, hint["category"])
        platforms = hint.get("platforms") or []
        if not platforms:
            for p_kw, p_label in [
                ("g1", "Unitree G1"),
                ("h1", "Unitree H1"),
                ("go2", "Unitree Go2"),
                ("go1", "Unitree Go1"),
                ("anymal", "ANYmal"),
                ("aloha", "ALOHA"),
                ("so-100", "SO-100"),
                ("franka", "Franka"),
                ("icub", "iCub"),
                ("talos", "TALOS"),
                ("booster", "Booster T1"),
                ("toddlerbot", "ToddlerBot"),
                ("tron", "TRON 1"),
                ("gr-1", "Fourier GR-1"),
            ]:
                if p_kw in f"{canonical_name} {summary}".lower() and p_label not in platforms:
                    platforms.append(p_label)
            if not platforms:
                platforms = ["Multi-robot"]

        seen_canonical.add(canonical_key)
        final_records.append({
            "id": hint["id"] if hint.get("curated") else f"gh-{slug_id(canonical_name)}",
            "name": hint["name"] if hint.get("curated") else canonical_name.split("/")[-1],
            "repo_url": f"https://github.com/{canonical_name}",
            "category": category,
            "license": lic,
            "org": org,
            "country_code": cc,
            "city": city,
            "lat": round(float(lat), 4),
            "lng": round(float(lng), 4),
            "language": hint["language"] if hint.get("curated") and hint.get("language") else lang,
            "platforms": platforms[:5],
            "summary": summary,
            "stars": stars,
            "forks": int(node.get("forkCount") or 0),
            "pushed_at": pushed,
            "topics": topics,
        })

    # Ensure unique IDs
    used_ids: set[str] = set()
    for r in final_records:
        base_id = r["id"]
        cand = base_id
        n = 2
        while cand in used_ids:
            cand = f"{base_id}-{n}"
            n += 1
        r["id"] = cand
        used_ids.add(cand)

    final_records.sort(key=lambda x: (int(x.get("stars") or 0), x["name"].lower()), reverse=True)
    OPENSOURCE_PATH.write_text(json.dumps(final_records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"\nGitHub harvest complete:")
    print(f"  Saved repos        : {len(final_records)}")
    print(f"  Skipped unlocated  : {skipped_unlocated}")
    print(f"  Skipped missing    : {skipped_missing}")
    print(f"  Top 10 by stars:")
    for r in final_records[:10]:
        print(f"    {r.get('stars', 0):>6}★  {r['repo_url']} ({r['country_code']}, {r['category']})")


if __name__ == "__main__":
    main()
