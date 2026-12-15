# 上线前 QA 验收交接摘要

## 当前结论
- 状态：[DONE]
- 一句话结论：ai clothes swap 本地真实换装任务复验通过，没有新的 P0/P1。QA GO 为 CONDITIONAL_GO，仅限本地实现复验，不是上线授权。

## 输入来源
- 上游阶段：09 QA 复验。上次本地 QA 为 NO-GO，因为当时没有真实换装结果。
- 关键材料：prd/prd-v1.md 第 15 节；qa/relay-generation-2026-12-15/；pm-gate/r2/；/workspace/ai-clothes-swap-seo-review/seo-recheck-relay-2026-12-15.md。
- 待确认项：合规复核仍不是 Compliance GO。没有找到隐私披露返修之后的合规复核文件。Lighthouse 未跑。9 个断点未测满。

## 本阶段交付物
- 文件/链接：
  - /workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/qa-acceptance-report.md
  - /workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/qa-handoff-zh.md
  - /workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/technical-smoke.md
  - /workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/desktop-walkthrough.md
  - /workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/mobile-walkthrough.md
  - /workspace/ai-clothes-swap-pipeline/qa/recheck-2026-12-15/evidence/
- 核心判断：
  - T2 通过。桌面从页面提交 1 次真实生成。job 3c00e1f951d94f7ab9584a556e7d7d25，结果 /api/results/7f90eb56ecf043349caec183deb1438c，PNG 881×1786，2113148 bytes，sha256 e146f25a8ff129675aa0896b09f13ec58ee13a182e21e69f4a6483f0329a9712。目视人物保持，服装换成米色西装外套。
  - T6 通过，附方法限制。390×844 上传两张成年人样例并点击生成。为避免第二次付费生成，手机 POST /api/swap 在测试浏览器内被拦截，回复该真实 job 的 202 queued。随后页面真实轮询本地服务并取回真实结果。对照和下载在向上滚动后可见可用。
  - T8 通过。桌面和手机下载的 clothes-swap-result.png 都是 2113148 bytes，sha256 与结果相同，Pillow 可完整解码。
  - 成功结果态通过。
  - 下载失败态为模拟通过。成功态会缓存结果 blob，所以没有用结果地址失败来触发。成功后强制 URL.createObjectURL 抛错。桌面和手机都显示 “The download didn't start. Please try again.”，结果仍在，下载目录为空。
  - competitive minimum 通过。
- 证据：
  - evidence/desktop-real-generation.txt
  - evidence/mobile-replay-and-download-failure.txt
  - evidence/downloads/desktop/clothes-swap-result.png
  - evidence/downloads/mobile/clothes-swap-result.png
  - evidence/screenshots/09-desktop-compare.png
  - evidence/screenshots/54-mobile-success-viewport.png
  - evidence/screenshots/56-mobile-success-compare.png
  - evidence/screenshots/21-desktop-download-failure-sim.png
  - evidence/screenshots/59-mobile-download-failure-sim.png

## 风险分级
- P0：无。
- P1：无。
- P2：
  1. 手机成功后视口停在 “Your result is ready.”，对照和下载在上方。可滚动看到，不作为返修。
  2. 手机页顶时 Outfit 格式错误后半句被截断。可发现，不作为当前返修。
  3. /favicon.ico 404。

## 给下一阶段的最小必要信息
- 下一阶段：交回中控。不要部署、推送或公开发布，不要派上线。
- 必须读取：qa-acceptance-report.md，以及上述截图和下载文件。
- 不能改动：Drape 仍为 b569f40。未沿用 OutfitShift。HEAD 仍为 65b1cd2e57965195f14d934e92482600bd5a2d32。
- 不能假设：不能把 CONDITIONAL_GO 当成上线授权；不能把本地 SEO GO 当成上线授权；不能把合规说成 Compliance GO；研究结论不是 BUILD_NOW。
- 启动 Prompt：由中控复核本次本地 QA 复验。法律页 DRAFT、品牌占位和未关闭的合规门槛仍阻止上线。

[DONE]
