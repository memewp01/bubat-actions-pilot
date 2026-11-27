// 07_kuku — Pamali Potong Kuku Malam Hari. Camera: 11 takes = 11 kalimat naskah.
// Grammar (03_CAMERA_GRAMMAR): push-in default, travel antar-subjek (bukan motong),
// kamera tidak pernah diam. Transisi day->golden di s05 ditempuh dengan travelling
// (arc + pull-back), twist s10 push-in ke MS sd. Keys pakai SHOT_REAL (detik),
// TANPA T() — kata di timeline ini sudah final (fix_timeline.py).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 's01', why: 'hook: sd present siang di kampung; push in ke sd', keys: [
    K(R.s01, 'sd', 'FS', 0, 8, 44, {push: 1.05}),
    K(R.s01 + 4, 'sd', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's02', why: 'pocong muncul sebagai contoh hantu — MS pocong lalu arc ke sd yang takut', keys: [
    K(R.s02, 'pocong', 'MS', -15, 4, 40, {push: 1.05}),
    K(R.s02 + 2, 'sd', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's03', why: 'sd sendirian menoleh — MS, jalanan kosong di belakang', keys: [
    K(R.s03, 'sd', 'MS', -15, 4, 40, {push: 1.05})]},
  {name: 's04', why: 'FLASHBACK jadul: haji bercerita di rumah zaman dulu (lilin) — FS terbukti di 11_jadul', keys: [
    K(R.s04, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s04 + 2.5, 'haji', 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 's05', why: 'TRANSISI CAHAYA + SET: dalam rumah senja, sd pegang silet — MS', keys: [
    K(R.s05, 'sd', 'MS', 0, 4, 40, {push: 1.06})]},
  {name: 's06', why: 'sd pegang silet — MS lalu CU ke tangan (bilah silet harus terbaca, pola 10_silet)', keys: [
    K(R.s06, 'sd', 'MS', 0, 4, 40, {push: 1.06}),
    // v2: CU push 1.0 terlalu rapat — ujung bilah terpotong tepi kiri + komposisi kosong -> 0.9
    // v3: 0.9 belum cukup (ujung bilah masih terpotong) -> 0.8
    K(R.s06 + 2.5, 'hand:sd', 'CU', 0, 4, 40, {push: 0.8})]},
  {name: 's07', why: 'haji menjelaskan — MS haji, arc ke sd yang mendengarkan', keys: [
    K(R.s07, 'haji', 'MS', -15, 4, 40, {push: 1.05}),
    K(R.s07 + 2, 'sd', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's08', why: 'haji menjelaskan soal Islam — MS haji (v2: MCU + present memotong kedua lengan di tepi frame)', keys: [
    K(R.s08, 'haji', 'MS', 15, 4, 40, {push: 1.05})]},
  {name: 's09', why: 'haji + sd jalan pelan — FS (v2: tanpa pan, push 1.0 — v1 pan + drift membuat haji mepet tepi kanan)', keys: [
    K(R.s09, ['haji', 'sd'], 'FS', 0, 12, 44, {push: 1.0})]},
  {name: 's10', why: 'TWIST — push-in ke MS sd: "Bukan hantu... Tapi gelapnya."', keys: [
    K(R.s10, 'sd', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's11', why: 'penutup: sd melambai ke kamera — FS lalu MS wave (v2: FS az 0, v1 az 20 membuat sd kecil di tepi kiri)', keys: [
    K(R.s11, ['sd', 'haji'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s11 + 3, 'sd', 'MS', -20, 2, 40, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
