# Relay generation check, 2026-12-15 (local only, not deployed)

Local worker: 127.0.0.1:8787. Key supplied via temp env file outside the repo (deleted afterwards). Key not recorded.

- Health: generation_configured true.
- Rejections still hold: no consent 403, consent=false 403, missing person/outfit 400, bad type 415 (declared and magic-byte), unknown result 404.
- Attempt 0 (01:04 Asia/Shanghai): failed in 32 ms with network_error on both paths. Cause was local: Workers fetch rejects redirect:"error". The requests never left the worker, so no provider call was made. Fixed by using redirect:"manual".
- Attempt 1 (01:05:53 Asia/Shanghai): person = Drape public look00.jpg (adult woman, white tee, jeans), outfit = Drape public blazer.png (adult woman, beige blazer).
  - POST /api/swap -> 202 queued in 0.086 s; job finished in background (waitUntil).
  - responses / gpt-6.1-sol -> HTTP 502, code upstream_error, no image (9.9 s).
  - fallback images/edits / gpt-image-2 -> HTTP 200, image returned.
  - Poll GET /api/swap/:job_id -> 200 succeeded, result_url /api/results/cd7d6f1acb63479d91e85c60c78eeb05. Total 33.2 s (under the 120 s client timeout).
  - GET result -> 200, image/png, 1024x1536, 1,988,953 bytes, sha256 65c4c8e8d717f7b5cc070cc9622baa0447d21785fa263dec8baf90a7da02ac0e.
  - Visual: single image of the look00 woman (same face, bob hair, gold hoops, white tee, jeans, gray background) wearing the beige blazer. Not a collage.

Not a QA/SEO/Compliance GO or launch approval.
