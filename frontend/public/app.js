/* 07 frontend — tool state machine for "/" (ai clothes swap pipeline, local implementation).
 * Talks to the Worker API from contracts/data-contract.json:
 *   POST /api/swap, GET /api/swap/:job_id, GET /api/results/:id, GET /api/health
 * No sample images. A result is shown only if the API returns a real result_url.
 * Pending values (size limit, quota number, retention) are never displayed.
 */
(function () {
  "use strict";

  var ALLOWED = ["image/jpeg", "image/png", "image/webp"];
  // Client wait limit before showing the frozen timeout message. Engineering value, not a contract value.
  // Keep this at least as long as the backend provider timeout so a slow generation is not aborted early.
  var CLIENT_TIMEOUT_MS = 300000;
  var POLL_INTERVAL_MS = 1500;

  // Frozen state copy (copy/cta-copy.md §3). Do not edit.
  var COPY = {
    empty: "Add your photo and an outfit image to continue.",
    person_uploaded: "Add an outfit image to continue.",
    outfit_uploaded: "Add your photo to continue.",
    consent_required: "Check the confirmation box to continue.",
    checking: "Checking your image\u2026",
    ready: "Ready. Select Swap clothes.",
    generating: "Creating your result\u2026 Keep this page open.",
    success: "Your result is ready.",
    unsupported_format: "This file type isn't supported. Choose a JPG, PNG, or WebP image.",
    file_too_large: "This file is too large. Choose a smaller image.",
    generation_failed: "The swap didn't finish. Please try again.",
    generation_timeout: "The swap took too long and stopped. Please try again.",
    service_unavailable: "Clothes swap is temporarily unavailable. Please try again later.",
    content_rejected: "This request can't be processed because it doesn't meet our usage rules.",
    quota_reached: "You've reached the usage limit for now. Please try again later.",
    download_failed: "The download didn't start. Please try again.",
    result_expired: "This result is no longer available. Generate a new one if you still need it."
  };

  var ICON = {
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
triangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 9.5v4.5"/><path d="M12 17h.01"/></svg>',
    checkcircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3 5 6v5.5c0 4.3 2.9 7.6 7 9.5 4.1-1.9 7-5.2 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>',
    xcircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M10 9v6"/><path d="M14 9v6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4 19h16"/></svg>',
    dash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 12h12"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="6.5" r="3"/><path d="M5.5 20v-2.5a6.5 6.5 0 0 1 13 0V20"/><path d="M9 13.5 12 16l3-2.5"/></svg>',
    hanger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 7.2a1.8 1.8 0 1 1 1.8-1.8"/><path d="M12 7.2v1.6L3.8 14.6a1.4 1.4 0 0 0 .8 2.6h14.8a1.4 1.4 0 0 0 .8-2.6L12 8.8"/></svg>'
  };

  var form = document.getElementById("swap-form");
  var example = (function () {
    var root = document.getElementById("editable-example");
    if (!root) return null;
    var person = document.getElementById("example-person");
    var outfit = document.getElementById("example-outfit");
    var link = root.querySelector("[data-example-link]");
    if (!person || !outfit || !link) return null;

    function value(input) { return input.value.trim(); }

    function update() {
      var context = {
        person: value(person),
        outfit: value(outfit)
      };
      var params = new URLSearchParams();
      if (context.person) params.set("person", context.person);
      if (context.outfit) params.set("outfit", context.outfit);
      link.href = "/?person=" + encodeURIComponent(context.person) + "&outfit=" + encodeURIComponent(context.outfit);
      link.setAttribute("aria-label", "Open the AI clothes swap tool with this example" + (context.person && context.outfit ? " context" : ""));
      var output = root.querySelector("[data-example-summary]");
      if (output) {
        output.textContent = "Example: " + (context.person || "your photo") + " + " + (context.outfit || "your outfit image");
      }
      track("example_edited", context);
    }

    person.addEventListener("input", update);
    outfit.addEventListener("input", update);
    link.addEventListener("click", function () {
      update();
    });
    update();
    return { update: update };
  })();

  if (!form) return;
  var slots = form.querySelectorAll(".uploads .slot");
  var consentBox = form.querySelector(".consent");
  var consent = document.getElementById("consent");
  var submitBtn = form.querySelector(".action .btn-primary");
  var statusEl = form.querySelector(".action .status");
  var output = form.querySelector(".panel.output");
  var inputs = {
    person: document.getElementById("person-file"),
    outfit: document.getElementById("outfit-file")
  };

  var SLOT = {
    person: { el: slots[0], choose: "Choose photo", replace: "Replace photo", aria: "Upload your photo", glyph: ICON.person },
    outfit: { el: slots[1], choose: "Choose outfit", replace: "Replace outfit", aria: "Upload an outfit image", glyph: ICON.hanger }
  };

  var state = {
    person: null, // { file, url }
    outfit: null,
    slotError: { person: null, outfit: null }, // unsupported_format | file_too_large
    checking: null, // "person" | "outfit"
    phase: "idle", // idle | generating | success | generation_failed | generation_timeout | service_unavailable | content_rejected | quota_reached | result_expired
    jobId: null,
    pollDeadline: null,
    resultUrl: null,
    resultBlob: null,
    downloadFailed: false,
    generationConfigured: null
  };

  // Analytics events are always retained locally. Once the visitor consents,
  // they are also sent to GA4, Microsoft Clarity, Plausible, and the first-party
  // site event endpoint. All vendor and first-party reporting shares this gate.
  var analyticsConsent = false;
  var analyticsSessionId = null;
  var analyticsScriptsLoaded = false;
  var analyticsPageViewSent = false;
  var ANALYTICS_CONSENT_KEY = "acs_analytics_consent";

  function readAnalyticsConsent() {
    try { return window.localStorage.getItem(ANALYTICS_CONSENT_KEY); } catch (e) { return null; }
  }

  function writeAnalyticsConsent(value) {
    try { window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value); } catch (e) { /* storage may be unavailable */ }
  }

  function loadAnalyticsScript(src, id) {
    if (document.getElementById(id)) return;
    var script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function initializeAnalytics() {
    if (!analyticsConsent || analyticsScriptsLoaded) return;
    analyticsScriptsLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", "G-WM7JRPF0FR");
    loadAnalyticsScript("https://www.googletagmanager.com/gtag/js?id=G-WM7JRPF0FR", "ga4-script");

    loadAnalyticsScript("https://www.clarity.ms/tag/100fagnu18c", "clarity-script");

    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
    loadAnalyticsScript("https://plausible.shipsolo.io/js/script.js", "plausible-script");
  }

  function reportPageView() {
    if (!analyticsConsent || analyticsPageViewSent) return;
    analyticsPageViewSent = true;
    track("page_view", { entrance: true });
  }

  function analyticsSession() {
    if (analyticsSessionId) return analyticsSessionId;
    try {
      var bytes = new Uint8Array(8);
      if (window.crypto && typeof window.crypto.getRandomValues === "function") {
        window.crypto.getRandomValues(bytes);
      } else {
        for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
      }
      analyticsSessionId = Array.prototype.map.call(bytes, function (value) {
        return value.toString(16).padStart(2, "0");
      }).join("");
    } catch (e) {
      analyticsSessionId = null;
    }
    return analyticsSessionId;
  }

  function analyticsDetail(detail) {
    if (!detail || typeof detail !== "object") return {};
    var safe = {};
    Object.keys(detail).forEach(function (key) {
      if (!/^[a-z][a-z0-9_]{0,39}$/.test(key)) return;
      var value = detail[key];
      if (typeof value === "string") {
        if (value.length <= 80) safe[key] = value;
      } else if (typeof value === "number" && isFinite(value)) {
        safe[key] = value;
      } else if (typeof value === "boolean") {
        safe[key] = value;
      }
    });
    return safe;
  }

  function track(name, detail) {
    var event = { name: name, at: new Date().toISOString(), props: analyticsDetail(detail) };
    try {
      window.__acsEvents = window.__acsEvents || [];
      window.__acsEvents.push({ event: name, detail: detail || null, t: Date.now() });
      window.dispatchEvent(new CustomEvent("acs:" + name, { detail: detail || null }));
    } catch (e) { /* ignore */ }

    if (!analyticsConsent) return;

    var safeProps = event.props;
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", name, safeProps);
      }
    } catch (e) { /* analytics must not affect the tool */ }
    try {
      if (typeof window.plausible === "function") {
        window.plausible(name, { props: safeProps });
      }
    } catch (e) { /* analytics must not affect the tool */ }
    try {
      if (typeof window.clarity === "function") {
        window.clarity("event", name);
      }
    } catch (e) { /* analytics must not affect the tool */ }

    try {
      var payload = {
        name: name,
        path: window.location.pathname,
        props: safeProps,
        sid: analyticsSession()
      };
      var body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        var sent = navigator.sendBeacon("/api/_site/events", new Blob([body], { type: "application/json" }));
        if (sent) return;
      }
      fetch("/api/_site/events", {
        method: "POST",
        body: body,
        keepalive: true,
        headers: { "content-type": "application/json" }
      }).catch(function () { /* analytics must not affect the tool */ });
    } catch (e) { /* analytics must not affect the tool */ }
  }

  function updateAnalyticsConsent(event) {
    var detail = !!(event && event.detail === true);
    analyticsConsent = detail;
    writeAnalyticsConsent(detail ? "granted" : "declined");
    if (!detail) {
      analyticsSessionId = null;
      analyticsPageViewSent = false;
      return;
    }
    initializeAnalytics();
    reportPageView();
  }

  window.addEventListener("shipsite:analytics-consent", updateAnalyticsConsent);

  if (readAnalyticsConsent() === "granted") {
    analyticsConsent = true;
    initializeAnalytics();
    reportPageView();
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function renderSlot(key) {
    var s = SLOT[key];
    var el = s.el;
    var body = "";
    var replace = "";
    var msg = "";
    el.className = "slot";
    if (state.checking === key) {
      el.classList.add("is-checking");
      body = '<div class="slot-body"><span class="spinner" aria-hidden="true"></span><span class="checking">' + esc(COPY.checking) + "</span></div>";
    } else if (state.slotError[key]) {
      el.classList.add("is-error");
      body = '<div class="slot-body"><span class="glyph" style="color:var(--c-error)">' + s.glyph + '</span><span class="choose-col"><button type="button" class="btn btn-choose" data-pick="' + key + '" aria-label="' + s.aria + '">Choose another file</button></span></div>';
      msg = '<p class="slot-msg" role="alert">' + ICON.triangle + "<span>" + esc(COPY[state.slotError[key]]) + "</span></p>";
    } else if (state[key]) {
      el.classList.add("is-filled");
      body = '<div class="slot-body"><span class="filled-flag">' + ICON.check + 'Selected</span><img class="user-preview" src="' + state[key].url + '" alt=""></div>';
      replace = '<div class="replace-row"><button type="button" class="btn btn-link" data-pick="' + key + '"' + (state.phase === "generating" ? " disabled" : "") + ">" + s.replace + "</button></div>";
    } else {
      body = '<div class="slot-body corners"><span class="glyph">' + s.glyph + '</span><span class="choose-col"><button type="button" class="btn btn-choose" data-pick="' + key + '" aria-label="' + s.aria + '">' + s.choose + "</button></span></div>";
    }
    var meta = el.querySelector(".slot-meta").outerHTML;
    var label = el.querySelector(".slot-label").outerHTML;
    el.innerHTML = label + body + replace + msg + meta;
  }

  function idleStatus() {
    var p = !!state.person, o = !!state.outfit;
    if (state.checking) return ["checking", "busy"];
    if (!p && !o) return ["empty", ""];
    if (p && !o) return ["person_uploaded", ""];
    if (!p && o) return ["outfit_uploaded", ""];
    if (!consent.checked) return ["consent_required", "warn"];
    return ["ready", "ok"];
  }

  function setStatus(key, tone) {
    var icon = tone === "ok" ? ICON.checkcircle : tone === "err" ? ICON.triangle : tone === "busy" ? ICON.clock : ICON.info;
    if (key === "quota_reached") icon = ICON.clock;
    if (key === "service_unavailable") icon = ICON.pause;
    if (key === "content_rejected") icon = ICON.alert;
    statusEl.className = "status" + (tone ? " " + tone : "");
    statusEl.innerHTML = icon + "<span>" + esc(COPY[key]) + "</span>";
  }

  function frameOriginal() {
    if (state.person) {
      return '<div class="frame is-source"><p class="frame-label"><span>Original photo</span></p><div class="frame-box corners"><img class="user-preview" src="' + state.person.url + '" alt=""></div></div>';
    }
    return '<div class="frame"><p class="frame-label"><span>Original photo</span></p><div class="frame-box corners"><span class="frame-msg">' + ICON.dash + "<span>Appears after you upload</span></span></div></div>";
  }

  function noResult(kind, icon) {
    return '<div class="frame ' + kind + '"><p class="frame-label"><span>Result</span></p><div class="frame-box corners"><span class="frame-msg">' + icon + "<span>No result image</span></span></div></div>";
  }

  function banner(kind, text, retry) {
    var icon = ICON.clock;
    if (text === COPY.generation_failed) icon = ICON.xcircle;
    if (text === COPY.download_failed) icon = ICON.triangle;
    if (text === COPY.service_unavailable) icon = ICON.pause;
    if (text === COPY.content_rejected) icon = ICON.alert;
    return '<div class="banner ' + kind + '" role="alert" id="out-banner">' + icon + "<div><p>" + esc(text) + "</p>" +
      (retry ? '<button type="button" class="btn btn-secondary" data-retry>Try again</button>' : "") + "</div></div>";
  }

  function renderOutput() {
    var phase = state.phase;
    var html = '<div class="compare">';
    var tail = "";
    form.classList.remove("has-result", "has-notice");
    if (phase === "generating") {
      html += frameOriginal() + '<div class="frame is-busy"><p class="frame-label"><span>Result</span></p><div class="frame-box corners"><span class="frame-msg"><span class="spinner"></span><span>' + esc(COPY.generating) + "</span></span></div></div>";
    } else if (phase === "success" && state.resultUrl) {
      html += frameOriginal() + '<div class="frame is-ready"><p class="frame-label"><span>Result</span></p><div class="frame-box corners"><img class="result-image" src="' + esc(state.resultUrl) + '" alt="Result"></div></div>';
      if (state.downloadFailed) tail += banner("err", COPY.download_failed, false);
      tail += '<div class="result-actions"><button type="button" class="btn btn-primary btn-lg" data-download>' + ICON.download + 'Download result</button><button type="button" class="btn btn-secondary btn-lg" data-another>Try another outfit</button></div>';
      form.classList.add("has-result");
    } else if (phase === "generation_failed" || phase === "generation_timeout") {
      html += frameOriginal() + noResult("is-error", ICON.xcircle);
      tail += banner("err", COPY[phase], true);
      form.classList.add("has-notice");
    } else if (phase === "generating" && state.jobId && state.pollDeadline && Date.now() >= state.pollDeadline) {
      html += frameOriginal() + '<div class="frame is-busy"><p class="frame-label"><span>Result</span></p><div class="frame-box corners"><span class="frame-msg"><span class="spinner"></span><span>' + esc(COPY.generating) + '</span></span></div></div>';
      tail += '<div class="banner notice" role="status" id="out-banner">' + ICON.clock + '<div><p>' + esc(COPY.generation_timeout) + '</p><button type="button" class="btn btn-secondary" data-continue>Continue checking</button></div></div>';
      form.classList.add("has-notice");
    } else if (phase === "service_unavailable" || phase === "content_rejected" || phase === "quota_reached" || phase === "result_expired") {
      html += frameOriginal() + noResult("is-notice", ICON.clock);
      tail += banner("notice", COPY[phase], false);
      form.classList.add("has-notice");
    } else {
      html += frameOriginal() + '<div class="frame"><p class="frame-label"><span>Result</span></p><div class="frame-box corners"><span class="frame-msg">' + ICON.dash + "<span>Appears after generation</span></span></div></div>";
    }
    html += "</div>";
    var head = output.querySelector(".panel-head").outerHTML;
    var note = '<p class="result-note">' + ICON.info + "<span>AI-generated preview. Results may differ from the real outfit.</span></p>";
    output.innerHTML = head + html + note + tail;
    var img = output.querySelector(".result-image");
    if (img) {
      img.addEventListener("error", function () {
        if (state.phase === "success") { state.phase = "result_expired"; state.resultUrl = null; render(); }
      });
    }
  }

  function render() {
    renderSlot("person");
    renderSlot("outfit");
    var both = !!state.person && !!state.outfit;
    consentBox.classList.toggle("is-attention", both && !consent.checked && state.phase === "idle" && !state.checking);
    consent.disabled = state.phase === "generating";
    var key, tone;
    if (state.phase === "generating") { key = "generating"; tone = "busy"; }
    else if (state.phase === "success") { key = "success"; tone = "ok"; }
    else if (state.phase === "generation_failed" || state.phase === "generation_timeout") { key = state.phase; tone = "err"; }
    else if (state.phase !== "idle") { key = state.phase; tone = "warn"; }
    else { var st = idleStatus(); key = st[0]; tone = st[1]; }
    setStatus(key, tone);
    var canSubmit = both && consent.checked && !state.checking && state.phase !== "generating" && state.phase !== "quota_reached";
    submitBtn.disabled = !canSubmit;
    if (canSubmit) submitBtn.removeAttribute("aria-disabled"); else submitBtn.setAttribute("aria-disabled", "true");
    renderOutput();
    form.setAttribute("data-state", state.phase !== "idle" ? state.phase : key);
  }

  function bringNoticeIntoView() {
    var b = document.getElementById("out-banner");
    if (!b) return;
    var check = function () {
      var el = document.getElementById("out-banner");
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) {
        el.scrollIntoView({ block: "center", behavior: "auto" });
      }
    };
    check();
    // Re-check after the browser's own scroll-into-view of the clicked button has settled.
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(function () { requestAnimationFrame(check); });
    setTimeout(check, 120);
  }

  function clearResult() {
    state.resultUrl = null;
    state.resultBlob = null;
    state.downloadFailed = false;
  }

  function clearJob() {
    state.jobId = null;
    state.pollDeadline = null;
  }

  function sniff(file) {
    return file.slice(0, 12).arrayBuffer().then(function (buf) {
      var b = new Uint8Array(buf);
      if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
      if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
      if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
      return null;
    }).catch(function () { return null; });
  }

  function pick(key) {
    if (state.phase === "generating") return;
    inputs[key].value = "";
    inputs[key].click();
  }

  function onFile(key, file) {
    if (!file) return;
    state.checking = key;
    render();
    var started = Date.now();
    sniff(file).then(function (kind) {
      var wait = Math.max(0, 250 - (Date.now() - started));
      setTimeout(function () {
        state.checking = null;
        if (state[key]) { URL.revokeObjectURL(state[key].url); state[key] = null; }
        if (!kind || (file.type && ALLOWED.indexOf(file.type) === -1)) {
          state.slotError[key] = "unsupported_format";
        } else if (file.size === 0) {
          state.slotError[key] = "unsupported_format";
        } else {
          state.slotError[key] = null;
          state[key] = { file: file, url: URL.createObjectURL(file) };
          track(key === "person" ? "upload_person" : "upload_outfit");
        }
        if (state.phase !== "idle") state.phase = "idle";
        clearResult();
        render();
      }, wait);
    });
  }

  ["person", "outfit"].forEach(function (key) {
    inputs[key].addEventListener("change", function () { onFile(key, inputs[key].files && inputs[key].files[0]); });
  });

  form.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.hasAttribute("data-pick")) { pick(t.getAttribute("data-pick")); return; }
    if (t.hasAttribute("data-retry")) { submit(); return; }
    if (t.hasAttribute("data-continue")) { continuePolling(); return; }
    if (t.hasAttribute("data-another")) { tryAnother(); return; }
    if (t.hasAttribute("data-download")) { download(); return; }
  });

  // Drag and drop onto a slot.
  ["person", "outfit"].forEach(function (key) {
    var el = SLOT[key].el;
    el.addEventListener("dragover", function (e) { e.preventDefault(); });
    el.addEventListener("drop", function (e) {
      e.preventDefault();
      if (state.phase === "generating") return;
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) onFile(key, f);
    });
  });

  consent.addEventListener("change", function () {
    if (state.phase !== "idle" && state.phase !== "generating") { state.phase = "idle"; clearResult(); }
    render();
  });

  function tryAnother() {
    if (state.outfit) { URL.revokeObjectURL(state.outfit.url); }
    state.outfit = null;
    state.slotError.outfit = null;
    state.phase = "idle";
    clearResult();
    render();
    track("try_another_outfit");
  }

  function mapError(code) {
    switch (code) {
      case "missing_person_image":
      case "missing_outfit_image":
      case "consent_required":
        return "idle";
      case "unsupported_format":
      case "file_too_large":
        return code;
      case "generation_timeout": return "generation_timeout";
      case "generation_not_configured": return "service_unavailable";
      case "content_rejected": return "content_rejected";
      case "quota_reached": return "quota_reached";
      case "result_expired": return "result_expired";
      case "generation_failed":
      default: return "generation_failed";
    }
  }

  function attributeInputError(code) {
    var keys = ["person", "outfit"].filter(function (k) { return state[k]; });
    Promise.all(keys.map(function (k) { return sniff(state[k].file).then(function (kind) { return kind ? null : k; }); })).then(function (bad) {
      bad = bad.filter(Boolean);
      if (!bad.length) bad = keys;
      bad.forEach(function (k) {
        state.slotError[k] = code;
        if (state[k]) { URL.revokeObjectURL(state[k].url); state[k] = null; }
      });
      render();
    });
  }

  function handleFailure(data) {
    var code = data && data.error_code;
    track("swap_error", { error_code: code || null });
    if (code === "unsupported_format" || code === "file_too_large") {
      attributeInputError(code);
      state.phase = "idle";
    } else if (code === "consent_required") {
      consent.checked = false;
      state.phase = "idle";
    } else if (code === "missing_person_image" || code === "missing_outfit_image") {
      state.phase = "idle";
    } else {
      state.phase = mapError(code);
    }
    clearResult();
    render();
    if (["quota_reached", "service_unavailable", "content_rejected", "generation_failed", "generation_timeout", "result_expired"].indexOf(state.phase) !== -1) bringNoticeIntoView();
    if (state.phase === "service_unavailable") track("service_unavailable_shown");
  }

  function poll(jobId, deadline) {
    state.jobId = jobId;
    state.pollDeadline = deadline;
    if (Date.now() >= deadline) {
      state.phase = "generating";
      render();
      bringNoticeIntoView();
      return;
    }
    fetch("/api/swap/" + encodeURIComponent(jobId), { headers: { accept: "application/json" } })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        var b = res.body || {};
        if (b.status === "succeeded" && b.result_url) return succeed(b);
        if (b.status === "queued" || b.status === "processing") { setTimeout(function () { poll(jobId, deadline); }, POLL_INTERVAL_MS); return; }
        handleFailure(b);
      })
      .catch(function () { handleFailure({ error_code: "generation_failed" }); });
  }

  function continuePolling() {
    if (!state.jobId) return;
    state.phase = "generating";
    state.pollDeadline = Date.now() + CLIENT_TIMEOUT_MS;
    render();
    poll(state.jobId, state.pollDeadline);
  }

  function succeed(b) {
    // Only accept a same-origin result path produced by the API.
    if (typeof b.result_url !== "string" || b.result_url.indexOf("/api/results/") !== 0) { handleFailure({ error_code: "generation_failed" }); return; }
    fetch(b.result_url)
      .then(function (r) {
        if (r.status === 404 || r.status === 410) { state.phase = "result_expired"; clearResult(); render(); bringNoticeIntoView(); return null; }
        if (!r.ok) throw new Error("result");
        var ct = r.headers.get("content-type") || "";
        if (ct.indexOf("image/") !== 0) throw new Error("not image");
        return r.blob();
      })
      .then(function (blob) {
        if (!blob) return;
        state.resultBlob = blob;
        state.resultUrl = b.result_url;
        state.phase = "success";
        state.downloadFailed = false;
        render();
        bringNoticeIntoView();
        track("swap_success");
      })
      .catch(function () { handleFailure({ error_code: "generation_failed" }); });
  }

  function submit() {
    if (!state.person || !state.outfit || !consent.checked || state.phase === "generating") { render(); return; }
    track("swap_click");
    state.phase = "generating";
    clearJob();
    clearResult();
    render();
    var fd = new FormData();
    fd.append("person_image", state.person.file, state.person.file.name);
    fd.append("outfit_image", state.outfit.file, state.outfit.file.name);
    fd.append("consent", consent.checked ? "true" : "false");
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, CLIENT_TIMEOUT_MS);
    var deadline = Date.now() + CLIENT_TIMEOUT_MS;
    fetch("/api/swap", { method: "POST", body: fd, signal: ctrl ? ctrl.signal : undefined, headers: { accept: "application/json" } })
      .then(function (r) {
        return r.json().catch(function () { return { status: "failed", error_code: r.status === 413 ? "file_too_large" : "generation_failed" }; });
      })
      .then(function (b) {
        clearTimeout(timer);
        if (b && b.status === "succeeded" && b.result_url) { succeed(b); return; }
        if (b && (b.status === "queued" || b.status === "processing") && b.job_id) { poll(b.job_id, deadline); return; }
        handleFailure(b || {});
      })
      .catch(function (err) {
        clearTimeout(timer);
        if (err && err.name === "AbortError") {
          state.phase = "generating";
          state.pollDeadline = Date.now() + CLIENT_TIMEOUT_MS;
          render();
          bringNoticeIntoView();
          track("swap_error", { error_code: "generation_timeout" });
          return;
        }
        handleFailure({ error_code: "generation_not_configured" });
      });
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); submit(); });

  function download() {
    track("download_click");
    if (!state.resultUrl) return;
    var done = function (blob) {
      try {
        var ext = blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "clothes-swap-result." + ext;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
        state.downloadFailed = false;
        render();
      } catch (e) {
        state.downloadFailed = true;
        render();
      }
    };
    if (state.resultBlob) { done(state.resultBlob); return; }
    fetch(state.resultUrl).then(function (r) {
      if (r.status === 404 || r.status === 410) { state.phase = "result_expired"; clearResult(); render(); bringNoticeIntoView(); return null; }
      if (!r.ok) throw new Error("dl");
      return r.blob();
    }).then(function (b) { if (b) done(b); }).catch(function () { state.downloadFailed = true; render(); });
  }

  // Health: if generation is not configured, the tool still renders; submitting returns the service-unavailable state.
  fetch("/api/health", { headers: { accept: "application/json" } })
    .then(function (r) { return r.json(); })
    .then(function (h) { state.generationConfigured = !!(h && h.generation_configured); })
    .catch(function () { state.generationConfigured = false; });

  consent.checked = false; // required, never pre-checked
  render();

  // Render plans only from the site's payment catalog. The catalog is the
  // single source of truth; a failed request must never show a stale or
  // fabricated price.
  var pricingMount = document.getElementById("pricing-catalog");
  if (pricingMount) {
    var pricingEndpoint = pricingMount.getAttribute("data-pricing-endpoint") || "/api/pricing/catalog";
    var pricingEsc = function (value) {
      return String(value == null ? "" : value).replace(/[&<>\"]/g, function (char) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[char];
      });
    };
    var renderPricing = function (catalog) {
      var plans = Array.isArray(catalog && catalog.plans) ? catalog.plans : [];
      pricingMount.innerHTML = "";
      if (!plans.length) {
        pricingMount.innerHTML = "<p>No paid plans are currently available.</p>";
        return;
      }
      var cards = plans.map(function (plan) {
        var price = plan && plan.price != null ? "<p class=\"price\"><strong>" + pricingEsc(plan.price) + "</strong></p>" : "";
        var features = Array.isArray(plan && plan.features) ? plan.features : [];
        var items = features.map(function (feature) { return "<li>" + pricingEsc(feature) + "</li>"; }).join("");
        return "<article class=\"plan-card\"><h3>" + pricingEsc(plan.name || plan.id) + "</h3>" + price + (items ? "<ul>" + items + "</ul>" : "") + "</article>";
      }).join("");
      pricingMount.innerHTML = "<div class=\"pricing-grid\">" + cards + "</div>";
    };
    var loadPricing = function () {
      pricingMount.setAttribute("aria-busy", "true");
      fetch(pricingEndpoint, { headers: { accept: "application/json" } })
        .then(function (response) {
          if (!response.ok) throw new Error("pricing catalog unavailable");
          return response.json();
        })
        .then(renderPricing)
        .catch(function () {
          pricingMount.innerHTML = "<p>Plans are temporarily unavailable. Please try again later.</p>";
        })
        .then(function () {
          pricingMount.setAttribute("aria-busy", "false");
        });
    };
    loadPricing();
  }
})();
