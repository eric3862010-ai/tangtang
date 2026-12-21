#!/usr/bin/env node
/**
 * Submit the sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep …).
 *
 *   npm run seo:indexnow              # submit every URL in sitemap.xml
 *   npm run seo:indexnow -- --dry-run # print the payload, do not send
 *
 * The key file lives at the repository root (served by GitHub Pages):
 *   <key>.txt          contains the key
 *   seo/indexnow.json  host, key, keyLocation, last submission state
 *
 * Run this AFTER GitHub Pages has deployed the key file. A 200/202 response
 * means IndexNow accepted the submission.
 */

import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import dns from "node:dns/promises";
import net from "node:net";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const WAIT = args.has("--wait");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function lookup(hostname, options, callback) {
  if (net.isIP(hostname)) return callback(null, hostname, hostname.includes(":") ? 6 : 4);
  dns
    .resolve4(hostname)
    .then((addresses) => {
      if (!addresses.length) return callback(new Error(`no A record for ${hostname}`));
      if (options && options.all) return callback(null, addresses.map((address) => ({ address, family: 4 })));
      return callback(null, addresses[0], 4);
    })
    .catch((error) => callback(error));
}

function request(url, { method = "GET", body = null, timeout = 30000 } = {}) {
  return new Promise((resolve) => {
    const u = new URL(url);
    let settled = false;
    const done = (value) => {
      if (!settled) {
        settled = true;
        resolve(value);
      }
    };
    const bytes = body ? Buffer.from(body, "utf8") : null;
    const req = https.request(
      {
        hostname: u.hostname,
        port: 443,
        path: u.pathname + u.search,
        method,
        timeout,
        lookup,
        headers: {
          "user-agent": "TangtangSEO-IndexNow/1.0 (+https://tangtangtongtong.ai/)",
          accept: "*/*",
          ...(bytes
            ? {
                "content-type": "application/json; charset=utf-8",
                "content-length": bytes.length,
              }
            : {}),
        },
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () =>
          done({ status: res.statusCode || 0, headers: res.headers, body: Buffer.concat(chunks).toString("utf8") })
        );
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", (error) => done({ status: 0, error: error.message, body: "" }));
    if (bytes) req.write(bytes);
    req.end();
  });
}

function readState() {
  const statementFile = path.join(ROOT, "seo", "indexnow.json");
  return JSON.parse(fs.readFileSync(statementFile, "utf8"));
}

function writeState(state) {
  fs.writeFileSync(path.join(ROOT, "seo", "indexnow.json"), JSON.stringify(state, null, 2) + "\n");
}

function appendLog(entry) {
  const logFile = path.join(ROOT, "seo", "indexnow-log.json");
  let log = [];
  if (fs.existsSync(logFile)) {
    try {
      log = JSON.parse(fs.readFileSync(logFile, "utf8"));
    } catch {
      log = [];
    }
  }
  log.push(entry);
  fs.writeFileSync(logFile, JSON.stringify(log.slice(-50), null, 2) + "\n");
}

async function main() {
  const state = readState();
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(state.key || "")) throw new Error("seo/indexnow.json: invalid key");
  if (!state.host || !state.keyLocation || !state.endpoint) throw new Error("seo/indexnow.json: missing host/keyLocation/endpoint");

  const keyFile = path.join(ROOT, `${state.key}.txt`);
  if (!fs.existsSync(keyFile)) throw new Error(`missing key file at repo root: ${state.key}.txt`);
  if (fs.readFileSync(keyFile, "utf8").trim() !== state.key) throw new Error(`${state.key}.txt does not contain the key`);

  const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
  if (!urlList.length) throw new Error("sitemap.xml has no <loc> entries");
  for (const url of urlList) {
    if (!url.startsWith(`https://${state.host}/`)) throw new Error(`URL is not on ${state.host}: ${url}`);
  }

  const payload = { host: state.host, key: state.key, keyLocation: state.keyLocation, urlList };
  console.log(`IndexNow: ${urlList.length} URLs → ${state.endpoint}`);
  if (DRY) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  // The key file must be readable before the submission is meaningful.
  let keyCheck = await request(state.keyLocation);
  if (WAIT) {
    for (let attempt = 1; attempt <= 30 && (keyCheck.status !== 200 || keyCheck.body.trim() !== state.key); attempt += 1) {
      console.log(`Waiting for the key file to go live… attempt ${attempt} (HTTP ${keyCheck.status || keyCheck.error})`);
      await sleep(10000);
      keyCheck = await request(state.keyLocation);
    }
  }
  if (keyCheck.status !== 200 || keyCheck.body.trim() !== state.key) {
    throw new Error(`keyLocation is not live yet (${state.keyLocation} → HTTP ${keyCheck.status || keyCheck.error}). Deploy first.`);
  }

  const response = await request(state.endpoint, { method: "POST", body: JSON.stringify(payload) });
  const ok = response.status === 200 || response.status === 202;
  const entry = {
    at: new Date().toISOString(),
    urlCount: urlList.length,
    status: response.status,
    accepted: ok,
    response: (response.body || response.error || "").slice(0, 500),
  };
  state.lastSubmittedAt = entry.at;
  state.lastStatus = response.status;
  state.submittedUrls = urlList.length;
  writeState(state);
  appendLog(entry);
  console.log(JSON.stringify(entry, null, 2));
  if (!ok) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`IndexNow failed: ${error.message}`);
  process.exitCode = 1;
});
