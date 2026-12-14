# Route Contract 初稿 — ai clothes swap（02 PRD 草案）

状态：[NEEDS_REVIEW]。域名未提供，全部使用相对路径；不得编造域名或绝对 canonical。
保留上游结论：主词 `ai clothes swap` 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**。

## 1. 页面路由

| 路由 | 类型 | index | 必须存在 | 说明 |
|---|---|---|---|---|
| `/` | 工具首页 | index | 是 | 唯一主 SEO 页与工具页，页面主词 `ai clothes swap` |
| `/privacy` | 法律页 | index（04 可调整） | **是，避免 404** | 内容由 04 合规提供 |
| `/terms` | 法律页 | index（04 可调整） | **是，避免 404** | 内容由 04 合规提供 |
| `/cookies` | 法律页预留 | noindex | 预留 | 是否需要由 04 决定；若页脚有链接则必须可达 |
| `/refund` | 法律页预留 | noindex | 预留 | 是否需要由 03/04 决定；支付保持关闭；若有链接则必须可达 |
| `/contact` | 辅助页预留 | noindex | 可选 | 若设页，联系方式只能是域名确定后的该站 hello@域名 |
| 未匹配路径 | 404 | noindex | 是 | 返回 HTTP 404 状态 + 回到 `/` 的链接 |

## 2. API / 资源路由（均 noindex，不进 sitemap）

| 路由（草案命名） | 方法 | 用途 | 说明 |
|---|---|---|---|
| `/api/swap` | POST | 提交人物图 + 服装图，创建生成任务 | multipart；返回 `job_id` 与状态 |
| `/api/swap/:job_id` | GET | 查询任务状态与结果 | 同步生成时可省略，由工程决定 |
| `/api/results/:id` | GET | 读取结果图 | 结果对象不公开列表、不索引 |
| `/api/health` | GET | 检查生成服务是否已配置 | 只返回是否可用，不返回密钥信息 |

- 工程可调整命名，但调整后必须回写本 Route Contract，并保证页面路由不变。

## 3. 技术与平台

- Cloudflare-first：静态页面优先 Pages 或 Workers 静态资源；上传、生成调用、结果存储用 Workers + R2；额度计数如需要用 D1 或 KV；密钥放 Workers Secrets。
- 生成供应商密钥变量名（示例）：`IMAGE_GEN_API_KEY`。未为本站配置。只写变量名。

## 4. 禁止路由

- 不为 `clothes-swap-ai`、`ai-outfit-swap`、`ai-clothes-changer`、`ai-clothing-swap` 建落地页。
- 不为 `virtual-try-on`、`clothes-swap`、`face-swap`、`ai-face-swap` 建页面。
- 不建成人向、脱衣、视频换装页面。
- 不建结账/支付页面（支付保持关闭）。

## 5. 页脚链接规则

- 页脚必须链接 `/privacy`、`/terms`。
- `/cookies`、`/refund`、`/contact` 只有在对应阶段决定需要时才加链接；加了就必须可达。
- 任何页面链接都不得指向 404。

## 6. 验收

- 所有“必须存在”路由返回 200；未知路由返回 404 且有回首页入口。
- API 路由带 `X-Robots-Tag: noindex` 或等价处理。
- `/sitemap.xml` 只列 index 页面；`/robots.txt` 存在。
