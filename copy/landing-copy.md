# 落地页文案与转化结构 — ai clothes swap（05 copy 草案）

## 1. 基本信息

- 项目：\`ai-clothes-swap-pipeline\`
- 域名/候选域名：未提供 \`[DOMAIN]\`
- 产品名：未定 [待确认]，不发明品牌名
- 当前阶段：\`05-copy\`
- 执行方：文案与设计
- 日期：2026-12-14
- 状态：**[NEEDS_REVIEW]**
- 上游结论保留：主词 \`ai clothes swap\` 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**。不是 BUILD_NOW。

## 2. 上游输入

- 输入文件：\`project-control.md\`、\`stage-status.md\`、\`blocked-log.md\`、\`kanban-plan.md\`、\`stage-dag.md\`；\`research/\` 交接、报告与 \`research/midctrl-review.md\`；\`prd/\` 全部（含 \`midctrl-review.md\`、\`page-matrix.md\`、\`route-contract.md\`、\`asset-inventory.md\`、\`data-contract.md\`、\`visual-style-brief.md\`）；\`pricing/\` 全部（含 \`midctrl-review.md\`、\`plan-matrix.md\`、\`upgrade-cta.md\`、\`entitlement-fields.md\`）；\`compliance/\` 全部（含 \`midctrl-review.md\`、\`claims-restrictions.md\`、\`legal-route-contract.md\`、\`acceptable-use.md\`、\`privacy.md\`、\`terms.md\`、\`cookie-policy.md\`）。
- 关键假设：
  - 首页即工具；双图上传（人物图 + 服装图）→ 一张换装照片 → 下载。
  - 支付保持关闭；本站无已定价格；免费额度数值 [待确认]。
  - 上传前同意确认必需、默认不勾选（04 建议，中控复核记录）。
  - 生成接口密钥 \`IMAGE_GEN_API_KEY\` 未为本站配置，当前只能出现“服务暂不可用”状态。
- 缺失信息：域名、产品名、免费额度数值与计数窗口、生成供应商、保留时长、示例素材授权、目标市场是否保持 US / English。均不阻断 v0 文案草案，已标 [待确认]。
- 未读取、未沿用 \`/workspace/ai-clothes-swap-new\`；未修改 Drape。竞品标题与 H1 只用于避免雷同，不作为文案来源。

## 3. 本阶段结论

- 结论一句话：为唯一主 SEO 页 \`/\`（主词 \`ai clothes swap\`）和两个法律页冻结 title / meta / H1 / H2 / 首屏 / FAQ / schema / CTA / 合规声明草案；首页工具优先，如实说明限制，不写价格、不承诺免费范围、不冒充生成结果。
- 证据：页面矩阵（\`prd/page-matrix.md\`）；CTA 边界（\`pricing/upgrade-cta.md\`）；必须披露与禁用表达（\`compliance/claims-restrictions.md\`）。
- 风险：C_WATCH 被误写；示例素材缺失；生成密钥未配置；域名缺失。

---

## 首页 \`/\` 文案（英文，逐字冻结）

### Hero + 工具区（首屏）

**Header**
- 站点名：\`[PRODUCT_NAME]\`【PENDING CONFIRMATION】
- 导航：How it works · Photo tips · FAQ

**H1**
AI Clothes Swap

**Subhead**
Upload a photo of a person and a photo of an outfit. Get one AI-generated image of that person wearing that outfit.

**首屏小字**
Changes clothing only. For adults 18+.

**工具：上传区 A**
- 标签：Your photo
- 空态：Choose photo
- 提示：A clear, front-facing photo where the body is visible.
- 格式：JPG, PNG, or WebP.
- 已上传后操作：Replace photo

**工具：上传区 B**
- 标签：Outfit image
- 空态：Choose outfit
- 提示：A flat lay or a photo where the garment is easy to see.
- 格式：JPG, PNG, or WebP.
- 已上传后操作：Replace outfit

**同意确认（必需、默认不勾选）**
- [ ] I confirm that the person in this photo is me or an adult who has given permission, that everyone shown is 18 or older, and that I will not use this tool for sexual, non-consensual, or face-swapping content. I understand my images are sent to a third-party AI generation provider to create the result. [Terms](/terms) · [Privacy](/privacy)
- 短提示：Adults only (18+). Do not upload photos of minors or of people who have not agreed.

**主按钮**
Swap clothes

**结果区**
- 标签：Original photo | Result
- 提示：AI-generated preview. Results may differ from the real outfit.
- 按钮：Download result
- 次按钮：Try another outfit

状态文案见 \`cta-copy.md\`。

### H2: How an AI clothes swap works

**H3: 1. Upload your photo**
Choose a photo of the person whose outfit you want to change.

**H3: 2. Upload an outfit image**
Choose a photo of the outfit: a flat lay, a product shot, or someone wearing it.

**H3: 3. Generate and download the result**
Confirm the upload notice, then select Swap clothes. When the result is ready, compare it with the original photo and download it.

### H2: Photo tips for better clothes swap results

**H3: Photos that work better**
- Use a clear, well-lit photo of one person, facing the camera, with the body visible.
- Use an outfit image where the garment is fully visible and not hidden by bags, hands, or other objects.
- Pick an outfit image that shows the type of clothing you want to change, such as a top, a dress, or a full outfit.

**H3: What the result can and can't show**
- The result is an AI-generated preview for ideas and inspiration.
- It does not show sizing or fit, and it is not a recommendation to buy.
- Details such as patterns, logos, and fabric texture may differ from the outfit image.
- The tool changes clothing only. The person's face and identity are not changed.

> 说明（内部，不显示）：“type of clothing” 只是照片建议，不是上装/下装/全身选择控件；PRD 将部位选择列为 MVP 之后，页面不放该控件。

### H2: Before you upload

- Upload only your own photo, or a photo of an adult who has given you permission.
- Do not upload photos of anyone under 18, including childhood photos.
- Do not upload nude or sexual images, and do not use the tool to create them.
- Your images are sent to a third-party AI generation provider to create the result. They are kept only as long as needed to process your request and deliver the result, then deleted. See the [Privacy Policy](/privacy).
- Full rules: [Acceptable Use](/terms#acceptable-use).

### Examples（暂缓，不上页面）

- 内部说明：示例素材 A1 缺失且授权未确认；本站没有可用生成密钥。暂不放示例区。
- 若之后补齐并经中控同意加入，标题 H2 “Example outfit swaps”，标注 “Examples for illustration only.”，且不得把示例说成实时生成结果。

### H2: AI clothes swap FAQ

见 \`faq-schema.md\` §1（8 条，逐字一致，页面可见内容必须与 FAQPage schema 一致）。

### H2: Swap the outfit in your photo

Body: Upload your photo and an outfit image, then generate your result.
Button: Swap clothes（回到首屏工具区）

### Footer

- 链接：Privacy（\`/privacy\`）· Terms（\`/terms\`）
- 小字：Adults 18+ only. Changes clothing only.
- 站点名：\`[PRODUCT_NAME]\`【PENDING CONFIRMATION】
- 不显示邮箱；不加 Cookies / Refund / Contact 链接；不写公司法定名称。

---

## 法律页（只冻结 title / meta / H1，正文用 04 草案）

### \`/privacy\`
- Title: Privacy Policy | AI Clothes Swap
- Meta: Learn how this AI clothes swap site handles uploaded photos, generated results, third-party processing, and how long images are kept.
- H1: Privacy Policy
- 正文：\`compliance/privacy.md\` 草案原文（含待确认占位，不作上线正式内容）
- 返回链接：Back to the AI clothes swap tool

### \`/terms\`
- Title: Terms of Service | AI Clothes Swap
- Meta: Read the terms for using this AI clothes swap site: eligibility, photo permission, acceptable use, and AI-generated results.
- H1: Terms of Service
- 正文：\`compliance/terms.md\` 草案原文；Acceptable Use 为 \`/terms#acceptable-use\` 锚点（\`compliance/acceptable-use.md\`）
- 返回链接：Back to the AI clothes swap tool

### 404（noindex）
- H1: Page not found
- 正文：The page you are looking for doesn't exist or has moved.
- CTA: Back to the AI clothes swap tool

---

## 4. 交付物

- \`copy/seo-copy-freeze.md\`：逐页冻结 title / meta / H1 / H2 / 首屏 / FAQ / schema / CTA / 合规声明
- \`copy/landing-copy.md\`：本文件，页面区块文案
- \`copy/faq-schema.md\`：FAQ 文案与 JSON-LD
- \`copy/cta-copy.md\`：CTA 与全部交互状态文案
- \`copy/claims-scan.md\`：禁用表达扫描结果
- \`copy/copy-handoff-zh.md\`：中文交接摘要

## 5. 验收清单

- [x] Headline 结果导向：H1 “AI Clothes Swap” + Subhead 说明输入（两张照片）与输出（一张换装图）
- [x] CTA 是动词+结果：Swap clothes、Download result、Try another outfit、Choose photo、Choose outfit
- [x] FAQ 首句直答：8 条均以 Yes / No / 直接陈述开头
- [x] 禁用空泛 AI 味词：未使用 seamless、unlock、revolutionize、effortless、cutting-edge、empower 等
- [x] 5 秒内知道 What / Who / Why / CTA：首屏 H1、Subhead、两个上传区、Swap clothes
- [x] 每个页面文案能直接给设计排版：首屏元素、H2/H3、状态文案逐条列出
- [x] 禁词和合规风险已处理：见 \`claims-scan.md\`
- [x] 保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；未写搜索量、KD、流量
- [x] 支付关闭：无价格、购买、升级、结账文案
- [ ] SEO-Copy Freeze Gate：待中控复核

## 6. 下游交接

- 给下游 Skill：06 design（\`site-design-student\`），须等中控复核本 05 并由中控派出。本阶段不派下游、不进 06。
- 下游必须读取：\`copy/seo-copy-freeze.md\`、本文件、\`copy/faq-schema.md\`、\`copy/cta-copy.md\`、\`copy/claims-scan.md\`、\`copy/copy-handoff-zh.md\`，以及 \`compliance/claims-restrictions.md\`、\`compliance/legal-route-contract.md\`。
- 下游不能改动：冻结的 Title / Meta / H1 / H2 / FAQ / CTA / 合规声明；C_WATCH / NO_CLEAN_NEW_WORD_TODAY；同意勾选必需且默认不勾选；支付关闭。
- 下游不能假设：已有品牌名、域名、示例素材、真实生成结果、免费额度数值、生成接口可用。
- 下游启动 Prompt：加载 site-design-student，只根据已冻结文案做视觉真源，品牌用 [PRODUCT_NAME] 占位，不放示例生成结果，产物写 design/，交 [NEEDS_REVIEW]。

[NEEDS_REVIEW]
