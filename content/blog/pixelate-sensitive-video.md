---
title: "敏感畫面怎樣打格？先用 FFmpeg 做一份安全母帶"
slug: "pixelate-sensitive-video"
date: "2026-12-21"
order: 4
category: "安全與工具"
tags: ["打格", "私隱", "FFmpeg", "YouTube"]
cover: "assets/images/post-mosaic-demo-1600.webp"
coverAlt: "示範圖片：以雨夜劇照示範局部打格的效果。"
summary: "有些 YouTube 影片會出現敏感畫面。原則很簡單：先打格，後發佈；網站和 YouTube 都只用打格版本。"
---

> 有些 YouTube 影片會出現敏感畫面。處理原則很簡單：**先打格，後發佈；公開網站和 YouTube 都只用打格版本。** 不是用 CSS 遮罩、不是等觀眾自己避開，而是把母帶中的資訊真正移除。

## 為什麼不能在網站用 overlay？

- YouTube 播放器不會吃你的 CSS；觀眾一按全螢幕，原片照樣可見。
- 如果未打格的檔案已經上傳，即使介面遮住，檔案本身仍然存在；被截圖、錄屏或右鍵儲存就會流出。
- 對私隱或敏感內容，最安全的做法是：**不要把未打格版本上傳到公開平台。**

## 打格的原則

1. **只打需要的位置**，不要整條片模糊。
2. **由頭到尾檢查**，不要只打一格；人物行近鏡頭時範圍也要調整。可以先用固定區域，再逐段檢查有無走位。
3. **用原解像度處理**，之後才縮到網站尺寸。
4. 保留未打格母帶在私人存儲；公開資料夾只放已打格版本。
5. 影片和封面用同一份已打格版本。

## 用 FFmpeg 做 pixelize

基本概念：`split` 一份畫面 → `crop` 區域 → `pixelize` 變粗格 → `overlay` 回原位。

```bash
ffmpeg -i raw.mp4 -filter_complex \
"[0:v]split=2[base][tmp];\
[tmp]crop=420:260:600:520,pixelize=w=24:h=15[pix];\
[base][pix]overlay=600:520[v]" \
-map "[v]" -map 0:a? -c:v libx264 -crf 23 -preset medium \
-pix_fmt yuv420p -c:a copy -movflags +faststart safe.mp4
```

- `crop=w:h:x:y`：要打格的範圍。
- `pixelize=w=...:h=...`：粗細（例如區域的 1/24）。
- 如果只有某段時間要打格，在 overlay 加 `enable='between(t,12,28)'`。
- 本專案也附有 `scripts/mosaic.py`，會幫你構建 filter。

```bash
python3 scripts/mosaic.py video \
  --input raw.mp4 --output safe.mp4 \
  --region 600:520:420:260 --block 24
```

## 發佈前 checklist

- [ ] 已逐段看過整條片（包括暫停、放大、全螢幕）
- [ ] 已看過封面、縮圖、字幕
- [ ] 影片、封面、網站的預覽圖都是同一版本
- [ ] 沒有把未打格母帶放入公開資料夾或 YouTube

如果某一格判斷不到，寧願打大一點、打多一格。打格是保護，不是裝飾。

> **2026-12-21 晚更新：** 經站長明確要求，`shot-consistency-previz-vs-final` 的鏡頭／upscale 比較片改用無格 4K 母片（要睇 1:1 細節）。主片、9:16 short 同作品頁仍然用 FFmpeg 烘焙 safe master。呢篇原則不變。
