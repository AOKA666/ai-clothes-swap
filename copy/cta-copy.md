# CTA 与交互状态文案 — ai clothes swap（05 copy 草案）

状态：**[NEEDS_REVIEW]**。保留 **C_WATCH / NO_CLEAN_NEW_WORD_TODAY**。支付保持关闭（\`PAYMENTS_ENABLED=false\` 方向）。

## 1. 原则

- CTA 必须与真实路径一致：当前唯一真实路径是使用工具本身。
- 支付关闭期间：不出现价格、购买、升级、结账、套餐、订阅、Buy、Upgrade、Checkout 等文案或入口；不设定价区。
- 额度用尽只说明限制，不引导付费。
- 不写免费次数数值（[待确认]）；不写 “free”、“unlimited”、“no sign up”、“no watermark”。
- 失败或服务不可用时不出现替代图片，不引导付费。
- 登录：PRD MVP 无账号；文案不写“必须登录”，也不承诺“no sign up”。

## 2. CTA 清单

| 位置 | 文案 | 行为 |
|---|---|---|
| 上传区 A 空态 | Choose photo | 打开文件选择 |
| 上传区 A 已上传 | Replace photo | 重新选择人物图 |
| 上传区 B 空态 | Choose outfit | 打开文件选择 |
| 上传区 B 已上传 | Replace outfit | 重新选择服装图 |
| 主按钮 | Swap clothes | 提交生成（需两图齐全且已勾选同意） |
| 结果区主按钮 | Download result | 下载结果图 |
| 结果区次按钮 | Try another outfit | 保留人物图，清空服装图与结果 |
| 页尾 CTA | Swap clothes | 滚动回首屏工具区 |
| 错误后重试 | Try again | 重新提交 |
| 输入错误 | Choose another file | 重新选择文件 |
| 404 | Back to the AI clothes swap tool | 回到 \`/\` |
| 法律页 | Back to the AI clothes swap tool | 回到 \`/\` |
| Header 导航 | How it works · Photo tips · FAQ | 页内锚点 |

## 3. 工具状态文案（对应 PRD 第 11 节状态表与 Data Contract 错误码）

| 状态 / error_code | 冻结文案 | 备注 |
|---|---|---|
| empty | （上传区空态）Choose photo / Choose outfit | 主按钮不可用 |
| 主按钮不可用：两图都缺 | Add your photo and an outfit image to continue. | 按钮下方提示 |
| person_uploaded（缺服装图）/ \`missing_outfit_image\` | Add an outfit image to continue. | |
| outfit_uploaded（缺人物图）/ \`missing_person_image\` | Add your photo to continue. | |
| consent 未勾选 / \`consent_required\` | Check the confirmation box to continue. | 同意必需、默认不勾选 |
| uploading / validating | Checking your image… | |
| ready | Ready. Select Swap clothes. | |
| generating | Creating your result… Keep this page open. | 按钮禁用，防止重复提交 |
| success | Your result is ready. | 同时显示 “AI-generated preview. Results may differ from the real outfit.” |
| \`unsupported_format\` | This file type isn't supported. Choose a JPG, PNG, or WebP image. | |
| \`file_too_large\` | This file is too large. Choose a smaller image. | 大小上限 [待确认]，不写 MB 数字 |
| \`generation_failed\` | The swap didn't finish. Please try again. | |
| \`generation_timeout\` | The swap took too long and stopped. Please try again. | |
| \`generation_not_configured\` / service_unavailable | Clothes swap is temporarily unavailable. Please try again later. | 04 原文；不出现替代图片 |
| \`content_rejected\` | This request can't be processed because it doesn't meet our usage rules. | 04 原文；不透露检测细节；不返回结果图 |
| \`quota_reached\` | You've reached the usage limit for now. Please try again later. | 不出现购买按钮、价格、升级或结账链接；恢复时间表达 [待确认] |
| 下载失败 | The download didn't start. Please try again. | |
| 结果已过期（到期清理后） | This result is no longer available. Generate a new one if you still need it. | 保留时长 [待确认] |

- 剩余次数提示：03 标为可选且数值待定，本草案**不冻结**剩余次数文案；若之后启用，需回到 05 补写。
- 失败是否扣减：03 建议失败、超时、服务未配置不扣减，仍 [待确认]；页面不写“不会扣次数”。

## 4. 不出现的触点

| 触点 | 处理 |
|---|---|
| 定价区 / 价格页 | 不做 |
| 升级 / 购买 / 结账按钮 | 不做 |
| 登录 / 注册 | 不做（MVP 无账号） |
| 等待名单 | 不做。服务不可用只提示稍后再试；是否需要等待名单由中控决定 [待确认] |
| 页脚 Refund / 价格链接 | 不加 |

## 5. 可访问性文案

- 上传区键盘可达，\`aria-label\`：Upload your photo / Upload an outfit image。
- 同意勾选框 \`aria-required="true"\`，初始 \`checked=false\`。
- 状态变化用文字提示（\`aria-live="polite"\`），不只靠颜色。

[NEEDS_REVIEW]
