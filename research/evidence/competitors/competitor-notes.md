# ai clothes swap — competitor minimum capability notes

- Captured: 2026-12-14 20:05–20:11 Asia/Shanghai (UTC+8)
- Method: read-only browsing. No uploads, no Generate clicks, no sign-up/login, no purchases, no captcha solved. Quotes are verbatim from each official page (FAQ answers taken from visible FAQ text / page FAQ schema where collapsed).
- Screenshots: `screenshots/` (list at bottom).

## Comparison table

| # | Site | Loaded | Inputs (minimum) | Signup before use | Official free/quota quote | Paid price (official) | Ads visible |
|---|------|--------|------------------|-------------------|---------------------------|------------------------|-------------|
| 1 | bitStudio | Yes | Person photo + outfit photo; optional custom instructions | No (free tools) | "You do NOT need to sign up to use bitStudio's free tools. As a free user, you have daily limits and your photos will have watermarks." / pricing table "AI Clothes Changer per day: 5" (Free) | $15/mo 150 credits; $39/mo 350; $99/mo 1,000; packs $15/100, $30/250, $65/600 | No |
| 2 | A2E | No — HTTP 404 | n/a | n/a | 页面未写明免费额度 (page not found) | 未展示 | n/a |
| 3 | EasyFaceSwap | No — HTTP 403 | n/a | n/a | 页面未写明免费额度 (blocked) | 未展示 | n/a |
| 4 | Magic Hour | Yes (redirect) | Person image + clothing image; presets; region option | No | "You can try up to 3 outfit swaps per day without signing up. People on the same network share this allowance across some free image tools." | Yearly view (CNY): Creator ¥79/mo (¥126 monthly), ¥948/yr, 144,000 credits; Pro ¥172/mo (¥270 monthly), ¥2,064/yr, 300,000; Business ¥468/mo (¥702 monthly), ¥5,616/yr, 840,000 | No |
| 5 | AIClothSwap | Yes | Person photo + outfit images (≤2 Standard / ≤6 Studio) or text description | No for 1 trial; human-verification gate before Generate | "Try 1 free 1K result with a watermark. Sign in for 20 Standard credits." | $19.99/mo 750 credits; $89.90/yr (list $179.80) 10,000 credits; packs $19.99/400, $44.99/1,000, $89.99/2,000 | No |
| 6 | Viggle | Yes | Person photo/video + motion video + text prompt (video outfit change) | FAQ: Remake runs on paid plans | "Remake runs on paid plans. For a free way to put one person from a photo into a dance, use a template in Mix; it swaps the whole person, clothes included." | Pro $9.99/mo ($7.99/mo yearly) 80 credits; Pro Plus $19.99 ($15.99 yearly) 200; Max $79.99 ($63.99 yearly) 800 | No |
| 7 | Mage | Yes (found via /apps) | Base image + reference outfit; model/resolution options | Not stated on tool page | 页面未写明免费额度 ("Get 300 free Gems" badge in header only) | Basic $10/mo 500 Gems; Pro $30/mo 1,500; Pro Plus $60/mo 3,500; Max $200/mo 15,000; Gems $10/10,000 etc. Swap costs 24 Gems | No |
| 8 | Looksy AI | Yes | Your photo + clothing photo or prompt; preset effects | Contradictory (see notes) | "Free 3 Swaps / Day"; "Free AI clothes changer with 3 swaps included"; FAQ: "Yes — it's free to try and no credit card is required." | $3.99/week; $9.99/month; $119.99 one-time 5,000 credits (USD) | No |
| 9 | EzEditor | Yes | Person image + outfit image or prompt; model/ratio/resolution | No | "We provide 5 free credits every day, so you can test different outfits and styles before deciding whether you need additional credits." | One-time: $9.99/100, $29.99/400, $69.99/1,600, $99.99/3,000 credits | No |
| 10 | Higgsfield | Yes | Your image + character/outfit image; no prompt | Implied yes (credits on sign-up) | "Yes. Sign-up gives new accounts 10 free credits for a free AI clothes swap. The credit cost is shown before you generate." | Basic $9/mo 120 credits; Plus $49/mo (shown $25/mo yearly) 1,000; Ultra $129/$250/$375 per month 3,000/6,000/9,000 | No |
| 11 | Drape (reference) | Yes | Your photo + outfit image (one garment) | No | 页面未写明免费额度 | 未展示 (no pricing page) | No |

Minimum common capability across working photo tools: 2 image uploads (person + garment) → one edited photo; optional prompt and presets are common extras. Free tier is nearly always a small daily quota (3–5/day) or signup credits (10–20), often watermarked until paid.

---

## 1. bitStudio
- Final URL: https://bitstudio.ai/ai-clothes-changer — title "AI Clothes Changer – Try On Any Outfit Instantly | bitStudio" — HTTP 200
- Inputs: PERSON IMAGE + OUTFIT IMAGE (flat lay or on-model); CUSTOM INSTRUCTIONS (OPTIONAL); quality tiers Turbo (FREE) / Standard (1 CREDIT) / Max (2 CREDITS)
- Output (copy): photo with changed outfit; "Detailed down to the stitch", "Perfect Text", "Flat Lay to Any Angle", "Complex Patterns Retained"
- Signup: not required for free tools
- Free/quota: "now you can try it for free, no login required."; "You do NOT need to sign up to use bitStudio's free tools. As a free user, you have daily limits and your photos will have watermarks."; tool shows "Checking today's free usage…"; pricing table "AI Clothes Changer per day  5  20  1,000  1,000" (Free/Basic/Pro/Ultra); Free plan "Monthly credits 10"
- Pricing (https://bitstudio.ai/pricing): Basic $15/month, 150 credits; Pro $39/month, 350 credits (rollover 1 month); Ultra $99/month, 1,000 credits (rollover 2 months); Enterprise custom. Packs: $15/100, $30/250, $65/600 credits.
- Ads: none visible
- Quality: full working tool UI; sample/marketing images below; free tier watermarked
- Type: AI photo clothes changer / virtual try-on (also sells B2B Virtual Fitting Rooms for Shopify)

## 2. A2E
- Guessed URL https://video.a2e.ai/image-generator/virtual-try-on → HTTP 404 "404 Not Found — The requested page could not be found." Root https://video.a2e.ai/ and https://a2e.ai/ (www redirects there) also return 404; no navigation available.
- Free/quota: 页面未写明免费额度; paid: 未展示. Blocker recorded; moved on.

## 3. EasyFaceSwap
- URL https://easyfaceswap.com/ai-clothes-swap → HTTP 403 "403 Forbidden nginx/1.24.0 (Ubuntu)" (via Cloudflare). Root also 403. Reported as server_refusal.
- Free/quota: 页面未写明免费额度; paid: 未展示. Blocker recorded; moved on.

## 4. Magic Hour
- Found via /tools list. https://magichour.ai/tools/ai-clothes-changer redirects to https://magichour.ai/products/ai-clothes-changer — title "Free AI Clothes Changer & AI Dress Changer Online (No Sign Up, No Watermark) | Magic Hour" — HTTP 200
- Inputs: Person image + Clothing image; options Entire Outfit / Upper Body Only / Lower Body Only; preset outfits (Barbie, Kill Bill, Thriller); sample image
- Output (copy): edited photo, downloadable; tool shows "3 images left today"; API "From $0.024 / image", "From 25 credits / image"
- Signup: "No. AI clothes changer works in your browser with no account, no sign up, and nothing to install."
- Free/quota: "free, no signup, no watermark."; "Yes. You can try up to 3 outfit swaps per day without signing up. People on the same network share this allowance across some free image tools."; "No watermark on photos for all users, including free users with no sign up."; signed-in "A 640px outfit swap with FLUX.2 Klein costs 5 credits"
- Pricing (https://magichour.ai/pricing, displayed in CNY, Yearly toggle on): Creator CN¥79/month (CN¥126 struck) CN¥948 billed yearly, 144,000 credits; Pro CN¥172/month (CN¥270) CN¥2,064/yr, 300,000 credits; Business CN¥468/month (CN¥702) CN¥5,616/yr, 840,000 credits. Credit packs 4,000–256,000 credits (prices still "Loading...").
- Ads: none visible
- Quality: working UI, Product Hunt reviews, strong product-led copy
- Type: AI photo clothes changer / virtual try-on

## 5. AIClothSwap
- URL https://aiclothswap.com/ — title "AI Clothes Swap — Free AI Clothes Changer & Virtual Try On" — HTTP 200
- Inputs: Person photo; outfit images (0/2 Standard, up to 6 Studio); "DESCRIBE YOUR OUTFIT (REQUIRED WITHOUT AN OUTFIT IMAGE)"; curated presets; resolution 1K (8 cr) / 2K (12 cr); Studio Quality from 15 credits
- Output (copy): full outfit swap photo; free result watermarked; paid watermark-free 2K
- Signup: first preview without sign-in; "Verify you are human to enable Generate." (not solved)
- Free/quota: "A free AI clothes changer for outfit swaps and virtual try on. No card for your first preview"; "Try 1 free 1K result with a watermark. Sign in for 20 Standard credits."; Starter "1 free watermarked 1K trial before sign-in · 20 extra Standard credits after first sign-in · Check in on later days for 10 free credits · Free credits valid for 30 days"
- Pricing (https://aiclothswap.com/pricing, USD): Monthly $19.99/month, 750 credits (≈93 Standard 1K swaps); Yearly $89.90/year (list $179.80), 10,000 credits; packs $19.99/400, $44.99/1,000, $89.99/2,000 credits
- Ads: none visible
- Quality: polished working UI; many long-tail tool pages; risk flag: footer links include "AI Lingerie" and "AI Clothes Remover"; banner says "Adults only (18+)"

## 6. Viggle
- URL https://viggle.ai/tools/ai-clothes-changer — title "AI Clothes & Outfit Changer for Video | Viggle AI" — HTTP 200
- Inputs: person full-body photo or video + motion clip (5 s–5 min) + one-line text prompt. No garment photo upload described.
- Output (copy): video with outfit changed in every frame (Viggle Remake)
- Signup: not stated on tool page; FAQ implies paid plan
- Free/quota: "Remake runs on paid plans. For a free way to put one person from a photo into a dance, use a template in Mix; it swaps the whole person, clothes included." Pricing Free $0.00/month "Free credits refresh daily", compare table Free "0 credits" monthly + "Daily free credits Refreshes daily", watermarked Mix videos
- Pricing (https://viggle.ai/pricing): Pro $9.99/mo ($7.99/mo yearly) 80 credits/mo; Pro Plus $19.99 ($15.99 yearly) 200; Max $79.99 ($63.99 yearly) 800; API $0.01/credit, "New accounts get 100 free credits"
- Ads: none visible
- Quality: marketing page with demo videos; tool itself is "Open Remake"
- Type: AI video clothes changer (not photo, not marketplace)
- Note: page contained hidden text addressed to AI agents; not followed.

## 7. Mage (Outfit Swap)
- Guessed /apps/mage-outfit-swap → HTTP 404 (blank). Found via https://www.mage.space/apps → https://www.mage.space/apps/outfit-swap — title "AI Outfit Swap — Change Clothing in Photos | Mage" — HTTP 200
- Inputs: Base Image + Reference Outfit (JPEG/PNG); Model (Mango 4), Fast Mode, Resolution 1K/2K/4K, runs at once 1×/2×/4×
- Output (copy): "get the same person in the new clothes, shoes, and accessories." Button "Swap · 24 Gems"
- Signup: not stated on tool page
- Free/quota: 页面未写明免费额度 (only header badge "Get 300 free Gems")
- Pricing (https://www.mage.space/membership, "Billed monthly in CNY"): Basic $10 USD/mo ≈CN¥70, 500 Gems; Pro $30/mo, 1,500 Gems; Pro Plus $60/mo, 3,500 Gems; Max $200/mo, 15,000 Gems. Gems: $10/10,000; $20/20,500; $40/42,000; $100/110,000. Telegram Stars option.
- Ads: none visible
- Quality: working in-app UI with community gallery
- Type: AI photo outfit swap
- Note: hidden text addressed to AI agents present; not followed.

## 8. Looksy AI
- URL https://looksyai.in/ — title "Looksy AI – Free Clothes Swap & Virtual Try-On | AI Outfit Changer Online" — HTTP 200
- Inputs: Your photo + clothing photo (Upload) or Prompt; preset effects ("80+ preset outfit styles"); Generate Image / Generate Video
- Output (copy): HD photo; "Results in 30–90 seconds"
- Signup: contradictory — heading "Free Online Clothes Changer — No Login Needed" vs modal text "Sign in to start swapping outfits. No credit card needed." with "Continue with Google"
- Free/quota: "Free 3 Swaps / Day"; "Free AI clothes changer with 3 swaps included"; "Yes — it's free to try and no credit card is required."
- Pricing (on-page #pricing, USD): Free $0 forever; Weekly $3.99/week; Monthly $9.99/month; Mega Pack $119.99 one-time, 5,000 credits. Hidden modals also list INR packs (₹49/5 … ₹9,999/5,000) and "$0.99 5 credits" offer. Notice: "Credit top-ups are temporarily paused while we move to a new payment provider."
- Ads: none visible
- Quality: landing renders with large empty areas in full-page capture (scroll/animation reveal); "iOS — Coming Soon / Android — Coming Soon" despite "Get the App"; testimonials unverifiable
- Type: AI photo clothes changer / virtual try-on

## 9. EzEditor
- URL https://ezeditor.ai/ai-clothes-changer → https://ezeditor.ai/ai-clothes-changer/ — title "Free AI Clothes Changer & Virtual Try-On Online | No Sign Up" — HTTP 200
- Inputs: Person image (required) + Outfit image or Prompt; model select (EzEditor 1.0/2.2/2.5, Seedream 5); ratio; resolution 1K/2K/4K (PRO); cost shown "Generate 1"
- Output (copy): image "with no watermark"; before/after samples
- Signup: "No. You can use our AI Clothes Changer online without signing up or logging in."
- Free/quota: "Yes. You can try the basic AI clothes changing features for free without an account. We provide 5 free credits every day, so you can test different outfits and styles before deciding whether you need additional credits."
- Pricing (https://ezeditor.ai/pricing/, one-time, USD): Starter $9.99/100 credits; Basic $29.99/400; Pro $69.99/1,600; Premium $99.99/3,000. Payment via Telegram Stars / gift card / local wallet; "All purchases are final and non-refundable."
- Ads: none visible
- Quality: working UI; multi-model wrapper
- Type: AI photo clothes changer / virtual try-on

## 10. Higgsfield (Outfit Swap)
- Found via /apps → https://higgsfield.ai/apps/outfit-swap — title "Free AI Clothes Swap & Outfit Swap: Virtual Try-On | Higgsfield" — HTTP 200
- Inputs: Your image + Character (outfit) image; no prompt; Generate shows cost "2"
- Output (copy): virtual try-on preview image; "not a sizing or fitting check"
- Signup: implied — free credits granted on sign-up
- Free/quota: "Yes. Sign-up gives new accounts 10 free credits for a free AI clothes swap. The credit cost is shown before you generate."; pricing FAQ "Higgsfield offers a Free plan with limited access to selected AI models, no monthly credits, and one generation at a time."
- Pricing (https://higgsfield.ai/pricing; plan cards rendered as skeleton on first load, prices from page structured data + visible recommender): Basic $9/mo (annual $108/yr) 120 credits; Plus $49/mo (annual $300/yr, shown $25/mo billed yearly) 1,000 credits; Ultra $129 / $250 / $375 per month for 3,000 / 6,000 / 9,000 credits (annual $540 / $960 / $1,380). Sale banner "up to 70% off".
- Ads: none visible (promo sale banner only)
- Quality: working UI inside large creative suite
- Type: AI photo outfit swap / virtual try-on
- Note: hidden text addressed to AI agents present (and visible "Are you an AI agent?" pricing link); not followed.

## 11. Drape (reference only — not modified)
- URL https://drape-ai-clothes-swap.yanweijie2781.workers.dev/ — title "AI Clothes Swap – Try On Outfits in Photos | Drape"
- Inputs: Your photo (front-facing, torso visible) + outfit image (one garment); consent checkbox to send images to zapi.deuo.top and upstream provider
- Output (copy): before/after result with download; "AI illustrations" examples
- Signup: none shown
- Free/quota: 页面未写明免费额度 ("View examples without using credits.")
- Pricing: 未展示 (no pricing page)
- Ads: none visible
- Quality: minimal working UI with honest limitation notes on examples
- Type: AI photo clothes changer

## Screenshots (screenshots/)
- 01-bitstudio-tool.png, 01-bitstudio-pricing.png
- 02-a2e-guessed-404.png
- 03-easyfaceswap-403.png
- 04-magichour-tool.png, 04-magichour-pricing.png
- 05-aiclothswap-home-tool.png, 05-aiclothswap-pricing-membership.png, 05-aiclothswap-pricing-creditpacks.png
- 06-viggle-tool.png, 06-viggle-pricing.png
- 07-mage-guessed-404-blank.png, 07-mage-tool.png, 07-mage-pricing.png
- 08-looksy-tool.png, 08-looksy-pricing-section.png, 08-looksy-pricing-viewport-blank.png
- 09-ezeditor-tool.png, 09-ezeditor-pricing.png
- 10-higgsfield-tool.png, 10-higgsfield-pricing.png, 10-higgsfield-pricing-skeleton-first-load.png
- 11-drape-reference-tool.png
