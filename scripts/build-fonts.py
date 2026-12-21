#!/usr/bin/env python3
"""Build small, self-hosted WOFF2 subsets from Google Fonts.

Run from the project root:
    PYTHONPATH=../.cache/pydeps python3 scripts/build-fonts.py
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
    parser = TextExtractor()
    parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
    text = "".join(parser.parts) + (ROOT / "app.js").read_text(encoding="utf-8")
    # Strings the script writes into the UI.
    text += (
        "選單收起多謝你，把今晚的雨分享出去。已複製網站連結，傳給今晚想到的人吧。"
        "未能複製連結，請從網址列複製。已複製這句歌詞。未能複製，請長按歌詞選取。"
        "影片未能開始播放，請再試一次。未能跳到這一幕，請再試一次。"
        "影片未能播放，請檢查網絡後再試。一半暖金回憶，一半雨夜現在。"
    )
    return text


def request_css(family: str, weights: list[int], text: str) -> str:
    query = (
        "https://fonts.googleapis.com/css2?"
        + urllib.parse.urlencode(
            {"family": f"{family}:wght@" + ";".join(map(str, weights)), "text": text, "display": "swap"}
        )
    )
    request = urllib.request.Request(query, headers={"User-Agent": UA})
    with urllib.request.urlopen(request, timeout=45) as response:
        return response.read().decode("utf-8")


def download_woff2(family: str, css: str, out_prefix: str, text: str) -> None:
    blocks = re.findall(r"@font-face\s*\{([^}]+)\}", css)
    if not blocks:
        raise RuntimeError(f"No @font-face blocks returned for {family}")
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

        raw_path = RAW_DIR / f"{out_prefix}-{weight}.ttf"
        RAW_DIR.mkdir(parents=True, exist_ok=True)
        request = urllib.request.Request(url_match.group(1), headers={"User-Agent": UA})
        with urllib.request.urlopen(request, timeout=60) as response:
            raw = response.read()
        raw_path.write_bytes(raw)

        font = TTFont(io.BytesIO(raw))
        font.flavor = "woff2"
        output = FONT_DIR / f"{out_prefix}-{weight}.woff2"
        font.save(output)
        font.close()
        print(f"{output.name}: {output.stat().st_size / 1024:.0f} KB")


def main() -> None:
    FONT_DIR.mkdir(parents=True, exist_ok=True)
    text = page_text()
    chars = "".join(dict.fromkeys(text))
    latin = "".join(chr(code) for code in range(32, 127)) + "—–·’‘“”…"
    print(f"Page characters: {len(chars)} (CJK {sum(1 for c in chars if '\u4e00' <= c <= '\u9fff')})")

    families = [
        ("Chiron GoRound TC", [900], "chiron-goround", chars),
        ("Shippori Mincho", [700], "shippori-mincho", chars),
        ("Barlow Condensed", [600, 700], "barlow-condensed", latin),
        ("Noto Sans TC", [400, 500, 700], "noto-sans-tc", chars),
    ]

    for family, weights, prefix, glyph_text in families:
        css = request_css(family, weights, glyph_text)
        download_woff2(family, css, prefix, glyph_text)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # noqa: BLE001
        print(f"Font build failed: {exc}", file=sys.stderr)
        raise
