// 07_kuku — solids untuk checkers + gate waivers (pola 05_kampung; episode ini pakai
// tiga set: kampung + dalam rumah + jadul — semua solids digabung).
import {kampungSolids} from '../../engine/kits/kampung/kampung';
import {rumahSolids} from '../../engine/kits/indoor/rumah';
import {jadulSolids} from '../../engine/kits/jadul/jadul';
type Box = [number, number, number, number, number, number, string];
const ALL: Box[] = [...kampungSolids(), ...rumahSolids(), ...jadulSolids()];
export const SOLIDS: Box[] = ALL;
export const LOGIC_SOLIDS: Box[] = ALL.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
