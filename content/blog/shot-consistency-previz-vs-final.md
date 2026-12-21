---
title: "鏡頭一致性：8 段 previz vs 生成，每格約 30 秒"
slug: "shot-consistency-previz-vs-final"
date: "2026-12-21"
order: 5
category: "鏡頭設計"
tags: ["鏡頭一致", "Previz", "Seedance 2.5", "Topaz", "Upscale"]
cover: "assets/images/previz-vs-final-cover-1600.webp"
coverAlt: "《雨の街で》鏡頭一致性比較：左邊是 3D previz 白模，右邊是 Seedance 2.5 生成完成版。"
summary: "角色要對臉，鏡頭要對街。8 段 3D previz 與生成片段左右並排，逐段列出 Seedance 2.5 的 resolution、原生 4K 與 Topaz Starlight Precise 2.5 upscale。"
---

> 角色一致是同一張臉；鏡頭一致是同一條街、同一個方向、同一個速度。

《雨の街で》完成版由 00:26 起一鏡到底，但「一鏡到底」唔等於一個 job 生成完。它係 **8 段生成來源，用同一個機位邏輯接成一個連續鏡頭**。每一段都有自己嘅 three.js previz，再交去 Seedance 2.5 做 video reference。

以下每一格，左邊係該次 generation 真正用嘅 previz；右邊係完成版 4K 母片嘅公開安全版（已用 FFmpeg 打格烘焙）。唔係 mockup，全部係實際 output。

## 先看數據：8 段、resolution、upscale

| 格 | 完成版時間 | 生成 model | 生成 resolution | 4K 完成 |
|---|---|---|---|---|
| 01 A0 | 00:00–00:28 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 02 A | 00:28–00:58 | Seedance 2.5 | 3840×2160 | Native 4K |
| 03 B2 | 00:58–01:28 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 04 C5 | 01:28–01:58 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 05 D3 | 01:58–02:28 | Seedance 2.5 | 854×480 | Starlight Precise 2.5 → 3838×2158 |
| 06 E3 | 02:28–02:58 | Seedance 2.5 | 3840×2160 | Native 4K |
| 07 F5 | 02:58–03:28 | Seedance 2.5 | 3840×2160 | Native 4K |
| 08 G6 | 03:28–03:55 | Seedance 2.5 | 3840×2160 | Native 4K |

**全部 8 段都是 Seedance 2.5 生成。** A、E3、F5、G6 最後是 **4K native**（3840×2160，沒有再 upscale）；A0、B2、C5、D3 是 **480p 生成後用 Topaz Starlight Precise 2.5 升上 4K**。

## 最後用什麼 upscale？

最後用嘅係 **Topaz Labs Starlight Precise 2.5**，透過 Higgsfield 的 Topaz Video Upscale 做。對應嘅 model 值係 **`slp-2.5`**，輸出平時是 3838×2158，最後放入 3840×2160 的 4K canvas。檔案 metadata 都有寫 `topazcloud=slp-2.5`、`topazcloud_application=Topaz Cloud`。

- 8 段之中，4 段（A0、B2、C5、D3）係 854×480 → Starlight Precise 2.5 → 4K。
- 另外 4 段（A、E3、F5、G6）後期重新用 Seedance 2.5 出 4K native，**冇經過 upscale**。
- 早期測試用過普通 Topaz 和 FFmpeg lanczos；呢次 final 4K cut 冇用佢哋。呢版亦唔係本地 Real-ESRGAN。

整個 4K 母片是 3840×2160、30fps；首段 A0 的輸出是 24fps 生成，所以上面比較片用 **24fps** 對齊 previz，未改速度。剪接完成後的四段原生 4K 重出，分別是 A、E3、F5、G6。

## 8 格逐段比較

每一格大約 30 秒。A0 同 G6 跟最後剪接，分別是 28 秒和 27.7 秒；其餘是 30.0 秒。片尾 3:55.75–3:58.87 的片名畫面唔喺呢 8 格入面。右邊全部嚟自公開 safe master，所以打格已經烘焙入片，唔係 CSS overlay。

<div class="shot-compare-stack">
<figure class="shot-compare" id="shot-a0">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-a0-960.webp" width="1280" height="720" aria-label="01 A0，00:00–00:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-01-a0.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-01-a0.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-a-960.webp" width="1280" height="720" aria-label="02 A，00:28–00:58：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-02-a.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-02-a.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-b2-960.webp" width="1280" height="720" aria-label="03 B2，00:58–01:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-03-b2.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-03-b2.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-c5-960.webp" width="1280" height="720" aria-label="04 C5，01:28–01:58：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-04-c5.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-04-c5.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-d3-960.webp" width="1280" height="720" aria-label="05 D3，01:58–02:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-05-d3.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-05-d3.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-e3-960.webp" width="1280" height="720" aria-label="06 E3，02:28–02:58：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-06-e3.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-06-e3.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-f5-960.webp" width="1280" height="720" aria-label="07 F5，02:58–03:28：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-07-f5.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-07-f5.mp4">下載這段比較 MP4</a></p>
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
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-vs-final-g6-960.webp" width="1280" height="720" aria-label="08 G6，03:28–03:55：左邊是 3D previz，右邊是 Seedance 2.5 生成完成版。">
    <source src="../../assets/video/previz-vs-final-08-g6.mp4" type="video/mp4" />
    <p>你的瀏覽器未支援影片播放。<a href="../../assets/video/previz-vs-final-08-g6.mp4">下載這段比較 MP4</a></p>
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

## 看片時對什麼

- **方向**：鏡頭由背面去正面，靠的是相機繞，不是她突然轉身。
- **速度**：30 秒內幾時到正面、幾時升到俯視，都要跟 previz 的拍子。
- **接位**：每一段最後一個 frame，要接得到下一段第一個 frame。
- **動作**：收傘、伸手、唱歌、開臂、旋轉——唔可以只係「靚」，而係同一個時序。

角色一致同鏡頭一致，其實係同一份功課：**少啲變數，多啲檢查。** 有咗 previz，生成唔係盲盒；你可以逐格指出「唔係呢條街」、「唔係呢個方向」、「接唔到」。唔合格那段，就唔收貨。

[上一篇：同一個糖糖，點樣唔換樣？角色一致性的 6 個實戰規則](../same-tangtang-character-consistency/)  
[再看：《雨の街で》初稿：由一首歌到 52 個鏡頭，再到一鏡到底](../rainy-street-mv-breakdown/)

> 比較片來源：`previz` 是該段生成時的實際 video reference；右邊是公開 1080p safe master。今次只做剪接及排版，冇新生成影片。所有 previz 檔案、4K 母片、job 紀錄、upscale metadata 均在本地專案；本頁只展示比較用嘅安全版。
