// Independent QA recheck: one real page submit on desktop. No request interception.
import puppeteer from "/workspace/ai-clothes-swap-pipeline/frontend/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import fs from "node:fs";
import crypto from "node:crypto";

const BASE = "http://127.0.0.1:8787";
const Q = "/workspace/ai-clothes-swap-pipeline/qa/relay-generation-2026-12-15";
const E = "/workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/evidence";
const DL = E + "/downloads/desktop";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const log = [];
const L = (x) => { log.push(x); console.log(x); };

L("start " + new Date().toISOString());
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
const cdp = await page.createCDPSession();
await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: DL, eventsEnabled: true }).catch(async (e) => {
  L("Browser.setDownloadBehavior failed: " + e.message);
  await cdp.send("Page.setDownloadBehavior", { behavior: "allow", downloadPath: DL });
});

const net = [];
const consoleMsgs = [];
const pageErrors = [];
let postCount = 0;
page.on("console", (m) => consoleMsgs.push(m.type() + ": " + m.text()));
page.on("pageerror", (e) => pageErrors.push(String(e)));
page.on("request", (req) => {
  const p = new URL(req.url()).pathname;
  if (req.method() === "POST" && p === "/api/swap") postCount++;
  if (p.startsWith("/api/") || req.method() === "POST") net.push("REQ " + req.method() + " " + p);
});
page.on("response", async (r) => {
  const p = new URL(r.url()).pathname;
  if (!p.startsWith("/api/")) return;
  let extra = "";
  const ct = r.headers()["content-type"] || "";
  if (ct.includes("json")) {
    try { extra = " body=" + (await r.text()).slice(0, 500); } catch (e) { extra = " body_unreadable"; }
  } else if (ct.startsWith("image/")) {
    try {
      const buf = await r.buffer();
      extra = " bytes=" + buf.length + " sha256=" + sha(buf);
      if (p.startsWith("/api/results/")) fs.writeFileSync(E + "/desktop-result-from-page-response.png", buf);
    } catch (e) { extra = " image_unreadable"; }
  }
  net.push("RES " + r.status() + " " + r.request().method() + " " + p + " ct=" + ct + extra);
});

async function snap(name, full = false) {
  const st = await page.evaluate(() => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { text: (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 180), top: Math.round(r.top), bottom: Math.round(r.bottom), inView: r.bottom > 0 && r.top < innerHeight && r.width > 0, fullyInView: r.top >= 0 && r.bottom <= innerHeight && r.width > 0 };
    };
    const frames = [...document.querySelectorAll(".compare .frame")].map((f) => {
      const img = f.querySelector("img");
      return {
        label: f.querySelector(".frame-label span")?.textContent || null,
        img: img ? { cls: img.className, src: img.getAttribute("src"), natural: img.naturalWidth + "x" + img.naturalHeight, complete: img.complete } : null,
        msg: f.querySelector(".frame-msg span:last-child")?.textContent || null,
        box: box(f),
      };
    });
    return {
      state: document.querySelector("#swap-form")?.getAttribute("data-state"),
      status: document.querySelector(".action .status span")?.textContent,
      statusBox: box(document.querySelector(".action .status")),
      frames,
      downloadBtn: box(document.querySelector("[data-download]")),
      anotherBtn: box(document.querySelector("[data-another]")),
      banner: document.getElementById("out-banner")?.innerText.replace(/\s+/g, " ") || null,
      scrollY: Math.round(scrollY),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth,
      innerHeight,
      consentChecked: document.getElementById("consent")?.checked,
      submitDisabled: document.querySelector('button[type="submit"]')?.disabled,
    };
  });
  L("[" + name + "] " + JSON.stringify(st));
  await page.screenshot({ path: E + "/screenshots/" + name + ".png", fullPage: full });
  return st;
}

await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await sleep(400);
await snap("01-desktop-empty");

const person = await page.$("#person-file");
await person.uploadFile(Q + "/input-person-look00.jpg");
await sleep(800);
await snap("02-desktop-person");

const outfit = await page.$("#outfit-file");
await outfit.uploadFile(Q + "/input-outfit-blazer.png");
await sleep(800);
await snap("03-desktop-both-no-consent");

await page.click("#consent");
await sleep(400);
await snap("04-desktop-ready");

const before = postCount;
L("POST /api/swap count before click: " + before);
const clickedAt = Date.now();
await page.click('button[type="submit"]');
await sleep(1200);
await snap("05-desktop-after-submit");

let final = null;
for (let i = 0; i < 90; i++) {
  const state = await page.$eval("#swap-form", (el) => el.getAttribute("data-state"));
  if (["success", "generation_failed", "generation_timeout", "service_unavailable", "content_rejected", "quota_reached", "result_expired"].includes(state)) {
    final = state;
    break;
  }
  await sleep(1500);
}
L("final state=" + final + " elapsed_ms=" + (Date.now() - clickedAt) + " postCount=" + postCount);
await snap("06-desktop-final-viewport");
await snap("07-desktop-final-fullpage", true);

if (final === "success") {
  const resultHandle = await page.$("img.result-image");
  if (resultHandle) {
    await resultHandle.screenshot({ path: E + "/screenshots/08-desktop-result-element.png" });
  }
  const compare = await page.$(".compare");
  if (compare) {
    await compare.screenshot({ path: E + "/screenshots/09-desktop-compare.png" });
  }
  const dlBtn = await page.$("[data-download]");
  if (dlBtn) {
    await dlBtn.click();
    await sleep(2500);
  }
  await snap("10-desktop-after-download");
  const files = fs.readdirSync(DL);
  L("download dir: " + JSON.stringify(files));
  for (const f of files) {
    const buf = fs.readFileSync(DL + "/" + f);
    L("download " + f + " bytes=" + buf.length + " sha256=" + sha(buf));
  }
}

L("console: " + JSON.stringify(consoleMsgs));
L("pageErrors: " + JSON.stringify(pageErrors));
L("network:\n" + net.join("\n"));
L("POST /api/swap count total: " + postCount);
fs.writeFileSync(E + "/desktop-real-generation.txt", log.join("\n") + "\n");
await browser.close();
