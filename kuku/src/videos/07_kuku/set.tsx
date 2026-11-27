// 07_kuku — set berganti per shot: kampung (luar) / Jadul (s04 flashback zaman dulu,
// belum ada listrik, diterangi lilin) / Rumah (s05-s06 dalam rumah senja, adegan silet).
// Silet hanya tampil di s05-s06 (SetAfter), saat naskah bicara pisau/silet.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {Rumah} from '../../engine/kits/indoor/rumah';
import {Jadul} from '../../engine/kits/jadul/jadul';
import {shotAt} from '../../engine/core/clock';
import {SiletHand} from './silet';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '07_kuku/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, tod}) => {
  const s = shotAt(f).name;
  if (s === 's04') return (<><Jadul tod={tod} f={f} /></>);
  if (s === 's05' || s === 's06') return (<><Rumah tod={tod} /></>);
  return (<><Kampung tod={tod} /></>);
};
export const SetAfter: React.FC<P> = ({f, st, cam}) => {
  const s = shotAt(f).name;
  if (s === 's05' || s === 's06') return (<><SiletHand who="sd" f={f} st={st} cam={cam} /></>);
  return null;
};
