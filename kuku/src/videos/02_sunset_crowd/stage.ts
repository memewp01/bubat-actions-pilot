// TEMPLATE staging: who / what is where per frame (old frame = real frame for identity timelines).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'intro':
      // SUNSET+CROWD TEST: 7 people tight in a row, slight overlap (x step 0.6, z 7.4-7.8) to test AO purple-half-face bug.
      // Two face left (dir=-1) to test left-facing face shading. Glasses: goldman, grandma, magee.
      P.push({who: 'magee', p: [-1.8, 0, 7.6], act: 'idle', expr: 'proud', dir: -1});
      P.push({who: 'youngman', p: [-1.2, 0, 7.4], act: 'idle', expr: 'happy', dir: -1, gaze: 'cam'});
      P.push({who: 'woman', p: [-0.6, 0, 7.7], act: 'idle', expr: 'happy', gaze: 'cam'});
      P.push({who: 'goldman', p: [0.0, 0, 7.4], act: 'idle', expr: 'smug', gaze: 'cam'});
      P.push({who: 'grandma', p: [0.6, 0, 7.7], act: 'idle', expr: 'smug', gaze: 'cam'});
      P.push({who: 'man', p: [1.2, 0, 7.5], act: 'idle', expr: 'proud', gaze: 'cam'});
      P.push({who: 'kid', p: [1.8, 0, 7.6], act: 'idle', expr: 'happy', gaze: 'cam'});
      break;
    case 'wave': P.push({who: 'goldman', p: [0.0, 0, 7.4], act: 'wave', expr: 'happy', gaze: 'cam'}); P.push({who: 'grandma', p: [0.6, 0, 7.7], act: 'idle', expr: 'happy'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
