# 中控独立复核 — 09 QA — ai clothes swap

复核时间：2026-12-14 21:23 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- QA 交付 sha256 与所报一致。交接末行 [DONE]。
  - qa/local-2026-12-14/qa-handoff-zh.md 6ee0cebb657f0606ca441e112c4c8ce65bed7fc9967442e1d01fe05ef4b08400
  - qa/local-2026-12-14/qa-acceptance-report.md 215e42abf37fee2a0d375c76ed819380f7be3c62cf6356db042ada33bb8974d5
  - qa/local-2026-12-14/technical-smoke.md 406b3428e213bacc4dcb57c1fb048f97ab348395df99e52c2d400240a8b218c5
  - qa/local-2026-12-14/desktop-walkthrough.md 4b1d27c494e95742ed2679db38189163f2b8315afca426163526950fe5b6cc8f
  - qa/local-2026-12-14/mobile-walkthrough.md 3a4969b302a7d7b19a4e9b378ecac2bd9ade6726315b50bc4731a93eb0db47b3
- HEAD 仍为 65b1cd2e57965195f14d934e92482600bd5a2d32。实现 commit 0250628b0d6ef577f7311942ffbec4481282dc90。frontend/public 与 backend/src 没有未提交改动。
- Drape 仍为 b569f40。OutfitShift 仍为 ac4b4b7。
- 中控复测：consent=true 且两张 PNG 的 POST /api/swap 返回 503 generation_not_configured，没有 result_url。consent=false 返回 403。/privacy、/terms 为 200。/favicon.ico 为 404。
- 截图 01-desktop-home-first-screen.png 为 1306×748。两个上传区可见，同意框只露出一部分，Swap clothes 按钮不在这一屏。
- 截图 50-mobile-first-screen.png 为 390×844。Your photo 和 Outfit image 都在首屏。
- 截图 07-desktop-t5-unavailable.png：提交后显示 “Clothes swap is temporarily unavailable. Please try again later.”，结果框为 “No result image”，没有替代图。
- 截图 62-mobile-outfit-error-scrolltop.png：390×844 停在页顶。红色 Outfit 槽位和 Choose another file 可见。错误句被底边切开，只看到 “This file type isn't supported. Choose a JPG,”。
- 截图 63-mobile-outfit-error-after-small-scroll.png：小幅下滑后整句 “This file type isn't supported. Choose a JPG, PNG, or WebP image.” 可见。

## 决定
- 接受 QA 结论：QA GO = NO-GO。本地可执行路径没有新的 P0/P1，但 T2、T6、T8 和 competitive minimum 因没有真实换装结果，不能判定通过。
- 手机 Outfit 格式错误截断接受为 P2，不作为当前返修。红色槽位和重选按钮可见，小幅下滑后整句可见。
- /favicon.ico 404、桌面 1306×748 首屏未完整露出 Swap clothes，接受为 P2。
- 不是上线授权。不进入发布。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

## 下一步
- 流水线下一环是 Owner review。QA 为 NO-GO，不能据此上线。
- 真实生成可用后，再独立复验 T2、T6、T8、成功结果态和下载失败态。在此之前不要用其他图片冒充结果。
- 不部署，不推送，不公开发布。
