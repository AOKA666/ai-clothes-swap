# 视觉设计与页面生成 Prompt交接摘要

项目：ai-clothes-swap-pipeline（ai clothes swap）
当前阶段：06-design
执行方：视觉设计
日期：2026-12-14 Asia/Shanghai

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话结论：基于中控已接受为草案的 05 文案，产出 ai clothes swap 的高保真设计草案：选用“照片冲印台 / Proof Sheet”方向，typographic HTML 真源覆盖 `/`、`/privacy`、`/terms`、404 和 17 个首页工具状态，桌面 1280×900 与移动 390×844 均有截图。**这是设计草案，等待中控复核；不是 Design DONE，不是 Design Source Gate 通过，不是任何 GO，也不是 BUILD_NOW。**
- 上游状态说明：05 copy 经中控接受为文案草案，可以开始 06 design，但**不是 SEO-Copy Freeze Gate 通过**。本设计以该草案为逐字依据；若 05 之后有改动，设计需同步复核。
- 保留上游结论：主词 `ai clothes swap` 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**。

## 关键输入
- 项目：ai-clothes-swap-pipeline；域名未提供；产品名未定，Header 与页脚使用 `[PRODUCT_NAME]` 占位。
- 当前阶段：06-design
- 上游资料：`copy/` 全部（含 `copy/midctrl-review.md`）；`prd/visual-style-brief.md`、`prd/page-matrix.md`、`prd/route-contract.md`、`prd/asset-inventory.md`、`prd/data-contract.md`；`compliance/claims-restrictions.md`、`compliance/legal-route-contract.md`、`compliance/privacy.md`、`compliance/terms.md`、`compliance/acceptable-use.md`；`pricing/upgrade-cta.md`。
- 未读取、未沿用 `/workspace/ai-clothes-swap-new`；未修改 Drape；未使用 SkinGen / minecraft-skin-maker / Writey 的视觉资产。

## 本阶段交付物
- 文件/内容（目录 `/workspace/ai-clothes-swap-pipeline/design/`）：
  - `visual-style-rationale.md`：4 种方向比较（含通用 AI SaaS 对照），选用 Proof Sheet
  - `design-system.md`、`tokens.css`
  - `screens/`：20 个 HTML（17 个首页状态 + privacy + terms + 404）、`styles.css`、`tokens.css`、`assets/fonts/`（4 个自托管字体文件）
  - `screenshots/`：40 张首屏截图（桌面 1280×900、移动 390×844）+ 10 张整页截图
  - `content-fit-matrix.md`
  - `asset-sources.md`
  - `frontend-handoff.md`
  - `design-handoff-zh.md`（本文件）
- 核心判断：
  - 视觉方向：照片冲印台 / Proof Sheet。暖白纸面 + 墨色细框 + 等宽小号标签 + 编号槽位 01/02；唯一强调色为低饱和深松绿 #24564A。首屏是左右分区的工作台：左侧输入（两个上传槽、同意确认、Swap clothes），右侧输出（Original photo | Result 对照）。
  - 排除通用 AI SaaS（Inter、紫色渐变、居中 hero + 三卡片）、时尚杂志风（电商联想）和深色创意工作室（不明亮、娱乐化联想）。
  - 没有示例图，没有任何位图；上传与结果用空槽、线框、线稿图标和“Wireframe · …”标签示意。
- 已确认项：
  - 冻结文案逐字保留：17 个首页状态稿的 Title、Meta、H1、Subhead、H2/H3、模块正文、FAQ 8 问 8 答、CTA、状态文案、同意原文与合规声明逐条比对一致；`/privacy`、`/terms` 的 Title/Meta/H1 一致；法律正文按 compliance 源文件逐行比对 0 缺失（privacy 80 行；terms + acceptable-use 77 行）。
  - `[PRODUCT_NAME]` 占位用于 Header 与页脚，未发明品牌名。
  - 无示例图、无 Examples 区块；同意确认必需、默认不勾选（提交前各状态 checked 数为 0）。
  - 无价格、购买、升级或结账入口；额度用尽状态只有冻结提示文案。
  - 所有页面页脚链接只有 Privacy 和 Terms；无邮箱；无 /cookies、/refund、/contact 链接。
  - 字体自托管，SIL OFL 1.1；浏览器实测三种字体均 loaded；1280 与 390 宽度下 20 个页面无横向溢出。
- 待确认项：
  - 品牌名 / 产品名、域名、favicon 与 OG 图。
  - 设计自拟的辅助 UI 标签（Selected、Wireframe · …、Appears after …、No result image、分区小标签）是否保留，见 `content-fit-matrix.md` §4。
  - Terms 页附录展示 Acceptable Use 全文并设置 `#acceptable-use` 锚点，这一排版决定待中控确认。
  - 移动端结果态把输出对照移到输入区上方，待中控确认。
  - 法律页仍是含草案说明与占位的 04 草案，按原文显示，不能作为上线正式内容。

## 验收清单自检
- 通过项：
  - 设计是真源，不是单张概念图：HTML/CSS + token + 状态稿 + 截图
  - 非默认字体：Bricolage Grotesque / Instrument Sans / IBM Plex Mono
  - 非紫蓝白模板：暖白 + 墨色 + 深松绿，无渐变
  - Logo 16px 可辨识：占位标记在 16px 下仍能分辨左右两块（品牌未定，仅占位）
  - 有 desktop/mobile 交付：每个页面与状态都有 1280×900 与 390×844 截图
  - 关键交互状态齐全：空态、已选人物图、已选服装图、两图已选未勾选同意、同意已勾选可提交、校验中、生成中、结果对照、下载失败、无效文件、文件过大、生成失败、超时、服务不可用、内容被拒绝、额度用尽、结果过期
  - 移动端首屏能看到上传区和主要说明
  - 状态用文字 + 图标，不只靠颜色
- 未通过项：
  - Design Source Gate 未验收；中控复核前不能标 DONE
  - SEO-Copy Freeze Gate 未通过（上游为文案草案）
  - 真实生成结果无法验证：`IMAGE_GEN_API_KEY` 未配置；结果态中的图像位置只是线框示意

## 交付物（skill 校验所需）
- 设计 handoff：本文件、`frontend-handoff.md`
- 页面 HTML/CSS：`screens/`
- 设计系统：`design-system.md`、`tokens.css`
- 资产包：`screens/assets/fonts/`、自制内联 SVG（见 `asset-sources.md`）
- 移动端截图：`screenshots/*-mobile-390x844.png`
- 前端实现说明：`frontend-handoff.md`

## 验收清单（skill 校验所需）
- [x] 设计是真源，不是单张概念图
- [x] 前端可提取字体/颜色/间距/图标
- [x] 关键交互状态齐全
- [x] 视觉和上一个项目不撞脸（未引用其他项目资产；design/ 开工时为空）

## 下游交接（skill 校验所需）
- 下一阶段：前端实现、QA（须等中控复核本设计草案后由中控派出；本阶段不派下游）
- 详见下文“给下游的最小必要信息”。

## 风险
- P0：无。未发现改写冻结文案、支付入口、示例图冒充结果或邮箱泄露。
- P1：上游 05 只是文案草案，SEO-Copy Freeze Gate 未通过；若文案后续调整，设计需同步。生成密钥未配置，结果态只能用线框示意。
- P2：设计自拟辅助标签未冻结；品牌、favicon、OG 图未定；法律页草案占位未补齐；字体目录未随附 OFL.txt（许可由字体 name 表确认）。

## 给下游的最小必要信息
- 下一阶段：前端实现、QA。
- 必须读取：`design/frontend-handoff.md`、`design/screens/`、`design/tokens.css`、`design/design-system.md`、`design/content-fit-matrix.md`、`design/asset-sources.md`，以及 `copy/`、`compliance/`、`prd/route-contract.md`、`prd/data-contract.md`。
- 不能假设：已通过 Design Source Gate；已有品牌名、域名、示例素材、真实生成结果；支付开启；可以改冻结文案。
- 建议启动 Prompt：加载 frontend-site-automation，以 design/screens 的 typographic HTML 为视觉真源，逐字使用 copy/ 冻结草案，品牌保持 [PRODUCT_NAME] 占位，不放示例图，不接支付，产物交 [NEEDS_REVIEW]。

[NEEDS_REVIEW]
