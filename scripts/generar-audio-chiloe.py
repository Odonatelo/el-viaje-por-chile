#!/usr/bin/env python3
"""Genera los audios de la ruta Chiloé mágico a partir de los guiones markdown.

Requiere (solo para producción, no para el sitio):
    pip install edge-tts imageio-ffmpeg

Uso:
    python scripts/generar-audio-chiloe.py
    python scripts/generar-audio-chiloe.py --only stop-chiloe-1 --only stop-chiloe-2
    python scripts/generar-audio-chiloe.py --rate -5 --gap 0.5

Lee la sección "## Guion de grabación" de cada archivo en
docs/audio-chiloe/guiones/, interpreta las líneas **V1:** y **V2:**
y escribe public/audio/narraciones/{id}.mp3 con master −16 LUFS.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
GUIONES_DIR = ROOT / "docs" / "audio-chiloe" / "guiones"
AUDIO_DIR = ROOT / "public" / "audio" / "narraciones"

VOICES = {
    "V1": "es-CL-CatalinaNeural",
    "V2": "es-CL-LorenzoNeural",
}

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def run(args: list[str]) -> str:
    result = subprocess.run(
        args,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        stdin=subprocess.DEVNULL,
    )
    if result.returncode != 0:
        raise RuntimeError(f"ffmpeg falló:\n{' '.join(args)}\n{result.stderr[-1500:]}")
    return result.stderr


def parse_guion(path: Path) -> dict | None:
    text = path.read_text(encoding="utf-8")
    id_match = re.search(r"\*\*id:\*\*\s*`([^`]+)`", text)
    if not id_match or "## Guion de grabación" not in text:
        return None

    section = text.split("## Guion de grabación", 1)[1].split("\n## ", 1)[0]
    segments = []
    for line in section.splitlines():
        match = re.match(r"\*\*(V[12]):\*\*\s*(.+)", line.strip())
        if match:
            segments.append((match.group(1), match.group(2).strip()))

    if not segments:
        return None

    return {"id": id_match.group(1), "segments": segments, "path": path}


async def synth(text: str, voice: str, rate: str, path: Path) -> None:
    communicate = edge_tts.Communicate(text, voice, rate=rate, volume="+0%")
    await communicate.save(str(path))


def duration_of(path: Path) -> float:
    stderr = run([FFMPEG, "-hide_banner", "-i", str(path), "-f", "null", "-"])
    match = re.search(r"time=(\d+):(\d+):(\d+\.\d+)", stderr)
    if not match:
        raise RuntimeError(f"No se pudo leer la duración de {path}")
    hours, minutes, seconds = match.groups()
    return int(hours) * 3600 + int(minutes) * 60 + float(seconds)


def loudness(path: Path) -> dict:
    stderr = run(
        [
            FFMPEG,
            "-hide_banner",
            "-i",
            str(path),
            "-af",
            "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
            "-f",
            "null",
            "-",
        ]
    )
    blocks = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", stderr, re.S)
    if not blocks:
        raise RuntimeError(f"No se pudo medir loudness de {path}")
    return json.loads(blocks[-1])


def silence(path: Path, seconds: float) -> None:
    run(
        [
            FFMPEG,
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "lavfi",
            "-i",
            f"anullsrc=r=44100:cl=mono:d={seconds}",
            "-ar",
            "44100",
            "-ac",
            "1",
            str(path),
        ]
    )


async def build(stop: dict, rate: str, gap: float, work: Path) -> dict:
    segments = stop["segments"]
    wavs = []

    for index, (label, text) in enumerate(segments, start=1):
        mp3 = work / f"{index}.mp3"
        wav = work / f"{index}.wav"
        await synth(text, VOICES[label], rate, mp3)
        run(
            [
                FFMPEG,
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-i",
                str(mp3),
                "-ar",
                "44100",
                "-ac",
                "1",
                str(wav),
            ]
        )
        wavs.append(wav)

    lead = work / "lead.wav"
    gap_wav = work / "gap.wav"
    tail = work / "tail.wav"
    silence(lead, 0.25)
    silence(gap_wav, gap)
    silence(tail, 0.8)

    sequence = [lead]
    for wav in wavs:
        sequence.extend([wav, gap_wav])
    sequence.append(tail)

    list_file = work / "list.txt"
    list_file.write_text(
        "".join(f"file '{p.as_posix()}'\n" for p in sequence), encoding="utf-8"
    )

    raw = work / "raw.wav"
    run(
        [
            FFMPEG,
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(list_file),
            "-ar",
            "44100",
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            str(raw),
        ]
    )

    measured = loudness(raw)
    out = AUDIO_DIR / f"{stop['id']}.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)
    run(
        [
            FFMPEG,
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            str(raw),
            "-af",
            (
                "loudnorm=I=-16:TP=-1.5:LRA=11"
                f":measured_I={measured['input_i']}"
                f":measured_TP={measured['input_tp']}"
                f":measured_LRA={measured['input_lra']}"
                f":measured_thresh={measured['input_thresh']}"
                f":offset={measured['target_offset']}"
            ),
            "-ar",
            "44100",
            "-ac",
            "1",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(out),
        ]
    )

    final = loudness(out)
    return {
        "id": stop["id"],
        "segments": len(segments),
        "duracion_s": round(duration_of(out), 2),
        "lufs": float(final["input_i"]),
        "true_peak": float(final["input_tp"]),
        "bytes": out.stat().st_size,
    }


async def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", action="append", default=[], help="id de parada a generar")
    parser.add_argument("--rate", default="-3%", help="velocidad edge-tts, ej. -3%%")
    parser.add_argument("--gap", type=float, default=0.55, help="silencio entre bloques")
    args = parser.parse_args()

    rate = args.rate if args.rate.endswith("%") else f"{args.rate}%"
    stops = [s for s in (parse_guion(p) for p in sorted(GUIONES_DIR.glob("*.md"))) if s]

    if args.only:
        wanted = set(args.only)
        stops = [s for s in stops if s["id"] in wanted]
        missing = wanted - {s["id"] for s in stops}
        if missing:
            print(f"No hay guion para: {', '.join(sorted(missing))}", file=sys.stderr)
            return 1

    if not stops:
        print("No se encontraron guiones.", file=sys.stderr)
        return 1

    print(f"Generando {len(stops)} parada(s) a {rate}, gap {args.gap}s ...")

    results = []
    for stop in stops:
        work = Path(tempfile.mkdtemp(prefix=f"chiloe-{stop['id']}-"))
        try:
            result = await build(stop, rate, args.gap, work)
        finally:
            shutil.rmtree(work, ignore_errors=True)
        results.append(result)
        print(
            f"  {result['id']:<34} {result['duracion_s']:>6.2f}s  "
            f"{result['lufs']:>6.2f} LUFS  {result['true_peak']:>6.2f} dBTP  "
            f"{result['bytes'] / 1024 / 1024:>4.2f} MB"
        )

    print(json.dumps(results, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
