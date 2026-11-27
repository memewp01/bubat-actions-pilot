# Pamali Magrib — draft story (kit v2, 03_magrib)
Status: v2 PERBAIKAN (27 Nov 2026): s11 MCU 1.12->MS 1.06 + pose present->idle (tangan+topi terpotong, TERATASI); s01 kid z 8,2 / grandma z 7,0 + az 20->0 — KOREKSI: kamera di +z jadi z besar = LEBIH DEKAT, v2 awal salah arah, setelah dibalik kepala kid ~ grandma (TERATASI); s05 WS fov 50->44->40, push 1.0->1.1->1.15 + grandma neutral->happy (tokoh ~30% lebih besar, tidak marah lagi, TERATASI). Timeline nyata / voice / look TIDAK diubah.
Bahasa: Indonesia. Voice: Andra (pola ep2/ep3, Febri generate di ElevenLabs, 1 paragraf).
Light: Full, golden hour (sudah teruji di 02_sunset_crowd: golden vs siang dramatis, muka kerumunan tidak ungu).
Durasi target: ~65-70 detik. Kata: 137 (~1,9 kata/detik, pace Andra ep3).

## Naskah (12 shot)

1. Setiap magrib, anak-anak di kampung ini dilarang keluar. Katanya, ada setan yang suka nyulik anak kecil.
2. Namanya Sandekala. Atau Wewe Gombel, kata nenek.
3. Jadi tiap sore, sebelum azan, semua anak lari pulang dan sembunyi.
4. Padahal, tidak ada yang pernah melihat Sandekala itu. Tidak ada foto, tidak ada jejak.
5. Yang ada cuma ini. Matahari turun, langit oranye, lalu gelap dalam sepuluh menit.
6. Mata kita butuh waktu buat menyesuaikan. Lubang di jalan tidak kelihatan.
7. Anak kecil di pinggir jalan juga tidak kelihatan dari mobil.
8. Nyamuk pun mulai keluar jam segini.
9. Jadi orang tua dulu tidak bohong. Mereka cuma pakai cara paling cepat.
10. Takut-takuti anak, supaya pulang sebelum gelap.
11. Bukan setan yang menunggu di luar. Tapi gelapnya.
12. Jadi kalau azan magrib berbunyi, pulang. Bukan karena setan. Karena kamu tidak kelihatan.

## Fact-check
- Sandekala (Sunda): sande = bukan/salah + kala = waktu; pamali "Ulah kaluar pas magrib, pamali bisi diculik sandekala". Sumber: Info Bandung Barat; jurnal film Sandekala (Untag Surabaya).
- Wewe Gombel dipakai orang tua untuk menakuti anak agar tidak main saat senja; kepercayaan Candik Olo Surup Magrib, Kaliwungu Kudus. Sumber: proceeding UIN Sukoharjo (PICIS 2024).
- Hadis Bukhari-Muslim: tahan anak-anak saat sore/malam datang karena setan bertebaran; anjuran tutup pintu. Naskah TIDAK membantah hadis — framingnya: di balik cerita itu ada bahaya fisik nyata.
- Cahaya: magrib = transisi terang ke gelap, mata butuh adaptasi, jarak pandang turun, risiko tersandung/jatuh naik; anak kecil di pinggir jalan sulit terlihat pengemudi. Nyamuk (Aedes aegypti) paling aktif saat senja. Sumber: seputarbayi.web.id; primbon.web.id.
- TIDAK dipakai: klaim "spektrum merah = frekuensi jin" dari buku The Science of Shalat — itu pseudosains, bukan bukti.
- Sudah ada yang mirip: IG reel 15 Nov 2026 "PULANG DULU" (4 alasan: iman, adat, nyamuk, cahaya) dan FB claymation 24 Okt 2026 "MITOS VS FAKTA". Bedanya kita: bukan listicle 4 fakta, tapi satu twist — "bukan setan, tapi gelapnya" — dengan visual golden hour + tokoh anak & nenek.

## Plan (reuse kit v2 sebanyak mungkin)
- Cast dari library: kid (topi teal), grandma (gaun ungu, kacamata), youngman, woman, man — semua sudah ada di engine/chars.
- Sets: downtown street 1930-an + toko grocery (sudah ada di kit), TOD day di awal lalu golden di shot 5 (matahari turun) — transisi cahaya itu sendiri yang jadi visual utama.
- Kamera: 03_CAMERA_GRAMMAR — travelling, bukan motong, di shot transisi cahaya.
- Shot: 12 shot, ~5 detik tiap shot.
- Build: copy 01_example -> 03_magrib, edit timeline/stage/takes/set/look, cek stills, render Lite+Full, ukur, keep version (v1..v6 workflow).
