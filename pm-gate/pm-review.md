# ai clothes swap · 实现后 PM 复核（02 PM 复核）

- 项目：/workspace/ai-clothes-swap-pipeline
- 本地服务：http://127.0.0.1:8787
- 实现 commit：0250628；交接 commit / 当前 HEAD：65b1cd2e57965195f14d934e92482600bd5a2d32
- 复核角色：调研与产品
- 复核时间：2026-12-14 21:12–21:20 Asia/Shanghai
- 性质：只读复核。未改代码、PRD、定价、合规、文案、设计；未部署、推送或公开发布；未派下游。本次只新建 pm-gate/ 目录。
- 方法：curl 只读 GET/POST；本地 headless Chrome（puppeteer-core）走查桌面 1280x900 与手机 390x844；源码与合同阅读。未 mock 任何接口，未模拟结果图。
- 测试素材：本次生成的纯色 PNG（person.png、outfit.png，64x96）与文本文件，不是人物照片，也不是生成结果。

## 0. 结论摘要

- 产品定义、路由、上传与错误态、NOT-DO、支付关闭：本地实现作为草案**符合**，未发现伪造结果、支付入口、face swap / virtual try on 页面、缺上传区、隐私/条款 404、把 pending 数值写成产品承诺等偏离。
- P0：无。P1：无。P2：2 项观察（见第 7 节），均不要求返修。
- competitive minimum（真实换装结果 + 下载）：**不能判定通过**。生成供应商未定，合法提交返回 503 generation_not_configured。按 PRD 第 15 节，未配置前只能验证到“服务暂不可用”。
- 结论：**不是 PM Gate 通过，不是 QA GO，不是上线批准。** 末行状态 [NEEDS_REVIEW]。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。

## 1. MVP 对照（PRD 第 10.1 节）

| # | MVP 要求 | 本次观察 | 判定 |
|---|---|---|---|
| 1 | 上传人物图 JPG/PNG/WebP；大小上限待确认 | 首页有 “01 Your photo” 槽位，accept=image/jpeg,image/png,image/webp；前端按文件头嗅探格式 | 符合 |
| 2 | 上传服装图 | 首页有 “02 Outfit image” 槽位 | 符合 |
| 3 | 两张就绪才能生成；缺一张按钮禁用并提示 | 空态按钮禁用 “Add your photo and an outfit image to continue.”；只传人物图时禁用 “Add an outfit image to continue.”；强制提交 POST 次数 0 | 符合 |
| 4 | 调用生成接口生成一张换装照片 | 接口存在；合法提交返回 503 generation_not_configured，无 result_url | **pending（供应商未定）**，不算偏离 |
| 5 | 结果对照展示与下载 | 前端代码有 success 态对照、Download result、Try another outfit；未能实测 | **未实测（pending）** |
| 6 | 错误处理：格式、过大、失败、超时、额度、未配置 | 格式不支持：前端就地提示并给 “Choose another file”；服务端 text/plain 与伪 PNG 均 415。未配置：503 + 页面服务不可用。过大：产品上限 pending，前端不设产品上限。失败/超时/额度：前端有对应状态与冻结文案，本次未触发（未 mock） | 符合（可验证部分）；其余 pending |
| 7 | 未配置时显示“服务暂不可用”，不得用现成图冒充 | 提交后状态 service_unavailable，文案 “Clothes swap is temporarily unavailable. Please try again later.”，结果框 “No result image”，无下载按钮，resultImgs=0；静态 HTML 无 <img>；首页无 Examples 区块 | 符合 |
| 8 | 移动端可用 | 390x844：页面无横向溢出（scrollWidth=390）；两个上传区主体在首屏内（Your photo 374–524，Outfit image 642–792，视口高 844）；可上传、提交，服务不可用提示被置顶且在视口内 | 符合（到服务不可用为止）；T6 真实生成 pending |
| 9 | /privacy、/terms 可访问 | 均 200，H1 分别为 Privacy Policy、Terms of Service；/terms#acceptable-use 锚点存在 | 符合（内容仍为 DRAFT） |
| 10 | 基础 SEO | 每页 1 个 H1；canonical 相对路径；sitemap 只列 /、/privacy、/terms；robots.txt 存在并 Disallow /api/；首页 JSON-LD WebApplication + FAQPage | 符合（SEO 细节交 10 SEO 复核） |

## 2. NOT-DO 对照（PRD 第 10.3 节）

| NOT-DO | 观察 | 判定 |
|---|---|---|
| 不做 face swap 功能或页面 | /face-swap、/ai-face-swap 404；FAQ 写 “Does the tool change faces? No.”；条款禁止换脸 | 符合 |
| 不做 virtual try on、商品目录、尺码判断、购物链接 | /virtual-try-on 404；Photo tips 写 “does not show sizing or fit” | 符合 |
| 不做线下 clothes swap 内容 | /clothes-swap 404 | 符合 |
| 不做视频换装 | /video 404；条款写不提供视频生成 | 符合 |
| 不做成人向、脱衣、内衣类 | /undress、/adult 404；相关词只出现在条款禁止条款中 | 符合 |
| 不做观察池变体落地页、多语言、博客 | /clothes-swap-ai、/ai-outfit-swap、/ai-clothes-changer、/ai-clothing-swap 均 404 | 符合 |
| 不做支付 | /checkout、/payment、/pricing、/upgrade 均 404；页面无购买/升级控件；wrangler.toml PAYMENTS_ENABLED = "false"；Privacy/Terms 写 “Payments are currently closed” | 符合 |
| 失败或未配置时不伪造成功结果 | 见 MVP 7；后端无供应商适配器，generationConfigured 恒为 false；results 无写入 | 符合 |
| 不使用未授权他人照片、明星、竞品素材 | 静态页面无图片；已选槽位只显示用户本地 blob 预览 | 符合 |
| 不部署、不推送、不公开发布 | 仓库无 remote；本次未执行任何此类操作 | 符合 |

## 3. P0 用户任务 T1–T8 与 competitive minimum（PRD 第 15 节）

| 任务 | 通过标准 | 本次结果 |
|---|---|---|
| T1 首屏找到两个上传区 | 首屏可见 Your photo 与 Outfit image | **通过**：桌面与手机首屏均可见两个上传区（截图 desktop-1-empty、mobile-1-empty；mobile-rects.txt） |
| T2 上传两图，生成一张换装照片并可下载 | 结果为真实生成图 | **未满足 / 不能判定**：合法提交 503 generation_not_configured；页面显示服务不可用，无替代图。依赖供应商与 IMAGE_GEN_API_KEY（只写变量名） |
| T3 只上传一张尝试生成 | 按钮禁用或提示，不发请求 | **通过**：按钮禁用，提示缺另一张，强制提交 POST 次数 0（桌面、手机一致） |
| T4 不支持格式或过大文件 | 就地可读错误，可重新上传 | **格式部分通过**：Outfit 槽位显示 “This file type isn't supported. Choose a JPG, PNG, or WebP image.” 与 “Choose another file”。**过大文件部分 pending**：max_bytes 为 null，前端不设产品上限；后端 100 MiB Content-Length 防护是工程防护，不是产品上限，本次未复现（见第 8 节） |
| T5 生成失败或未配置 | 显示失败/暂不可用，不出现伪造结果 | **通过（未配置分支）**：桌面与手机均显示服务不可用，结果框 “No result image”，无下载按钮。生成失败/超时分支代码存在但未实测（未 mock） |
| T6 手机完成 T2 | 手机宽度可上传、生成、查看、下载 | **部分**：手机可上传、提交，服务不可用提示置顶可见；真实生成与下载 pending |
| T7 查找隐私与条款 | /privacy、/terms 可访问无 404 | **通过**：均 200，页脚链接 Privacy、Terms |
| T8 下载结果 | 下载文件为结果图，可打开 | **未实测（pending）**：无真实结果，不模拟 |

Competitive minimum：用户能上传人物图和服装图，并得到一张由生成接口真实产出的换装照片且可下载。上传部分已满足；真实产出与下载未满足。**不能判定 competitive minimum 通过。** 这是供应商未配置导致的 pending，不是实现偏离，也不要求工程用其他图片补结果。

## 4. 路由对照（contracts/route-contract.json、prd/route-contract.md）

| 路由 | 期望 | 实测 |
|---|---|---|
| / | 200 | 200 |
| /privacy、/privacy/ | 200 | 200、200 |
| /terms、/terms/ | 200 | 200、200；#acceptable-use 存在 |
| /cookies、/refund、/contact | 当前不建，404 | 404，x-robots-tag: noindex |
| /checkout、/payment、/pricing、/upgrade | 404 | 404，noindex |
| /virtual-try-on、/face-swap、/ai-face-swap、/clothes-swap、/clothes-swap-ai、/ai-outfit-swap、/ai-clothes-changer、/ai-clothing-swap、/undress、/adult、/video | 404 | 全部 404，noindex |
| 未知路径 /does-not-exist | 404 + 回首页 | 404，noindex，页面有 “Back to the AI clothes swap tool” |
| /robots.txt、/sitemap.xml | 200 | 200、200 |
| /index.html、/privacy.html、/terms.html | 合同未列 | 200，无 noindex 响应头，canonical 指向不带 .html 路径（P2，交 10 SEO） |

服务端返回的 /、/privacy、/terms HTML 的 sha256 与 frontend/public 文件一致。

## 5. 接口对照（contracts/data-contract.json）

| 请求 | 实测 |
|---|---|
| GET /api/health | 200 {"generation_configured":false}，noindex, nofollow |
| GET /api/swap | 405 method_not_allowed |
| POST /api/swap 无 consent / consent=false | 403 consent_required |
| POST /api/swap consent=true 缺人物图 | 400 missing_person_image |
| POST /api/swap consent=true 缺服装图 | 400 missing_outfit_image |
| POST /api/swap 服装图为 text/plain | 415 unsupported_format |
| POST /api/swap 服装图声明 image/png 实为文本 | 415 unsupported_format |
| POST /api/swap 两张合法 PNG + consent=true | 503 generation_not_configured，status unavailable，有 job_id，无 result_url |
| GET /api/swap/:job_id | 200 status unavailable，result_url null |
| GET /api/results/:job_id | 404 Not found（无结果写入） |
| GET /api/results | 404（无列表） |
| GET /api/swap/nonexistent | 404 |

错误码与合同一致。所有 /api 响应带 x-robots-tag: noindex, nofollow 与 cache-control: no-store。

## 6. 状态与 pending 记录

| 项 | 状态 | 说明 |
|---|---|---|
| 生成供应商 | pending（null） | 合法提交只到服务不可用 |
| 成功结果态 | 未实测 | 代码有 success 渲染，只接受同源 /api/results/ 路径且 content-type 为 image/ |
| 下载与下载失败态 | 未实测 | 代码有 download 与 download_failed 文案 |
| 大小上限 max_bytes / max_dimension | null / pending | 页面未公布任何上限数值 |
| 保留天数 | null / pending | Privacy 写 “[Retention period to be confirmed…]” |
| 额度次数与窗口 | null / pending | 页面未出现次数；quota_reached 文案不含数字、无购买入口（代码层面） |
| R2、任务持久化、到期清理、额度计数 | 未做 | 任务元数据在 Worker 内存；上传字节不落盘 |
| 已选槽位显示用户本地预览 | 中控已接受 | 本次确认预览为 blob: 本地地址，不是示例图或结果 |
| 品牌 [PRODUCT_NAME]、域名 | 未定 | 页面保留占位；法律页保留 DRAFT 说明 |
| Examples 区块 | 暂缓 | PRD 第 8 节列了 Examples，05 文案冻结决定暂缓（示例素材缺失、授权未确认），实现与冻结一致，不算偏离 |

本次未编造搜索量、价格、成本、额度次数、文件上限或保留天数。

## 7. 发现的问题

### P0
- 无。

### P1
- 无。

### P2（观察，不要求返修）
1. 手机 390x844 上，Outfit image 槽位的格式错误提示可能落在首屏下方。在空页面直接给 Outfit 槽位选文本文件时，错误文字位于视口 820–859，视口高 844，底部被截断，需轻微下滑才能看全；若人物图已选且预览较高，错误会完全在首屏下方。错误本身就地显示、有 “Choose another file”，状态行同时提示缺服装图。建议 QA 在真实手机上确认可发现性，不作为偏离。
2. /index.html、/privacy.html、/terms.html 也可访问且无 noindex，canonical 指向不带 .html 的路径。交 10 SEO 复核判断。

### 代码层面观察（不影响本次结论）
- 前端 fetch 网络异常时进入 service_unavailable 文案，而不是 generation_failed。不会显示结果图，不构成伪造。
- 前端 succeed 要求 result_url 以 /api/results/ 开头，若未来供应商返回其他形式地址会落到 generation_failed。接入供应商时需对齐。

## 8. 未能复现 / 未检查项
- 100 MiB 工程防护：用 curl 只发 Content-Length 头不发 body 时，服务端未返回响应（curl 超时退出 0，无状态行），无法据此确认该分支。该项不是产品上限，不影响 PM 结论。
- 真实生成、成功态、下载、下载失败、生成失败、超时、额度用尽：未实测，未 mock。
- 真机手机：未测，只用 390x844 模拟视口。

## 9. 边界核对
- Drape 仓库仍为 b569f40；/workspace/ai-clothes-swap-new（OutfitShift）仍为 ac4b4b7。
- 工作树中 stage-status.md 修改与中控、合规留下的未跟踪文件未改动、未还原、未提交。
- 密钥只出现变量名：IMAGE_GEN_API_KEY、IMAGE_GEN_PROVIDER、IMAGE_GEN_BASE_URL。

## 10. 证据文件
- evidence/http-routes.txt
- evidence/api-post-observations.txt
- evidence/static-observations.txt
- evidence/browser-walkthrough.txt
- evidence/mobile-rects.txt
- evidence/unsupported-first.txt
- evidence/screenshots/
- evidence/html/（保存的页面响应）
- evidence/fixtures/（本次合成测试文件）

状态：见末行。

[NEEDS_REVIEW]
