# 02. ওপেন-সোর্স স্ট্যাক এবং রিপোজিটরি

> ডেটাসেট: `data/opensource.json` (GitHub স্টার, লাইসেন্স, বিষয়বস্তু এবং WGS84 সংস্থার স্থানাঙ্কসহ **286টি ট্র্যাক করা রিপোজিটরি**)।

## 1. বিভাগভিত্তিক বিভাজন

| বিভাগ | মূল বিষয় | প্রতিনিধিত্বমূলক রিপোজিটরি |
| :--- | :--- | :--- |
| `simulation_rl` | পদার্থবিজ্ঞান ও RL প্রশিক্ষণ | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | ভিশন-ল্যাঙ্গুয়েজ-অ্যাকশন | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | হোল-বডি কন্ট্রোল ও মিডলওয়্যার | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | বৃহৎ বাস্তব-বিশ্বের ট্র্যাজেক্টরি | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | VR / লিডার-ফলোয়ার ক্যাপচার | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | প্রিন্টযোগ্য / BOM হিউম্যানয়েড | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. ভৌগোলিক বণ্টন

- **যুক্তরাষ্ট্র (`US`)**: 114টি রিপোজিটরি (VLA ফাউন্ডেশন মডেল, সিমুলেশন ফ্রেমওয়ার্ক এবং ডেটাসেটে সবচেয়ে শক্তিশালী)।
- **চীন (`CN`)**: 88টি রিপোজিটরি (OEM-যুক্ত sim-to-real RL, SDK এবং বিচিত্র ডেটাসেটে সবচেয়ে শক্তিশালী)।
- **ইউরোপ (`FR`, `CH`, `GB`, `DE`)**: শক্তিশালী ডাইনামিক্স/মিডলওয়্যার কোর (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`)।

**Open source** ট্যাবের ভেতরে ব্রাউজ করুন, ফিল্টার করুন, স্টার অনুযায়ী সাজান এবং মানচিত্রে প্রতিটি সংস্থার অবস্থান দেখুন।
