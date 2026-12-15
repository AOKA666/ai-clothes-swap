# ai clothes swap 本地技术 smoke — 2026-12-14

执行：QA验收（独立）。目标：http://127.0.0.1:8787
时间：2026-12-14 21:18 Asia/Shanghai
HEAD：65b1cd2e57965195f14d934e92482600bd5a2d32
实现 commit：0250628b0d6ef577f7311942ffbec4481282dc90
Drape：/workspace/drape-continue/repo = b569f4008ab0997b771ff04bb8c8a384ad5924cd
OutfitShift：/workspace/ai-clothes-swap-new = ac4b4b7b6e53c142a3dfb3b2bf7c855eee328ccc

原始记录：evidence 旁的 technical-smoke-raw.txt；接口记录：evidence/api-checks.txt

## 路由
| 路径 | 状态 | 备注 |
|---|---|---|
| / | 200 | sha256 cb06ccd8d47316bf6060dc22fb471356c5449aa605787d1fc6360cec52954b09；无 X-Robots-Tag |
| /index.html | 200 | 与 / 正文相同 |
| /privacy, /privacy.html, /privacy/ | 200 | 正文相同 sha256 d09676469fbf9915ca07fa18137df51a65bfef89e459327f7140f76d4cbb590d |
| /terms, /terms.html, /terms/ | 200 | 正文相同 sha256 01fb5120443f1c664b431442a815e7a9eacde9091fff255331294edcd39da772 |
| /cookies /refund /contact /checkout /payment /pricing /virtual-try-on /face-swap /does-not-exist | 404 | x-robots-tag: noindex |

.html 与末尾斜杠重复路径按本地 SEO 复核决定不返修。本地服务，无生产 HTTPS。

## SEO 基础
- 首页 title：AI Clothes Swap: Swap the Outfit in a Photo；H1 一个：AI Clothes Swap；canonical /
- /privacy title Privacy Policy | AI Clothes Swap；canonical /privacy；含 DRAFT
- /terms title Terms of Service | AI Clothes Swap；canonical /terms；含 DRAFT
- 404 title Page not found；meta robots noindex；无 JSON-LD
- robots.txt：Allow /；Disallow /api/；Sitemap: /sitemap.xml（相对路径）
- sitemap 只列 /、/privacy、/terms，相对路径
- 首页 JSON-LD 存在
- 同意框 HTML 无 checked
- 首页无邮箱；品牌占位 [PRODUCT_NAME]
- GET /api/health：200，{"generation_configured":false}，x-robots-tag: noindex, nofollow

## API
- 无 consent 或 consent=false，两张 PNG：403 consent_required
- consent=true，两张 PNG：503 generation_not_configured，status unavailable，有 job_id，响应无 result_url
- GET /api/swap/{job_id}：200，status unavailable，result_url null
- GET /api/results/{job_id}：404 Not found
- 缺 outfit：400 missing_outfit_image；缺 person：400 missing_person_image
- GIF / TXT：415 unsupported_format
- GET /api/swap：405
- 未知 job：404 not_found

## 代码核对（辅助，不代替点击）
- content_rejected 只在消息表、状态码表和前端映射中出现，backend 没有返回该错误的分支。
- wrangler PAYMENTS_ENABLED = "false"
- 埋点写入 window.__acsEvents，未见第三方分析脚本。
