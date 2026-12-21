# SEO Round 2 — 2026-12-21 晚

用戶批准做「1+2+3+4+5+6」之後的完成紀錄。  
Live：<https://tangtangtongtong.ai/> · 11 個 sitemap URL（2026-12-21 晚）

## 1. AI MV 製作完整指南（topic hub）

- 新增 `/blog/ai-mv-production-guide/`（order 0）：
  - 7 步流程：歌 → 分鏡 → 角色一致 → 鏡頭 previz → 生成／剪接 → 上網站 → 安全工具
  - 「由你的問題開始讀」對照表（連去 5 篇教學）
  - 實測數字表（片長、鏡頭數、4K／720p、upscale 方法）
  - 5 條 FAQ
- 全站文章 aside 新增「完整指南」卡，連去该文；blog index 首張卡、首頁 BLOG_LATEST 都會自動顯示它。
- 1500 字（builder wordCount）；`FAQPage` schema；`CollectionPage` 不是必須（BlogPosting 已足夠）。

## 2. 擴充兩篇較短的教學

| 文章 | 之前 | 之後 | 加了什麼 |
|---|---:|---:|---|
| `/blog/pixelate-sensitive-video/` | 497 字 | 1514 字 | 何時用打格、多 regions、原解像度、6 個常見錯誤、5 項檢查、名詞小抄、6 FAQ |
| `/blog/mv-to-web-720p/` | 724 字 | 1284 字 | 上線 checklist、ffprobe / Range 驗片 3 條命令、再縮細方法、名詞小抄、6 FAQ |

- 配合 2026-12-21 晚「全站無格」政策，兩篇文中過時的「打格安全母帶」字眼已改正：pixelate 改成「技術備忘，不再是現行政策」，mv-to-web 改成「由完成版 4K 母片直接轉檔（無格）」。
- Build 會自動把 frontmatter `faq:` 轉成可見 `<details>` block，並加入 `FAQPage` JSON-LD。

## 3. E-E-A-T / entity

- 新頁 `/about/`（AboutPage + BreadcrumbList）：「糖糖是誰」「這個網站有什麼」「糖糖教室內容怎樣來」「追蹤糖糖」。
- 每篇文章有作者 box（糖糖 TONG TONG、原創虛擬歌手）＋連去 /about/。
- 文章頭顯示「發佈 / 最後更新」；`dateModified` 與 `article:modified_time` 已有。
- `Person`：加 `jobTitle`、`knowsAbout`、`sameAs`（YouTube + Instagram）；`Organization.sameAs` 同樣。
- 首頁 about section、全站 footer、首頁 footer 都加了 `/about/` 和指南 link。
- Footer 加「AI MV 指南」；首頁 JSON-LD 的 Person/Organization 也因 `entityNodes()` 自動更新。

## 4. Lighthouse / Core Web Vitals（2026-12-21 晚）

- Live mobile Lighthouse（simulated throttling）：
  - **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100**
  - FCP 1.2 s · **LCP 1.7 s** · TBT 0 ms · **CLS 0** · Speed Index 1.5 s
- 第一次（未部署新的 font subset）是 Performance 88 / LCP 3.9 s，主要發現：
  - 20 個 font requests、約 1 MB 字體
  - GitHub Pages 的 600 s cache TTL
  - video poster 1600×900 在 369px 顯示（可省 72 KiB）
  - styles.css / content.css / fonts.css render-blocking
- 已做：新內容後重跑 `scripts/build-fonts.py`（加入 about 的字符；更新全部 WOFF2 subset 及 fonts.css）；之後 live 100。Lighthouse lab 分數每次有 variance（第一次 88 係 cold run）。
- 仍未做（non-blocking，不影響 score 100）：GitHub Pages cache TTL 600s（需要 Cloudflare proxy）、CSS minify 2 KiB、video poster 細一個 size、render-blocking 150ms。
- Field CWV：未有 CrUX field data（新站），GSC 頁面體驗也需要數據累積；PSI anonymous quota 429。

## 5. Data / monitoring

- **Search Console API 已啟用**：用 `eric3862010@gmail.com` 登入 Google Cloud project `ai-tong-lu-ren-yt`（= 622988481608），enable 了 `searchconsole.googleapis.com`（之前係 tangtangsweetsweet 帳戶冇 project 權限所以 403）。
- 新 `scripts/seo-gsc.mjs`：OAuth token 讀 workspace `.secrets/tangtang-gsc-token.json`（唔入 repo）；會自動 refresh token、拉 sitemap、Search Analytics query／page、逐 URL Inspection，寫 `seo/reports/gsc-latest.md/json`。
- 2026-12-21 20:50 第一次 API report：**8 / 11 indexed**；`/about/`、`/blog/ai-mv-production-guide/` 未收錄（new），`/blog/pixelate-sensitive-video/` = Discovered - currently not indexed。
- Sitemap 11 URL 已用 API 重提交（HTTP 204）；IndexNow 11 URL → HTTP 200 accepted。
- GSC Request indexing：`/about/` 成功；指南頁遇到 **「超過配額」**（單日 quota 用完），要明天再試。sitemap 已包括指南頁。
- **Cloudflare Web Analytics** 已裝（2026-12-21）：帳戶 eric3862010@gmail；site added（hostname tangtangtongtong.ai）；beacon token `4df8648fe273441eb523e0a14c7e2757`。全部 generated pages + 首頁都有 Cloudflare beacon script（`content-layout.mjs` `CLOUDFLARE_ANALYTICS`）。Cookieless page views + CWV data 等幾日會有。
- DSH 每週 SEO schedule prompt 已更新：加入 `node scripts/seo-gsc.mjs --report` 同 GSC indexed/query 報告。
- Bing Webmaster Tools：未連接（Bing 登入頁需要 Microsoft account，Chrome 冇 session；IndexNow 已覆蓋提交）。
- Query data 暫時 0 rows（新站；通常 1–7 日）。

## 6. Off-site

- GitHub repo `eric3862010-ai/tangtang` 的 homepage 由舊 GitHub Pages URL 改為 `https://tangtangtongtong.ai/`；description 更新為官方網站描述。
- 之前已做：YouTube 頻道簡介＋Studio 連結、IG bio 3 個可點 link（官網 / YouTube / Skool）、Skool pinned welcome post 3 條 link、Skool about 文字。
- 未做（需用戶或有帳號）：Bing WMT、其他 directory listings、IG post caption 加官網。
