# 落地页文案与转化结构交接摘要 — ai clothes swap（05 copy 草案）

日期：2026-12-14 Asia/Shanghai
项目：ai-clothes-swap-pipeline
当前阶段：05-copy（SEO-Copy Freeze）
执行方：文案与设计

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：已按 02 PRD、03 定价草案、04 合规草案写出 ai clothes swap 的 SEO-Copy Freeze 草案：唯一主 SEO 页 \`/\` 的主词为 \`ai clothes swap\`，Title “AI Clothes Swap: Swap the Outfit in a Photo”，H1 “AI Clothes Swap”；\`/privacy\`、\`/terms\` 只冻结 title / meta / H1，正文沿用 04 草案。首页工具优先，同意确认必需且默认不勾选，支付关闭，无价格、购买、结账文案。这是待中控复核的草案，不是 SEO-Copy Freeze Gate 通过，不是 BUILD_NOW。
- 上游结论原样保留：主词 \`ai clothes swap\` 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**（0 个 A_NOW / B_QUEUE / BUILD_NOW）。未改写成新风口或 BUILD_NOW。搜索量、KD、CPC、流量未收集，未写任何此类数字。

## 输入来源
- 上游阶段：02 PRD、03 pricing、04 compliance（均经中控接受为草案）；01 research（C_WATCH）
- 关键材料：project-control.md、stage-status.md、blocked-log.md、kanban-plan.md、stage-dag.md；research/ 交接、报告与 midctrl-review.md；prd/ 全部（含 midctrl-review.md、page-matrix.md、route-contract.md、asset-inventory.md、data-contract.md、visual-style-brief.md）；pricing/ 全部（含 midctrl-review.md、plan-matrix.md、upgrade-cta.md、entitlement-fields.md）；compliance/ 全部（含 midctrl-review.md、claims-restrictions.md、legal-route-contract.md、acceptable-use.md、privacy.md、terms.md、cookie-policy.md）。
- 未读取、未沿用 /workspace/ai-clothes-swap-new；未修改 Drape。竞品 title / H1 只用于避免雷同。
- 待确认项：见下文“待确认”。

## 本阶段交付物
- 文件/链接（目录 /workspace/ai-clothes-swap-pipeline/copy/）：
  - seo-copy-freeze.md
  - landing-copy.md
  - faq-schema.md
  - cta-copy.md
  - claims-scan.md
  - copy-handoff-zh.md（本文件）
- 核心判断：
  - 首页冻结：
    - Title：AI Clothes Swap: Swap the Outfit in a Photo（43 字符）
    - Meta：Use this AI clothes swap tool to upload a person photo and an outfit photo, then generate one image with the outfit changed. Adults 18+ only.（141 字符）
    - H1：AI Clothes Swap
    - Subhead：Upload a photo of a person and a photo of an outfit. Get one AI-generated image of that person wearing that outfit.
    - 主 H2：How an AI clothes swap works；其余 H2：Photo tips for better clothes swap results、Before you upload、AI clothes swap FAQ、Swap the outfit in your photo
  - 关键词定位：页面主词只有 \`ai clothes swap\`，只落在 \`/\`；观察池变体不建页、不作主词；virtual try on、clothes swap、face swap 不并入。
  - 法律页：/privacy Title “Privacy Policy | AI Clothes Swap”；/terms Title “Terms of Service | AI Clothes Swap”；正文不改写，仍为含占位的 04 草案。
  - Examples 区块暂缓：示例素材缺失、授权未确认，本站无可用生成密钥，不把现成图片当作生成结果。
  - 定价 / CTA：支付关闭；页面不写价格、不写 free、不写免费次数；主 CTA “Swap clothes”，结果区 “Download result”“Try another outfit”；额度用尽只提示 “You've reached the usage limit for now. Please try again later.”，无升级或购买入口。
  - 同意：上传区附近确认框，必需、默认不勾选，文案沿用 04 建议原文；未勾选时提示 “Check the confirmation box to continue.”
  - schema：首页 WebApplication + FAQPage（8 条，与可见 FAQ 逐字一致）；法律页 WebPage；无 Offer / 价格 / 评分 / Organization；绝对 URL 只用 https://[DOMAIN] 占位。
  - 联系：未写任何邮箱；页脚不显示邮箱或占位邮箱；内部规则为域名确定后只用 hello@[DOMAIN]【PENDING CONFIRMATION】。
- 证据：页面矩阵、CTA 边界、必须披露与禁用表达来自上述上游文件；扫描结果见 claims-scan.md。
- 已确认项：支付保持关闭；04 建议同意必需、默认不勾选；/cookies、/refund、/contact 当前不需要独立页。

## 质量门槛自检
- 通过项：Headline 结果导向；CTA 是动词+结果；FAQ 首句直答；禁用空泛 AI 味词；5 秒内知道 What/Who/Why/CTA；每个可索引页有 title / meta / H1；JSON-LD 可解析；禁用表达扫描无违规；未编品牌、域名、邮箱；未写价格；保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。
- 未通过项：SEO-Copy Freeze Gate 待中控复核；域名、产品名、免费额度、示例素材、生成密钥未定，不能作为上线内容。

## 校验结果
- JSON-LD：3 个 JSON 块解析成功；无 offers / price / aggregateRating / review / Organization；FAQ 可见 8 条与 schema 8 条逐字一致。
- claims 扫描：页面展示文案无违规；命中项为内部说明、否定/禁止声明或 04 同意原文。
- validate_handoff.py、audit_copy_quality.py：结果见回报（脚本在文件写完后运行）。

## 待确认
1. 域名（决定绝对 canonical、sitemap 地址、公开 hello@域名）。
2. 产品名（title 后缀与 Header 站点名）。
3. 免费额度数值、计数窗口、失败是否扣减、是否显示剩余次数。
4. 示例素材来源与授权（决定是否加入 Examples）。
5. 生成供应商与 IMAGE_GEN_API_KEY 配置；保留时长。
6. 18+ 门槛是否采纳。
7. 目标市场是否保持 US / English；SERP 地理。
8. 搜索量、KD、CPC、流量（未收集）。

## 风险分级
- P0：C_WATCH / NO_CLEAN_NEW_WORD_TODAY 被误写成 BUILD_NOW；生成密钥未配置，真实换装结果不能验收，示例不得冒充结果；上线前同意控件、内容拒绝、举报通道需落地。
- P1：域名未提供，阻断绝对 canonical 与公开联系邮箱；示例素材缺失且授权未确认；免费额度数值未定；法律页仍含占位，不能当正式内容。
- P2：目标市场与 SERP 地理未确认；产品名未定；18+ 门槛待确认。

## 给下一阶段的最小必要信息
- 下一阶段：06 design（site-design-student），须等中控复核本 05 后由中控派出。本阶段不派下游，不进 06，不部署，不推送。
- 必须读取：copy/ 六个文件；compliance/claims-restrictions.md、compliance/legal-route-contract.md；prd/visual-style-brief.md、prd/asset-inventory.md。
- 不能改动 / 不能假设：不能改冻结的 Title / Meta / H1 / H2 / FAQ / CTA / 合规声明；不能改 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；不能假设已有品牌名、域名、示例素材、真实生成结果、免费额度数值；同意框默认不勾选；不放价格或购买入口；不放 Examples。
- 启动 Prompt：加载 site-design-student，只根据已冻结文案做视觉真源；品牌用 [PRODUCT_NAME] 占位；首屏即工具，同意框默认不勾选；覆盖全部状态与移动端；产物写 design/，交 [NEEDS_REVIEW]。

[NEEDS_REVIEW]
