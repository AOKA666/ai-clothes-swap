// Local browser checks for the home tool states (engineering self-check, NOT QA).
// Uses the local wrangler dev server at BASE (default http://127.0.0.1:8787).
// Error states that the backend cannot produce yet (quota pending, provider pending) are produced by
// intercepting the API response in the test browser only. The success state is NOT simulated.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.env.BASE || "http://127.0.0.1:8787";
const here = path.dirname(fileURLToPath(import.meta.url));
const shots = path.join(here, "..", "checks", "screenshots");
fs.mkdirSync(shots, { recursive: true });
const FX = "/tmp/acs/fx";

let pass = 0, fail = 0;
const ok = (c, n, extra = "") => { if (c) { pass++; console.log("PASS", n); } else { fail++; console.log("FAIL", n, extra); } };

const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });

const analyticsRequests = [];
const controlledAnalyticsRequest = (url) => {
  const parsed = new URL(url);
  return parsed.hostname === "googletagmanager.com" ||
    parsed.hostname.endsWith(".googletagmanager.com") ||
    parsed.hostname === "clarity.ms" ||
    parsed.hostname.endsWith(".clarity.ms") ||
    parsed.hostname === "plausible.shipsolo.io" ||
    parsed.pathname === "/js/script.js" && parsed.hostname.includes("plausible") ||
    parsed.pathname === "/api/_site/events";
};
const controlledAnalyticsRequests = [];

async function newPage(vp) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.errors = errors;
  return page;
}
const statusText = (page) => page.$eval(".action .status span", (e) => e.textContent);
const stateName = (page) => page.$eval("#swap-form", (e) => e.getAttribute("data-state"));
async function upload(page, key, file) {
  const input = await page.$("#" + key + "-file");
  await input.uploadFile(path.join(FX, file));
  await page.waitForFunction((k) => !document.querySelector("#swap-form").getAttribute("data-state").includes("checking"), {}, key);
  await new Promise((r) => setTimeout(r, 400));
}
async function mockSwap(page, status, body) {
  await page.setRequestInterception(true);
  page.removeAllListeners("request");
  page.on("request", (req) => {
    if (req.url().includes("/api/swap") && req.method() === "POST") {
      req.respond({ status, contentType: "application/json", headers: { "x-robots-tag": "noindex" }, body: JSON.stringify(body) });
    } else req.continue();
  });
}

const viewports = { desktop: { width: 1280, height: 900 }, mobile: { width: 390, height: 844 } };

for (const [vpName, vp] of Object.entries(viewports)) {
  console.log("--- viewport", vpName);
  const page = await newPage(vp); let flip = false;
  page.on("request", (request) => {
    const url = request.url();
    if (url.includes("googletagmanager.com/gtag/js?id=G-WM7JRPF0FR") || url.includes("clarity.ms/tag/100fagnu18c") || url.includes("plausible.shipsolo.io/js/script.js")) {
      analyticsRequests.push(url);
    }
    if (controlledAnalyticsRequest(url)) controlledAnalyticsRequests.push(url);
  });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  ok((await stateName(page)) === "empty", vpName + " empty state");
  ok(controlledAnalyticsRequests.length === 0, vpName + " no controlled analytics requests before consent", controlledAnalyticsRequests.join(","));
  ok(await page.$eval("#analytics-consent", (e) => !e.hidden), vpName + " analytics consent prompt visible before consent");
  await page.click("#analytics-consent-allow");
  await page.waitForFunction(() => document.getElementById("ga4-script") && document.getElementById("clarity-script") && document.getElementById("plausible-script"), { timeout: 5000 });
  ok(controlledAnalyticsRequests.some((url) => url.includes("googletagmanager.com/gtag/js?id=G-WM7JRPF0FR")), vpName + " GA4 request after consent");
  ok(controlledAnalyticsRequests.some((url) => url.includes("clarity.ms/tag/100fagnu18c")), vpName + " Clarity request after consent");
  ok(controlledAnalyticsRequests.some((url) => url.includes("plausible.shipsolo.io/js/script.js")), vpName + " Plausible request after consent");
  ok(controlledAnalyticsRequests.filter((url) => url.includes("/api/_site/events")).length === 1, vpName + " one site page_view request after consent");
  const loadedSources = await page.evaluate(() => ["ga4-script", "clarity-script", "plausible-script"].map((id) => document.getElementById(id).src));
  ok(loadedSources.includes("https://www.googletagmanager.com/gtag/js?id=G-WM7JRPF0FR"), vpName + " GA4 script loaded after consent");
  ok(loadedSources.includes("https://www.clarity.ms/tag/100fagnu18c"), vpName + " Clarity script loaded after consent");
  ok(loadedSources.includes("https://plausible.shipsolo.io/js/script.js"), vpName + " Plausible script loaded after consent");
  ok((await statusText(page)) === "Add your photo and an outfit image to continue.", vpName + " empty status copy");
  ok(await page.$eval("#consent", (e) => !e.checked), vpName + " consent unchecked by default");
  ok(await page.$eval(".action .btn-primary", (e) => e.disabled), vpName + " Swap disabled when empty");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), vpName + " no horizontal scroll");
  await page.screenshot({ path: path.join(shots, "home-empty-" + vpName + ".png") });

  await upload(page, "person", "a.png");
  ok((await statusText(page)) === "Add an outfit image to continue.", vpName + " person selected");
  await page.screenshot({ path: path.join(shots, "home-person-selected-" + vpName + ".png") });

  await upload(page, "outfit", "c.txt");
  ok((await stateName(page)) !== "checking", vpName + " checking finished");
  const slotMsg = await page.$$eval(".slot-msg span", (els) => els.map((e) => e.textContent));
  ok(slotMsg.includes("This file type isn't supported. Choose a JPG, PNG, or WebP image."), vpName + " unsupported format message", slotMsg.join("|"));
  await page.screenshot({ path: path.join(shots, "home-invalid-file-" + vpName + ".png") });

  await upload(page, "outfit", flip = !flip ? "d.png" : "a.png");
  ok((await statusText(page)) === "Check the confirmation box to continue.", vpName + " both selected, consent unchecked");
  ok(await page.$eval(".consent", (e) => e.classList.contains("is-attention")), vpName + " consent attention style");
  await page.screenshot({ path: path.join(shots, "home-both-selected-consent-unchecked-" + vpName + ".png") });

  await page.click("#consent");
  ok((await statusText(page)) === "Ready. Select Swap clothes.", vpName + " ready");
  ok(await page.$eval(".action .btn-primary", (e) => !e.disabled), vpName + " Swap enabled when ready");
  await page.screenshot({ path: path.join(shots, "home-ready-consent-checked-" + vpName + ".png") });

  // Real backend: IMAGE_GEN_API_KEY not configured -> service unavailable, no result image.
  const respP = page.waitForResponse((r) => r.url().includes("/api/swap") && r.request().method() === "POST");
  const clientEventsP = page.waitForFunction(() => (window.__acsEvents || []).some((entry) => entry.event === "swap_click"), { timeout: 5000 });
  await page.click(".action .btn-primary");
  await clientEventsP;
  const resp = await respP;
  const body = await resp.json();
  ok(resp.status() === 503 && body.error_code === "generation_not_configured" && body.status === "unavailable", vpName + " backend returns 503 generation_not_configured", JSON.stringify(body));
  await page.waitForFunction(() => document.querySelector("#swap-form").getAttribute("data-state") === "service_unavailable");
  ok((await statusText(page)) === "Clothes swap is temporarily unavailable. Please try again later.", vpName + " service unavailable copy");
  ok((await page.$$(".result-image")).length === 0, vpName + " no result image shown when unavailable");
  ok((await page.$$eval(".frame-msg span", (e) => e.map((x) => x.textContent))).includes("No result image"), vpName + " No result image label");
  await page.screenshot({ path: path.join(shots, "home-service-unavailable-" + vpName + ".png") });
  const clientEventNames = await page.evaluate(() => (window.__acsEvents || []).map((entry) => entry.event));
  ok(clientEventNames.includes("upload_person") && clientEventNames.includes("upload_outfit"), vpName + " client upload events recorded", clientEventNames.join(","));
  ok(clientEventNames.includes("swap_click"), vpName + " client generate event recorded", clientEventNames.join(","));

  // Mocked API error codes (test browser only) for states the backend cannot emit yet.
  for (const [code, st, copy, shot] of [
    ["quota_reached", 429, "You've reached the usage limit for now. Please try again later.", "quota-reached"],
    ["content_rejected", 422, "This request can't be processed because it doesn't meet our usage rules.", "content-rejected"],
    ["generation_failed", 502, "The swap didn't finish. Please try again.", "generation-failed"],
    ["generation_timeout", 504, "The swap took too long and stopped. Please try again.", "generation-timeout"]
  ]) {
    await mockSwap(page, st, { status: "failed", error_code: code, message: "x" });
    if (await page.$eval(".action .btn-primary", (e) => e.disabled)) {
      // previous state (e.g. quota_reached) disables Swap; re-selecting a file returns to idle
      await upload(page, "outfit", flip = !flip ? "d.png" : "a.png");
      if (!(await page.$eval("#consent", (e) => e.checked))) await page.click("#consent");
    }
    await page.click(".action .btn-primary");
    await page.waitForFunction((s) => document.querySelector("#swap-form").getAttribute("data-state") === s, {}, code);
    await new Promise((r) => setTimeout(r, 200));
    ok((await statusText(page)) === copy, vpName + " " + code + " status copy");
    ok((await page.$$(".result-image")).length === 0, vpName + " " + code + " shows no result image");
    const vis = await page.$eval("#out-banner", (b) => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; });
    ok(vis, vpName + " " + code + " notice banner inside viewport");
    if (code === "quota_reached") {
      const buy = await page.$$eval("#swap-form a, #swap-form button", (els) => els.map((e) => e.textContent.trim()).filter((t) => /buy|upgrade|price|checkout|plan|credit/i.test(t)));
      ok(buy.length === 0, vpName + " quota_reached has no purchase/upgrade entry", buy.join(","));
      ok(await page.$eval(".action .btn-primary", (e) => e.disabled), vpName + " quota_reached disables Swap");
      const nums = await page.$eval("#swap-form", (e) => /\b\d+\s*(times|uses|left|remaining)|unlimited/i.test(e.textContent));
      ok(!nums, vpName + " quota_reached shows no invented quota number / unlimited");
    }
    await page.screenshot({ path: path.join(shots, "home-" + shot + "-" + vpName + ".png") });
  }

  // Mobile result layout rule exists in CSS (result state itself is not simulated because no real generation exists).
  if (vpName === "mobile") {
    const rule = await page.evaluate(() => [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } })
      .filter((r) => r.cssRules).flatMap((r) => [...r.cssRules]).some((r) => r.selectorText === ".workbench.has-result .output" && r.style.order === "-1"));
    ok(rule, "mobile: design rule .workbench.has-result .output{order:-1} present");
  }
  ok(page.errors.length === 0, vpName + " no page/console errors", page.errors.join(" | "));
  await page.close();
}

// Analytics consent states: unconsented, granted, declined, and withdrawn.
{
  const page = await newPage(viewports.desktop);
  const requests = [];
  page.on("request", (request) => {
    if (controlledAnalyticsRequest(request.url())) requests.push(request.url());
  });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  ok(requests.length === 0, "analytics: unconsented page makes no controlled requests");
  ok(await page.$eval("#analytics-consent", (e) => !e.hidden), "analytics: consent prompt visible while undecided");

  await page.click("#analytics-consent-allow");
  await page.waitForFunction(() => document.getElementById("ga4-script") && document.getElementById("clarity-script") && document.getElementById("plausible-script"), { timeout: 5000 });
  ok(requests.some((url) => url.includes("googletagmanager.com/gtag/js?id=G-WM7JRPF0FR")), "analytics: granted state loads GA4");
  ok(requests.some((url) => url.includes("clarity.ms/tag/100fagnu18c")), "analytics: granted state loads Clarity");
  ok(requests.some((url) => url.includes("plausible.shipsolo.io/js/script.js")), "analytics: granted state loads Plausible");
  ok(requests.filter((url) => url.includes("/api/_site/events")).length === 1, "analytics: granted state sends one page_view");

  const grantedCount = requests.length;
  await page.evaluate(() => window.dispatchEvent(new CustomEvent("shipsite:analytics-consent", { detail: false })));
  await new Promise((resolve) => setTimeout(resolve, 100));
  ok(requests.length === grantedCount, "analytics: withdrawal makes no new controlled requests");
  ok(await page.$eval("#analytics-consent", (e) => e.hidden), "analytics: withdrawal hides consent prompt");
  await page.close();
}

{
  const page = await newPage(viewports.desktop);
  const requests = [];
  page.on("request", (request) => {
    if (controlledAnalyticsRequest(request.url())) requests.push(request.url());
  });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await page.click("#analytics-consent-decline");
  await new Promise((resolve) => setTimeout(resolve, 100));
  ok(requests.length === 0, "analytics: declined state makes no controlled requests");
  ok(await page.$eval("#analytics-consent", (e) => e.hidden), "analytics: decline hides consent prompt");
  await page.close();
}

// Pages: privacy, terms, 404
for (const [p, code] of [["/privacy", 200], ["/terms", 200], ["/does-not-exist", 404], ["/cookies", 404]]) {
  const page = await newPage(viewports.desktop);
  const r = await page.goto(BASE + p, { waitUntil: "networkidle0" });
  ok(r.status() === code, p + " HTTP " + code, String(r.status()));
  await page.screenshot({ path: path.join(shots, (p.replace(/\W+/g, "") || "home") + "-desktop.png") });
  await page.setViewport(viewports.mobile);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), p + " mobile no horizontal scroll");
  await page.screenshot({ path: path.join(shots, (p.replace(/\W+/g, "") || "home") + "-mobile.png") });
  await page.close();
}

await browser.close();
console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
