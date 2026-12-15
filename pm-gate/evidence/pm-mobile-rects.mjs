import puppeteer from "/workspace/ai-clothes-swap-pipeline/frontend/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
const BASE = "http://127.0.0.1:8787";
const FX = "/workspace/ai-clothes-swap-pipeline/pm-gate/evidence/fixtures";
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const out = [];
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await sleep(300);
const rects = async (tag) => {
  const r = await page.evaluate(() => {
    const slots = [...document.querySelectorAll(".uploads .slot")];
    const f = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { top: Math.round(b.top + scrollY), bottom: Math.round(b.bottom + scrollY), visibleTop: Math.round(b.top), visibleBottom: Math.round(b.bottom) }; };
    return { scrollY: Math.round(scrollY), vh: innerHeight,
      personLabel: f(slots[0].querySelector(".slot-label")), personBody: f(slots[0].querySelector(".slot-body")),
      outfitLabel: f(slots[1].querySelector(".slot-label")), outfitBody: f(slots[1].querySelector(".slot-body")), outfitMsg: f(slots[1].querySelector(".slot-msg")),
      h1: f(document.querySelector("h1")) };
  });
  out.push(tag + " " + JSON.stringify(r));
};
await rects("mobile empty:");
const up = async (key, file) => { const i = await page.$("#" + key + "-file"); await i.uploadFile(FX + "/" + file); await sleep(700); };
await up("person", "person.png");
await up("outfit", "outfit.png");
await up("outfit", "notimage.txt");
await rects("mobile unsupported outfit after both selected:");
await page.screenshot({ path: "/workspace/ai-clothes-swap-pipeline/pm-gate/evidence/screenshots/mobile-6b-unsupported-format-scrolled-to-msg.png" });
// scroll error into view
await page.evaluate(() => document.querySelector(".slot-msg")?.scrollIntoView({ block: "center" }));
await sleep(200);
await rects("mobile unsupported after scrollIntoView:");
await page.screenshot({ path: "/workspace/ai-clothes-swap-pipeline/pm-gate/evidence/screenshots/mobile-6c-unsupported-format-msg-in-view.png" });
await browser.close();
console.log(out.join("\n"));
