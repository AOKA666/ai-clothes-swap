# ai clothes swap · 隐私披露返修交接（2026-12-15）

## 当前结论
- 状态：[NEEDS_REVIEW]
- 一句话：已按建议稿在本地更新 `frontend/public/privacy.html` 和 `compliance/privacy.md`，写明两张上传图经第三方 AI 图像生成中转发给其背后的上游模型服务；首路没有可用图片时，同一中转可能再发一次。未部署、未推送、未公开发布。这不是 Compliance GO，也不是 QA。

## 范围
- 仓库：`/workspace/ai-clothes-swap-pipeline/`，分支 `master`，HEAD 仍为 `65b1cd2`。本次改动未提交，避免把工作树里别人未提交的 `backend/src/index.js`、`backend/wrangler.toml`、`stage-status.md` 一并提交。
- 只改了：
  - `frontend/public/privacy.html` sha256 `757989d57345e979503960d03a748ef055c782c9f266c71207d3fc17c763825e`
  - `compliance/privacy.md` sha256 `bffee256560fe778011c4e14481aa14316a223ef87a8f68f62216c3ef344139e`
- 依据：`compliance/implementation-compliance-review-2026-12-15.md`、`compliance/privacy-revision-proposal-2026-12-15.md`。
- 未改首页、同意文案、Title、H1、副标题、Terms、生成逻辑、Drape。
- `backend/src/index.js` 仍为 sha256 `15ec5febe2f749e7d0672aef39f0556e5b3be8c31abcd63837ae2727eeb0690c`，与合规复核记录的工作树版本相同。
- Drape `/workspace/drape-continue/repo` 仍为 `b569f40`，分支 `continue/pipeline-seo`。
- 没有运行 `frontend/scripts/build.mjs`。该脚本会从 `design/screens/privacy.html` 重写 `frontend/public/privacy.html`，重跑会覆盖这次披露。设计源未改。

## 改了哪些句子
页面正文是英文，未知项沿用页面原有的英文方括号 `[to be confirmed]`，对应派工里的 [待确认]。没有改成中文标记。

1. §1 第三条：原句 “Generating the result involves sending the images to a third-party AI image generation provider.” 改为 “Generating the result involves sending both uploaded images from our server to a third-party AI image generation service, reached through a third-party relay service. [Relay operator and any upstream model provider: to be confirmed.]”
2. §2 同意确认：用途由 “To record that the required confirmation was given” 改为 “To check that the required confirmation was given before processing.”，并注明是否留存记录及存放位置 [to be confirmed]；当前实现只在临时服务器内存的任务记录里保留。
3. §2 技术数据：补上服务器诊断条目，包括 job ID、状态、错误码、耗时、所用生成路径。
4. §2 使用事件：补上 “and, in the current version, stay in your browser”。
5. §3 第 3 步：写明服务器把两张图经第三方中转发到第三方 AI 图像生成服务；若第一次生成没有返回可用图片，服务器可能在同一中转的第二条生成路径上再把两张图发一次。中转运营方、上游模型方及处理地点 [to be confirmed]。
6. §3 第 4 步：结果改为暂存在服务器内存，供展示和下载。
7. §3 第 5 步：补上站点不把上传图写入永久存储；内存结果何时清除 [to be confirmed and implemented]。没有写保留天数。
8. §4：“Temporary storage” 改为 “Temporary memory”，并加 [To be confirmed with engineering.]。删除 “once the provider is selected”，改为中转与生成服务可能按其自身条款保留数据；保留、日志、训练使用条款 [to be confirmed]。
9. §5 托管一行：改为结果暂存在服务器内存，不再写 temporarily stores images and results。
10. §5 原 “Third-party AI image generation provider(s)” 及 “Provider not yet selected or configured” 已删除，拆成两行：
    - “Third-party AI image generation relay”：接收服务器发出的两张上传图并返回结果；首路没有可用图片时，可能使用同一中转的第二条生成路径。状态为 “In use in the local implementation [Relay operator identity and its data terms: to be confirmed]”。
    - “Upstream AI model provider(s) behind the relay”：生成图片。状态 [to be confirmed]。
11. §5 表后新增：公开前，本政策将按名称或类别标明中转与供应商，并在条款已知后链接或概述其数据条款。
12. §8：补上可能无法删除中转或生成服务按其条款持有的副本 [To be confirmed.]。
13. §10：“Generation provider credentials” 改为 “Generation service credentials”。

未改：Last updated 仍为 14 December 2026；DRAFT 说明保留；联系方式仍是本站 hello@ 占位，域名确认前不公布；支付仍写关闭。

## 核对
- 本地 `http://127.0.0.1:8787`：`/`、`/privacy`、`/privacy.html`、`/terms`、`/terms.html`、`/index.html` 均为 200。`/cookies`、`/refund`、`/contact` 为 404。
- 服务端 `/privacy` 响应与 `frontend/public/privacy.html` 逐字节一致，sha256 `757989d57345e979503960d03a748ef055c782c9f266c71207d3fc17c763825e`。
- 静态检查 `frontend/test/check-static.mjs`：110 passed, 0 failed。其中 privacy 页包含 `compliance/privacy.md` 的全部 85 行。
- 两份隐私文本中已无 “Provider not yet selected or configured” 和 “once the provider is selected”。
- 没有出现 `zapi`、`deuo`、中转域名。
- 没有引入公司法定名称、具名管辖法律或具体邮箱。联系处仍是占位。
- `PAYMENTS_ENABLED = "false"`。
- 首页 `frontend/public/index.html` 相对 HEAD 无改动。Title 仍为 “AI Clothes Swap: Swap the Outfit in a Photo”，H1 仍为 “AI Clothes Swap”。同意文案仍写图片会发给 third-party AI generation provider。
- Privacy Title 仍为 “Privacy Policy | AI Clothes Swap”，H1 仍为 “Privacy Policy”。

## 已知未改、交给复核
- 首页和同意文案没有加“中转”一层。派工要求这次不要改。
- Terms 仍只写 service providers / third-party AI image generation provider，未在本次范围内。
- `design/screens/privacy.html` 仍是旧披露。之后若重跑 build，会把公开页改回旧句。
- 中转运营方、上游模型方、保留条款、保留天数、内存清除方式仍是待确认。没有编造。
- `/index.html`、`/privacy.html`、`/terms.html` 返回 200 仍按上次中控意见留给 SEO 复核，本次未改。

[NEEDS_REVIEW]
