# 合规评估报告（草案）— ai clothes swap

## 1. 基本信息

- 项目：ai-clothes-swap-pipeline
- 域名/候选域名：未提供（不编域名，不编邮箱）
- 产品名：未定（不发明品牌名）
- 目标市场：默认 US / English，[待确认]
- 当前阶段：04-compliance
- 执行方：合规法务
- 日期：2026-12-14 Asia/Shanghai
- 文档性质：**产品披露核查草案，不是律师意见，不是 Compliance GO。**
- 状态：[NEEDS_REVIEW]
- 上游机会结论原样保留：主词 ai clothes swap 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**。未改写成新风口或 BUILD_NOW。

## 2. 上游输入

- /workspace/ai-clothes-swap-pipeline/project-control.md、stage-status.md、blocked-log.md、stage-dag.md、kanban-plan.md（只读）
- prd/：prd-v1.md、midctrl-review.md（接受为执行草案，不是 PRD Gate 通过）、page-matrix.md、route-contract.md、data-contract.md、asset-inventory.md、prd-handoff-zh.md、visual-style-brief.md
- research/：research-handoff-zh.md、midctrl-review.md、opportunity-report.md、serp-competitor-summary.md、watch-and-skip-pool.md；证据笔记 evidence/competitors/competitor-notes.md、evidence/trends-serp/serp-trends-notes.md、evidence/parent-visual-check.md
- 未读取、未沿用上一版 /workspace/ai-clothes-swap-new；未打开、未修改 Drape。
- 03 pricing 在本次合规写作期间并行产出草案（pricing/pricing-handoff-zh.md，末行 [NEEDS_REVIEW]，套餐未锁定、无本站价格、支付保持关闭 PAYMENTS_ENABLED=false 方向）。本报告只读参考其结论：/refund 在支付关闭、无交易时不需要上线；本报告不写任何额度或价格。

关键事实：
- MVP：上传人物图 + 服装图 → 生成一张换装照片 → 下载；无账号；首页即工具。
- NOT-DO：不做换脸、不做成人向/脱衣/内衣、不做视频、不做支付、不使用未经授权的他人照片或明星照片。
- 支付保持关闭。
- 生成供应商未定，IMAGE_GEN_API_KEY 未为本站配置。
- Data Contract：consent 是否必需、expires_at 保留时长、是否落盘、日志是否记 IP，均留给 04。
- 调研风险标记：AIClothSwap 页脚有成人向相关工具链接并写 Adults only (18+)；主词与对照相关搜索、Trends 相关主题出现偏成人变体与大量 face swap 关联；未成年人照片风险留给合规阶段。

缺失信息：域名、产品名、生成供应商及其数据条款、保留时长、分析工具、额度方案、示例素材授权。

## 3. 本阶段结论

- 一句话结论：已产出可复核的合规草案（Privacy、Terms、Acceptable Use、claims 限制、法律页路由、QA 清单）；同意控件建议设为必需；保留时长与供应商未定，按“仅处理所需、处理后删除”与“third-party AI image generation provider”口径披露；Cookies / Refund / Contact 当前不需要独立页。因域名、保留时长、供应商、内容审核能力等需中控/Lock 拍板或补齐，状态为 [NEEDS_REVIEW]。
- 证据：见 evidence/input-notes.md。

## 4. 数据清单

| 数据 | 来源 | 用途 | 披露位置 |
|---|---|---|---|
| 人物图 person_image | 用户上传 | 生成换装结果 | Privacy §2–3 |
| 服装图 outfit_image | 用户上传 | 生成换装结果 | Privacy §2–3 |
| consent 确认 | 用户勾选 | 记录已确认上传须知 | Privacy §2 |
| 生成结果 result_key / result_url | 供应商输出 | 展示与下载 | Privacy §2–4 |
| 任务元数据 job_id、status、error_code、created_at、expires_at | 服务端 | 任务处理与清理 | Privacy §2、§4 |
| 技术请求数据（IP、UA、时间、错误） | 自动 | 交付、防滥用、排错 | Privacy §2 |
| 访客计数标识（如 03 需要额度计数） | 自动 [待确认] | 用量限制 | Privacy §6 |
| 埋点事件（不含图片内容） | 自动 [分析工具待确认] | 了解工具是否可用 | Privacy §2 |
| 联系/举报邮件 | 用户主动 | 回复、处理举报 | Privacy §2、§9 |
| 支付信息 | 无 | 支付关闭 | Terms §7 |

## 5. 第三方映射

| 服务 | 用途 | 共享数据 | 保留 | 状态 |
|---|---|---|---|---|
| Cloudflare（托管、Workers、R2、D1/KV） | 托管、服务端处理、临时存储、计数 | 上传图、结果、请求数据 | 临时，随保留策略 | PRD 指定 Cloudflare-first |
| third-party AI image generation provider(s)（待配置） | 生成换装图 | 上传图、结果 | 按其条款 [待确认] | 供应商未定；密钥只写 IMAGE_GEN_API_KEY |
| 分析服务 | 使用事件统计 | 事件（不含图片） | [待确认] | 未选定 |
| 支付服务 | — | — | — | 支付关闭，无 |

## 6. 专题判断

### 6.1 肖像与同意
- 风险：用户可能上传他人、明星、公众人物照片；生成结果是对真人外貌的编辑。
- 建议：上传前**必需**的未预勾选确认框，内容覆盖“是本人或已获该成年人许可、均为 18+、不做性化/非自愿/换脸用途、图片会发送给第三方生成供应商”；前端与服务端都校验 consent，否则 consent_required。
- 勾选只能作为用户声明与告知，不能证明第三方确实同意，因此配合 Acceptable Use、举报/删除通道与内容拒绝。
- 不提供换脸功能，结果应保持人物身份，只替换服装；Terms 与 claims 禁止 face swap 表达。

### 6.2 保留时长
- 上游未锁定具体时长（data-contract.md expires_at [待确认]）。
- 草案口径：**仅在处理请求并交付结果所需期间保留，之后删除**；不写天数。
- 工程要求：必须有到期清理；结果到期后不可再读取；日志不存图片内容。
- 具体时长与供应商侧保留：[待确认]，需在公开上线前写入 Privacy §4。

### 6.3 第三方生成供应商
- 供应商未定，不编厂商名；写 “third-party AI image generation provider(s)”。
- 密钥只写变量名 IMAGE_GEN_API_KEY / IMAGE_GEN_PROVIDER / IMAGE_GEN_BASE_URL。
- 选定后需核对：是否用输入训练、保留时长、内容安全过滤能力、数据所在地区；并在 Privacy §5 更新。公开开放生成功能前应完成这一步。
- 不承诺“never stored”“private”“100% secure”。

### 6.4 成人向与未成年人照片
- PRD NOT-DO 已排除成人向、脱衣、内衣类功能；调研显示同类词存在成人向意图与竞品成人向入口，属于滥用风险。
- Terms §2 与 Acceptable Use：仅限 18+ 使用；禁止上传未成年人照片（含本人童年照）；禁止裸露、性化、脱衣、内衣/泳装聚焦、非自愿私密图像。
- 建议技术措施：使用供应商自带安全过滤和/或本站检查，违规返回 content_rejected [实现方式待确认，取决于供应商]；提供举报通道。
- 示例素材：仅成年人且已授权，不含明星或未成年人（asset-inventory.md）。

### 6.5 Cookies
- 当前不需要独立 /cookies 页。Cookie 披露并入 Privacy §6（见 cookie-policy.md）。
- 触发重评：启用分析、账号或支付。

### 6.6 Contact
- 当前不需要独立 /contact 页；联系方式写入 Privacy §9、Terms §13、Acceptable Use §7。
- 域名未提供：只写“域名确定后使用该站 hello@域名”的占位说明，不写任何邮箱地址。

### 6.7 Refund
- 支付保持关闭，PRD 不做支付，当前无付费 → 不需要独立 /refund 页；Terms §7 写明当前不销售付费功能、不收集支付信息。
- 若以后授权支付，须先补 Refund 页再收费。

### 6.7.1 content_rejected 与额度（回应 03 entitlement-fields.md 留给 04 的策略）
- 建议：consent_required 与输入校验失败不扣减（与 03 一致）。
- content_rejected：若在发起生成前被本站检查拒绝，建议不扣减；若由供应商在处理中拒绝，是否计为一次使用 [待确认]，取决于供应商是否计费，由 03 与工程在成本明确后定。无论是否扣减，被拒绝的请求都不得返回结果图。

### 6.8 IP / 素材
- 不使用竞品、Drape、上一版草稿素材；示例须自有、授权或合规生成，并标注示例。
- 服装图可能含品牌标识：Terms 声明与品牌无关联、无背书；claims 禁止 official。
- 不写公司法定名称，不写具名管辖法律。

## 7. 风险分级

- P0（上线前必须解决）：
  - 生成功能对公众开放前，Privacy 必须写明实际供应商类别/名称与保留口径；当前 IMAGE_GEN_API_KEY 未配置。
  - 公开联系邮箱缺失（域名未提供）。
  - 未经同意的他人照片、未成年人照片、成人向滥用缺少防护：需同意控件 + 内容拒绝 + 举报通道落地。
  - C_WATCH / NO_CLEAN_NEW_WORD_TODAY 被改写。
- P1：
  - 保留时长未定；到期清理未实现。
  - 分析工具未定；若启用需更新 Privacy 与 Cookie 口径。
  - 访客计数标识方式未定。
  - 示例素材授权未确认。
- P2：
  - 目标市场 [待确认]。
  - 产品名未定，法律页以 “the Site” 指代。

## 8. 交付物

- compliance-report.md（本文件）
- privacy.md
- terms.md
- acceptable-use.md
- cookie-policy.md（并入 Privacy 的 Cookie 说明，不单独成页）
- claims-restrictions.md
- legal-route-contract.md
- qa-compliance-checklist.md
- compliance-handoff-zh.md
- evidence/input-notes.md

## 9. 验收清单

- [x] 必须声明非法律意见（本报告与各法律页草案顶部）
- [x] 必须列第三方服务（第 5 节、Privacy §5）
- [x] 必须有联系方式占位（Privacy §9、Terms §13；未编邮箱）
- [x] 不得承诺未实现能力（claims-restrictions.md）
- [x] 法律页与实际数据收集一致（按 PRD/Data Contract；分析与计数标待确认）
- [x] 高风险素材/IP 有声明（Terms §9）
- [x] footer/legal route 不会 404（legal-route-contract.md）
- [x] 保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY
- [ ] Compliance GO：未进行；实现后需复核

## 10. 待确认

1. 域名（决定公开 hello@域名 邮箱、绝对 canonical）。
2. 产品名。
3. 图片与结果保留时长、日志保留时长。
4. 生成供应商、其数据使用/保留/安全过滤条款。
5. 内容审核实现方式（供应商过滤和/或本站检查）。
6. 分析工具是否启用。
7. 访客额度计数方式（03 + 工程）。
8. 18+ 年龄门槛是否采纳。
9. /contact 是否要独立 noindex 页（04 建议不需要）。
10. 示例素材来源与授权。
11. 目标市场是否保持 US / English。

## 11. 下游交接

- 给下游：05 文案（禁词与必须披露）、06 设计（同意控件与提示位置）、07/08 工程（路由、consent 校验、清理、日志）、实现后 04 合规复核与 09 QA。由中控决定派出，本阶段不派下游。
- 详见 compliance-handoff-zh.md。
