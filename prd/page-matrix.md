# SEO 页面矩阵 — ai clothes swap（02 PRD 草案）

状态：[NEEDS_REVIEW]。上游结论保留：主词 `ai clothes swap` 为 **C_WATCH**，当天 **NO_CLEAN_NEW_WORD_TODAY**。
域名未提供，全部用相对路径。目标市场默认 US / English，[待确认]。搜索量、KD、CPC、流量未收集，本表不写任何此类数字。

## 页面矩阵

| URL | index / noindex | 页面主词 | 用户任务 | H1 / H2（英文意图方向，非文案冻结） | CTA（意图方向） | schema | 内链 | 素材 / 数据需求 |
|---|---|---|---|---|---|---|---|---|
| `/` | index | `ai clothes swap` | 上传人物图 + 服装图，生成并下载一张换装照片 | H1：AI Clothes Swap（含主词）；H2：How it works / Examples / Photo tips / FAQ | Swap clothes；Download | WebApplication（或 SoftwareApplication）+ FAQPage（仅当页面有可见 FAQ）；Organization 待品牌与域名确定 | 页脚 → /privacy、/terms（及预留法律页） | 双图上传组件、结果对照、示例前后图（自有/授权）、FAQ 数据 |
| `/privacy` | index（可由 04 调整为 noindex） | 无（不设关键词目标） | 了解上传图片与数据如何处理 | H1：Privacy Policy | 返回工具 | WebPage | → / ；→ /terms | 04 合规定稿内容 |
| `/terms` | index（可由 04 调整为 noindex） | 无 | 了解使用条款 | H1：Terms of Service | 返回工具 | WebPage | → / ；→ /privacy | 04 合规定稿内容 |
| `/cookies` | noindex（预留；是否需要由 04 决定） | 无 | 了解 Cookie 使用 | H1：Cookie Policy | 返回工具 | 无 | → /privacy | 04 决定 |
| `/refund` | noindex（预留；是否需要由 03/04 决定；支付保持关闭） | 无 | 了解退款规则 | H1：Refund Policy | 返回工具 | 无 | → /terms | 03/04 决定 |
| `/contact` | noindex（可选预留） | 无 | 找到联系方式 | H1：Contact | 返回工具 | 无 | → / | 联系方式：域名确定后只用该站 hello@域名 |
| 404 页 | noindex | 无 | 回到工具 | H1：Page not found | Back to AI Clothes Swap | 无 | → / | 无 |
| `/sitemap.xml` | — | — | 爬虫 | — | — | — | 列出 index 页面 | — |
| `/robots.txt` | — | — | 爬虫 | — | — | — | 指向 sitemap（域名确定后写绝对地址） | — |

## 关键词边界

- 页面主词只有 `ai clothes swap`，且只落在 `/`。
- 观察池变体 `clothes swap ai`、`ai outfit swap`、`ai clothes changer`、`ai clothing swap`：观察、非主词、不并量；**不建独立落地页**。首页文案中可作为自然语言同义表达出现，由 05 文案决定，不能升为主词。
- 不并入、不建页：`virtual try on`、`clothes swap`、`ai face swap` / `face swap`。

## indexable 页面价值检查

- `/`：承载真实工具任务（双图上传 → 一张换装结果），不是纯介绍页。
- `/privacy`、`/terms`：用户与合规需要的法律信息；内容由 04 提供，之前可用占位页避免 404，但占位页不得上线为正式内容。

## 技术 SEO 输入（给工程与 10 SEO）

- 每页唯一 title / meta description / H1；canonical 在域名确定前不能写绝对地址。
- `/` 工具交互不得阻止主要内容被抓取：H1、说明、How it works、FAQ 需服务端或静态输出。
- 上传内容与结果 URL 不进入 sitemap，不被索引。
- 移动端可用。
