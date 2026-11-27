// 03_magrib v2 — Pamali Magrib. Staging: kid (topi teal) + grandma (gaun ungu, kacamata)
// tokoh utama. Shot s01-s12 = 12 kalimat naskah (lihat story.md / timeline.ts).
// Hanya Who yang ada di engine/chars/charparts.ts: kid, grandma, youngman, woman, man.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    // s01 "Setiap magrib, anak-anak dilarang keluar..." — siang, kid main, grandma di depan toko
    // v2b: KOREKSI ARAH Z — kamera duduk di +z (solveFit: C = anchor - d*fwd, fwd ~ -z), jadi z BESAR =
    // LEBIH DEKAT ke kamera. v2 awal salah arah (grandma 8,2 malah makin besar). Sekarang kid z 8,2
    // (depan) + grandma z 7,0 (belakang) supaya ukuran di frame seimbang (kid scale 0,64 vs grandma 0,95).
    case 's01': P.push({who: 'kid', p: [-0.6, 0, 8.2], ...seq(lf, [[0, 'idle', 'happy'], [20, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'grandma', p: [0.8, 0, 7.0], act: 'idle', expr: 'smug'}); break;
    // s02 "Namanya Sandekala. Atau Wewe Gombel, kata nenek." — grandma menunjuk, kid ketakutan
    case 's02': P.push({who: 'grandma', p: [0.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'smug'], [15, 'point', 'smug']])}); P.push({who: 'kid', p: [-0.6, 0, 7.4], act: 'idle', expr: 'worried'}); break;
    // s03 "Jadi tiap sore, semua anak lari pulang..." — kerumunan anak lari (reuse pola 02_sunset_crowd)
    case 's03': P.push({who: 'kid', p: [-1.2 + lf * 0.004, 0, 7.4], act: 'walk', expr: 'worried'}); P.push({who: 'youngman', p: [-0.4 + lf * 0.004, 0, 7.5], act: 'walk', expr: 'happy'}); P.push({who: 'woman', p: [0.4 + lf * 0.004, 0, 7.7], act: 'walk', expr: 'happy'}); P.push({who: 'man', p: [1.2 + lf * 0.004, 0, 7.5], act: 'walk', expr: 'worried'}); break;
    // s04 "Padahal, tidak ada yang pernah melihat Sandekala itu..." — kid sendirian, menoleh cari-cari
    case 's04': P.push({who: 'kid', p: [-0.2, 0, 7.4], ...seq(lf, [[0, 'lookSide', 'surprised'], [40, 'think', 'worried']]), gaze: 'cam'}); break;
    // s05 "Yang ada cuma ini. Matahari turun..." — TOD day->golden di tengah shot (26 dtk)
    // v2: grandma expr neutral -> happy (neutral terbaca marah di still v1)
    case 's05': P.push({who: 'kid', p: [-0.6, 0, 7.4], act: 'idle', expr: 'neutral', gaze: 'cam'}); P.push({who: 'grandma', p: [0.8, 0, 7.6], act: 'idle', expr: 'happy'}); break;
    // s06 "Mata kita butuh waktu buat menyesuaikan..." — kid jalan pelan, sempoyongan
    case 's06': P.push({who: 'kid', p: [-0.6, 0, 7.4], ...seq(lf, [[0, 'walk', 'worried'], [30, 'tiredWalk', 'worried']])}); break;
    // s07 "Anak kecil di pinggir jalan juga tidak kelihatan dari mobil." — kid di pinggir jalan, mobil parkir di belakang
    case 's07': P.push({who: 'kid', p: [1.5, 0, 7.4], act: 'idle', expr: 'worried', gaze: 'cam'}); break;
    // s08 "Nyamuk pun mulai keluar jam segini." — kid mengusir (v2: tambah prop nyamuk)
    case 's08': P.push({who: 'kid', p: [-0.6, 0, 7.4], ...seq(lf, [[0, 'idle', 'tired'], [15, 'think', 'tired']])}); break;
    // s09 "Jadi orang tua dulu tidak bohong..." — grandma menjelaskan, kid mendengarkan
    case 's09': P.push({who: 'grandma', p: [0.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'proud'], [15, 'present', 'proud']]), gaze: 'cam'}); P.push({who: 'kid', p: [-0.6, 0, 7.4], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
    // s10 "Takut-takuti anak, supaya pulang sebelum gelap." — kid + grandma jalan pulang
    case 's10': P.push({who: 'kid', p: [-0.6 + lf * 0.003, 0, 7.4], act: 'walk', expr: 'happy'}); P.push({who: 'grandma', p: [0.8 + lf * 0.003, 0, 7.6], act: 'walk', expr: 'happy'}); break;
    // s11 TWIST "Bukan setan yang menunggu di luar. Tapi gelapnya." — close-up kid ke kamera
    // v2: pose 'present' (lengan terbentang, tangan terpotong di MCU v1) -> 'idle' lengan rapat
    case 's11': P.push({who: 'kid', p: [-0.3, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud']]), gaze: 'cam'}); P.push({who: 'grandma', p: [0.9, 0, 7.7], act: 'idle', expr: 'happy'}); break;
    // s12 "Jadi kalau azan magrib berbunyi, pulang..." — kid melambai ke kamera, grandma di samping
    case 's12': P.push({who: 'kid', p: [-0.6, 0, 7.4], ...seq(lf, [[0, 'idle', 'happy'], [20, 'wave', 'grin']]), gaze: 'cam'}); P.push({who: 'grandma', p: [0.8, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
