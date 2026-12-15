# ai clothes swap · 实现后 PM 复核 第二轮（真实结果）

- 项目：/workspace/ai-clothes-swap-pipeline
- 本地服务：http://127.0.0.1:8787（wrangler dev --local，进程启动于 2026-12-15 08:50 Asia/Shanghai）
- HEAD：65b1cd2e57965195f14d934e92482600bd5a2d32。工作树中 backend/src/index.js、backend/wrangler.toml 已被后续实现修改（接入 relay 生成适配器），stage-status.md 也有修改。本次未还原、提交或修改这些文件，以正在运行的本地服务为准。
- 复核角色：调研与产品
- 复核时间：2026-12-15 10:04–10:15 Asia/Shanghai
- 性质：只读本地复核。未改代码、PRD、定价、合规、文案、设计；未部署、推送或公开发布。只新建 pm-gate/r2/。
- 新的付费生成：**0 次**。本次没有向 worker 发送任何 POST /api/swap。

## 0. 结论摘要

| 项 | 判定 |
|---|---|
| T2 上传两图、生成、得到一张换装照片、可下载 | **满足**（真实结果内容与页面成功态、下载均已核对；页面提交到 worker 的生成环节见第 4 节方法说明） |
| T6 手机完成 T2 | **满足**（390x844 模拟视口；成功态输出区置顶，对照与下载按钮可见，下载文件正确） |
| T8 下载结果 | **满足**（桌面与手机点击 Download result 得到的文件与真实结果 sha256 相同，可正常打开） |
| Competitive minimum | **满足**（能上传人物图和服装图，得到生成接口真实产出的一张换装照片，并可下载） |

- 需要返修：**否**。未发现 P0/P1。P2 观察见第 7 节。
- 下载失败态：**未实测**。
- 本轮是 PM 复核记录，**不是 PM Gate 通过，不是 QA GO，不是上线授权**。研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。

## 1. 已有真实结果核对（只读）

| 文件 / 接口 | 观察 |
|---|---|
| qa/relay-generation-2026-12-15/result.png | sha256 65c4c8e8d717f7b5cc070cc9622baa0447d21785fa263dec8baf90a7da02ac0e，PNG 1024x1536，1988953 bytes，与派工所述一致 |
| GET /api/health | 200 {"generation_configured":true} |
| GET /api/swap/3ec5dbc69d7d41ecb376a88a57ec5aa7 | 200 {"status":"succeeded","result_url":"/api/results/cd7d6f1acb63479d91e85c60c78eeb05","error_code":null} |
| GET /api/results/cd7d6f1acb63479d91e85c60c78eeb05 | 200 image/png，1988953 bytes，sha256 65c4c8e8…ac0e，与 result.png 相同（保存为 evidence/api/result-from-api.png） |
| 输入来源 | input-person-look00.jpg 与 Drape 仓库 public/look00.jpg sha256 相同；input-outfit-blazer.png 与 public/blazer.png 相同。只读比对，未改 Drape |
| generation-log.json | 记录 POST /api/swap 返回 202 queued，轮询后 succeeded，result_url 同上，总耗时约 33.2 s |

## 2. 三张图的独立目视判断

我自己打开了三张图，没有沿用派工描述或 QA notes：

- **人物输入 input-person-look00.jpg**（438x887）：一位成年女性正面站立，棕色齐下巴短卷发，两侧金色圆环耳环，白色圆领短袖 T 恤，蓝色牛仔裤，浅灰背景，双臂自然下垂。
- **服装输入 input-outfit-blazer.png**（1024x1536）：另一位成年女性，黑发盘起，穿米色/燕麦色单排两粒扣西装外套，翻领，两侧带盖口袋；里面是白色上衣，下身蓝色牛仔裤，浅灰背景。
- **结果 result.png**（1024x1536）：单张图，不是拼图或左右拼接。人物是 look00 那位女性：脸型、五官、短卷发、金色圆环耳环、肤色与原人物一致；姿态、取景、浅灰背景与人物输入一致。服装上，原来的白色短袖 T 恤外换成了米色西装外套，翻领、两粒扣、两侧带盖口袋与服装图一致；外套里面仍露出白色 T 恤，下身仍是蓝色牛仔裤。手臂和手的位置与原图一致，没有看到明显畸形。

判断：人物基本保持，服装按服装图替换为米色西装外套，符合 PRD 第 10.1 节第 4 项“人物保持不变、服装替换为服装图中的衣服”和第 15 节 T2 的“人物基本保持，服装替换”。

细节差异（不影响判定）：结果中的外套比服装图略偏暖、偏米白；结果分辨率 1024x1536 高于人物输入 438x887，属于生成输出。

## 3. 页面成功态与下载的实际观察

上传使用上述两张成年人样例图（look00 人物图、blazer 服装图），勾选同意后点击 Swap clothes。

### 桌面 1280x900
- 空态：两个上传区，按钮禁用。
- 上传人物图：Original photo 显示本地预览（blob，natural 438x887）。
- 两图 + 同意：状态 ready，“Ready. Select Swap clothes.”
- 点击后约 1.2 s 进入 **success**：状态文字 “Your result is ready.”；Original photo 为人物原图，Result 为 img.result-image，src=/api/results/cd7d6f1acb63479d91e85c60c78eeb05，natural 1024x1536，已加载；出现 “Download result” 与 “Try another outfit”。页面无脚本错误，无购买控件。
- 截图 desktop-5-success-fullpage、desktop-6-success-compare 可见左右对照：左边原图白 T 恤，右边结果穿米色西装外套。
- 点击 Download result：下载 evidence/downloads/desktop/clothes-swap-result.png，1988953 bytes，sha256 65c4c8e8…ac0e，PNG 1024x1536，Pillow 可完整解码。下载后页面仍为 success，无下载失败提示。

### 手机 390x844（模拟视口）
- 页面无横向溢出（scrollWidth=390）。
- 点击后进入 **success**：“Your result is ready.”，Result 为同一 result_url，natural 1024x1536。
- 刚进入成功态时视口停在输入区和按钮处（mobile-4-success-viewport），输出区在其上方；向上滚动后，对照图、Download result、Try another outfit 都在视口内（mobile-6-success-compare、mobile-8-after-download）。
- 点击 Download result：下载 evidence/downloads/mobile/clothes-swap-result.png，1988953 bytes，sha256 65c4c8e8…ac0e，PNG 1024x1536，可完整解码。

## 4. 方法说明（成功态如何在不重新生成的情况下出现）

页面没有通过 URL 或参数打开某个已有结果的入口，成功态只能由页面自己的提交流程进入。为避免再次付费生成，本次在测试浏览器内只拦截页面发出的 POST /api/swap，不让它到达 worker，并用**已有任务的真实状态**回复：

- 桌面：本地回复 200，内容是事先用 GET /api/swap/3ec5dbc69d7d41ecb376a88a57ec5aa7 从本地服务取回的真实响应体（succeeded + 真实 result_url）。页面随后按自身逻辑请求 GET /api/results/cd7d6f1acb63479d91e85c60c78eeb05，由本地服务返回真实结果字节。
- 手机：本地回复 202 queued（job_id 为已有任务），页面随后**向本地服务真实轮询** GET /api/swap/3ec5dbc69d7d41ecb376a88a57ec5aa7，得到 succeeded，再从本地服务取回真实结果字节。

没有任何图片被伪造或替换；展示和下载的都是本地服务当前返回的真实结果。

限制：因此本次**没有**在页面上重新走一遍“页面提交 → worker → 生成供应商 → 返回”的完整链路。该链路的证据来自已保存的 generation-log.json（同一样例、同一 job_id，API 层记录 202 queued → succeeded）以及当前仍可取回的结果。若中控要求页面到 worker 的完整链路也必须现场复验，需要再做一次生成，本次没有做。

## 5. 上次结论中仍成立的部分

- 产品定义、路由、上传与错误态、NOT-DO、支付关闭：上次判定为符合草案。本轮抽查 /、/privacy、/terms 为 200；/checkout、/pricing、/face-swap、/virtual-try-on、未知路径为 404。前端 app.js 未变（sha256 a21f951f…7b1d，与上次相同）。
- T1、T3、T7：上次通过，本轮桌面与手机空态仍显示两个上传区，未重新逐项复测。
- 上次 P2：手机格式错误提示可能在首屏底部被截断，中控已交 09 QA 确认，本轮未复测。
- pending 项（大小上限、保留天数、额度、R2、持久化、到期清理、额度计数）：本轮未重新核对，不在本轮任务范围。结果目前保存在 worker 内存中，本地服务重启后已有 result_url 可能失效。

## 6. 下载失败态
- **未实测**。本轮两次下载都成功，没有人为制造下载失败。

## 7. 问题清单
### P0
- 无。
### P1
- 无。
### P2（观察，不要求返修）
1. 手机 390x844 成功后，视口停在输入区和 “Your result is ready.” 状态行，结果对照和下载按钮在上方，需要向上滚动才能看到。结果可达，状态行有文字提示，所以不作为返修项，建议 QA 在真机确认。
2. 方法限制：页面到 worker 的提交链路本轮未现场复验（见第 4 节）。

## 8. 边界
- Drape 仍为 b569f40。未沿用 OutfitShift。
- 工作树中他人的修改与未跟踪文件未动；上次 pm-gate/pm-review.md、pm-gate-handoff-zh.md 未覆盖（sha256 仍为 da5a4b14…ae4、7992b396…a38）。
- 密钥只写变量名 IMAGE_GEN_API_KEY；未读取 env 文件。

## 9. 证据
- evidence/api-observations.txt
- evidence/api/result-from-api.png
- evidence/browser-success-download.txt
- evidence/pm-r2-success-download.mjs
- evidence/screenshots/
- evidence/downloads/desktop/clothes-swap-result.png
- evidence/downloads/mobile/clothes-swap-result.png
- evidence/SHA256SUMS.txt

[DONE]
