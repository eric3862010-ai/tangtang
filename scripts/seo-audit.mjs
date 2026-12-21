#!/usr/bin/env node
/**
 * SEO audit for 糖糖 TONG TONG — https://tangtangtongtong.ai/
 *
 *   npm run seo:audit         # audit the generated pages in this checkout (offline)
 *   npm run seo:audit:live    # fetch the live site and audit the response
 *   npm run seo:audit:report  # write seo/reports/latest.md + latest.json
 *
 * Flags:
 *   --live               fetch the live site instead of reading local files
 *   --report             write seo/reports/latest.md and latest.json
 *   --snapshot           also append a dated snapshot + history entry
 *   --wait-for-deploy    poll the live sitemap until it matches this checkout
 *
 * Exit code 1 when an ERROR-level check fails. Warnings do not fail the run.
 * Zero dependencies: works with Node 20+ out of the box.
 */

import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import dns from "node:dns/promises";
import net from "node:net";
import { fileURLToPath } from "node:url";
import { SITE } from "./content-layout.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = SITE.origin;
const HOST = new URL(ORIGIN).host;
const ARGS = new Set(process.argv.slice(2));
const LIVE = ARGS.has("--live");
const REPORT = ARGS.has("--report");
const SNAPSHOT = ARGS.has("--snapshot");
const WAIT_FOR_DEPLOY = ARGS.has("--wait-for-deploy");
const UA = "TangtangSEO-Audit/1.0 (+https://tangtangtongtong.ai/)";

const findings = [];
function add(level, page, check, message) {
  findings.push({ level, page, check, message });
}

/* ------------------------------------------------------------------ HTTP */

function lookup(hostname, options, callback) {
  if (net.isIP(hostname)) return callback(null, hostname, hostname.includes(":") ? 6 : 4);
  dns
    .resolve4(hostname)
    .then((addresses) => {
      if (!addresses.length) return callback(new Error(`no A record for ${hostname}`));
      if (options && options.all) {
        return callback(null, addresses.map((address) => ({ address, family: 4 })));
      }
      return callback(null, addresses[0], 4);
    })
    .catch((error) => callback(error));
}

/** Minimal HTTPS GET using the system resolver first and DoH-free A lookup fallback. */
function httpGet(url, { timeout = 30000 } = {}) {
  return new Promise((resolve) => {
    let settled = false;
    const done = (value) => {
      if (!settled) {
        settled = true;
        resolve(value);
      }
    };
    let u;
    try {
      u = new URL(url);
    } catch (error) {
      return done({ url, status: 0, error: error.message, headers: {}, body: "" });
    }
    const req = https.request(
      {
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        method: "GET",
        headers: {
          "user-agent": UA,
          accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "accept-encoding": "identity",
          connection: "close",
        },
        lookup,
        timeout,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          done({
            url,
            status: res.statusCode || 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", (error) => done({ url, status: 0, error: error.message, headers: {}, body: "" }));
    req.end();
  });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDeploy(maxMs = 480000) {
  const local = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").trim();
  const started = Date.now();
  for (let attempt = 1; Date.now() - started < maxMs; attempt += 1) {
    const result = await httpGet(`${ORIGIN}/sitemap.xml?audit=${Date.now()}`);
    if (result.status === 200 && result.body.trim() === local) {
      console.log(`Live sitemap matches this checkout (attempt ${attempt}).`);
      return true;
    }
    console.log(`Waiting for the GitHub Pages deploy… attempt ${attempt} (HTTP ${result.status || result.error})`);
    await sleep(10000);
  }
  return false;
}

/* --------------------------------------------------------------- parsing */

function decodeEntities(value = "") {
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&nbsp;", " ");
}

function parseAttrs(tag) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  let match;
  while ((match = re.exec(tag))) {
    attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return attrs;
}

function displayWidth(text) {
  let width = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (
      (code >= 0x1100 && code <= 0x115f) ||
      (code >= 0x2e80 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7af) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe30 && code <= 0xfe4f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6)
    ) {
      width += 2;
    } else {
      width += 1;
    }
  }
  return width;
}

function parseDoc(html, pageUrl) {
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].replace(/\s+/g, " ").trim()) : "";

  const metas = {};
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = parseAttrs(match[0]);
    const key = attrs.name || attrs.property;
    if (key) (metas[key] ||= []).push(attrs.content || "");
  }

  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => parseAttrs(match[0]));
  const anchorHrefs = [...html.matchAll(/<a\b[^>]*>/gi)]
    .map((match) => parseAttrs(match[0]).href)
    .filter((href) => typeof href === "string" && href.length > 0);

  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => parseAttrs(match[0]));

  const jsonLdBlocks = [...html.matchAll(
    /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  )].map((match) => match[1]);

  const htmlTag = (html.match(/<html\b[^>]*>/i) || [""])[0];
  const lang = parseAttrs(htmlTag).lang || "";

  const canonicals = links
    .filter((link) => (link.rel || "").toLowerCase().split(/\s+/).includes("canonical"))
    .map((link) => link.href || "");

  const hreflangs = links.filter((link) => link.hreflang);

  const ldNodes = [];
  const ldTypes = [];
  const ldErrors = [];
  for (const block of jsonLdBlocks) {
    try {
      const data = JSON.parse(block);
      if (data["@context"] && !String(data["@context"]).includes("schema.org")) {
        ldErrors.push("@context 不是 schema.org");
      }
      const nodes = Array.isArray(data["@graph"]) ? data["@graph"] : Array.isArray(data) ? data : [data];
      for (const node of nodes) {
        if (!node || typeof node !== "object") continue;
        ldNodes.push(node);
        for (const type of [node["@type"]].flat()) if (type) ldTypes.push(type);
      }
    } catch (error) {
      ldErrors.push(error.message);
    }
  }

  return {
    url: pageUrl,
    title,
    titleWidth: displayWidth(title),
    description: (metas.description || [""])[0].trim(),
    descriptionWidth: displayWidth((metas.description || [""])[0].trim()),
    metas,
    links,
    anchorHrefs,
    images,
    lang,
    canonicals,
    hreflangs,
    jsonLdBlocks,
    ldNodes,
    ldTypes: [...new Set(ldTypes)],
    ldErrors,
    h1Count: (html.match(/<h1\b/gi) || []).length,
    htmlBytes: Buffer.byteLength(html),
  };
}

function internalPaths(doc) {
  const paths = new Set();
  for (const href of doc.anchorHrefs) {
    if (href.startsWith("#") || /^(mailto|tel|javascript):/i.test(href)) continue;
    try {
      const target = new URL(href, doc.url);
      if (target.origin !== ORIGIN) continue;
      paths.add(target.pathname);
    } catch {
      /* an invalid href is reported by the link check below */
    }
  }
  return paths;
}

/* ------------------------------------------------------------------ audit */

const EXPECTED_SCHEMA = (pathname) => {
  if (pathname === "/") return ["WebSite", "Organization", "Person", "WebPage", "VideoObject"];
  if (pathname === "/about/") return ["AboutPage", "BreadcrumbList", "Person"];
  if (pathname === "/blog/") return ["CollectionPage", "Blog"];
  if (pathname === "/works/") return ["CollectionPage", "ItemList"];
  if (/^\/blog\/[^/]+\/$/.test(pathname)) return ["BlogPosting", "BreadcrumbList"];
  if (/^\/works\/[^/]+\/$/.test(pathname)) return ["ImageGallery", "BreadcrumbList"];
  return ["WebPage"];
};

const REQUIRED_FIELDS = {
  BlogPosting: ["headline", "description", "datePublished", "dateModified", "author", "publisher", "image", "mainEntityOfPage"],
  BreadcrumbList: ["itemListElement"],
  VideoObject: ["name", "thumbnailUrl", "uploadDate"],
  WebSite: ["name", "url"],
  Person: ["name"],
  AboutPage: ["name", "url"],
  ItemList: ["itemListElement"],
  ImageGallery: ["image"],
};

function hasValue(value) {
  if (Array.isArray(value)) return value.length > 0;
  return value !== undefined && value !== null && String(value).trim() !== "";
}

function auditPage(page, doc) {
  const url = page.url;
  const pathname = new URL(url).pathname;

  if (page.status !== 200) {
    add("error", url, "http-status", `HTTP ${page.status || page.error || "error"}`);
    return null;
  }
  if (!doc) return null;

  if (!doc.title) add("error", url, "title-missing", "缺少 <title>");
  else if (doc.titleWidth > 62) {
    add("warn", url, "title-length", `title 顯示寬度 ${doc.titleWidth}（建議 ≤ 62；Google 約 600px 會截斷）：${doc.title}`);
  } else if (doc.titleWidth < 15) {
    add("warn", url, "title-length", `title 太短（寬度 ${doc.titleWidth}）：${doc.title}`);
  }

  if (!doc.description) add("error", url, "description-missing", "缺少 meta description");
  else if (doc.descriptionWidth < 60) {
    add("warn", url, "description-length", `meta description 偏短（寬度 ${doc.descriptionWidth}）`);
  } else if (doc.descriptionWidth > 190) {
    add("warn", url, "description-length", `meta description 偏長（寬度 ${doc.descriptionWidth}）`);
  }

  if (!doc.canonicals.length) add("error", url, "canonical-missing", "缺少 canonical");
  else {
    if (doc.canonicals.length > 1) add("error", url, "canonical-duplicate", `有 ${doc.canonicals.length} 個 canonical`);
    if (doc.canonicals[0] !== url) add("error", url, "canonical-mismatch", `canonical ${doc.canonicals[0]} ≠ ${url}`);
  }

  if (doc.h1Count === 0) add("error", url, "h1-missing", "沒有 <h1>");
  else if (doc.h1Count > 1) add("warn", url, "h1-multiple", `有 ${doc.h1Count} 個 <h1>`);

  if (!doc.lang) add("warn", url, "html-lang-missing", "<html> 沒有 lang");
  if (!(doc.metas.viewport || []).length) add("error", url, "viewport-missing", "缺少 viewport meta");
  if (/noindex/i.test((doc.metas.robots || [""])[0])) add("error", url, "robots-noindex", "meta robots 包含 noindex");
  if (!doc.hreflangs.length) add("warn", url, "hreflang-missing", "缺少 hreflang alternate 連結");

  for (const key of ["og:title", "og:description", "og:image"]) {
    if (!(doc.metas[key] || []).length) add("warn", url, "og-missing", `缺少 ${key}`);
  }
  if (!(doc.metas["twitter:card"] || []).length) add("warn", url, "twitter-card-missing", "缺少 twitter:card");

  const missingAlt = doc.images.filter((image) => !("alt" in image));
  if (missingAlt.length) {
    add("error", url, "img-alt-missing", `${missingAlt.length} 張 <img> 冇 alt 屬性（例：${missingAlt[0].src || "?"}）`);
  }
  const lightImages = doc.images.filter((image) => image.alt === "");
  const noDimensions = doc.images.filter((image) => !image.width || !image.height);
  if (noDimensions.length) {
    add("warn", url, "img-dimensions", `${noDimensions.length} 張 <img> 冇 width/height（會令 CLS 變差）`);
  }

  for (const error of doc.ldErrors) add("error", url, "jsonld-invalid", error);
  if (!doc.jsonLdBlocks.length) add("warn", url, "jsonld-missing", "沒有 JSON-LD structured data");

  const expected = EXPECTED_SCHEMA(pathname);
  const missingTypes = expected.filter((type) => !doc.ldTypes.includes(type));
  if (doc.jsonLdBlocks.length && missingTypes.length) {
    add("warn", url, "schema-types", `缺少 schema 類型：${missingTypes.join(", ")}（有：${doc.ldTypes.join(", ")}）`);
  }

  for (const node of doc.ldNodes) {
    for (const type of [node["@type"]].flat()) {
      const required = REQUIRED_FIELDS[type];
      if (!required) continue;
      for (const field of required) {
        if (!hasValue(node[field])) {
          add("error", url, "schema-field", `${type} 缺少必要欄位 ${field}`);
        }
      }
      if (type === "VideoObject" && !hasValue(node.contentUrl) && !hasValue(node.embedUrl)) {
        add("error", url, "schema-field", "VideoObject 需要 contentUrl 或 embedUrl");
      }
    }
  }

  if (pathname === "/" && doc.ldNodes.some((node) => node["@type"] === "VideoObject")) {
    const videos = doc.ldNodes.filter((node) => node["@type"] === "VideoObject");
    if (videos.length < 2) add("warn", url, "video-schema", "主頁應有 3 個 VideoObject（完整版、9:16 完整版＋75 秒精華）");
    for (const video of videos) {
      if (!hasValue(video.duration)) add("warn", url, "video-duration", "VideoObject 缺 duration");
    }
  }

  return {
    url,
    path: pathname,
    title: doc.title,
    titleWidth: doc.titleWidth,
    descriptionWidth: doc.descriptionWidth,
    h1: doc.h1Count,
    jsonLd: doc.ldTypes,
    images: doc.images.length,
    imagesMissingAlt: missingAlt.length,
    imagesEmptyAlt: lightImages.length,
    imagesNoDimensions: noDimensions.length,
    links: doc.anchorHrefs.length,
    htmlBytes: doc.htmlBytes,
  };
}

/* ------------------------------------------------------------ report I/O */

function escapeCell(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
}

function nowHkt() {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  return parts.replace(",", "");
}

function renderMarkdown(report) {
  const lines = [];
  lines.push("# 糖糖 TONG TONG — SEO audit");
  lines.push("");
  lines.push(`- 時間：${report.generatedAtHkt}（HKT）`);
  lines.push(`- 模式：${report.mode}`);
  lines.push(`- 網址：${report.origin}/`);
  lines.push(`- 頁面：${report.pages.length} 頁`);
  lines.push(`- 結果：**${report.summary.errors} errors · ${report.summary.warnings} warnings**`);
  lines.push("");

  const errors = report.findings.filter((finding) => finding.level === "error");
  const warnings = report.findings.filter((finding) => finding.level === "warn");

  lines.push("## ❌ Errors");
  lines.push("");
  if (!errors.length) lines.push("沒有 error。");
  for (const finding of errors) lines.push(`- **${finding.check}** · ${finding.page} — ${finding.message}`);
  lines.push("");
  lines.push("## ⚠️ Warnings");
  lines.push("");
  if (!warnings.length) lines.push("沒有 warning。");
  for (const finding of warnings) lines.push(`- **${finding.check}** · ${finding.page} — ${finding.message}`);
  lines.push("");
  lines.push("## 頁面摘要");
  lines.push("");
  lines.push("| URL | Title width | Description width | H1 | Schema types | Images (alt missing) |");
  lines.push("|---|---:|---:|---:|---|---:|");
  for (const page of report.pages) {
    lines.push(
      `| ${escapeCell(page.path)} | ${page.titleWidth} | ${page.descriptionWidth} | ${page.h1} | ${escapeCell(
        page.jsonLd.join(", ")
      )} | ${page.images} (${page.imagesMissingAlt}) |`
    );
  }
  lines.push("");
  if (report.notes.length) {
    lines.push("## Notes");
    lines.push("");
    for (const note of report.notes) lines.push(`- ${note}`);
    lines.push("");
  }
  lines.push(`_由 \`npm run seo:audit\` 產生；有 error 會 exit 1。_`);
  lines.push("");
  return lines.join("\n");
}

function writeReport(report) {
  const dir = path.join(ROOT, "seo", "reports");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify(report, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "latest.md"), renderMarkdown(report));
  if (SNAPSHOT) {
    const date = report.generatedAtHkt.slice(0, 10);
    fs.writeFileSync(path.join(dir, `${date}.md`), renderMarkdown(report));
    fs.appendFileSync(
      path.join(dir, "history.jsonl"),
      JSON.stringify({
        at: report.generatedAt,
        mode: report.mode,
        pages: report.pages.length,
        errors: report.summary.errors,
        warnings: report.summary.warnings,
      }) + "\n"
    );
  }
}

/* ------------------------------------------------------------------- main */

async function readText(pathname) {
  if (LIVE) {
    const response = await httpGet(`${ORIGIN}${pathname}`);
    return response.status === 200 ? response.body : null;
  }
  const file = path.join(ROOT, pathname.replace(/^\/+/, ""));
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

function localFileForPathname(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const relative = decoded.replace(/^\/+/, "");
  return path.join(ROOT, relative === "" || relative.endsWith("/") ? `${relative}index.html` : relative);
}

function walkHtmlPages(dir = ROOT, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "seo", ".impeccable", ".cache"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlPages(full, acc);
    else if (entry.name === "index.html") acc.push(full);
  }
  return acc;
}

async function main() {
  if (WAIT_FOR_DEPLOY) {
    const ok = await waitForDeploy();
    if (!ok) {
      console.error("Timed out waiting for the live sitemap to match this checkout.");
      process.exitCode = 1;
      return;
    }
  }

  const sitemapText = await readText("/sitemap.xml");
  if (!sitemapText) {
    console.error("Cannot read /sitemap.xml");
    process.exitCode = 1;
    return;
  }
  const sitemapUrls = [...sitemapText.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((match) =>
    decodeEntities(match[1].trim())
  );

  if (!sitemapUrls.length) add("error", "site", "sitemap-empty", "sitemap 沒有 URL");
  if (!sitemapUrls.includes(`${ORIGIN}/`)) add("error", "site", "sitemap-home", "sitemap 沒有收錄首頁");
  const seenUrls = new Set();
  for (const url of sitemapUrls) {
    if (seenUrls.has(url)) add("error", "site", "sitemap-duplicate", url);
    seenUrls.add(url);
    if (!url.startsWith(`${ORIGIN}/`)) add("error", "site", "sitemap-origin", `不屬本站：${url}`);
    if (/[?#]/.test(url)) add("error", "site", "sitemap-query", `sitemap URL 不應帶 query/hash：${url}`);
  }

  const lastmods = [...sitemapText.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((match) => match[1].trim());
  for (const lastmod of lastmods) {
    if (!/^\d{4}-\d{2}-\d{2}/.test(lastmod) || Number.isNaN(Date.parse(lastmod))) {
      add("error", "site", "sitemap-lastmod", `lastmod 日期格式錯誤：${lastmod}`);
    } else if (Date.parse(lastmod) > Date.now() + 86400000) {
      add("error", "site", "sitemap-lastmod", `lastmod 是未來日期：${lastmod}`);
    }
  }
  if (!/<image:image>/.test(sitemapText)) add("warn", "site", "sitemap-images", "sitemap 沒有 image:image entries");

  const pages = [];
  const docs = new Map();
  for (const url of sitemapUrls) {
    let status;
    let html;
    if (LIVE) {
      const response = await httpGet(url);
      status = response.status;
      html = response.body;
      if (response.error) add("error", url, "http-error", response.error);
    } else {
      const file = localFileForPathname(new URL(url).pathname);
      if (fs.existsSync(file)) {
        status = 200;
        html = fs.readFileSync(file, "utf8");
      } else {
        status = 0;
        add("error", url, "local-file-missing", `找不到本地檔案：${path.relative(ROOT, file)}`);
      }
    }
    const doc = status === 200 ? parseDoc(html, url) : null;
    if (doc) docs.set(url, doc);
    pages.push(auditPage({ url, status, html }, doc));
  }

  const goodPages = pages.filter(Boolean);

  // Duplicate titles / descriptions.
  for (const field of ["title", "description"]) {
    const buckets = new Map();
    for (const doc of docs.values()) {
      const value = doc[field];
      if (!value) continue;
      if (!buckets.has(value)) buckets.set(value, []);
      buckets.get(value).push(doc.url);
    }
    for (const [value, urls] of buckets) {
      if (urls.length > 1) {
        for (const url of urls) add("error", url, `${field}-duplicate`, `${field} 重複（${urls.length} 頁）：${value.slice(0, 60)}`);
      }
    }
  }

  // Internal link graph + orphan pages.
  const pathsToUrl = new Map(sitemapUrls.map((url) => [new URL(url).pathname, url]));
  const inbound = new Map(sitemapUrls.map((url) => [new URL(url).pathname, 0]));
  for (const [url, doc] of docs) {
    for (const targetPath of internalPaths(doc)) {
      if (targetPath !== new URL(url).pathname && inbound.has(targetPath)) {
        inbound.set(targetPath, inbound.get(targetPath) + 1);
      }
    }
  }
  for (const [pathname, count] of inbound) {
    if (count === 0) add("warn", pathsToUrl.get(pathname), "orphan-page", "沒有任何 sitemap 頁面連結到這一頁");
  }

  // Local link target existence.
  const linkTargets = new Set();
  for (const doc of docs.values()) for (const p of internalPaths(doc)) linkTargets.add(p);
  if (!LIVE) {
    for (const target of linkTargets) {
      if (!fs.existsSync(localFileForPathname(target))) {
        add("error", "site", "broken-internal-link", `內部連結找不到檔案：${target}`);
      }
    }
  } else {
    for (const target of linkTargets) {
      const response = await httpGet(`${ORIGIN}${target}`);
      if (response.status !== 200) add("error", "site", "broken-internal-link", `${target} → HTTP ${response.status || response.error}`);
    }
  }

  // Every generated index.html should be in the sitemap.
  if (!LIVE) {
    for (const file of walkHtmlPages()) {
      const relative = path.relative(ROOT, file).replaceAll(path.sep, "/");
      if (relative === "index.html") continue;
      if (relative === "404.html") continue;
      const pathname = "/" + relative.replace(/index\.html$/, "");
      if (!pathsToUrl.has(pathname)) add("warn", "site", "page-not-in-sitemap", `本地有頁面未列入 sitemap：${pathname}`);
    }
  }

  // robots.txt
  const robots = await readText("/robots.txt");
  if (!robots) add("error", "site", "robots-missing", "沒有 robots.txt");
  else {
    if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) add("error", "site", "robots-sitemap", "robots.txt 沒有正確的 Sitemap directive");
    if (/(^|\n)\s*Disallow:\s*\/\s*(\n|$)/.test(robots)) add("error", "site", "robots-disallow-all", "robots.txt 封鎖全站");
  }

  // Atom feed
  const feed = await readText("/blog/feed.xml");
  if (!feed) add("warn", "site", "feed-missing", "沒有 blog/feed.xml");
  else {
    const entries = (feed.match(/<entry>/g) || []).length;
    const blogPaths = [...pathsToUrl.keys()].filter((p) => /^\/blog\/[^/]+\/$/.test(p));
    if (entries !== blogPaths.length) add("warn", "site", "feed-count", `feed 有 ${entries} 篇，sitemap 有 ${blogPaths.length} 篇`);
  }

  // llms.txt and IndexNow
  const llms = await readText("/llms.txt");
  if (!llms) add("warn", "site", "llms-missing", "沒有 llms.txt");
  else if (!llms.includes("sitemap.xml")) add("warn", "site", "llms-links", "llms.txt 沒有 sitemap 連結");

  const indexnowFile = path.join(ROOT, "seo", "indexnow.json");
  if (fs.existsSync(indexnowFile)) {
    try {
      const indexnow = JSON.parse(fs.readFileSync(indexnowFile, "utf8"));
      const keyFile = path.join(ROOT, `${indexnow.key}.txt`);
      if (!fs.existsSync(keyFile)) add("error", "site", "indexnow-key", "沒有 IndexNow key file");
      else if (fs.readFileSync(keyFile, "utf8").trim() !== indexnow.key) add("error", "site", "indexnow-key", "IndexNow key file 內容不符");
      if (indexnow.keyLocation !== `${ORIGIN}/${indexnow.key}.txt`) add("warn", "site", "indexnow-location", "keyLocation 與站點不符");
    } catch (error) {
      add("error", "site", "indexnow-json", error.message);
    }
  } else {
    add("warn", "site", "indexnow-missing", "未設定 IndexNow");
  }

  // Live-only response checks.
  if (LIVE) {
    for (const url of sitemapUrls.slice(0, 3)) {
      const response = await httpGet(url);
      if (String(response.headers["x-robots-tag"] || "").includes("noindex")) {
        add("error", url, "x-robots-tag", "X-Robots-Tag 包含 noindex");
      }
      if (!String(response.headers["content-type"] || "").includes("text/html")) {
        add("warn", url, "content-type", `content-type 不是 text/html：${response.headers["content-type"]}`);
      }
    }
    const missing = await httpGet(`${ORIGIN}/__seo-audit-missing-${Date.now()}/`);
    if (missing.status !== 404) add("warn", "site", "soft-404", `不存在的 URL 回應 HTTP ${missing.status}（預期 404）`);
    const www = await httpGet(`https://www.${HOST}/`);
    if (!(www.status >= 300 && www.status < 400)) add("warn", "site", "www-redirect", `www 沒有 redirect（HTTP ${www.status || www.error}）`);
  }

  const errorCount = findings.filter((finding) => finding.level === "error").length;
  const warningCount = findings.filter((finding) => finding.level === "warn").length;
  const report = {
    generatedAt: new Date().toISOString(),
    generatedAtHkt: nowHkt(),
    mode: LIVE ? "live" : "local",
    origin: ORIGIN,
    pages: goodPages,
    findings: findings.sort((a, b) => (a.level === b.level ? 0 : a.level === "error" ? -1 : 1)),
    summary: { errors: errorCount, warnings: warningCount },
    notes: [],
  };

  console.log(`SEO audit (${report.mode}) — ${goodPages.length} pages — ${errorCount} errors · ${warningCount} warnings`);
  for (const finding of report.findings) {
    console.log(`  [${finding.level}] ${finding.check} ${finding.page} — ${finding.message}`);
  }
  if (REPORT) {
    writeReport(report);
    console.log("Wrote seo/reports/latest.md + latest.json");
  }
  if (errorCount) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
