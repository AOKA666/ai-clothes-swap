# 法律页 Route Contract — ai clothes swap（04 合规草案）

状态：[NEEDS_REVIEW]。基于 prd/route-contract.md、prd/page-matrix.md。域名未提供，只用相对路径。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。不是 Compliance GO。

## 1. 法律与辅助路由决定

| 路由 | 决定 | index | 页脚链接 | 内容来源 | 理由 |
|---|---|---|---|---|---|
| /privacy | **必须** | 可保留 index（04 不强制改 noindex） | 必须 | compliance/privacy.md | PRD 必须存在，避免 404 |
| /terms | **必须** | 可保留 index | 必须 | compliance/terms.md | 同上 |
| /terms#acceptable-use 或 /acceptable-use | 建议作为 Terms 内章节（锚点 acceptable-use）；若工程选独立页则 noindex | 独立页时 noindex | 可选 | compliance/acceptable-use.md | 成人向 / 未成年人 / 未经同意照片规则需要可引用位置 |
| /cookies | **当前不需要独立页** | — | 不加 | 披露并入 /privacy 第 6 节 | 无账号、支付关闭、未选分析工具；以后加入分析或非必要 Cookie 时再启用 noindex /cookies，并在需要时加同意控件 |
| /refund | **当前不需要** | — | 不加 | 关闭期说明写入 Terms 第 7 节 | 支付保持关闭，PRD 不做支付，当前无付费；若 Lock 以后授权支付，须先补 Refund 页再收费 |
| /contact | **当前不需要独立页** | — | 不加 | 联系方式写入 Privacy 第 9 节、Terms 第 13 节 | 域名未提供，没有可公开的站点邮箱；域名确定后在 Privacy / Terms 与页脚显示该站 hello@域名即可。若中控希望有独立页，可启用 noindex /contact，内容同样只用该站 hello@域名 |

## 2. 访问与别名

- /privacy、/terms 返回 200，内容为 04 草案经复核后的版本；占位页不得作为正式内容上线。
- 若使用别名（如 /privacy-policy），必须 308 跳转到 canonical。
- 未启用的 /cookies、/refund、/contact：不放链接；直接访问返回 404，或 308 到 /privacy（工程二选一，回写本表）。不得出现空白页或“即将推出”。
- 任何页面链接不得指向 404。

## 3. 禁止路由（沿用 PRD）

- 不建 face swap / ai face swap、virtual try on、clothes swap、观察池变体落地页。
- 不建成人向、脱衣、内衣、视频换装页面。
- 不建结账或支付页面（支付保持关闭）。

## 4. 上传与结果资源

- 上传内容与结果 URL 不进 sitemap、不索引；结果读取地址不可枚举、不公开列表。
- API 路由带 X-Robots-Tag: noindex。
- 结果到期后读取应返回 404/410，不长期可读（到期规则随保留时长 [待确认]）。

## 5. 工具交互合规要求（给设计与工程）

| 项 | 要求 | 依据 |
|---|---|---|
| 同意控件 | 上传区附近放未预勾选的确认框；未勾选时生成按钮不可用或返回 consent_required | Data Contract consent 字段由 04 定：04 建议**必需** |
| 服务端校验 | POST /api/swap 在 consent 不为 true 时拒绝并返回 consent_required | 同上 |
| 内容策略 | 对疑似未成年人、裸露/性化、违规内容返回 content_rejected；实现方式（供应商安全过滤和/或本站检查）[待确认]，取决于供应商能力 | Data Contract 错误码 |
| 日志 | 不记录图片内容；不在日志中保存原始 IP，如需防滥用计数只用短期或不可逆处理的标识 [待确认，工程] | Data Contract 第 4 节 |
| 存储 | 上传与结果只临时保存，处理并交付后删除；必须实现到期清理；具体时长 [待确认] | Data Contract expires_at |
| 密钥 | 只在服务端 Secrets：IMAGE_GEN_API_KEY、IMAGE_GEN_PROVIDER、IMAGE_GEN_BASE_URL | Data Contract 第 5 节 |
| 支付 | 无结账入口；支付保持关闭 | PRD NOT-DO |
