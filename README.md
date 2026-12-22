# 糖糖 TONG TONG — 個人網站

> 有些話，只在雨裡說。

糖糖的個人官網：以音樂影像《雨の街で》為中心，加上可持續更新的「糖糖教室」Blog 教學、原創作品庫、影像集與 RSS。主要係靜態 HTML、CSS、JavaScript；Blog／作品 HTML 由 Markdown 同 JSON 生成，冇 client framework、後端或第三方 CMS。

**上線網址：** <https://tangtangtongtong.ai/>

**GitHub repo：** <https://github.com/eric3862010-ai/tangtang>

## 網站內容

- **首頁／作品主視覺**：糖糖、雨夜近鏡、主標語與「看《雨の街で》」主行動。
- **一半是糖，一半是雨**：人物介紹與資料列（22 歲為角色設定）。
- **音樂影像**：《雨の街で》完成版（一鏡到底）3 分 58.87 秒；720p 約 36 MB＋9:16 完整版約 36 MB＋75 秒 9:16 精華約 10 MB。由 00:26 起一鏡到底、8 章節跳轉、可選雙語 WebVTT 字幕軌、無聲文字版。`?watch=vertical#film` 直接開 9:16 完整版，`?watch=short#film` 開 75 秒精華，`?watch=draft#film` 開 52 鏡初稿版。3:53.75 的 52 鏡初稿亦有 720p 完整版同「初稿 vs 完成版」全長對照（喺初稿製作教學）。
- **兩種光**：可拖動／鍵盤操作的雨夜 × 雨後天光對比。
- **歌詞**：44 段完成版歌詞（日文＋繁體中文，照完成版 MV 畫面字幕原文，含重複段）。上一句／下一句、隨機、複製這句；「全部歌詞」可選任一句及複製全文。
- **糖糖教室**：首頁最新教學 band（由 builder 自動更新），連去 Blog 教學。
- **8 段生成設定**：`blog/rainy-street-generation-prompts/` 公開完成版 8 段 prompt、start/end image、image/video/audio references 同 Higgsfield 設定；原檔在 `assets/references/rainy-street/`，可用 `generation-prompts.json` 下載。
- **Blog 教室**：11 篇首發教學、分類 filter、即時搜尋、推薦閱讀順序、每篇有目錄、code copy、上下篇。原始檔在 `content/blog/*.md`。
- **原創作品**：`works/` 有 6 件作品（《雨の街で》完成版／初稿／9:16 完整版／75 秒精華／影像集／街場）。影像集 `works/rain-night-vol-01/` 有 6 張 MV 定格。作品類型可 filter。
- **全站無格（2026-12-21 晚）**：主片、short、初稿、對照片及比較片全部用無格完成版母片；`content/works.json` 已無 `censored` 欄。舊 `blog/pixelate-sensitive-video/` 只係 FFmpeg 打格技術備忘，不再是現行政策。
- **官方頻道**：YouTube [@tangtang.tongtong](https://www.youtube.com/@tangtang.tongtong) 已連結。YouTube 影片仍然 private，全部未經明確批准不會公開／排程；網站冇連結任何 private 上載。
- **Instagram**：`@tangtang.tongtong` 已開；網站暫未加 link。

## 本機預覽

Node.js 20+。只係睇網站唔需要 install：

```bash
node scripts/serve.cjs
# http://127.0.0.1:4173
```

`scripts/serve.cjs` 支援 HTTP Range，所以影片跳幕可在本機正常運作。直接用 `python3 -m http.server` 都可以睇頁面，但該預設伺服器唔支援 Range，章節跳轉未必可以即時 seek。

如要改 Blog／作品並重新生成：

```bash
npm ci
npm run build:content
npm run check:content     # 若 committed 的 generated files 過時會 exit 1
node scripts/serve.cjs
```

## 不斷更新 Blog 教學

新增文章用 scaffold：

```bash
npm run new:post -- --title "文章標題" --slug my-new-lesson --category "AI MV"
```

1. 編輯 `content/blog/my-new-lesson.md`：frontmatter 要填 `title`、`slug`、`date`、`order`、`category`、`tags`、`cover`、`coverAlt`、`summary`，以及每篇必填的 **`topicCost`**（本篇主題成本）、**`topicCostDetail`**（credits/估算範圍）、**`topicCostTip`**（讀者最省錢做法，用「你」角度寫）；正文係 Markdown（支援 code block、table、task list、圖片）。
2. `slug` 要同檔名一樣，只可用小寫英文、數字、hyphen；`cover` 放 `assets/images/`。
3. `date` 決定新舊排序（新日期行先）；同日就用 `order` 細至大排。`order: 1` 會係同日最前。
4. 想寫草稿但未出街：加 `draft: true`，builder 會跳過。
5. 跑 `npm run build:content`，然後 `npm run check:content`。
6. 睇 diff（`blog/`、`blog/feed.xml`、`sitemap.xml`、以及 `index.html` 的 `BLOG_LATEST` 區塊會被更新），commit 同 push 去 `main`。GitHub Pages 會自動更新，約一分鐘。

Builder 會：

- 生成 `blog/index.html`、`blog/<slug>/index.html`；
- 生成 `blog/feed.xml`（Atom）同 `sitemap.xml`；
- 更新首頁 `<!-- BLOG_LATEST:START -->` / `<!-- BLOG_LATEST:END -->` 之間的最新 3 篇；
- 自動計閱讀時間、目錄 anchor、文章 schema（JSON-LD）同上一篇／下一篇。

**唔好直接改 `blog/`、`works/` 入面 generated HTML、`feed.xml` 或 sitemap**：改 `content/` 再 build，否則下一次 build 會覆蓋。 `index.html` 兩個 marker 之間都唔好手改。

## 更新原創作品

改 `content/works.json` 的 `items[]`；第一項係 featured 大卡，其餘三項係 grid 卡。每項要填：

`id`（唯一）、`type`（filter key）、`typeLabel`（顯示名稱）、`title`、`subtitle`、`year`、`duration`、`cover`（相對 root 的圖片）、`coverAlt`、`description`、`href`（相對 `works/` 的連結，例如 `../#film`、`../?watch=short#film`、`rain-night-vol-01/`）、`action`、`badge`。

可選：

- `coverClass: "work-cover--tall"`：9:16 封面用。
- ~~`censored: true`~~：2026-12-21 晚起全站無格，已移除。
- `youtubeUrl`：只有影片正式公開、並且用戶明確批准後才可加；builder 會自動加 YouTube link。
- `featured` 欄位目前不需要；第一項自動做 featured。

影像集頁由 `content/photo-series.json` 生成；相片欄位有 `src`、`alt`、`caption`、`width`、`height`。

改完作品後跑 `npm run build:content`。 `works/<slug>/` 的畫面如係新建，記得先 create 一個 generated HTML（或更新 builder）。最簡單係只更新現有 image gallery content。

## 影片版本（全站無格）

2026-12-21 晚，用戶最新指示：**「網站裡面全部影片不要格仔」**。全站公開影片都係由無格母片轉檔：

- `assets/video/rainy-street-film-720p.mp4` ← 完成版 4K 母片直接 1280×720（30fps）。
- `assets/video/rainy-street-short-720p.mp4` ← 4K 母片 2:40–3:55，中心 9:16 crop → 720×1280。
- `assets/video/rainy-street-vertical-720p.mp4` ← 用戶後期製作 9:16 完整版母版（2160×3840）→ 720×1280，3:58.87。
- `assets/video/rainy-street-draft-720p.mp4` ← 舊 52 鏡初稿 1080p（3:53.75）→ 720p（24fps）。
- `assets/video/rainy-street-draft-vs-final-1080p.mp4` ← 初稿 vs 完成版全長對照，用歌曲聲軌對齊（完成版 = 初稿 + 2.23 秒）。
- 所有 previz、upscale 比較片同樣用無格 4K 母片。

`content/works.json` 已移除 `censored` 欄同「打格版」badge；作品頁亦已改走舊「關於打格版本」文案。`scripts/mosaic.py` 同 `blog/pixelate-sensitive-video/` 只保留做舊技術備忘（文章開頭已註明不再是現行發佈政策）。

## 專案結構

```
index.html            首頁（含 BLOG_LATEST markers）
styles.css            主視覺系統、響應式、reduced-motion、no-JS
content.css           Blog／文章／作品／影像集嘅樣式
app.js                首頁選單、影片版本／章節、對比滑桿、歌詞、分享
content.js            Blog filter、搜尋、works filter、copy code/link、TOC highlight
content/
  blog/*.md           教學 source（frontmatter + Markdown）
  works.json          作品目錄 source
  photo-series.json   影像集 source
scripts/
  content-layout.mjs  共用 header/footer/page shell
  build-content.mjs   Markdown/JSON → blog/、works/、feed、sitemap、首頁最新教學
  new-post.mjs        npm run new:post
  serve.cjs           零依賴本機預覽（支援 Range）
  build-fonts.py      由 Google Fonts 下載文字子集 → assets/fonts/*.woff2 + fonts.css
  mosaic.py           圖片／影片真打格（ffmpeg / Pillow）
assets/
  images/             1200–1800px WebP 1x/2x srcset ＋ og-image.jpg
  video/              720p full film、9:16 完整版與 75 秒 9:16 short
  audio/              9 個《雨の街で》歌曲製作 demo（失敗／半成品／其他風格／PILOT／最終）
  fonts/              chunked WOFF2＋ fonts.css ＋ OFL licences
  rainy-street-film-ja-zh.vtt
blog/                  GENERATED：index、11 篇文章、feed.xml
works/                 GENERATED：index、影像集
PRODUCT.md / DESIGN.md Impeccable product truth & visual system
.impeccable/           surface brief、design sidecar、review captures
```

## 字體

`assets/fonts/fonts.css` 由 `scripts/build-fonts.py` 生成。因為文章變多，單一 Google Fonts `text=` 查詢會太長，所以 builder 會把字集分 chunk，逐個下載 fine-grained subset，再寫 `unicode-range` @font-face；browser 只會載入每頁真正用到的 chunk。

改完大量新文案後（特別係新中文字）：

```bash
pip install fonttools brotli
python3 scripts/build-fonts.py
npm run build:content
```

如只是加新文章而用字已存在，通常不用重跑；若不確定，跑一次最安全。Fonts 是 OFL，licence 在 `assets/fonts/licenses/`。

## 部署

GitHub Pages 由 `main` branch root serve（`.nojekyll` 已加）。冇 build command；generated HTML 已 commit，所以 push 即 deploy。要由零 build 則：`npm ci && npm run build:content`。

自訂網域係 **`https://tangtangtongtong.ai/`**（Cloudflare Registrar 註冊，GitHub Pages custom domain；repo root 有 `CNAME` file）。Cloudflare DNS：apex `A` 指 GitHub Pages 四個 IP、apex `AAAA` 指四個 IPv6；`www` 用 `CNAME` 指 `eric3862010-ai.github.io`。轉網域時要改 `scripts/content-layout.mjs` 的 `SITE.origin`、`index.html` 的 canonical／OG，然後 rebuild（會更新 sitemap、feed、JSON-LD）。

Vercel 未登入，但 repo 可以直接 import（Framework preset: Other）作靜態 deploy；唔需要環境變數或改 code。

生成新頁前記得：**唔好** commit 任何 private YouTube upload ID、token、未打格母帶或草稿教學。

## 自動化 SEO

`npm run build:content` 會同時生成 JSON-LD `@graph`（WebSite / Person / BlogPosting / BreadcrumbList / ImageGallery / VideoObject）、image sitemap、`llms.txt`、hreflang、OG/Twitter/article meta，並幫本地 `<img>` 補上 `width`/`height`。`npm run seo:audit` 做本地 SEO 檢查，`npm run seo:audit:live` 查 live，`npm run seo:postdeploy` 會等 GitHub Pages 上線後做 live audit 再提交 IndexNow。詳見 [seo/README.md](seo/README.md) 同 [seo/SEO_PLAN.md](seo/SEO_PLAN.md)。

## 驗證

- 首頁 1440×900 / 390×844；blog、文章、作品、影像集亦有 desktop + mobile 截圖。
- 320 / 360 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 px 無橫向 overflow（新頁最少檢 320 / 360 / 390 / 768 / 1024 / 1440）。
- 2026-12-21 新頁實測：home → `?watch=short#film` 正確切到 9:16、Blog filter/search/empty state、文章 code copy / copy link / TOC jump、works filter、mobile 選單、no-JS fallback（11 篇 cards 仍顯示，filter/search/menu toggle 隱藏）。
- axe-core 8 個 URL × desktop/mobile 共 16 次：0 violations。
- HTML Validate（all 8 pages, 非結構 style conventions off）：0 errors；所有 local links / asset anchors / feed / sitemap XML 檢查通過。
- Impeccable detector：新頁加咗較多 fluid sizes 同 class；請直接睇 `.impeccable/review/detector.json` raw output。詳細驗證記錄在 `.impeccable/review/verification.md`。

完整素材來源見 [CREDITS.md](CREDITS.md)。
