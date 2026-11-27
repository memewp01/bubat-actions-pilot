// 07_kuku — Pamali Potong Kuku Malam Hari. Staging: sd (anak SD, tokoh utama) + haji
// (Pak Haji, yang menjelaskan) + pocong (contoh hantu di shot mitos s02 — BUKAN kuntilanak;
// Febri: kuntilanak kurang serem, ganti pocong). Shot s01-s11 = 11 kalimat naskah
// (lihat story.md / timeline.ts). Set berganti per shot di set.tsx (kampung / jadul / rumah).
// Hanya Who yang ada di engine/chars/charparts.ts: sd, haji, pocong.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    // s01 "Di kampung ini, ada satu larangan..." — hook siang, sd present ke kamera
    case 's01': P.push({who: 'sd', p: [-0.2, 0, 7.4], ...seq(lf, [[0, 'idle', 'happy'], [20, 'present', 'proud']]), gaze: 'cam'}); break;
    // s02 "Katanya, umurmu bisa pendek. Rezeki seret. Di Kalimantan, kukumu bisa jadi hantu."
    // — pocong muncul sebagai contoh hantu, sd ketakutan di sampingnya
    case 's02': P.push({who: 'pocong', p: [-0.9, 0, 7.4], act: 'idle', expr: 'neutral'}); P.push({who: 'sd', p: [0.9, 0, 7.6], act: 'idle', expr: 'worried', gaze: 'cam'}); break;
    // s03 "Tapi pernah ada yang lihat kuku jadi hantu? Tidak ada fotonya. Tidak ada jejaknya."
    // — sd sendirian, menoleh cari-cari
    case 's03': P.push({who: 'sd', p: [-0.2, 0, 7.4], ...seq(lf, [[0, 'lookSide', 'surprised'], [40, 'think', 'worried']]), gaze: 'cam'}); break;
    // s04 "Zaman dulu, kampung ini belum ada listrik. Malam cuma diterangi lampu minyak."
    // — FLASHBACK set Jadul (gelap, lilin): haji bercerita, sd mendengarkan
    // v2: pose 'present' memotong tangan di FS + MS (lengan keluar frame) -> 'idle' saja;
    // posisi dirapatkan (haji -0.5, sd 0.6) supaya tidak mepet tepi.
    case 's04': P.push({who: 'haji', p: [-0.5, 0, 7.4], act: 'idle', expr: 'proud', gaze: 'cam'}); P.push({who: 'sd', p: [0.6, 0, 7.6], act: 'idle', expr: 'worried'}); break;
    // s05 "Dan gunting kuku belum ada. Orang potong kuku pakai pisau. Pakai silet."
    // — DALAM RUMAH senja: sd pegang silet (pose push, SetAfter tempel SiletHand)
    case 's05': P.push({who: 'sd', p: [-0.2, 0, 7.4], act: 'push', expr: 'worried', gaze: 'cam'}); break;
    // s06 "Gelap, tangan gemetar, pisau tajam. Satu gerakan salah, jarimu yang kepotong."
    // — DALAM RUMAH senja: sd pegang silet, close-up tangan di tengah shot (takes.ts)
    case 's06': P.push({who: 'sd', p: [-0.2, 0, 7.4], act: 'push', expr: 'worried', gaze: 'cam'}); break;
    // s07 "Makanya orang tua melarang. Bukan karena hantu. Tapi karena takut jarimu berdarah."
    // — haji menjelaskan, sd mendengarkan
    case 's07': P.push({who: 'haji', p: [0.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'proud'], [15, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'sd', p: [-0.6, 0, 7.4], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
    // s08 "Dalam Islam pun, tidak ada larangannya. Potong kuku itu justru dianjurkan, supaya bersih."
    // — haji menjelaskan (MS), sd mendengarkan
    case 's08': P.push({who: 'haji', p: [0.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'proud'], [15, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'sd', p: [-0.6, 0, 7.4], act: 'idle', expr: 'happy'}); break;
    // s09 "Jadi orang tua dulu tidak bohong. Mereka cuma pakai cara tercepat, supaya anaknya tidak luka."
    // — haji + sd jalan pelan, suasana hangat senja
    // v2: posisi awal dirapatkan + drift 0.003 -> 0.002 — v1 haji nyaris keluar tepi kanan di akhir jalan.
    case 's09': P.push({who: 'haji', p: [0.6 + lf * 0.002, 0, 7.6], act: 'walk', expr: 'happy'}); P.push({who: 'sd', p: [-0.5 + lf * 0.002, 0, 7.4], act: 'walk', expr: 'happy'}); break;
    // s10 TWIST "Bukan hantu yang mengambil kukumu. Tapi gelapnya." — MS sd ke kamera
    case 's10': P.push({who: 'sd', p: [-0.3, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud']]), gaze: 'cam'}); P.push({who: 'haji', p: [0.9, 0, 7.7], act: 'idle', expr: 'happy'}); break;
    // s11 "Jadi kalau mau potong kuku malam hari, pastikan lampunya terang. Atau tunggu sampai pagi."
    // — penutup: sd melambai ke kamera, haji di samping
    // v2: posisi dirapatkan (sd -0.5, haji 0.7) — v1 FS az20 membuat sd kecil di tepi kiri.
    case 's11': P.push({who: 'sd', p: [-0.5, 0, 7.4], ...seq(lf, [[0, 'idle', 'happy'], [20, 'wave', 'grin']]), gaze: 'cam'}); P.push({who: 'haji', p: [0.7, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
