# QA 合规检查表 — ai clothes swap（04 合规草案）

用于实现后的 04 合规复核与 09 QA。当前无实现，全部为待检查项。不是 Compliance GO。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。

## P0
- [ ] /privacy、/terms 返回 200，内容与本目录草案（经复核版）一致，无占位页上线
- [ ] 页脚有 Privacy、Terms 链接，且不 404
- [ ] 上传区有未预勾选的同意确认框；未勾选不能生成；服务端 consent 非 true 返回 consent_required
- [ ] 同意文案包含：本人或已获许可的成年人、均 18+、不做性化/非自愿/换脸用途、发送给第三方生成供应商
- [ ] 页面无成人向、脱衣、内衣、换脸功能入口或相关关键词目标
- [ ] 页面无 face swap / virtual try on 落地页；无观察池变体落地页
- [ ] 违规内容返回 content_rejected，且不返回结果图（若审核能力已实现）
- [ ] 生成未配置或失败时显示不可用/失败，不用示例或原图冒充结果
- [ ] 上传与结果不被索引、不进 sitemap；结果地址不可枚举
- [ ] 到期清理已实现；到期结果不可读取；Privacy 保留口径与实际一致
- [ ] 日志不含图片内容
- [ ] 页面无任何邮箱，或只显示该站 hello@域名；无 privacy@ / support@ / Gmail 等
- [ ] 无公司法定名称、无具名管辖法律
- [ ] 无支付、结账、价格购买入口（支付保持关闭）
- [ ] 无 claims-restrictions.md 中的禁用表达（unlimited、100% accurate、official、never stored、guaranteed 等）

## P1
- [ ] Privacy 写明第三方生成供应商（选定后）与托管基础设施
- [ ] 浏览器实测 Cookie / localStorage 清单与 Privacy §6 一致；若有分析或非必要 Cookie，已更新披露
- [ ] 未启用的 /cookies、/refund、/contact 无链接指向
- [ ] 示例图标注为示例，人物为已授权成年人，无竞品/Drape/上一版素材
- [ ] 结果区有 “AI-generated preview” 类提示
- [ ] 举报/删除请求的联系方式可达（域名确定后）
- [ ] 密钥只在服务端，前端与日志不暴露 IMAGE_GEN_API_KEY

## P2
- [ ] 法律页 Last updated 为实际更新日期
- [ ] 移动端同意框、提示可读可操作
