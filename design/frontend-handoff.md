# Frontend Handoff — ai clothes swap（06 design 草案）

状态：**[NEEDS_REVIEW]**。这是给 07 frontend 的设计真源说明，等待中控复核。**不是 Design DONE，不是 Design Source Gate 通过，不是派工。** 07 须等中控验收 06 后再由中控派出。
保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。

## 1. 设计真源

- 设计真源是 **typographic HTML/CSS**：`design/screens/*.html` + `design/screens/styles.css` + `design/screens/tokens.css`（根目录 `design/tokens.css` 内容相同，字体路径相对 design/）。
- **没有使用 Stitch 或 Figma**，没有生成 Stitch 稿。
- 设计稿是静态状态稿，不含前端业务逻辑；交互行为按下表实现。
- 截图：`design/screenshots/`。

## 2. 文件清单

| 文件 | 路由 / 状态 |
|---|---|
| screens/home-empty.html | `/` 空态（默认不勾选同意，Swap clothes 禁用） |
| screens/home-person-selected.html | 已选人物图，缺服装图 |
| screens/home-outfit-selected.html | 已选服装图，缺人物图 |
| screens/home-both-selected-consent-unchecked.html | 两图已选，同意未勾选 |
| screens/home-ready-consent-checked.html | 同意已勾选，可提交 |
| screens/home-checking.html | 上传后校验中 |
| screens/home-generating.html | 生成中（按钮禁用，防重复提交） |
| screens/home-result.html | 结果对照 + Download result + Try another outfit |
| screens/home-download-failed.html | 下载失败 |
| screens/home-invalid-file.html | 无效文件（格式不支持） |
| screens/home-file-too-large.html | 文件过大 |
| screens/home-generation-failed.html | 生成失败 |
| screens/home-generation-timeout.html | 生成超时 |
| screens/home-service-unavailable.html | 服务不可用 / 未配置 |
| screens/home-content-rejected.html | 内容被拒绝 |
| screens/home-quota-reached.html | 额度用尽（无购买入口） |
| screens/home-result-expired.html | 结果已过期 |
| screens/privacy.html | `/privacy` |
| screens/terms.html | `/terms`（含 `#acceptable-use` 附录） |
| screens/404.html | 404（noindex） |

- 设计稿之间的链接用文件名（如 `privacy.html`）；实现时改为路由 `/privacy`、`/terms`、`/`。

## 3. 路由

| 路由 | 设计稿 | index |
|---|---|---|
| `/` | home-*.html | index |
| `/privacy` | privacy.html | index（04 允许） |
| `/terms` | terms.html | index（04 允许） |
| `/terms#acceptable-use` | terms.html 附录 | 随 /terms |
| 未匹配路径 | 404.html | noindex，HTTP 404 |

- 不设计 `/cookies`、`/refund`、`/contact` 页面或入口。
- 页脚链接只有 Privacy 和 Terms。

## 4. 布局规则

- 桌面 >900px：工作台两栏，左 7 份输入、右 5 份输出；两个上传槽并排。
- ≤900px：单栏；两个上传槽上下排列；Header 导航换到第二行。
- ≤900px 且结果态（`.workbench.has-result`）：输出面板排到输入面板上方，结果对照与 Download result 先出现。
- 首屏是工具：移动 390×844 首屏可见 H1、Subhead、限制小字和两个上传区。
- 页面内容（How it works、Photo tips、Before you upload、FAQ）必须静态/服务端输出，FAQ 答案即使折叠也要在 HTML 中。

## 5. 状态机与交互

| 状态 | 触发 | 上传槽 | 同意框 | Swap clothes | 状态行文案（冻结） | 输出面板 |
|---|---|---|---|---|---|---|
| empty | 初始 | 两个空槽 | 不勾选 | 禁用 | Add your photo and an outfit image to continue. | 两个空框 |
| person_uploaded | 选好人物图 | A filled | 不勾选 | 禁用 | Add an outfit image to continue. | Original photo 显示用户图 |
| outfit_uploaded | 选好服装图 | B filled | 不勾选 | 禁用 | Add your photo to continue. | 空 |
| consent_required | 两图已选，未勾选 | 两个 filled | 不勾选，提醒底色 | 禁用 | Check the confirmation box to continue. | Original photo 显示用户图 |
| checking | 选择文件后校验 | checking | — | 禁用 | Checking your image… | — |
| ready | 两图已选 + 已勾选 | filled | 勾选 | 可用 | Ready. Select Swap clothes. | Original photo |
| generating | 提交后 | filled，Replace 建议禁用 | 勾选 | 禁用 | Creating your result… Keep this page open. | Result 框转圈 + 同文案 |
| success | 成功 | filled | 勾选 | 可用 | Your result is ready. | Original photo \| Result 并排；Download result；Try another outfit |
| unsupported_format / file_too_large | 文件校验失败 | 对应槽 error | — | 禁用 | 槽下错误文案；槽内 Choose another file | — |
| generation_failed / generation_timeout | 失败 / 超时 | filled | 勾选 | 可用（重试） | 对应冻结文案 | Result 框 “No result image” + 提示条 + Try again |
| service_unavailable | 未配置或不可用 | filled | 勾选 | — | Clothes swap is temporarily unavailable. Please try again later. | Result 框 “No result image” + 提示条；不出现替代图片 |
| content_rejected | 策略拒绝 | filled | 勾选 | — | This request can't be processed because it doesn't meet our usage rules. | 同上，不返回结果图 |
| quota_reached | 达上限 | filled | 勾选 | 禁用 | You've reached the usage limit for now. Please try again later. | 同上；**不得出现购买按钮、价格、升级或结账链接** |
| download_failed | 下载失败 | — | — | — | The download didn't start. Please try again. | 结果保留 + 提示条 |
| result_expired | 结果到期 | — | — | — | This result is no longer available. Generate a new one if you still need it. | Result 框 “No result image” + 提示条 |

- Try another outfit：保留人物图，清空服装图与结果（cta-copy §2）。
- 同意确认：必需、**默认不勾选**；`aria-required="true"`；服务端在 consent 不为 true 时返回 consent_required。
- 生成实现依赖 `IMAGE_GEN_API_KEY`（只写变量名），当前未配置，线上只能出现服务不可用状态。
- 状态变化通过 `aria-live="polite"` 播报；错误提示条用 `role="alert"`。

## 6. 文案规则

- Title、Meta、H1、H2、H3、FAQ、CTA、状态文案、合规声明必须逐字使用 `copy/` 冻结草案；法律正文逐字使用 `compliance/privacy.md`、`compliance/terms.md`、`compliance/acceptable-use.md`。
- Header 与页脚站点名保持 `[PRODUCT_NAME]` 占位，直到品牌确定。
- 设计自拟的辅助标签（Selected、Wireframe · …、Appears after …、No result image、分区小标签）见 `content-fit-matrix.md` §4，待中控确认。
- JSON-LD 按 `copy/faq-schema.md` 原文加入（首页 WebApplication + FAQPage；法律页 WebPage；404 不输出）。设计稿未内嵌 JSON-LD。

## 7. 禁止项（实现时同样适用）

- 不放示例图，不把现成图片当作生成结果；Examples 区块暂缓。
- 不出现价格、购买、升级、结账、登录入口（支付关闭，`PAYMENTS_ENABLED=false` 方向）。
- 页脚不显示邮箱；不加 Cookies / Refund / Contact 链接。
- 不加入成人向、电商货架或换脸暗示的视觉。

## 8. Token 与资产

- 颜色、字体、间距、圆角见 `design-system.md` 与 `tokens.css`。
- 字体自托管于 `screens/assets/fonts/`，SIL OFL 1.1，见 `asset-sources.md`。
- 图标为自制内联 SVG。

## 9. 截图

- 每个首页状态：桌面 1280×900 首屏 + 移动 390×844 首屏。
- /privacy、/terms、404：桌面 1280×900 + 移动 390×844 首屏。
- 整页：home-empty、home-result、privacy、terms、404 的桌面与移动 full 截图。
