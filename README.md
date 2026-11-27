# Perang Bubat ep2 — GitHub Actions render pilot (PRIVATE)

Pilot repo: render **satu chunk** (150 frame, `ShortEp2`, 1080p) di
GitHub-hosted runner, untuk mengukur apakah Actions lebih cepat dari VM
lokal yang sering restart.

- Baseline lokal: chunk 1 (frame 0–149) makan **~62 menit** (25 Nov 2026,
  15:21 → 16:23 WIB), hasil `part1.mp4` 4,2 MB.
- Workflow: `.github/workflows/render-chunk-pilot.yml` — push ke `main`
  langsung render frame 0–149; `workflow_dispatch` bisa pilih frame lain.
- Hasil render di-upload sebagai artifact `chunk-0-149` (retensi 7 hari).

Catatan:

- `src/engine/Captions.tsx` di sini versi **asli** (`loadFont` dari
  `@remotion/google-fonts`); versi lokal di VM pakai font Montserrat yang
  di-install manual karena proxy sandbox memblokir fonts.gstatic.com.
  Di runner GitHub internet terbuka, jadi font asli yang dipakai.
- `public/ep2/voice.mp3` disimpan sebagai `voice.mp3.b64` (base64 text)
  karena push snapshot hanya menerima file UTF-8; workflow men-decode
  sebelum render. Isinya voice Andra (ElevenLabs) yang sama dengan lokal.
- Repo ini privat. Jangan di-publish: berisi naskah, timing, dan voice
  episode 2.
