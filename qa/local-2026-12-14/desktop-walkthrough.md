# Desktop walkthrough: http://127.0.0.1:8787 (2026-12-14, local)

Method: real Chrome on the box desktop, driven through browser automation (actual clicks/file inputs, live DOM, live network). No code changes, no deploy, no payments.
Viewport: **1306 x 748** CSS px (page viewport as reported by the browser; screenshots are 1306x748).

## 1. First screen (fresh load): PASS
- Evidence: evidence/01-desktop-home-first-screen.png
- H1: "AI Clothes Swap". Title: "AI Clothes Swap: Swap the Outfit in a Photo".
- Brand: "[PRODUCT_NAME]" placeholder in header and footer (no real brand yet, expected for local).
- Upload areas "01 Your photo" (Choose photo) and "02 Outfit image" (Choose outfit) are both visible without scrolling, along with the Original photo / Result panels.
- CTA "Swap clothes" is disabled (greyed). Status: "Add your photo and an outfit image to continue." The button sits just below the fold at 748px height. Minor, not blocking.
- Consent checkbox: **unchecked** by default.
- No payment, price, or checkout UI anywhere on the page.

## 2. T3: missing file / consent: PASS
- Person only (person.png): button stays disabled. Transient "Checking your image…" status, then "Add an outfit image to continue." (02-desktop-t3-person-only.png)
- Force-clicked the disabled button: no POST /api/swap was made. The only requests were blob: preview loads.
- Added outfit.png with consent unchecked: disabled, status "Check the confirmation box to continue." (03-desktop-t3-both-no-consent.png)

## 3. T4: unsupported files: PASS (with a timing note)
- Note: the file inputs use accept="image/jpeg,image/png,image/webp". For this test the files were set directly on the input, the same way a user picking "All files" or dragging would. The native dialog filter was not exercised.
- unsupported.gif in Outfit slot: after a "Checking your image…" state of roughly 1–2 s (one immediate read caught the checking state), the slot turns red and shows alert "This file type isn't supported. Choose a JPG, PNG, or WebP image." with a "Choose another file" button. The error is next to the Outfit slot only. (04-desktop-t4-gif-outfit-error.png)
- Then outfit.png was accepted: "SELECTED / Replace outfit", and the alert went away (0 alerts). (05-desktop-t4-outfit-valid-after-error.png)
- not-image.txt in Your photo slot: same alert next to the Your photo slot only. (06-desktop-t4-txt-person-error.png). person.png afterwards cleared it.
- Button stayed disabled throughout, with status "Add your photo and an outfit image to continue." No server request for bad files (client-side validation).

## 4. T5: submit with generation not configured: PASS
- Both PNGs plus consent checked: button enabled, status "Ready. Select Swap clothes."
- After clicking, status reads "Clothes swap is temporarily unavailable. Please try again later." The output panel shows an alert with the same text.
- Result area: "No result image". No substitute, sample, or generated image appeared. The only images are the two uploaded previews (person blue, outfit orange).
- Network: POST /api/swap → **503**, body `{"status":"unavailable","error_code":"generation_not_configured","message":"Generation is not configured.","job_id":"6d284d13af5843c998825dbd8631e14b"}`. No result_url.
- GET /api/health → 200 `{"generation_configured":false}`
- Evidence: 07-desktop-t5-unavailable.png, 08-desktop-t5-unavailable-fullpage.png

## 5. T7: Privacy / Terms (footer links): PASS (drafts)
- /privacy → 200, "Privacy Policy", "Last updated: 14 December 2026". Banner: "DRAFT for product disclosure review. Not legal advice. Not a compliance approval. Placeholders in [square brackets] must be resolved before publication."
  Open placeholders: product name, analytics tool, retention periods, provider plus retention, log retention, per-visitor identifier, hello@ contact. (09-desktop-t7-privacy.png)
- /terms → 200, "Terms of Service" plus "Acceptable Use Rules", both DRAFT, same banner. Placeholders: product name, usage limits, hello@ contact. Section 5: "We do not substitute sample images or other images for a generated result." Section 7: payments closed. (10-desktop-t7-terms.png)

## 6. 404: PASS
- /does-not-exist → HTTP 404, title "Page not found", shows "404 / Page not found / The page you are looking for doesn't exist or has moved." with a "Back to the AI clothes swap tool" button. (11-desktop-404.png)

## 7. Console / storage
- Homepage: first load logged one console error, "Failed to load resource: 404". No 4xx/5xx site response was captured in that or a repeat load, and the HTML has no favicon link. Probably /favicon.ico from the browser; not reproduced on reload. Low.
- After failed submit: one console error "Failed to load resource: 503" for POST /api/swap. This is expected (browser logs non-2xx fetch). No JS exceptions.
- Cookies: no Set-Cookie on /. localStorage: not inspected in the Application panel (browser automation has no access to it). Not verified.

## 8. Horizontal overflow: none observed (full-page screenshot 1291px wide, no horizontal scrollbar). scrollWidth was not measured programmatically.

## Not marked: T2, T6, T8 (out of scope for this pass).
