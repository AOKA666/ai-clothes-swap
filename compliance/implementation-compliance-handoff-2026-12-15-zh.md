# 合规与基础法律页面交接摘要（实现后合规复核 · 2026-12-15 接入中转后）

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：后端接入换装中转后，上传图会经第三方中转发给第三方生成服务，但 Privacy 仍写 “Provider not yet selected or configured”。上次“上线前对齐”的前提已不成立，**需要返修隐私披露**。已写修订建议稿，未落地。本复核不是 Compliance GO，不是律师定论，不是上线批准。

## 关键输入
- 项目：ai-clothes-swap-pipeline（/workspace/ai-clothes-swap-pipeline），本地 http://127.0.0.1:8787
- 当前阶段：04-compliance（实现后复核，第二次）
- 上游资料：compliance/implementation-compliance-review-2026-12-14.md；frontend/midctrl-review-compliance-impl.md；backend/src/index.js 与 backend/wrangler.toml 工作树改动；qa/relay-generation-2026-12-15/。

## 本阶段交付物
- 文件/内容：
  - compliance/implementation-compliance-review-2026-12-15.md（逐项证据）
  - compliance/privacy-revision-proposal-2026-12-15.md（Privacy 修订建议稿，未发布、未落地）
  - compliance/evidence/implementation-review-2026-12-15/routes-and-reads.txt、api-consent-checks.txt、storage-and-logs.txt
- 核心判断：
  1. 披露不一致：compliance/privacy.md:46、57 与 privacy.html:46、49 仍写供应商未选定/未配置；实际已接入中转（index.js:80-85、166-183、251-266），observability 出站 span 记录 01:05:53 POST 中转 /responses（请求体约 2.76 MB）和 01:06:03 POST /images/edits（约 2.07 MB）。“会发给第三方生成供应商”本身已在 Privacy、首页和同意文案披露；中转这一层未披露。
  2. 保留：仍写“仅处理所需、处理后删除”，未编天数。但结果在 Worker 内存中 expires_at 为 null，01:06 生成的结果 10:04 仍可读取，没有到期删除。
  3. 落盘：代码无磁盘、R2、D1、KV 写入；本地 D1/R2/KV 元数据无数据表；结果只在内存。qa/.../result.png 与 pm-gate/r2/.../result-from-api.png 是测试留存证据，不是站点运行时存储。
  4. 日志：console 只输出 swap_job_finished 诊断行（index.js:341）；observability 日志与 span、wrangler 日志中图片字段、base64 特征、密钥特征均为 0 次。
  5. 同意默认不勾选；未同意 POST 实测 403 consent_required。18+ 与仅换衣服声明仍在。法律页仍为 DRAFT。无邮箱，联系处占位。无公司法定名称，无具名管辖法律。支付关闭。埋点不外发。
  6. 内容审核：本站自身审核仍未实现；只新增把中转审核类错误码映射为 content_rejected（index.js:154-158、293-294）。
- 已确认项：以上各项的本地证据。
- 待确认项：中转运营方与上游模型方身份及其保留/日志/训练条款；是否点名中转或只按类别披露；保留时长与内存结果清除方式；内容审核方式；域名与本站 hello@；QA/PM 证据中真人照片副本的保留；同意记录是否持久化。

## 质量门槛自检
- 通过项：同意控件与服务端校验；18+ 与仅换衣服；邮箱、公司名、管辖、支付、埋点；日志不含图片；页脚法律链接 200。
- 未通过项：Privacy 供应商状态与实际处理不一致（需返修）；中转未单独披露；法律页仍为草案；保留清理未实现；内容审核未实现。

## 风险
- P0：当前需返修 Privacy §4、§5 的供应商状态披露。上线前阻断：中转/供应商身份与条款、到期删除与保留时长、内容审核、域名与本站 hello@、法律页定稿。
- P1：是否披露中转；同意记录口径；证据副本保留；data-contract 仍写 provider pending。
- P2：index.js:47 过时 R2 注释；Last updated 定稿更新。

## 给下一阶段的最小必要信息
- 下一阶段：交回中控复核；由中控决定是否安排前端把修订建议稿落到 /privacy。
- 必须读取：compliance/implementation-compliance-review-2026-12-15.md、compliance/privacy-revision-proposal-2026-12-15.md
- 不能假设：Compliance 已 GO；修订稿已发布或已落地；中转运营方或保留条款已知；保留时长已定；内容审核已实现；C_WATCH 已改变。
- 启动 Prompt：保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；返修 Privacy 供应商状态并决定中转披露口径；不编供应商条款、天数或邮箱；支付保持关闭；不部署不推送。

[NEEDS_REVIEW]
