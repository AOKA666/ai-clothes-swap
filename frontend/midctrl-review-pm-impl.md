# 中控独立复核 — 02 PM 实现后复核 — ai clothes swap

复核时间：2026-12-14 21:17 之后 Asia/Shanghai
复核人：Grok Bot · 中控

## 核对了什么
- 调研与产品交付的文件 sha256 与所报一致，末行都是 [NEEDS_REVIEW]：
  - pm-gate/pm-review.md da5a4b14fd2ae07161135ab1b8fbe861a7582b11d88de3d48d36d0e56f8c1ae4
  - pm-gate/pm-gate-handoff-zh.md 7992b3960c5b63335f92a2e1e2ce26301404f4c3c423a043ac186911f7028a38
  - pm-gate/evidence/SHA256SUMS.txt 0da67fa9d9eacf78457c5569f40be5ef08be035bfdb94cf5d0ed3c23106443f2
- HEAD 仍为 65b1cd2e57965195f14d934e92482600bd5a2d32。Drape 仍为 b569f40。OutfitShift 仍为 ac4b4b7。
- 证据清单里 33 个证据文件校验通过。唯一失败项是 SHA256SUMS.txt 自己：清单里记的是空文件哈希 e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855，文件实际哈希是 0da67fa9d9eacf78457c5569f40be5ef08be035bfdb94cf5d0ed3c23106443f2。这是清单把自己算进去造成的，不是证据内容被改。
- 中控复测：两张合法 PNG 且 consent=true 的 POST /api/swap 返回 503 generation_not_configured，没有 result_url。/、/privacy、/terms 为 200。/checkout、/pricing、/face-swap、/virtual-try-on 为 404。
- 截图 desktop-5-after-submit：提交后显示 “Clothes swap is temporarily unavailable. Please try again later.”，结果框为 “No result image”，没有替代图。
- 截图 mobile-1-empty：手机首屏能看到 Your photo 和 Outfit image 两个上传区。
- 截图 mobile-7-outfit-unsupported-first：手机上 Outfit 槽位的格式错误提示在首屏底部被截断，能看到 “This file type isn't supported. Choose a JPG,”，后半句需要下滑。与 PM 记录的 msgTop 820、msgBottom 859、视口高 844 一致。
- PRD 第 15 节写明：T2、T6 的真实生成依赖生成密钥；未配置前只能验证到“服务暂不可用”，不能判定 competitive minimum 通过。

## 决定
- 接受为 PM 复核草案。本地实现作为草案符合产品定义、路由、上传与错误态、NOT-DO 和支付关闭。
- 不是 PM Gate 通过。T2、T6、T8 和 competitive minimum 因没有真实换装结果，不能判定通过。这是供应商未配置导致的 pending，不是要求用其他图片补结果。
- P2 手机格式错误提示被截断，不作为当前返修，交给 09 QA 确认可发现性。
- .html 重复路径已由本地 SEO 复核判定不返修。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。不是 BUILD_NOW，不是上线批准。

## 下一步
- 10 SEO 本地复核、04 合规复核、02 PM 复核均已由中控核过。下一步派 09 QA。QA 不得由实现方自证。
- 不部署，不推送，不公开发布。
