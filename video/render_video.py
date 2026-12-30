#!/usr/bin/env python3
"""Render deterministic 1920x1080 @ 30fps intro video via Playwright CDP -> ffmpeg."""

from __future__ import annotations

import argparse
import base64
import functools
import http.server
import json
import socketserver
import subprocess
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
TIMING_PATH = ROOT / "build" / "timing.json"
MASTER_MIX_PATH = ROOT / "build" / "audio" / "master_mix.wav"
OUT_DIR = ROOT / "out"
STILLS_DIR = ROOT / "build" / "stills"
PREVIEW_SHEET = OUT_DIR / "preview_stills_sheet.jpg"
OUTPUT_MP4 = OUT_DIR / "humanoid-map-intro.mp4"
QA_SHEET = OUT_DIR / "qa_contact_sheet.jpg"
CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


def start_local_server(directory: Path) -> tuple[socketserver.TCPServer, int]:
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def build_grid_sheet(image_paths: list[Path], labels: list[str], out_path: Path, cols: int = 4) -> None:
    from PIL import Image, ImageDraw

    tw, th = 640, 384
    rows = (len(image_paths) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * th), (12, 16, 24))
    draw = ImageDraw.Draw(sheet)
    for idx, (p, lbl) in enumerate(zip(image_paths, labels)):
        r, c = divmod(idx, cols)
        x, y = c * tw, r * th
        if p.exists():
            im = Image.open(p).convert("RGB")
            im.thumbnail((tw - 10, th - 30), Image.Resampling.LANCZOS)
            sheet.paste(im, (x + (tw - im.width) // 2, y + 4))
        draw.rectangle([x + 5, y + th - 25, x + tw - 5, y + th - 3], fill=(22, 29, 42))
        draw.text((x + 12, y + th - 21), lbl, fill=(235, 242, 250))
    sheet.save(out_path, quality=92)


def render_preview_stills(page, timing: dict) -> None:
    STILLS_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    paths: list[Path] = []
    labels: list[str] = []
    for sc in timing["scenes"]:
        # Sample right around midpoint where animations & captions are cleanly settled
        t_mid = sc["start"] + sc["duration"] * 0.56
        page.evaluate(f"window.renderAt({t_mid:.4f})")
        # Wait 1 frame for image src swaps (e.g. globe sequence)
        page.wait_for_timeout(120)
        out_p = STILLS_DIR / f"{sc['id']}_mid.png"
        page.screenshot(path=str(out_p))
        paths.append(out_p)
        labels.append(f"{sc['id']} @ {t_mid:.1f}s - {sc['title']}")
        print(f"[STILL] {out_p.name} ({t_mid:.2f}s)")
    build_grid_sheet(paths, labels, PREVIEW_SHEET, cols=4)
    print(f"[QA] Wrote preview contact sheet: {PREVIEW_SHEET}")


def render_full_video(page, cdp, timing: dict) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    fps = int(timing.get("fps", 30))
    total_dur = float(timing["total_duration"])
    total_frames = int(round(total_dur * fps))
    print(f"[RENDER] Rendering {total_frames} frames @ {fps} fps ({total_dur:.2f}s) -> {OUTPUT_MP4}")

    cmd = [
        "ffmpeg",
        "-y",
        "-f",
        "image2pipe",
        "-vcodec",
        "mjpeg",
        "-framerate",
        str(fps),
        "-i",
        "-",
        "-i",
        str(MASTER_MIX_PATH),
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        "18",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-ar",
        "48000",
        "-shortest",
        "-movflags",
        "+faststart",
        str(OUTPUT_MP4),
    ]
    ff = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert ff.stdin is not None

    t0 = time.time()
    try:
        for idx in range(total_frames):
            t_sec = idx / fps
            page.evaluate(f"window.renderAt({t_sec:.5f})")
            # Ensure decoded globe image frame is flushed on scene_02
            shot = cdp.send(
                "Page.captureScreenshot",
                {"format": "jpeg", "quality": 95, "optimizeForSpeed": True},
            )
            ff.stdin.write(base64.b64decode(shot["data"]))
            if (idx + 1) % 150 == 0 or idx == total_frames - 1:
                elapsed = time.time() - t0
                rate = (idx + 1) / max(elapsed, 0.001)
                eta = (total_frames - (idx + 1)) / max(rate, 0.001)
                print(
                    f"  frame {idx + 1:4d}/{total_frames}  ({(idx + 1) / total_frames * 100:5.1f}%)  "
                    f"{rate:5.1f} fps  elapsed={elapsed:5.1f}s  eta={eta:5.1f}s"
                )
    finally:
        ff.stdin.close()
        stderr = ff.stderr.read().decode("utf-8", errors="replace") if ff.stderr else ""
        rc = ff.wait()
        if rc != 0:
            print(stderr)
            raise RuntimeError(f"ffmpeg failed with code {rc}")

    print(f"[DONE] Video saved to {OUTPUT_MP4} ({OUTPUT_MP4.stat().st_size / 1_048_576:.2f} MB)")


def extract_qa_sheet(mp4_path: Path, timing: dict) -> None:
    """Extract 9 representative frames directly from the final encoded MP4."""
    tmp_dir = ROOT / "build" / "qa_frames"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    dur = float(timing["total_duration"])
    sample_times = [dur * f for f in (0.04, 0.16, 0.28, 0.40, 0.52, 0.64, 0.76, 0.87, 0.96)]
    paths: list[Path] = []
    labels: list[str] = []
    for i, ts in enumerate(sample_times):
        fp = tmp_dir / f"qa_{i:02d}.png"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-ss",
                f"{ts:.2f}",
                "-i",
                str(mp4_path),
                "-frames:v",
                "1",
                str(fp),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        paths.append(fp)
        labels.append(f"MP4 @ {ts:.1f}s")
    build_grid_sheet(paths, labels, QA_SHEET, cols=3)
    print(f"[QA] Built final MP4 contact sheet: {QA_SHEET}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview-stills", action="store_true", help="Render 8 midpoint scene stills + QA sheet only")
    args = parser.parse_args()

    timing = json.loads(TIMING_PATH.read_text(encoding="utf-8"))
    httpd, port = start_local_server(ROOT)
    url = f"http://127.0.0.1:{port}/scene_composer.html"

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path=CHROME_PATH,
                headless=True,
                args=[
                    "--no-sandbox",
                    "--disable-dev-shm-usage",
                    "--disable-gpu-vsync",
                ],
            )
            try:
                context = browser.new_context(
                    viewport={"width": 1920, "height": 1080},
                    device_scale_factor=1,
                )
                page = context.new_page()
                page.goto(url, wait_until="networkidle", timeout=30000)
                # Ensure all images (including preloaded globe frames) finish decoding
                page.evaluate(
                    """async () => {
                        const imgs = Array.from(document.querySelectorAll('img'));
                        await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => {
                            img.onload = r; img.onerror = r;
                        })));
                    }"""
                )
                page.wait_for_timeout(1200)
                page.evaluate("(data) => window.initTimeline(data)", timing)
                cdp = context.new_cdp_session(page)

                if args.preview_stills:
                    render_preview_stills(page, timing)
                else:
                    render_full_video(page, cdp, timing)
            finally:
                browser.close()
    finally:
        httpd.shutdown()

    if not args.preview_stills and OUTPUT_MP4.exists():
        extract_qa_sheet(OUTPUT_MP4, timing)


if __name__ == "__main__":
    main()
