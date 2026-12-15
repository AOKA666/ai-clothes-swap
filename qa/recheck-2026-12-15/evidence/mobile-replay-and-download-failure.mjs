// Independent QA recheck, mobile 390x844 and download-failure simulation.
// The one paid generation already happened on desktop: job 3c00e1f951d94f7ab9584a556e7d7d25.
// Mobile POST /api/swap is intercepted in the test browser and answered with 202 queued
// for THAT real job. The POST does not reach the worker. Polling and result bytes come
// from the live local server. No image is substituted.
import puppeteer from "/workspace/ai-clothes-swap-pipeline/frontend/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import fs from "node:fs";
import crypto from "node:crypto";

const BASE = "http://127.0.0.1:8787";
const JOB = "3c00e1f951d94f7ab9584a556e7d7d25";
const RESULT = "/api/results/7f90eb56ecf043349caec183deb1438c";
const Q = "/workspace/ai-clothes-swap-pipeline/qa/relay-generation-2026-12-15";
const E = "/workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/evidence";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const log = [];
const L = (x) => { log.push(x); console.log(x); };

L("start " + new Date().toISOString());
const jobRes = await fetch(BASE + "/api/swap/" + JOB);
const jobBody = await jobRes.text();
L("preflight GET /api/swap/" + JOB + " -> " + jobRes.status + " " + jobBody);
const resultRes = await fetch(BASE + RESULT);
const resultBuf = Buffer.from(await resultRes.arrayBuffer());
L("preflight GET " + RESULT + " -> " + resultRes.status + " ct=" + resultRes.headers.get("content-type") + " bytes=" + resultBuf.length + " sha256=" + sha(resultBuf));
fs.writeFileSync(E + "/mobile-preflight-result.png", resultBuf);

const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });

async function attach(page, dl, opts) {
  const cdp = await page.createCDPSession();
  await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dl, eventsEnabled: true }).catch(async (e) => {
    L("Browser.setDownloadBehavior failed: " + e.message);
    await cdp.send("Page.setDownloadBehavior", { behavior: "allow", downloadPath: dl });
  });
  const net = [];
  const consoleMsgs = [];
  const pageErrors = [];
  const counts = { interceptedPost: 0, forwardedPost: 0 };
  page.on("console", (m) => consoleMsgs.push(m.type() + ": " + m.text()));
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  if (opts.interceptPost) {
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const p = new URL(req.url()).pathname;
      if (req.method() === "POST" && p === "/api/swap") {
        counts.interceptedPost++;
        net.push("INTERCEPTED (not sent to worker) POST /api/swap; replied 202 queued job " + JOB);
        req.respond({
          status: 202,
          contentType: "application/json; charset=utf-8",
          body: JSON.stringify({ job_id: JOB, status: "queued", result_url: null, error_code: null }),
        });
        return;
      }
      if (req.method() === "POST") {
        counts.forwardedPost++;
        net.push("UNEXPECTED POST aborted " + p);
        req.abort();
        return;
      }
      if (p.startsWith("/api/")) net.push("REQ " + req.method() + " " + p);
      req.continue();
    });
  } else {
    page.on("request", (req) => {
      const p = new URL(req.url()).pathname;
      if (req.method() === "POST" && p === "/api/swap") counts.forwardedPost++;
      if (p.startsWith("/api/") || req.method() === "POST") net.push("REQ " + req.method() + " " + p);
    });
  }
  page.on("response", async (r) => {
    const p = new URL(r.url()).pathname;
    if (!p.startsWith("/api/")) return;
    let extra = "";
    const ct = r.headers()["content-type"] || "";
    if (ct.includes("json")) {
      try { extra = " body=" + (await r.text()).slice(0, 400); } catch { extra = " body_unreadable"; }
    } else if (ct.startsWith("image/")) {
      try {
        const buf = await r.buffer();
        extra = " bytes=" + buf.length + " sha256=" + sha(buf);
      } catch { extra = " image_unreadable"; }
    }
    net.push("RES " + r.status() + " " + r.request().method() + " " + p + " ct=" + ct + extra);
  });
  return { net, consoleMsgs, pageErrors, counts };
}

async function snap(page, name, full = false) {
  const st = await page.evaluate(() => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        text: (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 220),
        top: Math.round(r.top),
        bottom: Math.round(r.bottom),
        inView: r.bottom > 0 && r.top < innerHeight && r.width > 0,
        fullyInView: r.top >= 0 && r.bottom <= innerHeight && r.width > 0,
      };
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
    const err = [...document.querySelectorAll(".slot, .field-error, [role='alert']")].map((el) => box(el)).filter(Boolean);
    return {
      state: document.querySelector("#swap-form")?.getAttribute("data-state"),
      status: document.querySelector(".action .status span")?.textContent,
      statusBox: box(document.querySelector(".action .status")),
      frames,
      downloadBtn: box(document.querySelector("[data-download]")),
      anotherBtn: box(document.querySelector("[data-another]")),
      banner: document.getElementById("out-banner")?.innerText.replace(/\s+/g, " ") || null,
      bannerBox: box(document.getElementById("out-banner")),
      scrollY: Math.round(scrollY),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth,
      innerHeight,
      consentChecked: document.getElementById("consent")?.checked,
      submitDisabled: document.querySelector('button[type="submit"]')?.disabled,
      outfitSlot: box(document.querySelector("#outfit-file")?.closest(".slot") || null),
    };
  });
  L("[" + name + "] " + JSON.stringify(st));
  await page.screenshot({ path: E + "/screenshots/" + name + ".png", fullPage: full });
  return st;
}

async function upload(page, key, file) {
  const input = await page.$("#" + key + "-file");
  await input.uploadFile(file);
  await sleep(900);
}

async function waitFinal(page) {
  for (let i = 0; i < 40; i++) {
    const state = await page.$eval("#swap-form", (el) => el.getAttribute("data-state"));
    if (["success", "generation_failed", "generation_timeout", "service_unavailable", "content_rejected", "quota_reached", "result_expired"].includes(state)) return state;
    await sleep(500);
  }
  return await page.$eval("#swap-form", (el) => el.getAttribute("data-state"));
}

// ---------- mobile replay ----------
{
  const DL = E + "/downloads/mobile";
  fs.mkdirSync(DL, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const mon = await attach(page, DL, { interceptPost: true });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(400);
  await page.evaluate(() => window.scrollTo(0, 0));
  await snap(page, "50-mobile-empty");
  await upload(page, "person", Q + "/input-person-look00.jpg");
  await snap(page, "51-mobile-person");
  await upload(page, "outfit", Q + "/input-outfit-blazer.png");
  await snap(page, "52-mobile-both-no-consent");
  await page.click("#consent");
  await sleep(400);
  await snap(page, "53-mobile-ready");
  await page.click('button[type="submit"]');
  const final = await waitFinal(page);
  L("mobile final state=" + final);
  // Do not scroll before this screenshot: record where the viewport landed.
  await snap(page, "54-mobile-success-viewport");
  await snap(page, "55-mobile-success-fullpage", true);
  await page.evaluate(() => {
    const el = document.querySelector(".compare") || document.querySelector("img.result-image");
    if (el) el.scrollIntoView({ block: "center" });
  });
  await sleep(400);
  await snap(page, "56-mobile-success-compare");
  const resultHandle = await page.$("img.result-image");
  if (resultHandle) await resultHandle.screenshot({ path: E + "/screenshots/57-mobile-result-element.png" });
  const dlBtn = await page.$("[data-download]");
  if (dlBtn) {
    await dlBtn.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await sleep(200);
    await dlBtn.click();
    await sleep(2500);
  }
  await snap(page, "58-mobile-after-download");
  const files = fs.readdirSync(DL);
  L("mobile download dir: " + JSON.stringify(files));
  for (const f of files) {
    const buf = fs.readFileSync(DL + "/" + f);
    L("mobile download " + f + " bytes=" + buf.length + " sha256=" + sha(buf));
  }
  L("mobile counts " + JSON.stringify(mon.counts));
  L("mobile console " + JSON.stringify(mon.consoleMsgs));
  L("mobile pageErrors " + JSON.stringify(mon.pageErrors));
  L("mobile network:\n" + mon.net.join("\n"));
  await page.close();
}

// ---------- download failure simulation on desktop, replaying the same real job ----------
{
  const DL = E + "/downloads/desktop-failure-sim";
  fs.mkdirSync(DL, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const mon = await attach(page, DL, { interceptPost: true });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  await upload(page, "person", Q + "/input-person-look00.jpg");
  await upload(page, "outfit", Q + "/input-outfit-blazer.png");
  await page.click("#consent");
  await sleep(300);
  await page.click('button[type="submit"]');
  const final = await waitFinal(page);
  L("download-failure setup final state=" + final);
  await snap(page, "20-desktop-success-before-download-failure-sim");

  // Simulation: the success state caches the result blob, so a failed result fetch
  // would not be used by Download. Force the client download step to throw.
  await page.evaluate(() => {
    window.__qaDownloadSim = "URL.createObjectURL throws";
    URL.createObjectURL = function () { throw new Error("qa simulated download failure"); };
  });
  const before = fs.readdirSync(DL);
  const dlBtn = await page.$("[data-download]");
  if (dlBtn) {
    await dlBtn.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await dlBtn.click();
    await sleep(1500);
  }
  const after = fs.readdirSync(DL);
  L("download-failure sim files before=" + JSON.stringify(before) + " after=" + JSON.stringify(after));
  await snap(page, "21-desktop-download-failure-sim");
  await snap(page, "22-desktop-download-failure-sim-fullpage", true);
  L("download-failure counts " + JSON.stringify(mon.counts));
  L("download-failure console " + JSON.stringify(mon.consoleMsgs));
  L("download-failure pageErrors " + JSON.stringify(mon.pageErrors));
  L("download-failure network:\n" + mon.net.join("\n"));
  await page.close();
}

// ---------- mobile download failure simulation ----------
{
  const DL = E + "/downloads/mobile-failure-sim";
  fs.mkdirSync(DL, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const mon = await attach(page, DL, { interceptPost: true });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  await upload(page, "person", Q + "/input-person-look00.jpg");
  await upload(page, "outfit", Q + "/input-outfit-blazer.png");
  await page.click("#consent");
  await sleep(300);
  await page.click('button[type="submit"]');
  const final = await waitFinal(page);
  L("mobile download-failure setup final state=" + final);
  await page.evaluate(() => {
    URL.createObjectURL = function () { throw new Error("qa simulated download failure"); };
  });
  const dlBtn = await page.$("[data-download]");
  if (dlBtn) {
    await dlBtn.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await sleep(200);
    await dlBtn.click();
    await sleep(1500);
  }
  L("mobile download-failure files " + JSON.stringify(fs.readdirSync(DL)));
  await snap(page, "59-mobile-download-failure-sim");
  L("mobile download-failure counts " + JSON.stringify(mon.counts));
  L("mobile download-failure console " + JSON.stringify(mon.consoleMsgs));
  L("mobile download-failure pageErrors " + JSON.stringify(mon.pageErrors));
  L("mobile download-failure network:\n" + mon.net.join("\n"));
  await page.close();
}

// ---------- mobile outfit format error at scroll top ----------
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await attach(page, E + "/downloads/mobile", { interceptPost: true });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  await page.evaluate(() => window.scrollTo(0, 0));
  await upload(page, "outfit", "/workspace/qa-acs-fixtures/unsupported.gif");
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(300);
  const err = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll("*")].filter((el) => (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && /isn't supported/.test(n.textContent || ""))));
    return nodes.slice(0, 4).map((el) => {
      const r = el.getBoundingClientRect();
      return { text: el.textContent.replace(/\s+/g, " ").trim().slice(0, 180), top: Math.round(r.top), bottom: Math.round(r.bottom), fullyInView: r.top >= 0 && r.bottom <= innerHeight };
    });
  });
  L("outfit error at scroll top " + JSON.stringify(err) + " scrollY=" + await page.evaluate(() => scrollY));
  await page.screenshot({ path: E + "/screenshots/60-mobile-outfit-error-scrolltop.png" });
  await page.evaluate(() => window.scrollBy(0, 140));
  await sleep(200);
  await page.screenshot({ path: E + "/screenshots/61-mobile-outfit-error-after-small-scroll.png" });
  L("after small scroll scrollY=" + await page.evaluate(() => scrollY));
  await page.close();
}

await browser.close();
fs.writeFileSync(E + "/mobile-replay-and-download-failure.txt", log.join("\n") + "\n");
L("done");
