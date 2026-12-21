#!/usr/bin/env node
/**
 * Build the Markdown-driven classroom and the works catalogue.
 *
 *   npm run build:content
 *   npm run check:content     # fail if committed generated pages are stale
 *
 * Source of truth:
 *   content/blog/*.md           lessons / tutorials (YAML frontmatter + Markdown)
 *   content/works.json          original works catalogue
 *   content/photo-series.json   the first photo essay page
 *
 * Generated output (commit these after each content edit):
 *   blog/index.html, blog/<slug>/index.html, blog/feed.xml
 *   works/index.html, works/<photo-slug>/index.html, sitemap.xml
 *   latest-lesson block inside index.html between the BLOG_LATEST markers
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import YAML from "yaml";
import { SITE, page, escapeHtml, icon } from "./content-layout.mjs";
import { imageSize } from "./image-size.mjs";
import {
  blogNode,
  blogPostingNode,
  breadcrumbNode,
  entityNodes,
  faqPageNode,
  graph,
  homeGraph,
  IDENTITY,
  imageGalleryNode,
  webPageNode,
  worksItemListNode,
} from "./seo-schema.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BLOG_DIR = path.join(ROOT, "content", "blog");
const WORKS_SRC = path.join(ROOT, "content", "works.json");
const PHOTO_SRC = path.join(ROOT, "content", "photo-series.json");
const HOME_LATEST_START = "<!-- BLOG_LATEST:START -->";
const HOME_LATEST_END = "<!-- BLOG_LATEST:END -->";
const HOME_SEO_START = "<!-- SEO_STRUCTURED_DATA:START -->";
const HOME_SEO_END = "<!-- SEO_STRUCTURED_DATA:END -->";
const CHECK_ONLY = process.argv.includes("--check");

const outputs = new Map();

function fail(message) {
  throw new Error(message);
}

function requireString(value, label) {
  if (typeof value !== "string" || !value.trim()) fail(`${label} must be a non-empty string`);
  return value.trim();
}

function localExists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function dateLabel(isoDate) {
  return isoDate.replaceAll("-", ".");
}

function dateTime(isoDate) {
  return `${isoDate}T00:00:00+08:00`;
}

function readingMinutes(markdown) {
  const codeLines = (markdown.match(/```[\s\S]*?```/g) || []).reduce(
    (total, block) => total + Math.max(0, block.split("\n").length - 2),
    0
  );
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
  const cjk = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (plain.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(2, Math.round(cjk / 280 + words / 180 + codeLines / 30));
}

function countWords(markdown) {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, " ");
  const cjk = (plain.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const words = (plain.match(/[A-Za-z0-9]+/g) || []).length;
  return cjk + words;
}

function splitFrontmatter(raw, filename) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) fail(`${filename}: missing YAML frontmatter (--- ... ---)`);
  let data;
  try {
    data = YAML.parse(match[1]);
  } catch (error) {
    fail(`${filename}: invalid frontmatter — ${error.message}`);
  }
  return { data: data || {}, body: match[2] };
}

function loadPosts() {
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();
  const seenSlugs = new Set();
  const posts = [];

  for (const filename of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
    const { data, body } = splitFrontmatter(raw, filename);
    if (data.draft === true) continue;

    const slug = requireString(data.slug || filename.replace(/\.md$/, ""), `${filename}: slug`);
    if (!/^[a-z0-9-]+$/.test(slug)) fail(`${filename}: slug must be lowercase letters, digits and hyphens`);
    if (seenSlugs.has(slug)) fail(`${filename}: duplicate slug "${slug}"`);
    seenSlugs.add(slug);
    if (slug !== filename.replace(/\.md$/, "")) fail(`${filename}: slug must match the filename`);

    const title = requireString(data.title, `${filename}: title`);
    const summary = requireString(data.summary, `${filename}: summary`);
    const category = requireString(data.category, `${filename}: category`);
    const date = requireString(data.date, `${filename}: date`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
      fail(`${filename}: date must be YYYY-MM-DD`);
    }
    const cover = requireString(data.cover, `${filename}: cover`);
    if (!localExists(cover)) fail(`${filename}: cover not found — ${cover}`);
    const coverAlt = requireString(data.coverAlt, `${filename}: coverAlt`);
    const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
    if (data.updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.updated))) {
      fail(`${filename}: updated must be YYYY-MM-DD`);
    }
    const faq = Array.isArray(data.faq)
      ? data.faq.map((entry, index) => ({
          q: requireString(entry?.q, `${filename}: faq[${index}].q`),
          a: requireString(entry?.a, `${filename}: faq[${index}].a`),
        }))
      : [];
    const topicCost = requireString(data.topicCost, `${filename}: topicCost`);
    const topicCostDetail = requireString(data.topicCostDetail, `${filename}: topicCostDetail`);
    const topicCostTip = requireString(data.topicCostTip, `${filename}: topicCostTip`);

    const rendered = renderMarkdown(body);
    posts.push({
      slug,
      title,
      summary,
      category,
      date,
      dateLabel: dateLabel(date),
      updated: data.updated ? String(data.updated) : date,
      order: Number.isFinite(Number(data.order)) ? Number(data.order) : 9999,
      tags,
      faq,
      topicCost,
      topicCostDetail,
      topicCostTip,
      cover,
      coverAlt,
      body,
      html: rendered.html,
      toc: rendered.toc,
      reading: readingMinutes(body),
      wordCount: countWords(body + faq.map((entry) => `${entry.q} ${entry.a}`).join(" ")),
      seoTitle: data.seoTitle ? String(data.seoTitle).trim() : "",
      search: [title, summary, category, ...tags].join(" ").toLowerCase(),
    });
  }

  posts.sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order || a.title.localeCompare(b.title));
  if (!posts.length) fail("No blog posts found in content/blog");
  return posts;
}

function renderMarkdown(markdown) {
  const source = marked.parse(markdown, { gfm: true, breaks: false });
  if (typeof source !== "string") fail("Marked returned a non-string result");
  let html = source;
  const toc = [];
  let counter = 0;

  html = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, level, attrs, inner) => {
    counter += 1;
    const id = `sec-${counter}`;
    const text = inner.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    toc.push({ level: Number(level), id, text });
    return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
  });

  html = html.replace(/<pre><code(?: class="language-([^"]+)")?>([\s\S]*?)<\/code><\/pre>/g, (_, lang, code) => {
    const language = escapeHtml((lang || "code").toLowerCase());
    return `<div class="code-block"><div class="code-block__bar"><span>${language}</span><button class="code-copy" type="button" data-copy-code aria-label="複製這段程式碼">複製 ${icon("i-copy")}</button></div><pre tabindex="0"><code>${code}</code></pre></div>`;
  });

  let tableIndex = 0;
  html = html.replace(
    /<table>[\s\S]*?<\/table>/g,
    (table) => {
      tableIndex += 1;
      return `<section class="prose-table" aria-label="資料表 ${tableIndex}" tabindex="0">${table}</section>`;
    }
  );
  html = html.replace(
    /<(th|td) align="(left|center|right)">/g,
    '<$1 class="align-$2">'
  );
  html = html.replace(/ disabled=""/g, " disabled");
  html = html.replace(
    /<li>(\s*<input[^>]*type="checkbox"[^>]*>)([\s\S]*?)<\/li>/g,
    (_, input, rest) => {
      const label = rest
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 120);
      const labelled = input.includes("aria-label=")
        ? input
        : input.replace(
            "<input",
            `<input aria-label="${escapeHtml(label || "檢查項目")}"`
          );
      return `<li>${labelled}${rest}</li>`;
    }
  );
  html = html.replace(/<img\b(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
  html = html.replace(
    /<a href="(https?:\/\/[^"]+)"(?![^>]*\btarget=)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"'
  );
  return { html, toc };
}

function categoriesOf(posts) {
  return [...new Set(posts.map((post) => post.category))];
}

function tagsHtml(tags) {
  return tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
}

function titleHtml(title) {
  // Keep a Japanese work title inside 《…》 together when a heading wraps.
  return escapeHtml(title).replace(
    /《([^《》]{1,24})》/g,
    '<span class="nowrap">《$1》</span>'
  );
}

function tocHtml(toc) {
  return `<ol class="toc-list">${toc
    .map(
      (item) =>
        `<li class="toc-level-${item.level}"><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`
    )
    .join("")}</ol>`;
}

function absolute(pathname) {
  return `${SITE.origin}/${pathname.replace(/^\/+/, "")}`;
}

function postCard(post, index, base) {
  const href = `./${post.slug}/`;
  return `<article class="post-card${index === 0 ? " post-card--lead" : ""}" data-post-card data-category="${escapeHtml(post.category)}" data-search="${escapeHtml(post.search)}">
  <a class="post-card__media" href="${href}" tabindex="-1" aria-hidden="true">
    <img src="${base}${post.cover}" alt="" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" />
  </a>
  <div class="post-card__body">
    <div class="post-card__meta">
      <span class="tag tag--category">${escapeHtml(post.category)}</span>
      <time datetime="${post.date}">${post.dateLabel}</time>
      <span>約 ${post.reading} 分鐘</span>
      <span class="post-card__cost">本篇成本 ${escapeHtml(post.topicCost)}</span>
    </div>
    <h2 class="post-card__title"><a href="${href}">${titleHtml(post.title)}</a></h2>
    <p class="post-card__summary">${escapeHtml(post.summary)}</p>
    <span class="post-card__more" aria-hidden="true">讀這篇 ${icon("i-arrow-right")}</span>
  </div>
</article>`;
}

function buildBlogIndex(posts) {
  const base = "../";
  const categories = categoriesOf(posts);
  const cards = posts.map((post, index) => postCard(post, index, base)).join("\n");
  const readingOrder = [...posts].sort((a, b) => a.order - b.order);
  const latestDate = posts[0].dateLabel;

  const main = `
      <section class="classroom-hero">
        <div class="wrap classroom-hero__inner">
          <div class="classroom-hero__copy">
            <h1>糖糖教室：<br />把魔法拆開來看。</h1>
            <p class="classroom-hero__lede">
              這裡是糖糖的公開筆記：AI 音樂影像、角色養成、聲音與網站製作。每一篇都把做法、參數和踩過的坑寫下來，讓你也可以試一次。
            </p>
          </div>
          <aside class="classroom-hero__note" aria-label="教室說明">
            <p class="classroom-hero__note-title">持續更新中</p>
            <p>由第一部 MV 到街場短片，作品做到邊，筆記就寫到邊。</p>
            <p class="classroom-hero__meta">${posts.length} 篇教學 · 更新於 ${latestDate} · <a href="feed.xml">RSS</a></p>
          </aside>
        </div>
      </section>

      <section class="classroom-index" aria-labelledby="classroom-list-title">
        <div class="wrap classroom-layout">
          <div class="classroom-main">
            <h2 class="visually-hidden" id="classroom-list-title">所有教學文章</h2>
            <div class="classroom-controls" data-blog-controls>
              <div class="filter-row" role="group" aria-label="按分類篩選文章">
                <button class="filter-btn is-active" type="button" data-filter="all" aria-pressed="true">全部</button>
                ${categories
                  .map(
                    (category) =>
                      `<button class="filter-btn" type="button" data-filter="${escapeHtml(category)}" aria-pressed="false">${escapeHtml(category)}</button>`
                  )
                  .join("\n                ")}
              </div>
              <p class="result-count" aria-live="polite"><span data-blog-count>${posts.length}</span> 篇教學</p>
            </div>

            <div class="post-list" data-post-list>
              ${cards}
            </div>
            <p class="post-empty" data-post-empty hidden>
              找不到符合的文章。試下縮短關鍵字，或者揀返「全部」。<br />
              <a class="text-link" href="./">清除搜尋</a>
            </p>
          </div>

          <aside class="classroom-side" aria-label="教學側欄">
            <form class="classroom-search" role="search" data-search-form>
              <label for="classroom-search">搜尋教學</label>
              <div class="classroom-search__row">
                <input id="classroom-search" name="q" type="search" placeholder="例如：角色、FFmpeg…" autocomplete="off" data-blog-search />
                <button type="submit" class="classroom-search__submit">搜尋</button>
              </div>
            </form>

            <nav class="classroom-side__block" aria-label="推薦閱讀順序">
              <h2>第一次來？</h2>
              <ol class="reading-order">
                ${readingOrder
                  .map(
                    (post) =>
                      `<li><a href="./${post.slug}/"><span>${escapeHtml(post.category)}</span>${titleHtml(post.title)}</a></li>`
                  )
                  .join("\n                ")}
              </ol>
            </nav>

            <div class="classroom-side__block classroom-side__promo">
              <h2>原創作品</h2>
              <p>看完製作筆記，去看糖糖唱過的、被拍下的。</p>
              <a class="text-link" href="../works/">看原創作品 ${icon("i-arrow-right")}</a>
            </div>

            <div class="classroom-side__block classroom-side__promo">
              <h2>YouTube</h2>
              <p>糖糖 TONG TONG 的官方頻道。</p>
              <a class="text-link" href="${SITE.channel}" target="_blank" rel="noopener noreferrer">@tangtang.tongtong ${icon("i-arrow-up-right")}</a>
            </div>
          </aside>
        </div>
      </section>`;

  const blogTitle = "Blog 教室｜糖糖教室：把魔法拆開來看";
  const blogDescription =
    "糖糖教室：AI 音樂影像、角色一致性、聲音、網站製作與敏感畫面打格的實戰筆記，持續更新。";
  const jsonLd = graph([
    ...entityNodes(),
    webPageNode({
      url: absolute("blog/"),
      name: blogTitle,
      description: blogDescription,
      pageType: "CollectionPage",
      image: absolute("assets/images/og-image.jpg"),
      breadcrumb: false,
    }),
    blogNode(posts),
  ]);

  return page({
    title: blogTitle,
    fullTitle: blogTitle,
    description: blogDescription,
    base,
    canonicalPath: "blog/",
    active: "blog",
    ogImageAlt: "糖糖教室：把魔法拆開來看。",
    extraHead: jsonLd,
    main,
  });
}

function buildArticle(post, index, posts) {
  const base = "../../";
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const related = posts.filter((entry) => entry.slug !== post.slug).slice(0, 3);
  const canonical = absolute(`blog/${post.slug}/`);

  const pager = `<nav class="lesson-pager" aria-label="文章導覽">
        ${
          newer
            ? `<a class="lesson-pager__link" href="../${newer.slug}/"><span>上一篇</span><strong>${titleHtml(newer.title)}</strong></a>`
            : `<span class="lesson-pager__spacer" aria-hidden="true"></span>`
        }
        ${
          older
            ? `<a class="lesson-pager__link lesson-pager__link--next" href="../${older.slug}/"><span>下一篇</span><strong>${titleHtml(older.title)}</strong></a>`
            : `<span class="lesson-pager__spacer" aria-hidden="true"></span>`
        }
      </nav>`;

  const main = `
      <article class="lesson">
        <header class="lesson-hero">
          <div class="wrap lesson-hero__inner">
            <nav class="breadcrumb" aria-label="麵包屑">
              <a href="../../">首頁</a><span aria-hidden="true">/</span><a href="../">Blog 教室</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(post.title)}</span>
            </nav>
            <div class="lesson-hero__meta">
              <span class="tag tag--category">${escapeHtml(post.category)}</span>
              <span>發佈 <time datetime="${post.date}">${post.dateLabel}</time></span>
              <span>最後更新 <time datetime="${post.updated}">${dateLabel(post.updated)}</time></span>
              <span>約 ${post.reading} 分鐘</span>
            </div>
            <h1>${titleHtml(post.title)}</h1>
            <p class="lesson-hero__summary">${escapeHtml(post.summary)}</p>
            <div class="lesson-cost">
              <div class="lesson-cost__main">
                <span class="lesson-cost__label">本篇主題成本 <a href="../site-production-costs/">成本點計 →</a></span>
                <strong class="lesson-cost__amount">${escapeHtml(post.topicCost)}</strong>
                <span class="lesson-cost__detail">${escapeHtml(post.topicCostDetail)}</span>
              </div>
              <p class="lesson-cost__tip"><span class="lesson-cost__tip-label">最省錢做法</span>${escapeHtml(post.topicCostTip)}</p>
            </div>
            <p class="lesson-hero__byline">文／糖糖 TONG TONG · 糖糖教室</p>
          </div>
        </header>

        <div class="wrap lesson-layout">
          <div class="lesson-body">
            <figure class="lesson-cover">
              <img src="${base}${post.cover}" alt="${escapeHtml(post.coverAlt)}" decoding="async" fetchpriority="high" />
            </figure>

            <details class="lesson-toc-inline">
              <summary>本文目錄 <span aria-hidden="true">＋</span></summary>
              <nav aria-label="文章目錄（流動版）">${tocHtml(post.toc)}</nav>
            </details>

            <div class="prose" data-prose>
              ${post.html}
            </div>

            ${
              post.faq.length
                ? `<section class="lesson-faq" aria-labelledby="lesson-faq-title">
              <h2 id="lesson-faq-title">常見問題</h2>
              ${post.faq
                .map(
                  (entry) =>
                    `<details class="lesson-faq__item"><summary>${escapeHtml(entry.q)}</summary><p>${escapeHtml(entry.a)}</p></details>`
                )
                .join("\n              ")}
            </section>`
                : ""
            }

            <footer class="lesson-foot">
              <div class="lesson-foot__tags" role="group" aria-label="文章標籤">${tagsHtml(post.tags)}</div>
              <button class="copy-link" type="button" data-copy-link>複製文章連結 ${icon("i-copy")}</button>
            </footer>

            <aside class="lesson-author" aria-label="關於作者">
              <p class="lesson-author__label">關於作者</p>
              <p><strong>糖糖 TONG TONG</strong> — 原創虛擬歌手，以日文歌唱，用廣東話說日常。這裡記錄《雨の街で》的製作過程與 AI 創作筆記。</p>
              <a class="text-link" href="../../about/">關於糖糖與這個網站 ${icon("i-arrow-right")}</a>
            </aside>

            ${pager}
          </div>

          <aside class="lesson-aside" aria-label="文章目錄與延伸閱讀">
            <div class="lesson-aside__sticky">
              <nav class="lesson-toc" aria-label="本文目錄">
                <h2>本文目錄</h2>
                ${tocHtml(post.toc)}
              </nav>
              <nav class="lesson-more" aria-label="更多教學">
                <h2>更多教學</h2>
                <ul>
                  ${related
                    .map(
                      (entry) =>
                        `<li><a href="../${entry.slug}/"><span>${escapeHtml(entry.category)}</span>${titleHtml(entry.title)}</a></li>`
                    )
                    .join("\n                  ")}
                </ul>
              </nav>
              <div class="lesson-aside__card">
                <h2>原創作品</h2>
                <p>去看糖糖的音樂影像、影像集與街場故事。</p>
                <a class="text-link" href="../../works/">看作品 ${icon("i-arrow-right")}</a>
              </div>
              ${
                post.slug === "ai-mv-production-guide"
                  ? ""
                  : `<div class="lesson-aside__card">
                <h2>完整指南</h2>
                <p>由歌到一鏡到底，將 5 篇教學串成一個流程。</p>
                <a class="text-link" href="../ai-mv-production-guide/">AI MV 製作完整指南 ${icon("i-arrow-right")}</a>
              </div>`
              }
            </div>
          </aside>
        </div>
      </article>`;

  const coverSize = imageSize(path.join(ROOT, post.cover)) || { width: 1200, height: 630 };
  const articleTitle = post.seoTitle || `${post.title}｜糖糖教室`;
  const articleMeta = `<meta property="article:published_time" content="${post.date}T00:00:00+08:00" />
    <meta property="article:modified_time" content="${post.updated || post.date}T00:00:00+08:00" />
    <meta property="article:section" content="${escapeHtml(post.category)}" />
    ${post.tags.map((tag) => `<meta property="article:tag" content="${escapeHtml(tag)}" />`).join("\n    ")}`;
  const jsonLd = graph([
    ...entityNodes(),
    webPageNode({
      url: canonical,
      name: post.title,
      description: post.summary,
      image: absolute(post.cover),
    }),
    breadcrumbNode(canonical, [
      { name: "首頁", url: `${SITE.origin}/` },
      { name: "Blog 教室", url: absolute("blog/") },
      { name: post.title, url: canonical },
    ]),
    blogPostingNode(post),
    ...(post.faq.length ? [faqPageNode(canonical, post.faq)] : []),
  ]);

  return page({
    title: post.title,
    fullTitle: articleTitle,
    description: post.summary,
    base,
    canonicalPath: `blog/${post.slug}/`,
    active: "blog",
    ogType: "article",
    ogImage: post.cover,
    ogImageWidth: coverSize.width,
    ogImageHeight: coverSize.height,
    ogImageAlt: post.coverAlt,
    extraHead: `${jsonLd}\n    ${articleMeta}`,
    main,
  });
}

function loadWorks() {
  const data = JSON.parse(fs.readFileSync(WORKS_SRC, "utf8"));
  if (!Array.isArray(data.items) || !data.items.length) fail("content/works.json needs items[]");
  const seen = new Set();
  for (const [index, item] of data.items.entries()) {
    for (const field of ["id", "type", "typeLabel", "title", "subtitle", "year", "duration", "cover", "coverAlt", "description", "href", "action", "badge"]) {
      requireString(item[field], `works[${index}].${field}`);
    }
    if (seen.has(item.id)) fail(`works.json: duplicate id ${item.id}`);
    seen.add(item.id);
    if (!localExists(item.cover)) fail(`works.json: cover not found — ${item.cover}`);
  }
  return data.items;
}

function youtubeLink(item, label = "YouTube") {
  if (!item.youtubeUrl) return "";
  return `<a class="work-card__yt" href="${escapeHtml(item.youtubeUrl)}" target="_blank" rel="noopener noreferrer">${label} ${icon("i-arrow-up-right")}</a>`;
}

function badges(item) {
  return `<span class="work-badge">${escapeHtml(item.badge)}</span>`;
}

function buildWorksIndex(items) {
  const base = "../";
  const [feature, ...rest] = items;
  const types = [];
  for (const item of items) {
    if (!types.some((entry) => entry.key === item.type)) {
      types.push({ key: item.type, label: item.typeLabel });
    }
  }

  const featureHtml = `
          <article class="work-feature" id="work-${escapeHtml(feature.id)}" data-work-type="${escapeHtml(feature.type)}">
            <a class="work-feature__media" href="${escapeHtml(feature.href)}" aria-label="${escapeHtml(feature.title)}">
              <img src="${base}${feature.cover}" alt="${escapeHtml(feature.coverAlt)}" loading="eager" decoding="async" />
            </a>
            <div class="work-feature__copy">
              <p class="work-kicker">01 / ${escapeHtml(feature.typeLabel)} · ${escapeHtml(feature.year)}</p>
              <h2><a href="${escapeHtml(feature.href)}">${escapeHtml(feature.title)}</a></h2>
              <p class="work-feature__subtitle">${escapeHtml(feature.subtitle)}</p>
              <p class="work-feature__description">${escapeHtml(feature.description)}</p>
              <div class="work-feature__meta">${badges(feature)}<span>${escapeHtml(feature.duration)}</span>${youtubeLink(feature)}</div>
              <a class="btn btn--ink" href="${escapeHtml(feature.href)}">${escapeHtml(feature.action)} ${icon("i-play")}</a>
            </div>
          </article>`;

  const cardsHtml = rest
    .map(
      (item, index) => `
          <article class="work-card" id="work-${escapeHtml(item.id)}" data-work-type="${escapeHtml(item.type)}">
            <a class="work-card__media ${escapeHtml(item.coverClass || "")}" href="${escapeHtml(item.href)}" tabindex="-1" aria-hidden="true">
              <img src="${base}${item.cover}" alt="" loading="lazy" decoding="async" />
            </a>
            <div class="work-card__meta">
              <span>0${index + 2} / ${escapeHtml(item.typeLabel)}</span>
              <span>${escapeHtml(item.year)}</span>
              <span>${escapeHtml(item.duration)}</span>
            </div>
            <h3><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></h3>
            <p class="work-card__subtitle">${escapeHtml(item.subtitle)}</p>
            <p class="work-card__description">${escapeHtml(item.description)}</p>
            <div class="work-card__foot">
              ${badges(item)}
              <a class="work-card__action" href="${escapeHtml(item.href)}">${escapeHtml(item.action)} ${icon("i-arrow-right")}</a>
            </div>
            ${item.youtubeUrl ? `<div class="work-card__extra">${youtubeLink(item, "在 YouTube 看")}</div>` : ""}
            ${item.lessonUrl ? `<div class="work-card__extra"><a class="text-link" href="${escapeHtml(item.lessonUrl)}">${escapeHtml(item.lessonLabel || "相關教學")} ${icon("i-arrow-right")}</a></div>` : ""}
          </article>`
    )
    .join("\n");

  const main = `
      <section class="works-hero">
        <div class="wrap works-hero__inner">
          <div>
            <h1>糖糖的<br />原創作品。</h1>
            <p class="works-hero__lede">
              唱過的、演過的、被拍下的。這裡收集糖糖的音樂影像、影像集與街場故事；有些已經放映，有些仍在製作。
            </p>
          </div>
          <p class="works-hero__note">由《雨の街で》的一場雨開始，<br />再走到另一個故事。<br /><a class="text-link text-link--light" href="../blog/site-production-costs/">製作成本公開：全站所有內容約 HK$4,700 →</a></p>
        </div>
      </section>

      <section class="works-index" aria-labelledby="works-list-title">
        <div class="wrap">
          <h2 class="visually-hidden" id="works-list-title">作品列表</h2>
          <div class="works-controls" data-works-controls>
            <div class="filter-row" role="group" aria-label="按作品類型篩選">
              <button class="filter-btn is-active" type="button" data-work-filter="all" aria-pressed="true">全部</button>
              ${types
                .map(
                  (type) =>
                    `<button class="filter-btn" type="button" data-work-filter="${escapeHtml(type.key)}" aria-pressed="false">${escapeHtml(type.label)}</button>`
                )
                .join("\n              ")}
            </div>
            <p class="result-count" aria-live="polite"><span data-works-count>${items.length}</span> 件作品</p>
          </div>

          <div class="works-list" data-works-list>
            ${featureHtml}
            <div class="works-grid">
              ${cardsHtml}
            </div>
          </div>
          <p class="works-empty" data-works-empty hidden>呢個分類暫時未有作品。試下揀返「全部」。</p>

          <aside class="works-safety" aria-labelledby="works-safety-title">
            <h2 id="works-safety-title">關於影片版本</h2>
            <div>
              <p>全站影片都直接用完成版 4K 母片轉檔，沒有格仔；字幕沿用完成版的日文原文與繁體中文。</p>
              <p>完成版之前，還有一個 52 個鏡頭的初稿。想看兩種拍法的分別，可以讀<a class="text-link" href="../blog/rainy-street-mv-breakdown/">由初稿到一鏡到底的教學</a>。</p>
            </div>
          </aside>
        </div>
      </section>`;

  const worksDescription =
    "糖糖 TONG TONG 的原創作品：雨の街で音樂影像與 52 鏡初稿、9:16 完整版、75 秒直式精華、雨夜影像集、街場・7 號。";
  const worksUrl = absolute("works/");
  const jsonLd = graph([
    ...entityNodes(),
    webPageNode({
      url: worksUrl,
      name: "糖糖 TONG TONG 原創作品",
      description: worksDescription,
      pageType: "CollectionPage",
      image: absolute("assets/images/og-image.jpg"),
      breadcrumb: false,
    }),
    worksItemListNode(items, worksUrl),
  ]);

  return page({
    title: "原創作品｜音樂影像、影像集與街場故事",
    description: worksDescription,
    base,
    canonicalPath: "works/",
    active: "works",
    extraHead: jsonLd,
    main,
  });
}

function buildPhotoSeries(series) {
  const base = "../../";
  for (const field of ["slug", "title", "label", "pageLabel", "description", "intro"]) {
    requireString(series[field], `photo-series.${field}`);
  }
  if (!Array.isArray(series.photos) || !series.photos.length) fail("photo-series.photos must not be empty");
  for (const [index, photo] of series.photos.entries()) {
    requireString(photo.src, `photo[${index}].src`);
    requireString(photo.alt, `photo[${index}].alt`);
    requireString(photo.caption, `photo[${index}].caption`);
    if (!localExists(photo.src)) fail(`photo[${index}].src not found — ${photo.src}`);
  }

  const figures = series.photos
    .map((photo, index) => {
      const wide = index === 0 || index === series.photos.length - 1 ? " photo-card--wide" : "";
      return `<figure class="photo-card${wide}">
        <img src="${base}${photo.src}" alt="${escapeHtml(photo.alt)}" width="${Number(photo.width) || ""}" height="${Number(photo.height) || ""}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async" />
        <figcaption><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(photo.caption)}</figcaption>
      </figure>`;
    })
    .join("\n");

  const main = `
      <article class="photo-series">
        <header class="photo-hero">
          <div class="wrap photo-hero__inner">
            <nav class="breadcrumb" aria-label="麵包屑">
              <a href="../../">首頁</a><span aria-hidden="true">/</span><a href="../">作品</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(series.title)}</span>
            </nav>
            <h1>${escapeHtml(series.title)}</h1>
            <p class="photo-hero__lede">${escapeHtml(series.intro)}</p>
            <p class="photo-hero__meta">${escapeHtml(series.pageLabel)} · 6 張定格 · 2026</p>
          </div>
        </header>
        <div class="wrap photo-series__body">
          <div class="photo-gallery">
            ${figures}
          </div>
          <footer class="photo-series__foot">
            <div class="prose">${marked.parse(series.after, { gfm: true })}</div>
            <a class="text-link" href="../">← 回到全部作品</a>
          </footer>
        </div>
      </article>`;

  const seriesUrl = absolute(`works/${series.slug}/`);
  const jsonLd = graph([
    ...entityNodes(),
    webPageNode({
      url: seriesUrl,
      name: series.title,
      description: series.description,
      image: absolute(series.photos[0].src),
    }),
    breadcrumbNode(seriesUrl, [
      { name: "首頁", url: `${SITE.origin}/` },
      { name: "作品", url: absolute("works/") },
      { name: series.title, url: seriesUrl },
    ]),
    imageGalleryNode(series),
  ]);

  return page({
    title: `${series.title}｜原創作品`,
    description: series.description,
    base,
    canonicalPath: `works/${series.slug}/`,
    active: "works",
    ogImage: series.photos[0].src,
    ogImageWidth: Number(series.photos[0].width) || 1200,
    ogImageHeight: Number(series.photos[0].height) || 630,
    ogImageAlt: series.photos[0].alt,
    extraHead: jsonLd,
    main,
  });
}

function homeLatestHtml(posts) {
  return `<div class="home-lessons">
  <h3 class="home-lessons__title">最新教學</h3>
  <ol class="home-lessons__list">
    ${posts
      .slice(0, 3)
      .map(
        (post, index) => `<li class="home-lesson reveal" style="--delay: ${60 + index * 60}ms">
      <a href="blog/${post.slug}/">
        <span class="home-lesson__index">0${index + 1}</span>
        <span class="home-lesson__body">
          <span class="home-lesson__meta">${escapeHtml(post.category)} · ${post.dateLabel} · 約 ${post.reading} 分鐘 · 本篇成本 ${escapeHtml(post.topicCost)}</span>
          <strong>${titleHtml(post.title)}</strong>
        </span>
        <span class="home-lesson__arrow" aria-hidden="true">${icon("i-arrow-right")}</span>
      </a>
    </li>`
      )
      .join("\n    ")}
  </ol>
  <a class="text-link home-lessons__all" href="blog/">全部 ${posts.length} 篇教學 ${icon("i-arrow-right")}</a>
</div>`;
}

function feedXml(posts) {
  const updated = dateTime(posts[0].updated || posts[0].date);
  const entries = posts
    .map((post) => {
      const url = absolute(`blog/${post.slug}/`);
      return `  <entry>
    <title>${escapeHtml(post.title)}</title>
    <link rel="alternate" type="text/html" href="${url}" />
    <id>${url}</id>
    <published>${dateTime(post.date)}</published>
    <updated>${dateTime(post.updated || post.date)}</updated>
    <summary>${escapeHtml(post.summary)}</summary>
    <category term="${escapeHtml(post.category)}" />
  </entry>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-Hant">
  <title>糖糖教室 — 糖糖 TONG TONG</title>
  <subtitle>AI 音樂影像、角色養成與網站製作筆記。</subtitle>
  <link href="${absolute("blog/feed.xml")}" rel="self" type="application/atom+xml" />
  <link href="${absolute("blog/")}" rel="alternate" type="text/html" />
  <id>${absolute("blog/")}</id>
  <updated>${updated}</updated>
  <author><name>糖糖 TONG TONG</name></author>
${entries}
</feed>
`;
}

function xmlEscape(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/**
 * All <img> URLs that a built page actually shows, resolved to absolute URLs.
 * Used for the Google image sitemap extension.
 */
function pageImages(file, loc) {
  const html = outputs.get(path.join(ROOT, file)) || "";
  const pageUrl = absolute(loc);
  const found = new Map();
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = match[0];
    const src = (tag.match(/\bsrc="([^"]+)"/) || [])[1];
    if (!src || src.startsWith("data:")) continue;
    const url = new URL(src, pageUrl).href;
    if (!url.startsWith(SITE.origin + "/")) continue;
    const alt = ((tag.match(/\balt="([^"]*)"/) || [])[1] || "").trim();
    if (!found.has(url)) found.set(url, alt);
  }
  return [...found].map(([url, caption]) => ({ url, caption }));
}

function sitemapXml(posts, photoSeries) {
  const newest = posts[0].updated || posts[0].date;
  const pages = [
    { file: "index.html", loc: "", lastmod: newest },
    { file: "about/index.html", loc: "about/", lastmod: newest },
    { file: "works/index.html", loc: "works/", lastmod: newest },
    { file: `works/${photoSeries.slug}/index.html`, loc: `works/${photoSeries.slug}/`, lastmod: newest },
    { file: "blog/index.html", loc: "blog/", lastmod: newest },
    ...posts.map((post) => ({
      file: `blog/${post.slug}/index.html`,
      loc: `blog/${post.slug}/`,
      lastmod: post.updated || post.date,
    })),
  ];
  const rows = pages
    .map((item) => {
      const images = pageImages(item.file, item.loc)
        .map(
          (image) =>
            `    <image:image>\n      <image:loc>${xmlEscape(image.url)}</image:loc>${
              image.caption ? `\n      <image:caption>${xmlEscape(image.caption)}</image:caption>` : ""
            }\n    </image:image>`
        )
        .join("\n");
      return `  <url>\n    <loc>${xmlEscape(absolute(item.loc))}</loc>\n    <lastmod>${item.lastmod}</lastmod>${
        images ? "\n" + images : ""
      }\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${rows}
</urlset>
`;
}

function llmsTxt(posts, works, series) {
  const lines = [
    "# 糖糖 TONG TONG",
    "",
    "> 糖糖——住在雨聲裡的虛擬歌手。她用日文唱出未說出口的心事，用廣東話說日常。",
    "> 這是她的官方個人網站：音樂影像、原創作品、影像集與糖糖教室的 AI 創作教學。",
    "",
    "## 主要頁面",
    "",
    `- [首頁](${absolute("")}): 簡介、音樂影像《雨の街で》與最新教學`,
    `- [關於糖糖與這個網站](${absolute("about/")}): 糖糖是誰、網站內容、資料來源與最後更新`,
    `- [原創作品](${absolute("works/")}): 音樂影像、9:16 完整版、75 秒直式精華、影像集與街場故事`,
    `- [雨夜，一個人。影像集](${absolute(`works/${series.slug}/`)}): 六張《雨の街で》完成版定格`,
    `- [Blog 教室](${absolute("blog/")}): AI 音樂影像、角色一致性、聲音與網站製作的實戰筆記`,
    "",
    "## 糖糖教室文章",
    "",
    ...posts.map((post) => `- [${post.title}](${absolute(`blog/${post.slug}/`)}): ${post.summary}`),
    "",
    "## 音樂影像",
    "",
    "- [《雨の街で》完整版](https://tangtangtongtong.ai/#film): 3 分 59 秒，一鏡到底；日文原文與繁體中文字幕",
    "- 《雨の街で》9:16 完整版: https://tangtangtongtong.ai/?watch=vertical#film （3 分 59 秒，直式全片）",
    "- 《雨の街で》75 秒・雨夜精華: https://tangtangtongtong.ai/?watch=short#film （9:16）",
    "",
    "## 原創作品",
    "",
    ...works.map((item) => `- ${item.title} — ${item.description}`),
    "",
    "## 其他",
    "",
    `- [Sitemap](${absolute("sitemap.xml")})`,
    `- [Atom Feed](${absolute("blog/feed.xml")})`,
    `- [YouTube](${SITE.channel})`,
    `- [Instagram](${SITE.instagram})`,
    `- [Threads](${SITE.threads})`,
    `- [Skool](${SITE.skool})`,
    "",
  ];
  return lines.join("\n");
}

function setOutput(relativePath, content) {
  const file = path.join(ROOT, relativePath);
  let text = content.replace(/[ \t]+$/gm, "");
  if (relativePath.endsWith(".html")) text = addImageDimensions(text, file);
  outputs.set(file, text);
}

function buildAboutPage() {
  const base = "../";
  const url = absolute("about/");
  const description =
    "關於糖糖 TONG TONG：原創虛擬歌手是誰、這個網站有什麼，以及糖糖教室的製作紀錄如何在實際作品中整理而成。";
  const main = `
      <article class="lesson about-page">
        <header class="lesson-hero">
          <div class="wrap lesson-hero__inner">
            <nav class="breadcrumb" aria-label="麵包屑">
              <a href="../">首頁</a><span aria-hidden="true">/</span><span aria-current="page">關於糖糖</span>
            </nav>
            <h1>關於糖糖，<br />和這個網站。</h1>
            <p class="lesson-hero__summary">糖糖 TONG TONG 是一位住在雨聲裡的虛擬歌手。這是她的官方網站，也是《雨の街で》與糖糖教室的起點。</p>
            <p class="lesson-hero__byline">最後更新：2026.12.22</p>
            <ul class="intro-social">
              <li class="intro-social__label">追蹤糖糖</li>
              <li><a href="${SITE.channel}" target="_blank" rel="noopener noreferrer">YouTube</a></li>
              <li><a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="${SITE.threads}" target="_blank" rel="noopener noreferrer">Threads</a></li>
              <li><a href="${SITE.skool}" target="_blank" rel="noopener noreferrer">Skool 糖糖研究所</a></li>
            </ul>
          </div>
        </header>

        <div class="wrap lesson-layout">
          <div class="lesson-body">
            <figure class="lesson-cover">
              <img src="../assets/images/about-umbrella-1400.webp" alt="透明雨傘下，糖糖以側臉望向雨夜的街頭。" decoding="async" fetchpriority="high" />
            </figure>

            <div class="prose" data-prose>
              <h2>糖糖是誰？</h2>
              <p>糖糖 TONG TONG 是一位住在雨聲裡的虛擬歌手：黑色短髮、米色針織、駝色大衣，還有一把透明傘。她唱日文，也講廣東話；她的故事，由一場雨開始。</p>
              <p>她不是真人演員。糖糖是原創虛擬角色，作品由歌曲、3D previz、逐段生成的影像、字幕與剪接組成。這個網站公開的，是她的作品，也是每一部作品怎樣做出來的紀錄。</p>

              <h2>這個網站有什麼？</h2>
              <ul>
                <li><a href="../#film">《雨の街で》音樂影像</a> — 3 分 58.87 秒的完成版，由 00:26 起一鏡到底；另有 52 鏡初稿、9:16 完整版與 75 秒直式精華。</li>
                <li><a href="../works/">原創作品</a> — 音樂影像、影像集與街場故事。</li>
                <li><a href="../blog/">糖糖教室</a> — AI 音樂影像、角色一致性、鏡頭設計與網站製作的實戰筆記。</li>
                <li><a href="../blog/ai-mv-production-guide/">AI MV 製作完整指南</a> — 由歌到一鏡到底的流程入口，串連全部教學。</li>
                <li><a href="../blog/site-production-costs/">製作成本公開</a> — 全站文字、Blog、影片、圖片大約花了幾多 HK$。</li>
              </ul>

              <h2>糖糖教室的內容是怎樣來的？</h2>
              <p>糖糖教室的文章由實際製作紀錄整理：時間線、工具、輸出檔、失敗與修正。文章只寫能核實的數字，並以繁體中文（香港）書寫；每篇文章都會顯示發佈日與最後更新日。</p>
              <p>如果有錯漏，會在原文更正。想由頭開始讀，可以由 <a href="../blog/ai-mv-production-guide/">AI MV 製作完整指南</a> 入手。</p>

              <h2>追蹤糖糖</h2>
              <ul>
                <li><a href="${SITE.channel}" target="_blank" rel="noopener noreferrer">YouTube @tangtang.tongtong</a></li>
                <li><a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">Instagram @tangtang.tongtong</a></li>
                <li><a href="${SITE.threads}" target="_blank" rel="noopener noreferrer">Threads @tangtang.tongtong</a></li>
                <li><a href="${SITE.skool}" target="_blank" rel="noopener noreferrer">糖糖研究所 TONG TONG LAB</a></li>
              </ul>
              <p>本站以糖糖 TONG TONG 的名義發佈，內容來自《雨の街で》的製作紀錄。</p>
            </div>
          </div>
        </div>
      </article>`;

  const jsonLd = graph([
    ...entityNodes(),
    {
      ...webPageNode({
        url,
        name: "關於糖糖 TONG TONG",
        description,
        pageType: "AboutPage",
        image: absolute("assets/images/about-umbrella-1400.webp"),
      }),
      mainEntity: { "@id": IDENTITY.person },
    },
    breadcrumbNode(url, [
      { name: "首頁", url: `${SITE.origin}/` },
      { name: "關於糖糖", url },
    ]),
  ]);

  return page({
    title: "關於糖糖",
    fullTitle: "關於糖糖 TONG TONG｜官方網站與創作紀錄",
    description,
    base,
    canonicalPath: "about/",
    active: "",
    extraHead: jsonLd,
    main,
  });
}

/**
 * Add intrinsic width/height to local <img> tags that don't have them yet.
 * This reserves the image box before it loads (a CLS fix) and is purely a
 * build-time enrichment — the source HTML is unchanged.
 */
function addImageDimensions(html, file) {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\swidth\s*=/.test(tag) && /\sheight\s*=/.test(tag)) return tag;
    const src = (tag.match(/\bsrc="([^"]+)"/) || [])[1];
    if (!src || /^(https?:|data:|\/\/)/.test(src)) return tag;
    let size = null;
    try {
      size = imageSize(path.resolve(path.dirname(file), decodeURIComponent(src)));
    } catch {
      return tag;
    }
    if (!size || !size.width || !size.height) return tag;
    let out = tag;
    if (!/\swidth\s*=/.test(out)) out = out.replace(/\s*\/?>$/, (tail) => ` width="${size.width}"${tail}`);
    if (!/\sheight\s*=/.test(out)) out = out.replace(/\s*\/?>$/, (tail) => ` height="${size.height}"${tail}`);
    return out;
  });
}

function main() {
  const posts = loadPosts();
  const works = loadWorks();
  const photos = JSON.parse(fs.readFileSync(PHOTO_SRC, "utf8"));

  setOutput("blog/index.html", buildBlogIndex(posts));
  posts.forEach((post, index) => setOutput(`blog/${post.slug}/index.html`, buildArticle(post, index, posts)));
  setOutput("blog/feed.xml", feedXml(posts));
  setOutput("works/index.html", buildWorksIndex(works));
  setOutput(`works/${photos.slug}/index.html`, buildPhotoSeries(photos));
  setOutput("about/index.html", buildAboutPage());
  setOutput("llms.txt", llmsTxt(posts, works, photos));

  const homePath = path.join(ROOT, "index.html");
  const home = fs.readFileSync(homePath, "utf8");
  const start = home.indexOf(HOME_LATEST_START);
  const end = home.indexOf(HOME_LATEST_END);
  if (start === -1 || end === -1 || end < start) {
    fail("index.html needs <!-- BLOG_LATEST:START --> and <!-- BLOG_LATEST:END --> markers");
  }
  const prefix = home.slice(0, start + HOME_LATEST_START.length);
  const suffix = home.slice(end);
  let homeOut = `${prefix}\n${homeLatestHtml(posts)}\n${HOME_LATEST_END}${suffix.slice(HOME_LATEST_END.length)}`;

  const seoStart = homeOut.indexOf(HOME_SEO_START);
  const seoEnd = homeOut.indexOf(HOME_SEO_END);
  if (seoStart === -1 || seoEnd === -1 || seoEnd < seoStart) {
    fail("index.html needs <!-- SEO_STRUCTURED_DATA:START --> and <!-- SEO_STRUCTURED_DATA:END --> markers");
  }
  const homeTitle = (homeOut.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.trim() || SITE.name;
  const homeDescription =
    (homeOut.match(/<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/?>/) || [])[1]?.trim() || SITE.description;
  homeOut = `${homeOut.slice(0, seoStart)}${HOME_SEO_START}
    ${homeGraph({ pageTitle: homeTitle, pageDescription: homeDescription })}
    ${HOME_SEO_END}${homeOut.slice(seoEnd + HOME_SEO_END.length)}`;
  setOutput("index.html", homeOut);
  setOutput("sitemap.xml", sitemapXml(posts, photos));

  let stale = 0;
  for (const [file, content] of outputs) {
    const exists = fs.existsSync(file);
    const current = exists ? fs.readFileSync(file, "utf8") : null;
    if (current === content) continue;
    stale += 1;
    if (CHECK_ONLY) {
      console.error(`Stale: ${path.relative(ROOT, file)}`);
    } else {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content, "utf8");
      console.log(`wrote ${path.relative(ROOT, file)}`);
    }
  }

  console.log(`\n${posts.length} lessons · ${works.length} works · ${photos.photos.length} photos`);
  for (const post of [...posts].sort((a, b) => a.order - b.order)) {
    console.log(`  ${post.slug} — ${post.title} — 約 ${post.reading} 分鐘`);
  }
  if (CHECK_ONLY) {
    if (stale) {
      console.error(`\n${stale} generated file(s) out of date. Run: npm run build:content`);
      process.exitCode = 1;
    } else {
      console.log("Generated content is up to date.");
    }
  }
}

try {
  main();
} catch (error) {
  console.error(`\nContent build failed: ${error.message}`);
  process.exitCode = 1;
}
