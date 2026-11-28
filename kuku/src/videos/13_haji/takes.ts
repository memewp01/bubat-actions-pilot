// 13_haji — Kakek Haji Cerita Zaman Dulu. Camera: 11 takes = 11 kalimat naskah.
// Grammar (03_CAMERA_GRAMMAR): push-in default, travel antar-subjek (bukan motong),
// kamera tidak pernah diam. Flashback Jadul s02-s04, transisi day->golden di s07,
// twist s10 push-in ke MS sd, closing s11 CU ke tangan sd (HP harus terbaca, pola silet).
// Keys pakai SHOT_REAL (detik), TANPA T() — kata di timeline ini sudah final (fix_timeline.py).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  radio: [[-0.5, 0.62, 6.0], 0.3],
  tv: [[1.2, 0.95, -2.5], [0.85, 0.5, 0.3]],
};
export const TAKES: Take[] = [
  {name: 's01', why: 'hook: mati lampu di rumah masa kini — FS sd+haji, lalu CU TV mati di dinding', keys: [
    K(R.s01, ['sd', 'haji'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s01 + 2.5, 'prop:tv', 'CU', 0, 4, 40, {push: 1.0})]},
  {name: 's02', why: 'FLASHBACK jadul: haji bercerita — FS lalu MS haji', keys: [
    K(R.s02, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s02 + 2, 'haji', 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 's03', why: 'jadul: lilin dan lampu minyak — MS haji, arc ke sd', keys: [
    K(R.s03, 'haji', 'MS', -15, 4, 40, {push: 1.05}),
    K(R.s03 + 3, 'sd', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's04', why: 'jadul: radio satu kampung — FS lalu CU radio di atas meja', keys: [
    K(R.s04, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s04 + 3.5, 'prop:radio', 'CU', 0, 4, 40, {push: 1.0})]},
  {name: 's05', why: 'kampung siang: sumur dan asap dapur — FS lalu MS sd', keys: [
    K(R.s05, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s05 + 2, 'sd', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's06', why: 'kampung siang: jalan kaki ke sekolah — FS jalan pelan (tanpa pan, pola s09 07_kuku)', keys: [
    K(R.s06, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.0})]},
  {name: 's07', why: 'kampung GOLDEN: anak-anak bahagia main layangan — FS lalu MS sd', keys: [
    K(R.s07, ['sd', 'haji'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s07 + 2, 'sd', 'MS', -15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's08', why: 'rumah senja: listrik masuk desa, satu bola lampu menyala — FS lalu MS haji', keys: [
    K(R.s08, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s08 + 2.5, 'haji', 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 's09', why: 'rumah: ada yang menangis, ada yang mengira sihir — MS haji lalu MS sd', keys: [
    K(R.s09, 'haji', 'MS', -15, 4, 40, {push: 1.05}),
    K(R.s09 + 1.5, 'sd', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's10', why: 'TWIST — push-in ke MS sd: "Dulu gelap, tapi ramai."', keys: [
    K(R.s10, 'sd', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's11', why: 'closing: sd pegang HP — FS lalu CU ke tangan (HP harus terbaca, pola silet)', keys: [
    K(R.s11, ['sd', 'haji'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s11 + 2, 'hand:sd', 'CU', 0, 4, 40, {push: 0.8})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
