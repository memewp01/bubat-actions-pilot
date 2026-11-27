// 07_kuku — Pamali Potong Kuku Malam Hari. Light story: day di awal, golden mulai 26 dtk
// (awal s05 "Dan gunting kuku belum ada..." — senja saat pisau/silet). s04 flashback zaman dulu
// pakai set Jadul: INTERIOR.shots + MOOD 0.55 hanya selama s04 (frame 622-781, 20.74-26.06 dtk).
// JANGAN pakai exp v5/allday: todAt() baru menghormati TOD ini tanpa exp itu.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [26, 'golden']];
export const INTERIOR = {shots: ['s04'] as string[], centre: [0, 7.4] as [number, number], pool: [0, 0, 7.0] as [number, number, number],
  lamp: [0, 0.78, 6.35] as [number, number, number], lampPt: [0, 0.7, 6.35] as [number, number, number], cool: [-2.8, 2.0, -2.0] as [number, number, number], warm: [0, 0.8, 6.35] as [number, number, number]};
/** night mood 0..1 (0 = none) — 0.55 hanya selama s04 (flashback jadul) */
export const MOOD = (f: number) => (f >= 622 && f < 782 ? 0.55 : 0);
