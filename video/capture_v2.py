#!/usr/bin/env python3
"""Capture fresh 2x Retina views of the updated web/dist (incl. History, Roadmap, Stocks, OSS Graph, Docs RTL)."""

from __future__ import annotations

import subprocess
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
REPO_ROOT = ROOT.parent
WEB_DIR = REPO_ROOT / "web"
CAP_DIR = ROOT / "remotion" / "public" / "captures_v2"
OUT_DIR = ROOT / "out"
CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT = 4174
BASE_URL = f"http://127.0.0.1:{PORT}/humanoid-map/"
GLOBE_FRAMES = 36


def wait_for_server(url: str, timeout: float = 25.0) -> None:
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(url, timeout=2.0) as resp:
                if resp.status == 200:
                    return
        except Exception:
            time.sleep(0.3)
    raise RuntimeError(f"Server did not respond at {url}")


def build_contact_sheet(paths: list[Path], out_path: Path, cols: int = 4) -> None:
    from PIL import Image, ImageDraw

    tw, th = 560, 336
    rows = (len(paths) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * th), (12, 16, 24))
    draw = ImageDraw.Draw(sheet)
    for idx, p in enumerate(paths):
        r, c = divmod(idx, cols)
        x, y = c * tw, r * th
        if p.exists():
            im = Image.open(p).convert("RGB")
            im.thumbnail((tw - 10, th - 28), Image.Resampling.LANCZOS)
            sheet.paste(im, (x + (tw - im.width) // 2, y + 4))
        draw.rectangle([x + 4, y + th - 24, x + tw - 4, y + th - 2], fill=(22, 29, 42))
        draw.text((x + 10, y + th - 20), p.name, fill=(235, 240, 248))
    sheet.save(out_path, quality=90)


def main() -> None:
    CAP_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    print(f"[SERVER] Starting vite preview on 127.0.0.1:{PORT}...")
    proc = subprocess.Popen(
        ["npx", "vite", "preview", "--port", str(PORT), "--host", "127.0.0.1", "--strictPort"],
        cwd=str(WEB_DIR),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    try:
        wait_for_server(BASE_URL, timeout=25.0)
        print(f"[SERVER] Ready at {BASE_URL}")

        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path=CHROME_PATH,
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=metal",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--no-sandbox",
                    "--disable-dev-shm-usage",
                ],
            )
            try:
                ctx = browser.new_context(
                    viewport={"width": 1440, "height": 860},
                    device_scale_factor=2,
                    color_scheme="light",
                    locale="en-US",
                )
                page = ctx.new_page()
                page.on("pageerror", lambda err: print(f"[PAGEERROR] {err}"))

                # 1) Load Atlas, switch to English + Dark Mode, capture 36 rotating 3D globe frames
                print("[1/7] Capturing 36 rotating English Dark 3D Globe frames...")
                page.goto(BASE_URL, wait_until="networkidle", timeout=45000)
                page.wait_for_selector("canvas.maplibregl-canvas", timeout=20000)
                page.wait_for_timeout(2000)
                page.locator("select.lang-select").select_option("en")
                page.wait_for_timeout(700)
                page.locator("button.icon-btn").first.click()
                page.wait_for_timeout(3200)

                canvas = page.locator("canvas.maplibregl-canvas")
                box = canvas.bounding_box()
                if box:
                    cx = box["x"] + box["width"] * 0.50
                    cy = box["y"] + box["height"] * 0.50
                    page.mouse.move(cx, cy)
                    page.mouse.down()
                    page.mouse.move(cx - 110, cy, steps=8)
                    page.mouse.up()
                    page.wait_for_timeout(500)

                for i in range(GLOBE_FRAMES):
                    if box and i > 0:
                        cx = box["x"] + box["width"] * 0.52
                        cy = box["y"] + box["height"] * 0.50
                        page.mouse.move(cx, cy)
                        page.mouse.down()
                        page.mouse.move(cx + 18, cy, steps=2)
                        page.mouse.up()
                    page.wait_for_timeout(140)
                    page.screenshot(path=str(CAP_DIR / f"v2_globe_{i:02d}.png"))
                print("  -> v2_globe_00..35.png done")

                # Switch to light mode for crisp data/graph views
                page.locator("button.icon-btn").first.click()
                page.wait_for_timeout(600)

                tabs = page.locator("nav.nav-tabs button.nav-tab")

                # 2) Open Source tab (index 3) — show new OSS Dependency Knowledge Graph!
                print("[2/7] Capturing Open Source + OSS Dependency Graph...")
                tabs.nth(3).click()
                page.wait_for_timeout(2200)
                page.screenshot(path=str(CAP_DIR / "v2_opensource.png"))

                # 3) Capital tab (index 4) — scroll to show Global Robotics Stocks (85)!
                print("[3/7] Capturing Capital & Global Robotics Stocks (85)...")
                tabs.nth(4).click()
                page.wait_for_timeout(1800)
                # Scroll main container to reveal StocksSection if it sits below fold
                page.evaluate("""() => {
                    const headings = Array.from(document.querySelectorAll('h2, h3, button, section'));
                    const target = headings.find(el => (el.textContent || '').toLowerCase().includes('stock'));
                    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
                }""")
                page.wait_for_timeout(900)
                page.screenshot(path=str(CAP_DIR / "v2_capital_stocks.png"))

                # 4) History tab (index 6) — NEW 1973-2026 Timeline (294 milestones)!
                print("[4/7] Capturing History Timeline (1973-2026, 294 milestones)...")
                tabs.nth(6).click()
                page.wait_for_timeout(2000)
                page.screenshot(path=str(CAP_DIR / "v2_history.png"))

                # 5) Roadmap tab (index 7) — NEW Interactive Roadmap & OKF Knowledge Graph!
                print("[5/7] Capturing Roadmap & OKF Knowledge Graph...")
                tabs.nth(7).click()
                page.wait_for_timeout(2000)
                page.screenshot(path=str(CAP_DIR / "v2_roadmap.png"))

                # 6) Docs tab in Arabic RTL (index 9) — NEW 30-Language Full Research Docs!
                print("[6/7] Capturing Arabic RTL Research Docs...")
                page.locator("select.lang-select").select_option("ar")
                page.wait_for_timeout(900)
                tabs.nth(9).click()
                page.wait_for_timeout(2200)
                dir_attr = page.evaluate("document.documentElement.getAttribute('dir')")
                print(f"  -> Arabic docs dir={dir_attr}")
                page.screenshot(path=str(CAP_DIR / "v2_docs_ar_rtl.png"))

                # 7) Upgraded Civ 4X Hex World Map (English!)
                print("[7/7] Capturing upgraded Civ 4X Hex World Map...")
                page.locator("select.lang-select").select_option("en")
                page.wait_for_timeout(400)
                page.goto(f"{BASE_URL}?view=civ", wait_until="networkidle", timeout=45000)
                page.wait_for_selector("canvas.civ-canvas", timeout=20000)
                page.locator("select.lang-select").select_option("en")
                page.wait_for_timeout(2500)
                page.screenshot(path=str(CAP_DIR / "v2_civ_hex.png"))

            finally:
                browser.close()
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()
        print("[SERVER] Stopped cleanly.")

    sheet = OUT_DIR / "v2_captures_sheet.jpg"
    build_contact_sheet(
        [
            CAP_DIR / "v2_globe_00.png",
            CAP_DIR / "v2_globe_24.png",
            CAP_DIR / "v2_civ_hex.png",
            CAP_DIR / "v2_opensource.png",
            CAP_DIR / "v2_capital_stocks.png",
            CAP_DIR / "v2_history.png",
            CAP_DIR / "v2_roadmap.png",
            CAP_DIR / "v2_docs_ar_rtl.png",
        ],
        sheet,
        cols=4,
    )
    print(f"[QA] Built {sheet}")


if __name__ == "__main__":
    main()
