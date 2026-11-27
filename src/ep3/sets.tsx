// Episode 3 sets: Ethiopian highlands, monastery, Rome library 1671, Yemen
// (day + Sufi night), a parchment route map, and a giant sheet of paper.
// Warm light, green highlands, ink only on characters (ink: 0 in the looks).
import React from "react";
import { Box, Cyl, Ground, Roof, Sign, Lamp, Fire } from "../engine/kit";
import { bricks, cobbles, painted, planks, sky } from "../engine/tex";
import type { Look, V3 } from "../engine/Stage";

export const highlandLook = (): Look => ({
  sky: sky("#2f8fd0", "#8ec8f0", "#ffe9c0", "#ffffff"),
  fog: "#cfe0e8", fogNear: 35, fogFar: 160,
  sun: { pos: [16, 18, 12], color: "#ffe0b0", intensity: 3.2, shadow: 28 },
  hemi: { sky: "#bcd8ff", ground: "#4a6a3a", intensity: 1.0 },
  ambient: 0.12, exposure: 1.05, aperture: 0.4, ink: 0, warm: "#ffb070", cool: "#5a3fc8", vignette: 0.45, saturation: 1.2,
});

export const nightLook = (): Look => ({
  sky: sky("#0a1a3a", "#1a2a55", "#3a2a5a", "#ffffff", true),
  fog: "#1a2440", fogNear: 25, fogFar: 120,
  sun: { pos: [-10, 14, 8], color: "#c9d8ff", intensity: 0.9, shadow: 26 },
  hemi: { sky: "#5a6aaa", ground: "#2a2a3a", intensity: 0.5 },
  ambient: 0.15, exposure: 1.05, aperture: 0.45, ink: 0, warm: "#ffb070", cool: "#3a2a8a", vignette: 0.55, saturation: 1.1,
});

export const libraryLook = (): Look => ({
  sky: sky("#4a2a1a", "#6a4030", "#c9a06a", "#ffe9c0"),
  fog: "#8a6a4a", fogNear: 25, fogFar: 120,
  sun: { pos: [-8, 10, 10], color: "#ffb060", intensity: 2.2, shadow: 26 },
  hemi: { sky: "#ffca8a", ground: "#3a2416", intensity: 0.8 },
  ambient: 0.15, exposure: 1.05, aperture: 0.4, ink: 0, warm: "#ff9a4a", cool: "#4a2a6a", vignette: 0.55, saturation: 1.15,
});

export const yemenLook = (): Look => ({
  sky: sky("#2a7fd0", "#f0d8a0", "#ffe9c0", "#ffffff"),
  fog: "#e8d8b0", fogNear: 35, fogFar: 160,
  sun: { pos: [16, 18, 12], color: "#ffe8c0", intensity: 3.0, shadow: 28 },
  hemi: { sky: "#ffe8c0", ground: "#a08050", intensity: 1.0 },
  ambient: 0.12, exposure: 1.05, aperture: 0.4, ink: 0, warm: "#ffb070", cool: "#5a3fc8", vignette: 0.45, saturation: 1.15,
});

export const paperLook = (): Look => ({
  sky: sky("#f2ead8", "#f8f2e2", "#fffaf0", "#ffffff"),
  fog: "#f2ead8", fogNear: 35, fogFar: 160,
  sun: { pos: [10, 16, 10], color: "#fff2d8", intensity: 2.6, shadow: 28 },
  hemi: { sky: "#fff8ea", ground: "#d8c8a8", intensity: 1.0 },
  ambient: 0.25, exposure: 1.12, aperture: 0.4, ink: 0, warm: "#ffd8a0", cool: "#8a7ab8", vignette: 0.3, saturation: 1.05,
});

// ---- small builders ----

// A coffee shrub: low trunk, round green canopy, red cherry clusters
export const CoffeeBush: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    <Cyl r={0.14} r2={0.2} h={1.0} pos={[0, 0.5, 0]} map={planks("#6a4a2a", [1, 1], true)} />
    {[[0, 1.5, 0, 1.0], [-0.7, 1.2, 0.3, 0.7], [0.7, 1.25, -0.2, 0.75]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} castShadow>
        <sphereGeometry args={[r, 14, 10]} />
        <meshStandardMaterial color={i % 2 ? "#2f6a2f" : "#3a7a35"} roughness={1} />
      </mesh>
    ))}
    {/* red cherries */}
    {[[-0.5, 1.1, 0.75], [0.4, 1.5, 0.8], [0.9, 1.0, 0.5], [-0.9, 1.35, 0.4], [0.1, 1.0, 0.9], [0.75, 1.6, -0.3]].map(([x, y, z], i) => (
      <mesh key={"b" + i} position={[x, y, z]} castShadow>
        <sphereGeometry args={[0.13, 10, 8]} />
        <meshStandardMaterial color="#c22a2a" roughness={0.5} />
      </mesh>
    ))}
  </group>
);

// Flat-top acacia: leaning trunk + wide flat canopy
export const Acacia: React.FC<{ pos: V3; h?: number; lean?: number }> = ({ pos, h = 5, lean = 0.1 }) => (
  <group position={pos} rotation={[0, 0, lean]}>
    <Cyl r={0.18} r2={0.3} h={h} pos={[0, h / 2, 0]} map={planks("#6a4a2a", [1, 1], true)} />
    <Box size={[4.6, 0.5, 2.6]} pos={[0, h + 0.2, 0]} color="#3a7a35" />
    <Box size={[3.2, 0.4, 1.8]} pos={[0.6, h + 0.55, 0.2]} color="#4a8a3a" />
  </group>
);

// Distant mountain: big cone, hazy blue-green
export const Mountain: React.FC<{ pos: V3; h?: number; r?: number; color?: string }> = ({ pos, h = 14, r = 12, color = "#5a7a8a" }) => (
  <mesh position={pos} castShadow={false}>
    <coneGeometry args={[r, h, 8]} />
    <meshStandardMaterial color={color} roughness={1} />
  </mesh>
);

// Wooden lectern with an open book (two angled white pages)
export const Lectern: React.FC<{ pos?: V3; rotY?: number; sign?: string[] }> = ({ pos = [0, 0, -1.5], rotY = 0, sign }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Cyl r={0.12} h={1.1} pos={[0, 0.55, 0]} color="#4a2e18" />
    <Box size={[1.6, 0.1, 1.1]} pos={[0, 1.15, 0]} rot={[-0.35, 0, 0]} color="#6a4a2a" />
    <Box size={[0.72, 0.05, 0.9]} pos={[-0.36, 1.28, 0.08]} rot={[0, 0, 0.12]} color="#f8f2e2" />
    <Box size={[0.72, 0.05, 0.9]} pos={[0.36, 1.28, 0.08]} rot={[0, 0, -0.12]} color="#efe8d6" />
    {sign ? <Sign lines={sign} pos={[0, 2.2, -0.4]} w={1.7} h={0.85} bg="#163b2c" fg="#f3e7c4" /> : null}
  </group>
);

// ---- full sets ----

// Ethiopian highlands: green rolling ground, hills, coffee bushes, acacias, mountains
export const Highland: React.FC<{ night?: boolean; bushes?: number; children?: React.ReactNode }> = ({ night = false, bushes = 3, children }) => (
  <group>
    <Ground map={painted(night ? "#2f4a3a" : "#5a8a44", [60, 60])} size={240} />
    {/* rolling hills */}
    {[[-22, -26, 16, 9], [18, -30, 20, 10], [0, -38, 26, 12], [-34, -18, 14, 7]].map(([x, z, rx, ry], i) => (
      <mesh key={"h" + i} position={[x, -1, z]} scale={[rx / 10, ry / 10, 1]} castShadow={false}>
        <sphereGeometry args={[10, 16, 12]} />
        <meshStandardMaterial color={night ? "#24383a" : "#4a7a3a"} roughness={1} />
      </mesh>
    ))}
    <Mountain pos={[-28, 0, -55]} h={18} r={15} color={night ? "#2a3a55" : "#6a8aa0"} />
    <Mountain pos={[26, 0, -58]} h={22} r={17} color={night ? "#24344e" : "#5a7a90"} />
    <Mountain pos={[2, 0, -65]} h={15} r={13} color={night ? "#2a3a55" : "#7a9ab0"} />
    <CoffeeBush pos={[-3.5, 0, -2]} s={1.1} />
    <CoffeeBush pos={[4.2, 0, -3]} s={0.9} />
    {bushes > 2 ? <CoffeeBush pos={[7, 0, 2.5]} s={0.8} /> : null}
    <Acacia pos={[-9, 0, -5]} h={5.5} />
    <Acacia pos={[10, 0, -6]} h={6} lean={-0.08} />
    <Acacia pos={[-13, 0, 4]} h={4.5} lean={0.12} />
    {night ? <Lamp pos={[-4, 0, 3]} light={30} dist={12} /> : null}
    {children}
  </group>
);

// Monastery interior: stone floor + back wall, arched lit window, wooden table, candles
export const Monastery: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={cobbles("#8a7f75", [40, 40])} size={120} />
    <Box size={[16, 5, 0.8]} pos={[0, 2.5, -5]} map={bricks("#7a6a58", [3, 1.5])} />
    <Box size={[16, 0.6, 1.2]} pos={[0, 5.2, -5]} color="#5a4a3a" />
    {/* arched window, warm light */}
    <Box size={[1.6, 2.6, 0.2]} pos={[-3.5, 2.6, -4.55]} color="#ffe9c0" />
    <Box size={[1.8, 0.3, 0.25]} pos={[-3.5, 4.0, -4.5]} color="#5a4a3a" />
    <Box size={[1.8, 0.3, 0.25]} pos={[-3.5, 1.2, -4.5]} color="#5a4a3a" />
    <Box size={[1.6, 2.6, 0.2]} pos={[3.5, 2.6, -4.55]} color="#ffe9c0" />
    <Box size={[1.8, 0.3, 0.25]} pos={[3.5, 4.0, -4.5]} color="#5a4a3a" />
    <Box size={[1.8, 0.3, 0.25]} pos={[3.5, 1.2, -4.5]} color="#5a4a3a" />
    {/* wooden table */}
    <Box size={[3.4, 0.16, 1.4]} pos={[0, 1.0, -2.5]} map={planks("#6a4a2a", [2, 1])} />
    <Box size={[0.18, 1.0, 0.18]} pos={[-1.4, 0.5, -2.9]} color="#4a2e18" />
    <Box size={[0.18, 1.0, 0.18]} pos={[1.4, 0.5, -2.9]} color="#4a2e18" />
    <Box size={[0.18, 1.0, 0.18]} pos={[-1.4, 0.5, -2.1]} color="#4a2e18" />
    <Box size={[0.18, 1.0, 0.18]} pos={[1.4, 0.5, -2.1]} color="#4a2e18" />
    {/* candles on the table */}
    <Cyl r={0.06} h={0.4} pos={[-1.0, 1.28, -2.5]} color="#f2ead8" />
    <Cyl r={0.06} h={0.32} pos={[1.0, 1.24, -2.5]} color="#f2ead8" />
    <Fire pos={[-1.0, 1.45, -2.5]} scale={0.35} light={4} />
    <Fire pos={[1.0, 1.38, -2.5]} scale={0.3} light={4} />
    {children}
  </group>
);

// Rome library 1671: wood floor, tall shelves with book spines, lectern with big book
export const Library: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={planks("#5a3a22", [8, 8])} size={120} />
    <Box size={[16, 5, 0.8]} pos={[0, 2.5, -5]} map={planks("#4a2e18", [4, 2], true)} />
    {/* shelves: 3 tall cases with colourful spines */}
    {[-5.5, 0, 5.5].map((x) => (
      <group key={x} position={[x, 0, -4.4]}>
        <Box size={[4.6, 4.6, 0.7]} pos={[0, 2.3, 0]} map={planks("#3a2412", [2, 2])} />
        {[0.9, 2.0, 3.1, 4.0].map((y) => (
          <Box key={y} size={[4.3, 0.12, 0.75]} pos={[0, y, 0]} color="#2a1a0c" />
        ))}
        {[0.9, 2.0, 3.1, 4.0].map((y) =>
          Array.from({ length: 9 }).map((_, i) => (
            <Box key={y + "-" + i} size={[0.38, 0.85, 0.5]} pos={[-1.9 + i * 0.48, y + 0.5, 0.1]} color={["#8a2a2a", "#2a5a8a", "#2f6a2f", "#c9a227", "#6a3a8a", "#8a5a2a"][((i + Math.round(y)) % 6)]} shadow={false} />
          )),
        )}
      </group>
    ))}
    <Lectern pos={[0, 0, -1.5]} />
    {children}
  </group>
);

// Yemen town: sand ground, white houses with domes, minaret, palm, lamps
export const Yemen: React.FC<{ night?: boolean; children?: React.ReactNode }> = ({ night = false, children }) => (
  <group>
    <Ground map={painted(night ? "#6a5a44" : "#d8b878", [60, 60])} size={240} />
    {/* white houses with domes */}
    {[-9, -4, 6, 11].map((x, i) => (
      <group key={"h" + i} position={[x, 0, -10 - (i % 2) * 3]}>
        <Box size={[5, 3.2, 4.5]} pos={[0, 1.6, 0]} map={painted(night ? "#8a7a62" : "#f2ead8", [2, 1], 300)} />
        <mesh position={[0, 3.4, 0]} castShadow>
          <sphereGeometry args={[1.9, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={night ? "#7a6a52" : "#e8dcc0"} roughness={0.9} />
        </mesh>
        <Box size={[0.9, 1.4, 0.15]} pos={[-1, 0.7, 2.28]} color="#6a4a2a" />
      </group>
    ))}
    {/* minaret */}
    <Cyl r={0.5} r2={0.65} h={8} pos={[-14, 4, -8]} color={night ? "#8a7a62" : "#f2ead8"} />
    <mesh position={[-14, 8.6, -8]} castShadow={false}>
      <coneGeometry args={[0.9, 1.6, 10]} />
      <meshStandardMaterial color="#3a6a8a" roughness={0.8} />
    </mesh>
    <Acacia pos={[9, 0, -4]} h={5} />
    <Acacia pos={[-11, 0, 3]} h={4.5} lean={0.1} />
    <Lamp pos={[-3, 0, 2.5]} light={night ? 40 : 0} dist={14} on={night} />
    <Lamp pos={[4, 0, 2]} light={night ? 40 : 0} dist={14} on={night} />
    {children}
  </group>
);

// Parchment route map: flat map ground, dotted route, three city markers with signs
export const MapSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#e8d8b0", [30, 30])} size={120} />
    {/* sea edge */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -6]} receiveShadow>
      <planeGeometry args={[60, 8]} />
      <meshStandardMaterial map={painted("#7ab8d8", [8, 2], 300)} roughness={1} />
    </mesh>
    {/* dotted route */}
    {Array.from({ length: 17 }).map((_, i) => {
      const k = i / 16;
      const x = -3.2 + k * 6.4;
      const z = -1 + Math.sin(k * Math.PI) * 1.2;
      return (
        <mesh key={i} position={[x, 0.06, z]} castShadow={false}>
          <sphereGeometry args={[0.09, 8, 6]} />
          <meshStandardMaterial color="#8a4a2a" roughness={0.8} />
        </mesh>
      );
    })}
    {/* city markers */}
    {([
      [-3.2, -1, "MEKAH"],
      [0, 0.2, "ISTANBUL"],
      [3.2, -1, "DUNIA"],
    ] as const).map(([x, z, name]) => (
      <group key={name} position={[x, 0, z]}>
        <Cyl r={0.35} r2={0.45} h={1.0} pos={[0, 0.5, 0]} map={bricks("#8a4a35", [0.5, 0.5])} />
        <mesh position={[0, 1.25, 0]} castShadow>
          <sphereGeometry args={[0.4, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#c9a227" roughness={0.7} />
        </mesh>
        <Sign lines={[name]} pos={[0, 2.3, 0]} w={1.9} h={0.8} bg="#163b2c" fg="#f3e7c4" />
      </group>
    ))}
    {children}
  </group>
);

// Giant sheet of paper: cream world, huge white page behind, quill + inkwell
export const PaperSet: React.FC<{ sign?: string[]; children?: React.ReactNode }> = ({ sign, children }) => (
  <group>
    <Ground map={painted("#efe6cc", [40, 40])} size={120} />
    {/* giant page standing behind */}
    <Box size={[10, 7, 0.15]} pos={[0, 3.5, -4.5]} rot={[-0.06, 0, 0]} color="#fbf7ea" />
    <Box size={[10.4, 0.25, 0.3]} pos={[0, 0.1, -4.5]} color="#d8c8a8" />
    {/* ruled lines on the page */}
    {[1.2, 2.2, 3.2, 4.2, 5.2].map((y) => (
      <Box key={y} size={[8.6, 0.06, 0.02]} pos={[0, y, -4.4]} color="#b8c8d8" shadow={false} />
    ))}
    {/* quill + inkwell on the ground */}
    <Cyl r={0.04} h={1.6} pos={[3.2, 0.35, 1.5]} rot={[0, 0, 0.9]} color="#f8f4ea" />
    <Cyl r={0.16} h={0.3} pos={[3.8, 0.15, 1.2]} color="#1a1a22" />
    {sign ? <Sign lines={sign} pos={[0, 5.6, -4.3]} w={3.4} h={1.1} bg="#163b2c" fg="#f3e7c4" /> : null}
    {children}
  </group>
);
