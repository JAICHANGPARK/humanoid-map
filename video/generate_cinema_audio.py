#!/usr/bin/env python3
"""Generate 39s 124 BPM cinematic trailer audio (dark synth BGM + sub drops + whip SFX + minimal VO)."""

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
TIMING_OUT = ROOT / "remotion" / "src" / "data" / "cinema_timing.json"

SAMPLE_RATE = 48000
TOTAL_DURATION = 39.0
FPS = 30
VOICE = "en-US-AndrewNeural"
RATE = "+4%"

VO_LINES = [
    {"id": "cinema_vo_01", "start": 0.45, "end_cap": 3.45, "text": "The humanoid era is accelerating."},
    {"id": "cinema_vo_02", "start": 5.00, "end_cap": 8.60, "text": "Ninety two nations. One living atlas.", "display": "92 nations. One living atlas."},
    {"id": "cinema_vo_03", "start": 11.05, "end_cap": 14.30, "text": "From 3D globe to 4X strategy.", "display": "From 3D globe to 4X strategy."},
    {"id": "cinema_vo_04", "start": 16.20, "end_cap": 20.60, "text": "In 2026, Vision Language Action exploded.", "display": "In 2026, Vision-Language-Action exploded."},
    {"id": "cinema_vo_05", "start": 22.25, "end_cap": 25.80, "text": "Every actuator. Every sensor. Every lab.", "display": "Every actuator. Every sensor. Every lab."},
    {"id": "cinema_vo_06", "start": 27.00, "end_cap": 32.10, "text": "Open source. Capital. Global news. Thirty languages.", "display": "Open source. Capital. Global news. 30 languages."},
    {"id": "cinema_vo_07", "start": 33.85, "end_cap": 36.85, "text": "Global Humanoid Map.", "display": "Global Humanoid Map."},
]


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def write_stereo_wav(path: Path, left: array, right: array, norm_peak: float = 0.82) -> None:
    max_amp = 0.0
    total = len(left)
    for i in range(total):
        al = abs(left[i])
        ar = abs(right[i])
        if al > max_amp:
            max_amp = al
        if ar > max_amp:
            max_amp = ar
    gain = norm_peak / max(max_amp, 1e-6)
    pcm = array("h")
    for i in range(total):
        lv = max(-0.98, min(0.98, left[i] * gain))
        rv = max(-0.98, min(0.98, right[i] * gain))
        pcm.append(int(lv * 32767))
        pcm.append(int(rv * 32767))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


async def synth_vo_line(line: dict, out_path: Path) -> None:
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


def synthesize_cinema_bgm(duration_sec: float, out_path: Path) -> None:
    """124 BPM dark-electronic cinematic trailer soundtrack (Fm -> Db -> Ab -> Eb)."""
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = int(math.ceil(duration_sec * sr))
    left = array("f", [0.0]) * total
    right = array("f", [0.0]) * total
    rng = random.Random(124)

    bpm = 124.0
    beat_dur = 60.0 / bpm
    step16 = beat_dur / 4.0
    chord_dur = beat_dur * 4.0  # 1 bar per chord for driving trailer feel

    # Trailer chord progression: Fm -> Db -> Ab -> Eb
    chords = [
        (43.65, [174.61, 207.65, 261.63, 349.23], [349.23, 415.30, 523.25, 698.46]),
        (34.65, [138.59, 174.61, 207.65, 261.63], [277.18, 349.23, 415.30, 523.25]),
        (51.91, [155.56, 207.65, 261.63, 311.13], [311.13, 415.30, 523.25, 622.25]),
        (38.89, [155.56, 196.00, 233.08, 311.13], [311.13, 392.00, 466.16, 622.25]),
    ]

    num_chords = int(math.ceil(duration_sec / chord_dur))
    for ci in range(num_chords):
        bass_f, pad_fs, arp_fs = chords[ci % len(chords)]
        t0 = ci * chord_dur
        s0 = int(t0 * sr)
        s1 = min(total, int((t0 + chord_dur) * sr))
        if s0 >= total:
            break

        for idx in range(s1 - s0):
            lt = idx * inv_sr
            gt = t0 + lt
            # Tension break right before Shot 4 VLA explosion (15.8s .. 18.45s)!
            in_break = 15.85 <= gt <= 18.42
            break_gain = 0.24 if in_break else 1.0
            # Quiet fade on finale tail after 36.2s
            tail_gain = 1.0
            if gt > 36.2:
                tail_gain = max(0.0, 1.0 - (gt - 36.2) / 3.0) ** 1.4
            elif gt < 0.8:
                tail_gain = 0.35 + 0.65 * (gt / 0.8)

            # Driving dark 16th-note analog bass ostinato
            pos16 = (lt % step16) / step16
            ost = math.exp(-pos16 * 4.4)
            bass_sig = (
                0.32 * math.sin(two_pi * bass_f * gt)
                + 0.14 * math.sin(two_pi * bass_f * 2.0 * gt)
                + 0.05 * math.sin(two_pi * bass_f * 3.0 * gt)
            ) * (0.30 + 0.70 * ost) * break_gain

            # Wide detuned dark brassy pad
            pl = 0.0
            pr = 0.0
            for vi, f in enumerate(pad_fs):
                det = (vi - 1.5) * 0.55
                al = two_pi * (f - det) * gt
                ar = two_pi * (f + det) * gt
                pl += 0.058 * math.sin(al) + 0.020 * math.sin(2.0 * al)
                pr += 0.058 * math.sin(ar) + 0.020 * math.sin(2.0 * ar)

            gi = s0 + idx
            g = tail_gain
            left[gi] += (bass_sig + pl * (0.55 if in_break else 1.0)) * g
            right[gi] += (bass_sig + pr * (0.55 if in_break else 1.0)) * g

        # High driving synth arp (muted during tension break!)
        n8 = int(chord_dur / (beat_dur / 2.0))
        for st in range(n8):
            nt0 = t0 + st * (beat_dur / 2.0)
            if nt0 >= duration_sec or (15.8 <= nt0 <= 18.42) or nt0 > 35.8:
                continue
            f = arp_fs[st % len(arp_fs)]
            if st == 7:
                f *= 1.5
            pan = 0.22 if st % 2 == 0 else 0.78
            ns0 = int(nt0 * sr)
            nlen = min(int(0.28 * sr), total - ns0)
            for idx in range(nlen):
                nt = idx * inv_sr
                env = (1.0 - math.exp(-nt * 260.0)) * math.exp(-nt * 10.5)
                sig = (0.08 * math.sin(two_pi * f * nt) + 0.03 * math.sin(two_pi * f * 2.0 * nt)) * env
                gi = ns0 + idx
                left[gi] += sig * (1.0 - pan * 0.7)
                right[gi] += sig * (0.3 + pan * 0.7)

        # Punchy 124 BPM trailer kick + crisp snare clap (paused during break!)
        for b in range(4):
            bt0 = t0 + b * beat_dur
            if bt0 >= duration_sec or (15.8 <= bt0 <= 18.40) or bt0 > 35.4:
                continue
            bs0 = int(bt0 * sr)
            if b % 2 == 0:
                klen = min(int(0.26 * sr), total - bs0)
                ph = 0.0
                for idx in range(klen):
                    nt = idx * inv_sr
                    freq = 44.0 + 108.0 * math.exp(-nt * 32.0)
                    ph += two_pi * freq * inv_sr
                    k_env = math.exp(-nt * 14.0) * (1.0 - math.exp(-nt * 400.0))
                    val = 0.28 * math.sin(ph) * k_env
                    left[bs0 + idx] += val
                    right[bs0 + idx] += val
            else:
                slen = min(int(0.14 * sr), total - bs0)
                prev = 0.0
                for idx in range(slen):
                    nt = idx * inv_sr
                    n = rng.uniform(-1.0, 1.0)
                    hp = n - prev * 0.78
                    prev = n
                    env = math.exp(-nt * 28.0) * (1.0 - math.exp(-nt * 500.0))
                    v = 0.085 * hp * env + 0.055 * math.sin(two_pi * 195.0 * nt) * math.exp(-nt * 36.0)
                    left[bs0 + idx] += v * 0.92
                    right[bs0 + idx] += v * 1.08

    write_stereo_wav(out_path, left, right, norm_peak=0.76)


def add_boom(left: array, right: array, t_sec: float, gain: float = 0.58) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int(t_sec * sr))
    n = min(int(1.65 * sr), total - s0)
    ph = 0.0
    rng = random.Random(int(t_sec * 100))
    for i in range(n):
        nt = i * inv_sr
        f = 34.0 + 115.0 * math.exp(-nt * 11.0)
        ph += two_pi * f * inv_sr
        env = (1.0 - math.exp(-nt * 320.0)) * math.exp(-nt * 2.5)
        punch = math.sin(ph) * env
        crisp = rng.uniform(-1.0, 1.0) * math.exp(-nt * 26.0) * 0.25
        v = (punch + crisp) * gain
        gi = s0 + i
        left[gi] += v
        right[gi] += v


def add_whip(left: array, right: array, center_t: float, dur: float = 0.34, gain: float = 0.42, rng=None) -> None:
    if rng is None:
        rng = random.Random(9)
    sr = SAMPLE_RATE
    total = len(left)
    s0 = max(0, int((center_t - dur * 0.5) * sr))
    n = min(int(dur * sr), total - s0)
    lp_l = lp_r = prev_l = prev_r = 0.0
    for i in range(n):
        p = i / max(n - 1, 1)
        env = math.sin(math.pi * p) ** 1.35
        cut = 0.05 + 0.32 * math.sin(math.pi * p)
        nl, nr = rng.uniform(-1.0, 1.0), rng.uniform(-1.0, 1.0)
        lp_l += cut * (nl - lp_l)
        lp_r += cut * (nr - lp_r)
        bl, br = lp_l - prev_l * 0.62, lp_r - prev_r * 0.62
        prev_l, prev_r = lp_l, lp_r
        pan = 0.15 + 0.70 * p
        gi = s0 + i
        left[gi] += bl * env * gain * (1.2 - pan)
        right[gi] += br * env * gain * (0.2 + pan)


def add_riser(left: array, right: array, end_t: float, dur: float = 1.6, gain: float = 0.34) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int((end_t - dur) * sr))
    n = min(int(dur * sr), total - s0)
    ph1 = ph2 = 0.0
    lp = 0.0
    rng = random.Random(31)
    for i in range(n):
        p = i / max(n - 1, 1)
        env = (p ** 2.3) * (1.0 - max(0.0, (p - 0.96) / 0.04))
        f1 = 160.0 * (2.0 ** (p * 1.9))
        ph1 += two_pi * f1 * inv_sr
        ph2 += two_pi * f1 * 1.5 * inv_sr
        noise = rng.uniform(-1.0, 1.0)
        lp += (0.04 + 0.36 * p) * (noise - lp)
        v = (0.34 * math.sin(ph1) + 0.18 * math.sin(ph2) + 0.48 * lp) * env * gain
        gi = s0 + i
        left[gi] += v * 0.94
        right[gi] += v * 1.06


def add_slam(left: array, right: array, t_sec: float, gain: float = 0.30) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int(t_sec * sr))
    n = min(int(0.22 * sr), total - s0)
    ph = 0.0
    for i in range(n):
        nt = i * inv_sr
        f = 55.0 + 180.0 * math.exp(-nt * 28.0)
        ph += two_pi * f * inv_sr
        env = (1.0 - math.exp(-nt * 600.0)) * math.exp(-nt * 18.0)
        v = math.sin(ph) * env * gain
        gi = s0 + i
        left[gi] += v
        right[gi] += v


def synthesize_cinema_sfx(duration_sec: float, out_path: Path) -> None:
    total = int(math.ceil(duration_sec * SAMPLE_RATE))
    left = array("f", [0.0]) * total
    right = array("f", [0.0]) * total
    rng = random.Random(2027)

    # Shot 1 kinetic word slams ("THE" / "HUMANOID" / "ERA" / "IS HERE.")
    for ts in (0.02, 0.80, 1.73, 2.60):
        add_slam(left, right, ts, gain=0.34)

    # Tension risers & massive sub-bass boom drops
    add_riser(left, right, 4.50, dur=1.45, gain=0.36)
    add_boom(left, right, 4.50, gain=0.66)  # Planet reveal

    add_riser(left, right, 18.50, dur=2.30, gain=0.42)
    add_boom(left, right, 18.50, gain=0.72)  # VLA 2026 SHOCKWAVE

    add_boom(left, right, 26.80, gain=0.52)  # Montage start

    add_riser(left, right, 33.20, dur=1.40, gain=0.36)
    add_boom(left, right, 33.20, gain=0.66)  # Monumental finale

    # Crisp whip-pan whooshes at every shot/beat cut
    for ts in (4.50, 10.50, 15.80, 21.80, 26.80, 28.30, 29.80, 31.30, 33.20):
        add_whip(left, right, ts, dur=0.34, gain=0.44, rng=rng)

    write_stereo_wav(out_path, left, right, norm_peak=0.80)


async def main() -> None:
    BUILD_AUDIO.mkdir(parents=True, exist_ok=True)
    REMOTION_AUDIO.mkdir(parents=True, exist_ok=True)
    TIMING_OUT.parent.mkdir(parents=True, exist_ok=True)

    # 1) Synthesize minimal trailer VO lines
    vo_entries = []
    for line in VO_LINES:
        mp3 = BUILD_AUDIO / f"{line['id']}.mp3"
        print(f"[VO] {line['id']}: {line['text']}")
        await synth_vo_line(line, mp3)
        dur = ffprobe_duration(mp3)
        vo_entries.append({
            "id": line["id"],
            "start": line["start"],
            "end": round(min(TOTAL_DURATION - 0.2, line["start"] + dur + 0.15), 3),
            "duration": round(dur, 3),
            "text": line.get("display", line["text"]),
            "file": str(mp3),
        })
        print(f"  -> start={line['start']:.2f}s dur={dur:.2f}s")

    # 2) Assemble VO track aligned to 39.0s timeline
    vo_mix = BUILD_AUDIO / "cinema_vo_mix.wav"
    inputs, filters, labels = [], [], []
    for i, e in enumerate(vo_entries):
        inputs += ["-i", e["file"]]
        ms = int(round(e["start"] * 1000))
        lbl = f"v{i}"
        filters.append(f"[{i}:a]aresample={SAMPLE_RATE},aformat=channel_layouts=stereo,adelay={ms}|{ms}[{lbl}]")
        labels.append(f"[{lbl}]")
    filters.append(
        f"{''.join(labels)}amix=inputs={len(vo_entries)}:normalize=0:duration=longest,"
        f"apad=whole_dur={TOTAL_DURATION:.3f},atrim=0:{TOTAL_DURATION:.3f}[vo]"
    )
    subprocess.run(
        ["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filters), "-map", "[vo]", "-c:a", "pcm_s16le", "-ar", str(SAMPLE_RATE), str(vo_mix)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )

    # 3) Synthesize 124 BPM dark trailer BGM + SFX
    bgm_path = BUILD_AUDIO / "cinema_bgm.wav"
    sfx_path = BUILD_AUDIO / "cinema_sfx.wav"
    master_path = BUILD_AUDIO / "cinema_master_mix.wav"

    print("[BGM] Synthesizing 124 BPM dark-electronic trailer soundtrack...")
    synthesize_cinema_bgm(TOTAL_DURATION + 0.5, bgm_path)
    print("[SFX] Synthesizing sub drops, whip whooshes, and risers...")
    synthesize_cinema_sfx(TOTAL_DURATION + 0.5, sfx_path)

    # 4) Mix with sidechain ducking + loudnorm -14 LUFS
    fc = (
        f"[0:a]aresample={SAMPLE_RATE},volume=0.40,lowpass=f=7600,atrim=0:{TOTAL_DURATION:.3f}[bgm];"
        f"[1:a]aresample={SAMPLE_RATE},asplit=2[vo_sc][vo_main];"
        f"[bgm][vo_sc]sidechaincompress=threshold=0.025:ratio=4.2:attack=110:release=420:makeup=1.0[bgm_duck];"
        f"[2:a]aresample={SAMPLE_RATE},volume=0.46,atrim=0:{TOTAL_DURATION:.3f}[sfx];"
        f"[vo_main]highpass=f=80,acompressor=threshold=-17dB:ratio=3.0:attack=12:release=120:makeup=1.6[vo_clean];"
        f"[bgm_duck][sfx][vo_clean]amix=inputs=3:normalize=0:duration=first,"
        f"loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(bgm_path), "-i", str(vo_mix), "-i", str(sfx_path),
         "-filter_complex", fc, "-map", "[out]", "-c:a", "pcm_s16le", "-ar", str(SAMPLE_RATE), str(master_path)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    out_public = REMOTION_AUDIO / "cinema_master_mix.wav"
    out_public.write_bytes(master_path.read_bytes())

    timing = {
        "fps": FPS,
        "total_duration": TOTAL_DURATION,
        "durationInFrames": int(TOTAL_DURATION * FPS),
        "bpm": 124,
        "captions": [{"start": e["start"], "end": e["end"], "text": e["text"]} for e in vo_entries],
    }
    TIMING_OUT.write_text(json.dumps(timing, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[DONE] cinema_master_mix.wav dur={ffprobe_duration(master_path):.2f}s -> {out_public}")


if __name__ == "__main__":
    asyncio.run(main())
