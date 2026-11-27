// Episode 3 shot list: one entry per voice line (episodes/ep3/shots.json).
// Subjects stay near z 0..1, |x| <= 1.2 (close-up rule: spread max +-1.2 for
// depth ~6; half frame width ~= 0.26 x depth). Cameras glide from/to, fov 44-50.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { Toon } from "../engine/Toon";
import { Goat } from "./goat";
import {
  Highland, Monastery, Library, Yemen, MapSet, PaperSet, Lectern,
  CoffeeBush, highlandLook, nightLook, libraryLook, yemenLook, paperLook,
} from "./sets";
import { C } from "./cast";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };

const day = highlandLook();
const night = nightLook();
const lib = libraryLook();
const yem = yemenLook();
const paper = paperLook();

const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };

export const SHOTS: Record<number, Shot> = {
  // 1. Kopi ditemukan oleh kambing yang menari.
  1: { look: day, focus: 8, cam: { from: [1, 2.3, 7.5], to: [0.5, 2.1, 7], lookFrom: [0, 1.6, 0.5], fov: 50 },
    Body: B(() => (
      <Highland>
        <Goat pose="dance" pos={[0, 0, 0.5]} />
        <Toon spec={C.kaldi} pose={{ armR: "wave", eyes: "happy", mouth: "grin", look: 1 }} pos={[-1.2, 0, 0.8]} />
      </Highland>
    )) },
  // 2. Ceritanya sudah diceritakan jutaan kali.
  2: { look: day, focus: 6, cam: { from: [1.5, 2.2, 7.5], to: [1, 2.1, 7], lookFrom: [0, 1.6, 0], fov: 50 },
    Body: B(() => (
      <Highland>
        <Toon spec={C.kaldi} pose={{ armL: "shrug", armR: "shrug", eyes: "wide", mouth: "o" }} pos={[0, 0, 0.5]} />
        <Goat pose="stand" pos={[-1.2, 0, 0.8]} color="#8a6a4a" seed={2} />
        <Goat pose="stand" pos={[1.2, 0, 0.8]} color="#9a9a9a" seed={3} flip />
      </Highland>
    )) },
  // 3. Sekitar tahun 850, penggembala bernama Kaldi melihat kambingnya menari setelah makan buah merah.
  3: { look: day, focus: 4, cam: { from: [1.5, 1.8, 6.5], to: [1.2, 1.8, 6], lookFrom: [0.2, 1.4, 0.5], fov: 48 },
    Body: B(() => (
      <Highland bushes={2}>
        <CoffeeBush pos={[-0.9, 0, 0.2]} s={1.15} />
        <Goat pose="eat" pos={[-0.5, 0, 0.9]} seed={1} />
        <Toon spec={C.kaldi} pose={{ armL: "point", eyes: "wide", mouth: "o", look: -1 }} pos={[0.8, 0, 0.5]} />
      </Highland>
    )) },
  // 4. Kambing-kambing itu melompat semalaman, tidak bisa tidur.
  4: { look: night, focus: 8, cam: { from: [1, 2.2, 7.5], to: [0.5, 2.1, 7], lookFrom: [0, 1.6, 0.5], fov: 50 },
    Body: B(() => (
      <Highland night>
        <Goat pose="dance" pos={[-1.2, 0, 0.5]} seed={1} />
        <Goat pose="dance" pos={[0, 0, 0.2]} color="#8a6a4a" seed={2} />
        <Goat pose="dance" pos={[1.2, 0, 0.5]} color="#9a9a9a" seed={3} flip />
        <Toon spec={C.kaldi} pose={{ eyes: "wide", mouth: "o" }} pos={[0, 0, 0.9]} />
      </Highland>
    )) },
  // 5. Kaldi mencoba buahnya sendiri.
  5: { look: day, focus: 3, cam: { from: [1, 1.8, 4.8], to: [0.8, 1.85, 4.5], lookFrom: [0, 1.7, 0], fov: 44 },
    Body: B(() => (
      <Highland bushes={1}>
        <Toon spec={C.kaldi} pose={{ armR: "hold", prop: "berry", eyes: "wide", mouth: "smile" }} pos={[0, 0, 0]} />
      </Highland>
    )) },
  // 6. Tiba-tiba dia merasa berenergi berjam-jam.
  6: { look: day, focus: 4, cam: { from: [-1, 1.9, 6.5], to: [-0.8, 2, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Highland>
        <Toon spec={C.kaldi} pose={{ armL: "up", armR: "up", eyes: "wide", mouth: "grin" }} pos={[0, 0, 0]} />
        <Goat pose="dance" pos={[0.8, 0, 0.5]} seed={4} flip />
      </Highland>
    )) },
  // 7. Dia membawanya ke biarawan, dan lahirlah kopi.
  7: { look: lib, focus: 4, cam: { from: [1.5, 1.9, 6.5], to: [1.2, 1.9, 6], lookFrom: [0, 1.5, 0], fov: 48 },
    Body: B(() => (
      <Monastery>
        <Toon spec={C.monk} pose={{ armR: "hold", prop: "teacup", eyes: "happy", mouth: "smile" }} pos={[0.9, 0, 0]} />
        <Toon spec={C.kaldi} pose={{ armR: "hold", prop: "berry", eyes: "happy", mouth: "smile", look: 1 }} pos={[-1.2, 0, 0.3]} />
      </Monastery>
    )) },
  // 8. Cerita yang bagus.
  8: { look: lib, focus: 5, cam: { from: [1.5, 2, 6.5], to: [1.2, 2, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Monastery>
        <Toon spec={C.monk} pose={{ eyes: "happy", mouth: "smile", look: -1 }} pos={[0.9, 0, 0]} />
        <Toon spec={C.kaldi} pose={{ armR: "wave", eyes: "happy", mouth: "grin", look: 1 }} pos={[-1.2, 0, 0.3]} />
      </Monastery>
    )) },
  // 9. Hanya satu masalah.
  9: { look: lib, focus: 4, cam: { from: [-1, 1.9, 6.5], to: [-0.8, 2, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Monastery>
        <Toon spec={C.monk} pose={{ eyes: "sad", mouth: "flat" }} pos={[0.9, 0, 0]} />
        <Toon spec={C.kaldi} pose={{ armL: "shrug", armR: "shrug", eyes: "wide", mouth: "o", look: 1 }} pos={[-1.2, 0, 0.3]} />
      </Monastery>
    )) },
  // 10. Tidak ada yang menulis cerita itu selama 800 tahun.
  10: { look: lib, focus: 4, cam: { from: [1.5, 1.9, 6], to: [1.2, 1.9, 5.5], lookFrom: [0, 1.4, -1], fov: 48 },
    Body: B(() => (
      <Library>
        <Toon spec={C.scholar} pose={{ armL: "point", eyes: "sad", mouth: "flat", look: -1 }} pos={[1.2, 0, 0.5]} />
      </Library>
    )) },
  // 11. Begini, kisah itu pertama kali muncul di sebuah buku di Roma, tahun 1671.
  11: { look: lib, focus: 3, cam: { from: [1, 1.8, 5.5], to: [0.8, 1.85, 5], lookFrom: [0.3, 1.3, -1], fov: 44 },
    Body: B(() => (
      <Library>
        <Lectern pos={[0, 0, -1.5]} sign={["ROMA", "1671"]} />
        <Toon spec={C.scholar} pose={{ eyes: "dot", mouth: "flat", look: -1 }} pos={[0.7, 0, 0.5]} />
      </Library>
    )) },
  // 12. Dan di versi pertama itu, penggembalanya bahkan tidak punya nama.
  12: { look: lib, focus: 4, cam: { from: [-1, 1.9, 6.5], to: [-0.8, 2, 6], lookFrom: [0, 1.6, -0.5], fov: 48 },
    Body: B(() => (
      <Library>
        <Toon spec={C.scholar} pose={{ armL: "shrug", armR: "shrug", eyes: "wide", mouth: "o" }} pos={[0, 0, 0.5]} />
        <Lectern pos={[-1.2, 0, -1.2]} />
      </Library>
    )) },
  // 13. Dia juga tidak tinggal di Ethiopia, tapi di Yaman.
  13: { look: yem, focus: 8, cam: { from: [1, 2.3, 7.5], to: [0.5, 2.1, 7], lookFrom: [0, 1.6, 0], fov: 50 },
    Body: B(() => (
      <Yemen>
        <Toon spec={C.sufi} pose={{ armL: "point", eyes: "happy", mouth: "smile", look: -1 }} pos={[0.9, 0, 0.5]} />
        <Toon spec={C.kaldi} pose={{ eyes: "wide", mouth: "o", look: 1 }} pos={[-1.2, 0, 0.5]} />
      </Yemen>
    )) },
  // 14. Nama Kaldi baru populer di abad ke-20.
  14: { look: lib, focus: 4, cam: { from: [1.5, 1.8, 6.5], to: [1.2, 1.8, 6], lookFrom: [0, 1.6, 0], fov: 48 },
    Body: B(() => (
      <Library>
        <Toon spec={C.scholar} pose={{ armR: "hold", prop: "newspaper", eyes: "happy", mouth: "smile" }} pos={[0.9, 0, 0.5]} />
        <Toon spec={C.kaldi} pose={{ eyes: "happy", mouth: "smile", look: 1 }} pos={[-1.2, 0, 0.5]} />
      </Library>
    )) },
  // 15. Jadi dari mana kopi sebenarnya berasal?
  15: { look: day, focus: 10, cam: { from: [0, 2.6, 8], to: [0, 2.2, 7.5], lookFrom: [0, 1.6, 0], fov: 50 },
    Body: B(() => (
      <Highland>
        <Toon spec={C.kaldi} pose={{ armL: "shrug", armR: "shrug", eyes: "wide", mouth: "o" }} pos={[0, 0, 0.5]} />
        <Goat pose="stand" pos={[-1.2, 0, 0.8]} color="#8a6a4a" seed={2} />
        <Goat pose="stand" pos={[1.2, 0, 0.8]} color="#9a9a9a" seed={3} flip />
      </Highland>
    )) },
  // 16. Sejarah kopi yang tercatat dimulai di Yaman abad ke-15.
  16: { look: night, focus: 5, cam: { from: [1.5, 2.2, 7], to: [1, 2.1, 6.5], lookFrom: [0, 1.2, 0], fov: 48 },
    Body: B(() => (
      <Yemen night>
        <Toon spec={C.sufi} pose={{ sit: true, eyes: "closed", mouth: "smile" }} pos={[0, 0, 0.5]} />
        <Toon spec={C.sufi2} pose={{ sit: true, eyes: "closed", mouth: "flat" }} pos={[-1.2, 0, 0.8]} seed={2} />
        <Toon spec={C.sufi2} pose={{ sit: true, eyes: "closed", mouth: "smile" }} pos={[1.2, 0, 0.8]} seed={3} />
      </Yemen>
    )) },
  // 17. Para sufi meminumnya untuk begadang berdoa semalaman.
  17: { look: night, focus: 3, cam: { from: [1, 1.8, 5], to: [0.8, 1.85, 4.5], lookFrom: [0, 1.5, 0], fov: 44 },
    Body: B(() => (
      <Yemen night>
        <Toon spec={C.sufi} pose={{ armR: "hold", prop: "teacup", eyes: "closed", mouth: "smile" }} pos={[0, 0, 0.5]} />
      </Yemen>
    )) },
  // 18. Dari sana kopi menyebar ke Mekah, Istanbul, lalu seluruh dunia.
  18: { look: yem, focus: 9, cam: { from: [-4, 5.2, 11], to: [2, 5.2, 11], lookFrom: [-2.2, 0, 0], lookTo: [1.2, 0, 0], fov: 50, ease: "linear" },
    Body: B(() => (
      <MapSet />
    )) },
  // 19. Kambing-kambing itu memang menari.
  19: { look: day, focus: 8, cam: { from: [1, 2.2, 7.5], to: [0.5, 2.1, 7], lookFrom: [0, 1.6, 0.5], fov: 50 },
    Body: B(() => (
      <Highland>
        <Goat pose="dance" pos={[-1.2, 0, 0.5]} seed={1} />
        <Goat pose="dance" pos={[0, 0, 0.2]} color="#8a6a4a" seed={2} />
        <Goat pose="dance" pos={[1.2, 0, 0.5]} color="#9a9a9a" seed={3} flip />
      </Highland>
    )) },
  // 20. Tapi di atas kertas, bukan di padang Ethiopia.
  20: { look: paper, focus: 6, cam: { from: [0.8, 2, 7], to: [0.6, 1.9, 6.5], lookFrom: [0, 1.4, -1], fov: 48 },
    Body: B(() => (
      <PaperSet>
        <Goat pose="stand" pos={[0, 0, 0.5]} />
        <Toon spec={C.kaldi} pose={{ armR: "point", eyes: "sad", mouth: "flat", look: 1 }} pos={[-0.8, 0, 0.8]} />
      </PaperSet>
    )) },
  // 21. Jadi kopi memang ditemukan oleh kambing yang menari.
  21: { look: day, focus: 8, cam: { from: [-1, 2.3, 7.5], to: [-0.5, 2.1, 7], lookFrom: [0, 1.6, 0.5], fov: 50 },
    Body: B(() => (
      <Highland>
        <Goat pose="dance" pos={[0, 0, 0.5]} />
        <Toon spec={C.kaldi} pose={{ armR: "wave", eyes: "happy", mouth: "grin", look: -1 }} pos={[1.2, 0, 0.8]} />
      </Highland>
    )) },
  // 22. Hanya saja, kambing itu baru menari 800 tahun kemudian.
  22: { look: paper, focus: 8, cam: { from: [1.5, 2.2, 7.5], to: [1, 2.1, 7], lookFrom: [0, 1.5, -0.5], fov: 50 },
    Body: B(() => (
      <PaperSet sign={["800 TAHUN"]}>
        <Goat pose="dance" pos={[0, 0, 0.5]} />
        <Toon spec={C.scholar} pose={{ armR: "point", eyes: "happy", mouth: "grin", look: 1 }} pos={[-1.2, 0, 0.8]} />
        <Toon spec={C.kaldi} pose={{ eyes: "happy", mouth: "smile", look: -1 }} pos={[1.2, 0, 0.8]} />
      </PaperSet>
    )) },
};
