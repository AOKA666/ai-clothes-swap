# ai clothes swap · 阶段 07 frontend · 交接

## 当前结论
- 状态：见最后一行。只做了本地实现，未部署、未推送、未公开发布。
- 这不是 QA，不宣布 QA GO、SEO GO、Compliance GO 或任何 GO。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。

## 1. 合同核对（开工前）
- `contracts/gate-decision.md`：中控决定 SEO-Copy Freeze、Design Source、PRD / Route Contract、Data Contract 四项“通过，仅作为本地实现”。记录为中控决定，不是 Lock 允许绕过闸门，也不授权部署。
- `contracts/data-contract.json`、`contracts/route-contract.json`：均存在且可解析。
- 上一轮 [BLOCKED] 的原因（frontend/handoff-07-08-blocked-2026-12-14.md）已由中控补合同解除，因此开工。

## 2. 实现范围与产物
- 构建脚本：`frontend/scripts/build.mjs`，从 `design/screens/` 的 typographic HTML 生成页面，只改链接为合同路由、加相对 canonical 与 JSON-LD、把工具区包成表单并加隐藏文件输入。
- 页面：`frontend/public/index.html`（/）、`privacy.html`、`terms.html`、`404.html`。
- 样式：`frontend/public/styles.css`、`tokens.css` 原样复制自 design/screens，末尾追加“07 frontend additions”小节（隐藏文件输入、用户预览图适配、错误/提醒态手机端输出面板置顶）。
- 字体：`frontend/public/assets/fonts/` 自托管，复制自设计稿。
- 交互：`frontend/public/app.js`（原生 JS 状态机）。
- SEO 文件：`frontend/public/robots.txt`、`sitemap.xml`。
- 检查：`frontend/test/check-static.mjs`、`frontend/test/browser-states.mjs`；日志与截图在 `frontend/checks/`。

## 3. 路由
以 `contracts/route-contract.json` 为准，全部相对路径：
- `/`、`/privacy`、`/terms`、`/terms#acceptable-use`（Terms 页内附录）：index。
- 未匹配路径：HTTP 404 + 404 页面（noindex，无 JSON-LD，无 canonical）。
- `/cookies`、`/refund`、`/contact`：未建，直接访问返回 404。
- API 由 backend Worker 提供，带 `X-Robots-Tag: noindex, nofollow`。
- 页脚只有 Privacy、Terms；无邮箱。
- 与上游差异：
  - `prd/route-contract.md` 把 /cookies、/refund、/contact 列为“预留”；JSON 写明 not_built_now，按 JSON 不建。
  - `compliance/legal-route-contract.md` 允许未启用的这三个路径返回 404 或 308 到 /privacy，由工程二选一；本次选 404。
  - 页面路由本身无冲突。

## 4. 首页状态
覆盖设计稿 17 个首页状态对应的交互：empty、person_uploaded、outfit_uploaded、consent_required（两图已选未勾选）、checking、ready、generating、success、unsupported_format、file_too_large、generation_failed、generation_timeout、service_unavailable、content_rejected、quota_reached、download_failed、result_expired。
- 状态文案逐字取自 copy/cta-copy.md §3。
- 同意框默认不勾选，带 `aria-required="true"`；两图齐全且已勾选前 Swap clothes 禁用。
- 状态行 `role="status" aria-live="polite"`，提示条 `role="alert"`。
- Try another outfit：保留人物图，清空服装图与结果。
- 选中的文件在浏览器本地预览（用户自己的图），不是示例图。结果图只在 API 返回 `/api/results/` 开头的 result_url 且能取到 image/* 时显示。
- 额度用尽：提示条滚入可见区域；手机端错误/提醒态把输出面板放到输入区上方；按钮禁用；没有购买、价格、升级、结账入口；不显示任何次数，也不写 unlimited。
- 手机结果态：保留设计规则 `.workbench.has-result .output{order:-1}`，对照与 Download result 在输入区上方。
- 设计自拟辅助标签保留：Selected、Appears after you upload / Appears after generation、No result image、Input · two images、Output · before / after、Step 1–2 / Step 3、Section 01–04、Skip to content。差异：已选槽位和 Original photo 框显示用户本地预览，因此这两处不再显示 “Wireframe · user image preview” / “Wireframe · original” 线框占位；“Wireframe · result slot” 不出现，因为结果框只显示 API 返回的真实结果。请中控确认。

## 5. JSON-LD 与 SEO
- 首页：WebApplication + FAQPage；/privacy、/terms：WebPage；404 不输出。内容取自 copy/faq-schema.md，唯一改动是把 `https://[DOMAIN]` 前缀去掉，改为相对路径（如 `/`、`/#app`、`/privacy`）。
- 无 Offer、价格、评分。FAQPage 8 条与页面可见 FAQ 逐字一致（静态检查通过）。
- canonical 为相对路径 `/`、`/privacy`、`/terms`。
- sitemap 只列 `/`、`/privacy`、`/terms`，loc 为相对路径；robots.txt 存在，Disallow /api/，Sitemap 写相对路径。域名确定后需改为绝对 URL。

## 6. 文案与法律页
- Title、Meta、H1、正文来自设计稿 HTML，设计阶段已与 copy/ 逐条核对；静态检查再次确认冻结文案存在。
- 法律页正文保留 04 草案：DRAFT 说明、[to be confirmed]、联系邮箱占位均保留，逐行比对 compliance/privacy.md、terms.md、acceptable-use.md 全部命中。
- [PRODUCT_NAME] 保留；未写入任何绝对域名。

## 7. 未配置密钥时的行为
- 本机环境没有 IMAGE_GEN_API_KEY。提交真实请求后，后端返回 503 `generation_not_configured`，前端进入 service_unavailable，显示冻结文案 “Clothes swap is temporarily unavailable. Please try again later.”，Result 框为 “No result image”，没有替代图片。浏览器检查已验证。

## 8. pending 数值
- 大小上限 pending：前端不按大小拒绝文件，不显示任何 MB 数字；file_too_large 只在服务端返回该错误码时显示冻结文案。
- 额度数值 pending：不显示次数。
- 保留时长 pending：不显示时长；result_expired 只在结果读取返回 404/410 时显示。

## 9. 埋点
- 未选分析工具。事件（upload_person、upload_outfit、swap_click、swap_success、swap_error、download_click、service_unavailable_shown、try_another_outfit）只写入浏览器内 `window.__acsEvents` 并派发本地事件，不外发、不设 Cookie。接入分析工具前需合规复核。

## 10. 本地构建与检查（不是部署）
- `npm run build`：成功。
- `node test/check-static.mjs`：110 passed, 0 failed（frontend/checks/static-check.log）。
- `node test/browser-states.mjs`（本地 wrangler dev，桌面 1280×900 与手机 390×844）：73 passed, 0 failed（frontend/checks/browser-states.log）。其中 quota_reached、content_rejected、generation_failed、generation_timeout 由测试浏览器拦截 API 响应模拟，只验证前端状态；success 结果态没有模拟，因为不能用别的图片冒充生成结果。
- 截图：frontend/checks/screenshots/。

## 11. 未完成 / 待确认
- 结果态（success、download_failed）只能在真实生成可用后实测；当前无法产生真实结果。
- Wireframe 辅助标签在已选预览处的处理待中控确认（见第 4 节）。
- sitemap / robots 的绝对 URL 待域名确定。
- 未做 QA。

## 12. 边界
- 未部署、未推送、未公开发布。本地 git 仓库无 remote。
- Drape：/workspace/drape-continue/repo 仍为 b569f40，工作区干净。
- 未沿用 /workspace/ai-clothes-swap-new 的 OutfitShift。
- 未改 contracts/、copy/、design/、prd/、compliance/ 等上游文件（sha256 比对一致）。

[NEEDS_REVIEW]
