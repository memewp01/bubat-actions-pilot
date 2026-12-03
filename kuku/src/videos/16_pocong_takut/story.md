# Pocong Takut Sama Anak Kecil (16_pocong_takut)

## Konsep
Komedi horor, ~60 detik, 11 shot. Pocong muncul mau menakuti anak SD yang pulang main sore — tapi anaknya malah ngakak, pocongnya yang minder dan trauma. Cast: `pocong` + `sd`. Set: Kampung (golden → gelap). Tier: Premium Light Full (sama seperti Kuku + Haji).
Twist: "Yang serem itu bukan pocongnya. Tapi ketawanya si anak."

## Naskah (satu paragraf, untuk ElevenLabs Andra)
Malam itu, di ujung jalan kampung, ada pocong yang baru bangun. Dia sudah latihan semalaman: melotot, mengerang, dan melompat paling seram. Malam ini, dia mau menakuti anak kecil yang pulang main. "Aku pocong!" katanya dengan suara serak. "Takut kan?" Anak itu diam sebentar... lalu ngakak. "HAHAHA! Pocong kok lucu sih! Lompatnya kayak kelinci!" Pocong itu bingung. Dia melotot lebih keras, mengerang lebih serak. Anak itu malah ketawa lebih keras. "Ayo main petak umpet!" Pocong itu sembunyi di balik pohon pisang, ketahuan terus. Dia capek, minder, dan akhirnya lompat pulang sambil... tersandung akar. Besoknya, pocong itu tidak berani keluar lagi. Soalnya yang serem itu bukan pocongnya. Tapi ketawanya si anak.

## Shot list (11 shot, estimasi dari naskah ~130 kata ≈ 62 detik)
- s01 — Kampung golden, SD jalan pulang main, senyum santai.
- s02 — Pocong muncul dari balik pohon pisang (pose bounce), muka serem.
- s03 — Pocong: "Aku pocong! Takut kan?" (CU pocong, mata melotot).
- s04 — SD diam sebentar... lalu NGAKAK (CU SD ketawa).
- s05 — SD: "HAHAHA! Pocong kok lucu sih! Lompatnya kayak kelinci!" (MS, SD nunjuk pocong sambil ketawa).
- s06 — Pocong bingung, melotot lebih keras, mengerang (CU pocong).
- s07 — SD ngajak main petak umpet (MS dua karakter).
- s08 — Pocong sembunyi di balik pohon pisang, SD langsung nemu (FS kampung).
- s09 — Pocong capek + minder, duduk lemas, lalu lompat pulang dan tersandung akar (bounce, hati-hati pose: idle/bounce saja, jangan walk/run).
- s10 — TWIST: SD teriak "Besok main lagi ya!" sambil ketawa; pocong lompat menjauh.
- s11 — Closing: SD ketawa, caption twist "Yang serem itu bukan pocongnya. Tapi ketawanya si anak."

## Catatan build
- Pocong: pose AMAN idle + bounce saja (walk/run bikin ujung kafan tenggelam). Ekspresi pocong tidak berpengaruh (wajah dilukis di hat layer) — pakai neutral.
- SD: scale 0,60, ekspresi laugh/happy di shot ketawa.
- TOD: golden (sore → malam). Set Kampung; pohon pisang sudah ada di set (7 pohon).
- Voice: Andra, pola episode sebelumnya (Febri generate di ElevenLabs, kirim mp3 balik).
- Build: timeline.py + fix_timeline.py → QA pra-render 11 shot → render GitHub Actions (repo publik, 12 chunk) → rakit + QA final → Drive publik kalau Febri minta.

## Status
- 3 Des 2026 06:38 WIB: Febri pilih ide ini dari 5 opsi. Naskah ditulis, menunggu voice Andra dari Febri.
- 3 Des 2026 06:49 WIB: voice Andra diterima (54,204 dtk, 112 kata Whisper), Febri konfirmasi "bener" 06:50 WIB.
- 3 Des 2026 ~07:00 WIB: BUILD + QA PRA-RENDER SELESAI (tier Full). Timeline: 109 kata naskah, 50 caps, total 1627 frame (54,204 dtk × 30fps). Batas shot (dtk): s01 0, s02 5.16, s03 11.18, s04 19.58, s05 22.9, s06 27.36, s07 32.16, s08 36.2, s09 40.12, s10 TWIST 46.12, s11 51.88. "HAHAHA!" (s05) adalah tawa tanpa kata Whisper — diberi timing manual [22.9, 23.42] (celah antar kata). 0 mishearing Whisper tersisa di caption. QA pra-render Full 11/11 shot LOLOS setelah 2 ronde: ronde 1 ketemu 2 cacat — (1) s05 key MS cuma sd → pocong tidak terlihat, SD nunjuk ke ruang kosong (diperbaiki: key kedua jadi MS ['sd','pocong']); (2) caption s07 menampilkan kata shot berikutnya "umpet! pocong itu" 1 dtk lebih awal — penyebab: regex pemenggal caption tidak mengenali tanda baca yang bersembunyi di balik tanda kutip penutup (`umpet!"` berakhiran `"`, bukan `!`) (diperbaiki: regex `[,.?!;:]["']?$` + guard cap tidak boleh nyeberang batas shot; caps 47 → 50). Ronde 2: s05 + s07 terverifikasi lolos. tsc: 0 error baru (462 total vs baseline haji 486). MENUNGGU go-ahead Febri untuk dispatch render GitHub Actions (repo publik, ~11 chunk × 150 frame).
