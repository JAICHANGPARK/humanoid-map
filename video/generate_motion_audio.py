#!/usr/bin/env python3
"""Generate punchy 112 BPM motion-graphics BGM + frame-accurate SFX + master mix."""

from __future__ import annotations

import json
import math
import random
import subprocess
import wave
from array import array
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BUILD_AUDIO = ROOT / "build" / "audio"
TIMING_PATH = ROOT / "build" / "timing.json"
VOICE_MIX_PATH = BUILD_AUDIO / "voice_mix.wav"
MOTION_BGM_PATH = BUILD_AUDIO / "motion_bgm.wav"
MOTION_SFX_PATH = BUILD_AUDIO / "motion_sfx.wav"
MOTION_MASTER_PATH = BUILD_AUDIO / "motion_master_mix.wav"

SAMPLE_RATE = 48000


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


def write_stereo_wav(path: Path, left: array, right: array, norm_peak: float = 0.78) -> None:
    total = len(left)
    max_amp = 0.0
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


def synthesize_motion_bgm(duration_sec: float, out_path: Path) -> None:
    """112 BPM crisp modern electronic bed (Em -> Cmaj7 -> Gmaj7 -> Dsus4)."""
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = int(math.ceil(duration_sec * sr))
    left = array("f", [0.0]) * total
    right = array("f", [0.0]) * total

    bpm = 112.0
    beat_dur = 60.0 / bpm
    step16 = beat_dur / 4.0
    chord_dur = beat_dur * 8.0  # 2 bars per chord

    chords = [
        # Em9
        (82.41, [164.81, 196.00, 246.94, 293.66, 369.99], [329.63, 392.00, 493.88, 659.25]),
        # Cmaj7
        (65.41, [130.81, 164.81, 196.00, 246.94], [261.63, 329.63, 392.00, 493.88]),
        # Gmaj7
        (98.00, [146.83, 196.00, 246.94, 293.66], [293.66, 392.00, 493.88, 587.33]),
        # Dadd9
        (73.42, [146.83, 185.00, 220.00, 293.66, 329.63], [293.66, 369.99, 440.00, 587.33]),
    ]

    fade_in = 1.2
    fade_out = 2.4

    num_chords = int(math.ceil(duration_sec / chord_dur))
    rng = random.Random(42)

    for ci in range(num_chords):
        bass_f, pad_fs, arp_fs = chords[ci % len(chords)]
        t0 = ci * chord_dur
        s0 = int(t0 * sr)
        s1 = min(total, int((t0 + chord_dur) * sr))
        if s0 >= total:
            break

        # Pad + driving muted 16th-note pulse
        for idx in range(s1 - s0):
            lt = idx * inv_sr
            gt = t0 + lt
            att = min(1.0, lt / 0.45)
            rel = min(1.0, (chord_dur - lt) / 0.55)
            pad_env = 0.35 + 0.65 * (0.5 * (1.0 - math.cos(math.pi * att)) * 0.5 * (1.0 - math.cos(math.pi * rel)))

            # Driving 16th pulse on low bass synth
            pos16 = (lt % step16) / step16
            pulse_env = (0.38 + 0.62 * math.exp(-pos16 * 5.2))
            # Accent every beat
            if (lt % beat_dur) < step16:
                pulse_env *= 1.18
            bass_val = (
                0.21 * math.sin(two_pi * bass_f * gt)
                + 0.08 * math.sin(two_pi * bass_f * 2.0 * gt)
                + 0.03 * math.sin(two_pi * bass_f * 3.0 * gt)
            ) * pulse_env

            pl = 0.0
            pr = 0.0
            for vi, f in enumerate(pad_fs):
                det = (vi - 1.5) * 0.45
                al = two_pi * (f - det) * gt
                ar = two_pi * (f + det) * gt
                pl += 0.048 * math.sin(al) + 0.014 * math.sin(2.0 * al)
                pr += 0.048 * math.sin(ar) + 0.014 * math.sin(2.0 * ar)

            gi = s0 + idx
            left[gi] += bass_val + pl * pad_env
            right[gi] += bass_val + pr * pad_env

        # Crisp eighth-note stereo arpeggio plucks
        n_eighths = int(chord_dur / (beat_dur / 2.0))
        pattern = [0, 1, 2, 3, 2, 1, 3, 0]
        for st in range(n_eighths):
            nt0 = t0 + st * (beat_dur / 2.0)
            if nt0 >= duration_sec:
                break
            f = arp_fs[pattern[st % len(pattern)] % len(arp_fs)]
            if st % 8 == 6:
                f *= 1.5
            pan = 0.24 if (st % 2 == 0) else 0.76
            ns0 = int(nt0 * sr)
            nlen = min(int(0.45 * sr), total - ns0)
            vel = 0.92 if (st % 4 == 0) else 0.62
            for idx in range(nlen):
                nt = idx * inv_sr
                env = (1.0 - math.exp(-nt * 220.0)) * math.exp(-nt * 7.5) * vel
                sig = (
                    0.068 * math.sin(two_pi * f * nt)
                    + 0.026 * math.sin(two_pi * f * 2.0 * nt) * math.exp(-nt * 12.0)
                    + 0.010 * math.sin(two_pi * f * 3.0 * nt) * math.exp(-nt * 18.0)
                ) * env
                gi = ns0 + idx
                left[gi] += sig * (1.0 - pan * 0.7)
                right[gi] += sig * (0.3 + pan * 0.7)

        # Clean tight electronic kick on beats 0, 2, 4, 6 + soft hi-hat offbeats
        for b in range(8):
            bt0 = t0 + b * beat_dur
            bs0 = int(bt0 * sr)
            if b % 2 == 0:
                klen = min(int(0.24 * sr), total - bs0)
                phase = 0.0
                for idx in range(klen):
                    nt = idx * inv_sr
                    freq = 50.0 + 78.0 * math.exp(-nt * 30.0)
                    phase += two_pi * freq * inv_sr
                    k_env = math.exp(-nt * 16.0) * (1.0 - math.exp(-nt * 350.0))
                    v = 0.19 * math.sin(phase) * k_env
                    left[bs0 + idx] += v
                    right[bs0 + idx] += v
            # Subtle crisp shaker tick on off-beat half
            hs0 = int((bt0 + beat_dur * 0.5) * sr)
            hlen = min(int(0.045 * sr), total - hs0)
            prev_n = 0.0
            for idx in range(hlen):
                nt = idx * inv_sr
                n = rng.uniform(-1.0, 1.0)
                hp = n - prev_n * 0.85
                prev_n = n
                h_env = math.exp(-nt * 70.0)
                v = 0.022 * hp * h_env
                left[hs0 + idx] += v * 0.85
                right[hs0 + idx] += v * 1.15

    # Master fade-in and fade-out
    for i in range(total):
        t = i * inv_sr
        fe = 1.0
        if t < fade_in:
            fe = 0.5 * (1.0 - math.cos(math.pi * (t / fade_in)))
        elif t > duration_sec - fade_out:
            rem = max(0.0, (duration_sec - t) / fade_out)
            fe = 0.5 * (1.0 - math.cos(math.pi * rem))
        left[i] *= fe
        right[i] *= fe

    write_stereo_wav(out_path, left, right, norm_peak=0.72)


def add_whoosh(left: array, right: array, center_t: float, dur: float = 0.42, gain: float = 0.34, rng=None) -> None:
    if rng is None:
        rng = random.Random(101)
    sr = SAMPLE_RATE
    total = len(left)
    s0 = max(0, int((center_t - dur * 0.55) * sr))
    n = min(int(dur * sr), total - s0)
    if n <= 0:
        return
    lp_l = 0.0
    lp_r = 0.0
    prev_l = 0.0
    prev_r = 0.0
    for i in range(n):
        p = i / max(n - 1, 1)
        env = math.sin(math.pi * p) ** 1.6
        # Sweep cutoff upward then slightly down
        cutoff = 0.04 + 0.22 * math.sin(math.pi * p)
        nl = rng.uniform(-1.0, 1.0)
        nr = rng.uniform(-1.0, 1.0)
        lp_l += cutoff * (nl - lp_l)
        lp_r += cutoff * (nr - lp_r)
        bp_l = lp_l - prev_l * 0.65
        bp_r = lp_r - prev_r * 0.65
        prev_l = lp_l
        prev_r = lp_r
        # Slight left-to-right stereo swoosh
        pan = 0.25 + 0.50 * p
        gi = s0 + i
        left[gi] += bp_l * env * gain * (1.2 - pan)
        right[gi] += bp_r * env * gain * (0.2 + pan)


def add_pop(left: array, right: array, t_sec: float, freq_hi: float = 980.0, freq_lo: float = 520.0, gain: float = 0.26, pan: float = 0.5) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int(t_sec * sr))
    n = min(int(0.14 * sr), total - s0)
    phase = 0.0
    for i in range(n):
        nt = i * inv_sr
        f = freq_lo + (freq_hi - freq_lo) * math.exp(-nt * 32.0)
        phase += two_pi * f * inv_sr
        env = (1.0 - math.exp(-nt * 500.0)) * math.exp(-nt * 28.0)
        sig = (math.sin(phase) + 0.25 * math.sin(phase * 2.0) * math.exp(-nt * 36.0)) * env * gain
        gi = s0 + i
        left[gi] += sig * (1.0 - pan * 0.45)
        right[gi] += sig * (0.55 + pan * 0.45)


def add_riser(left: array, right: array, end_t: float, dur: float = 1.25, gain: float = 0.24) -> None:
    sr = SAMPLE_RATE
    inv_sr = 1.0 / sr
    two_pi = 2.0 * math.pi
    total = len(left)
    s0 = max(0, int((end_t - dur) * sr))
    n = min(int(dur * sr), total - s0)
    phase1 = 0.0
    phase2 = 0.0
    rng = random.Random(7)
    lp = 0.0
    for i in range(n):
        p = i / max(n - 1, 1)
        env = (p ** 2.1) * (1.0 - max(0.0, (p - 0.94) / 0.06))
        f1 = 220.0 * (2.0 ** (p * 1.4))
        f2 = f1 * 1.5
        phase1 += two_pi * f1 * inv_sr
        phase2 += two_pi * f2 * inv_sr
        noise = rng.uniform(-1.0, 1.0)
        lp += (0.04 + 0.28 * p) * (noise - lp)
        sig = (0.35 * math.sin(phase1) + 0.20 * math.sin(phase2) + 0.45 * lp) * env * gain
        gi = s0 + i
        left[gi] += sig * 0.95
        right[gi] += sig * 1.05


def synthesize_motion_sfx(timing: dict, out_path: Path) -> None:
    total_dur = float(timing["total_duration"]) + 1.0
    total = int(math.ceil(total_dur * SAMPLE_RATE))
    left = array("f", [0.0]) * total
    right = array("f", [0.0]) * total
    rng = random.Random(2026)

    scenes = timing["scenes"]
    sc_map = {s["id"]: s for s in scenes}

    # Soft airy whoosh on every scene cut
    for s in scenes[1:]:
        add_whoosh(left, right, s["start"], dur=0.44, gain=0.42, rng=rng)

    # Scene 1 KPI card pops (elastic ring gauges)
    s1 = sc_map["scene_01"]["start"]
    for i, off in enumerate((0.85, 1.02, 1.19, 1.36)):
        add_pop(left, right, s1 + off, freq_hi=880 + i * 95, freq_lo=460 + i * 50, gain=0.28, pan=0.2 + i * 0.2)

    # Scene 2 7-layer cascade ticks
    s2 = sc_map["scene_02"]["start"]
    for i in range(7):
        add_pop(left, right, s2 + 0.50 + i * 0.24, freq_hi=1060 + i * 65, freq_lo=620 + i * 35, gain=0.20, pan=0.72)

    # Scene 3 4X yield ticks
    s3 = sc_map["scene_03"]["start"]
    for i in range(4):
        add_pop(left, right, s3 + 0.55 + i * 0.16, freq_hi=920 + i * 80, freq_lo=520 + i * 40, gain=0.22, pan=0.3 + i * 0.14)

    # Scene 4 VLA 2026 spike pop
    s4 = sc_map["scene_04"]["start"]
    add_riser(left, right, s4 + 4.4, dur=0.95, gain=0.18)
    add_pop(left, right, s4 + 4.45, freq_hi=1320, freq_lo=660, gain=0.34, pan=0.35)

    # Scene 5 BOM donut pop
    s5 = sc_map["scene_05"]["start"]
    add_pop(left, right, s5 + 0.65, freq_hi=980, freq_lo=540, gain=0.24, pan=0.32)

    # Scene 6 spotlight beat shifts (Open Source -> Capital -> Global News)
    s6 = sc_map["scene_06"]
    for p, pan in ((0.03, 0.25), (0.35, 0.50), (0.67, 0.75)):
        add_whoosh(left, right, s6["start"] + s6["duration"] * p, dur=0.30, gain=0.26, rng=rng)
        add_pop(left, right, s6["start"] + s6["duration"] * p + 0.08, freq_hi=1100, freq_lo=580, gain=0.24, pan=pan)

    # Scene 8 riser into finale + glowing URL pop
    s8 = sc_map["scene_08"]["start"]
    add_riser(left, right, s8 + 0.05, dur=1.25, gain=0.25)
    add_pop(left, right, s8 + 1.35, freq_hi=1180, freq_lo=580, gain=0.32, pan=0.5)

    write_stereo_wav(out_path, left, right, norm_peak=0.72)


def build_motion_master(timing: dict) -> None:
    total_dur = float(timing["total_duration"])
    filter_complex = (
        f"[0:a]aresample={SAMPLE_RATE},volume=0.32,lowpass=f=6800,atrim=0:{total_dur:.3f}[bgm_raw];"
        f"[1:a]aresample={SAMPLE_RATE},asplit=2[vo_sc][vo_main];"
        f"[bgm_raw][vo_sc]sidechaincompress=threshold=0.024:ratio=5.0:attack=140:release=520:makeup=1.0[bgm_duck];"
        f"[2:a]aresample={SAMPLE_RATE},volume=0.28,atrim=0:{total_dur:.3f}[sfx_trim];"
        f"[vo_main]highpass=f=75,acompressor=threshold=-18dB:ratio=2.8:attack=15:release=140:makeup=1.55[vo_clean];"
        f"[bgm_duck][sfx_trim][vo_clean]amix=inputs=3:normalize=0:duration=first,"
        f"loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(MOTION_BGM_PATH),
            "-i",
            str(VOICE_MIX_PATH),
            "-i",
            str(MOTION_SFX_PATH),
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-c:a",
            "pcm_s16le",
            "-ar",
            str(SAMPLE_RATE),
            str(MOTION_MASTER_PATH),
        ],
        check=True,
    )


def main() -> None:
    timing = json.loads(TIMING_PATH.read_text(encoding="utf-8"))
    total_dur = float(timing["total_duration"])
    print(f"[BGM] Synthesizing 112 BPM motion-graphics BGM ({total_dur + 1.0:.2f}s)...")
    synthesize_motion_bgm(total_dur + 1.0, MOTION_BGM_PATH)
    print(f"[SFX] Synthesizing synced whooshes, pops, and risers...")
    synthesize_motion_sfx(timing, MOTION_SFX_PATH)
    print(f"[MIX] Ducking BGM + SFX beneath voice -> {MOTION_MASTER_PATH}...")
    build_motion_master(timing)
    print(f"[DONE] motion_master_mix.wav dur={ffprobe_duration(MOTION_MASTER_PATH):.2f}s")


if __name__ == "__main__":
    main()
