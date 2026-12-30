#!/usr/bin/env python3
"""Generate 44s 124 BPM Cinema v2 audio with updated narration, tension break, sub drops, and whip SFX."""

from __future__ import annotations

import asyncio
import json
import math
import random
import subprocess
import wave
from array import array
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent
BUILD_AUDIO = ROOT / "build" / "audio"
REMOTION_AUDIO = ROOT / "remotion" / "public" / "audio"
TIMING_OUT = ROOT / "remotion" / "src" / "data" / "cinema_v2_timing.json"

SAMPLE_RATE = 48000
TOTAL_DURATION = 44.0
FPS = 30
VOICE = "en-US-AndrewNeural"
RATE = "+4%"

VO_LINES = [
    {"id": "c2_vo_01", "start": 0.45, "text": "The humanoid era is accelerating.", "display": "The humanoid era is accelerating."},
    {"id": "c2_vo_02", "start": 4.85, "text": "Ninety two nations. Over fourteen hundred live nodes.", "display": "92 nations. 1,413 live nodes."},
    {"id": "c2_vo_03", "start": 10.75, "text": "One hundred fifty two humanoids. Ninety one Tier One suppliers.", "display": "152 humanoids. 91 Tier-1 suppliers."},
    {"id": "c2_vo_04", "start": 16.05, "text": "In 2026, Vision Language Action exploded.", "display": "In 2026, Vision-Language-Action exploded."},
    {"id": "c2_vo_05", "start": 21.95, "text": "Every actuator. Every hand. Every hardware spec.", "display": "Every actuator. Every hand. Every hardware spec."},
    {"id": "c2_vo_06", "start": 27.05, "text": "Fifty years of history. Open source graphs. Eighty five robotics stocks.", "display": "50 years of history. Open-source graphs. 85 robotics stocks."},
    {"id": "c2_vo_07", "start": 33.15, "text": "Interactive roadmap. Full research docs in thirty languages.", "display": "Interactive roadmap. Full research docs in 30 languages."},
    {"id": "c2_vo_08", "start": 39.00, "text": "Global Humanoid Map.", "display": "Global Humanoid Map."},
]


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        text=True,
    ).strip()
    return float(out)


def write_stereo_wav(path: Path, left: array, right: array, norm_peak: float = 0.82) -> None:
    total = len(left)
    m = 0.0
    for i in range(total):
        al, ar = abs(left[i]), abs(right[i])
        if al > m: m = al
        if ar > m: m = ar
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


async def synth_vo(line: dict, out_path: Path) -> None:
    assert "\u2014" not in line["text"]
    for attempt in range(1, 4):
        try:
            comm = edge_tts.Communicate(line["text"], voice=VOICE, rate=RATE)
            await comm.save(str(out_path))
            if out_path.exists() and out_path.stat().st_size > 1000:
                return
        except Exception as exc:
            if attempt == 3:
                raise
            print(f"  [retry {attempt}] {line['id']}: {exc}")
            await asyncio.sleep(1.5 * attempt)


def synthesize_bgm(duration_sec: float, out_path: Path) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = int(math.ceil(duration_sec * sr))
    left = array("f", [0.0]) * total
    right = array("f", [0.0]) * total
    rng = random.Random(12402)

    bpm = 124.0
    beat_dur = 60.0 / bpm
    step16 = beat_dur / 4.0
    chord_dur = beat_dur * 4.0

    chords = [
        (43.65, [174.61, 207.65, 261.63, 349.23], [349.23, 415.30, 523.25, 698.46]),
        (34.65, [138.59, 174.61, 207.65, 261.63], [277.18, 349.23, 415.30, 523.25]),
        (51.91, [155.56, 207.65, 261.63, 311.13], [311.13, 415.30, 523.25, 622.25]),
        (38.89, [155.56, 196.00, 233.08, 311.13], [311.13, 392.00, 466.16, 622.25]),
    ]
    n_chords = int(math.ceil(duration_sec / chord_dur))
    for ci in range(n_chords):
        bass_f, pad_fs, arp_fs = chords[ci % len(chords)]
        t0 = ci * chord_dur
        s0 = int(t0 * sr)
        s1 = min(total, int((t0 + chord_dur) * sr))
        if s0 >= total: break

        for idx in range(s1 - s0):
            lt = idx * inv_sr
            gt = t0 + lt
            in_break = 15.65 <= gt <= 18.22
            bg = 0.24 if in_break else 1.0
            tg = 1.0
            if gt > 41.2:
                tg = max(0.0, 1.0 - (gt - 41.2) / 3.0) ** 1.4
            elif gt < 0.8:
                tg = 0.35 + 0.65 * (gt / 0.8)

            pos16 = (lt % step16) / step16
            ost = math.exp(-pos16 * 4.4)
            bass = (0.32 * math.sin(two_pi * bass_f * gt) + 0.14 * math.sin(two_pi * bass_f * 2 * gt) + 0.05 * math.sin(two_pi * bass_f * 3 * gt)) * (0.3 + 0.7 * ost) * bg
            pl = pr = 0.0
            for vi, f in enumerate(pad_fs):
                det = (vi - 1.5) * 0.55
                al, ar = two_pi * (f - det) * gt, two_pi * (f + det) * gt
                pl += 0.058 * math.sin(al) + 0.020 * math.sin(2 * al)
                pr += 0.058 * math.sin(ar) + 0.020 * math.sin(2 * ar)
            gi = s0 + idx
            left[gi] += (bass + pl * (0.55 if in_break else 1.0)) * tg
            right[gi] += (bass + pr * (0.55 if in_break else 1.0)) * tg

        for st in range(int(chord_dur / (beat_dur / 2.0))):
            nt0 = t0 + st * (beat_dur / 2.0)
            if nt0 >= duration_sec or (15.6 <= nt0 <= 18.22) or nt0 > 40.6: continue
            f = arp_fs[st % len(arp_fs)] * (1.5 if st == 7 else 1.0)
            pan = 0.22 if st % 2 == 0 else 0.78
            ns0 = int(nt0 * sr)
            nlen = min(int(0.28 * sr), total - ns0)
            for idx in range(nlen):
                nt = idx * inv_sr
                env = (1.0 - math.exp(-nt * 260.0)) * math.exp(-nt * 10.5)
                sig = (0.08 * math.sin(two_pi * f * nt) + 0.03 * math.sin(two_pi * f * 2 * nt)) * env
                left[ns0 + idx] += sig * (1.0 - pan * 0.7)
                right[ns0 + idx] += sig * (0.3 + pan * 0.7)

        for b in range(4):
            bt0 = t0 + b * beat_dur
            if bt0 >= duration_sec or (15.6 <= bt0 <= 18.20) or bt0 > 40.2: continue
            bs0 = int(bt0 * sr)
            if b % 2 == 0:
                klen = min(int(0.26 * sr), total - bs0)
                ph = 0.0
                for idx in range(klen):
                    nt = idx * inv_sr
                    ph += two_pi * (44.0 + 108.0 * math.exp(-nt * 32.0)) * inv_sr
                    v = 0.28 * math.sin(ph) * math.exp(-nt * 14.0) * (1.0 - math.exp(-nt * 400.0))
                    left[bs0 + idx] += v; right[bs0 + idx] += v
            else:
                slen = min(int(0.14 * sr), total - bs0)
                prev = 0.0
                for idx in range(slen):
                    nt = idx * inv_sr
                    n = rng.uniform(-1.0, 1.0)
                    hp = n - prev * 0.78; prev = n
                    v = (0.085 * hp * math.exp(-nt * 28.0) + 0.055 * math.sin(two_pi * 195 * nt) * math.exp(-nt * 36.0)) * (1.0 - math.exp(-nt * 500.0))
                    left[bs0 + idx] += v * 0.92; right[bs0 + idx] += v * 1.08

    write_stereo_wav(out_path, left, right, norm_peak=0.76)


def add_boom(l, r, ts, gain=0.62):
    sr, inv_sr, tp = SAMPLE_RATE, 1.0 / SAMPLE_RATE, 2.0 * math.pi
    s0 = max(0, int(ts * sr)); n = min(int(1.65 * sr), len(l) - s0)
    ph = 0.0; rng = random.Random(int(ts * 100))
    for i in range(n):
        nt = i * inv_sr; ph += tp * (34.0 + 115.0 * math.exp(-nt * 11.0)) * inv_sr
        v = (math.sin(ph) * (1.0 - math.exp(-nt * 320.0)) * math.exp(-nt * 2.5) + rng.uniform(-1, 1) * math.exp(-nt * 26.0) * 0.25) * gain
        l[s0 + i] += v; r[s0 + i] += v


def add_whip(l, r, ct, dur=0.34, gain=0.44, rng=None):
    rng = rng or random.Random(9)
    sr = SAMPLE_RATE
    s0 = max(0, int((ct - dur * 0.5) * sr)); n = min(int(dur * sr), len(l) - s0)
    lpl = lpr = pl = pr = 0.0
    for i in range(n):
        p = i / max(n - 1, 1); env = math.sin(math.pi * p) ** 1.35; cut = 0.05 + 0.32 * math.sin(math.pi * p)
        nl, nr = rng.uniform(-1, 1), rng.uniform(-1, 1)
        lpl += cut * (nl - lpl); lpr += cut * (nr - lpr)
        bl, br = lpl - pl * 0.62, lpr - pr * 0.62; pl, pr = lpl, lpr
        pan = 0.15 + 0.70 * p
        l[s0 + i] += bl * env * gain * (1.2 - pan); r[s0 + i] += br * env * gain * (0.2 + pan)


def add_riser(l, r, end_t, dur=1.55, gain=0.36):
    sr, inv_sr, tp = SAMPLE_RATE, 1.0 / SAMPLE_RATE, 2.0 * math.pi
    s0 = max(0, int((end_t - dur) * sr)); n = min(int(dur * sr), len(l) - s0)
    ph1 = ph2 = lp = 0.0; rng = random.Random(33)
    for i in range(n):
        p = i / max(n - 1, 1); env = (p ** 2.3) * (1.0 - max(0.0, (p - 0.96) / 0.04))
        f1 = 160.0 * (2.0 ** (p * 1.9)); ph1 += tp * f1 * inv_sr; ph2 += tp * f1 * 1.5 * inv_sr
        lp += (0.04 + 0.36 * p) * (rng.uniform(-1, 1) - lp)
        v = (0.34 * math.sin(ph1) + 0.18 * math.sin(ph2) + 0.48 * lp) * env * gain
        l[s0 + i] += v * 0.94; r[s0 + i] += v * 1.06


def add_slam(l, r, ts, gain=0.34):
    sr, inv_sr, tp = SAMPLE_RATE, 1.0 / SAMPLE_RATE, 2.0 * math.pi
    s0 = max(0, int(ts * sr)); n = min(int(0.22 * sr), len(l) - s0); ph = 0.0
    for i in range(n):
        nt = i * inv_sr; ph += tp * (55.0 + 180.0 * math.exp(-nt * 28.0)) * inv_sr
        v = math.sin(ph) * (1.0 - math.exp(-nt * 600.0)) * math.exp(-nt * 18.0) * gain
        l[s0 + i] += v; r[s0 + i] += v


def synthesize_sfx(duration_sec: float, out_path: Path) -> None:
    total = int(math.ceil(duration_sec * SAMPLE_RATE))
    l, r = array("f", [0.0]) * total, array("f", [0.0]) * total
    rng = random.Random(2028)

    for ts in (0.02, 0.80, 1.72, 2.58):
        add_slam(l, r, ts, 0.34)
    add_riser(l, r, 4.40, 1.40, 0.36); add_boom(l, r, 4.40, 0.66)
    add_riser(l, r, 18.30, 2.25, 0.44); add_boom(l, r, 18.30, 0.74)
    add_boom(l, r, 26.80, 0.54)
    add_riser(l, r, 38.40, 1.45, 0.36); add_boom(l, r, 38.40, 0.66)

    for ts in (4.40, 10.20, 15.60, 21.40, 26.80, 28.80, 30.80, 32.80, 35.60, 38.40):
        add_whip(l, r, ts, 0.34, 0.44, rng)
    write_stereo_wav(out_path, l, r, norm_peak=0.80)


async def main() -> None:
    BUILD_AUDIO.mkdir(parents=True, exist_ok=True)
    REMOTION_AUDIO.mkdir(parents=True, exist_ok=True)
    TIMING_OUT.parent.mkdir(parents=True, exist_ok=True)

    vo_entries = []
    for line in VO_LINES:
        mp3 = BUILD_AUDIO / f"{line['id']}.mp3"
        print(f"[VO] {line['id']}: {line['text']}")
        await synth_vo(line, mp3)
        dur = ffprobe_duration(mp3)
        vo_entries.append({
            "id": line["id"], "start": line["start"],
            "end": round(min(TOTAL_DURATION - 0.25, line["start"] + dur + 0.16), 3),
            "duration": round(dur, 3), "text": line["display"], "file": str(mp3),
        })
        print(f"  -> start={line['start']:.2f}s dur={dur:.2f}s")

    vo_mix = BUILD_AUDIO / "cinema_v2_vo_mix.wav"
    inputs, filters, labels = [], [], []
    for i, e in enumerate(vo_entries):
        inputs += ["-i", e["file"]]
        ms = int(round(e["start"] * 1000))
        filters.append(f"[{i}:a]aresample={SAMPLE_RATE},aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
        labels.append(f"[v{i}]")
    filters.append(f"{''.join(labels)}amix=inputs={len(vo_entries)}:normalize=0:duration=longest,apad=whole_dur={TOTAL_DURATION:.3f},atrim=0:{TOTAL_DURATION:.3f}[vo]")
    subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filters), "-map", "[vo]", "-c:a", "pcm_s16le", "-ar", str(SAMPLE_RATE), str(vo_mix)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    bgm = BUILD_AUDIO / "cinema_v2_bgm.wav"
    sfx = BUILD_AUDIO / "cinema_v2_sfx.wav"
    master = BUILD_AUDIO / "cinema_v2_master.wav"
    synthesize_bgm(TOTAL_DURATION + 0.4, bgm)
    synthesize_sfx(TOTAL_DURATION + 0.4, sfx)

    fc = (
        f"[0:a]aresample={SAMPLE_RATE},volume=0.40,lowpass=f=7600,atrim=0:{TOTAL_DURATION:.3f}[bgm];"
        f"[1:a]aresample={SAMPLE_RATE},asplit=2[vo_sc][vo_main];"
        f"[bgm][vo_sc]sidechaincompress=threshold=0.025:ratio=4.2:attack=110:release=420:makeup=1.0[bgm_duck];"
        f"[2:a]aresample={SAMPLE_RATE},volume=0.46,atrim=0:{TOTAL_DURATION:.3f}[sfx];"
        f"[vo_main]highpass=f=80,acompressor=threshold=-17dB:ratio=3.0:attack=12:release=120:makeup=1.6[vo_clean];"
        f"[bgm_duck][sfx][vo_clean]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    )
    subprocess.run(["ffmpeg", "-y", "-i", str(bgm), "-i", str(vo_mix), "-i", str(sfx), "-filter_complex", fc, "-map", "[out]", "-c:a", "pcm_s16le", "-ar", str(SAMPLE_RATE), str(master)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    pub = REMOTION_AUDIO / "cinema_v2_master.wav"
    pub.write_bytes(master.read_bytes())

    timing = {
        "fps": FPS, "total_duration": TOTAL_DURATION, "durationInFrames": int(TOTAL_DURATION * FPS),
        "bpm": 124, "captions": [{"start": e["start"], "end": e["end"], "text": e["text"]} for e in vo_entries],
    }
    TIMING_OUT.write_text(json.dumps(timing, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[DONE] {pub} dur={ffprobe_duration(master):.2f}s")


if __name__ == "__main__":
    asyncio.run(main())
