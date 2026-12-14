# Content-fit Matrix — ai clothes swap（06 design 草案）

状态：**[NEEDS_REVIEW]**。核对方式：脚本从生成的 HTML 提取可见文字，与 `copy/`、`compliance/` 源文件逐条比对（结果见 `design-handoff-zh.md`）。所有冻结文字完整显示，不截断、不用省略号。

## 1. 首页 `/`

| 区块 | 冻结内容（来源） | 设计落位 | 桌面 | 移动 | 是否完整 |
|---|---|---|---|---|---|
| Title | AI Clothes Swap: Swap the Outfit in a Photo（seo-copy-freeze §2） | `<title>` | ✓ | ✓ | 是（17/17 首页状态稿） |
| Meta | Use this AI clothes swap tool … Adults 18+ only.（§2） | `<meta name="description">` | ✓ | ✓ | 是（17/17） |
| Header 站点名 | `[PRODUCT_NAME]`【PENDING CONFIRMATION】 | Header 左侧，虚线框占位 | ✓ | ✓ | 是 |
| Header 导航 | How it works · Photo tips · FAQ | Header 右侧 / 移动第二行 | ✓ | ✓ | 是 |
| H1 | AI Clothes Swap | 首屏左对齐 | ✓ | ✓ | 是 |
| Subhead | Upload a photo of a person … wearing that outfit. | H1 下 | ✓ | ✓ | 是 |
| 首屏限制小字 | Changes clothing only. For adults 18+. | Subhead 下胶囊标签 + 盾牌图标 | ✓ | ✓ | 是 |
| 上传区 A | Your photo / Choose photo / A clear, front-facing photo where the body is visible. / JPG, PNG, or WebP. / Replace photo | 输入面板左槽（桌面）/ 上槽（移动） | ✓ | ✓ | 是 |
| 上传区 B | Outfit image / Choose outfit / A flat lay or a photo where the garment is easy to see. / JPG, PNG, or WebP. / Replace outfit | 输入面板右槽（桌面）/ 下槽（移动） | ✓ | ✓ | 是 |
| 同意确认 | 04 原文 + Terms · Privacy；短提示 Adults only (18+)… | 两个上传区下方，默认不勾选 | ✓ | ✓ | 是 |
| 主按钮 | Swap clothes | 同意确认下方；禁用时旁边显示原因 | ✓ | ✓ | 是 |
| 结果区 | Original photo \| Result / AI-generated preview. Results may differ from the real outfit. / Download result / Try another outfit | 输出面板；移动结果态置于输入区上方 | ✓ | ✓ | 是 |
| H2 How an AI clothes swap works + 3×H3 + 正文 | landing-copy | Section 01，三列编号（移动单列） | ✓ | ✓ | 是 |
| H2 Photo tips for better clothes swap results + 2×H3 + 列表 | landing-copy | Section 02，两列（移动单列） | ✓ | ✓ | 是 |
| H2 Before you upload + 5 条 | landing-copy | Section 03，左侧松绿竖线的须知框 | ✓ | ✓ | 是 |
| H2 AI clothes swap FAQ + 8 条问答 | faq-schema §1 | Section 04，折叠列表；答案在 HTML 中 | ✓ | ✓ | 是（8/8 问答逐字） |
| H2 Swap the outfit in your photo + 正文 + Swap clothes | landing-copy | 页尾墨色 CTA 带，按钮回到 #tool | ✓ | ✓ | 是 |
| Footer | [PRODUCT_NAME] · Privacy · Terms · Adults 18+ only. Changes clothing only. | 页脚 | ✓ | ✓ | 是；无邮箱 |
| Examples | 暂缓 | 不出现 | — | — | 不适用 |

## 2. 状态文案（cta-copy §3）

| 状态 | 冻结文案 | 设计稿 | 落位 |
|---|---|---|---|
| empty | Add your photo and an outfit image to continue. | home-empty | 按钮旁状态行 |
| person_uploaded | Add an outfit image to continue. | home-person-selected | 按钮旁状态行 |
| outfit_uploaded | Add your photo to continue. | home-outfit-selected | 按钮旁状态行 |
| consent_required | Check the confirmation box to continue. | home-both-selected-consent-unchecked | 按钮旁状态行 + 同意框提醒底色 |
| uploading / validating | Checking your image… | home-checking | 槽内 + 状态行 |
| ready | Ready. Select Swap clothes. | home-ready-consent-checked | 状态行 |
| generating | Creating your result… Keep this page open. | home-generating | 状态行 + Result 框 |
| success | Your result is ready. | home-result | 状态行 |
| unsupported_format | This file type isn't supported. Choose a JPG, PNG, or WebP image. | home-invalid-file | 槽下错误文字 + 图标 |
| file_too_large | This file is too large. Choose a smaller image. | home-file-too-large | 槽下错误文字 + 图标 |
| 输入错误操作 | Choose another file | home-invalid-file、home-file-too-large | 槽内按钮 |
| generation_failed | The swap didn't finish. Please try again. | home-generation-failed | 状态行 + 提示条 + Try again |
| generation_timeout | The swap took too long and stopped. Please try again. | home-generation-timeout | 状态行 + 提示条 + Try again |
| service_unavailable | Clothes swap is temporarily unavailable. Please try again later. | home-service-unavailable | 状态行 + 提示条 |
| content_rejected | This request can't be processed because it doesn't meet our usage rules. | home-content-rejected | 状态行 + 提示条 |
| quota_reached | You've reached the usage limit for now. Please try again later. | home-quota-reached | 状态行 + 提示条；无购买入口 |
| 下载失败 | The download didn't start. Please try again. | home-download-failed | 输出面板提示条 |
| 结果已过期 | This result is no longer available. Generate a new one if you still need it. | home-result-expired | 输出面板提示条 |

## 3. 法律页与 404

| 页面 | 冻结内容 | 落位 | 是否完整 |
|---|---|---|---|
| /privacy | Title: Privacy Policy \| AI Clothes Swap；Meta（seo-copy-freeze §2）；H1: Privacy Policy；正文 = compliance/privacy.md 原文；Back to the AI clothes swap tool | privacy.html | Title/Meta/H1 一致；正文源文件 80 行逐行命中，0 缺失 |
| /terms | Title: Terms of Service \| AI Clothes Swap；Meta；H1: Terms of Service；正文 = compliance/terms.md 原文 + compliance/acceptable-use.md 全文（`#acceptable-use`）；Back to the AI clothes swap tool | terms.html | Title/Meta/H1 一致；两份源文件共 77 行逐行命中，0 缺失 |
| 404 | H1: Page not found；The page you are looking for doesn't exist or has moved.；Back to the AI clothes swap tool；noindex | 404.html | 是 |

- 法律页正文中的草案说明（DRAFT …）与方括号占位按原文保留显示，没有删改。
- Acceptable Use Rules 原文的 H1 在 Terms 附录中降为 H2 视觉层级（文字不变），保证页面只有一个 H1。

## 4. 设计自拟的非冻结 UI 标签（需中控确认）

这些是界面辅助标签，不属于冻结文案，也没有新增承诺：

| 标签 | 位置 |
|---|---|
| Selected | 已选槽位左上角标记 |
| Wireframe · user image preview / Wireframe · original / Wireframe · result slot | 线框占位说明，明确不是照片 |
| Appears after you upload / Appears after generation | 空的对照框说明 |
| No result image | 失败 / 不可用 / 额度用尽等状态的 Result 框 |
| Input · two images / Output · before / after / Step 1–2 / Step 3 / Section 01–04 | 等宽小号分区标签 |
| Skip to content | 无障碍跳转链接 |

- 如中控认为这些标签需要回到 05 冻结或删除，可直接调整，不影响冻结文案。
