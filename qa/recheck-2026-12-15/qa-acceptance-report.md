# 上线前 QA 验收 — ai clothes swap 本地复验

## 1. 基本信息

- 项目：`ai-clothes-swap-pipeline`
- 域名/候选域名：未定，品牌仍为 `[PRODUCT_NAME]`
- 当前阶段：`09-qa`
- 执行人/Agent：QA验收
- 日期：`2026-12-15`
- 状态：`[DONE]`
- 范围：只验 http://127.0.0.1:8787。未改代码，未部署、推送或公开发布。

## 2. 上游输入

- 输入文件/链接：
  - prd/prd-v1.md 第 15 节
  - qa/local-2026-12-14/qa-handoff-zh.md
  - qa/relay-generation-2026-12-15/
  - pm-gate/r2/
  - /workspace/ai-clothes-swap-seo-review/seo-recheck-relay-2026-12-15.md
  - frontend/public/privacy.html
- 关键假设：
  - 中控允许最多 1 次付费生成，并允许在本地结果接口仍能返回真实结果时，用该地址做下载失败模拟。
  - 本地 SEO GO 不是上线授权。合规复核不是 Compliance GO。PM 第二轮不是 PM Gate 通过。
- 缺失信息：
  - 上次结果接口在本次开始时已 404，因此没有回放旧 job。
  - 没有找到隐私披露返修之后的合规复核文件。中控称这次 /privacy 返修通过，但不是 Compliance GO。本复验不把该陈述写成 Compliance GO。
  - Lighthouse 未跑。9 个断点未测满。

## 3. 本阶段结论

- 结论一句话：本地真实换装任务复验通过，没有新的 P0/P1。QA GO 为 CONDITIONAL_GO，仅限本地实现复验，不是上线授权。
- 证据：
  - 桌面从页面提交 1 次真实生成。POST /api/swap 返回 202，job `3c00e1f951d94f7ab9584a556e7d7d25`，随后 succeeded，结果 `/api/results/7f90eb56ecf043349caec183deb1438c`。
  - 结果 PNG 881×1786，2113148 bytes，sha256 `e146f25a8ff129675aa0896b09f13ec58ee13a182e21e69f4a6483f0329a9712`。
  - 目视：人物保持为 look00 的成年女性，服装换成米色西装外套。
  - 桌面和手机下载文件与该结果 sha256 相同，均可打开。
- 风险：
  - 手机成功后视口停在输入区和 “Your result is ready.”，对照和下载在上方。
  - 法律页仍是 DRAFT。合规不是 Compliance GO。
  - 手机端没有把 POST 送到 worker。

## 4. 交付物

- qa-acceptance-report.md
- qa-handoff-zh.md
- technical-smoke.md
- desktop-walkthrough.md
- mobile-walkthrough.md
- evidence/

## 5. 验收清单

- [x] 不是只测首页 200
- [x] 移动端 390×844 实际操作过上传、提交、查看和下载
- [x] 无新的 P0/P1
- [ ] 9 断点无横向滚动：只确认 390 宽度 scrollWidth=390，未测满 9 个断点
- [ ] Lighthouse 有记录：未跑
- [x] 核心链路真实跑过：桌面页面提交到本地 worker 并得到真实结果。手机提交被拦截后回放该真实任务

## 任务判定

| 项 | 判定 | 依据 |
|---|---|---|
| T2 | 通过 | 桌面页面真实提交，得到真实生成图；人物保持，服装替换；可下载 |
| T6 | 通过，附方法限制 | 390×844 可上传、进入成功态、滚动后查看对照并下载同一真实结果。手机 POST 未到达 worker |
| T8 | 通过 | 桌面下载来自本次真实页面生成；手机下载为同一文件；均可打开 |
| 成功结果态 | 通过 | “Your result is ready.”，原图/结果对照，Download result |
| 下载失败态 | 模拟通过 | 成功后强制 URL.createObjectURL 抛错。桌面和手机都显示 “The download didn't start. Please try again.”，没有下载文件，结果仍在 |
| competitive minimum | 通过 | 能上传人物图和服装图，得到生成接口真实产出的换装照片，并可下载 |

## 6. 下游交接

- 给下游 Skill：交回中控。不要进入上线运营。
- 下游必须读取：本报告与 qa-handoff-zh.md
- 下游不能改动：Drape 保持 b569f40。不要把本结论当成上线授权。
- 下游启动 Prompt：见 qa-handoff-zh.md

## 分级

- P0：无。
- P1：无。
- P2：
  1. 手机 390×844 成功后，视口停在 “Your result is ready.” 和输入区，对照与下载在上方，需要向上滚动。结果可达，不作为返修。
  2. 手机 390×844 停在页顶时，Outfit 格式错误后半句被首屏底边截断。红色槽位和 “Choose another file” 可见，小幅下滑后整句可见。不作为当前返修。
  3. /favicon.ico 404。

## 已知限制

- 法律页仍含 DRAFT。品牌仍为 [PRODUCT_NAME]。
- 大小上限、保留天数、额度次数仍 pending。
- content_rejected 本次没有触发。
- 结果在 worker 内存中。本次开始时，上次 job 和结果地址已是 404。
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY，不是 BUILD_NOW。
- 支付关闭。
