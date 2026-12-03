// 16_pocong_takut — solids for the checkers + gate waivers (pola 12_pocong).
import {kampungSolids} from '../../engine/kits/kampung/kampung';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kampungSolids()];
export const LOGIC_SOLIDS: Box[] = kampungSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
