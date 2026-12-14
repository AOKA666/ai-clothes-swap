# Kanban — ai-clothes-swap-pipeline

- task_id：acs-01-research
- stage：01 research
- skill：keyword-research-agent
- owner：关键词调研（11562630-ef75-49a1-834d-72343c8a707d）
- input_paths：种子词 `ai clothes swap`；市场默认 US / English；域名未提供
- output_paths：/workspace/ai-clothes-swap-pipeline/research/
- gate：Research Gate（趋势、SERP、竞品最低能力、机会分级；无证据不得编造 volume/KD）
- blocked_if：完全没有种子词（本任务已具备种子词）
- downstream：02 PRD（须等中控验收本阶段后再派）
- status：DONE_FOR_PIPELINE（中控复核见 research/midctrl-review.md；C_WATCH）

- task_id：acs-02-prd
- stage：02 PRD
- skill：product-definition-prd
- owner：调研与产品
- input_paths：01 research 交接，且经中控验收
- output_paths：/workspace/ai-clothes-swap-pipeline/prd/
- gate：PRD / Route Contract Gate
- blocked_if：01 未经中控验收
- downstream：03 pricing、04 compliance
- status：DONE_FOR_PIPELINE（中控复核见 prd/midctrl-review.md）

- task_id：acs-03-pricing
- stage：03 pricing
- skill：site-pricing-calibration
- owner：调研与产品
- output_paths：/workspace/ai-clothes-swap-pipeline/pricing/
- gate：Pricing Gate（草案；支付保持关闭）
- blocked_if：02 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 pricing/midctrl-review.md；不是 Pricing Gate 通过）

- task_id：acs-04-compliance
- stage：04 compliance
- skill：student-site-compliance-pipeline
- owner：合规法务
- output_paths：/workspace/ai-clothes-swap-pipeline/compliance/
- gate：Compliance Gate（不是 Compliance GO）
- blocked_if：02 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 compliance/midctrl-review.md；不是 Compliance GO）

- task_id：acs-05-copy
- stage：05 copy
- skill：site-copywriting-student
- owner：文案与设计
- output_paths：/workspace/ai-clothes-swap-pipeline/copy/
- gate：SEO-Copy Freeze
- blocked_if：03 与 04 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 copy/midctrl-review.md；不是 Freeze Gate 通过）

- task_id：acs-06-design
- stage：06 design
- skill：site-design-student
- owner：视觉设计
- output_paths：/workspace/ai-clothes-swap-pipeline/design/
- gate：Design Source Gate
- blocked_if：05 未经中控验收
- status：DONE_FOR_PIPELINE（中控复核见 design/midctrl-review.md；不是 Design Source Gate 通过）

- task_id：acs-07-frontend / acs-08-backend
- stage：07 frontend、08 backend
- owner：工程实现
- gate：实现对照 Route Contract、Copy Freeze、Design Source、Data Contract
- blocked_if：06 未经中控验收
- status：RUNNING（工程实现）

- task_id：acs-09-qa
- stage：09 QA
- skill：student-site-qa-acceptance
- owner：QA验收
- gate：独立 QA；实现方不得自证
- blocked_if：实现未经 SEO / PM / 合规复核
- status：WAITING

- task_id：acs-11-launch
- stage：11 launch
- owner：上线增长
- blocked_if：Lock 未授权上线或公开发布
- status：WAITING
