# 定价与商业模型校准 — ai clothes swap（03 pricing 草案）

## 1. 基本信息

- 项目：`ai-clothes-swap-pipeline`
- 域名/候选域名：未提供。不编域名，不编 hello@ 邮箱。
- 主词：`ai clothes swap`
- 目标市场：默认 US / English，**[待确认]**（live SERP host 为 www.google.com.hk，页脚 “Unknown - Can't determine location”）
- 当前阶段：`03-pricing`
- 执行方：调研与产品
- 日期：2026-12-14 Asia/Shanghai
- 文档性质：**可复核的定价草案**。不锁定套餐，支付保持关闭（`PAYMENTS_ENABLED=false` 方向），不写公开价格页，不建议现在公开标价。不是 Pricing Gate 通过，不是 BUILD_NOW。
- 状态：**[NEEDS_REVIEW]**

### 1.1 上游结论（原样保留）

- 主词 `ai clothes swap` 机会分级：**C_WATCH**。
- 当天结论：**NO_CLEAN_NEW_WORD_TODAY**。
- 02 PRD：中控接受为可执行草案（prd/midctrl-review.md），**不是 PRD Gate 通过，也不是 BUILD_NOW**。
- 搜索量、KD、CPC、流量：**未收集**。
- 生成成本：**未收集**（生成供应商未定，`IMAGE_GEN_API_KEY` 未为本站配置）。

### 1.2 不沿用的材料

- 上一版 `/workspace/ai-clothes-swap-new` 是一口气做的草稿，本阶段**未打开**，未沿用其定价结论。
- Drape 只作参考，未修改。调研记录：Drape 页面未写明免费额度，未展示价格。

## 2. 上游输入

- 输入文件（只读）：
  - `project-control.md`、`stage-status.md`、`kanban-plan.md`、`blocked-log.md`
  - `prd/prd-v1.md`、`prd/page-matrix.md`、`prd/route-contract.md`、`prd/data-contract.md`、`prd/prd-handoff-zh.md`、`prd/midctrl-review.md`
  - `research/midctrl-review.md`、`research/research-handoff-zh.md`、`research/opportunity-report.md`、`research/serp-competitor-summary.md`、`research/watch-and-skip-pool.md`
  - `research/evidence/competitors/competitor-notes.md`（调研记录细节）
- 关键假设：
  - 产品是单工具站：上传人物图 + 服装图，生成一张换装照片并下载（PRD competitive minimum）。
  - 计费单位方向：一次成功生成 = 一次用量（草案，未锁定）。
- 缺失信息：
  - 本站生成成本（单次生成、存储、请求、失败重试）：未收集。
  - 搜索量、CPC：未收集，无法估算流量或付费转化。
  - 支付服务商、税务处理：未定（交合规/Owner）。
  - 域名、产品名：未提供。

## 3. 本阶段结论

- 结论一句话：在保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY** 的前提下，给出**套餐结构方向**——**有限次数的免费体验 + 有限额度的付费（积分包或月度额度二选一，待定）**；**本站没有任何已定价格数字**，免费次数与付费额度数值全部 [待确认]，支付保持关闭。
- 证据：竞品免费方式与价格来自调研记录（见第 4 节）；成本缺失（见 `cost-assumptions.md`）。
- 风险：成本未收集，无法判断免费额度是否会亏穿；需求为 C_WATCH；支付未授权。

## 4. 竞品锚点（仅参考，来源是调研记录）

> 以下数字全部是**竞品参考**，来源为 `research/serp-competitor-summary.md` 与 `research/evidence/competitors/competitor-notes.md`（2026-12-14 调研记录）。**不是本站已定价格**，也不代表本站成本。调研记录中的免费不等于无限。

### 4.1 竞品定价表

| 竞品 | 免费/试用（调研记录原文要点） | 付费形态与价格（竞品参考） | 备注 |
|---|---|---|---|
| bitStudio | 无需注册可用免费工具；“As a free user, you have daily limits and your photos will have watermarks.”；定价对照表 AI Clothes Changer 每天 5 次 | 会员：Basic $15/月 150 credits，Pro $39/月 350，Ultra $99/月 1,000；加量包 $15/100、$30/250、$65/600 | 免费结果带水印 |
| A2E | “When you register an A2E account, you receive bonus credits…”；具体积分数未写明 | 定价页写 Free $0；Pro $14.9 等（平台积分，不是单独核实的换装次数） | SERP 路径本次 404 |
| EasyFaceSwap | 落地页 HTTP 403，官方免费额度未核实 | 未展示 | 不能把 SERP 标题里的 Free 当官方额度 |
| Magic Hour | “You can try up to 3 outfit swaps per day without signing up.”；同一网络共享额度；称免费无水印 | 页面以人民币展示年付视图：Creator CN¥79/月（月付对照 CN¥126），Pro CN¥172/月，Business CN¥468/月；美国一次性积分包 FAQ 写 $10/4,000 起 | 综合创作套件 |
| AIClothSwap | “Try 1 free 1K result with a watermark. Sign in for 20 Standard credits.” | Monthly $19.99，750 credits；Yearly $89.90，10,000 credits；积分包 $19.99/400、$44.99/1,000、$89.99/2,000 | 页面写 Adults only (18+)，风险标记 |
| Viggle | “Remake runs on paid plans.” | 年付展示 Pro $7.99/月、Pro Plus $15.99/月、Max $63.99/月（对应原价 $9.99 / $19.99 / $79.99） | 视频换装，不是照片双图换装 |
| Mage Space | 工具页未写每日免费次数；页头徽章 “Get 300 free Gems”；“Swap · 24 Gems” | Basic $10、Pro $30、Pro Plus $60、Max $200 每月，页面写按人民币扣款 | 综合生成平台 |
| Looksy AI | “Free 3 Swaps / Day”；是否必须登录，页面自相矛盾 | HTML 写 $3.99/week、400 credits $9.99、5,000 credits $119.99；并写 credit top-ups 暂时暂停 | 定价截图空白，依据是页面 HTML |
| EzEditor | “We provide 5 free credits every day…”，写无需注册 | 一次性 $9.99/100、$29.99/400、$69.99/1,600、$99.99/3,000 | 写 “All purchases are final and non-refundable.”（竞品条款，不是本站结论） |
| Higgsfield | “Sign-up gives new accounts 10 free credits for a free AI clothes swap.” | 调研摘要：推荐区可见 Plus $25，其余套餐价格 [待确认]。competitor-notes 另记结构化数据中的 Basic $9/月 等，口径以摘要为准 | 定价卡首次加载为骨架 |
| Drape（参考） | 页面未写明免费额度 | 未展示 | 仅参考，未修改 |

### 4.2 从竞品参考中可读出的结构（不是本站决定）

- 免费方式多为：每天 3–5 次的小额免费、一次带水印试用、或注册赠送积分（调研记录）。
- 付费形态有两类：月度/年度会员（含额度），和一次性积分包。多家两者并存。
- 调研记录中 People also search for 有 “Free unlimited AI clothes swap” 等，这是相关搜索，不是搜索量，也**不是本站承诺**。
- 付费意愿、转化率：没有本站证据，[待确认]。

## 5. 成本模型（只列输入与缺口，不计算）

详见 `cost-assumptions.md`。要点：

- 本站单次生成成本：**未收集**。生成供应商未定。
- 本报告**不计算**盈亏平衡、毛利、单位成本、免费用户日成本或付费用户月成本，因为没有任何本站成本输入。
- 不得用竞品价格或竞品积分成本反推本站成本。

## 6. 套餐结构方向（草案，未锁定）

| 档位（草案名） | 方向 | 额度 | 价格 | 状态 |
|---|---|---|---|---|
| Free 体验 | 让访客完成至少一次真实换装（双图上传 → 一张结果 → 下载），次数有上限 | 具体次数 [待确认]；需成本输入后定 | 免费 | 草案 |
| 付费（形态待定） | 方向 A：一次性积分包（有限次数）；方向 B：月度额度（有上限、按周期重置）。二选一或并存由 Owner/中控决定 | 每档上限 [待确认]，必须写明上限 | 本站价格未定；不写数字 | 草案，未锁定 |
| 其他档位 | 默认 SaaS 三档（Free / Pro / Business）是否需要 [待确认]；Business 若出现只放联系入口，不伪装可购买 | — | — | 不建议现在定 |

- 不设 Lifetime 档：没有边界与成本依据；若以后考虑，必须写明上限与有效期。
- 免费结果是否带水印：竞品有带水印与无水印两种做法；本站 [待确认]，也涉及合规表达。
- 付费是否需要登录/账号：账号体系在 PRD 中属 MVP 之后，[待确认]。

## 7. 额度与限制方向（草案）

- 每个档位都必须有明确上限：次数、计数窗口（按天/按月/按包）、并发、下载。**本站不对任何档位承诺无上限使用。**
- 计数对象：匿名访客标识或账号，具体方式由工程与 04 合规决定 [待确认]。PRD Data Contract 已预留 `VisitorQuota` 字段。
- 失败是否扣减（草案建议，待确认）：生成失败、超时、服务未配置（`generation_failed` / `generation_timeout` / `generation_not_configured`）**建议不扣减**免费次数；输入校验失败不发起生成、不扣减。
- 滥用防护方向：按访客/网络计数上限、同一时间只允许一个生成任务、频率限制。具体阈值 [待确认]。
- 免费次数用尽后：显示 `quota_reached` 状态，说明原因与何时恢复；**支付关闭期间不出现结账、购买按钮或价格**。

## 8. 转化口径与 CTA

详见 `upgrade-cta.md`。要点：支付保持关闭，当前不设购买 CTA，不公开价格；额度用尽提示只说明限制。

## 9. /refund 预留路由

- PRD 预留 `/refund`（noindex），由 03/04 决定是否需要。
- 03 方向：**支付保持关闭、没有付费交易时，不需要上线退款页，也不加页脚链接**。将来若开启支付，再由 04 合规与 Owner 决定退款规则与页面。本阶段不下退款、税务或法律结论。

## 10. 交付物

- `pricing-report.md`（本文件）
- `cost-assumptions.md`
- `plan-matrix.md`
- `upgrade-cta.md`
- `entitlement-fields.md`
- `pricing-handoff-zh.md`

## 11. 验收清单

- [x] 不得出现 unlimited —— 本站承诺中不使用无上限措辞；全文检索见交接自检
- [x] 必须有竞品定价表 —— 第 4.1 节，全部标注为竞品参考、来源调研记录
- [ ] 必须有单位成本 —— **未通过（缺证据）**：单位成本未收集，第 5 节与 `cost-assumptions.md` 只列所需输入与缺口，不写数字
- [ ] 必须有 Pro 额度上限 —— **部分通过**：`plan-matrix.md` 规定付费档必须有上限，但上限数值 [待确认]，套餐未锁定
- [x] 价格有竞品锚点 —— 竞品锚点已列（仅参考）
- [ ] 价格有成本依据 —— **未通过（缺证据）**：成本未收集
- [ ] 免费额度能体验价值但不亏穿 —— **只能确认方向**：免费体验需能完成至少一次真实换装；是否亏穿无法判断（成本未收集）
- [x] 没有“无限”或承诺过度 —— 不对本站写无上限承诺；免费不等于无限
- [x] CTA 与真实开通路径一致 —— 支付关闭，不设购买 CTA，不出现结账（`upgrade-cta.md`）
- [x] 保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；未写搜索量、CPC 数字
- [x] 没有本站已定价格数字；支付保持关闭；未写公开价格页
- [x] 未做合规结论；肖像/退款/税务列为交合规的待确认

## 12. 下游交接

- 给下游 Skill：由中控复核后决定；本阶段不派下游。可能相关：04 compliance（并行中）、05 copy。
- 下游必须读取：本文件、`plan-matrix.md`、`upgrade-cta.md`、`entitlement-fields.md`、`cost-assumptions.md`、`pricing-handoff-zh.md`。
- 下游不能改动：C_WATCH / NO_CLEAN_NEW_WORD_TODAY；支付保持关闭；不得把竞品价格写成本站价格；不得把草案套餐写成已锁定。
- 下游启动 Prompt：见 `pricing-handoff-zh.md`。
- 状态：**[NEEDS_REVIEW]**
