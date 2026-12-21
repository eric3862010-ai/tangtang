# 糖糖 TONG TONG — 個人網站

> 有些話，只在雨裡說。

糖糖的單頁個人官網，以音樂影像《雨の街で》為中心。純靜態 HTML、CSS、JavaScript，沒有 build step，沒有後端、追蹤碼或第三方執行時依賴。

**上線網址：** <https://eric3862010-ai.github.io/tangtang/>

## 頁面包含

- **首屏海報**：糖糖、雨夜近鏡、主標語與「看《雨の街で》」主行動。
- **一半是糖，一半是雨**：人物介紹與資料列（22 歲為角色設定）。
- **讓雨，替她說**：3 分 53 秒完整版 MV（720p，28 MB）＋75 秒 9:16 精華（12 MB）。支援四幕跳轉、雙語字幕軌和無聲文字版。
- **同一場雨，兩種溫度**：可拖動／用鍵盤操作的雨夜 × 暖金回憶對比。
- **她唱的，剛好是你**：六句真實歌詞摘錄（日文＋繁體中文），可前後切換、隨機抽一句、複製歌詞。
- **雨停以後，她去了街場**：街場籃球系列的另一面糖糖，粵語對白「一場未夠㗎，再嚟！」
- **把今晚，留在雨裡**：再看 MV、系統分享（Web Share）或複製網站連結；電影票根造型結尾。

官方 YouTube 頻道 [@tangtang.tongtong](https://www.youtube.com/@tangtang.tongtong)（頻道名稱：糖糖 TONG TONG）已連結在導覽、結尾及頁尾。它是目前唯一提供的官方社交資料；影片在 YouTube 仍然是 private，網站**沒有**連結任何 private 上載。其餘社交帳號、聯絡方法、價錢、粉絲數或獎項均沒有虛構。

Instagram 的 `@tangtang.tongtong` 只係已預留，**帳號未開**；在正式開戶前，網站刻意唔加 Instagram 連結，亦唔會寫成已經存在。

## 本機預覽

需要 Node.js 18+，不需要安裝任何套件：

```bash
node scripts/serve.cjs
# http://127.0.0.1:4173
```

`scripts/serve.cjs` 支援 HTTP Range，所以影片跳幕可在本機正常運作。直接用 `python3 -m http.server` 也可以看頁面，但該預設伺服器不支援 Range，章節跳轉未必可即時 seek。

## 專案結構

```
index.html            語意式單頁（所有文案、圖說、歌詞都在 HTML）
styles.css            視覺系統、響應式、reduced-motion、focus 樣式
app.js                選單、影片版本／章節、對比滑桿、歌詞、複製／分享
assets/
  images/             1200–1800px WebP（另有 2x srcset）＋ og-image.jpg
  video/              720p full film 與 75 秒 9:16 short
  fonts/              自托管 WOFF2 子集＋ OFL licences
  favicon.svg
  rainy-street-film-ja-zh.vtt
scripts/
  serve.cjs           零依賴本機預覽，支援 Range
  build-fonts.py      由 Google Fonts 下載文字子集並轉 WOFF2（開發用）
CREDITS.md            素材來源、衍生方式與字體授權
PRODUCT.md            產品事實與約束（Impeccable）
DESIGN.md             視覺 token 與元件規則（Impeccable）
.impeccable/          surface brief、design sidecar、review capture
```

## 部署

目前發佈在 GitHub Pages：

- repo：`eric3862010-ai/tangtang`
- branch：`main`，root directory
- `.nojekyll` 已加入

沒有 build command、output directory 或環境變數。之後把 repo 匯入 Vercel（Framework preset: Other）即可直接靜態發佈，不需要改 code。

### 更新時要留意

- 影片是 `preload="metadata"`；完整版 28 MB、短版 12 MB，沒有自動播放。
- 2026-12-21 的 YouTube 政策：未經用戶明確批准，任何影片都不可公開、排程或改變 private 狀態。網站上的嵌入影片是本機 web 轉檔，不代表批准在 YouTube 發佈；如要發佈 YouTube 版本，必須另取批准。
- 新文字如果超出字體子集，會回退到系統中文字體。要維持一致，請重新跑 `scripts/build-fonts.py`（需要 Python 的 `fonttools` 和 `brotli`）。
- 所有新增圖片請跟 `CREDITS.md` 的 provenance 表，不要加入來源不明的圖片或生成圖。
- `prefers-reduced-motion` 會停用所有進場、歌詞和印章動畫；所有內容在沒有 JavaScript 時仍可讀，影片有原生 controls。

## 驗證

- 1440 × 900 與 390 × 844 的完整頁面、首屏與各 section 已截圖檢查。
- 320 / 360 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 px：`scrollWidth === innerWidth`，無橫向溢出。
- 選單開關／Escape／focus return、影片播放／版本切換／章節 seek、對比滑桿、六句歌詞切換／複製、分享 fallback、字幕 transcript 均已實測。
- axe-core（WCAG 2.0/2.1/2.2 AA + best practice）：0 violations；只有背景圖上的手動 contrast 項目列為 incomplete，已人工核對。
- Impeccable detector：0 個 marquee、0 個彩色 glow。7 個 `cramped-padding` 為 section wrapper heuristic（可見文字置於有內距的 `.wrap`／`.hero__copy`／`.site-header__inner`），另有刻意選用的暖紙色 `cream-palette` 警告。DESIGN.md 出現後另加 80 條 fluid font-size 及 1 條 `currentColor` 邊框的 design-system advisory；它們屬衍生響應式尺寸／工具誤報，並非 contrast、overflow 或 JS error。

完整素材來源見 [CREDITS.md](CREDITS.md)。
