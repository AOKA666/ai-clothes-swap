import puppeteer from "/workspace/ai-clothes-swap-pipeline/frontend/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
const BASE = "http://127.0.0.1:8787";
const FX = "/workspace/ai-clothes-swap-pipeline/pm-gate/evidence/fixtures";
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const out = [];
for (const vp of [{ width: 390, height: 844, isMobile: true }, { width: 1280, height: 900 }]) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  const i = await page.$("#outfit-file"); await i.uploadFile(FX + "/notimage.txt"); await sleep(800);
  const r = await page.evaluate(() => {
    const m = document.querySelector(".uploads .slot .slot-msg");
    const b = m && m.getBoundingClientRect();
    return { scrollY: Math.round(scrollY), vh: innerHeight, msg: m ? m.innerText.trim() : null, msgTop: b ? Math.round(b.top) : null, msgBottom: b ? Math.round(b.bottom) : null, msgFullyVisible: b ? (b.top >= 0 && b.bottom <= innerHeight) : null, state: document.querySelector("#swap-form").getAttribute("data-state"), btnDisabled: document.querySelector(".action .btn-primary").disabled };
  });
  out.push(vp.width + "x" + vp.height + " outfit=txt on empty page: " + JSON.stringify(r));
  await page.screenshot({ path: "/workspace/ai-clothes-swap-pipeline/pm-gate/evidence/screenshots/" + (vp.width < 500 ? "mobile" : "desktop") + "-7-outfit-unsupported-first.png" });
  await page.close();
}
await browser.close();
console.log(out.join("\n"));
