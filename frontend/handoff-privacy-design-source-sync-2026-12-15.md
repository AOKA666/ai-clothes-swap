# ai clothes swap · 隐私披露同步到设计源（2026-12-15）

## 结论
- 状态：[NEEDS_REVIEW]
- 已把已落地的隐私披露同步进 `design/screens/privacy.html`。只改正文披露句，保留设计源自己的相对链接、样式路径和 06 注释。没有运行 build。未部署、未推送、未发布。

## 核对
- `design/screens/privacy.html` 不再包含 “not yet selected” 或 “once the provider is selected”。sha256 `4b1deb2b1d336391a0f5628601d0f7425e77c96985a732c29411053c07ca830b`。
- `frontend/public/privacy.html` 哈希未变：`757989d57345e979503960d03a748ef055c782c9f266c71207d3fc17c763825e`。本地 `/privacy` 与 `/privacy.html` 均为 200，`/privacy` 响应哈希相同。
- 在内存里按 `frontend/scripts/build.mjs` 的 legal 变换处理更新后的设计源，结果与当前 `frontend/public/privacy.html` 逐字节一致，模拟结果 sha256 同为 `757989d5…825e`。没有写出文件。
- Title 仍为 “Privacy Policy | AI Clothes Swap”，H1 仍为 “Privacy Policy”。首页未改。生成逻辑未改。
- Drape 仍为 `b569f40`。
- 未提交。HEAD 仍为 `65b1cd2`。

[NEEDS_REVIEW]
