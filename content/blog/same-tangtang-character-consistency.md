---
title: "同一個糖糖，點樣唔換樣？角色一致性的 6 個實戰規則"
slug: "same-tangtang-character-consistency"
date: "2026-12-21"
order: 2
category: "角色塑造"
tags: ["角色一致", "Soul ID", "Higgsfield", "造型", "AI 生成"]
cover: "assets/images/world-memory-1600.webp"
coverAlt: "雨後天光，糖糖站在長街中央，天上出現一道彩虹。"
summary: "不是一句 magic prompt，而是一組減少變數的規則：同一個身份、同一組記憶點、同一個世界觀、同一套檢查方法。附 Higgsfield Soul ID B_JP 的實際資料、參考圖與收片檢查板。"
topicCost: "HK$0 新增"
topicCostDetail: "整合既有 B_JP Soul ID、角色參考圖與 100 個 image jobs；本篇冇新生成"
topicCostTip: "最省錢是減少重生成：先固定 1 個 Soul ID 和記憶點，再出小量 test。角色一致做得好，就係省掉一堆重做 take 的錢。"
---

> **角色一致性不是一句 magic prompt。** 它是一組減少變數的規則：同一個身份、同一組記憶點、同一個世界觀、同一套檢查方法。

> **2026-12-21 資料更新：** 以下加入 Higgsfield Soul ID **B_JP** 的實際資料、訓練參考圖、驗證圖，以及收片前用嘅生成圖片檢查板。

## 1. 固定一個「身份」，不要每次重新發明她

如果每次都用文字由零描述「22 歲日本女仔、黑色短髮」，你每次都會得到不同的人。糖糖用同一個角色 Soul ID 和一組固定的角色參考圖，先確保模型認得「這個人」，再處理她在做什麼。

同一個身份也要跨故事使用：無論是《雨の街で》的雨夜街頭，還是街場籃球系列的黃昏球場，她仍然是糖糖。

### Higgsfield 上的 B_JP

我喺 2026-12-21 用 Higgsfield CLI 查過，B_JP 係一個已訓練完成（`completed`）嘅 `soul_2` Soul：

| 欄位 | 實際資料 |
|---|---|
| Soul ID | `f04ad926-59e4-4d47-8a1e-19d405748a90` |
| 名稱 | B_JP |
| 類型 | `soul_2`（Higgsfield Soul 2.0） |
| 狀態 | `completed` |
| 建立日期 | 2026-12-01 |

`generate list --image --size 100` 當時回傳嘅 100 個 image jobs 中，有 50 個引用 B_JP，當中 49 個 completed。下面嘅圖，都係由呢個 Soul ID 嘅實際資料同輸出抽出嚟。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">B_JP 使用數據：抽樣 100 個 image jobs<span class="data-chart__sub">數字來自 `higgsfield generate list --image --size 100` 當時的抽查。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="100" style="--bar:100.00%"><span class="data-chart__label">image jobs 總數</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">100 個</span></div>
    <div class="data-chart__row" data-value="50" style="--bar:50.00%"><span class="data-chart__label">有引用 B_JP</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">50 個</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="49" style="--bar:49.00%"><span class="data-chart__label">兩者：B_JP jobs completed</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">49 個</span></div>
  </div>
  <p class="data-chart__note">50 個引用 B_JP 的 job 中，49 個 completed = 98%。呢個係抽樣，不是全部歷史用量。</p>
</figure>

<figure class="prose-figure">
  <img src="../../assets/images/soul-id-bjp-reference-1600.webp" alt="B_JP 的六張參考圖：黑色短髮、碎瀏海，正面、側面、微笑等不同角度。" width="1600" height="267" loading="lazy" decoding="async" />
  <figcaption>B_JP 的六張訓練參考角度：同一張臉，由正面到側面。Soul ID 先將「這是誰」固定，prompt 再講她在做什麼。</figcaption>
</figure>

<figure class="prose-figure">
  <img src="../../assets/images/soul-id-bjp-test-1600.webp" alt="同一個 Soul ID B_JP 的場景驗證圖：糖糖坐在咖啡室書桌前，穿米色針織、戴珍珠頸鏈。" width="1600" height="900" loading="lazy" decoding="async" />
  <figcaption>同一個 Soul ID、另一個場景的驗證圖。換了場景、燈光、角度和距離，仍然認得是糖糖。</figcaption>
</figure>

查詢方法也係公開 CLI 做得到：

```bash
higgsfield soul-id list --json
higgsfield generate list --image --size 100 --json
```

## 2. 把「記憶點」寫成短清單

造型不需要長篇小說，但要有清楚的 anchor：

- 黑色短髮、碎瀏海（兩個世界都不要突然變長髮）
- 米色針織、駝色大衣、透明傘（《雨の街で》）
- 白色 7 號球衣、黑色短褲（街場）
- 同一張臉、同一個聲音

每次寫 prompt 都先看這張清單；生成後也用它逐項對。

## 3. 用世界觀包住角色

糖糖有兩個溫度：

- **雨夜：** 冷青綠霓虹、濕地反光、雨和透明傘，安靜。
- **暖金回憶：** 乾爽、柔焦、暖金光，她會笑，會回頭。

調色不是後期補救，而是角色的一部分。觀眾一見到那兩種光，就知道是糖糖的世界。

![雨夜裡的糖糖：冷青綠霓虹、透明傘與駝色大衣，站在濕地街頭。](../../assets/images/world-rain-1600.webp)

## 4. 讓鏡頭配合模型，不是同模型硬碰

角色模型偏好正面半身，所以分鏡不要全部塞滿「大轉身、大遠景」。重要的中近鏡留給角色；遠景可以用背影、剪影、環境、手的特寫來說故事。遇到模型不擅長的鏡頭，要麼改構圖，要麼接受重做，不要假裝它沒有發生。

## 5. 男主角只出手、肩、背和影子

《雨の街で》的男主角沒有完整出現臉。這樣做有兩個效果：

1. 觀眾的注意力留在糖糖身上。
2. 不會因為另一個角色的臉在每鏡都變，而破壞「同一個人」的感覺。

## 6. 每次收片前做同一個檢查

才華是完成，不是生成。收片前我會逐項看：

<figure class="prose-figure">
  <img src="../../assets/images/soul-id-bjp-review-1600.webp" alt="B_JP 收片前檢查板：六張 Higgsfield 生成圖，包括正面近鏡、雨中抬頭、閉眼近鏡、高角度張手、雨傘伸手和雨夜燈下。" width="1600" height="948" loading="lazy" decoding="async" />
  <figcaption><strong>收片前檢查板（2026-12-10）：</strong> 這 6 張是 Higgsfield B_JP 的生成輸出，來自同一批 image jobs。逐張對：臉型、髮際線、左眼下小痣、眼神、年齡感。<a href="../../assets/images/soul-id-bjp-review-1600.webp" target="_blank" rel="noopener">打開原圖</a></figcaption>
</figure>

就是這種多張並排的比較圖：唔係單張覺得靚就收貨，而係將唔同角度、距離、光線擺埋一齊，逐項對同一個糖糖。

- 臉、髮型、年齡感有沒有飄？
- 衣服、飾物、7 號或傘有沒有不見？
- 手、手指、道具正常嗎？
- 鏡頭方向、光源是否和上一鏡接得上？
- 這一鏡是在說故事，還是只是「靚」？

不合格的鏡頭就不用。觀眾未必講得出原因，但他們會感覺到「呢個唔係同一個糖糖」。

## 同場加映：聲音也要是同一把聲

在街場籃球系列，我們把聲線參考固定在同一個版本，之後再生成對白。原因是 AI 生成的對白如果聲線飄了，就算畫面一樣，觀眾都會覺得換了人。畫面、聲音、造型是同一件事。

## 最後

六條規則其實只有一句：**少啲變數，多啲檢查。** 你不需要每次重新發明一個角色；你只需要保護好她。

想看初稿的實際流程：[《雨の街で》初稿：由一首歌到 52 個鏡頭](../rainy-street-mv-breakdown/)。

> 資料：Higgsfield Soul ID API（2026-12-21 查閱）；圖：B_JP 訓練參考、場景驗證圖及 B_JP image job 輸出（2026-12-10）。

[下一篇：鏡頭一致性：8 段 previz vs 生成，每格約 30 秒](../shot-consistency-previz-vs-final/)
