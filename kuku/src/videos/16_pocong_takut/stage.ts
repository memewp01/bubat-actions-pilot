// 16_pocong_takut — Pocong Takut Sama Anak Kecil. Komedi horor: pocong mau menakuti
// anak SD, anaknya malah ngakak, pocongnya yang minder dan trauma. Cast: pocong + sd.
// 11 shot = 11 kelompok kalimat naskah (lihat story.md / timeline.ts).
// POCONG: pose AMAN idle + bounce SAJA (walk/run bikin ujung kafan tenggelam ke tanah);
// ekspresi pocong selalu 'neutral' (wajah dilukis di hat layer, ekspresi tidak berpengaruh).
// SD ketawa pakai expr 'grin' (tidak ada 'laugh' di engine), senyum pakai 'happy'.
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
    // s01 "Malam itu, di ujung jalan kampung, ada pocong yang baru bangun." — Kampung
    // golden: sd jalan pulang main, santai (pocong baru diperkenalkan lewat narasi)
    case 's01': P.push({who: 'sd', p: [-0.2, 0, 7.4], act: 'walk', expr: 'happy', gaze: 'cam'}); break;
    // s02 "Dia sudah latihan semalaman: melotot, mengerang, dan melompat paling seram."
    // — pocong muncul dari balik pohon pisang, melompat (bounce)
    case 's02': P.push({who: 'pocong', p: [-0.4, 0, 7.4], act: 'bounce', expr: 'neutral', gaze: 'cam'}); break;
    // s03 "Malam ini, dia mau menakuti anak kecil yang pulang main. 'Aku pocong! Takut kan?'"
    // — CU pocong, mata melotot, suara serak
    case 's03': P.push({who: 'pocong', p: [-0.2, 0, 7.4], act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    // s04 "Anak itu diam sebentar... lalu ngakak." — CU sd ketawa ngakak
    case 's04': P.push({who: 'sd', p: [-0.2, 0, 7.4], act: 'idle', expr: 'grin', gaze: 'cam'}); break;
    // s05 "'HAHAHA! Pocong kok lucu sih! Lompatnya kayak kelinci!'" — sd nunjuk pocong
    // sambil ketawa, pocong di samping bingung
    case 's05': P.push({who: 'sd', p: [-0.7, 0, 7.4], act: 'point', expr: 'grin', gaze: 'cam'}); P.push({who: 'pocong', p: [0.7, 0, 7.6], act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    // s06 "Pocong itu bingung. Dia melotot lebih keras, mengerang lebih serak." — CU pocong
    case 's06': P.push({who: 'pocong', p: [-0.2, 0, 7.4], act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    // s07 "Anak itu malah ketawa lebih keras. 'Ayo main petak umpet!'" — sd ngajak main,
    // pocong pasrah di samping
    case 's07': P.push({who: 'sd', p: [-0.7, 0, 7.4], ...seq(lf, [[0, 'idle', 'grin'], [20, 'present', 'grin']]), gaze: 'cam'}); P.push({who: 'pocong', p: [0.7, 0, 7.6], act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    // s08 "Pocong itu sembunyi di balik pohon pisang, ketahuan terus." — FS kampung:
    // pocong di kiri (dekat pohon), sd di kanan langsung nemu
    case 's08': P.push({who: 'pocong', p: [-1.2, 0, 7.4], act: 'idle', expr: 'neutral', gaze: 'cam'}); P.push({who: 'sd', p: [0.9, 0, 7.6], act: 'idle', expr: 'grin', gaze: 'cam'}); break;
    // s09 "Dia capek, minder, dan akhirnya lompat pulang sambil... tersandung akar."
    // — pocong lemas lalu lompat pulang (bounce); sd nonton sambil ketawa
    case 's09': P.push({who: 'pocong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'idle', 'neutral'], [30, 'bounce', 'neutral']]), gaze: 'cam'}); P.push({who: 'sd', p: [0.9, 0, 7.6], act: 'idle', expr: 'grin', gaze: 'cam'}); break;
    // s10 TWIST "Besoknya, pocong itu tidak berani keluar lagi. Soalnya yang serem itu
    // bukan pocongnya." — MS sd ketawa, pocong lompat menjauh di belakang
    case 's10': P.push({who: 'sd', p: [-0.3, 0, 7.4], act: 'idle', expr: 'grin', gaze: 'cam'}); P.push({who: 'pocong', p: [1.0, 0, 7.7], act: 'bounce', expr: 'neutral'}); break;
    // s11 CLOSING "Tapi ketawanya si anak." — sd sendirian ketawa ke kamera (pocong
    // sudah tidak berani keluar lagi)
    case 's11': P.push({who: 'sd', p: [-0.2, 0, 7.4], act: 'idle', expr: 'grin', gaze: 'cam'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
