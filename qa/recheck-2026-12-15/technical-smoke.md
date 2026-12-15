# ai clothes swap · 本地 QA 复验 · 技术 smoke

- 时间：2026-12-15 10:11–10:15 Asia/Shanghai
- 目标：http://127.0.0.1:8787
- HEAD：65b1cd2e57965195f14d934e92482600bd5a2d32
- Drape：b569f4008ab0997b771ff04bb8c8a384ad5924cd
- OutfitShift：ac4b4b7b6e53c142a3dfb3b2bf7c855eee328ccc
- 原始记录：evidence/api-checks.txt

## 结果
- GET /api/health：200，`{"generation_configured":true}`
- 上次 relay 任务 GET /api/swap/3ec5dbc69d7d41ecb376a88a57ec5aa7：404 not_found
- 上次结果 GET /api/results/cd7d6f1acb63479d91e85c60c78eeb05：404。磁盘文件 qa/relay-generation-2026-12-15/result.png 的 sha256 仍为 65c4c8e8d717f7b5cc070cc9622baa0447d21785fa263dec8baf90a7da02ac0e，但本地结果接口已不能返回它。因此没有用这份旧结果做页面回放。
- / ：200，sha256 cb06ccd8d47316bf6060dc22fb471356c5449aa605787d1fc6360cec52954b09
- /privacy 与 /privacy.html：200，sha256 757989d57345e979503960d03a748ef055c782c9f266c71207d3fc17c763825e
- /terms 与 /terms.html：200，sha256 01fb5120443f1c664b431442a815e7a9eacde9091fff255331294edcd39da772
- /favicon.ico：404
- /checkout、/pricing、/does-not-exist：404
- 无同意字段的空 POST /api/swap：400 missing_person_image。这不是同意拒绝用例，本次没有为同意拒绝再提交图片。
- PAYMENTS_ENABLED = "false"
- 额度：代码注释仍写 quota.quota_limit pending，不发出 quota_reached
- 保留：retention.duration_days pending；结果在内存中

## 本次真实生成
- 桌面页面提交 1 次 POST /api/swap，返回 202 queued，job 3c00e1f951d94f7ab9584a556e7d7d25
- 轮询后 succeeded，result_url /api/results/7f90eb56ecf043349caec183deb1438c
- 结果 PNG 881x1786，2113148 bytes，sha256 e146f25a8ff129675aa0896b09f13ec58ee13a182e21e69f4a6483f0329a9712
- 复验结束时该 job 仍为 200 succeeded
