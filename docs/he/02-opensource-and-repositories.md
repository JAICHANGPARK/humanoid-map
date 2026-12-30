# 02. מחסנית הקוד הפתוח ומאגרי קוד

> מערך נתונים: `data/opensource.json` (**286 מאגרים במעקב** עם כוכבי GitHub, רישיונות, נושאים וקואורדינטות WGS84 של ארגונים).

## 1. חלוקה לפי קטגוריות

| קטגוריה | מוקד | מאגרים מייצגים |
| :--- | :--- | :--- |
| `simulation_rl` | פיזיקה ואימון RL | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | ראייה-שפה-פעולה (VLA) | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | בקרת גוף מלא ותוכנת תווך | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | מסלולי תנועה גדולים מהעולם האמיתי | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | לכידה ב-VR / מוביל-עוקב | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | הומנואידים להדפסה / עם BOM פתוח | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. התפלגות גאוגרפית

- **ארצות הברית (`US`)**: 114 מאגרים (חזקה במיוחד במודלי בסיס VLA, תשתיות סימולציה ומערכי נתונים).
- **סין (`CN`)**: 88 מאגרים (חזקה במיוחד ב-sim-to-real RL המשולב אצל יצרני OEM, ערכות SDK ומערכי נתונים הטרוגניים).
- **אירופה (`FR`, `CH`, `GB`, `DE`)**: ליבות חזקות לדינמיקה ותוכנת תווך (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

ניתן לעיין, לסנן, למיין לפי כוכבים ולאתר כל ארגון על המפה בתוך לשונית **קוד פתוח (Open source)**.
