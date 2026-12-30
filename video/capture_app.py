#!/usr/bin/env python3
"""Capture live 2x Retina screenshots & animated 3D globe sequence from web/dist."""

from __future__ import annotations

import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
REPO_ROOT = ROOT.parent
WEB_DIR = REPO_ROOT / "web"
CAPTURES_DIR = ROOT / "build" / "captures"
OUT_DIR = ROOT / "out"
CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT = 4173
BASE_URL = f"http://127.0.0.1:{PORT}/humanoid-map/"
GLOBE_FRAMES = 36


def wait_for_server(url: str, timeout: float = 20.0) -> None:
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(url, timeout=2.0) as resp:
                if resp.status == 200:
                    return
        except Exception:
            time.sleep(0.3)
    raise RuntimeError(f"Preview server did not respond at {url} within {timeout}s")


def wait_for_images(page, timeout_ms: int = 8000) -> None:
    page.evaluate(
        """async (timeoutMs) => {
            const imgs = Array.from(document.querySelectorAll('img'));
            const deadline = Date.now() + timeoutMs;
            await Promise.all(imgs.map(img => {
                if (img.complete) return Promise.resolve();
                return new Promise(resolve => {
                    const timer = setTimeout(resolve, Math.max(0, deadline - Date.now()));
                    img.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
                    img.addEventListener('error', () => { clearTimeout(timer); resolve(); }, { once: true });
                });
            }));
        }""",
        timeout_ms,
    )


def wait_for_map_settle(page, extra_ms: int = 2400) -> None:
    page.wait_for_selector("canvas.maplibregl-canvas", timeout=20000)
    page.wait_for_timeout(extra_ms)


def image_variance(path: Path) -> float:
    """Measure RGB std deviation to ensure captures are not blank/solid."""
    from PIL import Image, ImageStat

    img = Image.open(path).convert("RGB").resize((160, 96))
    stat = ImageStat.Stat(img)
    return sum(stat.stddev) / 3.0


def build_contact_sheet(paths: list[Path], out_path: Path, cols: int = 4) -> None:
    from PIL import Image, ImageDraw

    tw, th = 480, 286
    rows = (len(paths) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * th), (15, 20, 28))
    draw = ImageDraw.Draw(sheet)
    for idx, p in enumerate(paths):
        r, c = divmod(idx, cols)
        x, y = c * tw, r * th
        if p.exists():
            im = Image.open(p).convert("RGB")
            im.thumbnail((tw - 8, th - 26), Image.Resampling.LANCZOS)
            sheet.paste(im, (x + (tw - im.width) // 2, y + 4))
        draw.rectangle([x + 4, y + th - 22, x + tw - 4, y + th - 2], fill=(24, 30, 42))
        draw.text((x + 10, y + th - 19), p.name, fill=(235, 240, 248))
    sheet.save(out_path, quality=90)


def launch_browser(p, angle: str):
    return p.chromium.launch(
        executable_path=CHROME_PATH,
        headless=True,
        args=[
            "--use-gl=angle",
            f"--use-angle={angle}",
            "--enable-webgl",
            "--ignore-gpu-blocklist",
            "--no-sandbox",
            "--disable-dev-shm-usage",
        ],
    )


def run_captures(angle: str) -> None:
    CAPTURES_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        print(f"[BROWSER] Launching Chrome with --use-angle={angle}...")
        browser = launch_browser(p, angle)
        try:
            context = browser.new_context(
                viewport={"width": 1440, "height": 860},
                device_scale_factor=2,
                color_scheme="light",
                locale="en-US",
            )
            page = context.new_page()
            page.on("pageerror", lambda err: print(f"[PAGEERROR] {err}"))

            # 1) Load Light Mode Atlas Globe (explicitly English)
            print("[CAPTURE] 1/10 Loading Atlas Light (English)...")
            page.goto(BASE_URL, wait_until="networkidle", timeout=45000)
            wait_for_map_settle(page, extra_ms=2600)
            page.locator("select.lang-select").select_option("en")
            page.wait_for_timeout(1200)
            atlas_light = CAPTURES_DIR / "atlas_light.png"
            page.screenshot(path=str(atlas_light))
            v_light = image_variance(atlas_light)
            print(f"  -> atlas_light.png stddev={v_light:.1f}")
            if v_light < 8.0:
                raise RuntimeError(f"Atlas canvas looks blank (stddev={v_light:.1f})")

            # 2) Toggle Dark Mode & capture 36 rotating 3D Globe frames
            print("[CAPTURE] 2/9 Toggling Dark Mode & capturing 36 globe frames...")
            theme_btn = page.locator("button.icon-btn").first
            theme_btn.click()
            page.wait_for_timeout(3400)
            canvas = page.locator("canvas.maplibregl-canvas")
            box = canvas.bounding_box()
            # Ensure nice initial globe rotation (centered around Eurasia/Americas edge)
            if box:
                cx = box["x"] + box["width"] * 0.50
                cy = box["y"] + box["height"] * 0.50
                page.mouse.move(cx, cy)
                page.mouse.down()
                page.mouse.move(cx - 120, cy, steps=8)
                page.mouse.up()
                page.wait_for_timeout(600)

            for i in range(GLOBE_FRAMES):
                # Gently drag globe horizontally for smooth living rotation
                if box and i > 0:
                    cx = box["x"] + box["width"] * 0.52
                    cy = box["y"] + box["height"] * 0.50
                    page.mouse.move(cx, cy)
                    page.mouse.down()
                    page.mouse.move(cx + 18, cy, steps=2)
                    page.mouse.up()
                page.wait_for_timeout(160)
                fp = CAPTURES_DIR / f"globe_dark_{i:02d}.png"
                page.screenshot(path=str(fp))
            v_dark = image_variance(CAPTURES_DIR / "globe_dark_00.png")
            print(f"  -> globe_dark_00..{GLOBE_FRAMES-1:02d}.png stddev={v_dark:.1f}")

            # 3) Korean Dark Mode Atlas
            print("[CAPTURE] 3/9 Capturing Korean Dark Mode...")
            page.locator("select.lang-select").select_option("ko")
            page.wait_for_timeout(2000)
            ko_path = CAPTURES_DIR / "locale_ko_dark.png"
            page.screenshot(path=str(ko_path))
            print(f"  -> locale_ko_dark.png stddev={image_variance(ko_path):.1f}")

            # Switch back to English Light for clean data views
            page.locator("select.lang-select").select_option("en")
            page.locator("button.icon-btn").first.click()
            page.wait_for_timeout(1000)

            # 4) Robots view
            print("[CAPTURE] 4/9 Capturing Robots view...")
            tabs = page.locator("nav.nav-tabs button.nav-tab")
            tabs.nth(1).click()
            page.wait_for_timeout(1500)
            wait_for_images(page, 6000)
            robots_path = CAPTURES_DIR / "robots_view.png"
            page.screenshot(path=str(robots_path))
            print(f"  -> robots_view.png stddev={image_variance(robots_path):.1f}")

            # 5) Research view
            print("[CAPTURE] 5/9 Capturing Research view...")
            tabs.nth(2).click()
            page.wait_for_timeout(1800)
            research_path = CAPTURES_DIR / "research_view.png"
            page.screenshot(path=str(research_path))
            print(f"  -> research_view.png stddev={image_variance(research_path):.1f}")

            # 6) Open Source view
            print("[CAPTURE] 6/9 Capturing Open Source view...")
            tabs.nth(3).click()
            page.wait_for_timeout(1400)
            os_path = CAPTURES_DIR / "opensource_view.png"
            page.screenshot(path=str(os_path))
            print(f"  -> opensource_view.png stddev={image_variance(os_path):.1f}")

            # 7) Capital view
            print("[CAPTURE] 7/9 Capturing Capital view...")
            tabs.nth(4).click()
            page.wait_for_timeout(1400)
            cap_path = CAPTURES_DIR / "capital_view.png"
            page.screenshot(path=str(cap_path))
            print(f"  -> capital_view.png stddev={image_variance(cap_path):.1f}")

            # 8) News view (wait for verified news thumbnails!)
            print("[CAPTURE] 8/9 Capturing News view...")
            tabs.nth(5).click()
            page.wait_for_timeout(2200)
            wait_for_images(page, 10000)
            page.wait_for_timeout(800)
            news_path = CAPTURES_DIR / "news_view.png"
            page.screenshot(path=str(news_path))
            print(f"  -> news_view.png stddev={image_variance(news_path):.1f}")

            # 9) Arabic RTL view (Robots tab in Arabic clearly shows RTL badge & mirrored layout!)
            print("[CAPTURE] 9/9 Capturing Arabic RTL view...")
            page.locator("select.lang-select").select_option("ar")
            page.wait_for_timeout(1200)
            tabs.nth(1).click()
            page.wait_for_timeout(1200)
            ar_path = CAPTURES_DIR / "locale_ar_rtl.png"
            page.screenshot(path=str(ar_path))
            rtl_attr = page.evaluate("document.documentElement.getAttribute('dir')")
            print(f"  -> locale_ar_rtl.png dir={rtl_attr} stddev={image_variance(ar_path):.1f}")

            # 10) Civ 4X Hex World Map (fresh URL with ?view=civ in English!)
            print("[CAPTURE] 10/10 Capturing Civ 4X Hex World Map (English)...")
            page.locator("select.lang-select").select_option("en")
            page.wait_for_timeout(400)
            page.goto(f"{BASE_URL}?view=civ", wait_until="networkidle", timeout=45000)
            page.wait_for_selector("canvas.civ-canvas", timeout=20000)
            page.locator("select.lang-select").select_option("en")
            page.wait_for_timeout(2400)
            civ_path = CAPTURES_DIR / "civ_hex.png"
            page.screenshot(path=str(civ_path))
            print(f"  -> civ_hex.png stddev={image_variance(civ_path):.1f}")

        finally:
            browser.close()


def main() -> None:
    CAPTURES_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Copy publication visuals from docs/visuals/
    for fname in (
        "01_humanoid_bom_cutaway.png",
        "02_research_surge_small_multiples.png",
    ):
        src = REPO_ROOT / "docs" / "visuals" / fname
        if src.exists():
            shutil.copy2(src, CAPTURES_DIR / fname)
            print(f"[COPY] {fname} -> {CAPTURES_DIR / fname}")

    print("[SERVER] Starting vite preview on 127.0.0.1:4173...")
    proc = subprocess.Popen(
        ["npx", "vite", "preview", "--port", str(PORT), "--host", "127.0.0.1", "--strictPort"],
        cwd=str(WEB_DIR),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    try:
        wait_for_server(BASE_URL, timeout=25.0)
        print(f"[SERVER] Ready at {BASE_URL}")
        try:
            run_captures("metal")
        except Exception as exc:
            print(f"[WARN] Metal capture failed ({exc}); falling back to swiftshader...")
            run_captures("swiftshader")
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()
        print("[SERVER] Stopped cleanly.")

    # Build QA contact sheet of key captures
    sample_files = [
        CAPTURES_DIR / "globe_dark_00.png",
        CAPTURES_DIR / "globe_dark_24.png",
        CAPTURES_DIR / "atlas_light.png",
        CAPTURES_DIR / "civ_hex.png",
        CAPTURES_DIR / "robots_view.png",
        CAPTURES_DIR / "research_view.png",
        CAPTURES_DIR / "opensource_view.png",
        CAPTURES_DIR / "capital_view.png",
        CAPTURES_DIR / "news_view.png",
        CAPTURES_DIR / "locale_ko_dark.png",
        CAPTURES_DIR / "locale_ar_rtl.png",
        CAPTURES_DIR / "01_humanoid_bom_cutaway.png",
    ]
    sheet_path = OUT_DIR / "captures_sheet.jpg"
    build_contact_sheet(sample_files, sheet_path, cols=4)
    print(f"[QA] Built capture contact sheet: {sheet_path}")


if __name__ == "__main__":
    main()
