# 合规与基础法律页面交接摘要 — ai clothes swap（04 compliance 草案）

日期：2026-12-14 Asia/Shanghai
项目：ai-clothes-swap-pipeline
当前阶段：04-compliance
执行方：合规法务

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：已按 02 PRD 执行草案写出 ai clothes swap 的合规草案：Privacy、Terms、Acceptable Use、claims 限制、法律页路由合同与 QA 合规检查表。上传前同意确认建议设为**必需**；保留时长上游未定，采用“仅处理所需、处理后删除”口径，不写天数；生成供应商未定，写 third-party AI image generation provider，密钥只写 IMAGE_GEN_API_KEY；成人向、未成年人照片、未经同意的他人照片、换脸均在 Terms / Acceptable Use / 禁用表达中禁止。Cookies、Refund、Contact 当前都不需要独立页。
- 文档性质：产品披露核查草案，**不是律师定论，不是 Compliance GO**。
- 上游结论原样保留：主词 ai clothes swap 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**；未改写成新风口或 BUILD_NOW。
- 用 [NEEDS_REVIEW] 的原因：草案可复核、无阻断本阶段的缺失，但域名、保留时长、生成供应商及其数据条款、内容审核能力、18+ 门槛属于需要中控 / Lock 确认或后续补齐的事项，公开上线前必须落实。

## 关键输入
- 项目：ai-clothes-swap-pipeline（域名未提供；产品名未定；目标市场默认 US / English [待确认]）
- 当前阶段：04-compliance
- 上游资料：project-control.md、stage-status.md、blocked-log.md；prd/ 全部文件（含 midctrl-review.md，02 接受为执行草案）；research/research-handoff-zh.md、research/midctrl-review.md、opportunity-report.md、serp-competitor-summary.md、watch-and-skip-pool.md 及成人向 / 人脸相关证据笔记。
- 未读取、未沿用上一版 /workspace/ai-clothes-swap-new；未打开、未修改 Drape。
- 03 pricing 并行草案（pricing-handoff-zh.md，[NEEDS_REVIEW]，套餐未锁定、无本站价格、支付保持关闭）只读参考：其 /refund 判断（支付关闭、无交易时不上线）与本阶段一致。未写任何额度或价格。

## 本阶段交付物
- 文件/内容（目录 /workspace/ai-clothes-swap-pipeline/compliance/）：
  - compliance-report.md
  - privacy.md（英文，Last updated: 14 December 2026）
  - terms.md（英文，Last updated: 14 December 2026）
  - acceptable-use.md（英文，Last updated: 14 December 2026）
  - cookie-policy.md（并入 Privacy 的 Cookie 说明，不单独成页）
  - claims-restrictions.md
  - legal-route-contract.md
  - qa-compliance-checklist.md
  - evidence/input-notes.md
  - compliance-handoff-zh.md（本文件）
- 核心判断：
  - 肖像与同意：建议上传前必需、默认不勾选的确认框，前端与服务端都校验，否则 consent_required；配合 Acceptable Use、内容拒绝与举报通道。
  - 保留：仅在处理请求并交付结果所需期间保留，之后删除；具体时长 [待确认]，依据是上游未锁定；工程必须实现到期清理，日志不存图片内容。
  - 第三方供应商：未定，不编厂商名；公开开放生成前需核对供应商是否用输入训练、保留时长与安全过滤，并更新 Privacy。
  - 成人向 / 未成年人：仅限 18+ 使用；禁止上传未成年人照片；禁止裸露、性化、脱衣、内衣类、非自愿私密图像；禁止换脸；claims 禁用 undress / remover / lingerie / face swap 等表达。
  - Cookies：当前不需要独立 /cookies 页；无账号、支付关闭、分析工具未定；披露并入 Privacy §6，启用分析后重评。
  - Contact：当前不需要独立 /contact 页；联系方式写入 Privacy / Terms / Acceptable Use；域名确定后只用该站 hello@域名，目前不写任何邮箱。
  - Refund：支付保持关闭、当前无付费，不需要独立 /refund 页；Terms §7 写关闭期说明；以后若授权支付，先补 Refund 页再收费。
  - content_rejected 额度：发起生成前被拒建议不扣减；供应商处理中拒绝是否扣减 [待确认]，取决于供应商计费；被拒请求不返回结果图。
  - 路由：/privacy、/terms 必须；Acceptable Use 建议作为 Terms 锚点；/cookies、/refund、/contact 不加链接。
- 已确认项：支付保持关闭；PRD NOT-DO 排除换脸与成人向；Cloudflare-first；公开邮箱规则。
- 待确认项：
  1. 域名（决定公开 hello@域名 邮箱）
  2. 产品名
  3. 图片、结果与日志保留时长
  4. 生成供应商及其数据使用 / 保留 / 安全过滤条款
  5. 内容审核实现方式（供应商过滤和/或本站检查）
  6. 分析工具是否启用
  7. 访客额度计数方式（03 + 工程）
  8. 18+ 年龄门槛是否采纳
  9. /contact 是否需要独立 noindex 页（04 建议不需要）
  10. 示例素材来源与授权
  11. 目标市场是否保持 US / English

## 质量门槛自检
- 通过项：声明非法律意见；列出第三方服务；有联系方式占位且未编邮箱；未承诺未实现能力；法律页与 PRD 数据收集一致；素材 / IP 有声明；法律路由不 404；未写公司法定名称与具名管辖法律；保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；未写搜索量、价格、保留天数。
- 未通过项：供应商、保留时长、域名未定，Privacy 仍含 [待确认] 占位，不能作为上线正式内容；实现后合规复核未进行。

## 风险
- P0：生成功能公开前 Privacy 未写明实际供应商与保留口径（IMAGE_GEN_API_KEY 未配置）；域名缺失导致无公开联系邮箱；未经同意照片、未成年人照片、成人向滥用需同意控件 + 内容拒绝 + 举报通道落地；C_WATCH / NO_CLEAN_NEW_WORD_TODAY 被改写。
- P1：保留时长未定、到期清理未实现；分析工具未定；访客计数标识未定；示例素材授权未确认。
- P2：目标市场 [待确认]；产品名未定。

## 给下游的最小必要信息
- 下一阶段：05 文案（禁词与必须披露）、06 设计（同意控件与提示）、07/08 工程（路由、consent 校验、清理、日志）；实现后回到 04 合规复核，再进 09 QA。是否派出由中控决定，本阶段不派下游。
- 必须读取：compliance-report.md、privacy.md、terms.md、acceptable-use.md、claims-restrictions.md、legal-route-contract.md、qa-compliance-checklist.md。
- 不能假设：已有域名或邮箱；已定保留时长；已选供应商或生成接口可用；已启用分析；已有定价或额度；Compliance 已 GO；C_WATCH 已改变。
- 建议启动 Prompt：加载对应阶段 skill，读取上述合规文件，保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，落实同意控件与禁用表达，支付保持关闭，不编邮箱，不部署不推送。

[NEEDS_REVIEW]
