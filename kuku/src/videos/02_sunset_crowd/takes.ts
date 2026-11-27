// TEMPLATE camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'intro', why: 'SUNSET+CROWD TEST: wide shot, all 7 people + sky/street in frame, golden hour', keys: [
    K(R.intro, ['magee', 'youngman', 'woman', 'goldman', 'grandma', 'man', 'kid'], 'FS', 0, 12, 44, {push: 1.0})]},
  {name: 'wave', why: 'cut: close on goldman wave', keys: [K(R.wave, 'arms:goldman', 'MCU', -20, 2, 40, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
