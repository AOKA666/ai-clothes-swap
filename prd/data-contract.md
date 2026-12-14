# Data Contract 与交互 / 接口需求 — ai clothes swap（02 PRD 草案）

状态：[NEEDS_REVIEW]。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。Cloudflare-first。密钥只写变量名。

## 1. 核心对象

### SwapJob（生成任务）

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| job_id | string | 是 | 服务端生成 |
| person_image | file | 是 | 人物图；JPG / PNG / WebP；大小与尺寸上限 [待确认] |
| outfit_image | file | 是 | 服装图；同格式 |
| consent | boolean | 由 04 定 | 上传前同意；是否必需及文案由 04 合规决定 |
| status | enum | 是 | queued / processing / succeeded / failed / unavailable |
| result_key | string | 成功时 | R2 对象键；不公开列表 |
| result_url | string | 成功时 | 结果读取地址（`/api/results/:id`） |
| error_code | enum | 失败时 | 见第 3 节 |
| created_at | datetime | 是 | — |
| expires_at | datetime | [待确认] | 保留时长由 04 合规决定 |

### VisitorQuota（额度计数，是否需要由 03 定）

| 字段 | 类型 | 说明 |
|---|---|---|
| visitor_key | string | 匿名访客标识或账号 ID；具体方式由 03/04/工程定 |
| used | integer | 已用次数 |
| window | string | 计数窗口；规则由 03 定，本 PRD 不写额度数值 |

## 2. 接口

### POST /api/swap
- 请求：multipart/form-data，字段 `person_image`、`outfit_image`、`consent`。
- 服务端校验：两张图都存在；MIME 与大小；`consent` 若合规要求则为 true。
- 成功响应：`{ job_id, status: "succeeded", result_url }`（同步）或 `{ job_id, status: "queued" }`（异步）。
- 失败响应：`{ status: "failed" | "unavailable", error_code, message }`。
- 生成调用在服务端完成，密钥不下发到前端。

### GET /api/swap/:job_id
- 响应：`{ job_id, status, result_url?, error_code? }`。

### GET /api/health
- 响应：`{ generation_configured: boolean }`。为 false 时前端进入 service_unavailable 状态。

## 3. 错误码（草案）

| error_code | 含义 | 前端状态 |
|---|---|---|
| missing_person_image | 缺人物图 | error_input |
| missing_outfit_image | 缺服装图 | error_input |
| unsupported_format | 格式不支持 | error_input |
| file_too_large | 文件过大 | error_input |
| consent_required | 未同意 | consent_required |
| quota_reached | 达到额度 | quota_reached |
| generation_failed | 供应商失败 | error_generation |
| generation_timeout | 超时 | error_generation |
| generation_not_configured | 密钥未配置 | service_unavailable |
| content_rejected | 供应商或本站策略拒绝 | error_input（策略由 04 定） |

## 4. 存储与数据流

1. 浏览器选择两张图 → 本地预览。
2. 提交到 Worker → 校验 → 临时写入 R2（是否落盘 [待确认]，由工程与 04 决定）。
3. Worker 调用生成供应商（变量 `IMAGE_GEN_API_KEY`）→ 得到结果图。
4. 结果写入 R2 → 返回 `result_url` → 前端展示与下载。
5. 到期清理：保留时长 [待确认]，由 04 决定。
- 供应商选择与其数据处理条款：[待确认]，交 04/08。
- 日志不保存图片内容；IP 等标识是否记录由 04 定。

## 5. 环境变量（只写变量名）

- `IMAGE_GEN_API_KEY`：生成供应商密钥，未为本站配置。
- `IMAGE_GEN_PROVIDER` / `IMAGE_GEN_BASE_URL`：供应商选择，[待确认]。
- 分析相关变量：工具与变量名 [待确认]。
- 不复制其他项目的密钥。

## 6. 交互需求

见 `prd-v1.md` 第 11 节状态表：empty、person_uploaded / outfit_uploaded、ready、uploading / validating、generating、success、error_input、error_generation、quota_reached、service_unavailable、consent_required。

## 7. 埋点事件（草案）

`upload_person`、`upload_outfit`、`swap_click`、`swap_success`、`swap_error`（带 error_code）、`download_click`、`service_unavailable_shown`。

## 8. 真实性约束

- 结果必须来自生成接口真实输出。
- 密钥未配置或失败时，不得用示例图、上传原图或任何现成图片冒充结果。
