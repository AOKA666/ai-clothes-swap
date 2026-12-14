# Project Control Board

项目：ai-clothes-swap-pipeline
域名：未提供。正式上线前必须有域名，但不阻断调研。
目标市场：US / English（默认，[待确认]）
当前模式：automation_factory
当前状态：RUNNING
事实源：本目录 Kanban + project-control.md

启动：Lock 于 2026-12-14 19:55 Asia/Shanghai 说「你给我按照流水线再来一版」。此前 19:42 要求「ai clothes swap 你重新做个站」。
上一版 `/workspace/ai-clothes-swap-new`（OutfitShift）是一口气做的草稿，阶段文档写在页面之后，没有派专职 Bot，不能当作本轮流水线产物。本轮不要复制它的结论当已过闸。
现有 Drape（https://drape-ai-clothes-swap.yanweijie2781.workers.dev/）只可作竞品参考，不得修改。

## 学员只需要处理
- [ ] 域名是否已注册
- [ ] 是否允许生产部署
- [ ] 是否允许公开发布/外链提交
- 支付保持关闭，除非 Lock 另行授权

## 约束
- 不要部署、不要推送、不要为上传预览发起需要 Lock 逐个点同意的操作。
- 公开联系邮箱只能是站点自己的 hello@域名；没有域名就不要编邮箱。
- 不写公司法定名称，不写具名管辖法律。
- 没有证据的搜索量、难度、流量不要编造。
- 不要复制其他项目的密钥。

## 自动流水线
- 01 research：关键词调研
- 02 PRD：调研与产品
- 03 pricing：调研与产品
- 04 compliance：合规法务
- 05 copy：文案与设计
- 06 design：视觉设计
- 07 frontend / 08 backend：工程实现
- 09 QA：QA验收（独立验收，实现方不得自证）
- 10 SEO / 11 launch / 12 review：上线增长。上线和公开发布未授权。

## 当前状态
- running：01 research
- waiting：02 及之后，须等中控验收上一阶段
- blocked：域名未提供；生成接口密钥未为本站配置
- done：00 setup（项目板已建）
