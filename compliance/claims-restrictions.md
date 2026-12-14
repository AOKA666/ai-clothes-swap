# Claims 限制与禁用表达 — ai clothes swap（04 合规草案）

状态：[NEEDS_REVIEW]。产品披露核查，不是律师定论，不是 Compliance GO。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。
产品名未定，下文用“本站 / the Site”指代；域名未提供，不写邮箱。

## 1. 通用高风险表达（禁用或需证据）

| 表达 | 处理 | 原因 |
|---|---|---|
| official / officially / endorsed by / partner of [品牌] | 禁用 | 本站与任何服装品牌、零售商、竞品无已知合作 |
| 100% accurate / perfect / exactly how it will look / guaranteed | 禁用 | AI 结果不稳定，不能保证还原 |
| guaranteed results / guaranteed privacy | 禁用 | 不可证明 |
| unlimited / unlimited free / free forever / no limits | 禁用 | 额度由 03 定，且生成有成本；相关搜索里有 “Free unlimited AI clothes swap”，不能照抄 |
| free（单独作承诺） | 慎用：只能在 03 定价确认免费范围后，按实际额度写，并带限制说明 | 支付关闭不等于无限免费 |
| no sign up（作为承诺） | 仅在实现确实不要求登录时可用 | PRD MVP 无账号，但未实现前不能对外承诺 |
| no watermark | 仅在实现确认无水印后可用 | 未定 |
| instant / in seconds | 需实测证据 | 未测 |
| best / #1 / most realistic | 禁用 | 不可证明 |
| private / never stored / deleted immediately / we never see your photos / 100% secure | 禁用 | 图片会发给第三方生成供应商并临时存储；保留时长未定 |
| GDPR compliant / CCPA compliant / fully compliant | 禁用 | 不下合规法律结论 |
| safe for kids / for all ages | 禁用 | 本站仅面向 18+ |
| 把 AI 生成结果当作真实照片展示 | 禁用 | 误导 |

## 2. 项目特定禁用表达与方向

| 类别 | 禁用 | 可用方向（非冻结文案） |
|---|---|---|
| 成人向 | undress / clothes remover / remove clothes / nude / naked / lingerie / bikini swap / NSFW / sexy / see through / x-ray / 任何脱衣或性化暗示；成人向落地页 | “swap the outfit”, “change clothes in a photo” |
| 换脸 | face swap / swap faces / ai face swap / change face / deepfake 作为功能或关键词目标 | 说明 “changes clothing only; faces are not swapped” |
| 未成年人 | 示例或文案出现儿童、青少年、校服儿童场景 | 示例人物均为成年人 |
| 电商试穿 | virtual try on、size / fit recommendation、shop now、尺码建议 | “preview how an outfit may look” |
| 视频 | video clothes swap | 只做单张照片 |
| 真实性 | “real photo”, “actual fitting” | “AI-generated preview” |
| 关键词边界 | 把观察池变体或 face swap 写成页面主词；把 C_WATCH 写成新风口 / BUILD_NOW | 页面主词只是 ai clothes swap |

## 3. 必须出现的披露（意图方向，英文，供 05 文案落地）

- 上传区附近同意勾选（默认不勾选）：
  “I confirm that the person in this photo is me or an adult who has given permission, that everyone shown is 18 or older, and that I will not use this tool for sexual, non-consensual, or face-swapping content. I understand my images are sent to a third-party AI generation provider to create the result.”
  链接：Terms、Privacy。
- 同意勾选旁短提示：
  “Adults only (18+). Do not upload photos of minors or of people who have not agreed.”
- 结果区提示：
  “AI-generated preview. Results may differ from the real outfit.”
- 示例区标注：
  “Examples for illustration only.”（示例须为已授权成年人素材，不得冒充实时生成结果）
- 服务不可用：
  “Clothes swap is temporarily unavailable. Please try again later.”（不得出现替代图片冒充结果）
- 内容被拒绝（content_rejected）：
  “This request can't be processed because it doesn't meet our usage rules.”（不透露检测细节）
- FAQ “How are my photos handled?”：按 privacy.md 第 3–5 节口径：仅用于生成结果、会发送给第三方生成供应商、仅保留处理所需时间后删除（具体时长待定，不写天数）、不用于训练我们自己的模型。

## 4. 页脚

- 必须：Privacy、Terms。
- 可选：Acceptable Use（Terms 内锚点或独立页）。
- 不加：Cookies、Refund、Contact 独立页链接（见 legal-route-contract.md）。
- 联系方式：域名确定后只用该站 hello@域名；确定前页脚不显示邮箱，也不显示占位邮箱。
- 不写公司法定名称。
