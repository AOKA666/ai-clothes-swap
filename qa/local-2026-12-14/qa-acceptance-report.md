# 上线前 QA 验收 — ai clothes swap 本地实现

## 1. 基本信息

- 项目：`ai-clothes-swap-pipeline`
- 域名/候选域名：未提供。品牌仍为 `[PRODUCT_NAME]`
- 当前阶段：`09-qa`
- 执行人/Agent：QA验收（独立验收，未改代码）
- 日期：`2026-12-14`（Asia/Shanghai，约 21:18–21:23）
- 状态：`[DONE]`
- 目标：http://127.0.0.1:8787
- 实现 commit：`0250628b0d6ef577f7311942ffbec4481282dc90`
- 交接 HEAD：`65b1cd2e57965195f14d934e92482600bd5a2d32`

## 2. 上游输入

- 输入文件/链接：
  - `frontend/midctrl-review-07-08.md`（本地实现草案，不是任何 GO）
  - `frontend/midctrl-review-seo-local.md`（本地复核 SEO GO，仅限本地实现，不是上线授权；`.html` 与末尾斜杠重复路径不返修）
  - `frontend/midctrl-review-compliance-impl.md`（合规复核草案，不是 Compliance GO）
  - `frontend/midctrl-review-pm-impl.md`（PM 复核草案，不是 PM Gate 通过）
  - `prd/prd-v1.md` 第 15 节 P0 用户任务
- 关键假设：
  - 生成供应商未定。合法提交返回 503 `generation_not_configured`。
  - 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。
  - 支付关闭。
- 缺失信息：
  - 没有真实换装结果，因此 T2、T6、T8 和 competitive minimum 不能判定通过。
  - 成功结果态、下载失败态未实测。
  - 大小上限、保留天数、额度次数仍为 null/pending，未编造。
  - 无生产 URL、无域名。

## 3. 本阶段结论

- 结论一句话：本地可执行路径未发现新的 P0/P1；QA GO 为 NO-GO。T2、T6、T8 和 competitive minimum 因没有真实换装结果，不能判定通过。本结论不是上线授权。
- 证据：
  - 技术 smoke：`technical-smoke.md`、`technical-smoke-raw.txt`、`evidence/api-checks.txt`
  - 桌面：`desktop-walkthrough.md`，截图 `evidence/01`–`11`，视口 1306×748
  - 手机：`mobile-walkthrough.md`，截图 `evidence/50`–`63`。390×844 由 Playwright 设置 CSS 视口，不是系统窗口缩放，也未模拟触摸；点击为鼠标。
- 风险：
  - 核心生成链路不可用，不能把服务不可用态当成换装成功。
  - 法律页仍是 DRAFT。
  - 手机 390×844 停在页顶时，Outfit 格式错误的后半句在首屏底部被截断。错误仍可发现，记 P2，不作为当前返修。

### 任务结果

| 编号 | 结果 | 依据 |
|---|---|---|
| T1 | 通过 | 桌面 01 与手机 50：首屏可见 Your photo 与 Outfit image。手机 Outfit 辅助说明有一部分在首屏下方，但上传区和 Choose outfit 可见。 |
| T2 | 不能判定通过 | 合法提交只到服务不可用，没有真实换装图。 |
| T3 | 通过 | 只上传人物图时按钮禁用，状态 “Add an outfit image to continue.”，强制点击没有 POST /api/swap。两张都选但未勾选同意时，状态 “Check the confirmation box to continue.” |
| T4 | 格式错误通过；过大文件未测 | GIF/TXT 在对应槽位显示 “This file type isn't supported. Choose a JPG, PNG, or WebP image.”，可改选 PNG 清除。产品大小上限仍为 pending，未用工程 100 MiB 防护冒充产品上限。文件是直接设到 input 上，未走系统文件对话框过滤。 |
| T5 | 通过 | 两张 PNG 且同意后，POST /api/swap 为 503 `generation_not_configured`。页面显示 “Clothes swap is temporarily unavailable. Please try again later.”，结果框为 “No result image”，没有替代图。桌面 07、手机 56。 |
| T6 | 不能判定通过 | 手机可上传并看到服务不可用，但不能完成真实换装、查看和下载。 |
| T7 | 通过（草案） | /privacy、/terms 为 200，页脚有 Privacy、Terms。两页都有 DRAFT 说明和方括号占位，不能当作可发布内容。 |
| T8 | 不能判定通过 | 没有结果图，下载未发生。 |
| competitive minimum | 不能判定通过 | 没有由生成接口真实产出的换装照片。 |

### 其他核对

- 同意框默认未勾选。未同意的 POST 为 403 `consent_required`。
- GET /api/health：`generation_configured` false。
- 缺服装图 400 `missing_outfit_image`；GIF/TXT 接口 415 `unsupported_format`。
- /cookies、/refund、/contact、/checkout、/payment、/pricing、/virtual-try-on、/face-swap、未知路径为 404 且 noindex。
- 支付入口未见。`PAYMENTS_ENABLED` 为 false。
- `.html` 与末尾斜杠重复路径仍为 200，按本地 SEO 复核决定不返修。
- content_rejected 只在消息和状态码表中定义，后端没有返回分支。未实测该状态。
- /favicon.ico 为 404。控制台曾出现资源 404，符合浏览器请求缺失图标。无 JS 异常。记 P2。
- 首页响应没有 Set-Cookie。app.js 未使用 localStorage / sessionStorage / document.cookie。浏览器 Application 面板未打开。
- 横向溢出：桌面 1306、手机 390、320×700、768×1024 目视未见横向滚动。未测满 9 个断点，也没有程序读取 scrollWidth。
- Lighthouse：未运行，没有记录。
- Drape 仍为 b569f40。OutfitShift 仍为 ac4b4b7，未沿用。HEAD 仍为 65b1cd2。

### 手机 Outfit 格式错误可发现性

独立复测 `evidence/62-mobile-outfit-error-scrolltop.png`：390×844，新加载，页面停在顶部，把 unsupported.gif 设到 Outfit 输入，截图前不再滚动。

- 红色 Outfit 槽位和 “Choose another file” 在首屏内可见。
- 错误句在视口底部被切开。能看到 “This file type isn't supported. Choose a JPG,”，这一行的下沿也被底边切到；第二行 “PNG, or WebP image.” 在首屏外。
- `evidence/63-mobile-outfit-error-after-small-scroll.png`：小幅下滑后整句可见。
- 先前 `53` 是把槽位滚上去之后拍的，整句可见，不能代表页顶状态。

判断：可发现。用户能看到红色槽位、警示和 “Choose another file”，知道这次选择失败并可以重选。不构成当前返修。记 P2：页顶时完整格式说明不完整。

## 4. 交付物

- `qa-acceptance-report.md`（本文件）
- `qa-handoff-zh.md`
- `technical-smoke.md`
- `desktop-walkthrough.md`
- `mobile-walkthrough.md`
- `evidence/`

## 5. 验收清单

- [x] 无 P0/P1 才能上线：本次未发现新的实现 P0/P1，但核心生成未完成，且上游 gate 未过，因此仍不能上线。QA GO 为 NO-GO。
- [ ] 9 断点无横向滚动：只目视检查了 1306、768、390、320，未测满 9 个断点。
- [ ] Lighthouse 有记录：未运行。
- [ ] 核心链路真实跑过：上传、缺图、格式错误、同意、服务不可用、法律页、404 已真实点击。真实换装、结果查看和下载没有跑通，不能算核心链路通过。

## 6. 下游交接

- 给下游 Skill：交回中控。不要派上线。
- 下游必须读取：本报告与 `qa-handoff-zh.md`。
- 下游不能改动：C_WATCH / NO_CLEAN_NEW_WORD_TODAY；Drape b569f40；不沿用 OutfitShift；支付关闭。
- 下游启动 Prompt：见交接摘要。
