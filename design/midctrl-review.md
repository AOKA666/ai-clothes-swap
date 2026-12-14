# 中控独立复核 — 06 design — ai clothes swap

复核时间：2026-12-14 20:49 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- 交付齐全：design-handoff-zh.md 末行是 [NEEDS_REVIEW]。screens/ 有 17 个首页状态稿，以及 privacy、terms、404，共 20 个 HTML。screenshots/ 有 50 张 PNG。
- 17 个首页状态稿的 Title 都是 “AI Clothes Swap: Swap the Outfit in a Photo”，Meta 与文案草案一致，H1 都是 “AI Clothes Swap”，每页一个 H1。
- 首页可见文案、8 条 FAQ 问句、16 条状态文案均能在对应稿中找到。此前逐行比对里的“缺失”是 Markdown 标记或法律页标题，不是正文丢失。
- 没有任何 `<img>`。首页没有 Examples 区块。Privacy 表头 “Examples” 是合规原文。
- 提交前状态的同意框没有 checked：empty、person、outfit、both-selected-consent-unchecked、invalid-file、file-too-large。提交后的状态显示已勾选。result-expired 未勾选，符合重新开始。
- Header 和页脚是 [PRODUCT_NAME]。页脚只有 Privacy 和 Terms。没有邮箱。
- 没有价格、购买、升级或结账入口。Terms 里的 purchase 出现在 “not a sizing, fit, or purchase recommendation”，不是购买入口。
- 404 有 noindex。
- 设计稿没有内嵌 JSON-LD。frontend-handoff.md 已写明由前端按 copy/faq-schema.md 加入。这不是设计改写文案。
- 保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。
- Drape 仍是 b569f40。

## 残差决定
1. 设计自拟辅助标签（Selected、Wireframe · …、Appears after …、No result image、分区小标签、Skip to content）保留。它们标明线框不是照片，不新增承诺。
2. 额度用尽提示在桌面 1280×900 首屏底部被裁切，手机 390×844 首屏看不到，需要滚动。文案在 HTML 里。前端实现时，这个状态要把提示滚进可见区域，或放到首屏能看到的位置。不退回设计重做。
3. Terms 附录 Acceptable Use 的原 H1 降为 H2，文字未改。接受，页面保持一个 H1。
4. 法律页继续显示 04 草案的 DRAFT 说明和方括号占位。不能当作上线正式内容。
5. 品牌、域名、favicon、OG 图未定，继续用占位。生成密钥未配置，结果位置只能线框示意，不得用别的图冒充结果。
6. 手机结果态把对照和 Download result 放到输入区上方。接受。

## 结论
- 接受为可交给前端的设计草案：DONE_FOR_PIPELINE。不是 Design DONE，不是 Design Source Gate 通过，不是任何 GO，也不是 BUILD_NOW。
- 可以派 07 frontend 与 08 backend。不部署，不公开发布。
