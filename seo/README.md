# 糖糖 TONG TONG — 自動化 SEO

站點：<https://tangtangtongtong.ai/>  
上次 baseline 審計：2026-12-21（8 URLs）

## 一句話

**每次 `npm run build:content` 都會自動生成 structured data、image sitemap、llms.txt 同 SEO meta；  
`npm run seo:audit` 會即時檢查全站；`npm run seo:postdeploy` 會等 GitHub Pages 上線後做 live audit 再提交 IndexNow。**

## 檔案

| 檔案 | 用途 |
|---|---|
| `scripts/seo-schema.mjs` | 全站 JSON-LD（WebSite、Organization、Person、Blog、BlogPosting、BreadcrumbList、ImageGallery、ItemList、2 × VideoObject） |
| `scripts/seo-audit.mjs` | 0 dependency SEO audit：local 或 `--live`；可寫 `seo/reports/latest.{md,json}` |
| `scripts/seo-indexnow.mjs` | 提交 sitemap URLs 去 IndexNow（Bing、Yandex、Seznam、Naver、Yep） |
| `scripts/image-size.mjs` | 讀 WebP / PNG / JPEG 尺寸，用來補 `width`/`height`（CLS）同 OG `og:image:width/height` |
| `seo/indexnow.json` | IndexNow key、keyLocation、last submission state |
| `seo/indexnow-log.json` | IndexNow 提交紀錄（最多 50 條） |
| `seo/reports/latest.md` | 最新一次 audit 嘅人類可讀報告 |
| `seo/reports/latest.json` | 同一份報告的 machine-readable 版本 |
| `seo/SEO_PLAN.md` | Baseline findings、已做改動、下一步 |
| `seo/GSC.md` | Google Search Console 驗證、sitemap、request indexing、OAuth 狀態紀錄 |

IndexNow key file 放在 repo root：`<key>.txt`（served at `https://tangtangtongtong.ai/<key>.txt`）。

## 指令

```bash
# 1. 改完 content → 生成頁面（同時生成 SEO 資料）
npm run build:content
npm run check:content

# 2. 本地 SEO 審計（讀 generated HTML，唔用網絡）
npm run seo:audit

# 3. 寫 report（會出 seo/reports/latest.md + latest.json）
npm run seo:audit:report

# 4. push 之後：等 deploy → live audit → IndexNow
npm run seo:postdeploy

# 個別跑
npm run seo:audit:live
npm run seo:indexnow
node scripts/seo-indexnow.mjs --dry-run
```

`seo:audit` 有 **error 會 exit 1**；warning 唔會 fail，但會列在 `seo/reports/latest.md`。  
`seo:audit` 預設係 local（讀 repo 內的 HTML）；`--live` 會用 HTTPS 逐頁抓 live 站。

### `--wait-for-deploy` 是甚麼

GitHub Pages 由 main push 到公開大約 1 分鐘。`seo:postdeploy` 會每 10 秒 fetch live `sitemap.xml`，直到佢同本地 byte-for-byte 一樣才開始 live audit。最多等 8 分鐘。

## 每次出新文的自動步驟

1. 在 `content/blog/<slug>.md` 寫好 frontmatter（`title`、`summary`、`coverAlt`、`category`、`tags`、`date`）。
   - 可以選填 `seoTitle`：想 Google title 短過 H1 時用（冇填就用 `${title}｜糖糖教室`）。
   - 可以選填 `updated: YYYY-MM-DD`：有實質更新才改；會入 `dateModified`、`article:modified_time`、feed、sitemap。
2. `npm run build:content` — 會自動更新：
   - 文章頁、blog index、feed
   - `sitemap.xml`（每個 URL 獨立 `lastmod` + image entries + captions）
   - `llms.txt`
   - 首頁 `<!-- BLOG_LATEST -->` 區塊
   - 全站 JSON-LD、canonical、hreflang、OG/Twitter、article meta
   - 所有本地 `<img>` 的 `width`/`height`（如果作者冇寫）
3. `npm run seo:audit` → 應該 0 errors；有空再睇 `seo/reports/latest.md`。
4. commit + push main。
5. `npm run seo:postdeploy` → 等 deploy、live audit、IndexNow 提交（會寫入 `seo/indexnow.json`、`seo/indexnow-log.json`、`seo/reports/latest.*`）。
6. commit 返 SEO state（`seo/indexnow.json`、`seo/indexnow-log.json`、`seo/reports/` 有變就 commit）。

## 全站 SEO 規格（build 會自動做）

- **Title**：每頁唯一；`blog` 文章 title 長度目標由 `seoTitle` 控制；audit 用 display width（CJK 當 2）衡量，≤ 62 為 pass。
- **Meta description**：每頁唯一；60–190 display width 為 ideal（audit 會 warn 太短太長）。
- **Canonical**：每頁 self-referencing absolute URL（`https://tangtangtongtong.ai/...`）。
- **hreflang**：`zh-Hant-HK` 與 `x-default`，每頁指向自己。
- **Open Graph / Twitter**：title、description、image、image:alt、image width/height（真實圖片尺寸）、twitter:title/description/image:image_alt。
- **JSON-LD `@graph`**：所有頁面都有 WebSite + Organization + Person + WebPage；`@id` 用 stable fragment（`#website`、`#person`、`#organization`、`#webpage`、`#article`、`#breadcrumb`）。
  - `/`：+ 兩個 VideoObject（完整版 3:59、75 秒精華 1:15）
  - `/blog/`：+ Blog（blogPost list）＋ CollectionPage
  - `/blog/<slug>/`：+ BlogPosting（author、publisher、datePublished、dateModified、wordCount、timeRequired、image、keywords、articleSection）＋ BreadcrumbList（首頁 → Blog 教室 → 文章）
  - `/works/`：+ CollectionPage ＋ ItemList（4 個 CreativeWork）
  - `/works/rain-night-vol-01/`：+ ImageGallery（6 張 ImageObject）、BreadcrumbList
- **Sitemap**：8 URLs；每 URL 有自己 `lastmod`；`xmlns:image` extension；27 個 image entries（有 caption 的用 alt）。
- **Image dimensions**：build 時用 `imageSize()` 為缺少 dims 的 local img 補 width/height。
- **`llms.txt`**：AI search 用嘅網站摘要。
- **`robots.txt`**：允許搜尋引擎同 AI search bot，Disallow `/seo/`（report 不應被 index）。
- **IndexNow**：key file 在 root；`seo:indexnow` POST 全部 sitemap URL。
- **Feed**：Atom feed 已有，Podcast 以外一般搜尋引擎唔直接受，但 RSS discovery 仍保留。

## Google Search Console（已連接 · 2026-12-21）

- 資源：`https://tangtangtongtong.ai/`（URL 前綴，Google 帳戶 `tangtangsweetsweet@gmail.com`）
- 驗證：HTML file `googleef422a5f73e48cfb.html` 放在 repo root（**唔好刪**）
- Sitemap：已提交 `https://tangtangtongtong.ai/sitemap.xml`；GSC 狀態 **成功**，**8 個 URL** 已發現（2026-12-21）
- Request indexing：**8 個 URL 全部已成功「要求建立索引」**（`/blog/` 第一次 transient error，一小時後重試成功）
- 詳細紀錄（連 OAuth/API 狀態）：[GSC.md](GSC.md)

### Search Console API 暫時用不到

OAuth token（`webmasters` + `siteverification` scopes）已存 workspace `.secrets/tangtang-gsc-token.json`（唔喺 repo），但 Search Console API 未喺 OAuth project `622988481608` 啟用，而呢個 Google account 對該 project 冇存取權。要自動拉 query／CTR 報告，要開新 GCP project enable API + 新 OAuth client（要人手），或者等 project owner 開權限。暫時經 <https://search.google.com/search-console> UI 看。

## 自動化排程（現況）

- **DSH scheduled task** `schedule-50bdadeb-ad6c-412c-863a-d43fad4d7d99` — 每週一 09:00 HKT（2026-12-28 起）開新 session 做 `node scripts/seo-audit.mjs --live --report --snapshot`；有 error 才做最小修正，否則只報告。可用 `schedule_list` 查／改。
- 目前 repo 未有 GitHub Actions workflow（新增 `.github/workflows/*.yml` 需要 `gh` token 的 `workflow` scope，現有 token 只有 `gist, read:org, repo`）。
- 若之後取得 workflow scope，可以加 `seo-audit.yml`：`on: push` + `schedule` 每週一 09:00 HKT → `node scripts/seo-audit.mjs --live --report`，artifact/上載 report。
- 未取得 scope 前，用 DSH scheduled task（每週 SEO 檢查）或手動 `npm run seo:postdeploy`。
- 每次 push 後，最緊要跑一次 `npm run seo:postdeploy`（等 deploy → live audit → IndexNow）。
