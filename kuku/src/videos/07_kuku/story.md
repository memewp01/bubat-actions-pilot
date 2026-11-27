# 07_kuku — Pamali Potong Kuku Malam Hari

Seri pamali #2 (lanjutan Magrib 03_magrib). Setting: kampung (set baru `engine/kits/kampung/`), senja/golden.
Pemeran: `sd` (anak SD, tokoh utama) + `haji` (Pak Haji, yang menjelaskan) + `pocong` (contoh hantu di s02 —
ganti kuntilanak atas permintaan Febri 27 Nov 19:45 WIB: kuntilanak kurang serem; kunti tetap di library).
TOD: day -> golden di tengah (saat "matahari turun" versi episode ini: lampu minyak menyala). Catatan engine: TIDAK ADA
TOD 'night' — hanya day/golden/workshop/indoor — jadi "malam" digambarkan sebagai senja golden,
sama seperti Magrib.

## Naskah (11 shot, 137 kata, voice nyata 67,24 detik)

s01 — "Di kampung ini, ada satu larangan yang tidak boleh dilanggar. Jangan potong kuku
malam hari."
s02 — "Katanya, umurmu bisa pendek. Rezeki seret. Di Kalimantan, kukumu bisa jadi hantu."
s03 — "Tapi pernah ada yang lihat kuku jadi hantu? Tidak ada fotonya. Tidak ada jejaknya."
s04 — "Zaman dulu, kampung ini belum ada listrik. Malam cuma diterangi lampu minyak."
s05 — "Dan gunting kuku belum ada. Orang potong kuku pakai pisau. Pakai silet."
s06 — "Gelap, tangan gemetar, pisau tajam. Satu gerakan salah, jarimu yang kepotong."
s07 — "Makanya orang tua melarang. Bukan karena hantu. Tapi karena takut jarimu berdarah."
s08 — "Dalam Islam pun, tidak ada larangannya. Potong kuku itu justru dianjurkan, supaya bersih."
s09 — "Jadi orang tua dulu tidak bohong. Mereka cuma pakai cara tercepat, supaya anaknya
tidak luka."
s10 — TWIST: "Bukan hantu yang mengambil kukumu. Tapi gelapnya."
s11 — "Jadi kalau mau potong kuku malam hari, pastikan lampunya terang. Atau tunggu sampai pagi."

## Fact-check

| Klaim di naskah | Sumber / status |
|---|---|
| Pamali Jawa: potong kuku malam hari → umur pendek, rezeki seret | KabarJawa (Primbon Jawa); Asatunews: "Analisis Deduktif Pamali Memotong Kuku pada Malam Hari" (Asyla dkk.) — tradisi lisan turun-temurun |
| Banjar: kuku yang dipotong bisa jadi hantu / diambil hantu | Jurnal UL M Banjarmasin (Jurnal Bahasa, Sastra dan Pembelajarannya Vol 14 No 1, 2024): "kuku yang dipotong akan berubah jadi hantu" |
| Sunda: "Ulah neukteukan kuku peuting-peuting" — bisa jatuh sakit/meninggal | Majalah 1000 Guru: pamali Sunda; logikanya penerangan buruk → teriris |
| Alasan rasional: dulu belum ada listrik, penerangan lampu minyak/obor/sentir; alat potong pisau/silet tajam → bisa melukai jari | KabarJawa; jurnal Banjar ("memotong kuku masih menggunakan pisau dan silet yang dianggap tajam dan dapat melukai jari"); Popbela |
| Islam: tidak ada dalil Al-Quran/hadits sahih yang melarang potong kuku malam hari; potong kuku dianjurkan untuk kebersihan; hari dianjurkan Jumat/Kamis/Senin (Imam Nawawi, Fathul Bari) | Asatunews / Daarut Tauhid |
| Jepang: potong kuku kaki malam hari → tidak bisa mendampingi orang tua lagi | Popbela (tidak dimasukkan ke naskah final — dipotong demi durasi; cadangan kalau Febri mau) |
| "Tidak ada foto/jejak kuku jadi hantu" | Klaim negatif yang aman: tidak ada bukti yang pernah tercatat; framing sama seperti Magrib ("tidak ada yang pernah melihat Sandekala") |

## Rencana build (setelah Febri setuju naskah)

1. Voice: Febri generate ElevenLabs (Andra, pola Magrib) -> voice.mp3 -> transcribe faster-whisper ->
   timeline nyata (pola 03_magrib: timeline.py + fix_timeline.py untuk caption dari kata naskah).
2. Code 07_kuku: stage (sd + haji + pocong di s02), takes, look TOD day->golden (switch 26 dtk, awal s05),
   set berganti per shot (kampung / Jadul s04 flashback + MOOD 0.55 / Rumah s05-s06), silet (SiletHand) s05-s06,
   solids gabungan kampung + rumah + jadul. Voice Andra 67,24 dtk FINAL (Febri konfirmasi 19:26 WIB);
   timeline nyata via timeline.py + fix_timeline.py (137 kata naskah, 57 caps, 0 mishearing Whisper).
3. QA pra-render (stills Full): framing, tangan sd utuh, peci/sarung haji terbaca di golden.
4. Render via GitHub Actions matrix (pola render-magrib-matrix.yml, 150 frame/chunk).
5. Rakit concat FILTER + re-encode, QA final, upload.md, serahkan ke Febri. Upload Drive hanya
   atas permintaan Febri.
