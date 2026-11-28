// 13_haji — set berganti per shot: Rumah (masa kini s01/s08/s09/s11) / Jadul
// (flashback s02-s04, belum ada listrik, diterangi lilin) / Kampung (s05-s07, s10).
// TvProp di s01 (CU TV mati = mati lampu) + s11; RadioProp hanya di s04 (SetAfter);
// HpHand hanya di s11 (sd pose push, SetAfter).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {Rumah} from '../../engine/kits/indoor/rumah';
import {Jadul} from '../../engine/kits/jadul/jadul';
import {shotAt} from '../../engine/core/clock';
import {RadioProp, TvProp, HpHand} from './props';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '13_haji/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, tod}) => {
  const s = shotAt(f).name;
  if (s === 's02' || s === 's03' || s === 's04') return (<><Jadul tod={tod} f={f} /></>);
  if (s === 's01' || s === 's08' || s === 's09' || s === 's11') return (<><Rumah tod={tod} /></>);
  return (<><Kampung tod={tod} /></>);
};
export const SetAfter: React.FC<P> = ({f, st, cam}) => {
  const s = shotAt(f).name;
  if (s === 's04') return (<><RadioProp /></>);
  if (s === 's01') return (<><TvProp /></>);
  if (s === 's11') return (<><TvProp /><HpHand who="sd" f={f} st={st} cam={cam} /></>);
  return null;
};
