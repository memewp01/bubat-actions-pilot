// 03_magrib v1 — Pamali Magrib. Light story: day di awal, golden mulai 26 dtk
// (di tengah shot s05 "Matahari turun..." — transisi cahaya itu sendiri visual utamanya).
// JANGAN pakai exp v5/allday: todAt() baru menghormati TOD ini tanpa exp itu.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [26, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
