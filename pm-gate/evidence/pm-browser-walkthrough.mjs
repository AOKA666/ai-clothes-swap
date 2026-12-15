// PM review independent headless browser walkthrough (read-only; local 127.0.0.1:8787). Not QA.
import puppeteer from "/workspace/ai-clothes-swap-pipeline/frontend/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import fs from "node:fs";
const BASE = "http://127.0.0.1:8787";
const E = "/workspace/ai-clothes-swap-pipeline/pm-gate/evidence";
const FX = E + "/fixtures";
fs.mkdirSync(E + "/screenshots", { recursive: true });
const log = [];
const L = (s) => { log.push(s); console.log(s); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });

async function run(label, vp) {
  L("\n===== " + label + " viewport " + vp.width + "x" + vp.height + " =====");
  const page = await browser.newPage();
  await page.setViewport(vp);
  const posts = [];
  const errors = [];
  const resp = [];
  page.on("request", (q) => { if (q.method() === "POST") posts.push(q.method() + " " + q.url()); });
  page.on("response", (r) => { if (r.url().includes("/api/")) resp.push(r.status() + " " + r.request().method() + " " + r.url().replace(BASE, "")); });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  const snap = async (name) => {
    const s = await page.evaluate(() => {
      const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const inView = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight && r.width > 0; };
      const slots = [...document.querySelectorAll(".uploads .slot")];
      const btn = document.querySelector(".action .btn-primary");
      const consent = document.getElementById("consent");
      const banner = document.getElementById("out-banner");
      const frames = [...document.querySelectorAll(".compare .frame")].map(f => (f.querySelector(".frame-label span")?.textContent || "") + ": " + (f.querySelector("img.result-image") ? "IMG.result" : f.querySelector("img.user-preview") ? "IMG.user-preview(local blob=" + f.querySelector("img").src.startsWith("blob:") + ")" : (f.querySelector(".frame-msg span:last-child")?.textContent || "")));
      const slotInfo = slots.map(s => (s.querySelector(".slot-label")?.textContent.trim() || "") + " | " + (s.querySelector("img.user-preview") ? "local preview" : (s.querySelector(".btn-choose")?.textContent.trim() || "")) + (s.querySelector(".slot-msg") ? " | msg=" + s.querySelector(".slot-msg span").textContent : "") + " | inViewport=" + inView(s));
      const buy = [...document.querySelectorAll("a,button")].filter(e => /buy|upgrade|checkout|pricing|subscribe|pay\b|purchase/i.test(e.textContent + " " + (e.getAttribute("href") || ""))).map(e => e.textContent.trim());
      return {
        state: document.querySelector("#swap-form")?.getAttribute("data-state"),
        status: document.querySelector(".action .status span")?.textContent,
        btnDisabled: btn?.disabled,
        consentChecked: consent?.checked,
        slots: slotInfo,
        frames,
        banner: banner ? banner.innerText.replace(/\s+/g, " ") : null,
        bannerInViewport: banner ? inView(banner) : null,
        downloadBtn: !!document.querySelector("[data-download]"),
        resultImgs: document.querySelectorAll("img.result-image").length,
        purchaseControls: buy,
        h1: document.querySelector("h1")?.textContent,
        docWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      };
    });
    L("[" + name + "] " + JSON.stringify(s));
    await page.screenshot({ path: E + "/screenshots/" + label + "-" + name + ".png", fullPage: false });
  };
  await snap("1-empty");
  // keyboard: focus choose button and check focusability
  const kb = await page.evaluate(() => { const b = document.querySelector('[data-pick], .btn-choose'); b.focus(); return document.activeElement === b ? "choose button focusable" : "not focusable"; });
  L("keyboard: " + kb);
  const up = async (key, file) => { const i = await page.$("#" + key + "-file"); await i.uploadFile(FX + "/" + file); await sleep(700); };
  await up("person", "person.png");
  await snap("2-person-only");
  // T3: try to submit with only one image via form submit
  await page.evaluate(() => { document.querySelector("#swap-form").requestSubmit ? document.querySelector("#swap-form").requestSubmit() : document.querySelector("#swap-form").dispatchEvent(new Event("submit", { cancelable: true })); });
  await sleep(500);
  L("T3 after forced submit with one image: POST count=" + posts.length);
  await up("outfit", "outfit.png");
  await snap("3-both-consent-unchecked");
  await page.evaluate(() => { document.querySelector("#swap-form").requestSubmit(); });
  await sleep(500);
  L("both uploaded, consent unchecked, forced submit: POST count=" + posts.length);
  await page.click("#consent");
  await snap("4-ready-consent-checked");
  await page.click(".action .btn-primary");
  await sleep(1500);
  await snap("5-after-submit");
  L("POST requests so far: " + JSON.stringify(posts));
  L("API responses: " + JSON.stringify(resp));
  // T4 unsupported format on outfit slot (replace)
  await up("outfit", "notimage.txt");
  await snap("6-unsupported-format");
  L("page errors: " + JSON.stringify(errors));
  await page.close();
}

await run("desktop", { width: 1280, height: 900 });
await run("mobile", { width: 390, height: 844, isMobile: true, hasTouch: true });

// legal pages & 404 in browser
for (const p of ["/privacy", "/terms", "/does-not-exist"]) {
  const page = await browser.newPage();
  const r = await page.goto(BASE + p, { waitUntil: "networkidle0" });
  const info = await page.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, draft: /DRAFT/.test(document.body.innerText), back: [...document.querySelectorAll("a")].some(a => a.getAttribute("href") === "/") }));
  L("PAGE " + p + " status=" + r.status() + " " + JSON.stringify(info));
  await page.close();
}
await browser.close();
fs.writeFileSync(E + "/browser-walkthrough.txt", "# PM review headless browser walkthrough — " + new Date().toString() + "\n# Fixtures: synthetic solid-color PNGs / text file. No API mocking. No result simulated.\n" + log.join("\n") + "\n");
