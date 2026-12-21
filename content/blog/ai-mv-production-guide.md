---
title: "AI MV 製作完整指南：《雨の街で》由歌到完成版"
slug: "ai-mv-production-guide"
date: "2026-12-21"
updated: "2026-12-21"
order: 0
category: "完整指南"
tags: ["AI MV", "製作流程", "指南", "雨の街で", "一鏡到底"]
cover: "assets/images/film-poster-1600.webp"
coverAlt: "《雨の街で》完成版劇照：糖糖撐著透明雨傘，在雨夜抬起頭。"
summary: "由一首歌到 3:58.87 的一鏡到底：《雨の街で》由分鏡、角色一致、鏡頭 previz、生成、剪接，到網站播放的完整流程，串連全站實戰教學。"
topicCost: "約 HK$4,700"
topicCostDetail: "Higgsfield 13,235 credits≈HK$4,412 + DSH≈HK$287 · 全項目（包括試錯）"
topicCostTip: "唔好照抄全部試錯。8 段最後採用 take 的 generation 約 HK$1,370（4,110 credits），加 3 次 Starlight 約 HK$99；先用 1 段 480p 30 秒（≈HK$30）驗 prompt，最省。"
seoTitle: "AI MV 製作完整指南：《雨の街で》由歌到完成版｜糖糖教室"
faq:
  - q: "AI MV 是不是輸入一句 prompt 就自動做好？"
    a: "不是。《雨の街で》先有完成的歌，再有人寫分鏡、定世界觀、固定角色、逐段做 previz 同生成，之後剪接、做字幕、調色和輸出。每一步都是一個可以重做、可以檢查的決定。"
  - q: "為什麼要先用 52 個鏡頭的初稿，最後又改成一鏡到底？"
    a: "初稿把故事、歌詞時間和兩個世界的規則定清楚，也讓我們知道哪種鏡頭語言最適合這首歌。完成版不是推翻初稿，而是用初稿學到的東西，把整條街和整首歌重新組織成一個長鏡頭。"
  - q: "《雨の街で》最後用什麼模型同 upscale？"
    a: "完成版的 8 段全部是 Seedance 2.5。A、E3、F5、G6 是 4K native；A0 是直接生成 1080p，再放進 4K 母片；B2、C5、D3 是 854×480 用 Topaz Starlight Precise 2.5 升到 4K（model value slp-2.5）。"
  - q: "我沒有 4K 母帶，可以照做嗎？"
    a: "可以從你手上的最高解像度開始。文章入面的 720p 設定只是一個經實測的起點：CRF 27、faststart、Range、WebVTT 同 preload=metadata 都可以直接照用。"
  - q: "這些教學應該按什麼次序讀？"
    a: "由上至下跟本指南：先看分鏡和角色，再看鏡頭 previz，然後是上網壓縮，最後是打格工具。每一篇都有獨立的表格和清單，也可以直接跳去你現在卡住的那一步。"
---

> 這是一頁入口。由一首已經完成的歌開始，經過分鏡、角色一致、鏡頭一致、生成、剪接，最後變成一個可以在手機播的一鏡到底 MV。下面把《雨の街で》的完整流程和全站實戰筆記排在一起。

**想直接看成品：** [看《雨の街で》完成版](../../#film) · [看全部原創作品](../../works/) · [看 52 鏡初稿與完成版的比較](../rainy-street-mv-breakdown/#draft-vs-final)

## 成品一覽

- **完成版**：3 分 58.87 秒，由 00:26 起一鏡到底，由 8 段 Seedance 2.5 生成來源接成。
- **初稿**：3 分 53.75 秒，52 個鏡頭，一句歌詞一個鏡頭，冷雨夜與暖金回憶兩個世界。
- **網站影片**：4K 母片約 1.05 GB → 720p 約 37 MB；另有 9:16 完整版約 36 MB 與 75 秒 9:16 精華約 12 MB。
- **教學**：全站實戰筆記，由分鏡到上網，全部是實際做過、也實測過的設定。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">由 52 個鏡頭，到 8 段，再到 1 條一鏡到底<span class="data-chart__sub">鏡頭／生成段數：呢個數字愈少，愈接近一個 continuous take。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="52" style="--bar:100.00%"><span class="data-chart__label">初稿：52 個鏡頭</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">52 個鏡頭</span></div>
    <div class="data-chart__row" data-value="8" style="--bar:15.38%"><span class="data-chart__label">完成版：8 段生成來源</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">8 段</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="1" style="--bar:1.92%"><span class="data-chart__label">最終交付：1 條長鏡</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">1 條完整片</span></div>
  </div>
  <p class="data-chart__note">初稿係一句歌詞一個鏡頭；完成版係 8 段約 30 秒 Seedance 2.5 生成來源，剪接成 00:26 起嘅一鏡到底。</p>
</figure>

## 流程總覽：由歌到一鏡到底

### 1. 歌先存在

《雨の街で》是一首 3 分 53.7 秒的日文歌（《敢愛敢做》的日文版，由 YuE2 + SeedVC 製作）。不是先有畫面再配樂，而是先有完整的歌，才有分鏡和時間表。

### 2. 先定世界，再寫分鏡

同一個角色、同一條街，但有兩種光：現在是冷調 cyan、洋紅霓虹、濕地反光和雨；回憶是暖金、乾爽、有 bloom 和慢鏡。這個對比決定每個鏡頭拍什麼，也讓 52 個鏡頭的初稿有一個共同的世界。

→ 讀：[《雨の街で》初稿：由一首歌到 52 個鏡頭，再到一鏡到底](../rainy-street-mv-breakdown/)

### 3. 角色一致：同一張臉

把角色資料變成可以重複使用的規則：固定的造型、髮型、衣服和記憶點，加上同一個 Higgsfield Soul ID 做參考，而不是每個鏡頭靠文字重新作一個女仔。收片前用同一張 checklist 檢查。

→ 讀：[同一個糖糖，點樣唔換樣？角色一致性的 6 個實戰規則](../same-tangtang-character-consistency/)

### 4. 鏡頭一致：同一條街

「一鏡到底」不是一個 job 生成完：完成版由 8 段生成來源組成，每段先做 three.js previz 白模，再用 video reference 交給 Seedance 2.5。8 段之中 4 段是 4K native，1 段（A0）是 1080p 直接生成，3 段（B2、C5、D3）由 854×480 用 Topaz Starlight Precise 2.5 升到 4K。

→ 讀：[鏡頭一致性：8 段 previz vs 生成，每格約 30 秒](../shot-consistency-previz-vs-final/)
→ 想自己整： [Previz 點做？Blender vs three.js 時間、成本＋DSH 設定](../previz-blender-threejs-dsh/)
→ 複製設定：[《雨の街で》8 段生成設定：prompt、references、Higgsfield 設定](../rainy-street-generation-prompts/)

### 5. 生成、剪接與聲音

首幀逐張檢查 → 把首幀變成鏡頭 → 按歌詞時間剪接 → 加字幕、調色與音效。對嘴鏡頭要用 image reference 加該句歌詞的 vocal audio reference；兩者不能和 start_image 同時用。最後的混音目標是 −14.2 LUFS、−1.3 dBTP。

### 6. 上網站：壓縮、字幕、播放器

4K 母片約 1.05 GB，手機不應該為一條 4 分鐘的歌下載 1 GB。做法是 720p H.264、CRF 27、`-movflags +faststart`、HTTP Range（跳章節）、雙語 WebVTT 字幕軌，再用 `preload="metadata"` 讓首頁未按 Play 之前不先下載 37 MB。

→ 讀：[1.05 GB 的 4K MV，怎樣變成 37 MB 的網站影片？](../mv-to-web-720p/)

### 7. 安全與工具（選讀）

如果需要處理敏感畫面，FFmpeg 可以用 `crop` → `pixelize` → `overlay` 真正改掉像素，而不是用 CSS 遮罩。這篇現在是技術備忘：本站現時公開的影片使用完成版無格母片。

→ 讀：[敏感畫面怎樣打格？先用 FFmpeg 做一份安全母帶](../pixelate-sensitive-video/)

## 由你的問題開始讀

| 你想解決什麼 | 由這一篇開始 |
|---|---|
| 想睇成個流程 | 你正在讀的這一篇 |
| 52 個鏡頭的初稿是怎樣做出來 | [《雨の街で》初稿：由一首歌到 52 個鏡頭](../rainy-street-mv-breakdown/) |
| 角色每次生成都不一樣 | [同一個糖糖，點樣唔換樣？](../same-tangtang-character-consistency/) |
| 鏡頭一轉就變樣、想對齊機位 | [鏡頭一致性：8 段 previz vs 生成](../shot-consistency-previz-vs-final/) |
| 想睇 4K native 定 upscale 邊個清 | [4K native 一定最清？A0 質素目視比較](../native-4k-vs-starlight-a0/) |
| 想學用 DSH 整 previz | [Previz 點做？Blender vs three.js＋DSH 設定](../previz-blender-threejs-dsh/) |
| 1 GB 的 MV 怎樣放上網站 | [1.05 GB 的 4K MV，怎樣變成 37 MB 的網站影片？](../mv-to-web-720p/) |
| 想用 FFmpeg 學打格 | [敏感畫面怎樣打格？先用 FFmpeg 做一份安全母帶](../pixelate-sensitive-video/) |

## 實測數字

| 項目 | 數字 |
|---|---:|
| 完成版片長 | 3 分 58.87 秒 |
| 初稿片長／鏡頭 | 3 分 53.75 秒 / 52 個鏡頭 |
| 完成版生成來源 | 8 段，全部 Seedance 2.5 |
| 4K native | 4 段 |
| 1080p 直接生成 | 1 段（A0） |
| 854×480 → 4K upscale | 3 段（B2、C5、D3；Topaz Starlight Precise 2.5） |
| 4K 母片 | 約 1.05 GB |
| 網站 720p | 約 37 MB |

## 看完之後

- [看《雨の街で》完成版](../../#film)
- [看 52 鏡初稿的完整版與初稿 vs 完成版比較](../rainy-street-mv-breakdown/#draft-film)
- [4K native 一定最清？A0：4K vs 1080p vs 480p→Starlight 2.5 目視比較](../native-4k-vs-starlight-a0/)
- [看糖糖教室全部教學](../)
- [關於糖糖與這個網站](../../about/)

> 這些數字來自實際的輸出檔與專案時間線；文章會隨着新發現更新，最後更新日期寫在文章上方的資料列。
