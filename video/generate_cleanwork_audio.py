#!/usr/bin/env python3
"""Generate 34s airy minimalist #cleanwork audio (108 BPM felt-piano/marimba plucks + tactile UI clicks)."""

from __future__ import annotations

import math
import random
import subprocess
import wave
from array import array
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BUILD_AUDIO = ROOT / "build" / "audio"
REMOTION_AUDIO = ROOT / "remotion" / "public" / "audio"

SAMPLE_RATE = 48000
DURATION = 34.0


def write_stereo_wav(path: Path, left: array, right: array, norm_peak: float = 0.78) -> None:
    total = len(left)
    m = 0.0
    for i in range(total):
        al, ar = abs(left[i]), abs(right[i])
        if al > m:
            m = al
        if ar > m:
            m = ar
    g = norm_peak / max(m, 1e-6)
    pcm = array("h")
    for i in range(total):
        pcm.append(int(max(-0.98, min(0.98, left[i] * g)) * 32767))
        pcm.append(int(max(-0.98, min(0.98, right[i] * g)) * 32767))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


def add_pluck(left: array, right: array, t0: float, freq: float, dur: float = 0.9, gain: float = 0.22, pan: float = 0.5) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int(t0 * sr))
    n = min(int(dur * sr), total - s0)
    for i in range(n):
        nt = i * inv_sr
        env = (1.0 - math.exp(-nt * 160.0)) * math.exp(-nt * 4.2)
        # Warm felt-piano / glassy Rhodes blend
        sig = (
            0.70 * math.sin(two_pi * freq * nt)
            + 0.22 * math.sin(two_pi * freq * 2.0 * nt) * math.exp(-nt * 6.5)
            + 0.08 * math.sin(two_pi * freq * 3.0 * nt) * math.exp(-nt * 12.0)
        ) * env * gain
        gi = s0 + i
        left[gi] += sig * (1.0 - pan * 0.55)
        right[gi] += sig * (0.45 + pan * 0.55)


def add_mouse_click(left: array, right: array, t0: float, gain: float = 0.42, pan: float = 0.5) -> None:
    """Crisp tactile macOS-style double-transient mouse click."""
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    rng = random.Random(int(t0 * 1000))
    for off, amp, f in ((0.0, 1.0, 2600.0), (0.048, 0.58, 1950.0)):
        s0 = max(0, int((t0 + off) * sr))
        n = min(int(0.028 * sr), total - s0)
        for i in range(n):
            nt = i * inv_sr
            env = math.exp(-nt * 280.0)
            sig = (0.55 * math.sin(two_pi * f * nt) + 0.45 * rng.uniform(-1.0, 1.0)) * env * gain * amp
            gi = s0 + i
            left[gi] += sig * (1.0 - pan * 0.4)
            right[gi] += sig * (0.6 + pan * 0.4)


def add_silk_whoosh(left: array, right: array, center_t: float, dur: float = 0.36, gain: float = 0.26, rng=None) -> None:
    if rng is None:
        rng = random.Random(17)
    sr = SAMPLE_RATE
    total = len(left)
    s0 = max(0, int((center_t - dur * 0.5) * sr))
    n = min(int(dur * sr), total - s0)
    lp_l = lp_r = pl = pr = 0.0
    for i in range(n):
        p = i / max(n - 1, 1)
        env = math.sin(math.pi * p) ** 1.8
        cut = 0.03 + 0.16 * math.sin(math.pi * p)
        nl, nr = rng.uniform(-1.0, 1.0), rng.uniform(-1.0, 1.0)
        lp_l += cut * (nl - lp_l)
        lp_r += cut * (nr - lp_r)
        bl, br = lp_l - pl * 0.72, lp_r - pr * 0.72
        pl, pr = lp_l, lp_r
        pan = 0.28 + 0.44 * p
        gi = s0 + i
        left[gi] += bl * env * gain * (1.2 - pan)
        right[gi] += br * env * gain * (0.2 + pan)


def add_soft_pop(left: array, right: array, t0: float, f_hi: float = 1120.0, gain: float = 0.22, pan: float = 0.5) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int(t0 * sr))
    n = min(int(0.11 * sr), total - s0)
    ph = 0.0
    for i in range(n):
        nt = i * inv_sr
        f = f_hi * 0.52 + f_hi * 0.48 * math.exp(-nt * 42.0)
        ph += two_pi * f * inv_sr
        env = (1.0 - math.exp(-nt * 450.0)) * math.exp(-nt * 32.0)
        sig = math.sin(ph) * env * gain
        gi = s0 + i
        left[gi] += sig * (1.0 - pan * 0.5)
        right[gi] += sig * (0.5 + pan * 0.5)


def main() -> None:
    BUILD_AUDIO.mkdir(parents=True, exist_ok=True)
    REMOTION_AUDIO.mkdir(parents=True, exist_ok=True)

    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = int(math.ceil((DURATION + 0.2) * sr))
    left = array("f", [0.0]) * total
    right = array("f", [0.0]) * total
    rng = random.Random(202602)

    bpm = 108.0
    beat = 60.0 / bpm
    bar = beat * 4.0

    # Warm airy Apple/Figma progression: Cmaj9 -> Am9 -> Fmaj7 -> G6sus4
    chords = [
        (130.81, [261.63, 329.63, 392.00, 493.88, 587.33]),
        (110.00, [220.00, 261.63, 329.63, 392.00, 493.88]),
        (87.31,  [174.61, 220.00, 261.63, 329.63, 392.00]),
        (98.00,  [196.00, 246.94, 293.66, 329.63, 392.00]),
    ]

    n_bars = int(math.ceil(DURATION / bar))
    for bi in range(n_bars):
        bass_f, notes = chords[bi % len(chords)]
        t0 = bi * bar
        s0 = int(t0 * sr)
        s1 = min(total, int((t0 + bar) * sr))

        # Airy warm pad bed
        for idx in range(s1 - s0):
            lt = idx * inv_sr
            gt = t0 + lt
            att = min(1.0, lt / 0.55)
            rel = min(1.0, (bar - lt) / 0.55)
            env = 0.35 + 0.65 * (0.5 * (1.0 - math.cos(math.pi * att)) * 0.5 * (1.0 - math.cos(math.pi * rel)))
            pl = pr = 0.0
            for vi, f in enumerate(notes[:4]):
                det = (vi - 1.5) * 0.25
                pl += 0.036 * math.sin(two_pi * (f - det) * gt)
                pr += 0.036 * math.sin(two_pi * (f + det) * gt)
            sub = 0.12 * math.sin(two_pi * (bass_f * 0.5) * gt)
            gi = s0 + idx
            left[gi] += (sub + pl * env)
            right[gi] += (sub + pr * env)

        # Delicate felt-piano / marimba chord plucks
        for step_idx in range(8):
            pt = t0 + step_idx * (beat * 0.5)
            if pt >= DURATION - 0.6:
                continue
            f = notes[(step_idx + bi) % len(notes)]
            if step_idx % 4 == 0:
                add_pluck(left, right, pt, bass_f, dur=1.4, gain=0.14, pan=0.45)
            vel = 0.16 if step_idx % 2 == 0 else 0.095
            add_pluck(left, right, pt, f * (2.0 if step_idx == 7 else 1.0), dur=0.95, gain=vel, pan=0.25 + (step_idx % 4) * 0.16)

        # Soft tactile rim/finger-snap tick on beats 1 and 3
        for sb in (1, 3):
            tt = t0 + sb * beat
            if tt >= DURATION - 1.2:
                continue
            ts0 = int(tt * sr)
            tlen = min(int(0.06 * sr), total - ts0)
            prev = 0.0
            for i in range(tlen):
                nt = i * inv_sr
                n = rng.uniform(-1.0, 1.0)
                hp = n - prev * 0.88
                prev = n
                env = math.exp(-nt * 85.0)
                v = 0.032 * hp * env
                left[ts0 + i] += v * 0.9
                right[ts0 + i] += v * 1.1

    # Tactile micro-SFX synced to @Monisburst #cleanwork beat cues
    for wt in (4.0, 9.8, 15.2, 18.8, 24.4, 31.8):
        add_silk_whoosh(left, right, wt, dur=0.36, gain=0.24, rng=rng)

    # Crisp macOS mouse clicks (Beat 2 bounding-box stretch/click, Beat 3 card, Beat 6 bottom pill)
    for ct, pan in ((4.55, 0.62), (7.10, 0.56), (12.40, 0.72), (30.20, 0.76)):
        add_mouse_click(left, right, ct, gain=0.38, pan=pan)

    # Delicate pops on ● dot bounce, split badges & radial 12-node bloom
    add_soft_pop(left, right, 15.42, f_hi=980, gain=0.22, pan=0.42)
    for i in range(6):
        add_soft_pop(left, right, 10.6 + i * 0.12, f_hi=1040 + i * 65, gain=0.12, pan=0.68)
    for i in range(12):
        add_soft_pop(left, right, 24.85 + i * 0.11, f_hi=960 + i * 52, gain=0.11, pan=0.2 + (i % 5) * 0.15)

    # Smooth fade-in (0.8s) & fade-out (2.0s)
    for i in range(total):
        t = i * inv_sr
        fe = 1.0
        if t < 0.8:
            fe = 0.5 * (1.0 - math.cos(math.pi * (t / 0.8)))
        elif t > DURATION - 2.0:
            rem = max(0.0, (DURATION - t) / 2.0)
            fe = 0.5 * (1.0 - math.cos(math.pi * rem))
        left[i] *= fe
        right[i] *= fe

    raw_wav = BUILD_AUDIO / "cleanwork_raw.wav"
    master_wav = BUILD_AUDIO / "cleanwork_master.wav"
    write_stereo_wav(raw_wav, left, right, norm_peak=0.76)

    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", f"atrim=0:{DURATION:.2f},loudnorm=I=-15:TP=-1.5:LRA=9",
            "-c:a", "pcm_s16le", "-ar", str(SAMPLE_RATE), str(master_wav),
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    out_pub = REMOTION_AUDIO / "cleanwork_master.wav"
    out_pub.write_bytes(master_wav.read_bytes())
    print(f"[DONE] Saved {out_pub}")


if __name__ == "__main__":
    main()
