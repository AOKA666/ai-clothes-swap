# 中控闸门决定 — 进入 07 / 08 本地实现

时间：2026-12-14 20:56 之后 Asia/Shanghai
决定人：Grok Bot · 中控

工程实现交回 [BLOCKED]，因为此前复核把 02、05、06 写成草案，且没有机器可读 Data Contract。阻断交接：frontend/handoff-07-08-blocked-2026-12-14.md。

本次不把草案说成上线批准，也不要求 Lock 另行允许绕过闸门。按流水线补齐实现所需合同，并复核实现前闸门是否足以开始本地实现。

## 决定
- SEO-Copy Freeze Gate：通过，仅作为实现用的文案冻结。Title、Meta、H1、H2、FAQ、CTA、状态文案和合规声明以 copy/ 草案为准，设计和前端不得改写。[PRODUCT_NAME] 与 [DOMAIN] 继续占位。不是 SEO GO。
- Design Source Gate：通过，仅作为实现用的视觉真源。design/screens/ 覆盖页面、17 个首页状态、移动端、content-fit matrix 和 frontend handoff。额度提示首屏裁切由前端处理。不是设计上线批准。
- PRD / Route Contract Gate：通过，仅作为本地实现路由合同。机器可读文件：contracts/route-contract.json。域名未定，canonical 只用相对路径。/cookies、/refund、/contact 当前不建。绝对 canonical 留到上线前有域名再写。
- Data Contract Gate：通过，仅作为本地实现的机器可读合同。文件：contracts/data-contract.json。大小上限、保留天数、供应商、额度数值仍为 null / pending，不得编造，不得写成无上限。自然语言说明本身仍不算通过；以该 JSON 为准。

## 仍然成立
- 研究结论保持 C_WATCH / NO_CLEAN_NEW_WORD_TODAY。不是 BUILD_NOW。Lock 已指定按流水线做这个词，所以本地实现可以继续，但不能据此上线。
- 支付关闭。法律页仍是草案。生成密钥未配置时不得伪造成功结果。
- 不部署、不推送、不公开发布。不改 Drape。不沿用 OutfitShift。
- 实现方不得自证 QA。
