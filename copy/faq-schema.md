# FAQ 与 Schema 文案 — ai clothes swap（05 copy 草案）

状态：**[NEEDS_REVIEW]**。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。域名未提供，JSON-LD 中的绝对 URL 只用占位 `https://[DOMAIN]`，上线前由工程替换为真实域名；不得把占位原样发布。

## 1. 首页可见 FAQ（H2: AI clothes swap FAQ，逐字冻结）

**Q1. What does this AI clothes swap tool do?**
It generates one image of a person wearing a different outfit. You upload a photo of the person and a photo of the outfit, and the tool creates an AI-generated preview with the clothing changed.

**Q2. Do I need to upload two images?**
Yes. You need both a person photo (Your photo) and an outfit image. If one is missing, Swap clothes stays unavailable.

**Q3. Which file types can I upload?**
JPG, PNG, and WebP. If a file is not supported or is too large, the upload area shows a message and you can choose another file.

**Q4. Does the tool change faces?**
No. The tool changes clothing only. The person's face and identity stay the same.

**Q5. Can I upload a photo of someone else?**
Only if that person is an adult who has given you permission. Do not upload photos of celebrities or other people without their permission, and do not upload photos of anyone under 18.

**Q6. How are my photos handled?**
Your images are used only to generate the result you asked for. They are sent to a third-party AI image generation provider to create the result, and they are kept only as long as needed to process your request and deliver it, then deleted. We do not use your uploaded images or results to train our own models. Details are in the Privacy Policy.

**Q7. Why is Swap clothes unavailable?**
Swap clothes stays unavailable until both images are uploaded and the confirmation box is checked. The confirmation is required and is not checked by default.

**Q8. What happens if the swap fails or is unavailable?**
You see an error or a "temporarily unavailable" message, and you can try again later. The tool does not show a sample image or any other image in place of your result.

FAQ 依据：
- Q1–Q3：PRD MVP（双图上传、JPG/PNG/WebP；大小上限 [待确认]，因此不写 MB 数字）。
- Q4–Q5：`compliance/terms.md` §1、§3、§4；`compliance/acceptable-use.md`。
- Q6：`compliance/claims-restrictions.md` §3 对 “How are my photos handled?” 的口径与 `compliance/privacy.md` §3–§4。不写保留天数，不写 private / never stored。
- Q7：04 建议同意确认必需、默认不勾选；`compliance/legal-route-contract.md` §5。
- Q8：`compliance/terms.md` §5；PRD 真实性约束。

FAQ 不写：免费次数、价格、注册要求（“no sign up” 未实现前不承诺）、水印、速度。

## 2. 首页 JSON-LD（`/`）

- `WebApplication` + `FAQPage`。FAQ 在页面可见，因此可输出 FAQPage。
- 不含 `offers` / `Offer` / `AggregateOffer` / `price`（支付保持关闭，本站无已定价格）。
- 不含 `aggregateRating` / `review`（无证据）。
- 不含 `Organization`（品牌与域名未定）。
- `name` 使用描述性称呼 “AI Clothes Swap”，不是品牌命名决定。

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://[DOMAIN]/#app",
      "name": "AI Clothes Swap",
      "url": "https://[DOMAIN]/",
      "description": "Use this AI clothes swap tool to upload a person photo and an outfit photo, then generate one image with the outfit changed. Adults 18+ only.",
      "applicationCategory": "MultimediaApplication",
      "operatingSystem": "Any (web browser)",
      "browserRequirements": "Requires a modern web browser"
    },
    {
      "@type": "FAQPage",
      "@id": "https://[DOMAIN]/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What does this AI clothes swap tool do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It generates one image of a person wearing a different outfit. You upload a photo of the person and a photo of the outfit, and the tool creates an AI-generated preview with the clothing changed."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to upload two images?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You need both a person photo (Your photo) and an outfit image. If one is missing, Swap clothes stays unavailable."
          }
        },
        {
          "@type": "Question",
          "name": "Which file types can I upload?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "JPG, PNG, and WebP. If a file is not supported or is too large, the upload area shows a message and you can choose another file."
          }
        },
        {
          "@type": "Question",
          "name": "Does the tool change faces?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The tool changes clothing only. The person's face and identity stay the same."
          }
        },
        {
          "@type": "Question",
          "name": "Can I upload a photo of someone else?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only if that person is an adult who has given you permission. Do not upload photos of celebrities or other people without their permission, and do not upload photos of anyone under 18."
          }
        },
        {
          "@type": "Question",
          "name": "How are my photos handled?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your images are used only to generate the result you asked for. They are sent to a third-party AI image generation provider to create the result, and they are kept only as long as needed to process your request and deliver it, then deleted. We do not use your uploaded images or results to train our own models. Details are in the Privacy Policy."
          }
        },
        {
          "@type": "Question",
          "name": "Why is Swap clothes unavailable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Swap clothes stays unavailable until both images are uploaded and the confirmation box is checked. The confirmation is required and is not checked by default."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if the swap fails or is unavailable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You see an error or a \"temporarily unavailable\" message, and you can try again later. The tool does not show a sample image or any other image in place of your result."
          }
        }
      ]
    }
  ]
}
```

## 3. FAQPage 一致性

FAQPage 的 8 个 question / answer 与 §1 可见 FAQ 逐字一致（校验见 `claims-scan.md`）。FAQ 答案中的引号在 JSON 中已转义。

## 4. 法律页 JSON-LD

### `/privacy`

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://[DOMAIN]/privacy#webpage",
  "url": "https://[DOMAIN]/privacy",
  "name": "Privacy Policy | AI Clothes Swap",
  "description": "Learn how this AI clothes swap site handles uploaded photos, generated results, third-party processing, and how long images are kept.",
  "inLanguage": "en"
}
```

### `/terms`

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://[DOMAIN]/terms#webpage",
  "url": "https://[DOMAIN]/terms",
  "name": "Terms of Service | AI Clothes Swap",
  "description": "Read the terms for using this AI clothes swap site: eligibility, photo permission, acceptable use, and AI-generated results.",
  "inLanguage": "en"
}
```

## 5. 不输出 schema 的页面

- 404（noindex）：不输出。
- `/cookies`、`/refund`、`/contact`：当前不启用。
- API 与结果资源：noindex，不输出。

[NEEDS_REVIEW]
