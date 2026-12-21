#!/usr/bin/env node
/**
 * Scaffold a new classroom post:
 *   npm run new:post -- --title "我的新教學" --slug my-new-lesson --category "AI MV" [--cover assets/images/hero-rain-900.webp]
 *
 * Then write the Markdown body, run `npm run build:content`, review the diff, and commit.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function arg(name, fallback = "") {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const usage = `用法：
  npm run new:post -- --title "文章標題" --slug my-new-lesson --category "AI MV" [--cover assets/images/hero-rain-900.webp]

提示：
  • slug 只可以用小寫英文字母、數字及 hyphen；同時會成為資料夾名稱。
  • 寫完內容後跑：npm run build:content
  • 發布前檢查：npm run check:content
`;

const title = arg("title");
const slug = arg("slug");
const category = arg("category", "AI MV");
const cover = arg("cover", "assets/images/hero-rain-900.webp");

if (!title || !slug) {
  console.log(usage);
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error("slug 只可以用小寫英文字母、數字及 hyphen。");
  process.exit(1);
}

const target = path.join(ROOT, "content", "blog", `${slug}.md`);
if (fs.existsSync(target)) {
  console.error(`已存在：${path.relative(ROOT, target)}`);
  process.exit(1);
}
if (!fs.existsSync(path.join(ROOT, cover))) {
  console.error(`找不到封面圖：${cover}`);
  process.exit(1);
}

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Hong_Kong" });
const q = JSON.stringify;
const frontmatter = [
  "---",
  `title: ${q(title)}`,
  `slug: ${q(slug)}`,
  `date: ${q(today)}`,
  "order: 1",
  `category: ${q(category)}`,
  "tags: []",
  `cover: ${q(cover)}`,
  `coverAlt: ${q("請填寫封面圖的 alt 文字")}`,
  `summary: ${q("一至兩句文章摘要，會顯示在 Blog 列表與搜尋結果。")}`,
  `topicCost: ${q("請填：本篇主題成本（例如 約 HK$300 / HK$0 新增）")}`,
  `topicCostDetail: ${q("請填：credits、估算範圍及資料是否齊全")}`,
  `topicCostTip: ${q("請填：讀者用最少錢的具體做法")}`,
  "---",
  "",
  "> 在這裡寫引言。",
  "",
  "## 第一個小標題",
  "",
  "在這裡寫內容。",
  "",
].join("\n");

fs.writeFileSync(target, frontmatter, "utf8");
console.log(`已建立：${path.relative(ROOT, target)}`);
console.log("下一步：寫好內容 → npm run build:content → npm run check:content");
