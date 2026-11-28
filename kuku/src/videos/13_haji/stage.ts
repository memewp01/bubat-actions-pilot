// 13_haji — Kakek Haji Cerita Zaman Dulu. Staging: haji (kakek yang bercerita) + sd
// (anak SD yang mendengarkan). 11 shot = 11 kalimat naskah (lihat story.md / timeline.ts).
// Set berganti per shot di set.tsx (Rumah masa kini / Jadul flashback / Kampung).
// Hanya Who yang ada di engine/chars/charparts.ts: haji, sd.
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
    // s01 HOOK "Mati lampu lagi! Dulu, kampung ini gelap setiap malam." — Rumah masa kini,
    // mati lampu: sd mengeluh, haji tersenyum mau bercerita
    case 's01': P.push({who: 'sd', p: [-0.5, 0, 7.4], act: 'idle', expr: 'worried', gaze: 'cam'}); P.push({who: 'haji', p: [0.7, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
    // s02 "Bukan mati lampu. Memang belum ada lampu." — FLASHBACK Jadul: haji bercerita, sd mendengarkan
    case 's02': P.push({who: 'haji', p: [-0.5, 0, 7.4], act: 'idle', expr: 'proud', gaze: 'cam'}); P.push({who: 'sd', p: [0.6, 0, 7.6], act: 'idle', expr: 'worried'}); break;
    // s03 "Malam cuma diterangi lilin dan lampu minyak. Yang kaya punya Petromax..." — Jadul
    case 's03': P.push({who: 'haji', p: [-0.5, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud'], [15, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'sd', p: [0.6, 0, 7.6], act: 'idle', expr: 'happy'}); break;
    // s04 "Tidak ada TV. Tidak ada HP. Hiburannya cuma radio. Satu radio, didengar satu kampung."
    // — Jadul: haji + sd mendengarkan radio di atas meja (RadioProp di SetAfter)
    // v2: posisi dirapatkan ke tepi (haji -0.9, sd 0.9) — v1 haji -0.5 menutupi radio
    // (RADIO_POS x -0.5) di FS, radio tidak terlihat sama sekali.
    case 's04': P.push({who: 'haji', p: [-0.9, 0, 7.4], act: 'idle', expr: 'proud', gaze: 'cam'}); P.push({who: 'sd', p: [0.9, 0, 7.6], act: 'idle', expr: 'happy'}); break;
    // s05 "Air diambil dari sumur. Ibu masak pakai kayu bakar, asapnya sampai ke langit."
    // — Kampung siang: haji + sd berdiri di jalan kampung
    case 's05': P.push({who: 'haji', p: [0.8, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'}); P.push({who: 'sd', p: [-0.6, 0, 7.4], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
    // s06 "Sekolah jalan kaki berkilo-kilo. Sepatu cuma dipakai hari Senin. Hari lain, kaki telanjang."
    // — Kampung siang: haji + sd jalan pelan (drift kecil, pola s09 07_kuku)
    case 's06': P.push({who: 'haji', p: [0.6 + lf * 0.002, 0, 7.6], act: 'walk', expr: 'happy'}); P.push({who: 'sd', p: [-0.5 + lf * 0.002, 0, 7.4], act: 'walk', expr: 'happy'}); break;
    // s07 "Tapi anak-anak bahagia. Main layangan, petak umpet, tangkap kunang-kunang sampai magrib."
    // — Kampung golden: sd semangat, haji tersenyum
    case 's07': P.push({who: 'sd', p: [-0.2, 0, 7.4], ...seq(lf, [[0, 'idle', 'happy'], [20, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'haji', p: [0.9, 0, 7.7], act: 'idle', expr: 'happy'}); break;
    // s08 "Lalu suatu malam, listrik masuk desa. Satu kampung berkumpul, menatap satu bola lampu menyala."
    // — Rumah senja (lampu menyala): haji + sd menatap ke atas
    case 's08': P.push({who: 'haji', p: [0.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'proud'], [15, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'sd', p: [-0.6, 0, 7.4], act: 'idle', expr: 'surprised', gaze: 'cam'}); break;
    // s09 "Ada yang menangis. Ada yang mengira itu sihir." — Rumah: haji menjelaskan, sd heran
    case 's09': P.push({who: 'haji', p: [0.8, 0, 7.6], act: 'idle', expr: 'proud', gaze: 'cam'}); P.push({who: 'sd', p: [-0.6, 0, 7.4], act: 'idle', expr: 'surprised'}); break;
    // s10 TWIST "Dulu gelap, tapi ramai." — Kampung golden: MS sd ke kamera, haji di samping
    case 's10': P.push({who: 'sd', p: [-0.3, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud']]), gaze: 'cam'}); P.push({who: 'haji', p: [0.9, 0, 7.7], act: 'idle', expr: 'happy'}); break;
    // s11 CLOSING "Sekarang terang, tapi masing-masing pegang HP." — Rumah: sd pegang HP
    // (pose push, HpHand di SetAfter), haji di samping
    case 's11': P.push({who: 'sd', p: [-0.2, 0, 7.4], act: 'push', expr: 'worried', gaze: 'cam'}); P.push({who: 'haji', p: [0.7, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
