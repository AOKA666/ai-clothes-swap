# Stage status — ai-clothes-swap-pipeline

- 00 setup：DONE
- 01 research：DONE_FOR_PIPELINE（C_WATCH，不是 BUILD_NOW）
- 02 PRD：DONE_FOR_PIPELINE（中控已核为执行草案；见 prd/midctrl-review.md；不是 PRD Gate 通过。实现前路由合同见 contracts/route-contract.json 与 contracts/gate-decision.md）
- 03 pricing：DONE_FOR_PIPELINE（中控已核为定价草案；见 pricing/midctrl-review.md；不是 Pricing Gate 通过，套餐未锁定）
- 04 compliance：DONE_FOR_PIPELINE（中控已核为合规草案；见 compliance/midctrl-review.md；不是 Compliance GO）
- 05 copy：DONE_FOR_PIPELINE（中控已核为文案草案；见 copy/midctrl-review.md；不是上线冻结。实现用文案冻结见 contracts/gate-decision.md）
- 06 design：DONE_FOR_PIPELINE（中控已核为设计草案；见 design/midctrl-review.md；实现用视觉真源见 contracts/gate-decision.md）
- 07 frontend：RUNNING（工程实现；此前 [BLOCKED]，中控已补合同并复核实现前闸门，见 contracts/gate-decision.md）
- 08 backend：RUNNING（工程实现；此前 [BLOCKED]，中控已补合同并复核实现前闸门，见 contracts/gate-decision.md）
- 09 QA：WAITING
- Owner review：WAITING
- 11 launch：NOT STARTED，未授权
- 12 review：NOT STARTED
