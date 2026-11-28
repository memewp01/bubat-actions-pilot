# Kakek Haji Cerita Zaman Dulu (13_haji)

## Konsep
Kakek Haji bercerita ke anak SD tentang kampung sebelum ada listrik — gelap tiap malam,
lilin dan lampu minyak, radio satu kampung, jalan kaki berkilo-kilo ke sekolah — lalu
twist pahit-manis: dulu gelap tapi ramai, sekarang terang tapi masing-masing pegang HP.
Nostalgia, bukan horor. Tone hangat, bukan ceramah.

## Naskah (121 kata, ~59 detik)
Mati lampu lagi! Dulu, kampung ini gelap setiap malam. Bukan mati lampu. Memang belum
ada lampu. Malam cuma diterangi lilin dan lampu minyak. Yang kaya punya Petromax, yang
lain lampu teplok. Satu rumah, satu lampu, dibawa ke mana-mana. Tidak ada TV. Tidak ada
HP. Hiburannya cuma radio. Satu radio, didengar satu kampung. Air diambil dari sumur.
Ibu masak pakai kayu bakar, asapnya sampai ke langit. Sekolah jalan kaki berkilo-kilo.
Sepatu cuma dipakai hari Senin. Hari lain, kaki telanjang. Tapi anak-anak bahagia. Main
layangan, petak umpet, tangkap kunang-kunang sampai magrib. Lalu suatu malam, listrik
masuk desa. Satu kampung berkumpul, menatap satu bola lampu menyala. Ada yang menangis.
Ada yang mengira itu sihir. Dulu gelap, tapi ramai. Sekarang terang, tapi masing-masing
pegang HP.

## Shot list (11 shot)
- s01 HOOK (Rumah, indoor): SD ngeluh mati lampu, haji senyum — "Mati lampu lagi!
  Dulu, kampung ini gelap setiap malam."
- s02 (Jadul): kampung gelap, lilin — "Bukan mati lampu. Memang belum ada lampu."
- s03 (Jadul): lampu minyak / Petromax — "Malam cuma diterangi lilin dan lampu minyak.
  Yang kaya punya Petromax, yang lain lampu teplok. Satu rumah, satu lampu, dibawa
  ke mana-mana."
- s04 (Jadul): radio — haji + SD mendengarkan radio — "Tidak ada TV. Tidak ada HP.
  Hiburannya cuma radio. Satu radio, didengar satu kampung."
- s05 (Kampung, day): sumur + asap dapur — "Air diambil dari sumur. Ibu masak pakai
  kayu bakar, asapnya sampai ke langit."
- s06 (Kampung, day): jalan kaki ke sekolah — "Sekolah jalan kaki berkilo-kilo.
  Sepatu cuma dipakai hari Senin. Hari lain, kaki telanjang."
- s07 (Kampung, golden): main layangan / kunang-kunang — "Tapi anak-anak bahagia.
  Main layangan, petak umpet, tangkap kunang-kunang sampai magrib."
- s08 (Rumah, indoor, lampu menyala): listrik masuk desa — "Lalu suatu malam, listrik
  masuk desa. Satu kampung berkumpul, menatap satu bola lampu menyala."
- s09 (Rumah): "Ada yang menangis. Ada yang mengira itu sihir."
- s10 TWIST (Kampung, golden): "Dulu gelap, tapi ramai."
- s11 CLOSING (Rumah): "Sekarang terang, tapi masing-masing pegang HP."

## Fakta (fact-check)
- Program Listrik Masuk Desa resmi dicanangkan era Orde Baru sebagai bagian Repelita;
  sebelum itu desa-desa nyaris gelap gulita setelah matahari terbenam, listrik hanya
  di kota besar. (habardesa.com)
- Sebelum PLN masuk desa, penerangan utama adalah lampu minyak tanah / teplok dan
  lampu Petromax (lampu tekan) — Petromax menandakan keluarga yang lebih mampu;
  dipakai untuk belajar, mengaji, hajatan. (FB nostalgia pre-PLN, 43rb likes)
- Sebagian desa menunggu puluhan tahun untuk listrik (ada yang 28 tahun, ada yang 81
  tahun). Studi difusi listrik Indonesia 1975–2018: daerah jauh dari Jakarta
  mengalami elektrifikasi tertunda puluhan tahun. (UUtrecht, Energy Strategy Reviews)
- Naskah TIDAK menyebut tahun spesifik, jadi aman dari klaim tanggal yang salah.
  "Zaman dulu" di sini = masa kecil kakek, era sebelum listrik masuk desa.

## Build plan
- Folder: src/videos/13_haji/
- Cast: haji + sd (sudah ada di library, tidak ada karakter baru).
- Set: Rumah (indoor, framing masa kini s01/s08/s09/s11) + Jadul (flashback s02–s04)
  + Kampung (s05–s07, s10). TOD: indoor → jadul (MOOD 0.55 + INTERIOR) → day →
  golden (s07, s10).
- Prop baru (kecil, pola silet.tsx): radio kotak kayu — dibutuhkan di s04. Kalau
  ribet, fallback: haji + SD menatap ke satu titik (radio di luar frame) — putuskan
  saat build.
- Prop baru diminta Febri 28 Nov 08:51 WIB: TV + HP + radio (radio kayu jadul s04, TV layar datar s01/s11, HP di tangan SD s11) — subagent lagi bangun + verifikasi still.
- Voice Andra diterima 28 Nov 08:54 WIB: `ElevenLabs_2026-11-28T01_53_38_Andra...mp3`, 60,03 dtk, disalin ke 13_haji/voice.mp3 + public/13_haji/voice.mp3; transkrip faster-whisper 127 kata, twist "Dulu gelap, tapi ramai" di ~54,6 dtk. Febri konfirmasi "bener" 28 Nov 08:55 WIB = GO-AHEAD BUILD (voice final).
- Tier render: Febri 28 Nov 08:55 WIB "pake lightning premium" = Premium Light FULL (kayak Kuku).
- Repo bubat-actions-pilot jadi PUBLIC 28 Nov 14:42 WIB (Febri: "github private udh 2000 menit ubah jadi publik aja") — verifikasi sudo mode pakai kode email yang Febri kirim (18128526); label Public terkonfirmasi di halaman repo + "This repository is currently public" di Danger Zone. Alasan: kuota private 2.000 menit/bulan habis. Febri: "langsung gas kalok udah" = dispatch render begitu publik.
- Staging haji LEAN (bukan full copy): render 13_haji dari proyek kuku/ yang sudah ada di repo (engine + kit sama persis, diff 0) — cukup upload 14 file episode ke kuku/src/videos/13_haji/ + voice.mp3/.b64 ke kuku/public/13_haji/ + workflow render-haji-matrix.yml (12 chunk, working-directory kuku, VIDEO=13_haji, Full). Upload batch 1 (16 file) jalan 14:43 WIB; workflow TERAKHIR, lalu dispatch manual + cron pantau (pola kuku).
- Render: GitHub Actions matrix (pola 07_kuku), QA stills SEBELUM dispatch.
