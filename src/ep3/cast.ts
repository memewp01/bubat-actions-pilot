import type { ToonSpec } from "../engine/draw";
// Episode 3 cast: Kaldi the young goatherd, a grey-bearded monk, white-robed
// Sufis, a 17th-century scholar. Goats are drawn separately (goat.tsx) —
// they are animals, not Toons. Hats available in draw.ts: none/top/bowler/
// flatcap/stripecap/cabbie/boater/helmet.
export const C: Record<string, ToonSpec> = {
  // Kaldi: young goatherd, straw boater, earth-brown coat, cream vest.
  kaldi: { hat: "boater", hatColor: "#d8b878", band: "#8a6a2a", coat: "#7a5a34", vest: "#e8dcc0", hair: "#2a1a12", height: 0.95 },
  // Monk: grey hair + beard, dark brown robe, no hat.
  monk: { hat: "none", hair: "#d9d4c8", beard: true, coat: "#5a3a26", vest: "#c9b48a", height: 1.0 },
  // Sufi: white robe, white boater (reads as a cap), grey beard.
  sufi: { hat: "boater", hatColor: "#f2ede2", band: "#c9a227", coat: "#f2ede2", vest: "#c9a227", beard: true, hair: "#d9d4c8", height: 1.0 },
  sufi2: { hat: "boater", hatColor: "#e8dcc0", band: "#8a6a2a", coat: "#d8c8a8", vest: "#8a6a2a", beard: true, hair: "#3a2a1e", height: 0.97 },
  // Scholar (Rome 1671 / 1920s press): black top hat, dark coat, glasses, grey beard.
  scholar: { hat: "top", hatColor: "#2a2a33", band: "#c9a227", coat: "#2a2a33", vest: "#e8e4dc", glasses: true, beard: true, hair: "#d9d4c8", height: 1.0 },
};
