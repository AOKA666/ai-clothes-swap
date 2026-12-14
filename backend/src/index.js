// 08 backend — ai clothes swap pipeline, local implementation only. Not deployed.
// Contract: contracts/data-contract.json, contracts/route-contract.json.
// Secrets are read only from env by variable name (IMAGE_GEN_API_KEY, IMAGE_GEN_PROVIDER, IMAGE_GEN_BASE_URL).
// No provider adapter is implemented because the provider is pending (null). Nothing is ever faked as a result.

const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"];

// Engineering safety guard only. NOT a contract limit: upload.max_bytes is null / pending.
// It only stops requests larger than the Workers request body limit could reasonably carry.
const ENGINEERING_GUARD_MAX_REQUEST_BYTES = 100 * 1024 * 1024;

const MESSAGES = {
  missing_person_image: "Person image is required.",
  missing_outfit_image: "Outfit image is required.",
  unsupported_format: "Unsupported file type.",
  file_too_large: "File is too large.",
  consent_required: "Consent confirmation is required.",
  quota_reached: "Usage limit reached.",
  generation_failed: "Generation failed.",
  generation_timeout: "Generation timed out.",
  generation_not_configured: "Generation is not configured.",
  content_rejected: "Request rejected by usage rules.",
  not_found: "Not found.",
  method_not_allowed: "Method not allowed."
};

const HTTP = {
  missing_person_image: 400,
  missing_outfit_image: 400,
  unsupported_format: 415,
  file_too_large: 413,
  consent_required: 403,
  quota_reached: 429,
  generation_failed: 502,
  generation_timeout: 504,
  generation_not_configured: 503,
  content_rejected: 422
};

const STATUS_FOR = {
  generation_not_configured: "unavailable"
};

// In-memory job metadata for this isolate. Uploaded image bytes are never stored.
const jobs = new Map();
// Results would be stored in R2 once a provider exists. Nothing writes results while generation is not configured.
const results = new Map();

function apiHeaders(extra = {}) {
  return {
    "x-robots-tag": "noindex, nofollow",
    "cache-control": "no-store",
    ...extra
  };
}

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: apiHeaders({ "content-type": "application/json; charset=utf-8", ...extra })
  });
}

function fail(error_code, job_id) {
  const body = {
    status: STATUS_FOR[error_code] || "failed",
    error_code,
    message: MESSAGES[error_code] || "Request failed."
  };
  if (job_id) body.job_id = job_id;
  return json(body, HTTP[error_code] || 400);
}

function nonEmpty(v) {
  return typeof v === "string" && v.trim().length > 0;
}

// Generation counts as configured only if all three variables are set AND a provider adapter exists.
// The provider is pending, so no adapter exists and this is always false in this implementation.
function generationConfigured(env) {
  const varsSet = nonEmpty(env.IMAGE_GEN_API_KEY) && nonEmpty(env.IMAGE_GEN_PROVIDER) && nonEmpty(env.IMAGE_GEN_BASE_URL);
  const adapterAvailable = false;
  return varsSet && adapterAvailable;
}

function sniffMime(bytes) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
      bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) return "image/png";
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
  return null;
}

function isFile(v) {
  return v && typeof v === "object" && typeof v.arrayBuffer === "function" && typeof v.size === "number";
}

function newId() {
  return crypto.randomUUID().replace(/-/g, "");
}

function recordJob(job) {
  jobs.set(job.job_id, job);
  // Bound memory; metadata only.
  if (jobs.size > 1000) jobs.delete(jobs.keys().next().value);
}

async function handleSwap(request, env) {
  const len = Number(request.headers.get("content-length") || 0);
  if (len > ENGINEERING_GUARD_MAX_REQUEST_BYTES) return fail("file_too_large");
  const ct = request.headers.get("content-type") || "";
  if (!ct.toLowerCase().includes("multipart/form-data")) return fail("missing_person_image");

  let form;
  try {
    form = await request.formData();
  } catch {
    return fail("missing_person_image");
  }

  // Consent is required and must be exactly true.
  const consentRaw = form.get("consent");
  const consent = typeof consentRaw === "string" && consentRaw.trim().toLowerCase() === "true";
  if (!consent) return fail("consent_required");

  const person = form.get("person_image");
  const outfit = form.get("outfit_image");
  if (!isFile(person) || person.size === 0) return fail("missing_person_image");
  if (!isFile(outfit) || outfit.size === 0) return fail("missing_outfit_image");

  for (const f of [person, outfit]) {
    if (f.type && !ALLOWED_MIME.includes(f.type.toLowerCase())) return fail("unsupported_format");
    const head = new Uint8Array(await f.slice(0, 16).arrayBuffer());
    const sniffed = sniffMime(head);
    if (!sniffed || (f.type && sniffed !== f.type.toLowerCase())) return fail("unsupported_format");
  }
  // upload.max_bytes is pending (null): no product size limit is enforced or published here.

  // Quota: quota.quota_limit is pending (null). No limit is invented, so quota_reached is not emitted yet.
  // VisitorQuota counting will be wired once quota_limit and quota_window are decided.

  const job_id = newId();
  const created_at = new Date().toISOString();

  if (!generationConfigured(env)) {
    recordJob({
      job_id, status: "unavailable", result_key: null, result_url: null,
      error_code: "generation_not_configured", created_at, expires_at: null, consent: true
    });
    return fail("generation_not_configured", job_id);
  }

  // Unreachable while no adapter exists. Kept so a future provider integration has a defined failure path.
  recordJob({
    job_id, status: "failed", result_key: null, result_url: null,
    error_code: "generation_failed", created_at, expires_at: null, consent: true
  });
  return fail("generation_failed", job_id);
}

function handleJob(jobId) {
  const job = jobs.get(jobId);
  if (!job) return json({ status: "failed", error_code: "not_found", message: MESSAGES.not_found }, 404);
  return json({ job_id: job.job_id, status: job.status, result_url: job.result_url, error_code: job.error_code });
}

function handleResult(id, env) {
  const r = results.get(id);
  if (!r) {
    // retention.duration_days is pending; nothing is stored, so unknown/removed results are 404.
    return new Response("Not found", { status: 404, headers: apiHeaders({ "content-type": "text/plain; charset=utf-8" }) });
  }
  if (r.expires_at && Date.parse(r.expires_at) <= Date.now()) {
    results.delete(id);
    return new Response("Gone", { status: 410, headers: apiHeaders({ "content-type": "text/plain; charset=utf-8" }) });
  }
  return new Response(r.bytes, { status: 200, headers: apiHeaders({ "content-type": r.mime }) });
}

function handleHealth(env) {
  return json({ generation_configured: generationConfigured(env) });
}

async function servePage(env, path, status = 200) {
  const res = await env.ASSETS.fetch(new Request("https://assets.local" + path));
  const headers = new Headers(res.headers);
  if (status === 404) headers.set("x-robots-tag", "noindex");
  return new Response(res.body, { status, headers });
}

async function serveStatic(request, env, pathname) {
  let p = pathname;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  if (p === "/" || p === "/index.html") return servePage(env, "/index.html");
  if (p === "/privacy" || p === "/privacy.html") return servePage(env, "/privacy.html");
  if (p === "/terms" || p === "/terms.html") return servePage(env, "/terms.html");
  if (p === "/robots.txt" || p === "/sitemap.xml" || p === "/styles.css" || p === "/tokens.css" || p === "/app.js" ||
      /^\/assets\/fonts\/[A-Za-z0-9-]+\.ttf$/.test(p)) {
    const res = await env.ASSETS.fetch(new Request("https://assets.local" + p));
    if (res.status === 404) return notFoundPage(env);
    return res;
  }
  // /cookies, /refund, /contact and every other unmatched path: HTTP 404.
  return notFoundPage(env);
}

async function notFoundPage(env) {
  const res = await env.ASSETS.fetch(new Request("https://assets.local/404.html"));
  return new Response(res.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method.toUpperCase();

    if (pathname === "/api" || pathname.startsWith("/api/")) {
      if (pathname === "/api/swap") {
        if (method !== "POST") return json({ status: "failed", error_code: "method_not_allowed", message: MESSAGES.method_not_allowed }, 405, { allow: "POST" });
        return handleSwap(request, env);
      }
      let m = pathname.match(/^\/api\/swap\/([A-Za-z0-9_-]{1,64})$/);
      if (m) {
        if (method !== "GET") return json({ status: "failed", error_code: "method_not_allowed", message: MESSAGES.method_not_allowed }, 405, { allow: "GET" });
        return handleJob(m[1]);
      }
      m = pathname.match(/^\/api\/results\/([A-Za-z0-9_-]{1,64})$/);
      if (m) {
        if (method !== "GET") return new Response("Method not allowed", { status: 405, headers: apiHeaders({ allow: "GET" }) });
        return handleResult(m[1], env);
      }
      if (pathname === "/api/health") {
        if (method !== "GET") return json({ status: "failed", error_code: "method_not_allowed", message: MESSAGES.method_not_allowed }, 405, { allow: "GET" });
        return handleHealth(env);
      }
      return json({ status: "failed", error_code: "not_found", message: MESSAGES.not_found }, 404);
    }

    if (method !== "GET" && method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    }
    return serveStatic(request, env, pathname);
  }
};
