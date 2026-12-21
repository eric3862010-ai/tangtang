---
title: "1.05 GB 的 4K MV，怎樣變成 37 MB 的網站影片？"
slug: "mv-to-web-720p"
date: "2026-12-21"
order: 3
category: "網站製作"
tags: ["FFmpeg", "Web", "影片壓縮", "字幕"]
cover: "assets/images/film-poster-1600.webp"
coverAlt: "《雨の街で》完成版劇照：糖糖撐著透明雨傘，在雨夜抬起頭。"
summary: "把 4K 母帶變成手機也載入得快的 720p 版本：CRF、faststart、WebVTT、Range seek 與網站播放器的實際設定。"
topicCost: "HK$0"
topicCostDetail: "本機 FFmpeg＋GitHub Pages；0 Higgsfield credits（母片已是現成）"
topicCostTip: "唔好上載 1.05 GB 原片。用 720p 37 MB + faststart，免費 static hosting 都夠手機睇；一條 command 搞定。"
updated: "2026-12-21"
faq:
  - q: "網站影片一定要 720p 嗎？"
    a: "不一定。720p 是實測後對手機和桌面都夠清楚的設定；如果畫面文字多或你想保留更多細節，可試 1080p，但檔案會大很多。用同一片段試看再決定。"
  - q: "為什麼用 H.264，而不是 AV1 或 HEVC？"
    a: "H.264 + AAC 在多數瀏覽器、手機和系統播放器都直接支援；AV1／HEVC 的支援因裝置而異，作為唯一版本風險較高。"
  - q: "為什麼用 -crf 27 而不是固定 bitrate？"
    a: "CRF 按畫面複雜度分配流量：簡單的雨景用少啲、複雜嘅雨同燈光用多啲。相同視覺質素下，檔案通常比固定 bitrate 更細。"
  - q: "字幕可以完全外掛嗎？"
    a: "可以，但完成版本身有燒入字幕；我們另加可選嘅雙語 WebVTT 軌，兩者不衝突。"
  - q: "為什麼上傳後章節 seek 不 work？"
    a: "多半是主機不支援 HTTP Range。GitHub Pages 支援；本機預覽要用 scripts/serve.cjs，用 Python 預設的 http.server 可能 seek 不到。"
  - q: "4K 母片要唔要放上網站？"
    a: "唔需要。4K 母片保留作存檔和必要時重新輸出；網站用 720p，令手機用戶不用下載 1 GB。"
---

> 原始 4K 母帶是約 1.05 GB。網站用的 720p 版是約 37 MB，3:58.87 一秒都沒有少；9:16 完整版是約 36 MB，75 秒精華則是約 12 MB。網站版本由完成版 4K 母片直接轉檔（無格）；以下是實際用過、也實測過的做法。

## 1. 為什麼不直接播 1.05 GB？

手機用戶不需要為了一個 4 分鐘的 MV 下載 1 GB。網頁版只需要令 390px 闊的手機和 1440px 的電腦看起來清楚；H.264 720p 配 CRF 27 已經足夠。保留原本的 30fps，不重新插幀。

| 版本 | 解像度 | 大小 | 長度 |
|---|---|---:|---:|
| 4K 原始母帶（保留作存檔） | 3840×2160 | 約 1.05 GB | 3:58.87 |
| 1080p 母帶 | 1920×1080 | 約 83 MB | 3:58.87 |
| 網站 720p 版 | 1280×720 | 約 37 MB | 3:58.87 |
| 9:16 原始母版（用戶後期製作） | 2160×3840 | 約 997 MB | 3:58.87 |
| 9:16 完整版 | 720×1280 | 約 36 MB | 3:58.87 |
| 9:16 精華 | 720×1280 | 約 12 MB | 1:15.00 |

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">同一條 MV：六個版本嘅檔案大小<span class="data-chart__sub">線性比例，MB（max = 4K 原始母帶 1,050 MB）。綠色＝網站實際用嘅版本。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="1050" style="--bar:100.00%"><span class="data-chart__label">4K 原始母帶（存檔）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 1,050 MB</span></div>
    <div class="data-chart__row" data-value="83" style="--bar:7.90%"><span class="data-chart__label">1080p 母帶</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 83 MB</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="37" style="--bar:3.52%"><span class="data-chart__label">網站 720p 主片</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 37 MB</span></div>
    <div class="data-chart__row" data-value="997" style="--bar:94.95%"><span class="data-chart__label">9:16 原始母版（用戶後期）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 997 MB</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="36" style="--bar:3.43%"><span class="data-chart__label">9:16 完整版 720p</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 36 MB</span></div>
    <div class="data-chart__row" data-value="12" style="--bar:1.14%"><span class="data-chart__label">75 秒 9:16 精華</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 12 MB</span></div>
  </div>
  <p class="data-chart__note">主片由 1.05 GB 減到 37 MB，約 −96.5%。檔案大小係 bar 長度；片長三個主版本都係 3:58.87。</p>
</figure>

## 2. 一條 FFmpeg 命令搞定

```bash
ffmpeg -i source_1080.mp4 \
  -map 0:v:0 -map 0:a:0 \
  -vf "scale=1280:720:flags=lanczos" \
  -c:v libx264 -preset medium -crf 27 \
  -pix_fmt yuv420p -profile:v high -level 4.0 \
  -c:a aac -b:a 160k -ac 2 \
  -movflags +faststart \
  website_720p.mp4
```

- `scale=1280:720:flags=lanczos`：用 Lanczos 由 1080p 母帶縮到 720p。
- `-crf 27`：不看固定 bitrate，按畫面需要分配流量。畫面簡單的雨夜街景會比想像中更省。
- `-movflags +faststart`：把 `moov` atom 放到檔頭，瀏覽器可以邊下載邊開始播。
- 9:16 完整版由用戶後期製作的 2160×3840 母版以 Lanczos 縮成 720×1280，長度同樣是 3:58.87，不需要再 crop；75 秒版由完成版 2:40–3:55 裁出，scale 改成 `720:1280`。

## 3. 保留字幕的兩種方法

完成版畫面本身有燒入的日文原文＋繁中翻譯，網站版直接沿用。我們另外保留了一份可選的雙語 WebVTT 字幕軌；切到完成版之後，字幕軌的時間也重新對齊。兩者不衝突：燒入字幕永遠在，字幕軌可以經播放器 CC 開關。9:16 完整版與 75 秒精華都只用燒入字幕。

## 4. 開啟 Range，章節跳轉才會 work

在 GitHub Pages，影片支援 HTTP Range（回 `206 Partial Content`），所以可以跳去 01:27 這一幕。本機預覽時，如果用沒有 Range 的伺服器，seek 可能會失敗。專案已附：

```bash
node scripts/serve.cjs
```

它會回 `Accept-Ranges: bytes`。

## 5. 不要在載入時就 download 兩條片

`<video preload="metadata">`、自訂 poster、用戶按 play 才開始載入正片；9:16 完整版與 75 秒精華只在按下相應按鈕時才更換 source。這樣首頁未睇片之前，不會先下載 37 MB。

另外：

- 不要自動播放
- 不要在首屏放兩條大影片
- 讓原生 controls 負責音量、全螢幕、字幕
- 影片未播之前用一張 1280px 闊的 still 做 poster

## 6. 圖片也順手瘦身

網站圖片全部轉成 WebP，並提供 1x 與 2x 的 `srcset`；hero 圖 1800px 闊的版本只約 89 KB。如果 hero 圖用了 `<link rel="preload">`，記得 `imagesrcset` 和 `imagesizes` 要跟 `<picture>` 一致，否則會 preload 錯檔案。

## 結果

- 完整版 MV：約 37 MB，3:58.87
- 9:16 完整版：約 36 MB，3:58.87
- 75 秒 9:16：約 12 MB
- 章節 seek 在線上實測可跳到 01:27 並繼續播放

## 上線前 checklist

- [ ] `ffprobe` 確認片長是 3:58.87（9:16 完整版：3:58.87；75 秒精華：1:15.00）
- [ ] 檔案大小與版本正確（720p 約 37 MB）
- [ ] `preload="metadata"`、`poster`、`controls`、`playsinline` 都有
- [ ] HTTP Range 回 `206 Partial Content`
- [ ] 雙語 WebVTT 字幕軌可在播放器開關
- [ ] 手機流動網絡、Wi-Fi 各試播一次
- [ ] OG image、頁面 title、description 與影片一致

## 驗片 3 條命令

```bash
# 1. 片長、尺寸、frame rate
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=codec_name,width,height,r_frame_rate \
  -of json website_720p.mp4

# 2. 確認 Range 回 206 Partial Content
curl -sI -H 'Range: bytes=0-1023' \
  https://tangtangtongtong.ai/assets/video/rainy-street-film-720p.mp4 | head -5

# 3. 本機預覽（有 Range）
node scripts/serve.cjs
```

## 想再細啲，可以點做？

每次只改一個變數試：CRF 由 27 調到 28／29、音訊 bitrate 減到 128k，或者把解像度降到 960×540。每次輸出後在手機和 Wi-Fi 各試播一次；不要一次過改三個，否則唔知邊個改動有效。亦唔好為咗幾 MB 犧牲畫面文字和雨景細節。

## 名詞小抄

| 名詞 | 意思 |
|---|---|
| CRF | Constant Rate Factor；按畫面需要分配流量，數字越細質素越高 |
| `faststart` | 把 `moov` atom 放到檔頭，讓瀏覽器邊下載邊播 |
| HTTP Range | 只用 `206 Partial Content` 回指定片段，章節跳轉才 work |
| WebVTT | 網頁字幕格式，可在播放器開關 |
| `preload="metadata"` | 只先載入影片資料，未按 Play 不下載整條片 |

如果你都想在自己的網站放長片，這套做法可以照抄；先用一條小片試，在手機流動網絡和 Wi-Fi 各試一次，再換上正式母帶。

看實際成品：[回網站看《雨の街で》](../../#film)。
