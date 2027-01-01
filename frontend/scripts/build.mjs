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
const source = path.join(fe, "public");
const out = path.join(fe, "dist");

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

// Copy the approved static source into the deployable output. Keeping public
// as the source of truth preserves its frozen metadata, copy, routes, and assets.
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(source, out, {
  recursive: true,
  filter(sourcePath) {
    const relative = path.relative(source, sourcePath);
    if (relative === "") return true;
    return !relative.startsWith("..") && !path.isAbsolute(relative);
  }
});

console.log("built:", fs.readdirSync(out).join(", "));
