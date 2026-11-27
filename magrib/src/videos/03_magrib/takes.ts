// 03_magrib v2 — Pamali Magrib. Camera: 12 takes = 12 kalimat naskah.
// Grammar (03_CAMERA_GRAMMAR): push-in default, travel antar-subjek (bukan motong),
// kamera tidak pernah diam. Transisi day->golden di s05 ditempuh dengan travelling
// (arc + pull-back), twist s11 push-in ke MCU kid. Keys pakai SHOT_REAL (detik),
// TANPA T() — kata di timeline v1 ini provisional, jadi jangan lookup kata.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 's01', why: 'hook: kid main siang, grandma di depan toko; push in ke kid', keys: [
    K(R.s01, ['kid', 'grandma'], 'FS', 0, 8, 44, {push: 1.05}),
    K(R.s01 + 4, 'kid', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's02', why: 'grandma menunjuk, kid takut — MS grandma lalu arc ke kid', keys: [
    K(R.s02, 'grandma', 'MS', -15, 4, 40, {push: 1.05}),
    K(R.s02 + 1.5, 'kid', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's03', why: 'kerumunan anak lari pulang — wide terbukti di 02_sunset_crowd (FS az0 el12 fov44)', keys: [
    K(R.s03, ['kid', 'youngman', 'woman', 'man'], 'FS', 0, 12, 44, {push: 1.03})]},
  {name: 's04', why: 'kid sendirian menoleh — MS, jalanan kosong di belakang', keys: [
    K(R.s04, 'kid', 'MS', -15, 4, 40, {push: 1.05})]},
  {name: 's05', why: 'TRANSISI CAHAYA: matahari turun — travelling arc + pull-back ke WS, TOD day->golden di 26 dtk', keys: [
    K(R.s05, ['kid', 'grandma'], 'FS', 0, 12, 44, {push: 1.0}),
    K(R.s05 + 2, ['kid', 'grandma'], 'WS', 0, 6, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.15})]},
  {name: 's06', why: 'kid jalan sempoyongan — MS, dolly pelan mengikuti', keys: [
    K(R.s06, 'kid', 'MS', 20, 4, 40, {push: 1.05, move: 'dolly', lead: 0.3, dur: 1.0})]},
  {name: 's07', why: 'kid di pinggir jalan — low angle, mobil parkir di belakangnya', keys: [
    K(R.s07, 'kid', 'MS', -20, 2, 44, {push: 1.05})]},
  {name: 's08', why: 'nyamuk — MCU kid mengusir', keys: [
    K(R.s08, 'kid', 'MCU', 15, 4, 40, {push: 1.06})]},
  {name: 's09', why: 'grandma menjelaskan — MS grandma, arc ke kid yang mendengarkan', keys: [
    K(R.s09, 'grandma', 'MS', -15, 4, 40, {push: 1.05}),
    K(R.s09 + 2.5, 'kid', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 's10', why: 'kid + grandma jalan pulang — FS, pan mengikuti', keys: [
    K(R.s10, ['kid', 'grandma'], 'FS', 0, 12, 44, {push: 1.03, move: 'pan', lead: 0.3, dur: 1.0})]},
  {name: 's11', why: 'TWIST — push-in ke MS kid (v2: MCU 1.12 memotong tangan + topi, jadi MS 1.06): "Bukan setan... Tapi gelapnya."', keys: [
    K(R.s11, 'kid', 'MS', 0, 2, 40, {push: 1.06})]},
  {name: 's12', why: 'penutup: kid melambai ke kamera — FS lalu MCU wave', keys: [
    K(R.s12, ['kid', 'grandma'], 'FS', 20, 8, 44, {push: 1.05}),
    K(R.s12 + 3, 'arms:kid', 'MCU', -20, 2, 40, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
