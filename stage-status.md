# Stage status — ai-clothes-swap-pipeline

- 00 setup：DONE
- 01 research：DONE_FOR_PIPELINE（C_WATCH，不是 BUILD_NOW）
- 02 PRD：DONE_FOR_PIPELINE（中控已核为执行草案；见 prd/midctrl-review.md；不是 PRD Gate 通过。实现前路由合同见 contracts/route-contract.json 与 contracts/gate-decision.md）
- 03 pricing：DONE_FOR_PIPELINE（中控已核为定价草案；见 pricing/midctrl-review.md；不是 Pricing Gate 通过，套餐未锁定）
- 04 compliance：DONE_FOR_PIPELINE（中控已核为合规草案；见 compliance/midctrl-review.md；不是 Compliance GO）
- 05 copy：DONE_FOR_PIPELINE（中控已核为文案草案；见 copy/midctrl-review.md；不是上线冻结。实现用文案冻结见 contracts/gate-decision.md）
- 06 design：DONE_FOR_PIPELINE（中控已核为设计草案；见 design/midctrl-review.md；实现用视觉真源见 contracts/gate-decision.md）
- 07 frontend：DONE_FOR_PIPELINE（中控已核为本地实现草案；见 frontend/midctrl-review-07-08.md；不是任何 GO）
- 08 backend：DONE_FOR_PIPELINE（中控已核为本地实现草案；见 frontend/midctrl-review-07-08.md；不是任何 GO）
- 10 SEO 复核：DONE_FOR_PIPELINE（中控已核为本地复核 SEO GO，仅限本地实现；见 frontend/midctrl-review-seo-local.md；不是上线授权）
- 02 PM 复核：DONE_FOR_PIPELINE（中控已核为 PM 复核草案；见 frontend/midctrl-review-pm-impl.md；不是 PM Gate 通过，真实生成未满足）
- 04 合规复核：DONE_FOR_PIPELINE（中控已核为合规复核草案；见 frontend/midctrl-review-compliance-impl.md；不是 Compliance GO）
- 09 QA：NO-GO（中控已核；见 frontend/midctrl-review-qa.md；真实换装结果不可用，不是上线授权）
- Owner review：WAITING（QA NO-GO，不能上线）
- 11 launch：NOT STARTED，未授权
- 12 review：NOT STARTED
