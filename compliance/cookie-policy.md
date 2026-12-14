# Cookie 说明（并入 Privacy 的草案片段，不单独成页）— ai clothes swap

状态：草案。04 建议当前**不设独立 /cookies 页**；以下英文片段供 privacy.md 第 6 节与工程核对。不是律师定论，不是 Compliance GO。

## 判断依据
- PRD MVP 无账号体系；支付保持关闭；分析工具 [待确认]，未选定。
- 因此当前没有已知的广告、跨站追踪或分析 Cookie。
- 可能存在：托管/安全基础设施（Cloudflare）为交付与防护设置的必要 Cookie；若按访客计数额度，可能在浏览器保存技术标识 [待确认，取决于 03 额度方案与工程实现]。

## English snippet（Privacy §6）
The tool is designed to work without advertising or tracking cookies. Some cookies or similar technologies may be set by our hosting and security infrastructure to deliver and protect the Site. If usage limits are counted per visitor, a technical identifier may be stored in your browser for that purpose. [To be confirmed with engineering.]

If we later add analytics or any non-essential cookies, we will update this policy and, where required, ask for your consent before they are set. You can also control cookies in your browser settings.

## 触发重评
- 启用任何分析工具（含会话录制类）→ 更新 Privacy，评估同意控件，必要时启用 noindex /cookies。
- 加入账号、登录或支付 → 重评 Cookie 与同意。
- 实现后做合规复核时，用浏览器实际检查 Cookie / localStorage 清单，与 Privacy 对照。
