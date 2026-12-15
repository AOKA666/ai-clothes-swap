// PM r2: show the EXISTING real result in the page success state without a new generation.
// Only the browser's POST /api/swap is answered locally with the existing job's REAL status body
// (fetched beforehand via GET /api/swap/:job_id). Polling and result bytes come from the live server.
// No image is fabricated. No POST reaches the worker.
import puppeteer from "/workspace/ai-clothes-swap-pipeline/frontend/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import fs from "node:fs";
import crypto from "node:crypto";
const BASE = "http://127.0.0.1:8787";
const JOB = "3ec5dbc69d7d41ecb376a88a57ec5aa7";
const Q = "/workspace/ai-clothes-swap-pipeline/qa/relay-generation-2026-12-15";
const E = "/workspace/ai-clothes-swap-pipeline/pm-gate/r2/evidence";
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const log = [];
const L = (x) => { log.push(x); console.log(x); };

const jobRes = await fetch(BASE + "/api/swap/" + JOB);
const jobBody = await jobRes.text();
L("Preflight GET /api/swap/" + JOB + " -> " + jobRes.status + " " + jobBody);

const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });

async function run(label, vp, mode) {
  L("\n===== " + label + " " + vp.width + "x" + vp.height + " | replay mode: " + mode + " =====");
  const dl = E + "/downloads/" + label;
  fs.mkdirSync(dl, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport(vp);
  const cdp = await page.createCDPSession();
  await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dl, eventsEnabled: true }).catch(async (e) => { L("Browser.setDownloadBehavior failed: " + e.message); await cdp.send("Page.setDownloadBehavior", { behavior: "allow", downloadPath: dl }); });
  const net = [];
  const errors = [];
  let intercepted = 0;
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    if (req.method() === "POST" && new URL(u).pathname === "/api/swap") {
      intercepted++;
      net.push("INTERCEPTED (not sent to worker) POST /api/swap; replied locally with existing job status");
      const body = mode === "queued" ? JSON.stringify({ job_id: JOB, status: "queued", result_url: null, error_code: null }) : jobBody;
      req.respond({ status: mode === "queued" ? 202 : 200, contentType: "application/json; charset=utf-8", body });
      return;
    }
    if (req.method() === "POST") net.push("UNEXPECTED POST " + u + " (aborted)");
    if (req.method() === "POST") { req.abort(); return; }
    req.continue();
  });
  page.on("response", (r) => { const p = new URL(r.url()).pathname; if (p.startsWith("/api/")) net.push(r.status() + " " + r.request().method() + " " + p + " ct=" + (r.headers()["content-type"] || "")); });

  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  const snap = async (name, full = false) => {
    const st = await page.evaluate(() => {
      const inView = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0; };
      const frames = [...document.querySelectorAll(".compare .frame")].map(f => {
        const img = f.querySelector("img");
        return { label: f.querySelector(".frame-label span")?.textContent, img: img ? { cls: img.className, src: img.getAttribute("src"), natural: img.naturalWidth + "x" + img.naturalHeight, complete: img.complete } : null, msg: f.querySelector(".frame-msg span:last-child")?.textContent || null };
      });
      const dlb = document.querySelector("[data-download]");
      return {
        state: document.querySelector("#swap-form")?.getAttribute("data-state"),
        status: document.querySelector(".action .status span")?.textContent,
        frames,
        downloadBtn: dlb ? { text: dlb.textContent.trim(), inViewport: inView(dlb) } : null,
        anotherBtn: document.querySelector("[data-another]")?.textContent.trim() || null,
        banner: document.getElementById("out-banner")?.innerText.replace(/\s+/g, " ") || null,
        purchase: [...document.querySelectorAll("a,button")].filter(e => /buy|upgrade|checkout|pricing|subscribe|purchase/i.test(e.textContent + " " + (e.getAttribute("href") || ""))).length,
        scrollWidth: document.documentElement.scrollWidth, innerWidth
      };
    });
    L("[" + name + "] " + JSON.stringify(st));
    await page.screenshot({ path: E + "/screenshots/" + label + "-" + name + ".png", fullPage: full });
    return st;
  };
  await snap("1-empty");
  const up = async (key, file) => { const i = await page.$("#" + key + "-file"); await i.uploadFile(Q + "/" + file); await sleep(900); };
  await up("person", "input-person-look00.jpg");
  await snap("2-person");
  await up("outfit", "input-outfit-blazer.png");
  await page.click("#consent");
  await sleep(300);
  await snap("3-ready");
  const t0 = Date.now();
  await page.click(".action .btn-primary");
  try {
    await page.waitForFunction(() => ["success", "generation_failed", "service_unavailable", "result_expired", "generation_timeout"].includes(document.querySelector("#swap-form").getAttribute("data-state")), { timeout: 60000 });
  } catch (e) { L("wait success timeout: " + e.message); }
  await sleep(1200);
  L("time from click to settled: " + (Date.now() - t0) + " ms");
  await snap("4-success-viewport");
  await snap("5-success-fullpage", true);
  // scroll result into view for a close look
  await page.evaluate(() => document.querySelector(".compare")?.scrollIntoView({ block: "center" }));
  await sleep(300);
  await snap("6-success-compare");
  const resultEl = await page.$("img.result-image");
  if (resultEl) await resultEl.screenshot({ path: E + "/screenshots/" + label + "-7-result-element.png" });

  // Download via the page button
  const before = fs.readdirSync(dl);
  if (await page.$("[data-download]")) {
    await page.evaluate(() => document.querySelector("[data-download]").scrollIntoView({ block: "center" }));
    await page.click("[data-download]");
    let f = null;
    for (let i = 0; i < 40; i++) { await sleep(250); const now = fs.readdirSync(dl).filter(x => !x.endsWith(".crdownload") && !before.includes(x)); if (now.length) { f = now[0]; break; } }
    await sleep(500);
    if (f) {
      const buf = fs.readFileSync(dl + "/" + f);
      L("DOWNLOAD file=" + dl + "/" + f + " bytes=" + buf.length + " sha256=" + sha(buf) + " magic=" + buf.subarray(0, 8).toString("hex"));
    } else L("DOWNLOAD: no file appeared in " + dl + " ; dir=" + JSON.stringify(fs.readdirSync(dl)));
    await snap("8-after-download");
  } else L("DOWNLOAD: no download button present");
  L("intercepted POST count=" + intercepted);
  L("network:\n  " + net.join("\n  "));
  L("page errors: " + JSON.stringify(errors));
  await page.close();
}

// Desktop: replay POST as the job's real current status (succeeded) -> page calls succeed() -> fetches real result.
await run("desktop", { width: 1280, height: 900 }, "succeeded");
// Mobile: replay POST as 202 queued -> page polls real GET /api/swap/:job_id -> succeeded -> fetches real result.
await run("mobile", { width: 390, height: 844, isMobile: true, hasTouch: true }, "queued");

await browser.close();
const h = await (await fetch(BASE + "/api/health")).text();
L("\nPost-check GET /api/health -> " + h);
fs.writeFileSync(E + "/browser-success-download.txt", "# PM r2 browser success-state and download walkthrough — " + new Date().toString() + "\n" + log.join("\n") + "\n");
