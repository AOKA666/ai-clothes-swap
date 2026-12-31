// 08 backend — ai clothes swap pipeline, local implementation only. Not deployed.
// Contract: contracts/data-contract.json, contracts/route-contract.json.
// Secrets are read only from env by variable name (IMAGE_GEN_API_KEY, IMAGE_GEN_PROVIDER, IMAGE_GEN_BASE_URL).
// Provider adapter: Lock's relay (OpenAI-compatible responses API with the image_generation tool,
// one fallback to /images/edits). The key is never logged or returned. Nothing is ever faked as a result.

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

// Real provider adapter: present in this implementation.
const PROVIDER_ADAPTER_AVAILABLE = true;
const DEFAULT_PROVIDER = "responses-relay";
const DEFAULT_BASE_URL = "https://zapi.deuo.top/v1";
const RELAY_ACTOR_HEADER = "local-image-extension";
const RESPONSES_MODEL = "gpt-6.1-sol";
const EDITS_MODEL = "gpt-image-2";
// Provider budget per call. Runs in the background (waitUntil); the browser polls /api/swap/:job_id.
const PROVIDER_TIMEOUT_MS = 280000;

// Generation counts as configured only if IMAGE_GEN_API_KEY is present AND the adapter exists.
// IMAGE_GEN_PROVIDER / IMAGE_GEN_BASE_URL are optional non-secret vars with defaults above.
function generationConfigured(env) {
  return PROVIDER_ADAPTER_AVAILABLE && nonEmpty(env.IMAGE_GEN_API_KEY);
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


// ---------- Provider adapter (relay) ----------

const SWAP_PROMPT = "Use the image generation tool to EDIT the FIRST image (the person photo). Edit the person photo so that this person wears the outfit shown in the SECOND image. Return one photorealistic image of that same person wearing the outfit. Preserve the person's identity, exact face, eyes, hair, expression, skin, body shape, pose, camera distance, viewpoint, framing, lighting and background. Use the SECOND image strictly as the clothing reference, never as identity or scene. Match the outfit's garment types, colors, cut, fabric and details. Natural fit, drape, shadows and occlusion. Fully clothed. No collage, no side-by-side, no split image, no text, no borders.";
const SWAP_INSTRUCTIONS = "You are a virtual try-on editor. Always use the image_generation tool to edit the first input image.";

function bytesToBase64(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}

function base64ToBytes(b64) {
  try {
    const bin = atob(String(b64).replace(/\s+/g, ""));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

// Accept only real image bytes (jpeg/png/webp) of a plausible size.
function validImage(bytes) {
  if (!bytes || bytes.length < 1024) return null;
  const mime = sniffMime(bytes);
  return mime ? { bytes, mime } : null;
}

function relayBase(env) {
  const b = nonEmpty(env.IMAGE_GEN_BASE_URL) ? env.IMAGE_GEN_BASE_URL.trim() : DEFAULT_BASE_URL;
  return b.replace(/\/+$/, "");
}

function classifyProviderFailure(status, code) {
  const c = String(code || "").toLowerCase();
  if (/moderation|content_policy|safety|rejected/.test(c)) return "content_rejected";
  if (status === 408 || status === 504 || /timeout|timed_out/.test(c)) return "generation_timeout";
  return "generation_failed";
}

function isTimeoutError(e) {
  return e && (e.name === "TimeoutError" || e.name === "AbortError");
}

// Primary path: POST {base}/responses, model gpt-6.1-sol, image_generation tool, person first, outfit second.
async function callResponses(env, personDataUrl, outfitDataUrl, signal) {
  const body = {
    model: RESPONSES_MODEL,
    instructions: SWAP_INSTRUCTIONS,
    store: false,
    stream: true,
    input: [{
      role: "user",
      content: [
        { type: "input_text", text: SWAP_PROMPT },
        { type: "input_image", image_url: personDataUrl, detail: "high" },
        { type: "input_image", image_url: outfitDataUrl, detail: "high" }
      ]
    }],
    tools: [{ type: "image_generation" }],
    tool_choice: "auto"
  };
  const res = await fetch(relayBase(env) + "/responses", {
    method: "POST",
    redirect: "manual",
    headers: {
      authorization: "Bearer " + env.IMAGE_GEN_API_KEY,
      "x-openai-actor-authorization": RELAY_ACTOR_HEADER,
      "content-type": "application/json",
      accept: "text/event-stream"
    },
    body: JSON.stringify(body),
    signal
  });
  const info = { path: "responses", model: RESPONSES_MODEL, http_status: res.status };
  const fromObj = (v) => {
    if (!v || typeof v !== "object") return { img: null };
    if (v.error || v.type === "response.failed" || v.type === "error") {
      return { img: null, code: v.error?.code || v.error?.type || v.response?.error?.code || v.code || "failed" };
    }
    const out = v.item ? [v.item] : (v.response?.output || v.output || []);
    for (const x of Array.isArray(out) ? out : []) {
      if (x && x.type === "image_generation_call" && x.result) {
        const img = validImage(base64ToBytes(x.result));
        if (img) return { img };
      }
    }
    return { img: null };
  };
  const ct = res.headers.get("content-type") || "";
  if (!res.ok) {
    const e = await res.json().catch(() => null);
    return { ...info, img: null, code: e?.error?.code || e?.error?.type || "http_" + res.status };
  }
  if (ct.includes("application/json")) {
    const r = fromObj(await res.json().catch(() => null));
    return { ...info, img: r.img, code: r.code || (r.img ? null : "no_image") };
  }
  let pending = "";
  let lastCode = null;
  const handleLine = (line) => {
    if (!line.startsWith("data:")) return null;
    const data = line.slice(5).trim();
    if (!data || data === "[DONE]") return null;
    let v;
    try { v = JSON.parse(data); } catch { return null; }
    const r = fromObj(v);
    if (r.code) lastCode = r.code;
    return r.img;
  };
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    pending += value;
    const lines = pending.split("\n");
    pending = lines.pop();
    for (const line of lines) {
      const img = handleLine(line.trim());
      if (img) { try { await reader.cancel(); } catch {} return { ...info, img, code: null }; }
    }
  }
  if (pending.trim()) {
    const img = handleLine(pending.trim());
    if (img) return { ...info, img, code: null };
  }
  return { ...info, img: null, code: lastCode || "no_image" };
}

// Single fallback: POST {base}/images/edits, model gpt-image-2, image[] for both images.
async function callEdits(env, person, outfit, signal) {
  const form = new FormData();
  form.append("image[]", new Blob([person.bytes], { type: person.mime }), person.mime === "image/jpeg" ? "person.jpg" : "person.png");
  form.append("image[]", new Blob([outfit.bytes], { type: outfit.mime }), outfit.mime === "image/jpeg" ? "outfit.jpg" : "outfit.png");
  form.set("model", EDITS_MODEL);
  form.set("prompt", SWAP_PROMPT);
  form.set("size", "1024x1536");
  const res = await fetch(relayBase(env) + "/images/edits", {
    method: "POST",
    redirect: "manual",
    headers: {
      authorization: "Bearer " + env.IMAGE_GEN_API_KEY,
      "x-openai-actor-authorization": RELAY_ACTOR_HEADER
    },
    body: form,
    signal
  });
  const info = { path: "images/edits", model: EDITS_MODEL, http_status: res.status };
  const data = await res.json().catch(() => null);
  if (!res.ok) return { ...info, img: null, code: data?.error?.code || data?.error?.type || "http_" + res.status };
  const b64 = data?.data?.[0]?.b64_json;
  const img = b64 ? validImage(base64ToBytes(b64)) : null;
  return { ...info, img, code: img ? null : "no_image" };
}

// Runs the provider. At most two paid calls: responses, then one edits fallback if no usable image.
// Returns { ok, img, error_code, attempts }.
async function runProvider(env, person, outfit) {
  const attempts = [];
  const started = Date.now();
  const signal = AbortSignal.timeout(PROVIDER_TIMEOUT_MS);
  const personDataUrl = "data:" + person.mime + ";base64," + bytesToBase64(person.bytes);
  const outfitDataUrl = "data:" + outfit.mime + ";base64," + bytesToBase64(outfit.bytes);

  let primary;
  try {
    primary = await callResponses(env, personDataUrl, outfitDataUrl, signal);
  } catch (e) {
    primary = { path: "responses", model: RESPONSES_MODEL, http_status: null, img: null, code: isTimeoutError(e) ? "timeout" : "network_error", err: String(e && e.name) + ": " + String(e && e.message).slice(0, 200) + (e && e.cause ? " cause=" + String(e.cause.message || e.cause).slice(0,200) : "") };
  }
  attempts.push({ path: primary.path, model: primary.model, http_status: primary.http_status, code: primary.code, got_image: !!primary.img, elapsed_ms: Date.now() - started });
  if (primary.img) return { ok: true, img: primary.img, attempts };
  let lastCode = classifyProviderFailure(primary.http_status, primary.code);
  if (lastCode === "content_rejected") return { ok: false, error_code: lastCode, attempts };

  const provider = nonEmpty(env.IMAGE_GEN_PROVIDER) ? env.IMAGE_GEN_PROVIDER.trim() : DEFAULT_PROVIDER;
  if (provider !== "responses-relay-no-fallback" && !signal.aborted) {
    let fb;
    try {
      fb = await callEdits(env, person, outfit, signal);
    } catch (e) {
      fb = { path: "images/edits", model: EDITS_MODEL, http_status: null, img: null, code: isTimeoutError(e) ? "timeout" : "network_error", err: String(e && e.name) + ": " + String(e && e.message).slice(0, 200) + (e && e.cause ? " cause=" + String(e.cause.message || e.cause).slice(0,200) : "") };
    }
    attempts.push({ path: fb.path, model: fb.model, http_status: fb.http_status, code: fb.code, got_image: !!fb.img, elapsed_ms: Date.now() - started });
    if (fb.img) return { ok: true, img: fb.img, attempts };
    lastCode = classifyProviderFailure(fb.http_status, fb.code);
  } else if (signal.aborted) {
    lastCode = "generation_timeout";
  }
  return { ok: false, error_code: lastCode, attempts };
}

async function finishJob(env, job_id, person, outfit) {
  const job = jobs.get(job_id);
  if (job) job.status = "processing";
  const t0 = Date.now();
  let outcome;
  try {
    outcome = await runProvider(env, person, outfit);
  } catch {
    outcome = { ok: false, error_code: "generation_failed", attempts: [] };
  }
  const j = jobs.get(job_id);
  if (!j) return;
  j.elapsed_ms = Date.now() - t0;
  j.attempts = outcome.attempts;
  if (outcome.ok) {
    const result_id = newId();
    results.set(result_id, { bytes: outcome.img.bytes, mime: outcome.img.mime, expires_at: null });
    if (results.size > 50) results.delete(results.keys().next().value);
    j.status = "succeeded";
    j.result_key = result_id;
    j.result_url = "/api/results/" + result_id;
    j.error_code = null;
  } else {
    j.status = "failed";
    j.result_url = null;
    j.error_code = outcome.error_code || "generation_failed";
  }
  // Local diagnostics only: no key, no image bytes.
  console.log(JSON.stringify({ event: "swap_job_finished", job_id, status: j.status, error_code: j.error_code, elapsed_ms: j.elapsed_ms, attempts: j.attempts }));
}

async function handleSwap(request, env, ctx) {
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

  // Real provider. Uploaded bytes are held in memory only for the duration of the job.
  const personBytes = new Uint8Array(await person.arrayBuffer());
  const outfitBytes = new Uint8Array(await outfit.arrayBuffer());
  const job = {
    job_id, status: "queued", result_key: null, result_url: null,
    error_code: null, created_at, expires_at: null, consent: true
  };
  recordJob(job);
  const work = finishJob(env,
    job_id,
    { bytes: personBytes, mime: sniffMime(personBytes.subarray(0, 16)) },
    { bytes: outfitBytes, mime: sniffMime(outfitBytes.subarray(0, 16)) });
  if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(work);
  return json({ job_id, status: "queued", result_url: null, error_code: null }, 202);
}

function handleJob(jobId) {
  const job = jobs.get(jobId);
  if (!job) return json({ status: "failed", error_code: "not_found", message: MESSAGES.not_found }, 404);
  const body = { job_id: job.job_id, status: job.status, result_url: job.result_url, error_code: job.error_code };
  if (job.status === "failed" && job.error_code) {
    body.message = MESSAGES[job.error_code] || "Request failed.";
    return json(body, HTTP[job.error_code] || 502);
  }
  return json(body);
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

const PRODUCTION_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://google-analytics.com https://ssl.google-analytics.com https://www.google-analytics.com https://analytics.googleapis.com https://analytics.googleusercontent.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://googletagmanager.com
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://analytics.google.com https://stats.g.doubleclick.net",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'"
].join("; ");

async function servePage(env, path, status = 200) {
  const res = await env.ASSETS.fetch(new Request("https://assets.local" + path));
  const headers = new Headers(res.headers);
  if (status === 404) headers.set("x-robots-tag", "noindex");
  if (!headers.has("content-security-policy")) headers.set("content-security-policy", PRODUCTION_CSP);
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
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method.toUpperCase();

    if (pathname === "/api" || pathname.startsWith("/api/")) {
      if (pathname === "/api/swap") {
        if (method !== "POST") return json({ status: "failed", error_code: "method_not_allowed", message: MESSAGES.method_not_allowed }, 405, { allow: "POST" });
        return handleSwap(request, env, ctx);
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
