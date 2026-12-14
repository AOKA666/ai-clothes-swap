# Design System — ai clothes swap（06 design 草案）

状态：**[NEEDS_REVIEW]**。设计方向：照片冲印台 / Proof Sheet（见 `visual-style-rationale.md`）。变量定义见 `tokens.css`（与 `screens/tokens.css` 内容一致，仅字体相对路径不同）。

## 1. 字体

| 角色 | 字体 | 许可 | 用法 |
|---|---|---|---|
| Display / 标题 | Bricolage Grotesque（变量字体） | SIL Open Font License 1.1（字体 name 表声明） | H1、H2、H3、槽位标签、品牌占位 |
| Body / 正文与控件 | Instrument Sans（变量字体） | SIL Open Font License 1.1 | 正文、按钮、表单、FAQ |
| Mono / 标签 | IBM Plex Mono Regular / Medium | SIL Open Font License 1.1 | 小号大写标签（INPUT · TWO IMAGES、STEP 3、ORIGINAL PHOTO）、编号、格式提示 |

- 全部自托管：`screens/assets/fonts/`。不加载 Google Fonts 或其他外部字体。
- 回退：system-ui, -apple-system, "Segoe UI", Roboto, sans-serif；等宽回退 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace。
- 非默认字体：未使用 Inter。

| 层级 | 桌面 | 移动 | 字体 |
|---|---|---|---|
| H1 | 44px / 1.05 | 32px | Display 650 |
| H2 | 30px / 1.15 | 24px | Display 620 |
| H3 | 19px | 19px | Display 600 |
| Subhead | 18px | 16px | Body |
| Body | 16px / 1.55 | 16px | Body |
| Small | 14px | 14px | Body |
| Mono label | 11–12px，字距 .06–.08em，大写 | 同 | Mono |

## 2. 颜色

| Token | 值 | 用途 |
|---|---|---|
| --c-paper | #F5F4F0 | 页面背景（暖白纸面） |
| --c-surface | #FFFFFF | 工作台、卡片 |
| --c-surface-2 | #EEEDE8 | 空槽底色 |
| --c-ink | #1C1D1B | 主文字、工作台外框、页尾 CTA 底 |
| --c-ink-2 | #4B4E49 | 次级文字 |
| --c-ink-3 | #6A6D67 | 等宽标签、辅助文字 |
| --c-line | #D6D4CC | 细分隔线 |
| --c-accent | #24564A | 深松绿：主按钮、链接、焦点、成功 |
| --c-accent-hover | #1B4238 | 主按钮悬停 |
| --c-accent-soft | #E3ECE8 | 成功提示底 |
| --c-error | #8E2F26 | 错误文字/边框（始终配合图标与文字） |
| --c-error-soft | #F6E7E4 | 错误底 |
| --c-warn | #7A5310 | 提醒文字/边框（始终配合图标与文字） |
| --c-warn-soft | #F5EEDA | 提醒底 |
| --c-disabled-bg / -ink / -line | #E4E3DD / #6E716B / #CFCDC5 | 禁用按钮 |

- 无渐变，无紫色，无高饱和色块。强调色只用于操作与状态，不铺大面积。
- 对比度（按 WCAG 相对亮度公式计算）：ink/paper ≈ 15.6:1；ink-2/surface ≈ 8.5:1；ink-3/paper ≈ 4.7:1；白字/accent ≈ 8.3:1；error/error-soft ≈ 6.6:1；warn/warn-soft ≈ 5.9:1。禁用按钮文字不要求达到正文对比度，但禁用原因始终以文字 + 图标写在按钮旁。

## 3. 间距、形状、布局

- 间距：4 / 8 / 12 / 16 / 24 / 32 / 48 / 72px。
- 圆角：--r-sm 3px（标签）、--r-md 6px（按钮、槽位）、--r-lg 10px（工作台、页尾 CTA）。
- 边框：工作台外框 1.5px 墨色；内部细分隔线 1px；空槽 1.5px 虚线；裁切角标（左上 + 右下 14px 角线）用于空槽和对照框。
- 页面最大宽度 1160px；法律页阅读宽度 760px；左右内边距桌面 32px、移动 16px。
- 断点：≤900px 切换为移动布局。
- 触控目标：按钮最小高度 44px（槽内 Choose 按钮 40px，仍大于 24px 最低要求）。

## 4. 组件

| 组件 | 说明 | 状态 |
|---|---|---|
| Header | 左侧占位标记 + `[PRODUCT_NAME]`（虚线框表示占位）；右侧 How it works · Photo tips · FAQ 锚点；移动端导航换到第二行 | — |
| 上传槽 Slot | 编号 01 / 02 + 标签（Your photo / Outfit image）+ 槽体 + 提示 + 格式 | empty（虚线 + 线稿图标 + Choose 按钮）、filled（实线 + “✓ Selected” 标记 + 线框预览 + Replace 链接）、checking（转圈 + Checking your image…）、error（红边 + 图标 + Choose another file + 错误文字） |
| 同意确认 Consent | 原生 checkbox 22px + 冻结同意原文 + Terms · Privacy 链接 + 短提示 | 默认不勾选；consent_required 时整块变提醒底色并显示文字 |
| 主按钮 Swap clothes | 深松绿实心，52px 高 | enabled / disabled（灰底，旁有原因文字 + 图标）/ generating（disabled） |
| 输出对照 Compare | 右侧面板，Original photo 与 Result 两个 3:4 样片框 | idle（空框 + “Appears after …”）、source（原图线框）、busy（转圈 + 生成中文字）、result（Result 框松绿实线 + 下载按钮）、error（红框 + No result image）、notice（琥珀框 + No result image） |
| 状态行 Status | 图标 + 文字，`role="status"` `aria-live="polite"` | info / ok / warn / err / busy |
| 提示条 Banner | 输出面板内，图标 + 冻结文案 + 可选 Try again | err / notice / ok |
| 结果操作 | Download result（整行主按钮，下载图标）+ Try another outfit（整行次按钮） | — |
| 内容区块 Section | 顶部 1.5px 墨线 + 左侧等宽 “Section 0N” + H2；内容从左 184px 起排 | — |
| FAQ | `details/summary` 折叠，圆形 +/− 指示；前两条默认展开；答案始终在 HTML 中 | open / closed |
| 页尾 CTA | 墨色底，H2 + 正文 + 白色 Swap clothes 按钮（回到 #tool） | — |
| Footer | `[PRODUCT_NAME]` 占位 + Privacy · Terms + “Adults 18+ only. Changes clothing only.” | 无邮箱，无其他链接 |
| 法律页 | 返回链接 + H1 + Last updated + 草案引用块 + 章节；表格边框排版 | — |
| 404 | 等宽 “404” + H1 + 正文 + 返回按钮 | noindex |

## 5. 图标

全部为本次自制的内联 SVG（24×24，1.6px 描边，currentColor）：person（人形轮廓）、hanger（衣架）、check、checkcircle、info、alert（三角）、xcircle、clock、pause、download、shield（盾 + 勾）、dash、image（线框图片）、back。占位标记 mark 26×26。没有使用图标库、竞品图标或第三方图片。详见 `asset-sources.md`。

## 6. 状态表达规则

- 每个状态都有文字；错误、提醒、成功都同时有图标；颜色只做辅助。
- 失败 / 服务不可用 / 额度用尽 / 内容被拒绝时，Result 框只显示图标 + “No result image”，不显示任何图片。
- 额度用尽不出现购买按钮、价格、升级或结账链接。

## 7. 可访问性

- 上传按钮 `aria-label`：Upload your photo / Upload an outfit image（冻结的可访问性文案）。
- 同意框 `aria-required="true"`，初始不勾选。
- 状态 `aria-live="polite"`；错误提示条 `role="alert"`。
- 焦点样式：3px 深松绿描边，偏移 2px。
- `prefers-reduced-motion: reduce` 时停止转圈动画。
- Skip to content 链接。
