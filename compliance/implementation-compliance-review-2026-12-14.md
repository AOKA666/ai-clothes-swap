# 实现后合规复核 — ai clothes swap（04 compliance · 实现复核）

- 复核时间：2026-12-14 21:12–21:20 Asia/Shanghai
- 复核人：合规法务
- 项目：/workspace/ai-clothes-swap-pipeline
- 本地服务：http://127.0.0.1:8787（只读访问）
- 实现 commit：0250628；交接 commit：65b1cd2e57965195f14d934e92482600bd5a2d32（复核时 HEAD）
- 性质：产品披露核查，**不是律师定论，不是 Compliance GO，不是上线批准**。
- 研究结论保持 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**（research/midctrl-review.md:14-16）。
- 未修改代码；未部署、推送或公开发布；未改 Drape（/workspace/drape-continue/repo 仍为 b569f40）；未读取或沿用上一版 OutfitShift（/workspace/ai-clothes-swap-new）。

证据目录：compliance/evidence/implementation-review/
- routes.txt：路由 HTTP 状态与 x-robots-tag
- api-consent-checks.txt：POST /api/swap 同意校验实测
- job-read.txt：任务读取与结果读取
- browser-checks.json：无头 Chrome 实测同意框、网络请求、存储、Cookie、本地事件
- test-image-note.txt：测试图说明（自生成 8×8 灰色 PNG，不是真人照片）

## 结论摘要
- 10 项核对均未发现必须现在返修的实现冲突。
- 存储/供应商披露：草案与首页写的是上线后的处理方式；本地实现尚未接入存储和生成供应商，且处理得比披露更少（不落盘、不外发）。法律页仍标 DRAFT。**记为上线前对齐，不是当前返修。**
- 仍有上线前待确认项（见“上线前待确认项”）。因此本复核不是 Compliance GO。
- 末行状态：[NEEDS_REVIEW]

## 逐项核对

### 1. 同意确认默认不勾选，服务端拒绝未同意请求 — 通过
- 前端标记：frontend/public/index.html:134 为 `<input type="checkbox" id="consent" name="consent" aria-required="true">`，没有 checked 属性。frontend/public/app.js:478 `consent.checked = false`。app.js:206 只有两张图都选且已勾选时按钮才可用；app.js:408 未勾选时 submit 直接返回。
- 浏览器实测（browser-checks.json）：
  - 初始：consentChecked=false，consentHasCheckedAttr=false，submitDisabled=true。
  - 上传两张 PNG 后：consentChecked=false，submitDisabled=true，状态文案 “Check the confirmation box to continue.”。
  - 未勾选时触发提交：POST 次数 0 → 0。
  - 勾选后 submitDisabled=false；提交后进入 service_unavailable，无结果图。
  - 刷新后 consentChecked=false。
- 服务端：backend/src/index.js:122-125，consent 必须是字符串 “true”（忽略大小写和首尾空格），否则返回 consent_required；HTTP 表 index.js:32 为 403。
- 实测（api-consent-checks.txt，2026-12-14 21:13 Asia/Shanghai）：

| 请求 | 状态 | error_code |
|---|---|---|
| 无 consent 字段，两张合法 PNG | 403 | consent_required |
| consent=false | 403 | consent_required |
| consent=on（复选框默认值） | 403 | consent_required |
| consent=1 | 403 | consent_required |
| consent 为空串 | 403 | consent_required |
| consent=false 且无图片（先查同意） | 403 | consent_required |
| consent=true，两张合法 PNG | 503 | generation_not_configured（无 result_url） |
| consent=true，非图片 | 415 | unsupported_format |
| consent=true，缺服装图 | 400 | missing_outfit_image |

### 2. 18+ 与仅换衣服声明 — 通过，无冲突
- 首页首屏：index.html:110 “Changes clothing only. For adults 18+.”，与 copy/seo-copy-freeze.md:60 一致。
- 同意文案：index.html:135，包含“本人或已获许可的成年人、均 18 或以上、不做性化/非自愿/换脸用途、图片发送给第三方 AI 生成供应商”，与 compliance/claims-restrictions.md:39 和 copy/seo-copy-freeze.md:68 一致；短提示 index.html:136 与 claims-restrictions.md:42 一致。
- 其他：index.html:170 “The tool changes clothing only…face and identity are not changed.”；index.html:177-179 禁止未成年人、裸露/性化图片；页脚 index.html:206 “Adults 18+ only. Changes clothing only.”（与 copy/seo-copy-freeze.md:122 一致）。
- Terms：terms.html:38 “does not offer face swapping, video generation, or adult content features.”；terms.html:40 须满 18 岁；terms.html:45-47、67-80 为 Acceptable Use（锚点 #acceptable-use）。
- 禁用词扫描：命中 nude / lingerie / bikini / undress 仅出现在禁止性描述中（index.html:179、terms.html:47、terms.html:77）；“endorsed” 出现在 “not affiliated with or endorsed”（terms.html:58）；“free” 为 “error-free”（terms.html:62）。均为否定或禁止语境，不算违规。

### 3. 法律页仍为草案和占位 — 通过（仍不可发布）
- privacy.html:34、terms.html:34、terms.html:70 均有 “DRAFT for product disclosure review. Not legal advice. Not a compliance approval. Placeholders in [square brackets] must be resolved before publication.”
- /privacy 占位：产品名 [to be confirmed]、[Retention period to be confirmed…]、[Provider and its retention terms…]、[Log retention period to be confirmed.]、分析工具 [to be confirmed…]、[To be confirmed with engineering.]、联系方式占位、[PRODUCT_NAME]。
- /terms 占位：[Usage limits to be confirmed.]、联系方式占位、[PRODUCT_NAME]。
- 内容一致性：/privacy、/terms、/ 的响应体与 frontend/public 源文件逐字节一致。/privacy 与 compliance/privacy.md 逐条比对一致（§3 有序列表 5 条完全相同）；/terms 与 compliance/terms.md、compliance/acceptable-use.md 逐条一致。
- 首页 DRAFT 标记：首页本身无 DRAFT 字样，但属本地未部署实现，且首页保留 [PRODUCT_NAME]。

### 4. 公开联系方式邮箱 — 通过
- 对 frontend/public、backend/src、backend/wrangler.toml、compliance、copy、contracts 搜索邮箱格式：无匹配。服务端返回的 /、/privacy、/terms 页面中也没有邮箱。无 mailto:。
- 联系方式仍是占位：“[the Site's own hello@ address at its domain — to be published once the domain is confirmed]”（privacy.html:59、terms.html:66、terms.html:86）。未编邮箱。
- 仓库 research/evidence/domain-age/rdap/ 下有第三方域名的 RDAP 注册邮箱，属调研原始证据，不是公开页面或站点源码，不在公开范围。

### 5. 公司法定名称与具名管辖法律 — 通过
- 公开页与法律页搜索 Inc. / LLC / Ltd / GmbH / Corp. / governing law / jurisdiction / laws of / courts of / arbitration / venue 及常见地名：无公司名，无具名法律或法院。
- terms.html:52、terms.html:62 只写泛称 “applicable law”。

### 6. 支付关闭 — 通过
- backend/wrangler.toml:14 `PAYMENTS_ENABLED = "false"`；backend/checks/dry-run-build.log 显示绑定只有 ASSETS 和 PAYMENTS_ENABLED ("false")。
- /checkout、/payment、/pricing 均 404（routes.txt）。
- 页面无结账、购买、升级、订阅入口。首页唯一 “buy” 为 index.html:168 “not a recommendation to buy”。
- privacy.html:37、terms.html:53-54 写明支付关闭、不收集支付信息。

### 7. 埋点只在浏览器本地 — 通过
- frontend/public/app.js:81-88：track() 只写入 `window.__acsEvents` 并派发页面内 CustomEvent，没有网络发送。
- app.js 的 fetch 只有同源 /api/swap、/api/swap/:job_id、/api/results/、/api/health（app.js:372、386、420、465、473）。app.js:385 只接受同源 /api/results/ 路径。
- 无 localStorage / sessionStorage / document.cookie / indexedDB / sendBeacon / XMLHttpRequest；无第三方脚本或 CDN。脚本只有 JSON-LD 和 /app.js（index.html:11、208；privacy.html:11；terms.html:11）。字体为本站自托管（tokens.css:2-5）。
- 浏览器实测（browser-checks.json）：请求主机只有 http://127.0.0.1:8787 和 blob:（本地预览）；localStorage、sessionStorage 为空；document.cookie 为空；cookies 为空；无 Set-Cookie 响应；IndexedDB 为空；Service Worker 0 个。事件记录在 window.__acsEvents（upload_person、upload_outfit、swap_click、swap_error、service_unavailable_shown），刷新后为空。

### 8. 存储披露与实现 — 上线前对齐，不是当前返修
实现核对：
- backend/src/index.js:44-47：任务元数据 `jobs = new Map()`、结果 `results = new Map()`，均为 Worker 内存；注释写明上传图片字节不存储。
- index.js:103-107：recordJob 只写元数据，超过 1000 条淘汰最旧。
- index.js:146-152：生成未配置时记录 status unavailable，result_url 为 null，返回 503。
- index.js:78-84：没有供应商适配器（adapterAvailable=false），generationConfigured 恒为 false。GET /api/health 返回 {"generation_configured":false}。
- 出站请求：index.js 中 fetch 仅有 env.ASSETS.fetch（静态资源，index.js:186、200、209）。没有向第三方发送图片。
- 绑定：backend/wrangler.toml 只有 ASSETS 与 PAYMENTS_ENABLED；dry-run 绑定列表同上。backend/migrations/ 为空。
- 本地运行状态：backend/.wrangler/state/v3 下 d1、r2、kv 的 metadata.sqlite 只有 _cf_ALARM=0，没有数据表；目录时间为 21:01，早于本次测试。observability 日志只记录 “METHOD URL”，最近 400 条中没有图片内容、person_image 或 consent 字段。
- 行为实测：consent=true 后返回 503，无 result_url；随后 GET /api/swap/:job_id 返回 status unavailable、result_url null；GET /api/results/abc 为 404（job-read.txt）。

披露内容：
- compliance/privacy.md:36-37、43-46 与 privacy.html:43、46：图片发送到服务器，服务器发送给第三方生成供应商，结果临时存储，处理后删除；保留时长待确认。
- privacy.md:56 / privacy.html:49：托管方 Cloudflare “temporarily stores images and results”，状态 “Planned platform”。
- 首页 index.html:74、135、180、192：图片发送给第三方生成供应商，仅保留处理所需时间后删除。

判断：
- 草案描述的是计划上线时的处理方式，privacy.md:5 标明 DRAFT，未作为正式政策发布；站点未部署。
- 实现尚未接入 R2/D1/KV 或生成供应商，实际处理比披露更少：不落盘、不外发。没有出现“实现落盘或外发、草案却说没有”的反向冲突。
- 首页的第三方发送与保留说法描述的是生成功能可用后的行为；当前提交只会得到“暂时不可用”，不会产生结果。
- 因此**不构成当前需要返修的披露冲突，列为上线前对齐项**。
- 上线前必须对齐：接入存储、供应商后，按实际存储位置、保留时长、到期清理和供应商名称/类别更新 Privacy §3–§5 与首页相关文案；若届时实现与文案不一致，应返修。
- 附带观察：Privacy §2 写同意确认用于 “record that the required confirmation was given”；当前只在内存任务元数据中记录 consent: true（index.js:149），未同意的请求在建任务前即被拒绝。是否需要持久记录 [待确认，上线前]。

### 9. 研究结论 — 保持
- research/midctrl-review.md:14-16、compliance/claims-restrictions.md:3、compliance/legal-route-contract.md:3 均为 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。公开页面没有把该词写成新风口或 BUILD_NOW。

### 10. footer / legal route — 通过
routes.txt（2026-12-14 21:12 Asia/Shanghai）：

| 路由 | 状态 | 对照 legal-route-contract.md |
|---|---|---|
| / | 200 | — |
| /privacy | 200 | 必须 200（§2） |
| /terms | 200 | 必须 200（§2） |
| /cookies | 404，noindex | 当前不需要独立页，404 可接受（§2） |
| /refund | 404，noindex | 同上 |
| /contact | 404，noindex | 同上 |
| /acceptable-use | 404 | 合同为 Terms 内锚点；index.html:181 链接 /terms#acceptable-use，terms.html:67 有该锚点 |
| /checkout、/payment、/face-swap | 404 | 禁止路由（§3） |

- 页脚只有 Privacy、Terms（index.html:205、privacy.html:71、terms.html:93、404.html:25），没有指向 404 的链接。
- /index.html、/privacy.html、/terms.html 也返回 200 且无 noindex，与中控 07/08 复核残差第 5 条一致，交 10 SEO 判断，本复核不作合规返修。

## 风险分级

### P0（当前必须返修）
- 无。

### P0（上线前阻断，非当前实现返修）
- 生成功能公开前：Privacy 须写明实际供应商或供应商类别及其数据条款；保留时长须确定并写入；到期清理须实现并可验证。
- 域名未定：无公开联系邮箱，举报/删除通道不可达。
- 法律页仍是 DRAFT 且含占位，不能作为正式内容上线。
- 内容审核：content_rejected 只定义了消息和状态码（index.js:22、37），没有任何分支返回它。未成年人、裸露/性化内容的拒绝能力尚未实现，取决于供应商能力 [待确认]。

### P1（上线前对齐）
- 存储/供应商披露与实际上线实现一致性（第 8 项）。
- 同意记录是否持久化（Privacy §2）。
- 浏览器 Cookie / localStorage 实测目前为空，与 Privacy §6 一致；若以后加入分析或额度标识，须先更新披露。
- 举报/删除请求联系方式在域名确定后可达。

### P2
- 法律页 Last updated 在定稿时更新。
- /privacy.html、/terms.html 别名的索引处理交 10 SEO。

## 上线前待确认项
- 域名与该站 hello@域名 联系邮箱。
- 保留时长、日志保留期、到期清理实现。
- 生成供应商及其保留条款；内容审核实现方式。
- 分析工具是否启用。
- 额度与大小上限（当前均为 pending，页面未显示数值）。
- 产品名 [PRODUCT_NAME]。
- 18+ 作为站点规则仍是 04 建议口径，待确认。

## 质量门槛自检（skill）
- 法律页与实际数据收集一致：本地实现未落盘、未外发，披露为计划口径并标草案；上线前须再对齐。
- 第三方服务全部披露：托管方已写；生成供应商未选定，已标待确认；无分析供应商。
- 高风险素材/IP：无示例图；Terms §9 有品牌不关联声明。
- footer/legal route 不会 404：页脚 Privacy、Terms 均 200。
- 本次不给出 Compliance GO。

## 改动范围
- 只在 compliance/ 下新增：本复核文件、implementation-compliance-handoff-zh.md、compliance/evidence/implementation-review/ 证据。
- 未改 frontend、backend、copy、contracts、stage-status.md 或其他目录。复核期间工作树中已有他人改动：stage-status.md（已修改）、frontend/midctrl-review-07-08.md、pm-gate/（未跟踪），均非本次产生。
- 临时脚本放在 /tmp，未写入项目其他目录。

[NEEDS_REVIEW]
