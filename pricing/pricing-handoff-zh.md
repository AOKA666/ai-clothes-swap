# 定价与商业模型校准交接摘要 — ai clothes swap（03 pricing 草案）

日期：2026-12-14 Asia/Shanghai
项目：ai-clothes-swap-pipeline
当前阶段：03-pricing
执行方：调研与产品

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：在保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY** 的前提下，给出可复核的定价草案：套餐结构方向为**有限次数的免费体验 + 有限额度的付费（一次性积分包或月度额度，待定）**。**本站没有任何已定价格数字**，免费次数与付费上限全部 [待确认]；支付保持关闭；不锁定套餐；不写公开价格页，也不建议现在公开标价。
- 02 PRD 经中控接受为可执行草案，不是 PRD Gate 通过，不是 BUILD_NOW。本草案同样不是 Pricing Gate 通过。
- 搜索量、KD、CPC、流量、生成成本：未收集。未计算盈亏平衡、毛利、单位成本或免费/付费用户成本。

## 输入来源
- 上游阶段：02 PRD（中控复核见 prd/midctrl-review.md）；01 research（research/midctrl-review.md，C_WATCH）
- 关键材料：`project-control.md`；`prd/` 全部（含 midctrl-review.md）；`research/` 交接与报告；竞品免费额度与价格以 `research/serp-competitor-summary.md` 与 `research/evidence/competitors/competitor-notes.md` 调研记录为准。
- 未沿用：上一版 `/workspace/ai-clothes-swap-new`（未打开，未沿用其定价结论）。Drape 仅参考，未修改。
- 待确认项：见下文“待确认”。

## 本阶段交付物
- 文件/链接（目录 `/workspace/ai-clothes-swap-pipeline/pricing/`）：
  - `pricing-report.md`
  - `cost-assumptions.md`
  - `plan-matrix.md`
  - `upgrade-cta.md`
  - `entitlement-fields.md`
  - `pricing-handoff-zh.md`（本文件）
- 核心判断：
  - 免费额度方向：有上限的免费体验，至少能完成一次真实换装（人物图 + 服装图 → 一张结果 → 下载）；次数与计数窗口 [待确认]。竞品常见每天 3–5 次、一次带水印试用或注册积分，只作参考，来源是调研记录；免费不等于无限。
  - 付费形态方向：一次性积分包或月度额度，均为有上限；二选一或并存待成本输入与 Owner 决策后定。
  - 本站价格数字：无。草案中出现的所有金额都是竞品参考并已标注来源。
  - CTA：支付关闭期间不设购买、升级或结账入口；`quota_reached` 只说明限制与恢复时间。
  - `/refund`：支付关闭、无交易时不需要上线，也不加页脚链接；将来开启支付再由 04/Owner 决定。
  - 失败扣减：建议生成失败、超时、服务未配置不扣减 [待确认]。
- 证据：竞品免费与价格来自调研记录；成本缺失见 `cost-assumptions.md`。

## 成本缺失的处理
- `cost-assumptions.md` 只列 10 项所需输入（供应商单次费用、失败计费、Workers、R2、D1/KV、支付手续费、退款、税务、流量与使用量等）、当前缺口与获取方式。
- 没有使用假设单价，没有计算盈亏平衡、毛利百分比或单位成本。

## 质量门槛自检
- 通过项：
  - 不得出现 unlimited：本站承诺不使用无上限措辞
  - 必须有竞品定价表：`pricing-report.md` 第 4.1 节，标注竞品参考、来源调研记录
  - 价格有竞品锚点：已列（仅参考）
  - 没有“无限”或承诺过度：未对本站写无上限承诺
  - CTA 与真实开通路径一致：支付关闭，无购买 CTA
  - 保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；未编搜索量、CPC
- 未通过项：
  - 必须有单位成本：缺证据，未收集
  - 价格有成本依据：缺证据，成本未收集
  - 必须有 Pro 额度上限：只规定付费档必须有上限，数值 [待确认]，套餐未锁定
  - 免费额度能体验价值但不亏穿：只能确认“能体验一次真实换装”的方向，是否亏穿无法判断

## 风险
- P0：成本未收集，无法判断免费额度与付费额度是否亏本；把竞品价格误写成本站已定价格；把 C_WATCH / NO_CLEAN_NEW_WORD_TODAY 误写成 BUILD_NOW；支付被误开启。
- P1：生成供应商未定、`IMAGE_GEN_API_KEY` 未配置，无法取得真实成本；肖像/同意、退款、税务待 04 合规；域名未提供，阻断公开联系邮箱与上线。
- P2：SERP 地理未确认美国，市场 US / English 仍 [待确认]；部分竞品信息缺失（EasyFaceSwap 403、A2E 404、Higgsfield 定价卡骨架）。

## 待确认
- 生成供应商、单次生成成本与失败计费。
- 免费次数、计数窗口、计数对象（访客/账号）。
- 付费形态（积分包 / 月度额度）、各档上限、本站价格（需 Owner 决策）。
- 免费结果是否带水印；失败是否扣减。
- 支付服务商（支付保持关闭）。
- 交 04 合规：肖像与同意、退款规则、税务、`/refund` 是否需要。
- 目标市场是否保持 US / English；域名；产品名。
- 搜索量、CPC、流量（未收集）。

## 给下一阶段的最小必要信息
- 下一阶段：由中控复核后决定；04 compliance 并行中。本阶段不派下游。
- 必须读取：`pricing/` 六个文件，以及 `prd/`、`research/` 交接。
- 不能改动 / 不能假设：不能改 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；不能假设已有成本、搜索量或本站价格；不能假设支付可开启；不能把草案套餐写成已锁定；不能编域名或邮箱；不能把竞品价格写成本站价格。
- 启动 Prompt：加载对应阶段 skill，读取上述文件，保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，支付保持关闭，不部署不推送。

[NEEDS_REVIEW]
