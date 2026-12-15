# 实现后合规复核（第二次）— ai clothes swap（04 compliance · 接入换装中转后）

- 复核时间：2026-12-15 10:03–10:15 Asia/Shanghai
- 复核人：合规法务
- 项目：/workspace/ai-clothes-swap-pipeline
- 本地服务：http://127.0.0.1:8787（只读访问；未触发付费生成）
- 版本：HEAD 65b1cd2；backend/src/index.js 与 backend/wrangler.toml 为未提交的工作树改动（sha256 15ec5febe2f749e7d0672aef39f0556e5b3be8c31abcd63837ae2727eeb0690c / 9dfab3fc3037597cc0f124ec8663635ce9b71d886477465581b2109edd09e1cf）。frontend/public 未改动。
- 性质：产品披露核查，**不是律师定论，不是 Compliance GO，不是上线批准**。
- 研究结论保持 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**（research/midctrl-review.md:14-16）。
- 未改代码或法律页源文件；未部署、推送或公开发布；未改 Drape（/workspace/drape-continue/repo 仍为 b569f40）；未沿用 /workspace/ai-clothes-swap-new。报告不含密钥值，密钥只写变量名 IMAGE_GEN_API_KEY。

本次证据目录：compliance/evidence/implementation-review-2026-12-15/
- routes-and-reads.txt：路由状态、/api/health、既有 QA 任务与结果的 GET 读取
- api-consent-checks.txt：POST /api/swap 拒绝路径实测（从未以 consent=true 同时提交两张图）
- storage-and-logs.txt：本地 D1/R2/KV 元数据、observability 日志与 span、wrangler 标准输出日志的图片内容扫描
- 既有生成证据：qa/relay-generation-2026-12-15/（notes.md、generation-log.json、attempt0-local-redirect-error.json、输入图、result.png）

## 结论摘要
- **需要返修隐私披露。** 上传图现在会经第三方中转发给第三方生成服务，但 /privacy 与 compliance/privacy.md 仍写 “Provider not yet selected or configured” 和 “once the provider is selected”。这与实际处理不一致。
- 上次（2026-12-14）把存储/供应商披露差异记为“上线前对齐”的前提是：本地实现不把图片发给第三方。该前提已不成立，此项由“上线前对齐”升级为**当前需要返修**。
- 首页与同意文案已写明图片会发给第三方 AI 生成供应商，与实际方向一致，不构成反向冲突；是否披露“中转”一层 [待确认]。
- 站点运行时不把图片写入磁盘、R2、D1、KV；结果只在 Worker 内存。日志未发现图片内容或密钥。
- 同意、18+ 与仅换衣服、法律页草案、邮箱占位、公司名与管辖、支付关闭、埋点不外发：均维持通过。
- 本站自身的内容审核仍未实现；新增的只是把中转返回的审核类错误码映射为 content_rejected。
- 已在 compliance/privacy-revision-proposal-2026-12-15.md 写 Privacy 修订建议稿。**未落地到 frontend，不是已发布内容。**
- 末行状态：[NEEDS_REVIEW]

## 1. 隐私说明是否和实际处理一致 — 不一致，需要返修

实际处理（代码与证据）：
- backend/src/index.js:80-85：供应商适配器已存在；默认中转地址 https://zapi.deuo.top/v1；主路模型 gpt-6.1-sol，回退模型 gpt-image-2。
- index.js:91-93：只要 IMAGE_GEN_API_KEY 存在即视为已配置。backend/wrangler.toml:16-17 配置 IMAGE_GEN_PROVIDER="responses-relay"、IMAGE_GEN_BASE_URL。
- index.js:166-183、282-283：两张上传图转为 base64 data URL，POST 到 {base}/responses。
- index.js:251-266、296-300：首路没有可用图片且非审核拒绝时，两张图以 multipart 再 POST 到 {base}/images/edits。
- index.js:389-402：同意且两图有效后，在后台调用中转。
- 运行中的打包代码 backend/.wrangler/tmp/dev-QiZgii/index.js:69、144、159、243、308 与源码一致（含中转地址与 redirect:"manual"）。
- observability 出站 span（storage-and-logs.txt）：2026-12-15 01:05:53 POST https://zapi.deuo.top/v1/responses，请求体 2,757,960 字节，HTTP 502；01:06:03 POST https://zapi.deuo.top/v1/images/edits（multipart/form-data），请求体 2,068,883 字节，HTTP 200。两张输入图合计 2,067,635 字节（input-person-look00.jpg 66,359 + input-outfit-blazer.png 2,001,276），与请求体大小相符，说明两张图都随请求发出。
- qa/relay-generation-2026-12-15/notes.md:11-13：回退路径返回图片，结果 200 image/png。

披露现状：
- “会发给第三方”这一点已披露：compliance/privacy.md:13、36；privacy.html:37、43；首页 index.html:74（FAQ JSON-LD）、135（同意文案）、180、192（FAQ）。同意文案写 “I understand my images are sent to a third-party AI generation provider to create the result.”
- “供应商未选定”仍在：
  - compliance/privacy.md:46 与 privacy.html:46：“[Provider and its retention terms to be confirmed once the provider is selected.]”
  - compliance/privacy.md:57 与 privacy.html:49：“Provider not yet selected or configured [to be confirmed]. This policy will name the provider or provider category and link its data terms before the generation feature is made available to the public”。
- 服务端 /privacy、/terms、/ 的响应与 frontend/public 源文件逐字节一致（routes-and-reads.txt 之后核对），所以线上本地页面同样含上述句子。
- 中转：Privacy、首页、Terms 都没有提到图片先经过第三方中转。Terms terms.html:44、56 只写 “service providers” 和 “a third-party AI image generation provider”。
- 保留：privacy.md:44 / privacy.html:46 仍为“仅保留处理与交付所需时间，然后删除”，未写天数，保留期待确认。与 contracts/data-contract.json:43-47 一致。没有编天数。

判断：
- “Provider not yet selected or configured” 在本地实现已接入并实际调用中转后不再属实；“not configured” 与 /api/health 返回 generation_configured true 直接矛盾。
- 第三方发送本身已在 Privacy 和同意文案中说明，所以不是“完全未披露外发”，而是**供应商状态披露过时，且未说明存在中转这一接收方**。
- 法律页仍标 DRAFT（privacy.html:34），站点未部署、未公开。因此这不是已公开发布的违规，但属于本地实现与披露的实际不一致，应在继续推进前返修披露草案，不能再沿用上次“上线前再对齐”的处理。
- 是否在公开文本中点名中转域名、写运营方名称，还是只按类别写“第三方 AI 图像生成中转服务”，由用户/中控决定 [待确认]。中转运营方身份、其背后的上游模型方、保留/日志/训练使用条款均未知 [待确认]。index.js:170 向中转发送 store: false，但这只是请求参数，不能据此认定中转或上游不保留数据。
- 附带：contracts/data-contract.json:16-21 仍写 generation.configured false、provider null、pending。属合同与实现漂移，交中控/工程判断，本次未改。

## 2. 图片是否落盘 — 站点运行时不落盘；结果只在内存

- 代码：backend/src/index.js 没有文件写入、R2 put、D1、KV 调用。任务元数据 jobs = new Map()（index.js:46），结果 results = new Map()（index.js:48）。
- 上传图：index.js:389-391 读入内存，index.js:397-400 交给后台任务；任务结束后不写入任何 Map。注释 index.js:45 写明上传图片字节不存储。
- 结果：index.js:329 把结果字节放入内存 results，超过 50 条淘汰最旧（index.js:330）；index.js:416-426 从内存返回。结果响应 cache-control: no-store。
- 注释过时：index.js:47 仍写 “Results would be stored in R2 once a provider exists…”，与现在内存存储不符，只是注释，不影响行为。
- 绑定：wrangler 启动日志显示绑定只有 ASSETS、PAYMENTS_ENABLED、IMAGE_GEN_PROVIDER、IMAGE_GEN_BASE_URL、IMAGE_GEN_API_KEY（hidden）。无 R2/D1/KV 绑定。
- 本地状态：backend/.wrangler/state/v3 下 d1、r2、kv、cache、flagship 的 metadata.sqlite 只有 _cf_ALARM（0 行），没有数据表（storage-and-logs.txt）。
- 运行时验证：既有 QA 任务 3ec5dbc6… 在 01:06 生成，2026-12-15 10:04 GET /api/results/cd7d6f1acb63479d91e85c60c78eeb05 仍返回 200，sha256 65c4c8e8…ac0e，与 qa result.png 相同（routes-and-reads.txt）。说明同一 Worker 进程内存中一直保留该结果，约 9 小时未清除。
- 保留含义：结果 expires_at 为 null（index.js:329），没有按时间删除的逻辑。内存结果会保留到进程重启、被 50 条上限淘汰或手动处理为止。“处理后删除”目前没有可验证的到期清理。此项上线前须实现并写入保留口径 [待确认]。
- 区分 QA 证据文件：qa/relay-generation-2026-12-15/result.png（sha256 65c4c8e8…ac0e）是测试脚本把结果保存到 QA 目录的留存证据（generation-log.json "saved" 字段），输入图也是 QA 复制件。pm-gate/r2/evidence/api/result-from-api.png（10:04，同 sha256）是另一阶段只读 GET 保存的证据副本。这些都不是站点运行时存储，但属于含真人照片的本地留存副本，是否保留及保留多久 [待确认]。

## 3. 日志是否含图片内容 — 未发现

- 代码中唯一 console 输出：index.js:340-341，注释 “Local diagnostics only: no key, no image bytes.”，只记录 job_id、status、error_code、elapsed_ms、attempts（路径、模型、HTTP 状态、错误码、是否得到图片、耗时）。
- observability 日志（storage-and-logs.txt，1,484 条）：person_image、outfit_image、data:image、PNG/JPEG base64 前缀、b64_json、Bearer、sk- 样式、200 字符以上 base64 均为 0 次。最长消息 454 字符。swap_job_finished 只有 2 条，内容如上。
- observability span（3,163 条）：上述图片与密钥特征均为 0 次。出站 span 只记录目标 URL、content-type、请求体大小和响应状态，不记录请求体。
- wrangler 标准输出 /workspace/acs-relay-work/wrangler.log：同样特征均为 0 次；只有 METHOD URL 状态行和 2 条 swap_job_finished。
- 结论：本地日志和追踪未发现图片内容或密钥。Privacy privacy.html:46 “Technical logs do not contain image content” 与本地观察一致；生产环境日志行为 [待确认]。

## 4. 同意、18+、法律页、邮箱、公司名与管辖、支付、埋点

- 同意默认不勾选：frontend/public/index.html:134 复选框无 checked；app.js:478 加载时设为 false；app.js:408 未勾选不提交。frontend 自上次复核未改动。
- 服务端拒绝未同意：index.js:357-360，非字符串 “true” 即 consent_required，HTTP 403（index.js:33）。实测（api-consent-checks.txt，10:05）：无 consent、false、on、1、空串，均 403 consent_required；consent=true 无图 400；consent=true 仅人物图 400；consent=true 两图但服装图声明 text/plain 或字节非图片，均 415。以上都在调用中转前返回。
- 18+ 与仅换衣服：index.html:110、136、206；privacy.html:55、72；terms.html:38、40、94。与上次一致。
- 法律页仍为草案：privacy.html:34、terms.html:34、terms.html:70 均有 DRAFT 说明和方括号占位。
- 邮箱：frontend/public、backend/src、backend/wrangler.toml、compliance、copy、contracts 中无邮箱格式匹配，无 mailto。联系处仍为占位（privacy.html:59、terms.html:66、86）。
- 公司法定名称与具名管辖法律：公开页无 Inc./LLC/Ltd/GmbH/Corp.、governing law、jurisdiction、laws of、courts of、arbitration、venue；只写泛称 “applicable law”（privacy.html:50、terms.html:50、62、75）。
- 支付关闭：backend/wrangler.toml:14 PAYMENTS_ENABLED = "false"；/checkout、/payment、/pricing 404 且 noindex；terms.html:54 写明支付关闭。
- 埋点不外发：app.js:81 注释说明事件留在浏览器；app.js 的 fetch 只有同源 /api/*；无 sendBeacon、localStorage、sessionStorage、document.cookie、IndexedDB。页面脚本只有 JSON-LD 与本站 /app.js。frontend 未改动，沿用上次浏览器实测结论。
- 路由：/privacy、/terms 200；/cookies、/refund、/contact、/acceptable-use 404 且 noindex（routes-and-reads.txt）。

## 5. 内容审核 — 本站自身审核仍未实现

- index.js:23、38 定义 content_rejected 消息与 422。
- 新增：index.js:154-158 把中转返回的错误码中含 moderation / content_policy / safety / rejected 的情况归为 content_rejected；index.js:293-294 首路被判为审核拒绝时不再走回退。
- 这只是转述中转的错误码，本站没有对未成年人、裸露/性化、未经同意的照片做任何上传前或生成后检查。中转是否实际执行审核、会返回什么错误码，未经测试 [待确认]。本次没有为复核触发任何生成。
- 因此内容审核仍是上线前阻断项。

## 6. 与 2026-12-14 复核相比的变化

| 项目 | 2026-12-14 | 2026-12-15 |
|---|---|---|
| 生成供应商 | 无适配器，generation_configured false，consent=true 返回 503 | 已接入中转，/api/health 返回 generation_configured true，consent=true 返回 202 并后台生成 |
| 图片是否发给第三方 | 否，出站只有 ASSETS | 是，经 https://zapi.deuo.top 的 /responses，失败再 /images/edits |
| 结果存储 | 无结果产生 | 结果在 Worker 内存，约 9 小时后仍可读取，无到期删除 |
| Privacy 供应商状态 | “not yet selected or configured”，与“尚未接入”相符 | 同一句仍在，但已接入并调用，变为不一致 |
| 存储/供应商披露差异处理 | 上线前对齐，不是当前返修 | 前提失效，**需要返修隐私披露** |
| 日志 | 只有 METHOD URL | 新增 swap_job_finished 诊断行；仍无图片内容 |
| 内容审核 | 未实现 | 仍未实现；新增中转审核类错误码映射 |
| 同意、18+、草案、邮箱、公司名、管辖、支付、埋点 | 通过 | 通过，无变化 |

## 需要返修的内容（建议，未落地）
- 返修对象：compliance/privacy.md 与 frontend/public/privacy.html 的 Privacy §4、§5 供应商状态句；并补充中转作为接收方的类别披露。
- 建议稿：compliance/privacy-revision-proposal-2026-12-15.md。删除 “not yet selected or configured” 与 “once the provider is selected”；写明两张图由服务器经第三方中转发给第三方生成服务，首路失败可能再发一次；中转运营方、上游模型方、保留条款均标 [待确认]；结果暂存在服务器内存，清除方式 [待确认]。
- 落地到 frontend 须由前端按中控安排执行；本次未改 frontend。
- 首页与同意文案可不改，因为已说明发给第三方；是否加“中转”由用户/中控决定。

## 风险分级

### P0（当前需要返修）
- Privacy §4、§5 仍写供应商未选定/未配置，与已接入并实际调用第三方中转不一致。

### P0（上线前阻断）
- 中转运营方、上游模型方及其保留/日志/训练条款未确认，公开前须按名称或类别披露。
- 结果在内存中无到期删除；保留时长未定。
- 本站内容审核未实现。
- 域名未定，无本站 hello@ 联系邮箱，举报/删除通道不可达。
- 法律页仍是 DRAFT 且含占位。

### P1
- 是否在公开文本中披露“中转”及是否点名 [待确认]。
- 同意记录是否持久化（Privacy §2）。
- QA 与 PM 目录中的真人照片输入与结果副本的保留安排 [待确认]。
- contracts/data-contract.json 仍写 provider pending，与实现漂移。

### P2
- index.js:47 过时注释（R2）。
- 法律页 Last updated 定稿时更新。

## 质量门槛自检（skill）
- 法律页与实际数据收集一致：未通过。Privacy 供应商状态与实际处理不一致，需返修。
- 第三方服务全部披露：部分通过。第三方生成服务已按类别披露；中转未单独披露；运营方与条款 [待确认]。
- 高风险素材/IP：QA 输入图来自 Drape 公开素材，仅作本地测试证据，未出现在站点页面。
- footer/legal route 不会 404：通过。
- 本次不给出 Compliance GO。

## 改动范围
- 只在 compliance/ 下新增：本文件、implementation-compliance-handoff-2026-12-15-zh.md、privacy-revision-proposal-2026-12-15.md、evidence/implementation-review-2026-12-15/。
- 未改 frontend、backend、contracts、copy、stage-status.md。复核期间其他阶段在 pm-gate/r2/ 写入证据，非本次产生。
- 本次对本地服务只做 GET，以及不会进入生成的拒绝路径 POST。

[NEEDS_REVIEW]
