# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML, CSS and vanilla JavaScript for the reading experience; Markdown-driven content pages are generated at build time with Node, `marked` and `yaml` and committed as plain HTML. No client framework, server runtime, database or third-party CMS is required. Served from GitHub Pages and importable into Vercel without adaptation.

## Users

People arriving from a social bio or a shared link on their phone, curious who 糖糖 is and what she sounds like. Secondary visitors are listeners and collaborators who want a quick, accurate sense of her world and the finished work; third are makers who come for step-by-step AI production notes and want to try the process themselves.

## Product Purpose

A personal home and growing notebook for 糖糖, a virtual singer. It introduces her character and makes the music film 《雨の街で》 the centrepiece, then extends into an original-works library and a Markdown-driven Blog 教室 of practical making-of lessons. The site should keep growing without redesigning the shell.

Success means a visitor can watch the film, describe who 糖糖 is, send the site to a friend, and — if they make things — find a tutorial they can actually follow.

## Positioning

A virtual singer whose voice moves between a neon-lit Japanese rain night and the warmth of a Cantonese everyday. Most character pages settle for a link list or a media kit; this is an editorial film programme that opens into a working studio: real work, real process, real numbers from making it.

## Operating Context

Designed mobile-first for in-app social browsers at roughly 390 px wide, then composed as a wide editorial spread on desktop. Static hosting only: no account system, backend, analytics, newsletter or payment. The public site is free; it is separate from any gated membership product. All motion and media must remain usable on a modest phone connection. Key material lives alongside this project in `../mv/`, `../song/full/FULL_jp.srt`, `../muse_bball/` and `../yt/`. Content authors edit Markdown/JSON under `content/`, then run `npm run build:content`; generated HTML is committed for GitHub Pages.

## Capabilities and Constraints

Home: anchor navigation, a self-hosted MP4 of the 3:58.87 completed one-take music film (720p, 37 MiB) with a 75-second vertical cut in the same player, an interactive rain-night × post-rain light comparison, a 38-line full-lyrics browser based on the final MV caption track, eight chapter jumps with one-take camera notes, share/copy, and a new aqua classroom band that pulls the latest lessons from `content/blog/`. Dedicated pages: `/works/` (four original works, type filters, linked to on-site playback and the photo essay), `/works/rain-night-vol-01/` (six-still photo essay), `/blog/` (four-lesson index with category filter, client-side search, reading order and RSS), four generated lesson pages, `/blog/feed.xml`, and generated `sitemap.xml`. A `?watch=short#film` deep link opens the 9:16 short. Everything still reads without JavaScript; filters/search are progressively enhanced.

The public site may host only **censored** (pixelated) versions of sensitive original works; the current MV and 9:16 short are FFmpeg-baked safe masters and both carry `censored: true` / a visible 打格版 badge in `content/works.json`. `scripts/mosaic.py` makes real pixelated copies of images/video before publishing, and the do-not-publish-uncensored-master rule is stated in the works page and the safety lesson. Do not confuse this with a player overlay. `youtubeUrl` is an optional works field: do not populate it until the user has explicitly approved the video as public; at handoff the channel has 0 public videos and one private upload. Do not link any private upload, give its title, or imply public videos exist. Website publication does not change YouTube privacy; any YouTube publish or schedule still needs explicit approval. The official YouTube channel `@tangtang.tongtong` is linked in navigation, closing and footer; the Instagram account @tangtang.tongtong exists but is not linked from the site yet. No fabricated contact details, customer counts, awards, pricing or release dates. Exception (direct user request, 2026-12-21 evening): the shot-consistency/upscale comparison clips in the lesson use the unmosaicked 4K master for 1:1 detail; the main player and works stay on baked safe masters.

## Brand Commitments

Name: 糖糖 / TONG TONG. Role: virtual singer. Canonical look from 《雨の街で》: black bob with wispy fringe, cream knit, camel coat, clear umbrella. Palette and mood come from the film: ink-blue rain night, warm cream paper, sugar pink, cool aqua, amber memory. Languages: Japanese lyrics and Cantonese in the street-basketball side story. Series name for the teaching blog: 「糖糖教室」 with the pale aqua-wash classroom field. User-supplied references: content-is-quin.vercel.app (craft bar for hierarchy, colour blocking and direct calls to action, not a layout to clone) and freedidi.com/22567.html (long-form tutorial information architecture: clear title/meta, step sections, commands, sidebar search/next-prev, not a visual skin to copy).

## Evidence on Hand

`../mv/v2/TIMELINE_V2.md`, `../mv/v2/previz/timeline.js`: final one-take camera movements. The final 4K master is 3840×2160, 30 fps, 238.866667 s; `../tangtang-club/assets/video/rainy-street-safe-1080p.mp4` is the baked-safe 1080p source for this site. Still timestamps: hero 0:45, poster 0:40, about 0:51, world-rain 2:27, lyric-eyes 2:37, memory-twirl 3:35, world-memory 3:56. The superseded 52-shot draft (3:53.75) and its stills are documented only as the blog case study: `../mv/SHOTLIST.md`, `../mv/README.md`, `../mv/stills/shot04.png` etc. `../song/full/FULL_jp.srt`: exact Japanese lyric lines and Traditional Chinese translations. `../muse_bball/SHOTLIST.md` and its Clip 1 frames: 糖糖 × Jun street-basketball series, including the line 「一場未夠㗎，再嚟！」. `../yt/TANGTANG_CHANNEL.md`: official channel ID `UCF6OOhmVJIDqCFhwS3M1k4Q`, handle `@tangtang.tongtong`, title 「糖糖 TONG TONG」, and the 2026-12-21 policy that all uploads remain private until the user explicitly approves publishing. `../tangtang_ig/糖糖_IG_開設建議.md`: Instagram account `@tangtang.tongtong` exists; the site does not link it yet. Site content seeds: `content/blog/*.md` (four initial lessons), `content/works.json` (four works, one still 製作中), `content/photo-series.json` (six MV stills). Reference tutorial read on 2026-12-21: <https://www.freedidi.com/22567.html>. Source article for `scripts/mosaic.py` behaviour: existing project tool `../capture/redact.py` (pixelize region via ffmpeg crop → pixelize → overlay).

## Working Assumptions

- The site is public at `https://tangtangtongtong.ai/` on GitHub Pages (repo `eric3862010-ai/tangtang`). No Vercel account is authenticated in this workspace; Vercel import remains optional.
- The official YouTube channel title is 「糖糖 TONG TONG」, so the site uses TONG TONG as its Latin brand instead of the earlier working romanisation. No other official social links or contact address exist, so the site links to its own sections, the official channel, and native share/copy actions.
- The channel has no public videos at handoff. Its single private upload stays private; the site's embedded film is the local web encode and is not claimed as a public YouTube video.
- Showing 糖糖's street-basketball side as a short “Side B” teaser is appropriate; it is labelled as another story, not as a released feature.
- Copy can be crafted around the supplied facts; character-setting details are labelled and commercial claims are avoided.
- The four initial lessons are authored from confirmed project records (see CREDITS); the reading-order numbers and times are computed by the builder. The Works library may show future/behind-the-scenes entries as 製作中 and must not imply a public release.
- A demonstration mosaic cover (`assets/images/post-mosaic-demo-1600.webp`) pixelates two background signs in a supplied old still purely to illustrate the tutorial. The current MV (mosaic windows 60–79, 131–141, 160–212) and short (0–52) are marked `censored: true`; both are baked safe masters, not overlays.

## Product Principles

- Let the film do the talking.
- One person, two temperatures: rain night and warm memory.
- Use only provable details; name character-setting facts clearly.
- Make the first viewport a poster, not a menu.
- A working action beats a decorative one.
- Teach what was actually done; publish the real numbers and the mistakes.
- Censor before upload, never behind a player overlay.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Semantic landmarks and heading order; keyboard-operable video, comparison slider, lyric browser, filters, search, table-of-contents links and menu; visible focus; content not hidden if JavaScript fails; scrollable code/tables receive `tabindex=0`; Markdown task-list checkboxes get accessible labels from the list text. Burned-in bilingual subtitles are acknowledged with a readable chapter-and-lyric transcript. Respect prefers-reduced-motion. Text contrast at least 4.5:1 for body copy and 3:1 for large text.
