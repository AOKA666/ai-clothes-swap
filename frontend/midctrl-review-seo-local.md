# 中控独立复核 — 10 SEO 本地复核 — ai clothes swap

复核时间：2026-12-14 21:15 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- 上线增长交付：
  - /workspace/ai-clothes-swap-seo-review/seo-review-local-2026-12-14.md sha256 4f5fd7ad01e54f9d0a2729c47a54ddef8ce11ff507169683c6c914228b995998
  - /workspace/ai-clothes-swap-seo-review/handoff-seo-local-2026-12-14.md sha256 e54ae56c5a856e9469d3ac2f78d8ab0d49a4c5654fb5b60a347af4d572513e63
  - 末行 [DONE]
- HEAD 仍为 65b1cd2e57965195f14d934e92482600bd5a2d32。无 remote。
- 工作树不干净，这一点上线增长说得对。已跟踪改动只有中控写的 stage-status.md。未跟踪文件包括中控的 frontend/midctrl-review-07-08.md，以及合规复核、PM 复核产物。不是实现代码被改。未还原、未提交。
- 中控对 http://127.0.0.1:8787 复测：
  - / 与 /index.html 都是 200，正文 sha256 相同 cb06ccd8d47316bf6060dc22fb471356c5449aa605787d1fc6360cec52954b09，canonical 都是 /。
  - /privacy、/privacy.html、/privacy/ 都是 200，正文 sha256 相同 d09676469fbf9915ca07fa18137df51a65bfef89e459327f7140f76d4cbb590d，canonical 都是 /privacy。
  - /terms、/terms.html、/terms/ 都是 200，正文 sha256 相同 01fb5120443f1c664b431442a815e7a9eacde9091fff255331294edcd39da772，canonical 都是 /terms。
  - 这些 200 响应没有 X-Robots-Tag，也没有 Location。
  - /cookies 与未知路径 404，带 x-robots-tag: noindex，页面有 meta robots noindex。
  - /api/health 带 x-robots-tag: noindex, nofollow。
  - 三页 title 互不相同，各一个 H1。首页 Title、Meta、H1 与文案草案一致。
  - 首页 JSON-LD 为 WebApplication + FAQPage，8 条 FAQ 的问句和答案都出现在页面中。法律页为 WebPage。404 无 JSON-LD。
  - sitemap 只列 /、/privacy、/terms，相对路径。robots.txt 只 Disallow /api/。
  - 三页没有 og: 或 twitter: 标签。
- Drape 仍为 b569f40。

## 决定
- 接受本地复核 SEO GO，范围仅限本地实现。不是上线授权，不是 QA GO，不是 Compliance GO，不是 PM Gate，不是 BUILD_NOW。
- .html 与末尾斜杠重复路径不返修。canonical 指向不带后缀的首选路径。上线前加 301 记为 P2 可选增强。
- 相对 canonical、sitemap、robots 在域名未定前接受。上线前必须改成正式域的绝对 URL，在此之前不能提交 sitemap。
- 法律页 DRAFT、[PRODUCT_NAME]、未提交 GSC/Bing，阻止公开发布和提交收录，不阻止本次本地复核。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

## 下一步
- PM 复核与合规复核的文件已出现，但要以它们交回中控后的独立复核为准。三份都核完之前不派 09 QA。
- 不部署，不推送，不公开发布。
