// 16_pocong_takut — Pocong Takut Sama Anak Kecil. Camera: 11 takes = 11 kelompok kalimat.
// Grammar (03_CAMERA_GRAMMAR): push-in default, travel antar-subjek (bukan motong),
// kamera tidak pernah diam. Twist s10 push-in ke MS sd ketawa; closing s11 MS sd.
// Keys pakai SHOT_REAL (detik), TANPA T() — kata di timeline ini sudah final (fix_timeline.py).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 's01', why: 'hook: sd jalan pulang main sore — FS lalu MS sd', keys: [
    K(R.s01, 'sd', 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s01 + 2.5, 'sd', 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's02', why: 'pocong muncul dari balik pohon pisang, melompat — FS lalu MS pocong', keys: [
    K(R.s02, 'pocong', 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s02 + 2.5, 'pocong', 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 's03', why: '"Aku pocong! Takut kan?" — MS pocong, lalu lebih dekat', keys: [
    K(R.s03, 'pocong', 'MS', 0, 4, 40, {push: 1.05}),
    K(R.s03 + 4, 'pocong', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's04', why: 'sd diam sebentar... lalu NGAKAK — MS sd ketawa', keys: [
    K(R.s04, 'sd', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's05', why: '"HAHAHA! Pocong kok lucu sih! Lompatnya kayak kelinci!" — FS berdua lalu MS berdua (v2: MS cuma sd bikin pocong tidak terlihat, sd nunjuk ke ruang kosong)', keys: [
    K(R.s05, ['sd', 'pocong'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s05 + 2, ['sd', 'pocong'], 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's06', why: 'pocong bingung, melotot lebih keras — MS pocong', keys: [
    K(R.s06, 'pocong', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's07', why: '"Ayo main petak umpet!" — FS berdua lalu MS sd ngajak main', keys: [
    K(R.s07, ['sd', 'pocong'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s07 + 2, 'sd', 'MS', -15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's08', why: 'pocong sembunyi di balik pohon pisang, ketahuan terus — FS kampung berdua', keys: [
    K(R.s08, ['pocong', 'sd'], 'FS', 0, 12, 44, {push: 1.0})]},
  {name: 's09', why: 'pocong capek lalu lompat pulang, tersandung — FS lalu MS pocong', keys: [
    K(R.s09, ['pocong', 'sd'], 'FS', 0, 12, 44, {push: 1.03}),
    K(R.s09 + 3, 'pocong', 'MS', 0, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's10', why: 'TWIST — push-in ke MS sd ketawa: "Besoknya, pocong itu tidak berani keluar lagi."', keys: [
    K(R.s10, 'sd', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's11', why: 'closing: "Tapi ketawanya si anak." — MS sd ketawa ke kamera', keys: [
    K(R.s11, 'sd', 'MS', 0, 2, 40, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
