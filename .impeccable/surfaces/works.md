# Surface brief — 原創作品 & 影像集

## Scope & mode

`/works/` and `/works/rain-night-vol-01/`, generated from `content/works.json` and `content/photo-series.json`; nav CTA from every page. Mode: **Experience** (browse a body of work), with a clear safety policy attached.

## Audience, job, proof

A visitor wants to see what 糖糖 has made and what is coming next. They should understand the hierarchy in one scroll (the film first, then short, photo series, street story), use the type filters, and leave knowing what is already viewable versus 製作中. Proof is the supplied MV stills, short poster and street frames; no invented release dates, view counts or award claims.

## Direction

**A film catalogue after hours, then a contact sheet by daylight.** The works index opens in ink, using the same giant Chiron display as the homepage and a pink side note. On paper it becomes a programme spread: one featured work (photograph left, text right, ink play button), then a three-column shelf of square-edged cards with condensed metadata, berry subtitle, muted summary, badges and an underlined action. The photo essay switches to aqua-wash hero + warm-paper contact sheet: 6 images, first and last wide, numbered captions.

The second user reference (<https://www.freedidi.com/22567.html>) contributes only the blog's tutorial structure, not this surface. The visual world stays the 糖糖 film programme.

## Constraints & safety

- Current works: 01《雨の街で》(featured, link home `#film`); 02 75 秒・雨夜精華 (`../?watch=short#film`); 03《雨夜，一個人。》photo essay; 04 街場・7號 (製作中; link home `#side-b`). All four are linked on-site; no public YouTube URL exists yet.
- Do not add a public YouTube link until the user has explicitly approved the video as public; `youtubeUrl` is optional in the JSON and only rendered when present. Do not expose a private upload title or ID.
- **Censoring rule:** the public site may host only censored works. `censored: true` adds a dashed Sugar Pink 打格版 badge; its cover, preview and video must be the same real pixelated derivative made with `scripts/mosaic.py`. Unprocessed masters stay private. The page states this policy in a dedicated "關於打格版本" block linking to the lesson.
- Filters: `all`, plus the unique `type` values in the order they appear (`music`, `photos`, `street`). First item is always the feature. Empty state is possible in future; currently all types have content.
- Gallery has no lightbox; images are content, not buttons. Every image carries real alt text.
- At ≤960px the feature stacks, works shelf is 2 columns; at ≤660px one column, gallery one column. Focus states follow the global rule (aqua on ink, berry on paper/ink/pink).
