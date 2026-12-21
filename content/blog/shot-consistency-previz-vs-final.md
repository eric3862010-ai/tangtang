---
title: "鏡頭一致性：8 段 previz vs 生成，每格約 30 秒"
slug: "shot-consistency-previz-vs-final"
date: "2026-12-21"
updated: "2026-12-22"
order: 5
category: "鏡頭設計"
tags: ["鏡頭一致", "Previz", "Seedance 2.5", "Topaz", "Upscale", "Lanczos", "ComfyUI", "ReCaVSR"]
cover: "assets/images/previz-vs-final-cover-1600.webp"
coverAlt: "《雨の街で》鏡頭一致性比較：左邊是 3D previz 白模，右邊是 Seedance 2.5 生成完成版。"
summary: "角色要對臉，鏡頭要對街。8 段 3D previz 與生成片段左右並排；同場用 1:1 crop 對比有／冇 upscale、四種 4K 方法（Lanczos、Topaz、Starlight 2.5、原生 4K），加測 ComfyUI ReCaVSR 本地 upscale。"
topicCost: "約 HK$318"
topicCostDetail: "A0 upscale 四方法 115 credits（≈HK$38）＋ 4K native 對照 840 credits = 955 credits"
topicCostTip: "最平：先用 0 credits 的 Lanczos／no upscale 看 baseline；要 AI 就 16 credits Topaz 先試，唔好一開始就用 840 credits 4K native。本地 ReCaVSR 0 credits，但要時間。"
---

> 角色一致是同一張臉；鏡頭一致是同一條街、同一個方向、同一個速度。

《雨の街で》完成版由 00:26 起一鏡到底，但「一鏡到底」唔等於一個 job 生成完。它係 **8 段生成來源，用同一個機位邏輯接成一個連續鏡頭**。每一段都有自己嘅 three.js previz，再交去 Seedance 2.5 做 video reference。

以下每一格，左邊係該次 generation 真正用嘅 previz；右邊係完成版 4K 母片（無格原片）。唔係 mockup，全部係實際 output。

**每一段嘅完整 prompt、references 同 Higgsfield 設定：**[8 段生成設定](../rainy-street-generation-prompts/)

**自己整 previz：** [Previz 點做？Blender vs three.js 時間、成本＋DSH 設定](../previz-blender-threejs-dsh/)

## 先看數據：8 段、resolution、upscale

| 格 | 完成版時間 | 生成 model | 生成 resolution | 4K 完成 |
|---|---|---|---|---|
| 01 A0 | 00:00–00:28 | Seedance 2.5 | 1920×1080 | 1080p → 4K 母片 |
| 02 A | 00:28–00:58 | Seedance 2.5 | 3840×2160 | Native 4K |
| 03 B2 | 00:58–01:28 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 04 C5 | 01:28–01:58 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 05 D3 | 01:58–02:28 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 06 E3 | 02:28–02:58 | Seedance 2.5 | 3840×2160 | Native 4K |
| 07 F5 | 02:58–03:28 | Seedance 2.5 | 3840×2160 | Native 4K |
| 08 G6 | 03:28–03:55 | Seedance 2.5 | 3840×2160 | Native 4K |

**全部 8 段都是 Seedance 2.5 生成。** A、E3、F5、G6 最後是 **4K native**（3840×2160，沒有再 upscale）；A0 是最終改成直接生成 1080p；B2、C5、D3 是 **480p 生成後用 Topaz Starlight Precise 2.5 升上 4K**。

## 最後用什麼 upscale？

最後用嘅係 **Topaz Labs Starlight Precise 2.5**，透過 Higgsfield 的 Topaz Video Upscale 做。對應嘅 model 值係 **`slp-2.5`**，輸出平時是 3838×2158，最後放入 3840×2160 的 4K canvas。檔案 metadata 都有寫 `topazcloud=slp-2.5`、`topazcloud_application=Topaz Cloud`。

- 8 段之中，3 段（B2、C5、D3）係 854×480 → Starlight Precise 2.5 → 4K。
- 4 段（A、E3、F5、G6）後期重新用 Seedance 2.5 出 4K native，**冇經過 upscale**。
- 首段 A0 最後改用直接生成的 1920×1080，再放進 4K 母片；唔係 480p upscale。
- 早期測試用過普通 Topaz 和 FFmpeg lanczos；呢次 final 4K cut 冇用佢哋。呢版亦唔係本地 Real-ESRGAN。

整個 4K 母片是 3840×2160、30fps；首段 A0 的輸出是 24fps 生成，所以上面比較片用 **24fps** 對齊 previz，未改速度。剪接前最後的四段原生 4K 重出，分別是 A、E3、F5、G6。詳細的 upscale 實驗在下面[〈有 upscale vs 冇 upscale〉](#upscale-vs-no-upscale)和[〈四種 upscale 方法〉](#upscale-methods)。

## 8 格逐段比較

每一格大約 30 秒。A0 同 G6 跟最後剪接，分別是 28 秒和 27.7 秒；其餘是 30.0 秒。片尾 3:55.75–3:58.87 的片名畫面唔喺呢 8 格入面。呢頁比較片直接用完成版 4K 母片；主站播放器現在也是用同一份無格 4K 母片轉檔。

<div class="shot-compare-stack">
<figure class="shot-compare" id="shot-a0">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-a0-960.webp?v=2" width="1280" height="720" aria-label="01 A0，00:00–00:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-01-a0.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-01-a0.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">01 / 08 · A0 · <time>00:00–00:28</time></span>
    <strong class="shot-compare__title">俯視進場</strong>
    <span class="shot-compare__note">高空俯視 → 沿街下降 → 轉入後巷 → 越肩特寫</span>
    <span class="shot-compare__tech">Seedance 2.5 · 854×480 → Topaz Starlight Precise 2.5 → 3838×2158 → 4K canvas 3840×2160</span>
    <span class="shot-compare__file">previz：<code>previz_A0_30_v8.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-a">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-a-960.webp?v=2" width="1280" height="720" aria-label="02 A，00:28–00:58：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-02-a.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-02-a.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">02 / 08 · A · <time>00:28–00:58</time></span>
    <strong class="shot-compare__title">環繞開場</strong>
    <span class="shot-compare__note">側面特寫 → 繞到背面 → 15s 正面 → 背面</span>
    <span class="shot-compare__tech">Seedance 2.5 · 3840×2160 · 4K native（no upscale）</span>
    <span class="shot-compare__file">previz：<code>previz_A30_v5.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-b2">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-b2-960.webp?v=2" width="1280" height="720" aria-label="03 B2，00:58–01:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-03-b2.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-03-b2.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">03 / 08 · B2 · <time>00:58–01:28</time></span>
    <strong class="shot-compare__title">便利店擁抱</strong>
    <span class="shot-compare__note">背面跟拍 → 便利店情侶 → 煙化</span>
    <span class="shot-compare__tech">Seedance 2.5 · 854×480 → Topaz Starlight Precise 2.5 → 3838×2158 → 4K canvas 3840×2160</span>
    <span class="shot-compare__file">previz：<code>previz_B30.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-c5">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-c5-960.webp?v=2" width="1280" height="720" aria-label="04 C5，01:28–01:58：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-04-c5.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-04-c5.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">04 / 08 · C5 · <time>01:28–01:58</time></span>
    <strong class="shot-compare__title">背面到側面</strong>
    <span class="shot-compare__note">背面 → 0:15 側面全身 → 對嘴</span>
    <span class="shot-compare__tech">Seedance 2.5 · 854×480 → Topaz Starlight Precise 2.5 → 3838×2158 → 4K canvas 3840×2160</span>
    <span class="shot-compare__file">previz：<code>previz_C30_v6.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-d3">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-d3-960.webp?v=2" width="1280" height="720" aria-label="05 D3，01:58–02:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-05-d3.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-05-d3.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">05 / 08 · D3 · <time>01:58–02:28</time></span>
    <strong class="shot-compare__title">咖啡店親嘴</strong>
    <span class="shot-compare__note">側面 → 背面 → 咖啡店情侶 → 煙化</span>
    <span class="shot-compare__tech">Seedance 2.5 · 854×480 → Topaz Starlight Precise 2.5 → 3838×2158 → 4K canvas 3840×2160</span>
    <span class="shot-compare__file">previz：<code>previz_D30_v6.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-e3">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-e3-960.webp?v=2" width="1280" height="720" aria-label="06 E3，02:28–02:58：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-06-e3.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-06-e3.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">06 / 08 · E3 · <time>02:28–02:58</time></span>
    <strong class="shot-compare__title">收傘 / 唱歌 / 升鏡</strong>
    <span class="shot-compare__note">背面 → 正面 → 鏡頭升成俯視</span>
    <span class="shot-compare__tech">Seedance 2.5 · 3840×2160 · 4K native（no upscale）</span>
    <span class="shot-compare__file">previz：<code>previz_E30_v6.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-f5">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-f5-960.webp?v=2" width="1280" height="720" aria-label="07 F5，02:58–03:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-07-f5.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-07-f5.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">07 / 08 · F5 · <time>02:58–03:28</time></span>
    <strong class="shot-compare__title">俯視旋轉</strong>
    <span class="shot-compare__note">俯視 → 放傘 → 張臂 → 360° 旋轉</span>
    <span class="shot-compare__tech">Seedance 2.5 · 3840×2160 · 4K native（no upscale）</span>
    <span class="shot-compare__file">previz：<code>previz_F30_v9_block.mp4</code></span>
  </figcaption>
</figure>
<figure class="shot-compare" id="shot-g6">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-g6-960.webp?v=2" width="1280" height="720" aria-label="08 G6，03:28–03:55：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-08-g6.mp4?v=2" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-08-g6.mp4?v=2">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">08 / 08 · G6 · <time>03:28–03:55</time></span>
    <strong class="shot-compare__title">雨後彩虹</strong>
    <span class="shot-compare__note">俯視 → 拉遠升高 → 雨停 → 天晴＋彩虹</span>
    <span class="shot-compare__tech">Seedance 2.5 · 3840×2160 · 4K native（no upscale）</span>
    <span class="shot-compare__file">previz：<code>previz_G27_v11.mp4</code></span>
  </figcaption>
</figure>
</div>

## 有 upscale vs 冇 upscale

要睇分別，唔可以只係將 480p 同 4K 都縮到同一個 size。所以下面兩邊都係同一個 **840×460 的 1:1 crop**：

- **NO UPSCALE**：C5 原生成 854×480。同一位置只有約 187×102 原像素，再放大到 840×460，只係方便同框對照。
- **WITH UPSCALE**：C5 經 Topaz Starlight Precise 2.5 → 3838×2158。直接攞同一位置 840×460 原像素。

同一格、同一秒、同一個 crop。睇眼、髮絲、嘴、雨點和招牌，就會見到 480p 同 4K 的真實差別 —— 唔係單純「4K」字樣。

<figure class="shot-compare" id="upscale-vs-no-upscale">
  <video controls playsinline preload="metadata" poster="../../assets/images/upscale-vs-no-upscale-c5-960.webp" width="1920" height="1080" aria-label="有 upscale vs 冇 upscale：C5 同一個 840×460 crop，左邊是 854×480 原生成，右邊是 Topaz Starlight Precise 2.5 4K。">
    <source src="../../assets/video/upscale-vs-no-upscale-c5.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/upscale-vs-no-upscale-c5.mp4">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">UPSCALE TEST · C5 · 30s · 24fps · 無聲</span>
    <strong class="shot-compare__title">冇 upscale vs 有 upscale</strong>
    <span class="shot-compare__note">左：Seedance 2.5 原始 854×480。右：Topaz Starlight Precise 2.5 → 3838×2158。</span>
    <span class="shot-compare__tech">兩個 panel 都係 840×460：4K 取原像素；480p 同一個位置約 187×102，再放大到同一個框。 Topaz Starlight 2.5 (slp-2.5) · 99 credits / 30s。</span>
  </figcaption>
</figure>

## 同場：四種 upscale 方法

同一段 A0 480p（854×480）固定用四個方法，做同一個 840×460 的 1:1 crop；除咗 upscaler，其他一模一樣。呢條片係睇「detail 有幾多」，唔係睇邊格靚。

| 方法 | 做咗乜 | 成本（30 秒） | 特性 |
|---|---|---|---:|
| No upscale | 原本 854×480 | 0 | 最忠實，最軟 |
| FFmpeg Lanczos 4× | 普通插值放大 | 0 | 大咗，但唔會生細節 |
| Topaz Video（sld-1） | 沒 enhancement 的 upscale | 16 credits | 清咗，但唔會補太多 |
| Starlight Precise 2.5（slp-2.5） | Topaz AI enhancement | 99 credits | 最銳；會「補畫」細節，可能改樣 |
| Seedance 2.5 4K native | 重新生成，不是 upscale | 840 credits | 最後 A、E3、F5、G6 用這個；最貴 |

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">同一段 A0 30 秒：不同 4K 做法嘅 credits<span class="data-chart__sub">Credits（唔係質素分）。Seedance 2.5 4K native 係重新生成，不是 upscale。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="0" style="--bar:0.00%"><span class="data-chart__label">No upscale</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">0 credits</span></div>
    <div class="data-chart__row" data-value="0" style="--bar:0.00%"><span class="data-chart__label">FFmpeg Lanczos 4×</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">0 credits</span></div>
    <div class="data-chart__row" data-value="16" style="--bar:1.90%"><span class="data-chart__label">Topaz Video（sld-1）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">16 credits</span></div>
    <div class="data-chart__row" data-value="99" style="--bar:11.79%"><span class="data-chart__label">Starlight Precise 2.5（slp-2.5）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">99 credits</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="840" style="--bar:100.00%"><span class="data-chart__label">Seedance 2.5 4K native</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">840 credits</span></div>
  </div>
  <p class="data-chart__note">Starlight 99 credits／30 秒，4K native 840 credits／30 秒（840 = 30 秒）。成本唔代表質素；詳細觀察見上面的四格片。</p>
</figure>

<figure class="shot-compare" id="upscale-methods">
  <video controls playsinline preload="metadata" poster="../../assets/images/upscale-methods-a0-960.webp" width="1920" height="1080" aria-label="四種 upscale 方法比較：同一段 A0 的 840×460 1:1 crop，左上是 no upscale，右上是 FFmpeg Lanczos，左下是 Topaz Video sld-1，右下是 Topaz Starlight Precise 2.5。">
    <source src="../../assets/video/upscale-methods-a0.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/upscale-methods-a0.mp4">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">UPSCALE METHODS · A0 · 30s · 24fps · 無聲</span>
    <strong class="shot-compare__title">四種 4K 做法，同一格 1:1 對比</strong>
    <span class="shot-compare__note">左上 no upscale、右上 FFmpeg Lanczos、左下 Topaz Video（sld-1）、右下 Starlight Precise 2.5（slp-2.5）。</span>
    <span class="shot-compare__tech">所有 panel 係同一格、同一秒、同一個 840×460 crop。無 upscale 是由 480p 的 187×102 原像素放大；4K 版直接取原像素。Seedance 2.5 · 854×480 輸入 · 24fps。</span>
  </figcaption>
</figure>

**結論：唔係愈清愈好。** Starlight Precise 2.5 的確最銳，但佢會重畫細節 —— 當時 C5 用 Starlight 4K 之後，樣貌有少少變，最後我哋將 A、E3、F5、G6 重出成 4K native，A0 最後改用直接生成 1080p；只有 B2、C5、D3 保留 Starlight 2.5 版本。Lanczos 同普通 Topaz 最安全，但唔會返到 4K 的細節；Seedance 4K native 唔係 upscale，係重新生成一個新 take。VOSR 2.0 只是 1× 局部細節 pass（仍然 480p），所以不在呢組 4K upscale 方法入面。


## 加測：ComfyUI + ReCaVSR 本地 upscale

除咗上面嘅四個 4K 做法，2026-12-14 亦用 **ComfyUI + ComfyUI-ReCaVSR v2.0.0** 做過本地 upscale 測試：Windows RTX 4070 SUPER 12GB、ComfyUI 0.48.2，輸入係 D3 開頭 6 秒（854×480、24fps、146 幀，無聲）——係另一段，唔係上面 A0 30 秒那一條，亦唔係最後 4K 剪接用嘅方法。

同一段 6 秒、同一部 Windows：

| 方法 | 輸出 | 時間 |
|---|---|---:|
| Lanczos 3×（baseline） | 2562×1440 | — |
| Real-ESRGAN x4 → Lanczos 1440p | 2562×1440 | 180 秒 |
| ComfyUI + ReCaVSR 3×（12GB workflow） | 2562×1440 | **50.1 秒**（包第一次 load 6.3GB model） |

ReCaVSR 設定：`transformer_int8_convrot`、`scale 3.0`、`color_fix none`、seed 42、`flashdecoder`、`kernels fast`、`kv_offload true`、`encoder auto`。質素上，ReCaVSR 明顯更銳：頭髮絲、大褸織紋、雨傘骨、招牌結構都多咗 detail；Real-ESRGAN 就平滑、乾淨，但頭髮／布料偏「塑膠」，細節主要靠銳化。要留意 ReCaVSR 嘅 detail 係模型補出嚟：招牌細字會變「似字但唔係字」，面部微結構（鼻、眼、嘴角）都會有少少偏移，所以唔會當成原片真 detail，亦要逐段睇臉。

<figure class="shot-compare" id="upscale-comfyui-reca-vsr">
  <video controls playsinline preload="metadata" poster="../../assets/images/upscale-comfyui-reca-vsr-3up-960.webp" width="1920" height="404" aria-label="ComfyUI ReCaVSR upscale 比較：同一段 D3 6 秒，左邊 Lanczos 3×、中間 Real-ESRGAN x4 → 1440p、右邊 ComfyUI ReCaVSR 3×。">
    <source src="../../assets/video/upscale-comfyui-reca-vsr-3up.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/upscale-comfyui-reca-vsr-3up.mp4">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">COMFYUI UPSCALE · D3 · 6s · 24fps · 無聲</span>
    <strong class="shot-compare__title">Lanczos vs Real-ESRGAN vs ReCaVSR</strong>
    <span class="shot-compare__note">左：Lanczos 3× baseline；中：Real-ESRGAN x4 → 1440p；右：ComfyUI ReCaVSR 3×（12GB workflow）。</span>
    <span class="shot-compare__tech">三段都係 854×480 → 2562×1440 的同一段 6 秒 D3；Windows RTX 4070 SUPER 12GB、ComfyUI 0.48.2、ComfyUI-ReCaVSR v2.0.0。</span>
  </figcaption>
</figure>

<figure class="shot-compare" id="upscale-comfyui-reca-vsr-face">
  <video controls playsinline preload="metadata" poster="../../assets/images/upscale-comfyui-reca-vsr-face-960.webp" width="1600" height="748" aria-label="ComfyUI ReCaVSR 與 Real-ESRGAN 的面部 1:1 crop 比較：左邊 Real-ESRGAN，右邊 ReCaVSR。">
    <source src="../../assets/video/upscale-comfyui-reca-vsr-face.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/upscale-comfyui-reca-vsr-face.mp4">下載這段比較 MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">COMFYUI UPSCALE · FACE 1:1 CROP · 6s · 24fps · 無聲</span>
    <strong class="shot-compare__title">面部 1:1 crop：Real-ESRGAN｜ReCaVSR</strong>
    <span class="shot-compare__note">左：Real-ESRGAN x4 → 1440p；右：ComfyUI ReCaVSR 3×。兩邊都係同一個 100% crop。</span>
    <span class="shot-compare__tech">同上面同一段 D3 6 秒；用嚟睇頭髮、眼、鼻、嘴角同皮膚 texture 嘅分別。</span>
  </figcaption>
</figure>

**4×／4K 補充**：同一個 Windows 12GB 卡再將 ReCaVSR scale 改 4.0，出到 3416×1920、70.1 秒；4.5（3843×2160）會 CUDA out of memory。Mac Studio 64GB 嘅 ReCaVSR app 就真係出到 3842×2160，但要 590 秒。呢啲都係 2026-12-14 嘅本地測試，最後 4K cut 冇用 ReCaVSR；上面四種才係 final 前嘅候選。

## 看片時對什麼

- **方向**：鏡頭由背面去正面，靠的是相機繞，不是她突然轉身。
- **速度**：30 秒內幾時到正面、幾時升到俯視，都要跟 previz 的拍子。
- **接位**：每一段最後一個 frame，要接得到下一段第一個 frame。
- **動作**：收傘、伸手、唱歌、開臂、旋轉——唔可以只係「靚」，而係同一個時序。

角色一致同鏡頭一致，其實係同一份功課：**少啲變數，多啲檢查。** 有咗 previz，生成唔係盲盒；你可以逐格指出「唔係呢條街」、「唔係呢個方向」、「接唔到」。唔合格那段，就唔收貨。

**下一篇：**[4K native 一定最清？A0：4K vs 1080p vs 480p→Starlight 2.5 目視比較](../native-4k-vs-starlight-a0/)

[上一篇：同一個糖糖，點樣唔換樣？角色一致性的 6 個實戰規則](../same-tangtang-character-consistency/)

[再看：《雨の街で》初稿：由一首歌到 52 個鏡頭，再到一鏡到底](../rainy-street-mv-breakdown/)

> 比較片來源：`previz` 是該段生成時的實際 video reference；右邊是完成版 4K 母片；主站播放器也是用無格 4K 母片轉檔。今次只做剪接及排版，冇新生成影片。
