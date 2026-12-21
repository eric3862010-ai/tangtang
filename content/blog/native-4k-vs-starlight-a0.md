---
title: "4K native 一定最清？A0：4K vs 1080p vs 480p→Starlight 2.5 目視比較"
slug: "native-4k-vs-starlight-a0"
date: "2026-12-22"
order: 7
category: "鏡頭設計"
tags: ["Upscale", "Seedance 2.5", "Starlight Precise 2.5", "畫質", "A0"]
cover: "assets/images/native-vs-starlight-cover-1600.webp"
coverAlt: "4K native、1080p、480p 經 Starlight 2.5 升頻三段 A0 的並排比較。"
summary: "多人目視覺得：Seedance 2.5 原生 4K 的 A0 反而較 soft；1080p 直接生成，或 480p 用 Starlight Precise 2.5 升到 4K，反而更清。同一段 30 秒、三條實際 output，全畫面同 1:1 crop 同框。"
topicCost: "約 HK$503"
topicCostDetail: "三條 A0 實測：840 + 480 + 189 = 1,509 credits（30 秒）"
topicCostTip: "只想要清：480p→Starlight 2.5 係 189 credits≈HK$63，約 4K native 的 22.5% 成本。4K native 840 credits≈HK$280 最貴但較 soft。"
seoTitle: "4K native 一定最清？A0 三種質素目視比較｜糖糖教室"
faq:
  - q: "4K native 不是應該最清嗎？"
    a: "解像度是 pixel grid 大小，不代表畫面一定有更高的 perceived sharpness。今次 A0 的 Seedance 2.5 原生 4K，目視感覺反而比 1080p 同 480p→Starlight 2.5 軟；但這只是幾位目視者的觀感，不是正式盲測。"
  - q: "1080p 也是 Starlight 2.5 upscale 嗎？"
    a: "不是。今次那條 1080p 是 Seedance 2.5 直接生成的 1920×1080；只有 480p 版本用了 Topaz Starlight Precise 2.5（slp-2.5）升上 4K。"
  - q: "這條比較片是公平的 A/B 嗎？"
    a: "不是 same-take benchmark。三條都是同一個 A0 prompt 的不同 Seedance take，構圖和人物姿態都不同；它呈現的是『實際用過的 resolution 選項和 upscaler』給人的觀感。"
  - q: "三條 A0 各用了多少 credits？"
    a: "4K native 840 credits（30 秒）；1080p 480 credits；480p 90 credits + Starlight 99 credits = 189 credits。以 75 credits ≈ HK$25 計，約 HK$280、HK$160、HK$63。"
---

> 「4K」係檔案解像度，唔係「一定清」嘅保證。

《雨の街で》A0（都市俯瞰開場）有三個獨立 take：**Seedance 2.5 原生 4K**、**Seedance 2.5 直接生成 1080p**，以及 **480p 經 Topaz Starlight Precise 2.5 升到 4K**。用家同幾位目視者睇完，第一感覺係：**4K native 反而較 soft；1080p 同 480p→Starlight 2.5 反而更清。**

這頁把這個觀感做成可重播的比較片，亦列出三個版本實際用了多少 credits。相關原理可看[〈鏡頭一致性〉的 upscale 對照](../shot-consistency-previz-vs-final/#upscale-methods)。

## 先講清楚：三條不是同一 take

Seedance 每次生成都是獨立 take；三個 A0 的構圖、表情、雨點位置都不同。所以這條片是**質感與 resolution 選項的觀感比較**，不是 pixel-exact 的同畫面 A/B test。

另外要講明：**這條 1080p 是 Seedance 2.5 直接生成，沒有經 Starlight**；只有 480p 版本用了 Starlight Precise 2.5（`slp-2.5`）→ 3838×2158，再放入 4K canvas。三個版本都是 854×480／1080p／4K 的實際 output，唔係 mockup。

| 版本 | 生成 | 輸出 | Credits（30 秒） | 約 HK$ |
|---|---|---|---:|---:|
| 01 4K native | Seedance 2.5，直接 4K | 3840×2160 | 840 | 約 HK$280 |
| 02 1080p | Seedance 2.5，直接 1080p | 1920×1080 | 480 | 約 HK$160 |
| 03 480p → Starlight 2.5 | Seedance 2.5 480p → Topaz Starlight Precise 2.5 | 854×480 → 3838×2158 | 90 + 99 = **189** | 約 HK$63 |

> 匯率估算：用之前實際用過的 75 credits ≈ HK$25（即 1 credit ≈ HK$0.333）。未計月費、稅、匯率波動及失敗的 take。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">A0 30 秒：三個版本嘅 credits 成本<span class="data-chart__sub">Credits；越長越貴。換算：75 credits ≈ HK$25。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="840" style="--bar:100.00%"><span class="data-chart__label">4K native</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">840 credits ≈ HK$280</span></div>
    <div class="data-chart__row" data-value="480" style="--bar:57.14%"><span class="data-chart__label">1080p 直接生成</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">480 credits ≈ HK$160</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="189" style="--bar:22.50%"><span class="data-chart__label">480p → Starlight 2.5</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">189 credits ≈ HK$63</span></div>
  </div>
  <p class="data-chart__note">4K native 係 1080p 嘅 1.75 倍 credits，但目視唔一定最清；480p→Starlight 最平。成本唔等於質素排名。</p>
</figure>

## 比較片：全畫面 + 1:1 crop

<figure class="shot-compare" id="native-4k-vs-starlight-a0">
  <video controls playsinline preload="metadata" poster="../../assets/images/native-vs-starlight-cover-1600.webp" width="1920" height="1080" aria-label="4K native vs 1080p vs 480p 經 Starlight 2.5 upscale 到 4K 的 A0 比較片：上排全畫面，下排 1:1 crop。">
    <source src="../../assets/video/native-4k-vs-1080p-vs-starlight-a0.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/native-4k-vs-1080p-vs-starlight-a0.mp4">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">UPSCALE QUALITY · A0 · 30s · 24fps · 無聲</span>
    <strong class="shot-compare__title">4K native vs 1080p vs 480p→Starlight 2.5</strong>
    <span class="shot-compare__note">上排：全畫面縮到 600×338 同框。下排：同一個相對位置（x=45%、y=23%）的 600×338 1:1 crop；三條 take 內容不同，細節只供觀感參考。</span>
    <span class="shot-compare__tech">01 4K native 840 credits · 02 1080p 480 credits · 03 480p→Starlight 2.5 = 90+99 credits（30 秒）。</span>
  </figcaption>
</figure>

## 多人目視：觀感是甚麼？

- **4K native**：解像度數字最大、最貴（840 credits），但第一眼是三者之中較 soft 的。夜景、雨、淺景深、動作模糊都令細節更柔。
- **1080p**：雖然只是 1920×1080，很多人覺得邊緣、眼睛和髮絲更清楚；它沒有經過 upscaler 再估樣。
- **480p → Starlight 2.5**：最便宜的 4K 路線（189 credits），目視卻覺得最清。Starlight 會補 local contrast／細節，所以看起來「利」；但 detail 有可能是模型補出來。

**「清」係 perceived sharpness，唔等於「真 detail」。** AI upscale 會加微對比，甚至重畫細節；所以它可能令你覺得更清，同時令臉、招牌字、紋理有少少改變。相反，4K native 的 soft 可能是 diffusion video 本身的限制。

## 咁我應該用邊個？

- 想最忠實保留 Seedance 的 output：**4K native**，但要接受有時較 soft、而且最貴（840 credits）。
- 想要一眼較清、又想省：**480p → Starlight 2.5**（189 credits）是成本效益最高的外觀路線；代價是補畫。
- **1080p 直接生成**（480 credits）是中間位：清、直接、不用 upscaler；同樣只是一個獨立 take。
- 唔好只睇 resolution label；**要並排睇同一段、同一個播放尺寸、1:1 crop**。這條片就是為此而做。

[看之前五種 4K upscale 做法比較](../shot-consistency-previz-vs-final/#upscale-methods) · [A0 的 8 段 prompt、references、Higgsfield 設定](../rainy-street-generation-prompts/)
