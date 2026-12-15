# ai clothes swap · 本地 QA 复验 · 手机 390×844

- 视口：390×844，isMobile 与 hasTouch 打开。不是真机。
- 脚本：evidence/mobile-replay-and-download-failure.mjs
- 记录：evidence/mobile-replay-and-download-failure.txt
- 方法：页面上传两张成年人样例并点击 Swap clothes。测试浏览器拦截这次 POST /api/swap，不让它到达 worker，并回复 202 queued，job 为本次桌面真实生成的 3c00e1f951d94f7ab9584a556e7d7d25。之后页面真实轮询本地 GET /api/swap/:job_id，并从本地 GET /api/results/7f90eb56ecf043349caec183deb1438c 取回结果字节。没有替换图片。手机没有产生第二次付费生成。

## 过程
1. 空态首屏：Your photo 与 Outfit image 的选择按钮可见。Outfit 辅助说明在首屏底部被截断。scrollWidth=390，无横向溢出。截图 50-mobile-empty.png。
2. 上传人物图后，状态为 person_uploaded。当前视口仍停在人物预览。
3. 再上传服装图后，状态变为 consent_required。截图 51 与 52 的可见区域相同，因为服装槽在下方；状态文字证明两张都已选中。
4. 勾选同意后，页面滚到服装预览、已勾选同意和可用的 Swap clothes。截图 53-mobile-ready.png。
5. 点击后进入 success。刚完成时 scrollY=1871。状态 “Your result is ready.” 在视口底部可见。结果对照 top=-1536，Download result top=-1239，都在视口上方。截图 54-mobile-success-viewport.png 顶部露出的是已选服装预览的下半部分，不是结果图。
6. 向上滚动后，原图与结果对照、Download result、Try another outfit 都完整可见。截图 56-mobile-success-compare.png。
7. 点击 Download result：downloads/mobile/clothes-swap-result.png，2113148 bytes，sha256 e146f25a8ff129675aa0896b09f13ec58ee13a182e21e69f4a6483f0329a9712，与桌面下载和接口结果相同。Pillow 可解码。

## 下载失败态（模拟）
同样拦截 POST，回放同一真实 job。成功后让 URL.createObjectURL 抛错，再点 Download result。
- 提示：“The download didn't start. Please try again.” 在对照下方、下载按钮上方，完整可见。
- 结果对照仍在。下载目录为空。
- 截图 59-mobile-download-failure-sim.png。

## Outfit 格式错误
390×844 停在页顶，上传 unsupported.gif。错误句位置约 y 820–859，视口高 844，fullyInView=false。截图 60 只看到 “This file type isn't supported. Choose a JPG,”。红色 Outfit 槽和 “Choose another file” 可见。下滑约 140 px 后，截图 61 显示整句 “This file type isn't supported. Choose a JPG, PNG, or WebP image.” 与上次 P2 相同，可发现，不作为当前返修。
