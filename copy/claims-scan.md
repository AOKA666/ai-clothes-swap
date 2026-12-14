# 禁词与合规表达扫描 — ai clothes swap（05 copy 草案）

状态：**[NEEDS_REVIEW]**。扫描依据：\`compliance/claims-restrictions.md\` §1–§4、中控 05 派工约束、\`references/copy-quality-rules.md\`。
扫描范围：\`copy/\` 四个英文文案文件（\`seo-copy-freeze.md\`、\`landing-copy.md\`、\`faq-schema.md\`、\`cta-copy.md\`），含其中的 JSON-LD。

## 1. 扫描方法

- 用脚本按词边界（不区分大小写）检索禁用与慎用表达，再逐条人工判断命中是否属于页面展示文案。
- 另检：邮箱地址格式、JSON-LD 可解析性、schema 键名、FAQ 可见内容与 FAQPage 一致性、C_WATCH 保留、上游文件未被修改。

## 2. 禁用 / 慎用表达结果

| 表达 | 页面展示文案中是否出现 | 说明 |
|---|---|---|
| official / officially / endorsed by / partner of | 否 | — |
| 100% accurate / perfect / exactly how it will look / guaranteed | 否 | 结果区写 “Results may differ from the real outfit.” |
| unlimited / unlimited free / free forever / no limits | 否（页面文案） | 仅在 \`cta-copy.md\` 原则中作为“不写”的说明出现 |
| free（单独承诺） | 否 | 免费范围未确认，全站页面文案不使用 free |
| no sign up | 否（页面文案） | 仅在内部原则中作为“不承诺”说明出现 |
| no watermark | 否 | 水印未定 |
| instant / in seconds | 否 | 未实测 |
| best / #1 / most realistic | 否 | — |
| private / never stored / deleted immediately / we never see your photos / 100% secure | 否（页面文案） | 只在 FAQ 依据说明中出现；页面写“kept only as long as needed… then deleted” |
| GDPR / CCPA / fully compliant | 否 | — |
| safe for kids / for all ages | 否 | 页面写 “For adults 18+.” |
| real photo / actual fitting | 否 | 页面写 “AI-generated preview” |
| 成人向：undress / remover / lingerie / bikini / NSFW / sexy / see through / x-ray | 否 | — |
| nude | 仅禁止性说明 | “Do not upload nude or sexual images, and do not use the tool to create them.” 是禁止用途说明，不是功能或关键词目标 |
| 换脸：face swap / swap faces / deepfake | 仅 04 同意原文与否定说明 | 同意勾选原文含 “or face-swapping content”（04 建议原文，保留）；FAQ Q4 “Does the tool change faces? No.” 为否定说明；内部关键词边界表列出 face swap 作为“不并入”项 |
| virtual try on / shop now / 尺码建议 | 否（页面文案） | Photo tips 写 “It does not show sizing or fit, and it is not a recommendation to buy.”，是否定声明；内部边界表列出 virtual try on 作为“不并入”项 |
| video | 否 | — |
| 价格 / 购买 / 升级 / 结账 | 否（页面文案） | 无 $ 金额；仅内部原则中说明“不出现” |
| 空泛 AI 味词（seamless、unlock、revolutionize、effortless、cutting-edge、empower 等） | 否（页面文案） | 仅在验收清单中列出“未使用” |
| BUILD_NOW | 仅否定语境 | 各文件均写“不是 BUILD_NOW”，并保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY |

结论：页面展示文案未发现违规使用禁用表达。命中项均为内部说明、否定/禁止声明或 04 要求保留的同意原文。

## 3. 其他检查

| 检查 | 结果 |
|---|---|
| 邮箱地址 | 未发现任何邮箱地址。页脚不显示邮箱或占位邮箱；内部联系占位规则为域名确定后只用 hello@[DOMAIN]【PENDING CONFIRMATION】 |
| 品牌名 | 未发明品牌名；站点名用 \`[PRODUCT_NAME]\`【PENDING CONFIRMATION】；“AI Clothes Swap” 仅作主词描述性称呼 |
| 公司法定名称 / 具名管辖法律 | 未出现 |
| 竞品价格写成本站价格 | 未出现任何价格 |
| 搜索量 / KD / 流量数字 | 未出现 |
| JSON-LD 解析 | \`faq-schema.md\` 3 个 JSON 块全部解析成功：首页 \`WebApplication\` + \`FAQPage\`；\`/privacy\` \`WebPage\`；\`/terms\` \`WebPage\` |
| schema 键名 | 只有 @context、@graph、@id、@type、acceptedAnswer、applicationCategory、browserRequirements、description、inLanguage、mainEntity、name、operatingSystem、text、url；无 offers / Offer / price / aggregateRating / review / Organization |
| FAQ 一致性 | 可见 FAQ 8 条，FAQPage 8 条，逐字一致 |
| 绝对 URL | 仅占位 \`https://[DOMAIN]\` |
| Examples | 未放示例图，未把现成图片写成生成结果 |
| 同意控件 | 必需、默认不勾选；文案为 04 建议原文 |
| 法律页正文 | 未改写 \`compliance/\` 文件 |
| 上游文件 | 05 开始前记录 sha256，写完后校验：\`copy/\` 以外的项目文件未变化 |
| C_WATCH / NO_CLEAN_NEW_WORD_TODAY | 四个文案文件均保留 |

## 4. 竞品文案雷同检查

- 对照已保存的竞品 title / H1（调研证据 HTML）：竞品多用 “Free … Online”、“No Sign Up”、“Virtual Try On”、“Try On Any Outfit Instantly”、“See the outfit before you wear it”、“Upload your photo and an outfit to see how they look together.” 等句式。
- 本站 Title “AI Clothes Swap: Swap the Outfit in a Photo”、Subhead “Upload a photo of a person and a photo of an outfit. Get one AI-generated image of that person wearing that outfit.” 未照抄上述句式，且不含 Free / Virtual Try On。
- 未读取 \`/workspace/ai-clothes-swap-new\`。

## 5. 遗留

- 同意原文中的 “face-swapping” 来自 04 建议。若中控希望页面完全不出现该词形，需由 04 决定替换，05 不擅自改合规原文。
- 18+ 门槛是 04 建议，仍待确认；若改动，首屏小字、同意旁短提示、页脚需同步调整。

[NEEDS_REVIEW]
