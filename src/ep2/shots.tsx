// Episode 2 shot list: one entry per voice line (episodes/ep2/shots.json).
// Each shot = a set, a camera glide, the cast. Field runs along x; camera looks
// from +z toward the gate/pendopo at -z. Subjects stay near z 0..2, y ~1.6.
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { Toon } from "../engine/Toon";
import { Field, Pendopo, Palanquin, Spear, tropicLook, duskLook } from "./sets";
import { C } from "./cast";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };

const day = tropicLook();
const dusk = duskLook();

const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };

export const SHOTS: Record<number, Shot> = {
  1: { look: day, focus: 12, cam: { from: [1, 2.3, 7.5], to: [0.5, 2.1, 7], lookFrom: [0, 1.6, 0.5], lookTo: [0, 1.6, -1], fov: 50 },
    Body: B(() => (
      <Field>
        <Toon spec={C.hayam} pose={{ armR: "wave", eyes: "happy", mouth: "grin", look: 1 }} pos={[-1.2, 0, 0.8]} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile", look: -1 }} pos={[1.2, 0, 0.8]} seed={2} />
        <Toon spec={C.linggabuana} pose={{ armL: "hips", armR: "hips", eyes: "happy", mouth: "smile" }} pos={[0, 0, 0.5]} seed={4} />
      </Field>
    )) },
  2: { look: dusk, focus: 8, cam: { from: [1.5, 2.2, 7.5], to: [1, 2.1, 7], lookFrom: [0, 1.5, 0], fov: 50 },
    Body: B(() => (
      <Field dusk>
        <Toon spec={C.sunda1} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: 1 }} pos={[-1.2, 0, 0.5]} />
        <Toon spec={C.maja1} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: -1 }} pos={[1.2, 0, 0.5]} seed={3} />
      </Field>
    )) },
  3: { look: day, focus: 3.5, cam: { from: [2, 1.7, 6.5], to: [1.8, 1.75, 6], lookFrom: [0, 1.7, 0], fov: 48 },
    Body: B(() => (
      <Field>
        <Toon spec={C.hayam} pose={{ armR: "point", eyes: "happy", mouth: "grin", look: -1 }} pos={[0.9, 0, 0.5]} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile", look: 1 }} pos={[-1.2, 0, 0]} seed={2} />
      </Field>
    )) },
  4: { look: day, focus: 3.5, cam: { from: [1.5, 1.7, 6.5], to: [1.2, 1.7, 6], lookFrom: [-0.5, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Field>
        <Toon spec={C.linggabuana} pose={{ armR: "up", eyes: "happy", mouth: "grin" }} pos={[0, 0, 0]} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile" }} pos={[-1.2, 0, 0.3]} seed={2} />
        <Toon spec={C.attendant} pose={{ armR: "wave", eyes: "happy", mouth: "smile" }} pos={[1.2, 0, 0.3]} seed={5} />
      </Field>
    )) },
  5: { look: day, focus: 4, cam: { from: [-1, 1.9, 7], to: [1, 1.9, 7], lookFrom: [0, 1.6, 0], fov: 50 },
    Body: B(() => (
      <Field>
        <Toon spec={C.hayam} pose={{ armR: "wave", eyes: "happy", mouth: "grin", look: 1 }} pos={[-1.2, 0, 0]} />
        <Toon spec={C.linggabuana} pose={{ armL: "wave", eyes: "happy", mouth: "grin", look: -1 }} pos={[1.2, 0, 0]} seed={4} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile" }} pos={[0, 0, -0.8]} seed={2} />
      </Field>
    )) },
  6: { look: day, focus: 6, cam: { from: [-5, 2.2, 7.5], to: [0, 2.2, 7.5], lookFrom: [-3, 1.5, 0], lookTo: [0, 1.5, 0], fov: 50, ease: "linear" },
    Body: B(() => (
      <Field>
        <Toon spec={C.linggabuana} pose={{ eyes: "happy", mouth: "smile" }} pos={[0, 0, 0]} path={{ from: [-3.5, 0, 1], to: [-1.5, 0, 1], start: 0, end: 3 }} seed={4} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile" }} pos={[0, 0, 0]} path={{ from: [-2.5, 0, 0], to: [0, 0, 0], start: 0, end: 3 }} seed={2} />
        <Toon spec={C.sunda1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "smile" }} pos={[0, 0, 0]} path={{ from: [-4, 0, 2], to: [-2, 0, 2], start: 0, end: 3 }} seed={1} />
        <Toon spec={C.sunda2} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "smile" }} pos={[0, 0, 0]} path={{ from: [-3.5, 0, -1], to: [-1, 0, -1], start: 0, end: 3 }} seed={3} />
      </Field>
    )) },
  7: { look: day, focus: 4, cam: { from: [1.8, 1.9, 7], to: [1.5, 1.9, 6.5], lookFrom: [0, 1.5, 0], fov: 50 },
    Body: B(() => (
      <Field>
        <Palanquin pos={[0, 0, -0.6]} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile" }} pos={[0, 0, 1.2]} seed={2} />
        <Toon spec={C.sunda1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[-1.2, 0, -0.5]} seed={1} />
        <Toon spec={C.sunda2} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[1.2, 0, -0.5]} seed={3} />
      </Field>
    )) },
  8: { look: day, focus: 10, cam: { from: [2, 2.4, 8], to: [1.5, 2.2, 7.5], lookFrom: [0, 1.5, -1.5], fov: 50 },
    Body: B(() => (
      <Field>
        <Toon spec={C.linggabuana} pose={{ armR: "up", eyes: "dot", mouth: "smile" }} pos={[0, 0, -1.5]} seed={4} />
        <Toon spec={C.pitaloka} pose={{ eyes: "happy", mouth: "smile" }} pos={[-1.2, 0, -1]} seed={2} />
        <Toon spec={C.sunda1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[1.2, 0, -1.5]} seed={1} />
        <Toon spec={C.sunda2} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[-0.6, 0, -0.5]} seed={3} />
      </Field>
    )) },
  9: { look: day, focus: 5, cam: { from: [-1, 1.9, 6.5], to: [-0.8, 2, 6], lookFrom: [0, 1.6, -0.5], fov: 48 },
    Body: B(() => (
      <Field>
        <Toon spec={C.hayam} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[0, 0, -1]} />
        <Toon spec={C.attendant} pose={{ armR: "up", eyes: "happy", mouth: "smile" }} pos={[1.2, 0, -0.5]} seed={5} />
        <Toon spec={C.maja1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "smile" }} pos={[-1.2, 0, -0.5]} seed={6} />
      </Field>
    )) },
  10: { look: day, focus: 3.5, cam: { from: [1.5, 1.7, 6.5], to: [1.2, 1.8, 6], lookFrom: [0, 1.7, 0], fov: 48 },
    Body: B(() => (
      <Field>
        <Toon spec={C.gajah} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: -1 }} pos={[0, 0, 0]} />
        <Toon spec={C.maja1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[-1.2, 0, 0.5]} seed={6} />
        <Toon spec={C.maja2} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[1.2, 0, 0.5]} seed={7} />
      </Field>
    )) },
  11: { look: day, focus: 5, cam: { from: [1.5, 2.3, 7.5], to: [1.2, 2.2, 7], lookFrom: [0, 1.8, -1.5], fov: 50 },
    Body: B(() => (
      <Field>
        <Toon spec={C.gajah} pose={{ armR: "up", eyes: "angry", mouth: "flat" }} pos={[0, 0, -1]} />
        <Toon spec={C.maja1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[-1.2, 0, -2]} seed={6} />
        <Toon spec={C.maja2} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[1.2, 0, -2]} seed={7} />
        <Toon spec={C.hayam} pose={{ eyes: "sad", mouth: "frown", look: -1 }} pos={[-1, 0, 0.5]} />
      </Field>
    )) },
  12: { look: day, focus: 4, cam: { from: [2, 1.8, 6.5], to: [1.6, 1.9, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Field>
        {/* Linggabuana removed: at x -2.8 he was outside the portrait frame;
            his refusal is shot 15. */}
        <Toon spec={C.gajah} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: -1 }} pos={[1.2, 0, 0]} />
        <Toon spec={C.pitaloka} pose={{ eyes: "wide", mouth: "o", look: 1 }} pos={[-1.2, 0, 0]} seed={2} />
      </Field>
    )) },
  13: { look: day, focus: 2.5, cam: { from: [1.2, 1.8, 4.8], to: [1, 1.85, 4.5], lookFrom: [0, 1.7, 0], fov: 44 },
    Body: B(() => (
      <Field>
        <Toon spec={C.pitaloka} pose={{ eyes: "wide", mouth: "o" }} pos={[0, 0, 0]} seed={2} />
      </Field>
    )) },
  14: { look: day, focus: 2.5, cam: { from: [-1.2, 1.8, 4.8], to: [-1, 1.85, 4.5], lookFrom: [0, 1.7, 0], fov: 44 },
    Body: B(() => (
      <Field>
        <Toon spec={C.pitaloka} pose={{ eyes: "sad", mouth: "frown", look: -1 }} pos={[0, 0, 0]} seed={2} />
      </Field>
    )) },
  15: { look: day, focus: 3.5, cam: { from: [1.6, 1.7, 6.5], to: [1.3, 1.75, 6], lookFrom: [0, 1.7, 0], fov: 48 },
    Body: B(() => (
      <Field>
        <Toon spec={C.linggabuana} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: 1 }} pos={[0, 0, 0]} seed={4} />
        <Toon spec={C.sunda1} pose={{ armL: "cross", armR: "cross", eyes: "angry", mouth: "flat" }} pos={[-1.2, 0, 0.5]} seed={1} />
      </Field>
    )) },
  16: { look: day, focus: 4.5, cam: { from: [-2, 1.9, 6.5], to: [-1.6, 2, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Field>
        <Toon spec={C.linggabuana} pose={{ armR: "up", eyes: "angry", mouth: "flat" }} pos={[0, 0, 0]} seed={4} />
        <Toon spec={C.sunda1} pose={{ armR: "up", eyes: "angry", mouth: "flat" }} pos={[-1.2, 0, 0.3]} seed={1} />
        <Toon spec={C.sunda2} pose={{ armR: "up", eyes: "angry", mouth: "flat" }} pos={[1.2, 0, 0.3]} seed={3} />
      </Field>
    )) },
  17: { look: dusk, focus: 6, cam: { from: [1, 2.2, 7.5], to: [0.5, 2.1, 7], lookFrom: [0, 1.5, 0], fov: 50 },
    Body: B(() => (
      <Field dusk>
        <Toon spec={C.sunda1} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: 1 }} pos={[-0.6, 0, 1]} seed={1} />
        <Toon spec={C.maja1} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: -1 }} pos={[0.6, 0, 1]} seed={6} />
        <Toon spec={C.sunda2} pose={{ armR: "hold", prop: "cane", eyes: "angry", mouth: "flat" }} pos={[-1.2, 0, 1.5]} seed={3} />
        <Toon spec={C.maja2} pose={{ armR: "hold", prop: "cane", eyes: "angry", mouth: "flat" }} pos={[1.2, 0, 1.5]} seed={7} />
      </Field>
    )) },
  18: { look: dusk, focus: 5, cam: { from: [3, 2.2, 8], to: [2.2, 2, 7.5], lookFrom: [0, 1.5, 0], fov: 50 },
    Body: B(() => (
      <Field dusk>
        <Toon spec={C.sunda1} pose={{ armR: "up", eyes: "angry", mouth: "flat" }} pos={[-1.2, 0, 0.5]} seed={1} />
        <Toon spec={C.sunda2} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: 1 }} pos={[0.4, 0, 0]} seed={3} />
        <Toon spec={C.maja1} pose={{ armR: "hold", prop: "cane", eyes: "angry", mouth: "flat" }} pos={[0.9, 0, 0.5]} seed={6} />
        <Toon spec={C.maja2} pose={{ armR: "hold", prop: "cane", eyes: "angry", mouth: "flat" }} pos={[-1.2, 0, 1]} seed={7} />
        <Toon spec={C.maja3} pose={{ armR: "hold", prop: "cane", eyes: "angry", mouth: "flat" }} pos={[1.2, 0, 1.5]} seed={8} />
      </Field>
    )) },
  19: { look: dusk, focus: 3.5, cam: { from: [1.5, 1.9, 6.5], to: [1.2, 1.95, 6], lookFrom: [0, 1.2, 0], fov: 48 },
    Body: B(() => (
      <Field dusk>
        <Spear pos={[-2.2, 0, -0.5]} rot={[0, 0, 0.15]} />
        <Toon spec={C.linggabuana} pose={{ sit: true, eyes: "closed", mouth: "flat" }} pos={[0, 0, 0]} seed={4} />
        <Toon spec={C.maja1} pose={{ armR: "point", eyes: "angry", mouth: "flat", look: -1 }} pos={[1.2, 0, 0.5]} seed={6} />
      </Field>
    )) },
  20: { look: dusk, focus: 3, cam: { from: [1.2, 1.9, 5], to: [1, 1.95, 4.5], lookFrom: [0, 1.6, 0], fov: 44 },
    Body: B(() => (
      <Field dusk>
        <Toon spec={C.pitaloka} pose={{ eyes: "closed", mouth: "flat" }} pos={[0, 0, 0]} seed={2} />
      </Field>
    )) },
  21: { look: dusk, focus: 4, cam: { from: [1.8, 1.9, 6.5], to: [1.5, 2, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Field dusk>
        <Toon spec={C.hayam} pose={{ eyes: "sad", mouth: "frown", look: -1 }} pos={[0, 0, 0]} />
        <Palanquin pos={[1.7, 0, -1]} rotY={0.5} />
      </Field>
    )) },
  22: { look: dusk, focus: 5, cam: { from: [-2.5, 2, 7], to: [-1.8, 2, 6.5], lookFrom: [0, 1.6, 0], fov: 50 },
    Body: B(() => (
      <Field dusk>
        <Toon spec={C.sunda1} pose={{ armL: "cross", armR: "cross", eyes: "angry", mouth: "flat", look: 1 }} pos={[0, 0, 0]} seed={1} />
        <Toon spec={C.sunda2} pose={{ armL: "cross", armR: "cross", eyes: "sad", mouth: "frown", look: -1 }} pos={[-1.2, 0, 0.5]} seed={3} />
        <Toon spec={C.sunda3} pose={{ armL: "hips", armR: "hips", eyes: "sad", mouth: "flat" }} pos={[1.2, 0, 0.5]} seed={9} />
      </Field>
    )) },
  23: { look: dusk, focus: 12, cam: { from: [0, 2.6, 8], to: [0, 2.2, 7.5], lookFrom: [0, 1.6, -0.5], fov: 50 },
    Body: B(() => (
      <Field dusk>
        {/* Second soldiers removed: at |x| 5.5 they fell outside the portrait
            frame; one Sunda left, Hayam centre, one Majapahit right still reads
            as two kingdoms split by the gate. */}
        <Toon spec={C.sunda1} pose={{ armL: "cross", armR: "cross", eyes: "sad", mouth: "flat" }} pos={[-1.4, 0, 1]} seed={1} />
        <Toon spec={C.maja1} pose={{ armR: "hold", prop: "cane", eyes: "dot", mouth: "flat" }} pos={[1.4, 0, 1]} seed={6} />
        <Toon spec={C.hayam} pose={{ eyes: "sad", mouth: "frown", look: -1 }} pos={[0.5, 0, 0]} />
      </Field>
    )) },
};
