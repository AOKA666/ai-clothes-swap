# PRD v1（草案）— ai clothes swap 工具站

## 1. 基本信息

- 项目：`ai-clothes-swap-pipeline`
- 域名/候选域名：未提供。全文只用相对路径；不编域名，不编 hello@ 邮箱。
- 主词：`ai clothes swap`
- 目标市场：默认 US / English，**[待确认]**（live SERP host 为 www.google.com.hk，页脚 “Unknown - Can't determine location - Update location”）
- 当前阶段：02-product（02 PRD）
- 执行方：调研与产品
- 日期：2026-12-14 Asia/Shanghai
- 文档性质：**Lock 指定继续的执行草案，不是需求闸通过，不是 PRD Gate 通过。**
- 状态：**[NEEDS_REVIEW]**

### 1.1 上游调研结论（必须原样保留）

- 主词 `ai clothes swap` 机会分级：**C_WATCH**。
- 当天结论：**NO_CLEAN_NEW_WORD_TODAY**（0 个 A_NOW / B_QUEUE / BUILD_NOW）。
- 中控复核（research/midctrl-review.md）：接受为调研记录，不是 BUILD_NOW，也不是需求闸通过。Lock 于 2026-12-14 19:55 Asia/Shanghai 说「你给我按照流水线再来一版」，因此继续写 PRD 草案。
- 搜索量、KD、CPC、流量：**未收集**（missing_keyword_tool_access）。本 PRD 不写、不推算任何此类数字。
- 美国站 Trends 相对参照：12 个月 G1 印刷 Average 主词 2 vs gpts 51；5 年序列自 2022-06-26 起已有零星非零周，不是干净新词。这些是相对兴趣，不是搜索量。

### 1.2 不沿用的材料

- 上一版 `/workspace/ai-clothes-swap-new` 是一口气做的草稿，未当作已过闸。本次**没有打开**，也没有沿用它的产品名、页面结构或定价。
- 现有 Drape（https://drape-ai-clothes-swap.yanweijie2781.workers.dev/）只作参考，未修改。Drape 未出现在本次主词 SERP 或三个对照 SERP。本 PRD 只把它当作“人物照片 + 一件衣服 → 换装结果”的形态参考之一。
- 产品名 / 品牌名：**未定 [待确认]**。本草案暂以描述性称呼“AI Clothes Swap 工具站”指代，不构成命名决定。

## 2. 上游输入

- 输入文件：
  - `/workspace/ai-clothes-swap-pipeline/project-control.md`
  - `research/midctrl-review.md`、`research/research-handoff-zh.md`、`research/opportunity-report.md`、`research/serp-competitor-summary.md`、`research/watch-and-skip-pool.md`
  - 细节参考（只读）：`research/evidence/competitors/competitor-notes.md`、`research/evidence/trends-serp/serp-trends-notes.md`、`research/evidence/parent-visual-check.md`
- 关键假设：
  - 搜索意图为工具意图：主词 Top 10 全部是工具站（AI 换装工具 6，混合 4），有图片包，未见广告、AI Overview、精选摘要、PAA。
  - 竞品最低能力：上传人物图 + 上传服装图，生成一张换装后的照片。
  - 技术栈 Cloudflare-first。
- 缺失信息：
  - 搜索量 / KD / CPC / 流量：未收集。
  - SERP 地理是否为美国：未确认。
  - 域名：未提供。
  - 生成接口密钥：未为本站配置；阻断真实换装结果，不阻断本草案。
  - EasyFaceSwap 官方能力（403）、A2E SERP 路径（404）不完整。

## 3. 本阶段结论

- 结论一句话：在保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY** 的前提下，按 Lock 指定为 `ai clothes swap` 写一份**工具站 PRD 草案**：首页即工具，双图上传（人物图 + 服装图）生成一张换装照片，MVP 覆盖竞品最低能力，其余做窄。
- 证据：主词 SERP 工具意图 10/10；已打开的照片类竞品（bitStudio、Magic Hour、AIClothSwap、Mage、Looksy、EzEditor、Higgsfield）均为人物图 + 服装图输入；Viggle 为视频换装例外。
- 风险：需求证据不足（C_WATCH）；肖像/同意/成人向/未成年人照片风险交 04；生成密钥缺失导致真实结果无法验收；域名缺失阻断上线与绝对 canonical。

## 4. 机会与竞品最低能力

| 项 | 内容 | 依据 |
|---|---|---|
| 关键词 | `ai clothes swap`（C_WATCH） | opportunity-report.md |
| 搜索意图 | 工具意图：找一个在线 AI 换装工具 | serp-competitor-summary.md |
| SERP 缝隙 | 近三年新注册 6/10，工具站 10/10，按站点进入性可观察；差异化不必很强，但不能代替需求闸 | serp-competitor-summary.md |
| 竞品最低能力 | 上传人物图 + 上传服装图 → 生成一张换装照片 | competitor-notes.md |
| 常见附加项（非最低） | 可选文字描述、预设服装、上装/下装/全身、分辨率、多模型 | competitor-notes.md |
| 竞品免费方式（仅能力参考） | 每天 3–5 次、一次带水印试用、或注册积分；**不作为本站定价依据** | serp-competitor-summary.md |
| 相关搜索（非搜索量） | AI clothes changer online free；Ai clothes swap free；Ai clothes swap online；Ai clothes changer no sign up 等 | serp-trends-notes.md |

### 4.1 关键词边界（不并量）

- 本词主词只有 `ai clothes swap`。
- 观察池变体 `clothes swap ai`、`ai outfit swap`（本轮对照 SERP 与主词同一组站点）、`ai clothes changer`（未单独实拍 SERP）、`ai clothing swap`：只在边界中标明为观察、非主词、不并量；**不扩成独立落地页**。首页可作为同义表达自然出现，但不作为页面主词、不单独建页。
- 不并入本词需求或页面主词：`virtual try on`（SERP 为购物/电商试穿，含 Amazon 与 Google Shopping Help）、`clothes swap`（可能包含线下衣物互换）、`ai face swap` / `face swap`（换脸，不是换装）。

## 5. ICP

至少 3 类，按“痛点、可触达、转化明确度”排序。转化明确度整体 [待确认]，因为搜索量、CPC 未收集。

| ICP | 描述 | 痛点 | 可触达方式 | 转化明确度 |
|---|---|---|---|---|
| **ICP-1（主）个人尝鲜用户** | 想看自己（或自己的照片）穿上另一件衣服后的样子，手里有人物照片和衣服照片 | 不想买或借衣服就能先看效果；想要直接在浏览器里上传两张图就出结果 | 搜索 `ai clothes swap` 进入首页工具 | [待确认] |
| ICP-2 内容创作者 / 社媒用户 | 为帖子、头像、造型灵感批量尝试不同穿搭 | 需要快速出图、可下载 | 搜索工具词；社媒分享链接 | [待确认] |
| ICP-3 个人卖家 / 小型服装店主 | 想把自己的服装图放到模特或人物照上做展示图 | 拍摄成本高 | 搜索工具词；相邻词可能更偏 virtual try on，不并量 | [待确认]，且有滑向电商试穿的风险，首版不专门服务 |

- 主 ICP 选择理由：ICP-1 与主词 SERP 的工具意图最直接对应（上传两张照片、出一张图），任务最短、可在首页一次完成。付费意愿没有证据，标 [待确认]。

## 6. 定位与边界

- 一句话定位：**给想先看“换上这件衣服是什么样”的个人用户，一个在浏览器里上传人物照片和服装照片、生成一张换装照片的 AI Clothes Swap 在线工具。**（英文意图方向，非文案冻结：*Upload your photo and an outfit photo, get one AI clothes swap result.*）
- 替代方案：SERP 前排的同类 AI 换装工具（bitStudio、Magic Hour、AIClothSwap 等）；修图软件手工处理；直接购买试穿。
- 差异化（草案，证据有限）：首页即工具、双图输入路径清晰、如实展示生成状态与失败原因、不夸大免费与效果。调研指出“差异化不必很强”，因此不承诺独特优势。
- 不定位为：virtual try on 电商试穿平台、换脸工具、视频换装工具。

## 7. 站点类型

- 类型：**工具站（单工具）**。
- 交互基线：首页首屏即工具；两个上传区 → 生成按钮 → 结果区（原图/结果对照）→ 下载；全过程有明确的空态、上传中、可生成、生成中、成功、失败、服务不可用状态。
- 不做目录、地图、数据站或博客集群。

## 8. 首页 IA

首页 `/` 是唯一的主工具页和主 SEO 页，页面主词 `ai clothes swap`。

1. **Header**：站点名占位（品牌未定）、锚点导航（How it works / Examples / FAQ）、法律页脚入口。
2. **Hero + 工具区（首屏）**：
   - H1（英文意图方向，非冻结）：包含 `AI Clothes Swap`。
   - 一句话说明：上传人物照片 + 服装照片，生成一张换装照片。
   - 工具：
     - 上传区 A：**Your photo**（人物图，建议正面、躯干可见）
     - 上传区 B：**Outfit image**（服装图，平铺或上身图）
     - 上传同意/须知控件占位（文案与是否必需由 04 合规决定）
     - 主按钮：**Swap clothes**（意图方向）
     - 结果区：原人物图与结果对照、下载按钮、再试一次 / 换一件衣服
   - 状态：见第 11 节交互状态。
3. **How it works**：三步——上传人物照片 → 上传服装照片 → 生成并下载。
4. **Examples**：前后对照示例。素材来源必须合规并标明是示例；生成密钥可用前不得把示例冒充为实时生成结果。
5. **Photo tips**：什么样的照片效果更好（清晰、正面、服装可见）；预期限制（非尺码/合身判断）。
6. **FAQ**：是否需要注册、支持格式、图片如何处理、失败怎么办、联系方式（域名确定后只用该站 hello@域名）。具体答案由 05 文案 + 04 合规确定。
7. **Footer**：Privacy、Terms，以及 Cookie / Refund 预留入口（是否需要由 04/03 决定）、联系方式占位。

## 9. 页面矩阵与 Route Contract

详见 `page-matrix.md` 与 `route-contract.md`。摘要：

| URL（相对路径） | index | 页面主词 | 用户任务 |
|---|---|---|---|
| `/` | index | ai clothes swap | 上传人物图 + 服装图，生成并下载一张换装照片 |
| `/privacy` | index（可由 04 调整） | 无 | 了解图片与数据处理 |
| `/terms` | index（可由 04 调整） | 无 | 了解使用条款 |
| `/cookies` | noindex（预留，是否需要由 04 决定） | 无 | 了解 Cookie |
| `/refund` | noindex（预留，是否需要由 03/04 决定；支付保持关闭） | 无 | 了解退款规则 |
| `/contact` | noindex（可选预留） | 无 | 找到联系方式 |
| 404 | noindex | 无 | 回到工具 |

- API 路由（不索引）：`POST /api/swap`、`GET /api/results/:id`（草案命名，工程可调整但须回写 Route Contract）。
- `/sitemap.xml`、`/robots.txt` 必须存在。
- 不为观察池变体或 `virtual try on`、`clothes swap`、face swap 建落地页。

## 10. MVP / NOT-DO

### 10.1 MVP（必须有）

1. 上传人物图（JPG/PNG/WebP；大小与尺寸上限 [待确认]，由工程与合规定）。
2. 上传服装图（同格式）。
3. 两张图都就绪后才能点击生成；缺一张时按钮禁用并提示缺哪张。
4. 调用生成接口，生成**一张**换装照片（人物保持不变、服装替换为服装图中的衣服）。
5. 结果展示（原图 / 结果对照）与下载。
6. 错误处理：格式不支持、文件过大、生成失败、超时、额度用尽（额度规则由 03 定）、服务未配置。
7. 生成接口不可用（密钥未配置）时显示明确的“服务暂不可用”状态，**不得用现成图片或示例冒充生成结果**。
8. 移动端可用：两个上传区、按钮、结果在手机宽度可操作。
9. 法律路由 `/privacy`、`/terms` 可访问，不 404。
10. 基础 SEO：title、meta description、H1、canonical（相对/待域名）、sitemap、robots、基础 schema。

### 10.2 MVP 之后可考虑（非首版）

- 可选文字描述、预设服装、上装/下装/全身选择、分辨率选择（竞品常见附加项）。
- 历史记录、账号体系。

### 10.3 NOT-DO（首版不做）

- 不做换脸（face swap / ai face swap）功能或页面。
- 不做 `virtual try on` 电商试穿、商品目录、尺码/合身判断、购物链接。
- 不做线下/二手 `clothes swap`（衣物互换）内容。
- 不做视频换装。
- 不做成人向、脱衣、内衣类功能或页面。
- 不做观察池变体的独立落地页集群、多语言、博客集群。
- 不做支付（支付保持关闭，除非 Lock 另行授权）；本 PRD 不写套餐价格。
- 不在生成失败或未配置时伪造成功结果。
- 不使用未经授权的他人照片、明星照片或竞品素材。
- 不部署、不推送、不公开发布（本阶段）。

## 11. 交互需求清单

| 状态 | 触发 | 界面要求 |
|---|---|---|
| empty | 首次进入 | 两个上传区空态，生成按钮禁用 |
| person_uploaded / outfit_uploaded | 只上传一张 | 显示已上传缩略图，提示还需另一张 |
| ready | 两张都上传且通过校验 | 生成按钮可用 |
| uploading / validating | 选择文件后 | 本地预览；格式/大小错误就地提示 |
| generating | 点击生成 | 进度提示，按钮禁用防重复提交 |
| success | 返回结果 | 对照展示、下载、再试一次 |
| error_input | 格式/大小/内容不支持 | 可读错误 + 重新上传 |
| error_generation | 接口失败/超时 | 可读错误 + 重试；不扣额度的规则由 03 定 |
| quota_reached | 达到免费/额度上限 | 说明原因；升级入口是否出现由 03 定，支付关闭时不出现结账 |
| service_unavailable | 生成密钥未配置或上游不可用 | 明确提示暂不可用；示例仍可浏览，但不冒充结果 |
| consent_required | 合规要求同意时 | 未勾选不能生成（是否需要由 04 定） |

- 可访问性：上传区可用键盘触发；状态变化有文字提示，不只靠颜色。
- 埋点（事件名草案）：`upload_person`、`upload_outfit`、`swap_click`、`swap_success`、`swap_error`、`download_click`。分析工具选择 [待确认]。

## 12. Data Contract（摘要）

详见 `data-contract.md`。要点：

- 输入：`person_image`（文件）、`outfit_image`（文件）、`consent`（布尔，是否必需由 04 定）。
- 输出：`job_id`、`status`（queued / processing / succeeded / failed / unavailable）、`result_url`、`error_code`。
- 存储：上传与结果默认 Cloudflare R2 临时对象；保留时长 [待确认]，由 04 合规决定。
- 计数/额度：如需按访客或账号计数，默认 Cloudflare D1 或 KV；额度规则由 03 定。
- 密钥：只写变量名，例如 `IMAGE_GEN_API_KEY`（具体变量名由工程确定）；未为本站配置。供应商选择 [待确认]。
- 日志：不记录图片内容；是否记录 IP 哈希等由 04 定。

## 13. 素材清单（摘要）

详见 `asset-inventory.md`。要点：示例前后对照图（需自有或授权素材）、上传区图标、favicon / OG 图、状态插图。不得使用竞品或 Drape 的图片。

## 14. visual_style_brief

详见 `visual-style-brief.md`。方向：工具优先、图片为主角、干净中性、前后对照清晰；不走成人向或电商货架风格。不是设计真源。

## 15. P0 真实用户任务与 competitive minimum

### 15.1 Competitive minimum

用户能上传人物图和服装图，并得到一张由生成接口真实产出的换装照片，且可下载。与已打开的照片类竞品最低能力对齐。

### 15.2 P0 真实用户任务

| 编号 | 任务 | 通过标准 |
|---|---|---|
| T1 | 从搜索进入首页，不看说明就能找到两个上传区 | 首屏可见 Your photo 与 Outfit image 两个上传区 |
| T2 | 上传人物图和服装图，点击生成，得到一张换装照片 | 结果为真实生成图；人物基本保持，服装替换；可下载 |
| T3 | 只上传一张就尝试生成 | 按钮禁用或提示缺少另一张，不发起请求 |
| T4 | 上传不支持的格式或过大文件 | 就地可读错误，可重新上传 |
| T5 | 生成失败或服务未配置 | 显示失败/暂不可用，不出现伪造结果 |
| T6 | 在手机上完成 T2 | 移动宽度下可上传、生成、查看、下载 |
| T7 | 查找隐私与条款 | `/privacy`、`/terms` 可访问，无 404 |
| T8 | 下载结果 | 下载文件为结果图，文件可打开 |

- T2、T6 的真实生成依赖 `IMAGE_GEN_API_KEY` 配置；未配置前只能验证到“服务暂不可用”状态，不能判定 competitive minimum 通过。

## 16. Owner Review 入口

- 本阶段产物目录：`/workspace/ai-clothes-swap-pipeline/prd/`
- Owner Review 对象：Lock。由中控复核本草稿后再决定是否提交 Lock；本阶段不向 Lock 或中控发消息。
- 需要 Owner 决定的事项：域名；目标市场是否保持 US / English；产品名；是否在需求仍为 C_WATCH 时继续投入下游；生成接口供应商与密钥配置；支付是否保持关闭。
- 预览/线上 URL：尚无，本阶段不部署。

## 17. 风险（交下游，不下法律结论）

- P0：C_WATCH / NO_CLEAN_NEW_WORD_TODAY 被误写成 BUILD_NOW 或新风口；编造搜索量；把 `virtual try on`、`clothes swap`、face swap 并入本词。
- P0（实现验收）：生成接口密钥未配置，阻断真实换装结果。
- P1（交 04 合规）：上传真人照片涉及肖像与同意；主词及对照相关搜索出现偏成人变体；AIClothSwap 页脚有成人向相关工具链接且写 Adults only (18+)；可能有人上传未成年人照片；图片上传到第三方生成供应商的数据处理与保留。
- P1：域名未提供，阻断上线、绝对 canonical 与公开联系邮箱。
- P2：SERP 地理未确认美国；ICP-3 可能把产品带向电商试穿；竞品部分信息缺失（EasyFaceSwap 403、A2E 404）。

## 18. 交付物

- `prd-v1.md`（本文件）
- `page-matrix.md`（SEO 页面矩阵）
- `route-contract.md`（Route Contract）
- `data-contract.md`（Data Contract 与交互/接口需求）
- `asset-inventory.md`（素材清单）
- `visual-style-brief.md`（visual_style_brief）
- `prd-handoff-zh.md`（中文下游交接摘要）

## 19. 验收清单

- [x] 必须有 NOT-DO（第 10.3 节）
- [x] 必须有首页 IA（第 8 节）
- [x] 必须有 SEO 页面矩阵（第 9 节与 `page-matrix.md`）
- [x] 必须有下游交接摘要（第 20 节与 `prd-handoff-zh.md`）
- [x] PRD 是可开发产品定义：MVP、状态、Data Contract、Route Contract、P0 任务齐全
- [x] 每个 indexable 页面有真实价值与用户任务
- [x] 保留 C_WATCH / NO_CLEAN_NEW_WORD_TODAY；未写搜索量数字
- [x] 市场 US / English 标 [待确认]；域名未编
- [ ] PRD / Route Contract Gate：待中控复核，未通过

## 20. 下游交接

- 给下游 Skill：03 pricing（`site-pricing-calibration`）、04 compliance（`student-site-compliance-pipeline`），均须等中控复核本草稿后由中控派出。
- 下游必须读取：本文件、`page-matrix.md`、`route-contract.md`、`data-contract.md`、`prd-handoff-zh.md`，以及 `research/` 交接。
- 下游不能改动：C_WATCH / NO_CLEAN_NEW_WORD_TODAY 结论；关键词边界；`research/`。
- 给 03 定价的输入边界（不含价格方案）：成本与额度取决于生成供应商（未定）；竞品免费额度只作能力参考；支付保持关闭；额度用尽与失败是否扣减需定义。
- 给 04 合规的输入边界：上传图片的同意控件、保留时长、第三方供应商披露、成人向与未成年人照片风险、法律页内容；公开联系只能是域名确定后的该站 hello@域名。
- 给 05 文案：英文意图方向见第 6、8 节；页面主词只是 `ai clothes swap`；不得把观察池或相邻词写成页面主词；文案未冻结。
- 状态：**[NEEDS_REVIEW]**
