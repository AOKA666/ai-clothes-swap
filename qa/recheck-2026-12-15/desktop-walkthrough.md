# ai clothes swap · 本地 QA 复验 · 桌面

- 视口：1280×900，headless Chrome，Playwright/Puppeteer 设置视口，不是真机。
- 样例：成年人图 qa/relay-generation-2026-12-15/input-person-look00.jpg 与 input-outfit-blazer.png。
- 脚本：evidence/desktop-real-generation.mjs
- 记录：evidence/desktop-real-generation.txt
- 付费生成：1 次，从页面点击 Swap clothes，POST 到达本地 worker。没有拦截。

## 过程
1. 空态：Your photo 与 Outfit image 可见。同意框未勾选。按钮禁用。截图 01-desktop-empty.png。
2. 上传人物图：状态 person_uploaded，“Add an outfit image to continue.”
3. 再上传服装图、未勾选同意：状态 consent_required，“Check the confirmation box to continue.” 按钮仍禁用。
4. 勾选同意：状态 ready，“Ready. Select Swap clothes.” 按钮可用。
5. 点击 Swap clothes：状态 generating，“Creating your result… Keep this page open.” POST /api/swap 返回 202，job_id 3c00e1f951d94f7ab9584a556e7d7d25。
6. 约 48.0 秒后状态 success，“Your result is ready.” 结果图 src=/api/results/7f90eb56ecf043349caec183deb1438c，natural 881x1786。Download result 与 Try another outfit 在视口内。
7. 对照：左边原图是白 T 恤的成年女性，右边结果是同一人外穿米色西装外套。截图 09-desktop-compare.png。
8. 点击 Download result：得到 downloads/desktop/clothes-swap-result.png，2113148 bytes，sha256 e146f25a8ff129675aa0896b09f13ec58ee13a182e21e69f4a6483f0329a9712，与接口结果一致。Pillow 可完整解码，PNG 881x1786。

## 目视
结果是单张图。人物的脸、短卷发、金色耳环、白 T 恤、牛仔裤和浅灰背景与人物输入一致。外套为米色，翻领、纽扣和贴袋与服装图一致。不是输入图原样返回，也不是纯色图。

## 控制台
一条 404。/favicon.ico 本次 curl 为 404，与上次 P2 一致。无 pageerror。

## 下载失败态（模拟）
成功态会缓存结果 blob，下载时不再请求结果地址。因此在成功后把页面里的 URL.createObjectURL 改成抛错，再点 Download result。这是模拟，不是结果地址失败。
- 页面仍为 success，结果对照仍在。
- 提示：“The download didn't start. Please try again.”
- 下载目录为空。
- 这次页面的 POST /api/swap 被拦截，回放桌面真实 job，没有第二次付费生成。
- 截图 21-desktop-download-failure-sim.png。
