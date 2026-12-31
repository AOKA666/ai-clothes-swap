// Local API checks for 08 backend against a running local wrangler dev server (default http://127.0.0.1:8787).
// Engineering self-check, not QA.
import fs from "node:fs";
const BASE = process.env.BASE || "http://127.0.0.1:8787";
const FX = "/tmp/acs/fx";
let pass = 0, fail = 0;
const ok = (c, n, extra = "") => { if (c) { pass++; console.log("PASS", n); } else { fail++; console.log("FAIL", n, extra); } };

async function swap(fields) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) {
    if (typeof v === "string") fd.append(k, v);
    else fd.append(k, new Blob([fs.readFileSync(FX + "/" + v.file)], { type: v.type }), v.file);
  }
  const r = await fetch(BASE + "/api/swap", { method: "POST", body: fd });
  const body = await r.json().catch(() => null);
  return { r, body };
}
const png = (file) => ({ file, type: "image/png" });

// pages
for (const [p, code] of [["/", 200], ["/privacy", 200], ["/terms", 200], ["/privacy/", 200], ["/cookies", 404], ["/refund", 404], ["/contact", 404], ["/unknown", 404], ["/acceptable-use", 404], ["/checkout", 404], ["/pricing", 404]]) {
  const r = await fetch(BASE + p);
  ok(r.status === code, "GET " + p + " -> " + code, String(r.status));
  if (code === 404) {
    const t = await r.text();
    ok(/Page not found/.test(t) && /noindex/.test(t) && /noindex/.test(r.headers.get("x-robots-tag") || ""), "GET " + p + " serves 404 page with noindex");
  }
}
for (const p of ["/robots.txt", "/sitemap.xml", "/styles.css", "/app.js", "/assets/fonts/IBMPlexMono-Regular.ttf"]) {
  const r = await fetch(BASE + p);
  ok(r.status === 200, "GET " + p + " -> 200", String(r.status));
}

// health
{
  const r = await fetch(BASE + "/api/health");
  const b = await r.json();
  ok(r.status === 200 && b.generation_configured === false && Object.keys(b).length === 1, "GET /api/health -> {generation_configured:false}", JSON.stringify(b));
  ok(/noindex/.test(r.headers.get("x-robots-tag") || ""), "health has X-Robots-Tag noindex");
}

// site events
{
  const before = await fetch(BASE + "/api/_site/events");
  const beforeBody = await before.json().catch(() => null);
  ok(before.status === 200 && beforeBody && Array.isArray(beforeBody.events), "GET /api/_site/events -> 200 JSON event list", JSON.stringify(beforeBody));
  const posted = await fetch(BASE + "/api/_site/events", {
    method: "POST",
    headers: { "content-type": "application/json", "x-shipsite-qa-visit": "1" },
    body: JSON.stringify({ name: "upload_person", path: "/", props: { source: "api-check", probe: 1 }, sid: "" })
  });
  const postedBody = await posted.json().catch(() => null);
  ok(posted.status === 201 && postedBody && postedBody.status === "ok" && postedBody.event && postedBody.event.name === "upload_person", "POST /api/_site/events records upload event", JSON.stringify(postedBody));
  const after = await fetch(BASE + "/api/_site/events");
  const afterBody = await after.json().catch(() => null);
  ok(after.status === 200 && afterBody && Array.isArray(afterBody.events) && afterBody.events.some((event) => event.name === "upload_person" && event.props && event.props.source === "api-check"), "GET /api/_site/events returns recorded upload event", JSON.stringify(afterBody));
}

// swap validation
{
  let { r, body } = await swap({ person_image: png("a.png"), outfit_image: png("b.png") });
  ok(r.status === 403 && body.error_code === "consent_required", "missing consent -> consent_required", JSON.stringify(body));
  ({ r, body } = await swap({ person_image: png("a.png"), outfit_image: png("b.png"), consent: "false" }));
  ok(body.error_code === "consent_required", "consent=false -> consent_required");
  ({ r, body } = await swap({ person_image: png("a.png"), outfit_image: png("b.png"), consent: "yes" }));
  ok(body.error_code === "consent_required", "consent=yes -> consent_required");
  ({ r, body } = await swap({ outfit_image: png("b.png"), consent: "true" }));
  ok(r.status === 400 && body.error_code === "missing_person_image", "missing person -> missing_person_image");
  ({ r, body } = await swap({ person_image: png("a.png"), consent: "true" }));
  ok(r.status === 400 && body.error_code === "missing_outfit_image", "missing outfit -> missing_outfit_image");
  ({ r, body } = await swap({ person_image: { file: "c.txt", type: "text/plain" }, outfit_image: png("b.png"), consent: "true" }));
  ok(r.status === 415 && body.error_code === "unsupported_format", "text file -> unsupported_format");
  ({ r, body } = await swap({ person_image: { file: "c.txt", type: "image/png" }, outfit_image: png("b.png"), consent: "true" }));
  ok(body.error_code === "unsupported_format", "text bytes declared as image/png -> unsupported_format (magic bytes)");
  ({ r, body } = await swap({ person_image: png("a.png"), outfit_image: png("b.png"), consent: "true" }));
  ok(r.status === 503 && body.status === "unavailable" && body.error_code === "generation_not_configured" && !("result_url" in body), "valid request, key not configured -> 503 unavailable generation_not_configured, no result_url", JSON.stringify(body));
  ok(/noindex/.test(r.headers.get("x-robots-tag") || ""), "POST /api/swap has X-Robots-Tag noindex");
  const job = body.job_id;
  const jr = await fetch(BASE + "/api/swap/" + job);
  const jb = await jr.json();
  ok(jr.status === 200 && jb.status === "unavailable" && jb.result_url === null && jb.error_code === "generation_not_configured", "GET /api/swap/:job_id returns unavailable job", JSON.stringify(jb));
  ok(/noindex/.test(jr.headers.get("x-robots-tag") || ""), "GET /api/swap/:job_id has X-Robots-Tag noindex");
}
{
  const r = await fetch(BASE + "/api/swap/unknownjob");
  ok(r.status === 404, "GET /api/swap/:unknown -> 404");
  const r2 = await fetch(BASE + "/api/swap");
  ok(r2.status === 405, "GET /api/swap -> 405");
  const r3 = await fetch(BASE + "/api/results/anything");
  ok(r3.status === 404 && /noindex/.test(r3.headers.get("x-robots-tag") || ""), "GET /api/results/:id unknown -> 404 noindex");
  const r4 = await fetch(BASE + "/api/results");
  ok(r4.status === 404, "GET /api/results (listing) -> 404, results not listable");
  const r5 = await fetch(BASE + "/api/nope");
  ok(r5.status === 404 && /noindex/.test(r5.headers.get("x-robots-tag") || ""), "unknown API path -> 404 noindex");
}
console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
