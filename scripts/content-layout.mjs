// Shared shell for generated pages (blog index, lessons, works, photo series).
// The homepage keeps its own hand-written header so its anchor links stay in-page.

export const SITE = {
  name: "糖糖 TONG TONG",
  origin: "https://tangtangtongtong.ai",
  channel: "https://www.youtube.com/@tangtang.tongtong",
  channelLabel: "@tangtang.tongtong",
  instagram: "https://www.instagram.com/tangtang.tongtong/",
  threads: "https://www.threads.com/@tangtang.tongtong",
  skool: "https://www.skool.com/tong-tong-lab-2945/about",
  description:
    "糖糖 TONG TONG 的個人網站：音樂影像、原創作品、糖糖教室 Blog 教學。",
};

// Cloudflare Web Analytics — cookieless page views + Core Web Vitals (set up 2026-12-21).
export const CLOUDFLARE_ANALYTICS =
  `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "4df8648fe273441eb523e0a14c7e2757"}'></script>`;

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function icon(name, className = "icon") {
  return `<svg class="${className}" aria-hidden="true"><use href="#${name}"></use></svg>`;
}

const sprite = `
    <svg class="svg-sprite" aria-hidden="true" focusable="false">
      <symbol id="i-play" viewBox="0 0 24 24">
        <path d="M8.2 5.2v13.6L19 12 8.2 5.2Z" fill="currentColor" />
      </symbol>
      <symbol id="i-arrow-up-right" viewBox="0 0 24 24">
        <path d="M7 17 17 7M8.5 7H17v8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </symbol>
      <symbol id="i-arrow-down" viewBox="0 0 24 24">
        <path d="M12 4.5v15M6.2 13.8 12 19.6l5.8-5.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </symbol>
      <symbol id="i-arrow-left" viewBox="0 0 24 24">
        <path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </symbol>
      <symbol id="i-arrow-right" viewBox="0 0 24 24">
        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </symbol>
      <symbol id="i-copy" viewBox="0 0 24 24">
        <rect x="8.5" y="8.5" width="10.5" height="11" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.7" />
        <path d="M15.5 8.5V6.6c0-.8-.6-1.4-1.4-1.4H6.6c-.8 0-1.4.6-1.4 1.4v8.1c0 .8.6 1.4 1.4 1.4h1.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
      </symbol>
      <symbol id="i-share" viewBox="0 0 24 24">
        <circle cx="17.5" cy="6" r="2.3" fill="none" stroke="currentColor" stroke-width="1.7" />
        <circle cx="6.5" cy="12" r="2.3" fill="none" stroke="currentColor" stroke-width="1.7" />
        <circle cx="17.5" cy="18" r="2.3" fill="none" stroke="currentColor" stroke-width="1.7" />
        <path d="m8.6 10.9 6.8-3.7M8.6 13.1l6.8 3.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
      </symbol>
      <symbol id="i-sparkle" viewBox="0 0 24 24">
        <path d="M12 2.8c.7 5.3 3.4 8 9.2 9.2-5.8 1.2-8.5 3.9-9.2 9.2-.7-5.3-3.4-8-9.2-9.2 5.8-1.2 8.5-3.9 9.2-9.2Z" fill="currentColor" />
        <path d="M19.3 16.4c.2 1.6 1 2.4 2.7 2.7-1.7.3-2.5 1.1-2.7 2.7-.2-1.6-1-2.4-2.7-2.7 1.7-.3 2.5-1.1 2.7-2.7Z" fill="currentColor" />
      </symbol>
    </svg>`;

function navLink(href, label, active, key, extra = "") {
  const current = active === key ? ' aria-current="page"' : "";
  return `<a${extra} href="${href}"${current}>${label}</a>`;
}

/**
 * @param {string} base relative path back to site root, e.g. "../" or "../../"
 * @param {"works"|"blog"|""} active
 */
export function header(base, active = "") {
  return `
    ${sprite}

    <header class="site-header" data-header>
      <div class="site-header__inner">
        <a class="brand" href="${base}" aria-label="糖糖 TONG TONG — 首頁">
          <span class="brand__name">糖糖</span>
          <span class="brand__latin">TONG TONG</span>
          <span class="brand__dot" aria-hidden="true"></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-toggle>
          <span data-menu-label>選單</span>
          <span class="menu-toggle__lines" aria-hidden="true"><i></i><i></i></span>
        </button>
        <nav class="site-nav" id="site-nav" aria-label="主要導覽">
          ${navLink(`${base}works/`, "作品", active, "works")}
          ${navLink(`${base}blog/`, "Blog 教室", active, "blog")}
          <a href="${base}#about">關於糖糖</a>
          <a href="${base}#film">音樂影像</a>
          <a class="site-nav__external" href="${SITE.channel}" target="_blank" rel="noopener noreferrer" aria-label="糖糖 TONG TONG 的 YouTube 頻道（另開新視窗）">YouTube ${icon("i-arrow-up-right")}</a>
          <a class="site-nav__external" href="${SITE.instagram}" target="_blank" rel="noopener noreferrer" aria-label="糖糖 TONG TONG 的 Instagram（另開新視窗）">Instagram ${icon("i-arrow-up-right")}</a>
          <a class="site-nav__external" href="${SITE.threads}" target="_blank" rel="noopener noreferrer" aria-label="糖糖 TONG TONG 的 Threads（另開新視窗）">Threads ${icon("i-arrow-up-right")}</a>
          <a class="site-nav__external" href="${SITE.skool}" target="_blank" rel="noopener noreferrer" aria-label="糖糖研究所 TONG TONG LAB 的 Skool 社群（另開新視窗）">Skool ${icon("i-arrow-up-right")}</a>
          <a class="nav-cta" href="${base}#film">看 MV ${icon("i-play")}</a>
        </nav>
      </div>
    </header>`;
}

export function footer(base = "") {
  return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="site-footer__top">
          <div class="site-footer__brand">
            <a class="site-footer__name" href="${base}" aria-label="糖糖 TONG TONG — 首頁">糖糖</a>
            <p>有些話，只在雨裡說。</p>
          </div>
          <nav class="site-footer__nav" aria-label="頁尾導覽">
            <a href="${base}#about">關於糖糖</a>
            <a href="${base}#film">音樂影像</a>
            <a href="${base}#worlds">兩種光</a>
            <a href="${base}#lyrics">歌詞</a>
            <a href="${base}#side-b">另一個她</a>
            <a href="${base}works/">作品</a>
            <a href="${base}blog/">Blog 教室</a>
            <a href="${base}blog/ai-mv-production-guide/">AI MV 指南</a>
            <a href="${base}about/">關於本站</a>
            <a href="${SITE.channel}" target="_blank" rel="noopener noreferrer">YouTube ${icon("i-arrow-up-right")}</a>
            <a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">Instagram ${icon("i-arrow-up-right")}</a>
            <a href="${SITE.threads}" target="_blank" rel="noopener noreferrer">Threads ${icon("i-arrow-up-right")}</a>
            <a href="${SITE.skool}" target="_blank" rel="noopener noreferrer">Skool ${icon("i-arrow-up-right")}</a>
            <a href="${base}blog/feed.xml">RSS</a>
          </nav>
        </div>
        <div class="site-footer__bottom">
          <p>© 2026 糖糖 TONG TONG</p>
          <p class="site-footer__note">A home for the songs that only make sense in the rain.</p>
          <a href="#top">回到頂部 ${icon("i-arrow-up-right")}</a>
        </div>
        <p class="site-footer__cost"><a href="${base}blog/site-production-costs/">製作成本公開：全站所有內容約 HK$4,400 →</a></p>
      </div>
    </footer>

    <div class="toast" role="status" aria-live="polite" aria-atomic="true" data-toast></div>`;
}

/**
 * Composes a complete HTML document for any generated page below the site root.
 */
export function page({
  title,
  fullTitle = "",
  description,
  base,
  canonicalPath,
  bodyClass = "",
  active = "",
  ogType = "website",
  ogImage = "assets/images/og-image.jpg",
  ogImageWidth = 1200,
  ogImageHeight = 630,
  ogImageAlt = "糖糖 TONG TONG",
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  extraHead = "",
  main,
}) {
  const pageTitle = fullTitle || (title.includes("TONG TONG") ? title : `${title}｜糖糖 TONG TONG`);
  const canonical = `${SITE.origin}/${canonicalPath.replace(/^\/+/, "")}`;
  const image = /^https?:/.test(ogImage) ? ogImage : `${SITE.origin}/${ogImage}`;
  return `<!doctype html>
<html lang="zh-Hant" class="no-js">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="generator" content="tangtang-content-builder" />
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="${escapeHtml(robots)}" />
    <meta name="author" content="糖糖 TONG TONG" />
    <meta name="theme-color" content="#0b1825" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <link rel="alternate" hreflang="zh-Hant-HK" href="${escapeHtml(canonical)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:site_name" content="糖糖 TONG TONG" />
    <meta property="og:locale" content="zh_HK" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta property="og:image:width" content="${ogImageWidth}" />
    <meta property="og:image:height" content="${ogImageHeight}" />
    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />
    <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml" />
    <link rel="alternate" type="application/atom+xml" title="糖糖教室 Atom Feed" href="${base}blog/feed.xml" />
    <link rel="stylesheet" href="${base}assets/fonts/fonts.css" />
    <link rel="stylesheet" href="${base}styles.css" />
    <link rel="stylesheet" href="${base}content.css" />
    <script>
      document.documentElement.classList.replace("no-js", "js");
    </script>
    <script src="${base}app.js" defer></script>
    <script src="${base}content.js" defer></script>
    ${extraHead}
  </head>
  <body id="top"${bodyClass ? ` class="${bodyClass}"` : ""}>
    <a class="skip-link" href="#main-content">跳至主要內容</a>
    ${header(base, active)}
    <main id="main-content">
${main}
    </main>
    ${footer(base)}
    <!-- Cloudflare Web Analytics -->
    ${CLOUDFLARE_ANALYTICS}
    <!-- End Cloudflare Web Analytics -->
  </body>
</html>
`;
}
