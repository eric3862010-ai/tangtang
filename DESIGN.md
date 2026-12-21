---
name: 糖糖 TONG TONG — Personal Home
description: A rain-night editorial home for a virtual singer, cut like a film programme.
colors:
  midnight-ink: "#0b1825"
  ink-raised: "#132a3b"
  ink-hover: "#1e3748"
  warm-paper: "#f4eee4"
  sugar-pink: "#ff9fbb"
  sugar-pink-soft: "#ffc6d5"
  berry-text: "#982d50"
  rain-aqua: "#a6e8e0"
  muted-on-paper: "#42505c"
  muted-on-ink: "#c6d2d8"
  rule-on-paper: "rgba(11, 24, 37, 0.17)"
  rule-on-ink: "rgba(244, 238, 228, 0.21)"
typography:
  display:
    fontFamily: "Chiron GoRound TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "clamp(2.55rem, 5.3vw, 5.1rem)"
    fontWeight: 900
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  hero-masthead:
    fontFamily: "Chiron GoRound TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "clamp(7.25rem, 10.6vw, 10.5rem)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.04em"
  hero-line:
    fontFamily: "Chiron GoRound TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3.7rem)"
    fontWeight: 900
    lineHeight: 1.14
    letterSpacing: "-0.04em"
  japanese-quote:
    fontFamily: "Shippori Mincho, Hiragino Mincho ProN, Yu Mincho, serif"
    fontSize: "clamp(2.1rem, 4vw, 4.1rem)"
    fontWeight: 700
    lineHeight: 1.38
    letterSpacing: "0.005em"
  body:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.78
  small-label:
    fontFamily: "Barlow Condensed, Arial Narrow, Helvetica Neue, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
  caption:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  pill: "999px"
  circle: "50%"
  compact: "2px"
  square: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "28px"
  xl: "clamp(36px, 6vw, 96px)"
  gutter: "clamp(20px, 5vw, 72px)"
  section: "clamp(72px, 10vw, 148px)"
components:
  button-sugar:
    backgroundColor: "{colors.sugar-pink}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "54px"
  button-ink:
    backgroundColor: "{colors.midnight-ink}"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "54px"
  mode-toggle-active:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "37px"
  chapter-jump:
    backgroundColor: "transparent"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.compact}"
    padding: "9px 13px"
    height: "48px"
---

# Design System: 糖糖 TONG TONG — Personal Home

## Overview

**Creative North Star: "The Midnight Film Programme"**

This is a personal home for a virtual singer who exists between two weather conditions: a neon-lit rain night and a warm-gold memory. The interface behaves like a late-night film programme folded into a record sleeve — a poster first, then a programme of listening, reading and looking. Photographs carry the atmosphere; type carries the point of view. The reader should feel they have walked past a glowing cinema window, not opened a template.

The system moves between full-bleed ink photo plates and generous warm-paper reading spreads. Sugar pink is the emotional punctuation: the wavy underline beneath 雨裡, the play button, whole fields for the compare and share rituals. Cool rain-aqua is reserved for timestamps, credits and the quiet "now showing" thread. Corners, rules and captions borrow from printed programme ephemera; the video and comparison slider are the two places where the page becomes properly tactile. Nothing glassy, no luminous gradient headline, no rounded card grid.

**Key Characteristics:**
- Ink and warm paper as weather cuts, not a light/dark theme switch.
- Rounded Chiron display against upright Shippori Mincho for quoted Japanese.
- Asymmetric film spreads with square photographic edges, cream borders and rotated paper captions.
- Motion lives in the stamp, equalizer, reveal and lyric swap; the reading surface stays calm.
- Every action is a real manipulation: play, seek, drag, pick, copy, share.

## Colors

The palette is warm paper and night ink, with sugar pink doing the emotional work and rain-aqua threading the film-slate details.

### Primary
- **Sugar Pink** (`{colors.sugar-pink}`): CTA fill on ink, wavy emphasis under 雨裡, the whole compare field, the closing share field, the play disc and focus of the programme ticker. **Sugar Pink Soft** (`{colors.sugar-pink-soft}`) is only its hover state.
- **Berry Text** (`{colors.berry-text}`): emphasis lines on paper, eyebrow-length captions, metadata labels and links. It never becomes a full-bleed field or a shadow colour.

### Secondary
- **Rain Aqua** (`{colors.rain-aqua}`): timestamps inside chapter buttons, film-fact accents, the transcript caret and focus ring on ink. It is the smallest-area colour and always points to time or action.

### Tertiary
- **Ink Raised** (`{colors.ink-raised}`): photo placeholder and secondary panel tone. **Ink Hover** (`{colors.ink-hover}`) is the hover destination for ink action surfaces.

### Neutral
- **Midnight Ink** (`{colors.midnight-ink}`): main night field, body text on paper, action fill and footer.
- **Warm Paper** (`{colors.warm-paper}`): main reading field, small on-photo slates and the ticket surface.
- **Muted on Paper** (`{colors.muted-on-paper}`): captions and secondary reading copy. **Muted on Ink** (`{colors.muted-on-ink}`): captions, metadata and small print on night fields.
- **Rule on Paper** (`{colors.rule-on-paper}`): profile rows and quiet separators. **Rule on Ink** (`{colors.rule-on-ink}`): chapter borders, film facts and transcript separators.

**The Weather-Cut Rule.** Colours own whole regions: ink is the film theatre, paper is the reading room, sugar pink is the moment for feeling and sharing. Do not scatter accent glows or tinted cards across a neutral field.

**The Berry-on-Paper Rule.** Berry is always text or a small detail on paper. If a detail needs to be pink at full field scale, it is Sugar Pink with ink text. Contrast is checked before a colour is used as text.

## Typography

**Display Font:** Chiron GoRound TC (with PingFang TC, Microsoft JhengHei, sans-serif)
**Body Font:** Noto Sans TC (with PingFang TC, Microsoft JhengHei, sans-serif)
**Japanese Quotation Font:** Shippori Mincho (with Hiragino Mincho ProN, Yu Mincho, serif)
**Slate / Label Font:** Barlow Condensed (with Arial Narrow, Helvetica Neue, sans-serif)

**Character:** Chiron is rounded, heavy and generous — the sugar. Shippori is upright, fine-edged and a little old-fashioned — the rain. Barlow Condensed speaks only in film-slate caps, numbers and credits.

### Hierarchy
- **Hero masthead** (900, `clamp(7.25rem, 10.6vw, 10.5rem)`, 0.82 line-height, −0.04em): the two characters 糖糖, once per page, never inside a card.
- **Display / section title** (900, `clamp(2.55rem, 5.3vw, 5.1rem)`, 1.03, −0.04em): one idea in two balanced lines.
- **Hero line** (900, `clamp(2.25rem, 4vw, 3.7rem)`, 1.14): the question/promise of the page; one wavy sugar underline on 雨裡 only.
- **Japanese quote** (700, `clamp(2.1rem, 4vw, 4.1rem)`, 1.38): six lyric exhibits and film title moments. Never used for running Chinese copy.
- **Body** (400–500, 15.5–17px on phone, 17–19px on desktop; 1.78–1.94 line-height): 30–37em measure, paper-dark ink, never pure black.
- **Label / slate** (600–700, 11–22px, 0.06–0.16em, uppercase where Latin): film facts, timestamps, ticket and cover labels. Always tracked, never body-sized.
- **Caption** (400–500, 11.5–13px, 1.5): below photos and inside metadata rows.

**The Two-Voices Rule.** Chinese display copy is rounded gothic; Japanese quoted song text is upright Mincho. Do not set Mincho as body copy, and do not set a Japanese lyric in Chiron to make it "match".

**The Upright Rule.** No italic display type and no gradient text. Emphasis comes from size, colour and one authorised wavy underline on 雨裡.

**Type-ramp note.** The frontmatter names the role anchors. Responsive clamp midpoints and component micro-sizes between 10–16px are derived steps inside those roles, not a second type system.

## Layout

The reading column is `min(calc(100% - gutter - gutter), 1280px)` where the gutter is `clamp(20px, 5vw, 72px)`. The hero breaks out to a 1440px film stage, split 46/54 between poster copy and photograph. Sections alternate softly: ink film theatre → sugar-pink compare field → paper lyrics → ink Side B → sugar-pink closing → ink footer. Vertical rhythm is a single `clamp(72px, 10vw, 148px)` block step with an extra `clamp(30px, 4vw, 54px)` between a section's heading and its exhibit.

Large screens use asymmetrical editorial spreads (0.84/1.16 intro, 0.72/1.28 lyric figure/panel, 1.05/0.95 closing). At 960px and below those collapse to one column: the hero art comes first, the name overlaps its lower edge, and the copy reads in document order below it. The mobile sticky header is 64px (68px at 960, 76px on desktop) and anchors scroll with 76–88px of top padding. The compare frame changes from 16:9 to 4:5 below 660px; the player's 9:16 mode is capped at 440px so it never becomes a full-height intrusion. Breakpoints: 1180, 960, 660, 370 and 340px.

**The Poster-First Rule.** The first viewport is one composition, not a navigation dashboard. At 390×844 the primary action must finish above the fold; the hero is allowed to compress at very short 320px screens, never to lose its action.

## Elevation & Depth

Depth is photographic and object-based. Paper and photographs sit as flat layers, then lift like physical proof prints: rotated cream-framed stills over a soft neutral shadow, a ticket slightly off-axis, a player screen recessed into the ink field. Borders and tonal changes do most of the structural work; shadows are always offset downwards, blurred and neutral ink or black. No coloured halos, no glass panels.

### Shadow Vocabulary
- **Reading lift** (`0 26px 58px rgba(11, 24, 37, 0.18)`): the lyric portrait and quiet figures on paper.
- **Programme print** (`0 30px 60px rgba(0, 0, 0, 0.32)`): rotated Side B photographs and the ticket.
- **Screen** (`0 32px 74px rgba(0, 0, 0, 0.36)`): the film player shell.
- **Loose slate** (`0 16px 32px rgba(0, 0, 0, 0.24)`): the hero caption and small floating labels.
- **Header scroll** (`0 12px 30px rgba(11, 24, 37, 0.08)`): only after the page starts scrolling.

**The Neutral Shadow Rule.** Every shadow keeps a visible downward offset and uses ink or neutral black. A coloured blur behind a control is decoration and is not part of this world.

## Shapes

Actions are full pills (`999px`) or perfect circles (`50%`): primary buttons, the play disc, navigation pill, carousel arrows and the drag handle. Printed programme chrome is square or at most a 2px corner: photo plates, chapter buttons, the ticket, the film facts block. Photographs carry square edges, 1px borders and, when they behave like loose prints, a 6–10px cream frame with a small ±1.2–4 degree rotation. Sugar-pink backing blocks sit behind portrait plates to make the paper seam visible.

**The Round-the-Action Rule.** Pills and circles belong to actions, seals and play discs. Do not round editorial photographs, chapters, facts or the ticket.

## Components

### Buttons
- **Shape:** full pill, minimum height 54px, padding 0 24px; icon 1em with 10px gap.
- **Sugar primary:** sugar-pink fill and ink text on night fields; soft-pink on hover; label weight 700 at 16–16.5px.
- **Ink primary:** ink fill and warm-paper text on pink fields; raised-ink on hover. **Outline:** 1.5px ink border on transparent pink, paper fill on hover.
- **Quiet link:** inline text with a 1px bottom border and a small arrow; there is no filled button for a secondary thought.
- **States:** hover lifts 2px; focus-visible is a 3px outline offset 4px (aqua on ink, berry on paper, ink on pink); reduced-motion removes the lift and transition.

### Mode toggle / programme tabs
- A two-option pill housing with a 1px line-on-ink border and 4px inset. Inactive labels are muted-on-ink; the active option swaps to a warm-paper fill with ink text and a condensed duration. Buttons use `aria-pressed`; labels remain intact when video source changes.

### Jump-to-scene buttons
- Square, 48px-minimum rows, 1px line-on-ink border, 9px 13px padding. A condensed aqua timestamp sits before a 13.5px ink label. Hover swaps the border to aqua; the buttons disappear when the 9:16 short is selected, because the chapter timeline no longer applies.

### Film player
- A 16:9 screen set in ink; 9:16 short mode changes only the inner screen to a max-440px portrait. The cover is a clean still, not a baked-title poster. The pink play disc sits left-of-centre on desktop to leave the face clear, and centres on mobile. Native controls stay off until play so the cover is a single honest button; the chapter row and the transcript disclosure follow beneath.

### Rain × memory comparison
- A square-cornered photographic frame, 16:9 on desktop / 4:5 under 660px. The warm image is clipped over the rain image from the left; the split line is 2px warm paper with a 1px ink halo. A 44–58px ink disc with a cream border rides the line. The real input range is transparent across the whole frame, so pointer drag and arrow keys both work; an aria-valuetext reports the warmth split. A three-part legend names both worlds in ink on pink.

### Lyric browser
- Serif Japanese in two-to-four display lines, stacked Chinese translation and a short berry timestamp rule. The panel holds one lyric at a time (one DOM node hidden at a time, `aria-live=polite`), with 44px circular arrows and a condensed 01 / 06 counter. Two underlined text actions — "替我選一句" (random, always a different line) and "複製這句" — are the only ornament.

### Navigation
- Cream sticky bar, brand left (Chiron 糖糖 + condensed TONG TONG + a raised berry dot), five quiet 14px section links and a sixth external YouTube link right, then a 40px ink pill CTA with a play glyph. It gains a 1px paper rule and soft header shadow after 14px of scroll. Under 960px the links move into a single-column cream panel below the header, labelled by an aria-expanded toggle; opening it locks page scroll and makes the page behind inert; Escape closes it and returns focus.

### Closing ticket
- A rotated warm-paper ticket with a 1px ink border, paper shadow, no cut-corner gimmick. It has a printed top row (TONG TONG / FILM / 2026), a large Shippori title, berry Chiron name, a dashed perforation and a footer with the two-weather line and runtime. It is a memento, not a fake transaction.

### Film programme ticker
- A 45px sugar-pink band with full ink rules above and below. Printed once with five short credits centred on desktop; three at mobile width. It is static — it is a masthead, not an auto-scrolling element.

## Do's and Don'ts

### Do:
- **Do** use the weather-cut fields at section scale: ink, paper and sugar pink each own a full region.
- **Do** let photographs run edge-to-edge or fill their plate; use real production stills and write their provenance in `CREDITS.md`.
- **Do** give every pressable object a visible hover and focus state; keep the 3px outline and offset intact.
- **Do** keep the page readable with JavaScript off: all lyrics and captions are in HTML and the video falls back to native controls.
- **Do** label character-setting facts (e.g. 設定年齡 22) and quote source copy rather than inventing social proof.
- **Do** honour `prefers-reduced-motion`: no equalizer, stamp spin, lyric fade or scroll transition.

### Don't:
- **Don't** add a new accent hue or turn sugar pink into a glowing shadow; the palette is ink, paper, sugar, aqua and berry only.
- **Don't** put display headings into rounded cards or repeat a three-card icon grid from a generic landing template.
- **Don't** use gradient-filled text, glass panels, neon glow edges, hard offset block shadows or emoji as interface icons.
- **Don't** autoplay the film, auto-run the ticker, or hide essential copy until an entrance animation completes.
- **Don't** make the reference site's exact blue/lime palette, its copy, or its offers the visual system; it is a craft bar, not the brand.
- **Don't** use Mincho for long Chinese paragraphs or italic display type.
