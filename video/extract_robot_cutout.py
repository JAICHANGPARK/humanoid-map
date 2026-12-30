#!/usr/bin/env python3
"""Extract a spotless transparent RGBA cutout of the detailed humanoid robot illustration."""

from __future__ import annotations

from collections import deque
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
SRC = REPO_ROOT / "docs" / "visuals" / "01_humanoid_bom_cutaway.png"
OUT = REPO_ROOT / "video" / "remotion" / "public" / "captures" / "humanoid_cutout_alpha.png"


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(SRC).convert("RGBA")
    # Generous full-robot crop excluding top headline & left/right body text
    # Measured visually from 1920x1280:
    # Leftmost hand ends around x=720; rightmost outstretched hand ends around x=1205
    # Head top around y=162; feet bottom around y=1110
    x0, y0, x1, y1 = 710, 155, 1215, 1112
    crop = im.crop((x0, y0, x1, y1))
    cw, ch = crop.size
    px = crop.load()

    # Sever thin horizontal leader lines sticking outward beyond the robot silhouette
    # by whitening 4px vertical cut slits right outside the silhouette (NEVER touching robot body!)
    def erase_box(ax: int, ay: int, bx: int, by: int) -> None:
        for y in range(max(0, ay), min(ch, by)):
            for x in range(max(0, ax), min(cw, bx)):
                px[x, y] = (255, 255, 255, 255)

    # 1) Leader line going right from head/ear (crop y~45..88, x > 282)
    erase_box(282, 35, cw, 110)
    # 2) Leader line going left from left shoulder/bicep (crop y~195..250, x < 85)
    erase_box(0, 195, 86, 255)
    # 3) Horizontal black leader line going right from chest PCB (crop y~270..315, x > 420)
    erase_box(420, 270, cw, 315)
    # 4) Dashed leader line going right from abdomen/battery (crop y~395..435, x > 432)
    erase_box(432, 395, cw, 435)
    # 5) Teal leader line going right from outstretched hand (crop y~500..540, x > 475)
    erase_box(475, 500, cw, 540)
    # 6) Blue dashed line going left from right thigh/shin (crop y~555..605, x < 42)
    erase_box(0, 555, 42, 610)
    # 7) Stray short line going right from calf (crop y~805..845, x > 348)
    erase_box(348, 800, cw, 855)
    # 8) Ground baseline below feet
    erase_box(0, ch - 8, cw, ch)

    # Border BFS flood-fill over exterior near-white background ONLY
    visited = bytearray(cw * ch)
    q: deque[tuple[int, int]] = deque()

    def is_bg(r: int, g: int, b: int) -> bool:
        return r >= 236 and g >= 236 and b >= 236

    for x in range(cw):
        for y in (0, ch - 1):
            r, g, b, _ = px[x, y]
            if is_bg(r, g, b):
                i = y * cw + x
                if not visited[i]:
                    visited[i] = 1
                    q.append((x, y))
    for y in range(ch):
        for x in (0, cw - 1):
            r, g, b, _ = px[x, y]
            if is_bg(r, g, b):
                i = y * cw + x
                if not visited[i]:
                    visited[i] = 1
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (255, 255, 255, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < cw and 0 <= ny < ch:
                i = ny * cw + nx
                if not visited[i]:
                    r, g, b, _ = px[nx, ny]
                    if is_bg(r, g, b):
                        visited[i] = 1
                        q.append((nx, ny))

    # Remove tiny disconnected floating islands (any severed leader-line stubs!)
    # Keep only the single largest connected non-transparent component (the whole robot!)
    comp_id = [0] * (cw * ch)
    sizes: dict[int, int] = {}
    cid = 0
    for y in range(ch):
        for x in range(cw):
            i = y * cw + x
            if px[x, y][3] > 0 and comp_id[i] == 0:
                cid += 1
                cnt = 0
                dq = deque([(x, y)])
                comp_id[i] = cid
                while dq:
                    cx, cy = dq.popleft()
                    cnt += 1
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < cw and 0 <= ny < ch:
                            ni = ny * cw + nx
                            if px[nx, ny][3] > 0 and comp_id[ni] == 0:
                                comp_id[ni] = cid
                                dq.append((nx, ny))
                sizes[cid] = cnt

    if sizes:
        main_cid = max(sizes, key=sizes.get)
        for y in range(ch):
            for x in range(cw):
                if comp_id[y * cw + x] != main_cid:
                    px[x, y] = (255, 255, 255, 0)

    # Soft 1px anti-alias on bright exterior edge pixels
    for y in range(1, ch - 1):
        for x in range(1, cw - 1):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            lum = (r + g + b) / 3.0
            if lum > 214:
                adj = sum(1 for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)) if px[nx, ny][3] == 0)
                if adj >= 1:
                    px[x, y] = (r, g, b, int(max(0, min(255, (240 - lum) / 26.0 * 255))))

    bbox = crop.getbbox()
    if bbox:
        crop = crop.crop(bbox)
    crop.save(OUT)
    print(f"[DONE] Saved spotless RGBA cutout: {OUT} size={crop.size}")

    qa = Image.new("RGB", (crop.width + 80, crop.height + 80), (226, 236, 252))
    qa.paste(crop, (40, 40), crop)
    qa.save(REPO_ROOT / "video" / "build" / "cutout_qa.png")


if __name__ == "__main__":
    main()
