# Mobile walkthrough — local 2026-12-14

Viewport method: Playwright `setViewportSize` on the real Chrome tab (CSS viewport 390x844; screenshots are exactly 390x844 px). Not OS window resize / DevTools device mode. Touch emulation not enabled (mouse/tap via Playwright).

## 1. First screen (50-mobile-first-screen.png)
- H1: "AI Clothes Swap". Brand link: "[PRODUCT_NAME]".
- Both upload slots visible without scrolling: "01 Your photo / Choose photo" (button y≈429) and "02 Outfit image / Choose outfit" (button y≈697, slot bottom near 844; helper text partly below fold).
- Consent checkbox: unchecked. No payment UI seen.
- No horizontal overflow visible.

## 2. T3 (51, 52)
- Person only: slot "SELECTED / Replace photo"; Swap clothes disabled; status "Add an outfit image to continue."
- Both, consent unchecked: disabled; status "Check the confirmation box to continue."

## 3. T4 discoverability (53, 54, 55)
- Method: file set directly on the input (accept="image/jpeg,image/png,image/webp"); native dialog not used.
- Reloaded, scrolled outfit slot into view, set unsupported.gif.
- Error (role=alert): "This file type isn't supported. Choose a JPG, PNG, or WebP image." Button becomes "Choose another file"; slot turns red/pink with red icon.
- Bounding box: x=33 y≈285 w=309 h≈39 → bottom ≈324 vs viewport 844. FULLY VISIBLE, not cut off. No extra scroll needed.
- After outfit.png: error cleared, "SELECTED / Replace outfit", status "Add your photo to continue."
- Your photo + not-image.txt: same error text, box y≈17 h≈39, fully visible (page auto-scrolled to it).

## 4. T5 (56)
- Both PNGs, consent checked, tapped Swap clothes (enabled).
- POST /api/swap → 503 {"status":"unavailable","error_code":"generation_not_configured","message":"Generation is not configured.",...}
- UI: "Clothes swap is temporarily unavailable. Please try again later." (status under button and notice in output area). Result: "No result image". No substitute image.
- Page scrolled the output area/notice into view.

## 5. Privacy/Terms (57, 58)
Both show "DRAFT for product disclosure review. Not legal advice. Not a compliance approval. Placeholders in [square brackets] must be resolved before publication."

## 6. 404 (59)
/does-not-exist → HTTP 404, "404 / Page not found / The page you are looking for doesn't exist or has moved. / Back to the AI clothes swap tool".

## 7. Console
Only network errors: 404 favicon.ico, 503 /api/swap, 404 /does-not-exist. No JS exceptions seen.

## 8/9. Overflow
390, 320x700, 768x1024 on /, /privacy, /terms, 404: no horizontal overflow seen; horizontal wheel did not shift layout (60, 61).

Not assessed: T2, T6, T8.

## Follow-up: outfit error at scrollY 0 (62, 63)
Correction: screenshot 53 was taken after scrolling the Outfit slot up, so it does not represent the first-screen position.
- 390x844, fresh load, no scrolling; file set on #outfit-file (no click, so nothing moved the page). scrollY at screenshot ≈ 0 (inferred: the screenshot matches the unscrolled first screen; scrollY itself could not be read because in-page JS is blocked).
- Red Outfit slot and "Choose another file" (button y≈707–747) are visible.
- Error box: y≈820 to ≈859 (h≈39, 2 lines). Only the first line, "This file type isn't supported. Choose a JPG,", is partly visible (~24 of 844 px). The second line, "PNG, or WebP image.", is cut off below the viewport.
- Discoverability at top: the user sees the red slot, red icon and "Choose another file", plus a partial first line; the full reason needs a small scroll.
- After a 120px scroll (63): error y≈700–739, full sentence visible.
- 64 not needed: 52 shows "Check the confirmation box to continue." and the disabled button.
