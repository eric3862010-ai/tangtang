---
title: "《雨の街で》8 段生成設定：prompt、references、Higgsfield 設定"
slug: "rainy-street-generation-prompts"
date: "2026-12-21"
updated: "2026-12-21"
order: 6
category: "AI MV"
tags: ["Seedance 2.5", "prompt", "references", "Higgsfield", "生成設定"]
cover: "assets/images/previz-vs-final-cover-1600.webp"
coverAlt: "《雨の街で》8 段生成設定：prompt、references 同 Higgsfield 設定。"
summary: "《雨の街で》完成版 8 段生成用過的 prompt、start／end image、image／video／audio references 同 Higgsfield 設定，逐段照提交原文列出；全部 prompt 可以一鍵複製。"
topicCost: "約 HK$1,469"
topicCostDetail: "8 段最終 take 4,110 credits≈HK$1,370＋ 3 次 Starlight 297 credits≈HK$99；未計試錯"
topicCostTip: "唔好見 4K 就衝：跟齊 settings 後先用 480p 30 秒（90 credits≈HK$30）測一段；想要 4K，480p→Starlight 189 credits≈HK$63，平過 native 4K 840 credits≈HK$280。"
seoTitle: "《雨の街で》8 段生成設定：prompt、references｜糖糖教室"
faq:
  - q: "這些 prompt 可以直接複製再用嗎？"
    a: "可以，全部照生成時的原文列出。但 Seedance 2.5 的輸出每次都會不同，reference 檔也有角色樣貌和街景；想重現就要用齊同一批 references 和同一組 settings。"
  - q: "為什麼 C5 的 prompt 檔叫 A3.txt？"
    a: "那是生成當時實際用的檔案名。C5 用了之前版本改寫的 A3 prompt，D3 用了 D2 prompt，E、F、G 則用了 E4、F2、G8。這裡用「檔案名 + 最終 take」記錄，不把舊名改掉。"
  - q: "A0 為什麼是 1080p，不是 4K？"
    a: "最終剪接用嘅 A0 是 12 月 17 日 19:27 的 v6 1080p take；之後才放大入 4K master。其他 4K native 段是 A、E、F、G，另有 B2、C5、D3 由 480p 放大。"
  - q: "references 入面有什麼？"
    a: "有 start_image、end_image、image_references、video_references 和 audio_references。video reference 是 three.js previz，audio reference 是對嘴用的 vocal 切片。以下逐段列明檔名，全部可在網站開原檔。"
---

> 這裡是《雨の街で》完成版 8 段生成的原檔設定：**prompt 照提交原文、references 是當年真正交給 Higgsfield 的檔案、settings 是實際 submit 用的 flags。** 沒有重寫成摘要。

**想重溫畫面：** [完成版](../../#film) · [8 段 previz vs 生成比較](../shot-consistency-previz-vs-final/) · [AI MV 完整製作指南](../ai-mv-production-guide/)

## 共用設定（8 段一樣）

| Higgsfield 欄位 | 值 |
|---|---|
| model | `seedance_2_5`（Seedance 2.5） |
| mode | `omni_reference` |
| duration | 30 秒（每段一段 continuous take） |
| aspect_ratio | 16:9 |
| generate_audio | `false` |
| 構圖 | 每段都只用一次生成；冇剪接位，交剪時才接段 |

**解像度（生成時）**：A、E、F、G 是 4K；A0 是 1080p；B2、C5、D3 是 480p，之後放大入 4K master。

## 8 段一覽

| # | 段 | 鏡頭 | 最終 take | prompt 檔 | 生成解像度 |
|---:|---|---|---|---|---:|
| 01 | A0 | 俯視進場 | `sampleA0_1080` | `A0_v6.txt` | 1080p |
| 02 | A | 環繞開場 | `sampleA4k` | `A4.txt` | 4K |
| 03 | B2 | 便利店擁抱 | `sampleB2` | `B2.txt` | 480p |
| 04 | C5 | 背面到側面 | `sampleC5` | `A3.txt` | 480p |
| 05 | D3 | 咖啡店親嘴 | `sampleD3` | `D2.txt` | 480p |
| 06 | E | 收傘／唱歌／升鏡 | `sampleE4k` | `E4.txt` | 4K |
| 07 | F | 俯視旋轉 | `sampleF4k` | `F2.txt` | 4K |
| 08 | G | 雨後彩虹 | `sampleG7_4k` | `G8.txt` | 4K |

> **角色 reference：** 所有段都用同一張臉；角色來自 Higgsfield Soul ID **B_JP** — `f04ad926-59e4-4d47-8a1e-19d405748a90`。角色設定見[角色一致性教學](../same-tangtang-character-consistency/)。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">8 段生成 resolution 分佈<span class="data-chart__sub">4K ×4、1080p ×1、480p ×3。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="4" style="--bar:100.00%"><span class="data-chart__label">4K</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">4 段</span></div>
    <div class="data-chart__row" data-value="1" style="--bar:25.00%"><span class="data-chart__label">1080p</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">1 段</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="3" style="--bar:75.00%"><span class="data-chart__label">480p（後放大）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">3 段</span></div>
  </div>
  <p class="data-chart__note">A、E、F、G 是 4K；A0 是 1080p；B2、C5、D3 是 480p，之後放大入 4K master。每段都係 30 秒 Seedance 2.5。</p>
</figure>

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">References 一覽：25 個檔案<span class="data-chart__sub">13 張圖、8 條 previz、4 條 vocal。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="13" style="--bar:100.00%"><span class="data-chart__label">圖片（start／end／image refs）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">13 張</span></div>
    <div class="data-chart__row" data-value="8" style="--bar:61.54%"><span class="data-chart__label">three.js previz video</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">8 條</span></div>
    <div class="data-chart__row" data-value="4" style="--bar:30.77%"><span class="data-chart__label">vocal audio refs</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">4 條</span></div>
  </div>
  <p class="data-chart__note">全部 25 個原檔都放在 assets/references/rainy-street/，逐段清單見下表。</p>
</figure>

## 逐段生成設定

每段都有自己嘅 prompt、start / end image、image references、video reference（3D previz）同 audio reference（vocal 切片）。**撳檔名可以開原檔**；共用嘅 reference 檔會喺多段重複出現。

## 01 · A0 — 俯視進場

- **最終 take**：`sampleA0_1080` · **prompt 檔**：`A0_v6.txt` · **生成解像度**：1080p
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：最終 4K 用 12/17 19:27 嘅 v6 1080p take。

**References**

  - `start_image` — [A0_street_topdown_A4k_wide.png](../../assets/references/rainy-street/A0_street_topdown_A4k_wide.png)
  - `end_image` — [A4k_firstframe.jpg](../../assets/references/rainy-street/A4k_firstframe.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `video_references` — [previz_A0_30_v11.mp4](../../assets/references/rainy-street/previz_A0_30_v11.mp4)
  - `audio_references` — —

**Prompt（`A0_v6.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video opening, a narrow Japanese shopping street seen from high above. TOTAL LENGTH 30 SECONDS.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME: a straight-down bird's-eye view of the rainy neon street at night — wet asphalt reflecting the lights, taxis and cars crawling along, umbrellas, low-rise shop buildings on both sides, dark roofs. Begin exactly there.

Camera, one single continuous move at a CONSTANT, even speed from start to finish (no speeding up, no easing, no pause):
- 0 to 10 seconds: high above the street, looking straight down, drifting slowly lower.
- 10 to 20 seconds: the camera tilts up from that top-down view to look ALONG the street — parallel to the direction of travel — and keeps descending at the same steady speed between the buildings.
- 20 to 28 seconds: still descending at the same speed, it continues straight down the street toward her — no turn into any alley — and settles into a close-up of her at 28 seconds.
- 28 to 30 seconds: it settles and holds.

WEATHER: a LIGHT THUNDERSTORM AT NIGHT for the whole shot — the street is already dark, rainy night from the first frame to the last. No sunny start, no sudden downpour, no brightening.
- 0 to 10 seconds: steady light rain under dark heavy clouds; now and then a distant flash of lightning briefly lights the clouds; wet reflective asphalt, neon glowing, the street busy with umbrellas.
- 10 to 20 seconds: the same light thunderstorm continues — steady rain, occasional soft thunder, rain streaks in the neon light.
- 20 to 30 seconds: still night, still that light thunderstorm — wet neon, rain falling, distant lightning now and then.

THE PEOPLE on the street, far below: EVERY pedestrian has an open umbrella, walking at a NORMAL, ordinary walking pace — an even, everyday stride, neither hurrying nor strolling — men and women in dark coats walking along the pavements and crossing the street at a relaxed normal speed, umbrellas up against the light rain.

THE CARS: from the first frame taxis and cars crawl slowly down the street with their headlights and tail-lights on. They keep moving slowly, slowly, and from about 15 seconds they begin to fade and dissolve into drifting mist and smoke — thinning out, turning to vapour, and by 21 seconds they have completely vanished into the rain haze.

THE LAST THREE SECONDS MUST BE A TIGHT CLOSE-UP — her head and shoulders filling the frame — matching the PROVIDED END FRAME exactly: black bob, clear umbrella overhead, silver necklace, cream knit at the neck, night rain and neon behind her; she stands ON THE EAST SIDE OF THE CROSSING, just at the edge of the cross street — her body, head and eyes all turned to the RIGHT, looking at the brightly lit bookshop (sign OUR EPONTROVE EPOMRE) across the street; the camera ends on her profile, her face pointing to the RIGHT of the frame. The camera pushes IN to that tight close-up by 28 seconds and then holds, until 30 seconds. Do NOT end on a wider shot. From 28 to 30 seconds she is ALIVE and not frozen: she stands naturally in the rain, breathing, her head turning very slightly, gazing deeply — a living, longing look toward the bookshop.

Everything else is the same neon street: wet asphalt, puddles, shop awnings, signs, cables, air-conditioning units, pedestrians hurrying under umbrellas far below, rain streaks. No cuts, no scene change, no text, no signage lettering, no title cards. 35mm anamorphic, subtle grain.
```

## 02 · A — 環繞開場

- **最終 take**：`sampleA4k` · **prompt 檔**：`A4.txt` · **生成解像度**：4k
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：4K native。

**References**

  - `start_image` — [A0_endframe_alley.png](../../assets/references/rainy-street/A0_endframe_alley.png)
  - `end_image` — [B_firstframe_1080.jpg](../../assets/references/rainy-street/B_firstframe_1080.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `video_references` — [previz_A30_v5.mp4](../../assets/references/rainy-street/previz_A30_v5.mp4)
  - `audio_references` — —

**Prompt（`A4.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video, night, light rain, a neon-lit Tokyo shopping street with wet asphalt.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME: a close-up of her profile from the side — black bob with bangs, clear umbrella overhead, silver necklace and cream knit at the neck. Her profile faces to the RIGHT of the frame. Begin exactly there.

Camera: over the first fifteen seconds it SLOWLY and STEADILY pulls back from that close-up to a full-body distance while orbiting around her, arriving in FRONT of her — her face clearly visible — at about fifteen seconds. Then it keeps orbiting the same way until it is BEHIND her again at the end of the shot. One continuous camera move at an even speed, no cuts.

A 22-year-old Japanese woman with a black bob and bangs, wearing a camel wool coat, walks slowly forward in the middle of the road holding a clear transparent umbrella. Slow, even footsteps. She does NOT sing: her mouth stays closed.

HER FACE AND EYES: she is alive, not frozen. She blinks naturally — about once every three or four seconds — her eyelids softening as she looks. Her eyes are glossy from the rain and her gaze is soft, wistful and longing, as if she is remembering someone she misses. Subtle micro-expressions: a slow breath, a small swallow, a slight tilt of the head. Never a blank stare, never still eyes.

At the end of the shot the convenience store is ahead on the right, with a woman who has exactly the same face as her but is dressed differently, hugging a tall man in a navy coat — small in the background, matching the final frame. She never looks at them, they never look at her.

Keep the same pace, same umbrella, same coat, same street, same lighting, same rain. One take. No text, no signage lettering. 35mm anamorphic, shallow depth of field, subtle grain.
```

## 03 · B2 — 便利店擁抱

- **最終 take**：`sampleB2` · **prompt 檔**：`B2.txt` · **生成解像度**：480p
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：480p 生成；之後放大到 4K 用於 master。

**References**

  - `start_image` — [B_firstframe_1080.jpg](../../assets/references/rainy-street/B_firstframe_1080.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `image_references` — [dup_tangtang.png](../../assets/references/rainy-street/dup_tangtang.png)
  - `image_references` — [boyfriend.png](../../assets/references/rainy-street/boyfriend.png)
  - `video_references` — [previz_B30.mp4](../../assets/references/rainy-street/previz_B30.mp4)
  - `audio_references` — —

**Prompt（`B2.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video, night, light rain, the SAME neon-lit Tokyo street and the SAME convenience store on the right.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME OF THIS SHOT. Begin exactly there: the woman seen from behind, clear umbrella, the couple embracing outside the convenience store on the right.

A young Japanese woman with a black bob and bangs, camel wool coat, walks slowly forward away from camera for the whole shot, holding her clear umbrella. Her face is mostly hidden from camera; she glances once toward the couple on the right and then walks on.

Outside the convenience store on the right, a second woman who has exactly the same face but is dressed differently — olive-green quilted jacket, cream knit scarf, blue jeans — is hugging a tall man in a navy wool overcoat and black turtleneck. They are completely absorbed in each other: her cheek against his chest, his arms around her, both looking down into the embrace. The two women NEVER look at each other, never make eye contact, never acknowledge each other. The hugging woman's attention stays entirely on her boyfriend.

From the first frame the couple is already there, holding each other. From about sixteen seconds they slowly dissolve into drifting smoke and rain spray, breaking apart into soft wisps that rise and fade, until only the wet empty storefront remains. The walking woman never stops, never turns around.

No text, no signage lettering, no other people. Same street, same light, same rain, one take, 35mm anamorphic, shallow depth of field, subtle grain.
```

## 04 · C5 — 背面到側面

- **最終 take**：`sampleC5` · **prompt 檔**：`A3.txt` · **生成解像度**：480p
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：480p 生成；prompt 檔案叫 A3.txt（重用版本）。之後放大到 4K。

**References**

  - `start_image` — [B2_lastframe_1080.jpg](../../assets/references/rainy-street/B2_lastframe_1080.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `video_references` — [previz_C30_v6.mp4](../../assets/references/rainy-street/previz_C30_v6.mp4)
  - `audio_references` — `vocal_C30_v2.wav` — [vocal_C30_v2.wav](../../assets/references/rainy-street/vocal_C30_v2.wav)

**Prompt（`A3.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video, night, light rain.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME OF THIS SHOT: the same woman seen from behind at full-body distance, clear umbrella, the same blue-white convenience store, the same street, the same light, the same rain. Begin exactly there and continue without cutting.

The SAME street as the previous shot: warm low light, the same blue-white convenience store, the same shopfronts, wet asphalt reflections, the same amount of rain.

A 22-year-old Japanese woman with a black bob and bangs, wearing a camel wool coat, walks slowly forward in the middle of the road at a relaxed strolling pace with small steps. Her LEFT hand holds the clear transparent umbrella; her right hand is free and relaxed at her side.

For the first fifteen seconds she does not sing: her mouth is closed and calm. From fifteen seconds to the end of the shot she sings, her lips moving in sync with the vocal performance.

Camera: it starts exactly like the end of the previous shot — BEHIND her at full-body distance — and slowly moves around her to her SIDE, reaching a full-body side profile at about fifteen seconds, then holds that side view for the rest of the shot. One continuous camera move, no cuts.

Keep the same slow pace, the umbrella stays up, same street, same lighting, same rain. No cuts, no scene change. 35mm anamorphic, shallow depth of field, subtle grain.
```

## 05 · D3 — 咖啡店親嘴

- **最終 take**：`sampleD3` · **prompt 檔**：`D2.txt` · **生成解像度**：480p
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：480p 生成；prompt 檔案叫 D2.txt（重用版本）。之後放大到 4K。

**References**

  - `start_image` — [C5_lastframe_1080.jpg](../../assets/references/rainy-street/C5_lastframe_1080.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `image_references` — [couple_kiss.png](../../assets/references/rainy-street/couple_kiss.png)
  - `video_references` — [previz_D30_v6.mp4](../../assets/references/rainy-street/previz_D30_v6.mp4)
  - `audio_references` — `vocal_D30.wav` — [vocal_D30.wav](../../assets/references/rainy-street/vocal_D30.wav)

**Prompt（`D2.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video, night, light rain, the SAME neon-lit Tokyo street as the previous shot, same warm low light, same wet asphalt.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME OF THIS SHOT: the same woman seen from her side at full-body distance, clear umbrella, same street, same light, same rain. Begin exactly there.

A 22-year-old Japanese woman with a black bob and bangs, camel wool coat, walks slowly forward holding her clear umbrella. She does NOT sing in this shot: her mouth stays closed, calm face.

Camera: from the side view it moves behind her and slowly widens to a three-quarter/one-third body framing. From then on it stays BEHIND her for the entire shot and follows her walking pace. The camera NEVER pans away from her, NEVER turns toward the couple, and never lets the couple take over the frame.

From about ten seconds, on the LEFT side of the street, outside a small cafe with a warm window and a red awning, a couple slowly fades into view out of the rain haze: a woman who has exactly the same face as her but is dressed differently — cream trench coat, burgundy knit scarf — kissing a tall man in a charcoal wool coat and grey turtleneck. They dissolve in softly over about a second and a half, as if a memory surfacing. They stay SMALL in the background on the left, kissing, never in close-up. She turns her head slightly to the left and glances toward them, but they never look at her.

From about twenty-two seconds they dissolve away into drifting smoke and rain spray, breaking apart into soft wisps that rise and fade, until nothing is left but the wet empty cafe front. She keeps walking and passes that spot around twenty-six seconds.

Keep the same pace, same umbrella, same coat, same street, same lighting, same rain. No cuts, no scene change, no lip sync, no singing, no text, no signage lettering. 35mm anamorphic, shallow depth of field, subtle grain.
```

## 06 · E — 收傘／唱歌／升鏡

- **最終 take**：`sampleE4k` · **prompt 檔**：`E4.txt` · **生成解像度**：4k
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：4K native。

**References**

  - `start_image` — [D3_lastframe_1080.jpg](../../assets/references/rainy-street/D3_lastframe_1080.jpg)
  - `end_image` — [E3_lastframe_1080.jpg](../../assets/references/rainy-street/E3_lastframe_1080.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `image_references` — [couple_kiss.png](../../assets/references/rainy-street/couple_kiss.png)
  - `video_references` — [previz_E30_v6.mp4](../../assets/references/rainy-street/previz_E30_v6.mp4)
  - `audio_references` — `vocal_E30.wav` — [vocal_E30.wav](../../assets/references/rainy-street/vocal_E30.wav)

**Prompt（`E4.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video, night, light rain, the SAME neon-lit Tokyo street as the previous shot, same warm low light, same wet asphalt.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME OF THIS SHOT: the same woman seen from behind at full-body distance, clear umbrella, same street, same light. Begin exactly there.

A 22-year-old Japanese woman with a black bob and bangs, camel wool coat, walks slowly forward. In the first seconds she lowers her clear umbrella down to her side. She reaches one hand out into the rain, her face wet, eyes filling with tears. For the first seven seconds she does NOT sing. From seven seconds to the end she sings, lips in sync with the vocal. Her face is alive: she blinks naturally, her gaze is soft and wistful, wet with rain and tears — a longing, aching look, never a blank stare, never frozen; subtle breathing and small head movements throughout.

Camera: it starts BEHIND her and ORBITS AROUND her to her FRONT, then slowly rises up and over her toward a top-down overhead view while the rain gets heavier.

SHE NEVER TURNS. She keeps facing the same direction and walking forward the whole shot — her body and face heading stay fixed. Only the CAMERA moves around her; it is the camera that reveals her face, not her turning round.

From about four seconds, in the background on the RIGHT side of the street, a couple slowly dissolves into view out of the rain haze: a woman who has exactly the same face as her — cream trench coat, burgundy knit scarf — and a tall man in a charcoal wool coat. Their movement is ONE continuous playful action from four seconds to twenty-seven seconds, with no cut and no jump: they peek from behind a corner, then flow straight into a running chase across the road, passing in front of her around seventeen to twenty-one seconds, never stopping. They dissolve in softly as if a memory surfacing. From about twenty-four seconds they dissolve away into drifting smoke and rain spray, breaking into soft wisps that rise and fade, until nothing is left. They never look at her; they are completely absorbed in each other. She never looks straight at them.

Keep the same street, same lighting, same rain, no cuts, no scene change, no extra people, no text, no signage lettering. 35mm anamorphic, shallow depth of field, subtle grain.
```

## 07 · F — 俯視旋轉

- **最終 take**：`sampleF4k` · **prompt 檔**：`F2.txt` · **生成解像度**：4k
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：4K native。

**References**

  - `start_image` — [E3_lastframe_1080.jpg](../../assets/references/rainy-street/E3_lastframe_1080.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `video_references` — [previz_F30_v9_block.mp4](../../assets/references/rainy-street/previz_F30_v9_block.mp4)
  - `audio_references` — `vocal_F30_v2.wav` — [vocal_F30_v2.wav](../../assets/references/rainy-street/vocal_F30_v2.wav)

**Prompt（`F2.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video, night, torrential rain, the SAME neon-lit Tokyo street as the previous shot.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME: the camera high above her looking straight down at the wet asphalt, her clear umbrella open on the ground beside her. Begin exactly there.

A 22-year-old Japanese woman with a black bob whose FACE, EYE MAKEUP AND LIP COLOUR ARE EXACTLY AS IN THE REFERENCE — same face shape, same eyes, same soft brown eyeliner with no redness, same coral-pink lipstick, no extra blush; COMPLETELY DRENCHED: her hair is drenched and plastered to her cheeks and forehead, strands stuck to her face, water dripping from the ends, streams of water running down her face and from her hair onto her coat, her camel wool coat completely drenched — deep dark brown with water, the whole BACK of the coat visibly saturated and streaming, clinging to her body, the cream knit sweater soaked and stuck to her chest, jeans dark and wet, water splashing around her boots with every step, drops flying off her hair and sleeves as she turns. For the first twelve seconds she does NOT sing: her mouth stays closed. From twelve seconds to the end she sings, her lips in sync with the vocal.

Camera: it stays directly overhead, looking straight down, slowly orbiting around her a half turn.

Timing, follow it exactly. From 0 to 5 seconds she keeps walking slowly forward, arms at her sides. From 5 to 12 seconds she keeps walking while slowly opening both arms out to her sides. From 12 to 23 seconds she STOPS walking and, standing in the rain, turns a full 360 degrees on the spot at an even, unhurried pace, arms out. From 23 to 30 seconds she is facing forward again and walks on with her arms still open.

Let her body move naturally like a real person dancing in the rain — the exact limb movement, weight shifts and footwork are yours to invent, keep it organic and human.

The clear umbrella is LARGE — about 110 cm across, bigger than her shoulders. In the first two seconds she slowly lowers it and lets it fall open onto the wet asphalt beside her — a slow, natural, unhurried movement, never a sudden drop or a jerky motion. It then lies open beside her feet for the whole shot, visible in frame — it must never vanish, never fly away, never change shape.

The shot must not repeat, loop or cut back to the opening frame at any point.

Rain is heavy, splashing on the asphalt, the neon reflections breaking up in the water. No cuts, no scene change, no other people. 35mm anamorphic, slow shutter, subtle grain.
```

## 08 · G — 雨後彩虹

- **最終 take**：`sampleG7_4k` · **prompt 檔**：`G8.txt` · **生成解像度**：4k
- **Higgsfield 設定**：`seedance_2_5` · `omni_reference` · 30s · 16:9 · `generate_audio false`
- **備註**：4K native。

**References**

  - `start_image` — [F5_lastframe_1080_v2.jpg](../../assets/references/rainy-street/F5_lastframe_1080_v2.jpg)
  - `image_references` — [tangtang_sheet_full.png](../../assets/references/rainy-street/tangtang_sheet_full.png)
  - `video_references` — [previz_G27_v11.mp4](../../assets/references/rainy-street/previz_G27_v11.mp4)
  - `audio_references` — —

**Prompt（`G8.txt` 原文）**

```text
One continuous single take, photorealistic cinematic music video ending, starting on the SAME neon-lit Tokyo street at night in HEAVY rain.

THE PROVIDED START FRAME IS THE EXACT FIRST FRAME OF THIS SHOT: the woman standing in the middle of the rain-slicked street, arms open, face lifted, wet hair, the wide street receding behind her. Begin exactly there.

A 22-year-old Japanese woman with a black bob whose FACE, EYE MAKEUP AND LIP COLOUR ARE EXACTLY AS IN THE REFERENCE — same face shape, same eyes, soft brown eyeliner with NO redness, same coral-pink lipstick, NO extra blush. She is SOAKED THROUGH, head to toe: her hair is drenched and plastered to her forehead, cheeks and neck, water running off the ends; her face is wet, water dripping from her chin and nose; her camel wool coat is DARK CHOCOLATE BROWN with water — the entire coat visibly saturated, heavy and clinging to her body, water dripping in continuous streams from the hem and sleeves; the cream knit sweater is completely soaked and sticks to her chest, the wet fabric turned semi-translucent so the outline of her underwear / bra strap is faintly visible through it; her jeans are wet and dark, water dripping from her sleeves. Rain is dripping from her hair, chin and sleeves the whole time. She stands in the middle of the road. She does NOT sing: her mouth stays closed. In the first six seconds she reaches one hand out into the rain, then slowly lowers it while she keeps walking forward. In the first seconds she slowly tilts her face UP toward the overhead camera and opens her eyes — her face turned up to the camera, eyes glistening, gazing up into the rain; all the while the camera keeps pulling up and back. One continuous movement, no jump and no cut.

Camera: from the very first frame it pulls back and rises continuously and slowly — one unbroken move from close on her to a very wide, high view of the whole street, arriving at its widest by about twenty-two seconds and then holding almost still to the end; the frame ends above the rooftops with a large area of open sky filling the top, roughly one and a half building heights. Never cut, never jump.

WEATHER CHANGE in real time, CONTINUOUS and GRADUAL — never a jump, never a sudden switch:
- 0 to 8 seconds: HEAVY rain, dark night, neon glowing.
- 8 to 14 seconds: the downpour slowly thins to scattered drops; the sky very slowly begins to lighten.
- 14 to 19 seconds: the rain stops; flat grey overcast; the light keeps rising gradually; neon fades.
- 19 to 23 seconds: the overcast gradually opens and warm low sunlight slowly breaks through behind the rooftops.
- 23 seconds onward (to the end, 30 seconds): full daylight, soft blue sky with broken clouds, wet street gleaming, a few fine rain streaks still falling.

THE RAINBOW: a NATURAL, REALISTIC rainbow — soft translucent pastel bands, low in contrast, slightly misty and glowy, its ends fading into the cloud and haze, seen as if through fine drizzle; not saturated, not cartoon, not a hard graphic arc. It arcs high across the bright sky above the rooftops, from behind the buildings, forming from about 23 seconds and becoming fully visible by 26 seconds, staying until the end.

THE BUILDINGS, in daylight as well as at night: the SAME detailed low-rise Tokyo shopping street — every building has real architecture and clutter: tiled and plastered facades, rows of windows with frames and curtains, balconies and railings, awnings and canopies over the shop fronts, hairdressers' poles, vending machines, air-conditioning units, drainpipes, tangled cables, rooftop water tanks, potted plants, parked bicycles, faded signboards and hanging lanterns. Rich, lived-in detail on every facade — NEVER plain blank concrete boxes, NEVER flat empty walls, NEVER featureless blocks. The daylight reveals the same dense detail that the neon hid at night.

She slowly lowers her arm, looks up at the sky, and stands still, breathing.

No other people, no text, no signage lettering. 35mm anamorphic, subtle grain.
```

## 下載與來源

- [下載全部 8 段設定（JSON）](../../assets/references/rainy-street/generation-prompts.json) — 同呢頁一樣，包括 prompt、references 同 settings。
- 原始 prompt 檔在 `mv/v2/prompts/`；reference 檔複製自 `mv/v2/refs/` 同 `mv/v2/previz/`，全部放喺 `assets/references/rainy-street/`。
- step 的 final take：`sampleA0_1080`、`sampleA4k`、`sampleB2`、`sampleC5`、`sampleD3`、`sampleE4k`、`sampleF4k`、`sampleG7_4k`。最終 4K 剪接另用 CapCut 做分段、速度同片尾處理；上面列的是 8 段生成拍攝的原始設定。
- 全部是 text prompt、圖、vocal 切片及 three.js previz；呢頁冇再生成新影片。
