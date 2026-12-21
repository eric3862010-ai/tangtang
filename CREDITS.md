# Credits & asset provenance

This site was assembled on 2026-12-21 from 糖糖's existing project assets. No new images, voices, video shots, or music were generated for this build.

## Source material

| Source | What was used |
|---|---|
| `../mv/SHOTLIST.md`, `../mv/README.md` | Character setting (22-year-old Japanese virtual singer; black bob, cream knit, camel coat, clear umbrella), 52-shot structure, two-world visual rule, runtime, film credits and confirmed facts. |
| `../mv/out/MV_雨の街で_1080p_final.mp4` | Master for the 720p web film. |
| `../mv/out/MV_雨の街で_vertical_75s.mp4` | Master for the 720p 9:16 short. |
| `../mv/stills/shot04.png`, `shot14.png`, `shot15.png`, `shot20.png`, `shot37.png`, `shot48.png` | Stills for the profile, compare slider, lyrics, poster and all crops. |
| `../mv/out/cover.jpg` | Source for `assets/images/og-image.jpg`. |
| `../song/full/FULL_jp.srt` | Exact Japanese lyric lines and Traditional Chinese translations, converted to `assets/rainy-street-film-ja-zh.vtt`; six excerpts shown in the lyric browser. |
| `../muse_bball/final_30s.mp4` | Frames at 00:00:04.9 and 00:00:29.0 → `bball-smile-*` and `bball-court-*`. Side story quote: 「一場未夠㗎，再嚟！」 from `../muse_bball/SHOTLIST.md`. |
| `../yt/TANGTANG_CHANNEL.md`, `../yt/tangtang_sync.json` | Official channel title 「糖糖 TONG TONG」, channel ID `UCF6OOhmVJIDqCFhwS3M1k4Q`, public handle `@tangtang.tongtong`, and the 2026-12-21 privacy policy. Only the channel URL is linked on the site; no private upload title or ID is exposed. |
| `../tangtang_ig/糖糖_IG_開設建議.md` | Confirms `@tangtang.tongtong` is the reserved Instagram handle but the account is not opened. No Instagram link is rendered on the site. |
| <https://content-is-quin.vercel.app/> | Structural and craft reference for colour blocking, editorial hierarchy and calls to action. No copy, image, logo or code was taken from it. |

## Shipped rasters

All derived images are resized/cropped with Pillow and encoded as WebP with `method=6`. Lower-width variants are in `srcset`; both variants for a given name are from the same source and transformation.

| Shipped file(s) | Source | Transformation |
|---|---|---|
| `hero-rain-900.webp`, `hero-rain-1800.webp` | `mv/stills/shot37.png` | 900 / 1800 px wide, quality 84. Hero art direction crops with CSS `object-fit`. |
| `about-umbrella-700.webp`, `about-umbrella-1400.webp` | `mv/stills/shot04.png` | 700 / 1400 px wide, quality 82. |
| `world-memory-800.webp`, `world-memory-1600.webp` | `mv/stills/shot14.png` | 800 / 1600 px wide, quality 82. |
| `world-rain-800.webp`, `world-rain-1600.webp` | `mv/stills/shot20.png` | 800 / 1600 px wide, quality 82. |
| `lyric-eyes-600.webp`, `lyric-eyes-1200.webp` | `mv/stills/shot48.png` | 600 / 1200 px wide, quality 82. |
| `film-poster-1600.webp` | `mv/stills/shot20.png` | 1600 × 900, quality 84; clean poster without baked-in title. |
| `short-poster-720.webp` | `assets/video/rainy-street-short-720p.mp4`, frame at 00:00:12 | 720 × 1280 WebP, quality 80. |
| `og-image.jpg` | `mv/out/cover.jpg` | Centre crop to 1200 × 630, JPEG quality 88. |
| `bball-court-760.webp`, `bball-court-1280.webp` | frame at 00:00:29.0 of `muse_bball/final_30s.mp4` | 760 / 1280 px wide, quality 82. |
| `bball-smile-560.webp`, `bball-smile-960.webp` | frame at 00:00:04.9 of `muse_bball/final_30s.mp4` | 560 / 960 px wide, quality 82. |
| `memory-twirl-800.webp`, `memory-twirl-1600.webp` | `mv/stills/shot15.png` | 800 / 1600 px wide, quality 82; used in the rain-night photo essay. |
| `post-mosaic-demo-1600.webp` | `mv/stills/shot20.png` run through `scripts/mosaic.py image` on two background signs (`300:20:260:170`, `1630:20:180:150`, block 24), then 1600×900 WebP | **Technique demonstration only** for the pixelation lesson: the cover shows working mosaic on background signage, not a claim that any character content is sensitive. |
| `assets/favicon.svg` | authored for this site | Drop + glint; ink ground, sugar-pink drop. |

## Shipped video & captions

- **`assets/video/rainy-street-film-720p.mp4`** ← `mv/out/MV_雨の街で_1080p_final.mp4`. Command: `ffmpeg -i <master> -map 0:v:0 -map 0:a:0 -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 27 -pix_fmt yuv420p -profile:v high -level 4.0 -c:a aac -b:a 160k -ac 2 -movflags +faststart -metadata title='雨の街で — 糖糖' <out>`. Result: 1280 × 720, 24 fps, H.264 + AAC, 233.75 s, 28 MB.
- **`assets/video/rainy-street-short-720p.mp4`** ← `mv/out/MV_雨の街で_vertical_75s.mp4`. Same encode settings, `scale=720:1280`, `-b:a 128k`. Result: 720 × 1280, 24 fps, H.264 + AAC, 74.67 s, 12 MB.
- **`assets/rainy-street-film-ja-zh.vtt`** ← `song/full/FULL_jp.srt`. Cue text unchanged; comma decimal separators converted to dot timestamps and a `WEBVTT` header added. Optional caption track for the full film; burned-in subtitles remain visible in both masters.
- The videos keep the source's original profile and audio; only the container, resolution and bitrate changed for web delivery.

## Fonts

Self-hosted, text-subset WOFF2 files in `assets/fonts/`. Licences are included in `assets/fonts/licenses/`.

| Family | Weights | Source | Licence |
|---|---|---|---|
| Chiron GoRound TC | 900 | <https://fonts.google.com/specimen/Chiron+GoRound+TC> | SIL OFL 1.1 |
| Shippori Mincho | 700 | <https://fonts.google.com/specimen/Shippori+Mincho> | SIL OFL 1.1 |
| Barlow Condensed | 600, 700 | <https://fonts.google.com/specimen/Barlow+Condensed> | SIL OFL 1.1 |
| Noto Sans TC | 400, 500, 700 | <https://fonts.google.com/specimen/Noto+Sans+TC> | SIL OFL 1.1 |

`scripts/build-fonts.py` reads the shipped HTML and runtime JS, splits the new larger character set into chunks (Google Fonts' `text=` URL limit), downloads a small subset per chunk, writes WOFF2 with fontTools and generates `assets/fonts/fonts.css` with `unicode-range` rules. Fonts are the only third-party visual assets; they are served from this repo.

## Code & copy

- Site structure, styles and interaction code were written for this project. The runtime scripts (`app.js`, `content.js`) are dependency-free; the build-time content generator uses the public npm packages `marked` (Markdown) and `yaml` (front matter).
- Editorial copy is based only on the sources above. The stated age (22) is the character setting and appears next to 「設定年齡」 in the profile. Claims of awards, clients, social accounts, ticket sales, pricing or release status were intentionally not invented.
- Four initial lessons in `content/blog/` were written from `mv/README.md`, `mv/SHOTLIST.md`, `song/full/FULL_jp.srt`, the actual web encodes and the existing `capture/redact.py` pixelation method. The long-form tutorial information architecture was referenced from <https://www.freedidi.com/22567.html>; no text, images, layout or code were copied from it.
- Runtime JavaScript has no analytics, cookies or network calls. `scripts/mosaic.py` uses ffmpeg/ffprobe (subprocess) for video and Pillow for stills.

## Notes for future edits

- If a new font glyph is added to the visible copy, re-run `scripts/build-fonts.py` so the chunked subsets and `fonts.css` include it, then `npm run build:content`.
- If a photograph or video is replaced, update this file in the same change with its source, transformation and rights status.
- Character/world canon lives in `../mv/SHOTLIST.md`, `../mv/README.md`, `../song/full/FULL_jp.srt` and `../muse_bball/SHOTLIST.md`; treat those as the source of truth over this marketing copy.
- New content workflow and works schema: see `README.md` sections 「不斷更新 Blog 教學」 and 「更新原創作品」.
