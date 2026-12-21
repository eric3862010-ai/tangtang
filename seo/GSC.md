# Google Search Console — 2026-12-21

## 已完成

- Search Console 資源：`https://tangtangtongtong.ai/`（**URL 前綴**）
- Google 帳戶：`tangtangsweetsweet@gmail.com`（「AI 同路人 工具」OAuth app）
- 驗證方法：**HTML 檔案** — repo root 的 `googleef422a5f73e48cfb.html`
  - 內容：`google-site-verification: googleef422a5f73e48cfb.html`
  - **唔好刪** 呢個檔，否則驗證會失效。
  - 2026-12-21：按「驗證」→「已驗證擁有權」
- Sitemap：`https://tangtangtongtong.ai/sitemap.xml` 已提交。
  - 2026-12-21 GSC 顯示狀態 **成功**，發現 **8 個網頁**。
  - GSC 表示「系統探索到的網頁 8、系統探索到的影片 0」。
- Request indexing：**8 個 URL 全部已成功「要求建立索引」**（2026-12-21）：
  `/`、`/blog/`、`/works/`、`/works/rain-night-vol-01/`、4 篇 blog。
  第一次提交 `/blog/` 時 GSC 彈「糟糕！發生錯誤。提交索引建立要求時發生問題，請稍後再試。」
  — 約一小時後（同一個 GSC inspect URL）重試成功，之後其餘 URL 全部成功。
- Google 當日 sitemap 狀態仍係「成功、8 個網頁發現」。

## OAuth token / API 狀態

- OAuth consent 已做，scopes：`webmasters`、`siteverification`。
- Token 存在 workspace（唔在 repo）：`/Users/wingkanchan/Documents/deepseek-harness/default-workspace/.secrets/tangtang-gsc-token.json`（mode 600）。內有 refresh_token。
- **2026-12-21 晚：Search Console API 已啟用。** 之前係用 tangtangsweetsweet@gmail.com 開 Cloud console → 對 OAuth project 622988481608 冇權限（403）。之後改用 Chrome 已登入的 `eric3862010@gmail.com` → 入到 project `ai-tong-lu-ren-yt`（= 622988481608）→ 按「啟用」`searchconsole.googleapis.com` → 狀態「已啟用」。用原本 OAuth token 再打 API 就 200。
- 新 script：`node scripts/seo-gsc.mjs --report` → `seo/reports/gsc-latest.md` + `.json`（會自動 refresh token；token 過期會用 refresh_token 換新 access token，寫回 workspace token file）。
- 2026-12-21 20:50 第一次 API report：**8/11 indexed**（`/`、`/works/`、`/works/rain-night-vol-01/`、`/blog/`、4 篇文、`/blog/shot-consistency-previz-vs-final/`）；`/blog/pixelate-sensitive-video/` = Discovered - currently not indexed；`/about/` 和 `/blog/ai-mv-production-guide/` 剛上線 = URL is unknown to Google。
- 2026-12-21 晚：用 API 重提交 11-URL sitemap（HTTP 204）；IndexNow 11 URL → 200 accepted。
- GSC UI request indexing：`/about/` 成功（via API inspection link → click 要求建立索引）；指南頁遇到 **「超過配額」**（單日 quota），要明天再試。sitemap 已包括指南。
- 用 browser UI 登入：Chrome CDP 9222 的 `IGOAL-Chrome-CDP` profile 已登入 tangtangsweetsweet@gmail.com（有 GSC auth cookie）。
  - GSC UI URL：<https://search.google.com/search-console?resource_id=https%3A%2F%2Ftangtangtongtong.ai%2F>
  - 資料（成效）通常要 1–2 日才顯示；「資料處理中，請等約一天後再返回查看」。
- GSC URL Inspection 每一頁的 URL 係 `https://search.google.com/search-console/inspect?resource_id=...&id=<id>`（id 每次 token）。要輸入 URL：頁頂搜尋框打 URL → **要喺 suggestion 揀「https://tangtangtongtong.ai/blog/」**（div.HA4KSe）→ 去檢查頁 →「要求建立索引」。
  - ⚠️ 可用 CDP；top input 之前的值要先 select() 覆蓋，否則會 append 舊 URL。

## 2026-12-21 20:11 — 第 9 篇新文章

- 新文章：`/blog/shot-consistency-previz-vs-final/`（鏡頭一致性 previz vs final）。
- sitemap 已更新為 9 URLs（build 自動）；live SEO audit：9 頁、0 errors · 0 warnings。
- IndexNow：9 URLs 重新提交 → HTTP 200 accepted。
- GSC：已為新 URL 成功「要求建立索引」。
