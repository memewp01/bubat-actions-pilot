import type { ToonSpec } from "../engine/draw";
// Perang Bubat cast. Hats available in draw.ts are only none/top/bowler/flatcap/
// stripecap/cabbie/boater/helmet — a gold "top" hat reads as a crown in this
// cartoon style, so kings wear gold "top", soldiers wear "helmet".
export const C: Record<string, ToonSpec> = {
  hayam: { hat: "top", hatColor: "#c9a227", band: "#8a1f1f", coat: "#8a1f1f", vest: "#c9a227", hair: "#1a1a1a", moustache: true, height: 1.0 },
  pitaloka: { hat: "none", hair: "#1a1a1a", coat: "#b03060", vest: "#e8c45a", scarf: "#e8c45a", height: 0.92, wide: 0.9 },
  linggabuana: { hat: "top", hatColor: "#8a6a2a", band: "#c9a227", coat: "#7a5a2a", vest: "#e8e4dc", whiskers: true, hair: "#d9d4c8", height: 1.0 },
  gajah: { hat: "helmet", hatColor: "#2a2a33", band: "#c9a227", coat: "#2a2a33", vest: "#8a6a2a", moustache: true, hair: "#1a1a1a", wide: 1.15, height: 1.02 },
  sunda1: { hat: "helmet", hatColor: "#3a5a3a", band: "#c9a227", coat: "#3a6a3a", vest: "#c9a227", hair: "#1a1a1a" },
  sunda2: { hat: "helmet", hatColor: "#2f4a2f", band: "#e8c45a", coat: "#4a7a4a", vest: "#8a6a2a", hair: "#2a1a12", moustache: true },
  sunda3: { hat: "flatcap", hatColor: "#3a5a3a", coat: "#5a7a3a", vest: "#d9d2c0", hair: "#3a2a1e" },
  maja1: { hat: "helmet", hatColor: "#5a1a1a", band: "#c9a227", coat: "#8a2a2a", vest: "#2f3b5c", hair: "#1a1a1a" },
  maja2: { hat: "helmet", hatColor: "#3a1a1a", band: "#e8c45a", coat: "#6a2a2a", vest: "#c9a227", hair: "#2a1a12", moustache: true },
  maja3: { hat: "flatcap", hatColor: "#5a1a1a", coat: "#7a3a3a", vest: "#2f3b5c", hair: "#1a1a1a" },
  attendant: { hat: "flatcap", hatColor: "#8a6a2a", coat: "#c9a227", vest: "#8a1f1f", hair: "#3a2a1e" },
};
