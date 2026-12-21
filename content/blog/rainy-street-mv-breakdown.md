---
title: "《雨の街で》初稿：由一首歌到 52 個鏡頭，再到一鏡到底"
slug: "rainy-street-mv-breakdown"
date: "2026-12-21"
order: 1
category: "AI MV"
tags: ["音樂影像", "分鏡", "角色一致", "剪接", "初稿"]
cover: "assets/images/hero-rain-1800.webp"
coverAlt: "糖糖撐著透明雨傘，站在雨夜霓虹街頭。"
summary: "先有 52 個鏡頭、兩個世界的初稿，才有 00:26 起一鏡到底的完成版。這篇拆開初稿的製作流程，現在可以重溫初稿完整版，以及睇初稿 vs 完成版的全長對照。"
topicCost: "約 HK$300"
topicCostDetail: "≈900 credits · 52 鏡 HappyWan 1080p 初稿（舊紀錄估算）"
topicCostTip: "唔建議一開始就寫 52 鏡：先試 1–2 段 30 秒 480p（每段≈HK$30），角色和風格 OK 才放大。52 鏡係學習，不是平價方案。"
---

> **更新：這篇寫的是《雨の街で》的初稿（3:53.75、52 個鏡頭）。** 真正上線的[完成版](../../#film)由 00:26 起一鏡到底、3:58.87。初稿不是白做：有咗佢，我先想到最後要玩的係鏡頭語言。下面保留初稿的製作流程，數字都是初稿的。

> **先講結論：** 這是一條「有跡可尋」的製作流程，不是按一個掣就自動出片。歌曲先存在，然後用分鏡把時間切開，用角色參考把糖糖固定，再逐個鏡頭生成、揀片、剪接。

想直接看完成版，可以[到首頁看一鏡到底的《雨の街で》](../../#film)。


## 初稿完整版

<figure class="shot-compare" id="draft-film">
  <video controls playsinline preload="metadata" poster="../../assets/images/draft-film-cover-1600.webp" width="1280" height="720" aria-label="《雨の街で》初稿完整版：52 個鏡頭，3 分 53.75 秒。">
    <source src="../../assets/video/rainy-street-draft-720p.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/rainy-street-draft-720p.mp4">下載初稿 MV</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">初稿 · 52 個鏡頭 · 3:53.75 · 24fps</span>
    <strong class="shot-compare__title">雨の街で・初稿（完整版）</strong>
    <span class="shot-compare__note">一句歌詞一個鏡頭；冷雨夜與暖金回憶，兩個世界。</span>
  </figcaption>
</figure>

## 初稿 vs 完成版：同一個故事，兩種拍法

<figure class="shot-compare" id="draft-vs-final">
  <video controls playsinline preload="metadata" poster="../../assets/images/draft-vs-final-1600.webp" width="1920" height="1080" aria-label="初稿 vs 完成版 對照：左邊是 52 鏡初稿，右邊是一鏡到底完成版，以歌曲聲軌對齊。">
    <source src="../../assets/video/rainy-street-draft-vs-final-1080p.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/rainy-street-draft-vs-final-1080p.mp4">下載初稿 vs 完成版比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">DRAFT vs FINAL · 3:58.87 · 30fps</span>
    <strong class="shot-compare__title">初稿 × 完成版：同一個故事，兩種拍法</strong>
    <span class="shot-compare__note">左：初稿 · 52 個鏡頭 · 3:53.75。右：完成版 · 一鏡到底 · 3:58.87。</span>
    <span class="shot-compare__tech">全長對照。兩邊用歌曲聲軌對齊：完成版時間 = 初稿時間 + 2.23 秒。初稿播完之後，右邊仍有約 2.89 秒的片名尾段。</span>
  </figcaption>
</figure>

兩邊都無格仔。想單獨重溫，可以[睇初稿完整版](#draft-film)或[回主站睇完成版](../../#film)。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">初稿 → 完成版：兩種拍法<span class="data-chart__sub">初稿：52 個鏡頭；完成版：8 段生成來源接成 1 條長鏡。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="52" style="--bar:100.00%"><span class="data-chart__label">初稿：52 個鏡頭</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">52 個鏡頭</span></div>
    <div class="data-chart__row" data-value="8" style="--bar:15.38%"><span class="data-chart__label">完成版：8 段生成</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">8 段</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="1" style="--bar:1.92%"><span class="data-chart__label">完成版：1 條長鏡</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">1 條長鏡</span></div>
  </div>
  <p class="data-chart__note">片長：初稿 3:53.75（233.75 秒）；完成版 3:58.87（238.87 秒）。初稿係一句歌詞一個鏡頭；完成版由 00:26 起一鏡到底。</p>
</figure>

![透明雨傘下，糖糖以側臉望住雨夜的街頭。](../../assets/images/about-umbrella-1400.webp)

## 0. 起點：歌已經存在

《雨の街で》是一首 3 分 53.7 秒的日文歌（《敢愛敢做》的日文版，由 YuE2 + SeedVC 製作）。我們要做的，是為一首已經完成的歌配上可以重看的畫面。

第一個決定：**總共 52 個鏡頭。** 一句歌詞一個鏡頭，每個 2.5–4 秒；副歌用 3 秒快切。畫幅固定 16:9、24fps。

| 段落 | 時間 | 長度 |
|---|---:|---:|
| Intro | 0:00–0:24 | 24.0 秒 |
| Verse 1 | 0:24–0:55 | 30.9 秒 |
| Chorus 1 | 0:57–1:24 | 27.3 秒 |
| Interlude | 1:53–2:03 | 9.3 秒 |
| Chorus 2 | 2:32–3:00 | 27.7 秒 |
| Outro | 3:19–3:53 | 33.8 秒 |

## 1. 先定「兩個世界」，再寫分鏡

同一個角色、同一條街，但有兩種光：

- **現在／雨夜：** 冷調 cyan、洋紅霓虹、濕地反光、雨聲、透明傘。
- **回憶／暖金：** 同一條街，乾、暖、沒有雨，有 bloom 和慢鏡。

這個對比不只是調色。它決定了每個鏡頭拍什麼：她在傘下等、她放了傘、他只在手、肩、背影裡出現。男主角不露全臉，觀眾就不會被另一張臉分心，角色世界也更可控。

## 2. 讓糖糖「唔換樣」

角色資料要變成可以重複使用的規則：

- **造型：** 22 歲、黑色短髮加碎瀏海、米色針織、駝色大衣、透明傘。
- **身份：** 用同一個 Higgsfield Soul ID **B_JP**（`f04ad926-59e4-4d47-8a1e-19d405748a90`）做主參考，不是每個鏡頭都靠文字重新作一個女仔。實際資料同參考圖見[角色一致性那篇](../same-tangtang-character-consistency/)。
- **世界：** 雨夜用冷光，回憶用暖光；輕微 film grain、淺景深、35mm 感覺統一全片。

角色一致性的詳細做法，我寫咗另一篇：[同一個糖糖，點樣唔換樣？](../same-tangtang-character-consistency/)。鏡頭運動則有[8 段 previz vs 生成逐段比較](../shot-consistency-previz-vs-final/)，每段列明 model、resolution 同 upscale。

## 3. 先出首幀，逐張檢查

分鏡表寫好後，先為每個鏡頭出首幀，再逐張檢查：面部、髮型、外套、傘、道具、方向和背景是否合理。

這裡有一個實際心得：角色模型會偏好**正面半身**，所以「轉身、走入街、大遠景」這些鏡頭，prompt 要寫得更具體；有時生成出來仍然會變回正面，就要接受或者重做，不可以照單全收。

## 4. 把首幀變成鏡頭

舊版流程試過不同影片模型；《雨の街で》最後用 HappyWan 1080p，因為它的對嘴、運鏡和保留色調比較穩定。幾個要點：

- 一般鏡頭用首幀作 image reference，加上描述動作的 prompt。
- 對嘴鏡頭用 **image reference ＋ 該句歌詞的 vocal audio reference**。`start_image` 和 audio reference 不能同時用，所以是二選一。
- 每段按歌詞時間剪成 2.5–4 秒。鏡頭之間的時間可能有空隙；切割長度要用「下一個鏡頭的絕對開始時間」，不是用 `t1 − t0`，否則整條片會越剪越早，字幕也會對不上。

## 5. 聲音：不只把主題曲放上去

影片本身有歌，但我們另外做了 8 段音效：霓虹、雨、靴踏水氹、傘跌落、車濺水、大衣翻飛、腳步。這些音效故意壓得很低，因為原曲已經很密；它們只是墊底，不是要和旋律鬥大聲。最後的混音目標是 −14.2 LUFS、−1.3 dBTP。

## 6. 剪接、字幕、調色

- 按歌詞對齊，每句一個鏡頭。
- 日文原文是主字幕，繁體中文翻譯在下面；關鍵字用暖粉色。
- 全片做一次一致的 grade、銳化、暗角與 film grain，不要逐個鏡頭各調各的。
- 片頭雨夜、副歌快切、片尾天光和片名卡，讓 3 分 53 秒有完整的起承轉合。

## 工具一覽

| 用途 | 工具／素材 |
|---|---|
| 歌曲 | 已完成的《雨の街で》日文版（3:53.7） |
| 分鏡、文案 | DeepSeek 與專案內的分鏡表 |
| 角色首幀 | Higgsfield Soul 2.0 — Soul ID B_JP |
| 動態鏡頭 | HappyWan 1080p；對嘴鏡頭加 vocal audio reference |
| 音效 | 8 段 Seed Audio 設計，之後混進原曲 |
| 剪接、字幕、輸出 | 專案內的 FFmpeg 流程 |

## 最後

做完才發現，最難的不是「生成一個鏡頭」，而是讓 52 個鏡頭聽起來像同一個人在同一場雨裡。**先把世界觀和時間表定清楚，工具就只是幫你把畫面做出來。**

> 想看完成版？[到首頁看一鏡到底的《雨の街で》](../../#film)，或者[看 9:16 完整版](../../?watch=vertical#film)／[75 秒直式精華](../../?watch=short#film)。
