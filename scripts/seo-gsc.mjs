#!/usr/bin/env node
/**
 * Google Search Console report for 糖糖 TONG TONG.
 *
 *   node scripts/seo-gsc.mjs            # print a summary
 *   node scripts/seo-gsc.mjs --report   # also write seo/reports/gsc-latest.{md,json}
 *   node scripts/seo-gsc.mjs --no-inspect   # skip URL Inspection calls (faster)
 *
 * Auth: OAuth token at GSC_TOKEN_FILE (default: ../.secrets/tangtang-gsc-token.json
 * relative to this repo). The token is kept OUT of the repo by design.
 * Scopes: webmasters + siteverification. Search Console API must be enabled in
 * the OAuth project (enabled 2026-12-21 for project ai-tong-lu-ren-yt).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARGS = new Set(process.argv.slice(2));
const REPORT = ARGS.has("--report");
const NO_INSPECT = ARGS.has("--no-inspect");
const SITE_URL = "https://tangtangtongtong.ai/";
const ENCODED_SITE = encodeURIComponent(SITE_URL);
const TOKEN_FILE =
  process.env.GSC_TOKEN_FILE || path.resolve(ROOT, "..", ".secrets", "tangtang-gsc-token.json");

function isoDate(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Hong_Kong" }).format(date);
}

function hkNow() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date())
    .replace(",", "");
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getAccessToken(tokenFile) {
  const token = JSON.parse(fs.readFileSync(tokenFile, "utf8"));
  const expiry = token.expiry ? new Date(token.expiry).getTime() : 0;
  if (token.token && expiry > Date.now() + 60000) return { token, accessToken: token.token };

  const body = new URLSearchParams({
    client_id: token.client_id,
    client_secret: token.client_secret,
    refresh_token: token.refresh_token,
    grant_type: "refresh_token",
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(30000),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`OAuth refresh failed: HTTP ${response.status} ${JSON.stringify(payload).slice(0, 300)}`);
  }
  token.token = payload.access_token;
  token.expiry = new Date(Date.now() + (payload.expires_in || 3600) * 1000).toISOString();
  fs.writeFileSync(tokenFile, JSON.stringify(token, null, 2) + "\n");
  fs.chmodSync(tokenFile, 0o600);
  return { token, accessToken: token.token };
}

async function api(accessToken, method, url, body, timeoutMs = 45000) {
  const response = await fetch(url, {
    method,
    headers: {
      authorization: `Bearer ${accessToken}`,
      ...(body ? { "content-type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text.slice(0, 300);
  }
  if (!response.ok) {
    throw new Error(`${method} ${url} → HTTP ${response.status}: ${text.slice(0, 400)}`);
  }
  return data;
}

function inspectionSummary(result) {
  const inspection = result?.inspectionResult || {};
  const index = inspection.indexStatusResult || {};
  const rich = inspection.richResultsResult || {};
  return {
    url: index.userCanonical || inspection.inspectionResultLink || "",
    coverageState: index.coverageState || "(unknown)",
    verdict: index.verdict || "",
    lastCrawlTime: index.lastCrawlTime || null,
    googleCanonical: index.googleCanonical || null,
    pageFetchState: index.pageFetchState || null,
    indexingState: index.indexingState || null,
    robotsTxtState: index.robotsTxtState || null,
    richResultTypes: (rich.detectedItems || []).map((item) => item.richResultType).filter(Boolean),
    richVerdict: rich.verdict || null,
    inspectionLink: inspection.inspectionResultLink || null,
  };
}

function renderMarkdown(report) {
  const lines = [];
  lines.push("# Google Search Console — 糖糖 TONG TONG");
  lines.push("");
  lines.push(`- 時間：${report.generatedAtHkt}（HKT）`);
  lines.push(`- Resource：${SITE_URL}`);
  lines.push(`- Indexed：**${report.summary.indexed}/${report.summary.total}**`);
  lines.push("");
  lines.push("## Index status（URL Inspection API）");
  lines.push("");
  lines.push("| URL | Coverage state | Last crawl | Rich results |");
  lines.push("|---|---|---|---|");
  for (const item of report.inspections) {
    lines.push(
      `| ${item.url.replace(SITE_URL, "/")} | ${item.coverageState} | ${item.lastCrawlTime || "—"} | ${
        item.richResultTypes.length ? item.richResultTypes.join(", ") : "—"
      } |`
    );
  }
  const notIndexed = report.inspections.filter((item) => item.verdict !== "PASS").map((item) => item.url);
  if (notIndexed.length) {
    lines.push("");
    lines.push("**Still not indexed / needs attention:** " + notIndexed.map((u) => `\`${u}\``).join(", "));
  }
  lines.push("");
  lines.push("## Search performance（last 28 days, if any）");
  lines.push("");
  if (!report.performance.queries.length) {
    lines.push("（未有 query 數據 — 新站通常要 1–7 日才開始出現）");
  } else {
    lines.push("| Query | Clicks | Impressions | CTR | Position |");
    lines.push("|---|---:|---:|---:|---:|");
    for (const row of report.performance.queries) {
      lines.push(
        `| ${String(row.keys?.[0] || "").replaceAll("|", "\\|")} | ${row.clicks} | ${row.impressions} | ${(
          row.ctr * 100
        ).toFixed(1)}% | ${row.position.toFixed(1)} |`
      );
    }
  }
  lines.push("");
  lines.push("## Sitemap");
  lines.push("");
  lines.push(`- lastSubmitted: ${report.sitemap.lastSubmitted || "—"}`);
  lines.push(`- lastDownloaded: ${report.sitemap.lastDownloaded || "—"}`);
  lines.push(`- errors: ${report.sitemap.errors ?? "—"} · warnings: ${report.sitemap.warnings ?? "—"}`);
  if (report.sitemap.contents?.length) {
    lines.push("- contents: " + report.sitemap.contents.map((c) => `${c.type} submitted ${c.submitted} / indexed ${c.indexed}`).join(" · "));
  }
  lines.push("");
  lines.push("_由 `node scripts/seo-gsc.mjs --report` 產生；OAuth token 不在 repo。_");
  lines.push("");
  return lines.join("\n");
}

async function main() {
  if (!fs.existsSync(TOKEN_FILE)) {
    console.log(`GSC token not found: ${TOKEN_FILE} — skipping GSC report.`);
    return;
  }
  const { accessToken } = await getAccessToken(TOKEN_FILE);

  const [sitemapList, sites] = await Promise.all([
    api(accessToken, "GET", `https://www.googleapis.com/webmasters/v3/sites/${ENCODED_SITE}/sitemaps`).catch((error) => ({
      error: error.message,
    })),
    api(accessToken, "GET", "https://www.googleapis.com/webmasters/v3/sites").catch((error) => ({ error: error.message })),
  ]);

  const today = new Date();
  const start = new Date(today.getTime() - 28 * 86400000);
  const range = { startDate: isoDate(start), endDate: isoDate(today) };

  const [queryRows, pageRows, totalRows] = await Promise.all(
    [
      ["query", 25],
      ["page", 25],
      [null, 1],
    ].map(([dimension, rowLimit]) =>
      api(accessToken, "POST", `https://www.googleapis.com/webmasters/v3/sites/${ENCODED_SITE}/searchAnalytics/query`, {
        ...range,
        ...(dimension ? { dimensions: [dimension] } : {}),
        rowLimit,
      }).then((data) => data?.rows || [])
      .catch((error) => ({ error: error.message }))
    )
  );

  const sitemapEntries = sitemapList.sitemap || [];
  const sitemap =
    sitemapEntries.find((entry) => String(entry.path || "").endsWith("/sitemap.xml")) || sitemapEntries[0] || {};

  const localSitemap = fs.existsSync(path.join(ROOT, "sitemap.xml"))
    ? fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8")
    : "";
  const urls = [...localSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

  let inspections = [];
  if (!NO_INSPECT) {
    for (const url of urls) {
      try {
        const result = await api(
          accessToken,
          "POST",
          "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
          { inspectionUrl: url, siteUrl: SITE_URL }
        );
        const summary = inspectionSummary(result);
        summary.url = url;
        inspections.push(summary);
      } catch (error) {
        inspections.push({ url, coverageState: "ERROR: " + error.message, verdict: "ERROR", richResultTypes: [] });
      }
      await sleep(150);
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    generatedAtHkt: hkNow(),
    siteUrl: SITE_URL,
    range,
    sites: sites.siteEntry || [],
    sitemap: {
      path: sitemap.path || null,
      lastSubmitted: sitemap.lastSubmitted || null,
      lastDownloaded: sitemap.lastDownloaded || null,
      errors: sitemap.errors ?? null,
      warnings: sitemap.warnings ?? null,
      contents: sitemap.contents || [],
    },
    performance: { queries: Array.isArray(queryRows) ? queryRows : [], pages: Array.isArray(pageRows) ? pageRows : [], totals: Array.isArray(totalRows) ? totalRows : [] },
    inspections,
    summary: {
      total: inspections.length,
      indexed: inspections.filter((item) => item.verdict === "PASS").length,
      notIndexed: inspections.filter((item) => item.verdict !== "PASS").map((item) => item.url),
    },
  };

  console.log(`GSC — ${report.summary.indexed}/${report.summary.total} URLs indexed`);
  for (const item of inspections) {
    console.log(`  ${item.verdict === "PASS" ? "OK " : "WARN"} ${item.url} — ${item.coverageState}${item.richResultTypes.length ? " — " + item.richResultTypes.join(", ") : ""}`);
  }
  if (report.summary.notIndexed.length) console.log("  Not indexed: " + report.summary.notIndexed.join(" "));
  console.log(`  Query rows: ${report.performance.queries.length} · Pages rows: ${report.performance.pages.length}`);
  if (report.sitemap.lastDownloaded) console.log(`  Sitemap: ${report.sitemap.lastDownloaded} · errors ${report.sitemap.errors} · warnings ${report.sitemap.warnings}`);

  if (REPORT) {
    const dir = path.join(ROOT, "seo", "reports");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "gsc-latest.json"), JSON.stringify(report, null, 2) + "\n");
    fs.writeFileSync(path.join(dir, "gsc-latest.md"), renderMarkdown(report));
    console.log("Wrote seo/reports/gsc-latest.md + gsc-latest.json");
  }
}

main().catch((error) => {
  console.error("GSC report failed:", error.stack || error.message || error);
  process.exitCode = 1;
});
