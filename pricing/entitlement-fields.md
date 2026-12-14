# 后端 entitlement 字段建议 — ai clothes swap（03 pricing 草案）

状态：**[NEEDS_REVIEW]**。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。支付保持关闭。字段名为建议，工程可调整但须回写。与 PRD `data-contract.md` 的 `VisitorQuota` 对齐，不修改 PRD。

## 1. 全局开关

| 字段 | 类型 | 草案值 | 说明 |
|---|---|---|---|
| `PAYMENTS_ENABLED` | boolean（配置/环境变量名） | `false` | 支付保持关闭；只有 Lock 授权后才能改为 true |
| `PRICING_LOCKED` | boolean | `false` | 套餐未锁定 |

## 2. 额度字段（建议）

| 字段 | 类型 | 说明 |
|---|---|---|
| `visitor_key` | string | 匿名访客标识或账号 ID；方式由工程与 04 定 [待确认] |
| `plan_id` | enum | 草案：`free`；付费档 ID 待套餐锁定后定义 |
| `quota_limit` | integer | 当前窗口内上限；**数值 [待确认]**，不得为空或表示无上限 |
| `quota_used` | integer | 已用次数 |
| `quota_window` | string | 计数窗口，例如按天；规则 [待确认] |
| `quota_reset_at` | datetime | 下次重置时间 |
| `credits_balance` | integer | 仅当选择积分包方向且支付开启后使用；当前不启用 |
| `watermark_required` | boolean | [待确认] |

## 3. 扣减规则（草案建议，待确认）

| 事件 / error_code | 是否扣减 |
|---|---|
| 生成成功（`succeeded`） | 扣减 1 次 |
| `missing_person_image` / `missing_outfit_image` / `unsupported_format` / `file_too_large` / `consent_required` | 不扣减（未发起生成） |
| `generation_failed` / `generation_timeout` | 建议不扣减 [待确认] |
| `generation_not_configured` / 服务不可用 | 不扣减 |
| `content_rejected` | [待确认]，策略由 04 定 |
| 达到上限 | 返回 `quota_reached`，不发起生成 |

## 4. 接口返回建议

- `POST /api/swap` 成功或失败响应可附带 `quota_remaining`（可选）。
- `quota_reached` 时返回 `{ status: "failed", error_code: "quota_reached", quota_reset_at }`。
- 支付关闭期间，接口与前端**不返回结账地址、价格或可购买套餐列表**。

## 5. 支付相关（当前不实现）

- 支付服务商密钥只写变量名，例如 `PAYMENT_PROVIDER_SECRET_KEY`、`PAYMENT_WEBHOOK_SECRET`（具体名称由工程定）；当前不配置。
- 不建结账路由（PRD Route Contract 禁止路由）。
- 退款、税务字段交 04 合规与 Owner，本阶段不定义结论。

## 6. QA 验证点（供将来独立 QA）

- `PAYMENTS_ENABLED=false` 时，页面与接口无购买按钮、价格或结账入口。
- 免费次数达到上限后返回 `quota_reached`，不发起生成。
- 失败与服务不可用不扣减（若规则确认）。
- 服务未配置时显示暂不可用，不用现成图片冒充结果。
- 任何档位都有明确上限。
