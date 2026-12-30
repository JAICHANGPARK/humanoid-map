#!/usr/bin/env python3
"""Generate neural English narration, SRT captions, custom ambient BGM, and master mix."""

from __future__ import annotations

import asyncio
import json
import math
import os
import shutil
import subprocess
import wave
from array import array
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent
BUILD_AUDIO = ROOT / "build" / "audio"
OUT_DIR = ROOT / "out"
TIMING_PATH = ROOT / "build" / "timing.json"
SRT_PATH = OUT_DIR / "humanoid-map-intro.srt"
BGM_PATH = BUILD_AUDIO / "bgm.wav"
VOICE_MIX_PATH = BUILD_AUDIO / "voice_mix.wav"
MASTER_MIX_PATH = BUILD_AUDIO / "master_mix.wav"

VOICE = "en-US-AndrewNeural"
RATE = "+2%"
SAMPLE_RATE = 48000

SCENES = [
    {
        "id": "scene_01",
        "title": "Global Humanoid Map",
        "theme": "dark",
        "lead_in": 0.60,
        "tail_out": 0.55,
        "text": (
            "Humanoid robotics is accelerating across the globe. "
            "Global Humanoid Map brings the entire ecosystem together in one open, interactive atlas."
        ),
    },
    {
        "id": "scene_02",
        "title": "3D Globe & 7 Live Layers",
        "theme": "dark",
        "lead_in": 0.35,
        "tail_out": 0.55,
        "text": (
            "Explore an interactive 3D globe powered by MapLibre. "
            "Toggle seven live layers across ninety two countries and over thirteen hundred geolocated pins, "
            "from research labs to Tier One hardware suppliers."
        ),
    },
    {
        "id": "scene_03",
        "title": "Civ 4X Hex Strategy Map",
        "theme": "dark",
        "lead_in": 0.35,
        "tail_out": 0.55,
        "text": (
            "Switch instantly to the strategy inspired 4X hex map to compare regional science, "
            "production, capital, and policy yields at a glance."
        ),
    },
    {
        "id": "scene_04",
        "title": "Research Surge & 5-Track OpenAlex",
        "theme": "light",
        "lead_in": 0.35,
        "tail_out": 0.55,
        "text": (
            "Track nearly three thousand landmark and OpenAlex papers across six hundred verified institutions, "
            "showing how Vision Language Action research surged past thirty nine hundred papers in 2026."
        ),
    },
    {
        "id": "scene_05",
        "title": "Robots Catalog & Hardware BOM",
        "theme": "light",
        "lead_in": 0.35,
        "tail_out": 0.55,
        "text": (
            "Inspect one hundred forty five humanoid platforms alongside ninety one supply chain leaders, "
            "breaking down the hardware bill of materials from rotary actuators to dexterous hands."
        ),
    },
    {
        "id": "scene_06",
        "title": "Open Source, Capital & Global News",
        "theme": "light",
        "lead_in": 0.35,
        "tail_out": 0.55,
        "text": (
            "Cross reference two hundred eighty six live GitHub repositories, over one hundred funding rounds, "
            "sixty two ISO and national policies, and five hundred sixty four global news stories "
            "with full source transparency."
        ),
    },
    {
        "id": "scene_07",
        "title": "30 Languages, RTL & Dark Mode",
        "theme": "split",
        "lead_in": 0.35,
        "tail_out": 0.55,
        "text": (
            "Built for a global audience, the interface adapts seamlessly across thirty languages "
            "with full right to left support, dark mode, and an open research documentation archive."
        ),
    },
    {
        "id": "scene_08",
        "title": "Explore Live",
        "theme": "dark",
        "lead_in": 0.40,
        "tail_out": 1.85,
        "text": (
            "Explore the future of embodied AI today at Global Humanoid Map, live on GitHub Pages."
        ),
    },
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


def format_srt_time(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hrs = ms_total // 3_600_000
    rem = ms_total % 3_600_000
    mins = rem // 60_000
    rem %= 60_000
    secs = rem // 1000
    ms = rem % 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def split_caption_chunks(words: list[dict], max_chars: int = 82) -> list[dict]:
    """Group WordBoundary tokens into clean 1-2 line subtitle cues <= max_chars."""
    if not words:
        return []
    chunks: list[dict] = []
    cur: list[dict] = []
    cur_len = 0
    for w in words:
        token = w["text"]
        add_len = len(token) + (1 if cur else 0)
        # Prefer breaking on punctuation if chunk is already reasonably sized
        prev_ends_sent = cur and cur[-1]["text"].rstrip().endswith((".", "?", "!"))
        prev_ends_clause = cur and cur[-1]["text"].rstrip().endswith((",", ";", ":"))
        should_break = False
        if cur:
            if prev_ends_sent and cur_len >= 24:
                should_break = True
            elif cur_len + add_len > max_chars:
                should_break = True
            elif prev_ends_clause and cur_len >= 52:
                should_break = True
        if should_break:
            chunks.append(
                {
                    "text": " ".join(x["text"] for x in cur),
                    "start_rel": cur[0]["offset"],
                    "end_rel": cur[-1]["offset"] + cur[-1]["duration"],
                }
            )
            cur = []
            cur_len = 0
        cur.append(w)
        cur_len += len(token) + (1 if len(cur) > 1 else 0)
    if cur:
        chunks.append(
            {
                "text": " ".join(x["text"] for x in cur),
                "start_rel": cur[0]["offset"],
                "end_rel": cur[-1]["offset"] + cur[-1]["duration"],
            }
        )
    return chunks


def normalize_display_text(s: str) -> str:
    """Tidy caption wording slightly for crisp on-screen readability while matching speech."""
    replacements = {
        "ninety two": "92",
        "thirteen hundred": "1,377",
        "Tier One": "Tier-1",
        "strategy inspired": "strategy-inspired",
        "three thousand": "3,000",
        "six hundred": "600",
        "Vision Language Action": "Vision-Language-Action",
        "thirty nine hundred": "3,900",
        "one hundred forty five": "145",
        "ninety one": "91",
        "two hundred eighty six": "286",
        "one hundred funding": "101 funding",
        "sixty two": "62",
        "five hundred sixty four": "564",
        "thirty languages": "30 languages",
        "right to left": "right-to-left",
        "Cross reference": "Cross-reference",
    }
    out = s
    for k, v in replacements.items():
        out = out.replace(k, v)
    return out


async def synthesize_scene(scene: dict, out_path: Path) -> list[dict]:
    """Synthesize MP3 with edge-tts and collect WordBoundary timing metadata."""
    # Ensure zero em dashes
    assert "\u2014" not in scene["text"], f"Em dash found in {scene['id']}"
    for attempt in range(1, 4):
        try:
            comm = edge_tts.Communicate(
                scene["text"],
                voice=VOICE,
                rate=RATE,
                boundary="WordBoundary",
            )
            words: list[dict] = []
            audio_bytes = bytearray()
            async for msg in comm.stream():
                if msg["type"] == "audio":
                    audio_bytes.extend(msg["data"])
                elif msg["type"] == "WordBoundary":
                    words.append(
                        {
                            "text": msg["text"],
                            "offset": msg["offset"] / 10_000_000.0,
                            "duration": msg["duration"] / 10_000_000.0,
                        }
                    )
            if audio_bytes:
                out_path.write_bytes(audio_bytes)
                return words
        except Exception as exc:
            if attempt == 3:
                raise
            print(f"    [retry {attempt}] {exc}")
            await asyncio.sleep(1.5 * attempt)
    raise RuntimeError(f"Failed to synthesize {scene['id']}")


def synthesize_bgm(duration_sec: float, out_path: Path) -> None:
    """Pure-Python warm ambient-electronic stereo BGM (Dmaj9 -> Bm9 -> Gmaj7 -> A6sus4)."""
    sr = SAMPLE_RATE
    total_samples = int(math.ceil(duration_sec * sr))
    left = array("f", [0.0]) * total_samples
    right = array("f", [0.0]) * total_samples

    # 100 BPM -> 1 bar (4 beats) = 2.4s; each chord lasts 2 bars = 4.8s
    bpm = 100.0
    beat_dur = 60.0 / bpm
    chord_dur = beat_dur * 8.0

    # Frequencies in Hz
    chords = [
        # Dmaj9: D2 bass, F#3, A3, C#4, E4
        (73.42, [185.00, 220.00, 277.18, 329.63], [293.66, 369.99, 440.00, 554.37]),
        # Bm9: B1 bass, D3, F#3, A3, C#4
        (61.74, [146.83, 185.00, 220.00, 277.18], [246.94, 369.99, 440.00, 554.37]),
        # Gmaj7: G1 bass, B2, D3, F#3, A3
        (98.00, [123.47, 146.83, 185.00, 220.00], [196.00, 293.66, 369.99, 440.00]),
        # A6sus4: A1 bass, D3, E3, F#3, A3
        (55.00, [146.83, 164.81, 185.00, 220.00], [220.00, 293.66, 329.63, 440.00]),
    ]

    two_pi = 2.0 * math.pi
    fade_in = 1.6
    fade_out = 2.6

    # Render bar-by-bar to keep phase math super clean and fast
    num_chords = int(math.ceil(duration_sec / chord_dur))
    for ci in range(num_chords):
        bass_f, pad_fs, arp_fs = chords[ci % len(chords)]
        t0 = ci * chord_dur
        s0 = int(t0 * sr)
        s1 = min(total_samples, int((t0 + chord_dur) * sr))
        if s0 >= total_samples:
            break

        # Pad chord with soft crossfade envelope and gentle stereo detune
        seg_len = s1 - s0
        inv_sr = 1.0 / sr
        for idx in range(seg_len):
            local_t = idx * inv_sr
            # Smooth bell-ish chord envelope so chord changes glide
            att = min(1.0, local_t / 0.85)
            rel = min(1.0, (chord_dur - local_t) / 0.95)
            env = 0.5 * (1.0 - math.cos(math.pi * att)) * 0.5 * (1.0 - math.cos(math.pi * rel))
            env = 0.28 + 0.72 * env

            # Gentle breathing LFO
            lfo = 0.88 + 0.12 * math.sin(two_pi * 0.18 * (t0 + local_t))

            # Warm sub-bass with soft eighth-note pulse
            pulse = 0.72 + 0.28 * math.exp(-((local_t % (beat_dur * 2.0)) * 3.8))
            bass = (
                0.24 * math.sin(two_pi * bass_f * local_t)
                + 0.06 * math.sin(two_pi * bass_f * 2.0 * local_t)
            ) * pulse

            p_l = 0.0
            p_r = 0.0
            for vi, f in enumerate(pad_fs):
                det = (vi - 1.5) * 0.35
                ang_l = two_pi * (f - det) * (t0 + local_t)
                ang_r = two_pi * (f + det) * (t0 + local_t)
                # Soft low-passed harmonic blend
                p_l += 0.070 * math.sin(ang_l) + 0.018 * math.sin(2.0 * ang_l)
                p_r += 0.070 * math.sin(ang_r) + 0.018 * math.sin(2.0 * ang_r)

            g_idx = s0 + idx
            left[g_idx] += (bass + p_l * env * lfo)
            right[g_idx] += (bass + p_r * env * lfo)

        # Subtle muted pluck / glass bell arpeggio (every 1 beat)
        step = beat_dur
        n_steps = int(chord_dur / step)
        for st in range(n_steps):
            note_t0 = t0 + st * step
            if note_t0 >= duration_sec:
                break
            f = arp_fs[st % len(arp_fs)]
            if st % 8 == 7:
                f *= 1.5  # occasional airy fifth shimmer
            pan = 0.32 if (st % 2 == 0) else 0.68
            note_len = min(int(1.65 * sr), total_samples - int(note_t0 * sr))
            ns0 = int(note_t0 * sr)
            for idx in range(note_len):
                nt = idx * inv_sr
                n_env = (1.0 - math.exp(-nt * 95.0)) * math.exp(-nt * 2.8)
                sig = (
                    0.078 * math.sin(two_pi * f * nt)
                    + 0.022 * math.sin(two_pi * f * 2.0 * nt) * math.exp(-nt * 5.0)
                    + 0.009 * math.sin(two_pi * f * 3.0 * nt) * math.exp(-nt * 9.0)
                ) * n_env
                g_idx = ns0 + idx
                left[g_idx] += sig * (1.0 - pan * 0.65)
                right[g_idx] += sig * (0.35 + pan * 0.65)

        # Very soft warm kick/heartbeat on beat 1 and beat 5 (keeps modern editorial pace)
        for beat_offset in (0, 4):
            kt0 = t0 + beat_offset * beat_dur
            ks0 = int(kt0 * sr)
            klen = min(int(0.32 * sr), total_samples - ks0)
            phase = 0.0
            for idx in range(klen):
                nt = idx * inv_sr
                freq = 48.0 + 62.0 * math.exp(-nt * 24.0)
                phase += two_pi * freq * inv_sr
                k_env = math.exp(-nt * 12.5) * (1.0 - math.exp(-nt * 220.0))
                val = 0.14 * math.sin(phase) * k_env
                left[ks0 + idx] += val
                right[ks0 + idx] += val

    # Master fade-in/out + gentle soft-clip + 16-bit PCM write
    pcm = array("h")
    max_amp = 0.0
    for i in range(total_samples):
        if abs(left[i]) > max_amp:
            max_amp = abs(left[i])
        if abs(right[i]) > max_amp:
            max_amp = abs(right[i])
    norm = 0.72 / max(max_amp, 1e-6)

    for i in range(total_samples):
        t = i / sr
        f_env = 1.0
        if t < fade_in:
            f_env = 0.5 * (1.0 - math.cos(math.pi * (t / fade_in)))
        elif t > duration_sec - fade_out:
            rem = max(0.0, (duration_sec - t) / fade_out)
            f_env = 0.5 * (1.0 - math.cos(math.pi * rem))
        lv = max(-0.98, min(0.98, left[i] * norm * f_env))
        rv = max(-0.98, min(0.98, right[i] * norm * f_env))
        pcm.append(int(lv * 32767))
        pcm.append(int(rv * 32767))

    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def build_master_mix(timing: dict) -> None:
    """Combine voice tracks with adelay and duck BGM smoothly beneath speech."""
    scenes = timing["scenes"]
    total_dur = timing["total_duration"]

    # Step 1: Assemble narration-only track at exact offsets
    inputs: list[str] = []
    filters: list[str] = []
    mix_labels: list[str] = []
    for i, sc in enumerate(scenes):
        inputs += ["-i", str(ROOT / sc["audio_file"])]
        delay_ms = int(round(sc["narration_start"] * 1000))
        lbl = f"v{i}"
        filters.append(
            f"[{i}:a]aresample={SAMPLE_RATE},aformat=channel_layouts=stereo,adelay={delay_ms}|{delay_ms}[{lbl}]"
        )
        mix_labels.append(f"[{lbl}]")

    filters.append(
        f"{''.join(mix_labels)}amix=inputs={len(scenes)}:normalize=0:duration=longest,"
        f"apad=whole_dur={total_dur:.3f},atrim=0:{total_dur:.3f}[voice]"
    )

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            *inputs,
            "-filter_complex",
            ";".join(filters),
            "-map",
            "[voice]",
            "-c:a",
            "pcm_s16le",
            "-ar",
            str(SAMPLE_RATE),
            str(VOICE_MIX_PATH),
        ],
        check=True,
    )

    # Step 2: Sidechain-duck BGM beneath voice and loudness-normalize master mix
    filter_complex = (
        f"[0:a]aresample={SAMPLE_RATE},volume=0.34,lowpass=f=4800,atrim=0:{total_dur:.3f}[bgm_raw];"
        f"[1:a]aresample={SAMPLE_RATE},asplit=2[vo_sc][vo_main];"
        f"[bgm_raw][vo_sc]sidechaincompress=threshold=0.025:ratio=4.5:attack=180:release=650:makeup=1.0[bgm_duck];"
        f"[vo_main]highpass=f=75,acompressor=threshold=-18dB:ratio=2.8:attack=15:release=140:makeup=1.5[vo_clean];"
        f"[bgm_duck][vo_clean]amix=inputs=2:normalize=0:duration=first,"
        f"loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(BGM_PATH),
            "-i",
            str(VOICE_MIX_PATH),
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-c:a",
            "pcm_s16le",
            "-ar",
            str(SAMPLE_RATE),
            str(MASTER_MIX_PATH),
        ],
        check=True,
    )


async def main() -> None:
    BUILD_AUDIO.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    cursor = 0.0
    timing_scenes: list[dict] = []
    all_captions: list[dict] = []
    srt_lines: list[str] = []
    cue_idx = 1

    for sc in SCENES:
        mp3_path = BUILD_AUDIO / f"{sc['id']}.mp3"
        print(f"[TTS] Synthesizing {sc['id']}: {sc['title']}...")
        words = await synthesize_scene(sc, mp3_path)
        narr_dur = ffprobe_duration(mp3_path)

        start = round(cursor, 3)
        narr_start = round(start + sc["lead_in"], 3)
        narr_end = round(narr_start + narr_dur, 3)
        end = round(narr_end + sc["tail_out"], 3)
        duration = round(end - start, 3)

        chunks = split_caption_chunks(words, max_chars=80)
        scene_captions: list[dict] = []
        if not chunks:
            # Fallback single caption spanning narration
            c_text = normalize_display_text(sc["text"])
            scene_captions.append(
                {"start": narr_start, "end": narr_end, "text": c_text}
            )
        else:
            for ch in chunks:
                c_start = round(narr_start + ch["start_rel"], 3)
                c_end = round(min(end - 0.12, narr_start + ch["end_rel"] + 0.18), 3)
                c_text = normalize_display_text(ch["text"])
                scene_captions.append(
                    {"start": c_start, "end": c_end, "text": c_text}
                )

        # Ensure sequential non-overlapping captions
        for ci in range(len(scene_captions) - 1):
            if scene_captions[ci]["end"] > scene_captions[ci + 1]["start"] - 0.04:
                scene_captions[ci]["end"] = round(
                    max(scene_captions[ci]["start"] + 0.4, scene_captions[ci + 1]["start"] - 0.04), 3
                )

        for cap in scene_captions:
            all_captions.append(cap)
            srt_lines.append(str(cue_idx))
            srt_lines.append(
                f"{format_srt_time(cap['start'])} --> {format_srt_time(cap['end'])}"
            )
            srt_lines.append(cap["text"])
            srt_lines.append("")
            cue_idx += 1

        timing_scenes.append(
            {
                "id": sc["id"],
                "title": sc["title"],
                "theme": sc["theme"],
                "start": start,
                "end": end,
                "duration": duration,
                "lead_in": sc["lead_in"],
                "tail_out": sc["tail_out"],
                "narration_start": narr_start,
                "narration_end": narr_end,
                "narration_duration": round(narr_dur, 3),
                "audio_file": str(mp3_path.relative_to(ROOT)),
                "text": sc["text"],
                "captions": scene_captions,
            }
        )
        print(
            f"  -> start={start:.2f}s  narr={narr_dur:.2f}s  end={end:.2f}s  ({len(scene_captions)} cues)"
        )
        cursor = end

    total_duration = round(cursor, 3)
    timing = {
        "voice": VOICE,
        "rate": RATE,
        "fps": 30,
        "width": 1920,
        "height": 1080,
        "total_duration": total_duration,
        "scenes": timing_scenes,
        "captions": all_captions,
    }
    TIMING_PATH.write_text(json.dumps(timing, indent=2, ensure_ascii=False), encoding="utf-8")
    SRT_PATH.write_text("\n".join(srt_lines), encoding="utf-8")
    print(f"[TIMING] Wrote {TIMING_PATH} (total_duration={total_duration:.2f}s)")
    print(f"[SRT] Wrote {SRT_PATH} ({len(all_captions)} cues)")

    print("[BGM] Synthesizing custom ambient-electronic stereo soundtrack...")
    synthesize_bgm(total_duration + 1.0, BGM_PATH)
    print(f"[BGM] Wrote {BGM_PATH} ({BGM_PATH.stat().st_size / 1_048_576:.2f} MB)")

    print("[MIX] Ducking BGM beneath narration and normalizing to -14 LUFS...")
    build_master_mix(timing)
    print(f"[MIX] Wrote {MASTER_MIX_PATH} (dur={ffprobe_duration(MASTER_MIX_PATH):.2f}s)")


if __name__ == "__main__":
    asyncio.run(main())
