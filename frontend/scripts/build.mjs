#!/usr/bin/env node
// Build the production frontend from the approved static source in frontend/public.
// Copy every public file byte-for-byte, preserving relative paths and nested
// assets, so routes, SEO metadata, copy, scripts, styles, fonts, robots.txt,
// and sitemap.xml remain deterministic and network-independent.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const fe = path.resolve(here, "..");
const publicDir = path.join(fe, "public");
const out = path.join(fe, "dist");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

function copyTree(source, destination) {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(destinationPath, { recursive: true });
      copyTree(sourcePath, destinationPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

copyTree(publicDir, out);
console.log("built:", fs.readdirSync(out).sort().join(", "));
