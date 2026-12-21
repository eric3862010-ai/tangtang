# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML, CSS and vanilla JavaScript with no build step. Chosen for a fast, durable, low-maintenance single-page site that can be served from GitHub Pages and imported into Vercel without adaptation.

## Users

People arriving from a social bio or a shared link on their phone, curious who 糖糖 is and what she sounds like. Secondary visitors are listeners and collaborators who want a quick, accurate sense of her world and the finished work.

## Product Purpose

A one-page personal home for 糖糖, a virtual singer. It introduces her character and makes the music film 《雨の街で》 the centrepiece: watch it, understand its two emotional worlds, and share it with someone.

Success means a visitor can watch the film, describe who 糖糖 is, and send the site to a friend without leaving the page confused.

## Positioning

A virtual singer whose voice moves between a neon-lit Japanese rain night and the warmth of a Cantonese everyday. Most character pages settle for a link list; this one is an editorial film programme where the work leads and the interface recedes.

## Operating Context

Designed mobile-first for in-app social browsers at roughly 390 px wide, then composed as a wide editorial spread on desktop. Static hosting only: no account system, backend, analytics, newsletter or payment. All motion and media must remain usable on a modest phone connection. Key material lives alongside this project in `../mv/`, `../song/full/FULL_jp.srt` and `../muse_bball/`.

## Capabilities and Constraints

Single page with anchor navigation. A self-hosted MP4 of the 3:53 music film (720p, under 100 MB) with a 75-second vertical cut available through the same player. An interactive comparison between rain-night and warm-memory stills; a six-line lyric browser; chapter jumps; share and copy actions; fully working without JavaScript (except the interactive facets). The official YouTube channel `@tangtang.tongtong` is linked in navigation, closing and footer. Do not link any private upload, give its title, or imply the channel has public videos: at handoff it has 0 public videos and one private upload. Website publication does not change YouTube privacy; any new YouTube publish or schedule still needs the user's explicit approval. The Instagram handle `@tangtang.tongtong` is reserved but the account is not opened yet: do not render an Instagram link or claim an account exists until it is live. No fabricated contact details, customer counts, awards, pricing or release dates.

## Brand Commitments

Name: 糖糖 / TONG TONG. Role: virtual singer. Canonical look from 《雨の街で》: black bob with wispy fringe, cream knit, camel coat, clear umbrella. Palette and mood come from the film: ink-blue rain night, warm cream paper, sugar pink, cool aqua, amber memory. Languages: Japanese lyrics and Cantonese in the street-basketball side story. User-supplied reference site: content-is-quin.vercel.app — a craft bar for hierarchy, colour blocking and direct calls to action, not a layout to clone.

## Evidence on Hand

`../mv/SHOTLIST.md` and `../mv/README.md`: 22-year-old character setting, 52-shot film, 3:53.75 runtime, rain-night vs warm-memory visual rule, bilingual subtitles, credits to the production. `../mv/stills/shot04.png`, `shot14.png`, `shot15.png`, `shot20.png`, `shot37.png`, `shot48.png`, `../mv/out/cover.jpg`: verified stills and poster. `../mv/out/MV_雨の街で_1080p_final.mp4` and `MV_雨の街で_vertical_75s.mp4`: masters for web derivatives. `../song/full/FULL_jp.srt`: exact Japanese lyric lines and Traditional Chinese translations. `../muse_bball/SHOTLIST.md` and its Clip 1 frames: 糖糖 × Jun street-basketball series, including the line 「一場未夠㗎，再嚟！」. `../yt/TANGTANG_CHANNEL.md`: official channel ID `UCF6OOhmVJIDqCFhwS3M1k4Q`, handle `@tangtang.tongtong`, title 「糖糖 TONG TONG」, and the 2026-12-21 policy that all uploads remain private until the user explicitly approves publishing. `../tangtang_ig/糖糖_IG_開設建議.md`: the handle `@tangtang.tongtong` is reserved for Instagram but the account is not opened yet.

## Working Assumptions

- The site is a public launch and will be published to a static host; no Vercel account is authenticated in this workspace, so GitHub Pages is the durable host if GitHub availability holds.
- The official YouTube channel title is 「糖糖 TONG TONG」, so the site uses TONG TONG as its Latin brand instead of the earlier working romanisation. No other official social links or contact address exist, so the site links to its own sections, the official channel, and native share/copy actions.
- The channel has no public videos at handoff. Its single private upload stays private; the site's embedded film is the local web encode and is not claimed as a public YouTube video.
- Showing 糖糖's street-basketball side as a short “Side B” teaser is appropriate; it is labelled as another story, not as a released feature.
- Copy can be crafted around the supplied facts; character-setting details are labelled and commercial claims are avoided.

## Product Principles

- Let the film do the talking.
- One person, two temperatures: rain night and warm memory.
- Use only provable details; name character-setting facts clearly.
- Make the first viewport a poster, not a menu.
- A working action beats a decorative one.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Semantic landmarks and heading order; keyboard-operable video, comparison slider, lyric browser and menu; visible focus; no content hidden if JavaScript fails. Burned-in bilingual subtitles are acknowledged with a readable chapter-and-lyric transcript. Respect prefers-reduced-motion. Text contrast at least 4.5:1 for body copy and 3:1 for large text.
