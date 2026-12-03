// 16_pocong_takut — set Kampung golden semua shot (pola 12_pocong). Tanpa prop tambahan.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '16_pocong_takut/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({tod}) => (<>
  <Kampung tod={tod} />
</>);
export const SetAfter: React.FC<P> = () => null;
