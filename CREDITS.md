# Credits & asset provenance

This site was assembled on 2026-12-21 from 糖糖's existing project assets. No new images, voices, video shots, or music were generated for this build.

## Source material — current final cut (2026-12-21 evening)

The homepage now shows 《雨の街で》**完成版（一鏡到底）**. The earlier 52-shot 3:53.75 cut is still documented in the blog as a draft case study; it is no longer the film played on the site.

| Source | What was used |
|---|---|
| `/Users/wingkanchan/Desktop/IGOAL/AI 本地模型/Video/糖糖/糖糖MV/雨の街で 《敢愛敢做》翻唱v2  4K.mp4` | Final 4K master: 1,049,262,383 bytes, 3840×2160, 30 fps, 238.866667 s (3:58.87), H.264 + AAC 44.1 kHz stereo. |
| `../tangtang-club/assets/video/rainy-street-safe-1080p.mp4` | FFmpeg-baked **safe** 1080p derivative of the final: `scale=1920:1080:flags=lanczos,pixelize=w=24:h=24:enable='between(t,60,79)+between(t,131,141)+between(t,160,212)'`, libx264 CRF26, 30fps, AAC 192k. Source for the main-site 720p encode. |
| `../tangtang-club/assets/video/rainy-street-safe-vertical-1080p.mp4` | FFmpeg-baked safe 9:16 cut from 2:40–3:55 (160–235 s), baked mosaic 0–52 s; source for the 720p short. |
| `../mv/v2/TIMELINE_V2.md`, `../mv/v2/previz/timeline.js` | One-take camera movements; basis for the eight chapter camera notes (hand-written, not official copy). |
| `../mv/SHOTLIST.md`, `../mv/README.md` | The earlier 52-shot draft's character setting (22-year-old virtual singer; black bob, cream knit, camel coat, clear umbrella) and the blog's draft case study. No longer the current film description. |
| YouTube Data API, channel's final upload (public since 2026-12-21 21:00 HKT) | Duration, chapter timestamps (00:00 / 00:26 / 01:27 / 01:55 / 02:05 / 02:34 / 03:03 / 03:32), and the zh-TW bilingual caption track downloaded for the optional WebVTT. |
| `../yt/TANGTANG_CHANNEL.md`, `../yt/tangtang_sync.json` | Official channel title 「糖糖 TONG TONG」, channel ID `UCF6OOhmVJIDqCFhwS3M1k4Q`, public handle `@tangtang.tongtong`, and the 2026-12-21 privacy policy. Only the channel URL is linked on the site. |
| `assets/rainy-street-film-ja-zh.vtt` | All 44 Japanese + Traditional Chinese caption cues from the final 4K's burned-in subtitle text (recovered 2026-12-21 from the CapCut text track; times 00:30.000–03:37.467). Copy is verbatim, including the source's split lines and repeated choruses; the picker/`複製全部` read the same 44 lines. Intro/interlude/outro music markers are not selectable. |
| `../muse_bball/final_30s.mp4` | Frames at 00:00:04.9 and 00:00:29.0 → `bball-smile-*` and `bball-court-*`. Side story quote: 「一場未夠㗎，再嚟！」 from `../muse_bball/SHOTLIST.md`. |
| `../tangtang_ig/糖糖_IG_開設建議.md` | Instagram handle `@tangtang.tongtong` exists; the site does not link it yet. |
| <https://content-is-quin.vercel.app/>, <https://www.freedidi.com/22567.html> | Structural and craft references only (editorial hierarchy, colour blocking, CTA, long-form tutorial IA). No copy, image, logo or code was taken from them. |

## Shipped rasters — final-cut stills

All new stills were extracted from the final 4K master at the times below, resized with Pillow (LANCZOS) and saved as WebP quality 82, method 6. The still times are outside the baked-mosaic windows (60–79, 131–141, 160–212 s).

| Shipped file(s) | Source time | Size / note |
|---|---:|---|
| `hero-rain-900.webp`, `hero-rain-1800.webp` | 0:45 | 900×506 / 1800×1012. |
| `film-poster-1600.webp` | 0:40 | 1600×900; also source for `og-image.jpg` (centre crop 1200×630, JPEG q88). |
| `about-umbrella-700.webp`, `about-umbrella-1400.webp` | 0:51 | 700×394 / 1400×788. |
| `world-rain-800.webp`, `world-rain-1600.webp` | 2:27 | 800×450 / 1600×900. |
| `lyric-eyes-600.webp`, `lyric-eyes-1200.webp` | 2:37 | 600×338 / 1200×675. |
| `memory-twirl-800.webp`, `memory-twirl-1600.webp` | 3:35 | 800×450 / 1600×900; top-down dance moment. |
| `world-memory-800.webp`, `world-memory-1600.webp` | 3:56 | 800×450 / 1600×900; after the rain, rainbow and title. |
| `short-poster-720.webp` | final 9:16 safe cut, 0:55 | 720×1280; copied from the club's new final-cut poster. |
| `post-mosaic-demo-1600.webp` | old draft `mv/stills/shot20.png` | **Technique demonstration only**; two background signs pixelated, not current film artwork. |
| `bball-court-760.webp`, `bball-court-1280.webp`; `bball-smile-560.webp`, `bball-smile-960.webp` | `../muse_bball/final_30s.mp4` at 00:00:29.0 / 00:00:04.9 | 760 / 1280 and 560 / 960 px wide, quality 82. |
| `assets/favicon.svg` | authored for this site | Drop + glint; ink ground, sugar-pink drop. |

## Shipped video & captions — current final cut

- **`assets/video/rainy-street-film-720p.mp4`** ← clean final 4K master (Desktop 2026-12-18, 3840×2160, 30 fps, 238.866667 s), re-encoded 2026-12-21 evening on the user's no-mosaic instruction. Command: `ffmpeg -i <final4K> -map 0:v:0 -map 0:a:0 -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 27 -pix_fmt yuv420p -profile:v high -level 4.0 -c:a aac -b:a 160k -ac 2 -movflags +faststart <out>`. Result: 1280×720, 30 fps, 238.866667 s, 37,736,916 bytes. **No mosaic.**
- **`assets/video/rainy-street-short-720p.mp4`** ← clean final 4K master, `-ss 160 -t 75`, `crop=1215:2160:(iw-1215)/2:0,scale=720:1280:flags=lanczos`, CRF 27, AAC 128k, faststart. Result: 720×1280, 30 fps, 75.000 s, 10,681,167 bytes. **No mosaic.**
- **`assets/video/rainy-street-vertical-720p.mp4`** ← user post-produced 9:16 full MV. **2026-12-22 00:50 updated master**: `/Users/wingkanchan/Desktop/IGOAL/AI 本地模型/Video/糖糖/糖糖MV/MV short(1).mp4` (2160×3840, 30 fps, 238.866667 s, 1,044,980,781 bytes, SHA-256 `bc8fd138…`); supersedes 2026-12-21 source `MV short.mp4` (`5c915e9b…`). Re-encoded: `fit.py --width 720 --height 1280 --quality 27 --preset medium --fps 30` (same 9:16 aspect, no crop). Result: 720×1280, 30 fps, 238.867 s, 37,451,819 bytes (SHA-256 `1ec91061…`), H.264/AAC. **No mosaic; burned-in captions preserved; source audio not re-normalised.** Page uses `?v=2`.
- **`assets/images/vertical-poster-720.webp`** ← `../mv/v2/full_vertical_final/mv_full_vertical_cover_1080x1920.jpg` (720×1280, 53,142 bytes), used as the 9:16 full mode poster.

- **`assets/video/rainy-street-draft-720p.mp4`** ← `../mv/out/MV_雨の街で_1080p_final.mp4` (the 52-shot 3:53.75 draft, 1920×1080 24 fps). Scale 1280:720 lanczos, CRF 27, AAC 160k, faststart. Result: 1280×720, 24 fps, 233.750 s, 29,774,732 bytes. Published in the draft lesson on 2026-12-21 evening.
- **`assets/video/rainy-street-draft-vs-final-1080p.mp4`** — full-length draft-vs-final comparison, 1920×1080, 30 fps, 238.866667 s, 39,237,136 bytes. Left = draft, right = final; both 900×506. Aligned by soundtrack cross-correlation: final = draft + 2.227375 s; draft is padded with tpad (+2.227375 s start, +2.889292 s end) so the final plays whole. Audio is the final soundtrack. Cream/ink labels typeset locally with Pillow (Heiti TC / Hiragino Sans GB). Poster `assets/images/draft-vs-final-1600.webp` from 60 s; draft cover `draft-film-cover-1600.webp` from `../mv/out/cover.jpg`.
- **`assets/video/upscale-comfyui-reca-vsr-3up.mp4`** ← `../upscale_test/compare_3up_full.mp4` (1920×404, 6.083 s, 24fps, no audio, 3,930,872 bytes), labels: Lanczos 3× / Real-ESRGAN x4 → 1440p / ComfyUI ReCaVSR 3×. **`assets/video/upscale-comfyui-reca-vsr-face.mp4`** ← `../upscale_test/compare_2up_face_100pct.mp4` (1600×748, 6.083 s, 24fps, no audio, 5,580,304 bytes), labels: Real-ESRGAN x4 → 1440p (1:1 crop) / ReCaVSR 3× (1:1 crop). Posters `upscale-comfyui-reca-vsr-3up-960.webp` / `...-face-960.webp` from the 2.0 s frames. Source test notes: `../upscale_test/RESULT.md` (2026-12-14, Windows RTX 4070 SUPER 12GB, ComfyUI 0.48.2, ComfyUI-ReCaVSR v2.0.0, D3 first 6s).
- `assets/rainy-street-film-ja-zh.vtt` was rebuilt 2026-12-21 evening from the exported CapCut draft's text track (`~/Movies/CapCut/User Data/Projects/com.lveditor.draft/MV MV/draft_info.json`, 44 text segments), so its text and timing now match the cleaned 4K's burned subtitles. This replaced the earlier 38-line literal-translation track from the Dec 16 SRT, which did not match the final captions.

- The old 52-shot draft files are no longer referenced by the site and have been removed from `assets/`; their process notes remain in the blog lesson.
- `scripts/build-fonts.py` was rerun for the new copy; the chunked Unicode-range fonts remain.

## Soul ID evidence (added 2026-12-21)

- Read on 2026-12-21 via the Higgsfield CLI (`higgsfield soul-id list --json`, `higgsfield generate list --image --size 100 --json`): Soul `B_JP`, id `f04ad926-59e4-4d47-8a1e-19d405748a90`, type `soul_2`, status `completed`, created 2026-12-01T12:06:47Z. In that snapshot 50 of the 100 recent image jobs referenced B_JP (49 completed). No account email, token or unrelated private data is included.
- `assets/images/soul-id-bjp-reference-1600.webp` ← `soul_b/B_strip.png` (six reference angles), 1600 px wide WebP q86.
- `assets/images/soul-id-bjp-test-1600.webp` ← `soul_b/soul_test.png` (same Soul ID, different room), resized to 1600×900 WebP q84.
- `assets/images/soul-id-bjp-review-1600.webp` ← six completed Higgsfield B_JP image results dated 2026-12-10: jobs `8d66956a-b47c-4bd8-8d78-f9aa6c947105`, `d87df6f9-9d07-4bf4-999f-163c67108a59`, `aa783dfd-eaa2-4a4a-a9f3-63ca4923ab5c`, `48cbfc5e-aff4-4610-8886-026e5ceea860`, `eef1494a-784c-4ad7-b41d-35ca755ac875`, `d22233d9-5250-4d4d-89e0-5517c4bfd1ec`. Labels/typeset added locally with Pillow (Heiti TC / Hiragino Sans GB); no new Higgsfield generation was run.
- Also reflected in `content/blog/same-tangtang-character-consistency.md`; the initial-52-shot article now names Soul ID B_JP and links to this evidence page.

## Shot-consistency comparison videos (added 2026-12-21)

- **Eight clips**: `assets/video/previz-vs-final-{01-a0,02-a,03-b2,04-c5,05-d3,06-e3,07-f5,08-g6}.mp4` — 1280×720, 24 fps, H.264 CRF 26 + AAC 128k, faststart. Each is a side-by-side cut: left = the actual three.js previz video-reference for that generation; right = the same time range from the unmosaicked final 4K master (read-only source). After the 2026-12-21 evening instruction, the main player also uses the clean 4K-derived 720p file.
- **Ranges (final 4K master → previz file)**: 0.000–27.933s ← `mv/v2/previz/previz_A0_30_v8.mp4`; 27.933–57.833s ← `previz_A30_v5.mp4`; 57.833–88.000s ← `previz_B30.mp4`; 88.000–118.000s ← `previz_C30_v6.mp4`; 118.000–148.000s ← `previz_D30_v6.mp4`; 148.000–178.000s ← `previz_E30_v6.mp4`; 178.000–208.000s ← `previz_F30_v9_block.mp4`; 208.000–235.718s ← `previz_G27_v11.mp4`. The 3:55.75–3:58.87 credit/title tail is not in the comparisons.
- **Model/resolution facts**: all eight segments were generated with Seedance 2.5 in Higgsfield. A0, B2, C5, D3: 854×480 → Topaz Starlight Precise 2.5 (`slp-2.5`) → 3838×2158 → 4K canvas. A, E3, F5, G6: 3840×2160 native 4K after re-generation (no upscale). Metadata on the upscaled files records `topazcloud=slp-2.5`; the final 4K master is 3840×2160 at 30 fps.
- **Artwork**: 1280×720 cream/ink card typography and labels typeset locally (Pillow; Heiti TC / Hiragino Sans GB; Barlow Condensed for numbers). `assets/images/previz-vs-final-*-960.webp` posters are frames from each compare clip at 4/15/12/20/15/15/15/20 s respectively; `previz-vs-final-cover-1600.webp` is the A-card frame at 15 s. No new video generation was run for these comparisons: source reading, cutting, scaling and audio slice only.
- Source model notes: `../mv/v2/TIMELINE_V2.md` and session records for the v2 generation round; file metadata in `../mv/v2/up4k_slp/*.mp4` and `../mv/v2/up4k_B2_src.mp4`, final source files `../mv/v2/sampleA4k/raw.mp4`, `sampleE4k/raw.mp4`, `sampleF4k/raw.mp4`, `sampleG7_4k/raw.mp4`.

### Upscale comparison tests (added 2026-12-21, evening)

- **`upscale-vs-no-upscale-c5.mp4`** — 1920×1080, 24 fps, 30.0 s, silent. Left: 854×480 C5 source (`../mv/v2/sampleC5/clipC5_30s.mp4`), centre crop 187×102 at (327,96) scaled bicubic to the 840×460 display box. Right: `../mv/v2/up4k_slp/C5_slp4k.mp4` normalised to 3840×2160, crop 840×460 at (1472,432) (original pixels). A fixed same crop is used for the full clip.
- **`upscale-methods-a0.mp4`** — 1920×1080, 24 fps, 30.0 s, silent. Same A0 854×480 source (`../mv/v2/sampleA0c/raw.mp4`) for all four: no upscale (480p original crop), FFmpeg `scale=3840:2160:flags=lanczos`, Topaz Video standard (`../mv/v2/up4k/A0_4k.mp4`, metadata `topazcloud=sld-1`, 16 credits), Topaz Starlight Precise 2.5 (`../mv/v2/up4k_slp/A0_slp4k.mp4`, `slp-2.5`, 99 credits). Each panel is the same 840×460 crop at (2720,480) of a 3840×2160 normalise; source crop 187×102 at (605,107). 4-up layout.
- Posters: `assets/images/upscale-methods-a0-960.webp` from t=21 s; `upscale-vs-no-upscale-c5-960.webp` from t=20 s. Both silent; clips cut/scaled only, no new generation. `content/blog/shot-consistency-previz-vs-final.md` explains that this is a 1:1 pixel crop test, not a full-frame size comparison.
- Upscale model facts from generation session records / metadata: standard Topaz 16 credits per 30 s, Starlight Precise 2.5 99 credits per 30 s, Seedance 2.5 native 4K re-generation 840 credits per 30 s (A, E3, F5, G6); VOSR 2.0 was only a 1× 480p detail pass and is not in the 4K method matrix.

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
- Five lessons in `content/blog/` (the initial four plus the shot-consistency comparison) were written from `mv/README.md`, `mv/SHOTLIST.md`, `song/full/FULL_jp.srt`, the actual web encodes and the existing `capture/redact.py` pixelation method. The long-form tutorial information architecture was referenced from <https://www.freedidi.com/22567.html>; no text, images, layout or code were copied from it.
- Runtime JavaScript has no analytics, cookies or network calls. `scripts/mosaic.py` uses ffmpeg/ffprobe (subprocess) for video and Pillow for stills.

## Notes for future edits

- If a new font glyph is added to the visible copy, re-run `scripts/build-fonts.py` so the chunked subsets and `fonts.css` include it, then `npm run build:content`.
- If a photograph or video is replaced, update this file in the same change with its source, transformation and rights status.
- Character/world canon lives in `../mv/SHOTLIST.md`, `../mv/README.md`, `../song/full/FULL_jp.srt` and `../muse_bball/SHOTLIST.md`; treat those as the source of truth over this marketing copy.
- New content workflow and works schema: see `README.md` sections 「不斷更新 Blog 教學」 and 「更新原創作品」.

## Generation prompt reference page (added 2026-12-21, evening)

- New lesson `content/blog/rainy-street-generation-prompts.md` → `blog/rainy-street-generation-prompts/`. It lists the 8 final takes' actual Seedance 2.5 prompts with all flags: `--mode omni_reference --duration 30 --aspect_ratio 16:9 --generate_audio false`; `--resolution` differs by segment. Source: exact tool-call commands in the main v2 generation session; prompt files `mv/v2/prompts/{A0_v6,A4,B2,A3,D2,E4,F2,G8}.txt`.
- Final-take mapping confirmed against the CapCut draft (text track/timelines) and visual SSIM: A0→`sampleA0_1080` (A0_v6, 1080p), A→`sampleA4k` (A4, 4K), B2→`sampleB2` (B2, 480p), C5→`sampleC5` (A3, 480p), D3→`sampleD3` (D2, 480p), E→`sampleE4k` (E4, 4K), F→`sampleF4k` (F2, 4K), G→`sampleG7_4k` (G8, 4K).
- All 25 original reference files are copied (byte-identical) into `assets/references/rainy-street/`: 13 images, 8 previz MP4s, 4 vocal WAVs. 480px WebP thumbnails are in `thumbs/`. Machine-readable manifest: `assets/references/rainy-street/generation-prompts.json`. Source files came from `mv/v2/refs/` and `mv/v2/previz/`; the B2/C5 previz used the exact `mv/v2/refs/previz_*.mp4` versions submitted (B2 differs from the copy in `mv/v2/previz/`).
- No new generation was run; this is a transcription of existing prompts, references and settings only.

## Native-4K vs Starlight comparison and cost ledger (2026-12-22)

- `assets/video/native-4k-vs-1080p-vs-starlight-a0.mp4` — 1920×1080, 24fps, 30s, no audio, 10,407,390 bytes. Built by `.tmp-tt/render-native-vs-starlight.py` from three existing A0 takes: `mv/v2/sampleA0_4k/raw.mp4` (native 4K, 840 credits), `mv/v2/sampleA0_1080/raw.mp4` (1080p, 480 credits) and `mv/v2/up4k_slp/A0_slp4k.mp4` (480p→Starlight Precise 2.5, 90+99 credits). Top row = full frames at 600×338; bottom row = 600×338 1:1 crop at the same normalised box (x 45%, y 23%). **Different takes**, explicitly labelled not a same-take benchmark. Poster/cover `assets/images/native-vs-starlight-cover-1600.webp` from the 28.333s frame.
- `content/blog/native-4k-vs-starlight-a0.md` — new lesson, order 7. Cross-linked from `shot-consistency-previz-vs-final` and `ai-mv-production-guide`.
- `content/blog/site-production-costs.md` + `content/site-costs.json` — site-wide cost ledger: 2026-12-10 00:07 → 2026-12-22 01:27 HKT balance reconstruction: opening 321.98, credits added 15,541.77, spent 13,235.27, closing 2,628.48; at 75 credits ≈ HK$25 → about HK$4,412 spent / HK$5,181 funded / HK$876 remaining. Includes HK$0 categories for text/blog and derivative images. Linked from every footer, every blog hero meta, About and works hero.

## Previz lesson and DSH cost (2026-12-22)

- New lesson `content/blog/previz-blender-threejs-dsh.md` → `/blog/previz-blender-threejs-dsh/` (order 9). Uses existing previz assets only — no new paid generation.
- `assets/video/previz-blender-12s.mp4` — copied byte-identically from `../stepbystep/previz_288f_24fps.mp4`: 12.0s, 1280×720, 24fps, no audio. Poster from t=6s.
- `assets/video/previz-threejs-a0-v25.mp4` — copied from `../mv/v2/previz/previz_A0_30_v25.mp4`: 30.0s, 960×540, 24fps, AAC. Poster from t=20s. It is the late A0 v25 example, not the first three.js pass.
- Cover `assets/images/previz-blender-threejs-cover-1600.webp`; posters `previz-blender-12s-poster-960.webp`, `previz-threejs-a0-v25-poster-960.webp`.
- DSH cost (corrected 2026-12-22 after including all usage types and models) in `content/site-costs.json`: 2026-12-10 00:00 to 2026-12-22 01:27 HKT, 8,469 usage records, 3,462,521,235 tokens, US$36.85 = HK$287.45. DeepSeek Flash (assistant + 13 compaction summaries): 8,402 records, 3,423,786,188 tokens (99.25% cache read), US$21.37 = HK$166.70. Claude Opus 5.5 via Perplexity (67 replies on 12-17 20:54–21:33): 38,735,047 tokens, US$15.48 = HK$120.75. Higgsfield HK$4,411.76 + DSH HK$287.45 = about HK$4,699 (rounded HK$4,700). All site total copy updated from HK$4,400 → HK$4,570 → HK$4,700.
- CapCut post-production timing from metadata: draft created 2026-12-12 13:39:06 HKT; first 4K output 12-17 02:33; final 16:9 v2 12-18 11:42; user 9:16 v1 12-21 21:28; v2 12-22 00:50; draft last modified 12-21 20:58:26. No CapCut payment record found (cost shown HK$0); these are calendar spans, not active editing time.
- First-pass previz timings from session logs: Blender request 12-01 19:28:14 → previz 19:45:26 = 17m12s; three.js request 12-11 04:23:56 → first full timeline 04:51:02 = 27m06s. DSH first-pass cost: US$0.189 and US$0.161 respectively (inside the HK$287, not additive).

## Song production failures lesson (2026-12-22)

- New lesson `content/blog/song-production-failed-versions.md` → `/blog/song-production-failed-versions/` (order 10, category 音樂製作). Adds nine playable audio demos under `assets/audio/`: SoulX-Singer 3-min failed take, SeedVC A/B, heartlib medley, MuLaCover 4m55, FULL_JUN_OFFICIAL 5:01, the final `FULL_jp` 3:53.72, FINAL_3MIN_RAP 3:00, 對唱版_AyaJun 2:40, and PILOT_RB_30s 43.85. Also documents rejected alternate styles (Rap R&B, Aya/Jun duet, full Cantonese, original/slower MuLaCover, heartlib new songs) and notes Suno/Udio were only considered, never used; RVC not trained. No new generation; all audio are byte copies from `../song`.
- Cover `assets/images/song-final-making-cover-1600.webp`, built from a waveform of `song/full/FULL_jp.mp3`. Lesson includes a data chart for melody accuracy (SheetSage2 48.1% → F0 rewrite 84.4%).
- Pre-period topic cost: 586 DSH replies across sessions `5ac4de92` + `dff085e1` (2026-12-08 15:48 → 2026-12-10 06:23), US$1.03 ≈ HK$8.03; local GPU, HK$0 credits. This is before the site-cost ledger’s 2026-12-10 00:07 start, so not added to the HK$4,700 total; noted in cost-page exclusions.
- Expanded the lesson into the full song-creation process: Cantonese→Japanese lyric choices/mora counts, all final Japanese lyrics (details disclosure), 99.4→68 BPM 4/4 detail with chart, E major + 308 vocal notes + E4–C#6 range, chord/tonality correction, section timing (4:55→3:53.7), and measured loudness −16.3 LUFS / −0.4 dBFS true peak. Page title/SEO title updated; slug unchanged. Added the playable PILOT_RB_30s mix plus a responsive 13-bar arrangement timeline (chroma-detected chords Bm/E/E/A/E/B/E/A/E/D/D/A/E; other, Jun vocal, 808, kick, half-time snare, hats, snap, rain-foley event lanes; no external chart library). Added a final voice-origin section: final female vocal is YuE2-generated (style "intimate female vocal", seed 42, no voice reference); the Aya 9.14s reference was SeedVC-only and not used in final. Anchor #voice-origin.
