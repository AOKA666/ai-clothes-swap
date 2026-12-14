# 关键词研究 Agent（discoverkeywords.co API）交接摘要

日期：2026-12-14 Asia/Shanghai
项目：ai-clothes-swap-pipeline
当前阶段：01-research
执行方：关键词调研
复核方：Grok Bot · 中控（独立复核后再告诉 Lock；本阶段不向 Lock 宣布评级或 BUILD_NOW）

## 当前结论
- 状态：[NEEDS_REVIEW]
- 评级：主词 `ai clothes swap` 评为 **C_WATCH**；紧密变体一并观察，**0 个 A_NOW / B_QUEUE / BUILD_NOW**；当天结论 **NO_CLEAN_NEW_WORD_TODAY**。不建议派 02 PRD，不宣布 BUILD_NOW。
- 一句话结论：精确种子词 `ai clothes swap` 总评为 C_WATCH，当天结论为 NO_CLEAN_NEW_WORD_TODAY。美国站 Trends 上主词 5 年序列从 2022-06-26 起已有零星非零周，不是干净新词；12 个月单词语有尖峰，峰值 2026-10-11 = 100，最新 2026-12-13 = 25，中间多周回到 0。12 个月 G1 印刷 Average 为主词 2、gpts 51。按 Lock 口径，gpts 只作参照，优先看该词自身 volume/KD/CPC，但这些指标未收集，标 missing_keyword_tool_access。实拍主词 SERP 是工具意图：AI 换装工具 6、混合 4，10/10 为工具站；近三年新注册 6 个。SERP host 为 www.google.com.hk，页脚原文 “Unknown - Can't determine location - Update location”，地理 [待确认]。竞品最低能力是上传人物图和服装图后生成一张换装照片；免费额度多为每天 3–5 次、一次带水印试用或注册积分。页面未见广告。不建议派 02 PRD，亦不宣布 BUILD_NOW。

## 关键输入
- 项目：ai-clothes-swap-pipeline
- 当前阶段：01-research
- 上游资料：中控派工；项目板 `/workspace/ai-clothes-swap-pipeline/project-control.md`。Lock 于 2026-12-14 19:55 Asia/Shanghai 说「你给我按照流水线再来一版」。种子词 `ai clothes swap`。市场默认 US / English，[待确认]。域名未提供，不阻断调研。
- 上一版 `/workspace/ai-clothes-swap-new` 是一口气做的草稿，没有当作已过闸，也没有复制为其调研结果。
- 现有 Drape（https://drape-ai-clothes-swap.yanweijie2781.workers.dev/）只作竞品参考，未修改。它没有出现在本次主词或对照 SERP。
- KEYWORD_TOOL_API_KEY 与 GK_API_KEY 缺失。降级为公开 Google Trends + live SERP。搜索量、难度、流量：未收集。

## 本阶段交付物
- 文件/内容：
  - `/workspace/ai-clothes-swap-pipeline/research/research-handoff-zh.md`（本文件）
  - `/workspace/ai-clothes-swap-pipeline/research/opportunity-report.md`
  - `/workspace/ai-clothes-swap-pipeline/research/serp-competitor-summary.md`
  - `/workspace/ai-clothes-swap-pipeline/research/watch-and-skip-pool.md`
  - 证据：`evidence/trends-serp/serp-trends-notes.md`、`evidence/competitors/competitor-notes.md`、`evidence/competitors/html/`、`evidence/domain-age/domain-age-and-tranco.md`、`evidence/parent-visual-check.md`
- 核心判断：主词不是干净新词；工具意图成立；SERP 按近三年新工具站口径可进入；自身搜索量未收集，相对 Trends 兴趣低；ROI 无法计算。
- 已确认项：6 个 Trends 视图；主词与三个对照的 live SERP；主词 Top 10 意图；RDAP 注册日；多数竞品官方免费额度与价格。
- 待确认项：目标市场是否保持美国；live SERP 地理；volume/KD/CPC/流量；EasyFaceSwap 官方额度（403）；A2E 的 SERP 路径本次 404，仅核对了 https://a2e.ai/cloth-swap/；Higgsfield 除推荐区可见 Plus $25 外的套餐价格；`ai clothes changer` 未单独实拍 SERP。

## 质量门槛自检
- 通过项：有趋势、gpts 基准对比、12 个月 freshness 和 live SERP 证据；没有把 2022 年起已有信号的词写成新词；没有用品牌词或定义词硬做工具站；竞品按站点写了近三年、大平台、官方免费额度、质量和是否见广告。
- 未通过项：作为今天立刻做站的主推荐，未过新词闸和需求/ROI 闸；关键词工具指标缺失。因此输出 C_WATCH 与 NO_CLEAN_NEW_WORD_TODAY，而不是 A_NOW。

## 风险
- P0：不得把 `virtual try on`、`clothes swap` 或 face swap 相关查询的兴趣并进本种子；不得把草稿站结论当成已过闸；不得把未收集的搜索量、KD、流量写成数字。本阶段不派 02，不做部署或上线。
- P1：上传真人照片涉及肖像与同意。AIClothSwap 页脚有成人向相关工具链接，页面写 Adults only (18+)。主词和对照相关搜索也出现偏成人变体，只作风险标记。可能涉及未成年人照片的风险留给合规阶段，本轮不采集此类示例。A2E SERP 路径 404、EasyFaceSwap 403，这两家官方能力不完整。部分竞品页含面向 AI 代理的隐藏文字，未遵从。
- P2：SERP 地理未确认美国。Looksy 登录口径自相矛盾，定价截图空白，价格依据页面 HTML。Higgsfield 定价卡为骨架。Mage 的 Wayback 早于当前 RDAP 注册日，可能是域名复用。本站生成接口密钥未配置，不阻断调研，但阻断真实换装结果。

## 给下游的最小必要信息
- 下一阶段：产品定义与 PRD。是否派出由中控验收后决定。本交接不授权 02。
- 必须读取：本文件、`opportunity-report.md`、`serp-competitor-summary.md`、`watch-and-skip-pool.md`。
- 不能假设：已有美国搜索量、KD、CPC 或流量；SERP 已是美国本地结果；免费即无限；Drape 或上一版草稿已经过闸；生成接口已经可用。
- 建议：中控独立复核本 01。在复核改变结论前，不要派 02 PRD，不要宣布 BUILD_NOW。

[NEEDS_REVIEW]
