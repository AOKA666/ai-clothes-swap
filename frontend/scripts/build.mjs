#!/usr/bin/env node
// Build static pages for 07 frontend from the design source (design/screens/*.html).
// Copy is not rewritten: the page markup comes from the design HTML, which the design stage
// verified line-by-line against copy/ and compliance/. The build only rewrites design file links
// to contract routes, adds relative canonical + JSON-LD, and injects the tool form/script.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const fe = path.resolve(here, "..");
const root = path.resolve(fe, "..");
const screens = path.join(root, "design", "screens");
const publicDir = path.join(fe, "public");
const out = path.join(fe, "dist");

fs.mkdirSync(out, { recursive: true });

const read = (p) => fs.readFileSync(p, "utf8");

function routeLinks(html, { home = false } = {}) {
  let s = html
    .replace(/href="home-empty\.html#/g, 'href="/#')
    .replace(/href="home-empty\.html"/g, 'href="/"')
    .replace(/href="privacy\.html"/g, 'href="/privacy"')
    .replace(/href="terms\.html#/g, 'href="/terms#')
    .replace(/href="terms\.html"/g, 'href="/terms"')
    .replace(/<!-- 06 design draft \(typographic HTML\)\. Not production code\. JSON-LD: copy verbatim from copy\/faq-schema\.md in engineering\. -->/,
      "<!-- 07 frontend local implementation from design/screens (06). Not deployed. -->");
  if (home) {
    // On the home page itself, in-page anchors stay in-page.
    s = s.replace(/href="\/#(how-it-works|photo-tips|faq)"/g, 'href="#$1"');
  }
  return s;
}

// JSON-LD blocks from copy/faq-schema.md, verbatim, except https://[DOMAIN] -> relative path.
const schemaMd = read(path.join(root, "copy", "faq-schema.md"));
const blocks = [...schemaMd.matchAll(/\x60\x60\x60json\n([\s\S]*?)\n\x60\x60\x60/g)].map((m) => m[1]);
if (blocks.length !== 3) throw new Error("expected 3 JSON-LD blocks in copy/faq-schema.md, got " + blocks.length);
function relSchema(json) {
  const s = json.replace(/https:\/\/\[DOMAIN\]/g, "");
  JSON.parse(s);
  if (/\[DOMAIN\]|https?:\/\/(?!schema\.org)/.test(s)) throw new Error("absolute domain left in JSON-LD");
  return s;
}
const [ldHome, ldPrivacy, ldTerms] = blocks.map(relSchema);
const ldTag = (json) => '<script type="application/ld+json">\n' + json + "\n<\/script>\n";

function addHead(html, { canonical, ld }) {
  let s = html.replace('<link rel="stylesheet" href="styles.css">', '<link rel="stylesheet" href="/styles.css">');
  let extra = "";
  if (canonical) extra += '<link rel="canonical" href="' + canonical + '">\n';
  if (ld) extra += ldTag(ld);
  s = s.replace("</head>", extra + "</head>");
  return s;
}

// ---- home ----
let home = read(path.join(screens, "home-empty.html"));
home = routeLinks(home, { home: true });
home = addHead(home, { canonical: "/", ld: ldHome });
// Wrap the tool in a form and add hidden native file inputs (progressive, keyboard accessible via the buttons).
home = home.replace('<div class="workbench">', '<form class="workbench" id="swap-form" novalidate>');
const wbEnd = home.indexOf('<section class="section wrap" id="how-it-works"');
const before = home.slice(0, wbEnd);
const closeIdx = before.lastIndexOf("</div>");
if (closeIdx < 0) throw new Error("workbench end not found");
home = before.slice(0, closeIdx) +
  '<input type="file" id="person-file" name="person_image" accept="image/jpeg,image/png,image/webp" class="visually-hidden-input" tabindex="-1" aria-hidden="true">\n' +
  '<input type="file" id="outfit-file" name="outfit_image" accept="image/jpeg,image/png,image/webp" class="visually-hidden-input" tabindex="-1" aria-hidden="true">\n' +
  "</form>\n</div>" + home.slice(closeIdx + "</div>".length);
home = home.replace("</body>", '<script src="/app.js" defer><\/script>\n</body>');
fs.writeFileSync(path.join(out, "index.html"), home);

// ---- legal ----
for (const [file, name, canonical, ld] of [["privacy.html", "privacy.html", "/privacy", ldPrivacy], ["terms.html", "terms.html", "/terms", ldTerms]]) {
  let s = routeLinks(read(path.join(screens, file)));
  s = addHead(s, { canonical, ld });
  const source = read(path.join(screens, file));
  const approvedPublic = path.join(publicDir, name);
  if (fs.existsSync(approvedPublic)) {
    const publicHtml = fs.readFileSync(approvedPublic, "utf8");
    const publicBody = publicHtml.match(/<body>([\s\S]*)<\/body>/i);
    const screenBody = source.match(/<body>([\s\S]*)<\/body>/i);
    if (publicBody && screenBody) s = s.replace(screenBody[1], publicBody[1]);
  }
  fs.writeFileSync(path.join(out, name), s);
}

// ---- 404 (no JSON-LD, noindex) ----
let nf = routeLinks(read(path.join(screens, "404.html")));
nf = addHead(nf, { canonical: null, ld: null });
fs.writeFileSync(path.join(out, "404.html"), nf);

// ---- robots / sitemap (confirmed production domain) ----
const siteOrigin = "https://clothesswap.online";
const sitemapLastmod = "2026-12-29";
fs.writeFileSync(path.join(out, "robots.txt"),
  "# Domain clothesswap.online confirmed.\n" +
  "User-agent: *\nAllow: /\nDisallow: /api/\n\n" +
  "Sitemap: " + siteOrigin + "/sitemap.xml\n");
fs.writeFileSync(path.join(out, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  "  <url>\n" +
  "    <loc>" + siteOrigin + "/</loc>\n" +
  "    <lastmod>" + sitemapLastmod + "</lastmod>\n" +
  "  </url>\n" +
  "  <url>\n" +
  "    <loc>" + siteOrigin + "/privacy</loc>\n" +
  "    <lastmod>" + sitemapLastmod + "</lastmod>\n" +
  "  </url>\n" +
  "  <url>\n" +
  "    <loc>" + siteOrigin + "/terms</loc>\n" +
  "    <lastmod>" + sitemapLastmod + "</lastmod>\n" +
  "  </url>\n" +
  "</urlset>\n");

console.log("built:", fs.readdirSync(out).join(", "));
