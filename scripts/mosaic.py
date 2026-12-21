#!/usr/bin/env python3
"""Make real pixelated copies of images or videos before publishing.

Examples (run from the project root):
    python3 scripts/mosaic.py image --input cover.jpg --output cover-safe.jpg \
        --region 600:520:420:260 --block 24

    python3 scripts/mosaic.py video --input raw.mp4 --output safe.mp4 \
        --region 600:520:420:260 --block 24 [--start 12 --end 28]

Regions are x:y:w:h in source pixels and may be repeated. Video audio is copied.
Requires ffmpeg/ffprobe for video, Pillow (PIL) for images.
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path


def parse_region(value: str) -> tuple[int, int, int, int]:
    parts = value.replace(",", ":").split(":")
    if len(parts) != 4:
        raise argparse.ArgumentTypeError("region must be x:y:w:h")
    try:
        x, y, w, h = (int(v) for v in parts)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("region values must be integers") from exc
    if w <= 0 or h <= 0:
        raise argparse.ArgumentTypeError("region width and height must be positive")
    return x, y, w, h


def clamp_regions(regions, width: int, height: int):
    result = []
    for x, y, w, h in regions:
        if x < 0 or y < 0 or x + w > width or y + h > height:
            raise ValueError(
                f"region {x}:{y}:{w}:{h} is outside the {width}x{height} frame"
            )
        result.append((x, y, w, h))
    return result


def encode_time_gate(start: float | None, end: float | None) -> str:
    if start is not None and end is not None:
        return f":enable='between(t,{start},{end})'"
    if start is not None:
        return f":enable='gte(t,{start})'"
    if end is not None:
        return f":enable='lte(t,{end})'"
    return ""


def probe_size(video: Path) -> tuple[int, int]:
    raw = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height",
            "-of",
            "json",
            str(video),
        ]
    )
    stream = json.loads(raw)["streams"][0]
    return int(stream["width"]), int(stream["height"])


def mosaic_video(args) -> int:
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        print("ffmpeg and ffprobe are required for video.", file=sys.stderr)
        return 2
    source = Path(args.input)
    output = Path(args.output)
    if source.resolve() == output.resolve():
        print("Refusing to overwrite the source; choose a different --output.", file=sys.stderr)
        return 2
    width, height = probe_size(source)
    regions = clamp_regions(args.region, width, height)
    gate = encode_time_gate(args.start, args.end)
    parts = []
    last = "[0:v]"
    for index, (x, y, w, h) in enumerate(regions):
        block = max(4, int(args.block))
        cols = max(2, round(w / block))
        rows = max(2, round(h / block))
        parts.append(f"{last}split=2[base{index}][crop{index}]")
        parts.append(f"[crop{index}]crop={w}:{h}:{x}:{y},pixelize=w={cols}:h={rows}[pix{index}]")
        parts.append(f"[base{index}][pix{index}]overlay={x}:{y}{gate}[v{index}]")
        last = f"[v{index}]"
    filter_graph = ";".join(parts)
    command = [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-i",
        str(source),
        "-filter_complex",
        filter_graph,
        "-map",
        last,
        "-map",
        "0:a?",
        "-c:v",
        "libx264",
        "-crf",
        str(args.crf),
        "-preset",
        "medium",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "copy",
        "-movflags",
        "+faststart",
        str(output),
    ]
    if args.dry_run:
        print(" ".join(command))
        return 0
    output.parent.mkdir(parents=True, exist_ok=True)
    completed = subprocess.run(command, check=False)
    if completed.returncode != 0:
        print("ffmpeg failed — original file left untouched.", file=sys.stderr)
        return completed.returncode
    print(f"safe video → {output}")
    print(f"  regions: {regions}  block: {args.block}px  gate: {gate or 'whole clip'}")
    return 0


def mosaic_image(args) -> int:
    try:
        from PIL import Image
    except ImportError:
        print("Pillow is required for image mode (pip install Pillow).", file=sys.stderr)
        return 2
    source = Path(args.input)
    output = Path(args.output)
    if source.resolve() == output.resolve():
        print("Refusing to overwrite the source; choose a different --output.", file=sys.stderr)
        return 2
    with Image.open(source) as original:
        image = original.convert("RGB")
    regions = clamp_regions(args.region, image.width, image.height)
    block = max(4, int(args.block))
    for x, y, w, h in regions:
        crop = image.crop((x, y, x + w, y + h))
        tiny = crop.resize(
            (max(2, round(w / block)), max(2, round(h / block))),
            Image.Resampling.NEAREST,
        )
        image.paste(tiny.resize((w, h), Image.Resampling.NEAREST), (x, y))
    output.parent.mkdir(parents=True, exist_ok=True)
    suffix = output.suffix.lower()
    if suffix in {".jpg", ".jpeg"}:
        image.save(output, "JPEG", quality=92, optimize=True)
    elif suffix == ".webp":
        image.save(output, "WEBP", quality=90, method=6)
    else:
        image.save(output)
    print(f"safe image → {output}")
    print(f"  regions: {regions}  block: {block}px")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="mode", required=True)

    image_parser = sub.add_parser("image", help="pixelate regions in a still image")
    image_parser.add_argument("--input", "-i", required=True)
    image_parser.add_argument("--output", "-o", required=True)
    image_parser.add_argument("--region", "-r", action="append", type=parse_region, required=True)
    image_parser.add_argument("--block", type=int, default=24)
    image_parser.set_defaults(func=mosaic_image)

    video_parser = sub.add_parser("video", help="pixelate regions in a video; audio is copied")
    video_parser.add_argument("--input", "-i", required=True)
    video_parser.add_argument("--output", "-o", required=True)
    video_parser.add_argument("--region", "-r", action="append", type=parse_region, required=True)
    video_parser.add_argument("--block", type=int, default=24)
    video_parser.add_argument("--start", type=float, default=None, help="optional start in seconds")
    video_parser.add_argument("--end", type=float, default=None, help="optional end in seconds")
    video_parser.add_argument("--crf", type=int, default=23)
    video_parser.add_argument("--dry-run", action="store_true")
    video_parser.set_defaults(func=mosaic_video)

    args = parser.parse_args()
    if getattr(args, "start", None) is not None and getattr(args, "end", None) is not None:
        if args.start < 0 or args.end <= args.start:
            parser.error("--start must be >= 0 and --end must be greater than --start")
    try:
        return args.func(args)
    except (ValueError, OSError, subprocess.SubprocessError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
