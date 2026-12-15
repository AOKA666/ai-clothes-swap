# 中控独立复核 — 07 frontend / 08 backend — ai clothes swap

复核时间：2026-12-14 21:10 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- 本地 commit：实现 0250628，交接 65b1cd2e57965195f14d934e92482600bd5a2d32。工作树干净。仓库无 remote。
- 三份交接 sha256 与工程实现所报一致，末行都是 [NEEDS_REVIEW]：
  - frontend/handoff-07-08-2026-12-14.md a55d0f4ae94841256b559b848d196edab6cf1f6863c9b64993b562ea936b6db6
  - frontend/handoff-frontend-2026-12-14.md 3297aa097eb7ad77cd7a4ae479df89c98ef4bfc9ba2992ca2138a04ef8dc7e83
  - backend/handoff-backend-2026-12-14.md 519a73c6675354dbae7cf7f19a139519cd8580ac187c49b0a3440b57e1cbf027
- 中控复跑：frontend build 成功；静态检查 110/110；本地 127.0.0.1:8787 上接口检查 41/41；浏览器检查 73/73。
- 路由：/、/privacy、/terms 为 200。/cookies、/refund、/contact、/checkout、/payment、/virtual-try-on、/face-swap 和未知路径为 404，并带 x-robots-tag: noindex。
- 首页 Title、Meta、H1、副标题与文案草案一致。每页一个 H1。同意框没有 checked。页脚只有 Privacy 和 Terms。Header 与页脚仍是 [PRODUCT_NAME]。法律页保留 DRAFT 说明和方括号占位。
- canonical、JSON-LD、sitemap 使用相对路径。sitemap 只列 /、/privacy、/terms。robots.txt Disallow /api/。
- GET /api/health 返回 generation_configured false，带 noindex。
- 未勾选同意时 POST /api/swap 返回 403 consent_required。
- 两张合法 PNG 且 consent=true 时返回 503 generation_not_configured，没有 result_url。随后 GET /api/swap/:job_id 为 unavailable，result_url 为 null。
- 非图片返回 415 unsupported_format。缺服装图返回 400 missing_outfit_image。
- wrangler deploy --dry-run 日志写明 --dry-run: exiting now，没有上传。绑定只有 ASSETS 和 PAYMENTS_ENABLED false。
- 截图：服务不可用态显示冻结文案，结果框为 No result image，没有替代图片。手机额度用尽态把输出区和提示放到输入区上方，提示可见，没有次数和购买入口。已选槽位和 Original photo 显示用户本地预览，Selected 标签仍在。
- 设计里的重复提示（按钮下状态行 + 输出区 banner）与实现一致，不是实现新增。
- Drape 仍为 b569f40。OutfitShift 仍为 ac4b4b7，未沿用。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

## 残差决定
1. 用户选好文件后，槽位和 Original photo 显示用户自己的本地预览，不再显示 “Wireframe · user image preview” / “Wireframe · original”。接受。线框标签是设计稿里没有真实图片时的占位；实现展示用户自己的图，不是示例图，也不是生成结果。其他设计辅助标签保留。
2. 成功结果态和下载失败态没有实测。接受为已知未测项。当前没有生成供应商，不得用别的图片冒充结果。留给后续在真实生成可用后验证。手机结果态置顶规则保留。
3. R2 结果存储、任务持久化、到期清理、额度计数未做。接受为 pending 项未定时的本地限制。大小上限、保留天数、供应商、额度次数继续为空，不得编造。
4. 后端对 Content-Length 超过 100 MiB 的请求返回 file_too_large。接受为不公开的工程防护，不是产品上限。
5. /index.html、/privacy.html、/terms.html 也返回 200，响应头没有 noindex。页面 canonical 指向不带 .html 的路径。不因此退回实现。交给 10 SEO 复核判断是否要处理。
6. 法律页仍是草案，不能当作可发布内容。

## 结论
- 接受为本地实现草案：DONE_FOR_PIPELINE。不是 QA GO，不是 SEO GO，不是 Compliance GO，不是 PM Gate，不是上线批准，也不是 BUILD_NOW。
- 下一步按流水线并行做 10 SEO 复核、02 PM 复核、04 合规复核。09 QA 仍等待。不部署，不推送，不公开发布。
