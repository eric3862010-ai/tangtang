# 糖糖 TONG TONG — 個人網站

> 有些話，只在雨裡說。

糖糖的個人官網：以音樂影像《雨の街で》為中心，加上可持續更新的「糖糖教室」Blog 教學、原創作品庫、影像集與 RSS。主要係靜態 HTML、CSS、JavaScript；Blog／作品 HTML 由 Markdown 同 JSON 生成，冇 client framework、後端或第三方 CMS。

**上線網址：** <https://tangtangtongtong.ai/>

**GitHub repo：** <https://github.com/eric3862010-ai/tangtang>

## 網站內容

- **首頁／作品主視覺**：糖糖、雨夜近鏡、主標語與「看《雨の街で》」主行動。
- **一半是糖，一半是雨**：人物介紹與資料列（22 歲為角色設定）。
- **音樂影像**：《雨の街で》完成版（一鏡到底）3 分 58.87 秒；720p 約 37 MB＋75 秒 9:16 精華約 12 MB。由 00:26 起一鏡到底、8 章節跳轉、可選雙語 WebVTT 字幕軌、無聲文字版。`?watch=short#film` 可直接開短版。3:53.75 的 52 鏡初稿保留在 Blog 製作紀錄。
- **兩種光**：可拖動／鍵盤操作的雨夜 × 雨後天光對比。
- **歌詞**：38 句完整完成版歌詞（日文＋繁體中文，取自完成版 MV 雙語字幕軌）。上一句／下一句、隨機、複製這句；「全部歌詞」可選任一句及複製全文。
- **糖糖教室**：首頁最新教學 band（由 builder 自動更新），連去 Blog 教學。
- **Blog 教室**：5 篇首發教學、分類 filter、即時搜尋、推薦閱讀順序、每篇有目錄、code copy、上下篇。原始檔在 `content/blog/*.md`。
- **原創作品**：`works/` 有 4 件作品（音樂影像／9:16 精華／影像集／街場）。影像集 `works/rain-night-vol-01/` 有 6 張 MV 定格。作品類型可 filter。
- **打格版本流程**：敏感作品只以打格版本公開；`content/works.json` 支援 `censored: true` badge；`scripts/mosaic.py` 真正改像素。教學見 `blog/pixelate-sensitive-video/`。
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

1. 編輯 `content/blog/my-new-lesson.md`：frontmatter 要填 `title`、`slug`、`date`、`order`、`category`、`tags`、`cover`、`coverAlt`、`summary`；正文係 Markdown（支援 code block、table、task list、圖片）。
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
- `censored: true`：加「打格版」badge（**封面一定要係已打格版本**）。
- `youtubeUrl`：只有影片正式公開、並且用戶明確批准後才可加；builder 會自動加 YouTube link。
- `featured` 欄位目前不需要；第一項自動做 featured。

影像集頁由 `content/photo-series.json` 生成；相片欄位有 `src`、`alt`、`caption`、`width`、`height`。

改完作品後跑 `npm run build:content`。 `works/<slug>/` 的畫面如係新建，記得先 create 一個 generated HTML（或更新 builder）。最簡單係只更新現有 image gallery content。

## 敏感內容打格

公開網站只可以出現已打格版本。`scripts/mosaic.py` 會真正改掉像素，唔係 CSS／播放器 overlay：

> **2026-12-21 晚例外**：用戶明確話比較片「不要有格仔」，所以 `blog/shot-consistency-previz-vs-final/` 的 8 條 previz-vs-final 同 2 條 upscale 比較改用無格 4K 母片。主播放器、9:16 short 同 Works badge 仍然用 FFmpeg 烘焙 safe master。


```bash
# 影片：把 raw.mp4 某個範圍打格（x:y:w:h，原解像度像素）
python3 scripts/mosaic.py video \
  --input raw.mp4 --output safe.mp4 \
  --region 600:520:420:260 --block 24
  # 可加 --start 12 --end 28 只打某段時間；多個 --region 可以重複
  # --block 係每格 pixel size

# 圖片（Pillow）
python3 scripts/mosaic.py image \
  --input cover.jpg --output cover-safe.webp \
  --region 600:520:420:260 --block 24
```

流程：

1. 備份未打格母帶在私人儲存；**唔好** copy 去公開 repo、public 文件夾或 YouTube。
2. 用 `mosaic.py` 出 already-safe copy；檢查全片／全圖。
3. 更新 `content/works.json` 的 `cover`、`censored: true`；影片檔同封面用同一版本。
4. 如要放 YouTube：YouTube 版本本身都要先打格；影片仍然要等用戶明確批准先公開或排程。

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
  video/              720p full film 與 75 秒 9:16 short
  fonts/              chunked WOFF2＋ fonts.css ＋ OFL licences
  rainy-street-film-ja-zh.vtt
blog/                  GENERATED：index、5 篇文章、feed.xml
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
- 2026-12-21 新頁實測：home → `?watch=short#film` 正確切到 9:16、Blog filter/search/empty state、文章 code copy / copy link / TOC jump、works filter、mobile 選單、no-JS fallback（5 篇 cards 仍顯示，filter/search/menu toggle 隱藏）。
- axe-core 8 個 URL × desktop/mobile 共 16 次：0 violations。
- HTML Validate（all 8 pages, 非結構 style conventions off）：0 errors；所有 local links / asset anchors / feed / sitemap XML 檢查通過。
- Impeccable detector：新頁加咗較多 fluid sizes 同 class；請直接睇 `.impeccable/review/detector.json` raw output。詳細驗證記錄在 `.impeccable/review/verification.md`。

完整素材來源見 [CREDITS.md](CREDITS.md)。
