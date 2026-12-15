# ai clothes swap · 实现后 PM 复核 · 交接摘要

## 当前结论
- 状态：见最后一行。
- 一句话结论：本地实现作为草案仍符合产品定义、路由、上传与错误态、NOT-DO 和支付关闭，T1、T3、T5（未配置分支）、T7 通过；competitive minimum 与 T2、T6、T8 因生成供应商未配置、没有真实换装结果而不能判定通过。**这不是 PM Gate 通过，不是 QA GO，不是上线批准。**
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。支付关闭。

## 关键输入
- 项目：/workspace/ai-clothes-swap-pipeline；本地服务 http://127.0.0.1:8787
- 实现 commit 0250628；交接 commit / HEAD 65b1cd2e57965195f14d934e92482600bd5a2d32
- 必读已读：prd/prd-v1.md（第 10、11、15 节）、prd/page-matrix.md、prd/route-contract.md、prd/data-contract.md、prd/midctrl-review.md、contracts/route-contract.json、contracts/data-contract.json、contracts/gate-decision.md、frontend/midctrl-review-07-08.md、frontend 与 backend 交接、research 交接与 research/midctrl-review.md、pricing/midctrl-review.md
- 复核时间：2026-12-14 21:12–21:20 Asia/Shanghai；只读，独立检查，未照搬中控结论。

## 产物
- /workspace/ai-clothes-swap-pipeline/pm-gate/pm-review.md
- /workspace/ai-clothes-swap-pipeline/pm-gate/pm-gate-handoff-zh.md（本文件）
- /workspace/ai-clothes-swap-pipeline/pm-gate/evidence/：http-routes.txt、api-post-observations.txt、static-observations.txt、browser-walkthrough.txt、mobile-rects.txt、unsupported-first.txt、screenshots/、html/、fixtures/、走查脚本 *.mjs
- sha256：见文末清单。

## 核对结果
- 路由：/、/privacy、/terms（含末尾斜杠）200；/cookies、/refund、/contact、/checkout、/payment、/pricing、/upgrade、/virtual-try-on、/face-swap、/ai-face-swap、/clothes-swap、观察池变体路径、/undress、/adult、/video、未知路径均 404 且 noindex，404 页有回首页入口；robots.txt、sitemap.xml 200，sitemap 只列三个 index 页面。
- 接口：GET /api/health 200 {"generation_configured":false}；无 consent 403 consent_required；缺图 400 missing_person_image / missing_outfit_image；非图片与伪 PNG 415 unsupported_format；两张合法 PNG + consent=true 返回 503 generation_not_configured，无 result_url；随后 GET /api/swap/:job_id 为 unavailable、result_url null；GET /api/results/:id 404。所有 /api 带 noindex。
- 浏览器（桌面 1280x900、手机 390x844，未 mock）：首屏两个上传区可见；只传一张或未勾选同意时按钮禁用，强制提交不发请求；两图 + 同意后提交，POST /api/swap 返回 503，页面显示 “Clothes swap is temporarily unavailable…”，结果框 “No result image”，无下载按钮、无替代图；不支持格式就地提示并可重选；页面无购买控件。
- MVP 10 项：可验证部分符合；生成一张换装照片、结果展示与下载因供应商未定 pending。
- NOT-DO：未见突破。
- pending 照实记录：供应商、成功态、下载/下载失败态、大小上限、保留天数、额度、R2、任务持久化、到期清理、额度计数。未编造任何数值。

## 发现的偏离
- P0：无。P1：无。
- P2-1：手机 390x844 上 Outfit 槽位格式错误提示可能在首屏底部被截断或落到首屏下方，需下滑查看；错误本身就地显示且可重选。建议 QA 真机确认，不要求返修。
- P2-2：/index.html、/privacy.html、/terms.html 返回 200 且无 noindex，canonical 指向不带 .html 路径。交 10 SEO 复核。
- 代码观察（不影响结论）：前端网络异常时显示服务不可用文案；success 只接受 /api/results/ 开头的 result_url，接入供应商时需对齐。

## 边界
- 未改代码、PRD、定价、合规、文案、设计；未部署、推送、公开发布；未派下游；未联系中控或用户。
- Drape 仍为 b569f40；OutfitShift（/workspace/ai-clothes-swap-new）仍为 ac4b4b7，未沿用。
- 工作树中他人留下的修改与未跟踪文件未动。
- 密钥只写变量名。

## 给中控的最小必要信息
- 供应商确定并接入后，需重新验证 T2、T6、T8、成功态与下载失败态，才能判定 competitive minimum。
- 不要要求工程用示例图或其他图片代替真实结果。

[NEEDS_REVIEW]
