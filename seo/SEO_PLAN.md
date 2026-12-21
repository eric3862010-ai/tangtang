# SEO Plan — 糖糖 TONG TONG

日期：2026-12-21  
站點：<https://tangtangtongtong.ai/>  
相關：[seo/README.md](README.md)

## 1. Baseline（改動之前，live audit）

2026-12-21 用新寫嘅 `scripts/seo-audit.mjs --live` 跑第一次 baseline：

- **8 URLs**：`/`、`/works/`、`/works/rain-night-vol-01/`、`/blog/`、4 篇 blog。
- **1 error · 22 warnings**（error：`ImageGallery` 冇 `image`）。
- 已有：每頁 unique title / meta description、self canonical、HTML lang、1 個 H1、viewport、基本 OG/Twitter、`robots.txt` 有 Sitemap、Atom feed。
- 未夠：
  - 首頁完全冇 JSON-LD；blog/works schema 只係最低限度。
  - BlogPosting 冇 `mainEntityOfPage`、publisher 冇 url、冇 `wordCount`/`timeRequired`、冇 BreadcrumbList。
  - 冇 hreflang；文章 title 太長（display width 67–77，Google ~600px 截斷）。
  - sitemap 全部 URL 共用同一個 lastmod，沒有 image sitemap。
  - 冇 llms.txt；冇 IndexNow；冇 Google Search Console。
  - 好多 `<img>` 冇 width/height（CLS 風險）。
  - OG image width/height 永遠 1200×630，即使 cover 係 1600×900。
  - 冇 article published/modified meta；`og:image:alt` 永遠係「糖糖 TONG TONG」。

## 2. 今日已做的改動

### 2.1 全站 structured data（`scripts/seo-schema.mjs`）

每頁一個 JSON-LD `@graph`，用穩定 `@id` 串連：

- `WebSite`（`#website`）— 全站
- `Organization`（`#organization`）、`Person`（`#person`）— 同 YouTube 用 `sameAs`
- `WebPage` — 每頁不同 `#webpage`
- `/`：兩個 `VideoObject`（`#film-full` 3:59、`#film-short` 1:15）
- `/blog/`：`CollectionPage` + `Blog`（4 篇 `blogPost`）
- 文章：`BlogPosting`（headline、description、作者、publisher、datePublished、dateModified、image、keywords、articleSection、wordCount、timeRequired、isPartOf、mainEntityOfPage）+ `BreadcrumbList`
- `/works/`：`CollectionPage` + `ItemList`（4 個 CreativeWork）
- 影像集：`WebPage` + `BreadcrumbList` + `ImageGallery`（6 × ImageObject，contentUrl、caption、width、height）

### 2.2 Meta 同 markup

- 每頁：`robots`（`index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`）、`author`、`hreflang` `zh-Hant-HK` + `x-default`、`twitter:title`、`twitter:description`、`twitter:image:alt`。
- 文章：`article:published_time`、`article:modified_time`、`article:section`、`article:tag` ×N、`og:image:alt` = 真正 coverAlt、`og:image:width/height` 讀真實圖檔尺寸。
- 文章 `<title>` 唔再重複 brand suffix：`${title}｜糖糖教室`（之前係 `…｜糖糖教室｜糖糖 TONG TONG`）。
  - 新文章可以 frontmatter 加 `seoTitle:` 自訂更短嘅搜尋標題。
  - 改後 display width：rainy 62、same 59、mv-to-web 55、pixelate 54（之前 67–77）。
- Breadcrumb 視覺文字：文章最後一項改為文章標題；影像集最後一項改為系列標題（之前係 category／「影像集」），跟 BreadcrumbList JSON-LD 對齊。
- `scripts/build-content.mjs` 會自動為所有本地 `<img>` 補上 `width`/`height`（讀圖檔真實 dims）→ CLS。

### 2.3 Sitemap、llms.txt、robots

- `sitemap.xml`：8 URLs、每個 URL 有自己嘅 `lastmod`、加 `xmlns:image` + 27 個 `<image:image>`（部分有 caption）。移除過時嘅 changefreq/priority（Google 已忽略）。
- 新 `llms.txt`：網站摘要、頁面連結、文章連結、作品。
- `robots.txt`：allow 全部搜尋引擎；`Disallow: /seo/`；明確允許 GPTBot、OAI-SearchBot、ClaudeBot、PerplexityBot、Google-Extended；保留 Sitemap。

### 2.4 自動化工具

- `scripts/seo-audit.mjs`：0 dependency，本地 / live 都可以，約 600 行 check（title/description 長度、重複、canonical、h1、lang、robots、hreflang、OG/Twitter、JSON-LD validity + required fields、schema types、img alt、img width/height、orphan links、broken internal links、sitemap、robots、feed、llms、IndexNow key、live HTTP checks、soft-404、www redirect…）。
- `--report` 寫 `seo/reports/latest.md` + `latest.json`；`--snapshot` 會多寫日期 report 同 append `history.jsonl`。
- `--wait-for-deploy`：poll live sitemap 到同本地一樣才跑 live audit（GitHub Pages 約 1 分鐘）。
- `scripts/seo-indexnow.mjs`：讀 sitemap，向 `api.indexnow.org` 提交 8 個 URL；提交前會驗證 key file 已 live；更新 `seo/indexnow.json` + `seo/indexnow-log.json`。
- `npm run seo:postdeploy` = live audit（等 deploy）→ IndexNow。

### 2.5 驗證

- `npm run build:content`：成功，10 個 output 更新。
- `npm run check:content`：up to date。
- `node scripts/seo-audit.mjs`：**0 errors · 0 warnings**（本地，8 pages）。
- 上線後 `npm run seo:audit:live` 預期同樣 0/0；見最新 `seo/reports/latest.md`。

## 3. Keyword map（working hypotheses）

未接 Search Console，所以以下係基於 content 同常識嘅優先次序，唔係 keyword tool 數字。

| 頁面 | 主目標 | 次要 |
|---|---|---|
| `/` | 糖糖 TONG TONG、糖糖 虛擬歌手 | 糖糖 MV、糖糖 雨の街で |
| `/blog/rainy-street-mv-breakdown/` | 雨の街で MV 製作、AI MV 製作 | 分鏡、AI 音樂影像、一鏡到底 |
| `/blog/same-tangtang-character-consistency/` | AI 角色一致性 | 角色一致 教學、Soul ID |
| `/blog/mv-to-web-720p/` | 影片壓縮 網站、FFmpeg 720p | WebVTT、影片 faststart |
| `/blog/pixelate-sensitive-video/` | 影片打格、FFmpeg 打格 | 敏感畫面 打格、安全母帶 |
| `/works/` | 糖糖 作品、雨の街で 完整版 | 糖糖 影像集 |
| `/works/rain-night-vol-01/` | 糖糖 寫真、雨夜 影像集 | 糖糖 雨夜 |

## 4. 下一步（要人手／之後做）

1. **Google Search Console — 2026-12-21 已連接**：URL 前綴資源已用 `googleef422a5f73e48cfb.html` 驗證；`sitemap.xml` 提交成功（8 URLs discovered）；首頁已 request indexing。`/blog/` 提交時 GSC 彈「糟糕！發生錯誤」要遲啲再試；其餘 6 URL 等 sitemap 處理。詳見 [GSC.md](GSC.md)。
2. **Search Console API — 暫時 blocked**：OAuth token（webmasters + siteverification）有，但 API 未喺 OAuth project `622988481608` enable，account 又冇該 GCP project 權限（403）。要開新 GCP project／新 OAuth client 才可自動拉 query / pages / CTR / position。之後可加 weekly report。
3. **Bing Webmaster Tools**（可選）：IndexNow 已覆蓋；可加驗證看 Bing 的 query report。
4. **每週自動 audit**：已設 DSH scheduled task `schedule-50bdadeb-ad6c-412c-863a-d43fad4d7d99`（每週一 09:00 HKT，2026-12-28 起，新 session）跑 `seo-audit.mjs --live --report --snapshot`。等有 GitHub workflow scope（gh token 現在只有 gist/read:org/repo）就加 `.github/workflows/seo.yml`（push + 每週 schedule）；手動即時檢查用 `npm run seo:postdeploy`。
5. **Content / backlinks**：
   - 在 YouTube 頻道 About 的 links 加 `https://tangtangtongtong.ai/`（需用戶批准，因為會公開改頻道）。
   - IG bio 已經可能有 link；確認。
   - Skool about 已有 link。
6. **Search Console 有數據後**：用 queries 寫針對性文章（e.g.「AI MV 教學」、「AI 角色一致」）；內部連結已有 related posts，可再加 article → relevant works 的 CTA。
7. **PageSpeed / CWV**：未跑（PSI anonymous quota 429）。要 PSI API key 或 local Lighthouse；audit 已 static-check img dims、HTML size。可之後加 CrUX/GSC CWV report。
8. **Request indexing**: retry `/blog/` and request the 4 articles + works + gallery (GSC UI 有每日 quota).
