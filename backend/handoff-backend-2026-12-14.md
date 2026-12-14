# ai clothes swap · 阶段 08 backend · 交接

## 当前结论
- 状态：见最后一行。Cloudflare Worker 本地实现，未部署、未推送、未公开发布。
- 不宣布任何 GO。研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。

## 1. 合同核对
- `contracts/gate-decision.md` 写明 Data Contract Gate “通过，仅作为本地实现的机器可读合同”，以 `contracts/data-contract.json` 为准；该 JSON 与 `contracts/route-contract.json` 均可解析。

## 2. 产物
- `backend/src/index.js`：Worker，处理 API 与静态页面路由。
- `backend/wrangler.toml`：本地配置，静态资源目录 `../frontend/public`，`run_worker_first = true`，`workers_dev = false`，无 account_id、无路由、无域名；`PAYMENTS_ENABLED = "false"`。
- `backend/package.json`、`package-lock.json`：wrangler 4.166.0（开发依赖）。
- `backend/test/api-check.mjs`：本地接口检查；日志 `backend/checks/api-check.log`、`backend/checks/dry-run-build.log`。
- 未创建 D1 / R2 / KV 资源。任务元数据暂存在 Worker 内存（只存状态，不存图片字节）。

## 3. 接口（contracts/data-contract.json）
| 接口 | 行为 |
|---|---|
| POST /api/swap | multipart：person_image、outfit_image、consent。校验顺序：consent → 缺人物图 → 缺服装图 → 格式（声明 MIME + 文件头魔数）。通过后因生成未配置返回 503。 |
| GET /api/swap/:job_id | 返回 `{ job_id, status, result_url, error_code }`；未知 job 返回 404。 |
| GET /api/results/:id | 未知或不存在的结果返回 404；没有列表接口，`/api/results` 返回 404。当前没有任何结果写入。 |
| GET /api/health | `{ "generation_configured": false }`。 |

- 所有 /api 响应带 `X-Robots-Tag: noindex, nofollow` 与 `Cache-Control: no-store`。
- 失败响应格式 `{ status: "failed" | "unavailable", error_code, message }`；generation_not_configured 时 status 为 unavailable。附带 job_id 便于查询。
- HTTP 状态：consent_required 403，missing_* 400，unsupported_format 415，file_too_large 413，quota_reached 429，content_rejected 422，generation_failed 502，generation_timeout 504，generation_not_configured 503。合同未规定 HTTP 状态码，前端按 error_code 判断。

## 4. 错误码对照
- 与 contracts/data-contract.json 一致。差异：`prd/data-contract.md` 把 content_rejected 的前端状态写成 error_input，JSON 写 content_rejected；按 JSON，前端进入 content_rejected 状态。

## 5. 同意
- consent 必需。字段缺失或不等于 "true"（不区分大小写）时返回 `consent_required`，先于其他校验。

## 6. 未配置密钥时的行为
- `generationConfigured` 要求 IMAGE_GEN_API_KEY、IMAGE_GEN_PROVIDER、IMAGE_GEN_BASE_URL 都已设置，并且存在供应商适配器。供应商 pending（null），本实现没有适配器，所以即使有人设置了变量也返回未配置。
- 合法请求返回 503 `{ status: "unavailable", error_code: "generation_not_configured" }`，不返回 result_url，不写结果。
- 只按变量名读取，未读取其他项目的密钥，未打印任何密钥。本机环境没有这些变量。

## 7. pending 数值处理
- upload.max_bytes / max_dimension = null（pending）：不执行产品大小或尺寸限制，不对外公布上限。另有一个工程临时防护：请求 Content-Length 超过 100 MiB 时返回 file_too_large，用来防止超大请求占用资源。这不是合同上限，不在页面或接口中公开。
- quota.quota_limit / quota_window = null（pending）：不计数、不返回 quota_reached，也不当作 unlimited 宣传。额度确定后再接 VisitorQuota。
- retention.duration_days = null（pending）：expires_at 记为 null，不设删除期限。上传图片字节不落盘；任务元数据只在内存中。结果读取对已过期结果预留 410 分支。持久化与到期清理需在保留时长和存储方案确定后实现。
- generation.provider = null（pending）：未选择、未接入供应商。content_rejected 的检测方式依赖供应商能力，当前不会产生该错误码。

## 8. 页面路由
- `/`、`/privacy`、`/terms`（含末尾斜杠）返回 200。
- `/cookies`、`/refund`、`/contact` 及所有未知路径返回 HTTP 404 和 404 页面，带 noindex。
- /robots.txt、/sitemap.xml、样式、脚本、字体正常返回。

## 9. 本地构建与检查（不是部署）
- `wrangler deploy --dry-run --outdir dist-dryrun`：成功打包，未上传。
- `wrangler dev --local`：本地启动正常。
- `node test/api-check.mjs`：41 passed, 0 failed。

## 10. 未完成 / 待确认
- 真实生成：需确定供应商并实现适配器后才能返回 succeeded。
- 结果存储（R2）、任务持久化、到期清理、额度计数：等待 pending 项确定。
- 日志策略（是否记录 IP）待 04/中控确认；当前代码不写日志。

## 11. 边界
- 未部署、未推送、未公开发布、未接支付。
- Drape 仍为 b569f40。未沿用 OutfitShift。未改上游合同与文案。

[NEEDS_REVIEW]
