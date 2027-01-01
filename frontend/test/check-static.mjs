// Local static checks for 07 frontend. Not QA. Run after npm run build.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const fe = path.resolve(here, "..");
const root = path.resolve(fe, "..");
const pub = path.join(fe, "public");
const read = (p) => fs.readFileSync(p, "utf8");

let pass = 0, fail = 0;
function ok(cond, name, extra = "") {
  if (cond) { pass++; console.log("PASS", name); }
  else { fail++; console.log("FAIL", name, extra); }
}

const pages = { home: read(path.join(pub, "index.html")), privacy: read(path.join(pub, "privacy.html")), terms: read(path.join(pub, "terms.html")), nf: read(path.join(pub, "404.html")) };
const route = JSON.parse(read(path.join(root, "contracts", "route-contract.json")));

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

// 1. routes / links
const known = new Set(["/", "/privacy", "/terms", "/#how-it-works", "/#photo-tips", "/#faq", "/terms#acceptable-use", "#main", "#tool", "#how-it-works", "#photo-tips", "#faq", "/styles.css"]);
for (const [k, html] of Object.entries(pages)) {
  const hrefs = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
  const bad = hrefs.filter((h) => !known.has(h));
  ok(bad.length === 0, k + ": all links point to contract routes", bad.join(","));
  ok(!/href="#"/.test(html), k + ": no href=\"#\"");
  ok(!/\.html"/.test(html.replace(/href="\/styles.css"/g, "")), k + ": no design file links left");
  for (const nb of route.not_built_now) ok(!html.includes('href="' + nb + '"'), k + ": no link to " + nb);
  const ctas = [...html.matchAll(/<(?:a|button)\b[^>]*>([\s\S]*?)<\/(?:a|button)>/g)].map((m) => text(m[1]));
  const badCta = ctas.filter((c) => /checkout|pricing|upgrade|buy|purchase|subscribe|price/i.test(c));
  ok(badCta.length === 0 && !/\$\d/.test(text(html)), k + ": no price/purchase/upgrade/checkout button or link", badCta.join(","));
  const footer = html.slice(html.indexOf("<footer"));
  const fl = [...footer.matchAll(/<nav aria-label="Legal">([\s\S]*?)<\/nav>/g)][0][1];
  const flinks = [...fl.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  ok(JSON.stringify(flinks) === JSON.stringify(route.footer_links), k + ": footer links are exactly /privacy, /terms", flinks.join(","));
  ok(html.includes("<span>OutfitSwap</span>") && !html.includes("[PRODUCT_NAME]"), k + ": brand OutfitSwap shown, no [PRODUCT_NAME] placeholder");
  const emails = (text(html).match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi) || []);
  ok(emails.length === 0, k + ": no concrete email address", emails.join(","));
}

// 2. canonical relative, no absolute domain
for (const [k, c] of [["home", "/"], ["privacy", "/privacy"], ["terms", "/terms"]]) {
  ok(pages[k].includes('<link rel="canonical" href="' + c + '">'), k + ": relative canonical " + c);
}
for (const [k, html] of Object.entries(pages)) ok(!/https?:\/\/\[DOMAIN\]/.test(html), k + ": no https://[DOMAIN]");
ok(!/canonical/.test(pages.nf), "404: no canonical");
ok(/<meta name="robots" content="noindex">/.test(pages.nf), "404: noindex");

// 3. JSON-LD
function ld(html) { return [...html.matchAll(/<script type="application\/ld\+json">\n([\s\S]*?)\n<\/script>/g)].map((m) => JSON.parse(m[1])); }
const md = read(path.join(root, "copy", "faq-schema.md"));
const src = [...md.matchAll(/\x60\x60\x60json\n([\s\S]*?)\n\x60\x60\x60/g)].map((m) => JSON.parse(m[1].replace(/https:\/\/\[DOMAIN\]/g, "")));
const h = ld(pages.home);
ok(h.length === 1 && JSON.stringify(h[0]) === JSON.stringify(src[0]), "home: JSON-LD equals copy/faq-schema.md block with relative URLs");
ok(h[0]["@graph"].map((x) => x["@type"]).join("+") === "WebApplication+FAQPage", "home: WebApplication + FAQPage");
ok(!/offer|price|aggregateRating|"review"/i.test(JSON.stringify(h)), "home: no Offer/price/rating");
const faqVisible = [...pages.home.matchAll(/<summary><span>([\s\S]*?)<\/span><span class="pm"/g)].map((m) => decode(m[1]));
const faqAns = [...pages.home.matchAll(/<p class="a">([\s\S]*?)<\/p>/g)].map((m) => decode(m[1]));
const fq = h[0]["@graph"][1].mainEntity;
ok(fq.length === 8 && fq.every((q, i) => q.name === faqVisible[i] && q.acceptedAnswer.text === faqAns[i]), "home: FAQPage matches visible FAQ verbatim (8/8)");
ok(JSON.stringify(ld(pages.privacy)[0]) === JSON.stringify(src[1]) && ld(pages.privacy)[0]["@type"] === "WebPage", "privacy: WebPage JSON-LD");
ok(JSON.stringify(ld(pages.terms)[0]) === JSON.stringify(src[2]) && ld(pages.terms)[0]["@type"] === "WebPage", "terms: WebPage JSON-LD");
ok(ld(pages.nf).length === 0, "404: no JSON-LD");

// 4. analytics integration and privacy disclosures
const analyticsSources = [
  "https://www.googletagmanager.com/gtag/js?id=G-WM7JRPF0FR",
  "https://www.clarity.ms/tag/100fagnu18c",
  "https://plausible.shipsolo.io/js/script.js"
];
for (const source of analyticsSources) {
  ok(pages.home.includes(source), "home: analytics script source present: " + source);
}
ok(pages.home.includes('window.gtag("config", "G-WM7JRPF0FR")'), "home: GA4 measurement ID configured");
for (const service of ["Google Analytics 4", "Microsoft Clarity", "Plausible"]) {
  ok(pages.privacy.includes(service), "privacy: discloses " + service);
}
ok(!/No analytics provider is enabled|Analytics provider[^<]*Not enabled|Not enabled/i.test(pages.privacy), "privacy: no stale analytics-provider wording");
ok(/Google Analytics 4, Microsoft Clarity, Plausible, and the Site event interface start collecting analytics data only after you consent/i.test(pages.privacy), "privacy: consent-gated analytics disclosure present");
// 5. frozen copy present verbatim
const homeText = text(pages.home);
const frozen = [
  "AI Clothes Swap",
  "Upload a photo of a person and a photo of an outfit. Get one AI-generated image of that person wearing that outfit.",
  "Changes clothing only. For adults 18+.",
  "I confirm that the person in this photo is me or an adult who has given permission, that everyone shown is 18 or older, and that I will not use this tool for sexual, non-consensual, or face-swapping content. I understand my images are sent to a third-party AI generation provider to create the result.",
  "Adults only (18+). Do not upload photos of minors or of people who have not agreed.",
  "How an AI clothes swap works", "Photo tips for better clothes swap results", "Before you upload", "AI clothes swap FAQ",
  "Swap the outfit in your photo", "Adults 18+ only. Changes clothing only.",
  "AI-generated preview. Results may differ from the real outfit."
];
for (const f of frozen) ok(homeText.includes(f), 'home: frozen copy "' + f.slice(0, 48) + '"');
ok(pages.home.includes("<title>AI Clothes Swap: Swap the Outfit in a Photo</title>"), "home: frozen title");
ok(pages.home.includes('<meta name="description" content="Use this AI clothes swap tool to upload a person photo and an outfit photo, then generate one image with the outfit changed. Adults 18+ only.">'), "home: frozen meta description");
ok(pages.home.includes("<h1>AI Clothes Swap</h1>"), "home: frozen H1");
ok(pages.home.includes('<link rel="canonical" href="/">'), "home: frozen canonical");
ok(pages.home.includes('<p><a href="/">换装</a></p>'), "home: clothes-swap internal link preserved");
ok(pages.privacy.includes("<title>Privacy Policy | AI Clothes Swap</title>"), "privacy: frozen title");
ok(pages.terms.includes("<title>Terms of Service | AI Clothes Swap</title>"), "terms: frozen title");

const app = read(path.join(pub, "app.js")).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));

const cta = read(path.join(root, "copy", "cta-copy.md"));
const statusStrings = [...cta.matchAll(/^\| [^|]+ \| ([^|]+?) \|/gm)].map((m) => m[1].trim()).filter((s) => s && !/^[-—]/.test(s) && !s.startsWith("（"));
for (const s of statusStrings) {
  if (/Choose photo|Replace|Swap clothes|Download result|Try another|Back to|How it works/.test(s)) continue;
  if (/[\u4e00-\u9fff]/.test(s)) continue;
  ok(app.includes(s) || homeText.includes(s), 'status copy present: "' + s.slice(0, 60) + '"');
}
ok(!/no analytics provider selected/i.test(app), "app: no stale analytics-provider comment");

// 6. legal body equals compliance sources (text-level, line by line)
function mdLines(p) {
  return read(p).split("\n").map((l) => l.trim()).filter(Boolean)
    .map((l) => l.replace(/^#{1,6}\s+/, "").replace(/^>\s?/, "").replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, ""))
    .filter((l) => !/^\|?\s*-{3,}/.test(l))
    .flatMap((l) => l.startsWith("|") ? l.split("|").map((c) => c.trim()).filter(Boolean) : [l])
    .map((l) => l.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
}
const pText = text(pages.privacy), tText = text(pages.terms);
for (const [s, target, label] of [["compliance/privacy.md", pText, "privacy"], ["compliance/terms.md", tText, "terms"], ["compliance/acceptable-use.md", tText, "terms/acceptable-use"]]) {
  const lines = mdLines(path.join(root, s));
  const missing = lines.filter((l) => !target.includes(l.replace(/\s+/g, " ")));
  ok(missing.length === 0, label + ": every line of " + s + " present (" + lines.length + " lines)", missing.slice(0, 3).join(" | "));
}
ok(!/DRAFT for product disclosure review/.test(pages.privacy) && !/DRAFT for product disclosure review/.test(pages.terms), "legal: DRAFT notices removed for soft publish");
ok(pages.terms.includes('id="acceptable-use"'), "terms: #acceptable-use appendix anchor");
ok(/will be published once a domain is confirmed/.test(pages.privacy) && /will be published once a domain is confirmed/.test(pages.terms), "legal: contact deferred until domain confirmed");
ok(!/\[[^\]]*\]/.test(pages.privacy.replace(/<script[\s\S]*?<\/script>/g,"")) , "privacy: no square-bracket placeholders");

// 7. consent default unchecked, required
const cb = pages.home.match(/<input type="checkbox" id="consent"[^>]*>/)[0];
ok(!/checked/.test(cb) && /aria-required="true"/.test(cb), "home: consent unchecked by default and aria-required");
ok(/<button type="submit" class="btn btn-primary btn-lg" aria-disabled="true" disabled>Swap clothes<\/button>/.test(pages.home), "home: Swap clothes disabled initially");

// 8. no sample images shipped
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : files.push(p); } })(pub);
const imgs = files.filter((f) => /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f));
ok(imgs.length === 0, "no image files in public/", imgs.join(","));
ok(!/<img/i.test(Object.values(pages).join("")), "no <img> in static HTML");

// 9. sitemap / robots
const sm = read(path.join(pub, "sitemap.xml"));
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
ok(JSON.stringify(locs) === JSON.stringify([
  "https://clothesswap.online/",
  "https://clothesswap.online/privacy",
  "https://clothesswap.online/terms"
]), "sitemap lists absolute URLs for /, /privacy, /terms", locs.join(","));
ok([...sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].length === 3, "sitemap preserves lastmod for all URLs");
const robots = read(path.join(pub, "robots.txt"));
ok(robots.includes("Sitemap: https://clothesswap.online/sitemap.xml") && !robots.includes("Domain not confirmed yet"), "robots.txt uses the confirmed absolute sitemap URL");

// 10. design auxiliary labels kept
for (const l of ["Appears after you upload", "Appears after generation", "Input · two images", "Output · before / after", "Section 01", "Skip to content"]) ok(pages.home.includes(l), "design label kept: " + l);
for (const l of ["Selected", "No result image"]) ok(app.includes(l) || pages.home.includes(l), "design label kept: " + l);

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
