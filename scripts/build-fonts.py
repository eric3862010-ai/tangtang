#!/usr/bin/env python3
"""Build self-hosted WOFF2 subsets from Google Fonts.

The classroom adds hundreds of new Chinese glyphs, which pushes a single
Google Fonts `text=` request past its URL limit. We therefore chunk the
character set, download one small font per chunk, and write a generated
fonts.css with unicode-range rules so the browser fetches only what a page
needs. The union of all chunks covers every character currently on the site.

Run from the project root (needs `fonttools` and `brotli`):
    python3 scripts/build-fonts.py
Then rebuild content / refresh the page and run npm run build:content.
"""

from __future__ import annotations

import io
import re
import sys
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

from fontTools.ttLib import TTFont


ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = ROOT / "assets" / "fonts"
RAW_DIR = ROOT / ".cache" / "fonts"
CHUNK_SIZE = 230
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)


class TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.skip = 0
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in {"script", "style", "svg"}:
            self.skip += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "svg"} and self.skip:
            self.skip -= 1

    def handle_data(self, data: str) -> None:
        if not self.skip and data.strip():
            self.parts.append(data)


def page_text() -> str:
    html_files = [ROOT / "index.html"]
    for folder in ("blog", "works", "about"):
        directory = ROOT / folder
        if directory.exists():
            html_files += sorted(directory.rglob("*.html"))

    parts: list[str] = []
    for file in html_files:
        parser = TextExtractor()
        parser.feed(file.read_text(encoding="utf-8"))
        parts.append("".join(parser.parts))

    text = "".join(parts)
    for script in ("app.js", "content.js"):
        path = ROOT / script
        if path.exists():
            text += path.read_text(encoding="utf-8")
    # Strings the scripts write into the UI.
    text += (
        "選單收起多謝你，把今晚的雨分享出去。已複製網站連結，傳給今晚想到的人吧。"
        "未能複製連結，請從網址列複製。已複製這句歌詞。未能複製，請長按歌詞選取。"
        "影片未能開始播放，請再試一次。未能跳到這一幕，請再試一次。"
        "影片未能播放，請檢查網絡後再試。一半暖金回憶，一半雨夜現在。"
        "已複製程式碼。未能複製，請選取程式碼再試。已複製文章連結。"
        "未能複製連結，請從網址列複製。"
    )
    return text


def chunks(items: list[str], size: int) -> list[str]:
    return ["".join(items[i : i + size]) for i in range(0, len(items), size)]


def request_css(family: str, weights: list[int], text: str) -> str:
    query = (
        "https://fonts.googleapis.com/css2?"
        + urllib.parse.urlencode(
            {
                "family": f"{family}:wght@" + ";".join(map(str, weights)),
                "text": text,
                "display": "swap",
            }
        )
    )
    request = urllib.request.Request(query, headers={"User-Agent": UA})
    with urllib.request.urlopen(request, timeout=45) as response:
        return response.read().decode("utf-8")


def unicode_range(cmap: dict[int, str]) -> str:
    points = sorted(cmap)
    ranges: list[str] = []
    start = previous = points[0]
    for point in points[1:]:
        if point == previous + 1:
            previous = point
            continue
        ranges.append(f"U+{start:04X}" if start == previous else f"U+{start:04X}-{previous:04X}")
        start = previous = point
    ranges.append(f"U+{start:04X}" if start == previous else f"U+{start:04X}-{previous:04X}")
    return ", ".join(ranges)


def build_family(family: str, weights: list[int], out_prefix: str, text_chunks: list[str]) -> list[str]:
    rules: list[str] = []
    for chunk_number, text in enumerate(text_chunks, start=1):
        css = request_css(family, weights, text)
        blocks = re.findall(r"@font-face\s*\{([^}]+)\}", css)
        if not blocks:
            raise RuntimeError(f"No @font-face blocks returned for {family} chunk {chunk_number}")
        got: set[int] = set()

        for block in blocks:
            weight_match = re.search(r"font-weight:\s*(\d+)", block)
            url_match = re.search(r"url\((https://[^)]+)\)", block)
            if not weight_match or not url_match:
                continue
            weight = int(weight_match.group(1))
            if weight in got:
                continue
            got.add(weight)

            request = urllib.request.Request(url_match.group(1), headers={"User-Agent": UA})
            with urllib.request.urlopen(request, timeout=60) as response:
                raw = response.read()
            RAW_DIR.mkdir(parents=True, exist_ok=True)
            (RAW_DIR / f"{out_prefix}-{weight}-{chunk_number}.ttf").write_bytes(raw)

            font = TTFont(io.BytesIO(raw))
            cmap = {code: glyph for code, glyph in font.getBestCmap().items() if code <= 0xFFFF}
            if not cmap:
                raise RuntimeError(f"Empty cmap for {family} {weight} chunk {chunk_number}")
            woff2_path = FONT_DIR / f"{out_prefix}-{weight}-{chunk_number}.woff2"
            font.flavor = "woff2"
            font.save(woff2_path)
            font.close()

            rules.append(
                "@font-face {\n"
                f'  font-family: "{family}";\n'
                "  font-style: normal;\n"
                f"  font-weight: {weight};\n"
                "  font-display: swap;\n"
                f'  src: url("{woff2_path.name}") format("woff2");\n'
                f"  unicode-range: {unicode_range(cmap)};\n"
                "}"
            )
            print(f"{woff2_path.name}: {woff2_path.stat().st_size / 1024:.0f} KB ({len(cmap)} glyphs)")
    return rules


def main() -> None:
    FONT_DIR.mkdir(parents=True, exist_ok=True)
    text = page_text()
    chars = list(dict.fromkeys(text))
    print(f"Page characters: {len(chars)} (CJK {sum(1 for c in chars if '\u4e00' <= c <= '\u9fff')})")
    if not chars:
        raise RuntimeError("No page text found")

    text_chunks = chunks(chars, CHUNK_SIZE)
    latin = "".join(chr(code) for code in range(32, 127)) + "—–·’‘“”…"
    families = [
        ("Chiron GoRound TC", [900], "chiron-goround", text_chunks),
        ("Shippori Mincho", [700], "shippori-mincho", text_chunks),
        ("Noto Sans TC", [400, 500, 700], "noto-sans-tc", text_chunks),
        ("Barlow Condensed", [600, 700], "barlow-condensed", [latin]),
    ]

    all_rules: list[str] = []
    for family, weights, prefix, glyph_chunks in families:
        all_rules += build_family(family, weights, prefix, glyph_chunks)

    css_path = FONT_DIR / "fonts.css"
    css_path.write_text(
        "/* Generated by scripts/build-fonts.py. Do not edit by hand. */\n\n"
        + "\n\n".join(all_rules)
        + "\n",
        encoding="utf-8",
    )
    print(f"wrote {css_path.relative_to(ROOT)} — {len(all_rules)} @font-face rules")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # noqa: BLE001
        print(f"Font build failed: {exc}", file=sys.stderr)
        raise
