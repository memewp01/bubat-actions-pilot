// 13_haji — Kakek Haji Cerita Zaman Dulu. Light story: indoor di awal (Rumah masa kini,
// mati lampu), Jadul flashback s02-s04 (INTERIOR + MOOD 0.55, pola s04 07_kuku),
// Kampung day s05-s06, golden mulai 37.5 dtk (awal s07 "Tapi anak-anak bahagia..." —
// main layangan sore), s08-s09 kembali ke Rumah tapi TOD tetap golden (jendela oranye
// senja, pas untuk "suatu malam, listrik masuk desa"), s10 twist golden, s11 Rumah.
// JANGAN pakai exp v5/allday: todAt() baru menghormati TOD ini tanpa exp itu.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor'], [24.74, 'day'], [37.5, 'golden']];
export const INTERIOR = {shots: ['s02', 's03', 's04'] as string[], centre: [0, 7.4] as [number, number], pool: [0, 0, 7.0] as [number, number, number],
  lamp: [0, 0.78, 6.35] as [number, number, number], lampPt: [0, 0.7, 6.35] as [number, number, number], cool: [-2.8, 2.0, -2.0] as [number, number, number], warm: [0, 0.8, 6.35] as [number, number, number]};
/** night mood 0..1 (0 = none) — 0.55 hanya selama s02-s04 (flashback jadul, frame 142-741) */
export const MOOD = (f: number) => (f >= 142 && f < 742 ? 0.55 : 0);
