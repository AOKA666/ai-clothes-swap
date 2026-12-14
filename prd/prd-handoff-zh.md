# 产品定义与 PRD 交接摘要 — ai clothes swap（02 PRD 草案）

日期：2026-12-14 Asia/Shanghai
项目：ai-clothes-swap-pipeline
当前阶段：02-product
执行方：调研与产品

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：按 Lock 指定（2026-12-14 19:55 Asia/Shanghai「你给我按照流水线再来一版」）写出 `ai clothes swap` 工具站 PRD 草案：首页即工具，上传人物图 + 服装图，生成一张换装照片，覆盖竞品最低能力。这是执行草案，**不是需求闸或 PRD Gate 通过**。
- 上游调研结论原样保留：主词 `ai clothes swap` 为 **C_WATCH**；当天 **NO_CLEAN_NEW_WORD_TODAY**（0 个 A_NOW / B_QUEUE / BUILD_NOW）。未改写成新风口或 BUILD_NOW。
- 搜索量、KD、CPC、流量未收集（missing_keyword_tool_access），本阶段未写任何此类数字。
- SERP 地理未确认美国（host www.google.com.hk，页脚 “Unknown - Can't determine location”）；市场默认 US / English，仍 [待确认]。

## 输入来源
- 上游阶段：01 research（中控复核为 DONE_FOR_PIPELINE，C_WATCH）
- 关键材料：`project-control.md`；`research/midctrl-review.md`、`research/research-handoff-zh.md`、`research/opportunity-report.md`、`research/serp-competitor-summary.md`、`research/watch-and-skip-pool.md`；只读参考 `research/evidence/` 笔记。
- 未沿用：上一版 `/workspace/ai-clothes-swap-new`（一口气草稿，本次未打开，未复制其产品名、页面结构、定价）。Drape 仅作形态参考，未修改，且未出现在本次主词 SERP。
- 待确认项：见下文“待确认”。

## 本阶段交付物
- 文件/链接（目录 `/workspace/ai-clothes-swap-pipeline/prd/`）：
  - `prd-v1.md`
  - `page-matrix.md`
  - `route-contract.md`
  - `data-contract.md`
  - `asset-inventory.md`
  - `visual-style-brief.md`
  - `prd-handoff-zh.md`（本文件）
- 核心判断：
  - 站点类型：工具站（单工具）。
  - 主 ICP：个人尝鲜用户（想看自己照片换上另一件衣服的样子）；另拆内容创作者、个人卖家/小服装店主。付费意愿 [待确认]。
  - 定位：给想先看“换上这件衣服是什么样”的个人用户，一个在浏览器里上传人物照片和服装照片、生成一张换装照片的在线 AI Clothes Swap 工具。产品名未定。
  - MVP：双图上传、校验、生成一张真实换装照片、对照展示、下载、错误与服务不可用状态、移动端可用、`/privacy` `/terms` 可达。
  - NOT-DO：不做换脸；不做 virtual try on 电商试穿/尺码判断；不做线下衣物互换内容；不做视频换装；不做成人向功能；不为观察池变体建落地页集群；不做支付；不伪造生成结果；不部署不推送。
  - 页面矩阵：`/` index，主词 `ai clothes swap`；`/privacy` `/terms` 预留（index，可由 04 调整）；`/cookies` `/refund` `/contact` noindex 预留；404 noindex；API 路由 noindex。
  - 关键词边界：观察池变体 `clothes swap ai`、`ai outfit swap`、`ai clothes changer`、`ai clothing swap` 标为观察、非主词、不并量，不建页；`virtual try on`、`clothes swap`、`ai face swap` / `face swap` 不并入。
- 证据：主词 SERP Top 10 全为工具站；已打开照片类竞品均为人物图 + 服装图输入。

## 质量门槛自检
- 必须有 NOT-DO：通过（prd-v1.md 10.3）
- 必须有首页 IA：通过（prd-v1.md 第 8 节）
- 必须有 SEO 页面矩阵：通过（page-matrix.md）
- 必须有下游交接摘要：通过（本文件）
- 校验脚本输出见回报；PRD / Route Contract Gate 待中控复核。

## 风险
- P0：C_WATCH / NO_CLEAN_NEW_WORD_TODAY 被后续阶段误写成 BUILD_NOW 或新风口；把相邻词并入本词；生成接口密钥（`IMAGE_GEN_API_KEY`）未配置，阻断真实换装结果与 competitive minimum 验收。
- P1：肖像与同意、成人向相关搜索、可能的未成年人照片、第三方供应商数据处理与保留（交 04，不下法律结论）；域名未提供，阻断上线、绝对 canonical 与公开联系邮箱（域名确定后只用该站 hello@域名）。
- P2：SERP 地理未确认美国；卖家类 ICP 可能把产品带向电商试穿；部分竞品信息缺失（EasyFaceSwap 403、A2E 404）。

## 待确认
- 目标市场是否保持 US / English；live SERP 是否为美国结果。
- 搜索量、KD、CPC、流量（未收集）。
- 域名、产品名/品牌名。
- 生成供应商与密钥配置。
- 上传格式大小上限、图片保留时长、同意控件是否必需（工程 + 04）。
- 免费额度与失败是否扣减（03 定，本阶段不定价格）。
- `/cookies`、`/refund`、`/contact` 是否需要。
- 分析工具选择。
- 示例素材来源与授权。

## 给下一阶段的最小必要信息
- 下一阶段：03 pricing、04 compliance（可并行），须等中控复核本草稿后由中控派出。本阶段不派下游。
- 必须读取：`prd/prd-v1.md`、`prd/page-matrix.md`、`prd/route-contract.md`、`prd/data-contract.md`、本文件，以及 `research/` 交接与 `research/midctrl-review.md`。
- 不能改动 / 不能假设：不能改 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；不能假设已有搜索量或美国本地 SERP；不能假设生成接口可用；不能把 Drape 或上一版草稿当作已过闸；不能编域名或邮箱；竞品免费额度只是能力参考，不是本站价格。
- 启动 Prompt：加载对应阶段 skill，读取上述文件，保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，按 Route Contract 与关键词边界工作，支付保持关闭，不部署不推送。

[NEEDS_REVIEW]
