// Episode 2 sets: 14th-century Java — Bubat field, pendopo, candi bentar gate.
// Warm tropical light, red temple brick, terracotta tiered roofs. No London, no snow.
import React from "react";
import { Box, Cyl, Ground, Roof, Sign } from "../engine/kit";
import { bricks, cobbles, painted, planks, sky } from "../engine/tex";
import type { Look, V3 } from "../engine/Stage";

export const tropicLook = (): Look => ({
  sky: sky("#2a7fd0", "#7fb8ee", "#ffe9c0", "#ffffff"),
  fog: "#cfe0f0", fogNear: 35, fogFar: 160,
  sun: { pos: [16, 18, 12], color: "#ffe0b0", intensity: 3.2, shadow: 28 },
  hemi: { sky: "#bcd8ff", ground: "#6a4a3a", intensity: 1.0 },
  ambient: 0.12, exposure: 1.05, aperture: 0.4, warm: "#ffb070", cool: "#5a3fc8", vignette: 0.45, saturation: 1.2,
});

// Battle / aftermath: low red sun, warm haze, cooler shadows
export const duskLook = (): Look => ({
  sky: sky("#7a2a3a", "#c96a4a", "#ffcf9a", "#ffe9c0"),
  fog: "#d9a06a", fogNear: 25, fogFar: 120,
  sun: { pos: [-14, 8, 14], color: "#ff9a5a", intensity: 2.4, shadow: 26 },
  hemi: { sky: "#ff9a6a", ground: "#4a2a3a", intensity: 0.7 },
  ambient: 0.1, exposure: 1.1, aperture: 0.45, warm: "#ff8a4a", cool: "#5a2a8a", vignette: 0.6, saturation: 1.2,
});

// A palm tree: leaning trunk + flat fronds
export const Palm: React.FC<{ pos: V3; h?: number; lean?: number }> = ({ pos, h = 6, lean = 0.12 }) => (
  <group position={pos} rotation={[0, 0, lean]}>
    <Cyl r={0.22} r2={0.32} h={h} pos={[0, h / 2, 0]} map={planks("#7a5a3a", [1, 1], true)} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i * Math.PI) / 3;
      return (
        <Box key={i} size={[2.6, 0.06, 0.7]} pos={[Math.cos(a) * 1.1, h + 0.2 - (i % 2) * 0.35, Math.sin(a) * 1.1]} rot={[Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5]} color={i % 2 ? "#3a7a3a" : "#4a8a3a"} />
      );
    })}
    {[0, 1, 2].map((i) => (
      <mesh key={"c" + i} position={[Math.cos(i * 2.1) * 0.5, h - 0.4, Math.sin(i * 2.1) * 0.5]} castShadow>
        <sphereGeometry args={[0.28, 10, 8]} />
        <meshStandardMaterial color="#6a4a2a" roughness={0.9} />
      </mesh>
    ))}
  </group>
);

// Tall red banner on a pole
export const Banner: React.FC<{ pos: V3; color?: string; sign?: string }> = ({ pos, color = "#8a1f1f", sign }) => (
  <group position={pos}>
    <Cyl r={0.07} h={4.2} pos={[0, 2.1, 0]} color="#3a2416" />
    <Box size={[1.1, 2.2, 0.06]} pos={[0.55, 3.0, 0]} color={color} />
    <Box size={[1.1, 0.12, 0.08]} pos={[0.55, 4.05, 0]} color="#c9a227" />
    {sign ? <Sign lines={[sign]} pos={[0.55, 3.0, 0.05]} w={0.95} h={1.9} bg={color} fg="#f3e7c4" /> : null}
  </group>
);

// Split gate: two stepped red-brick towers with a gap in the middle
export const CandiBentar: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, -5], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 2.6, 0, 0]}>
        <Box size={[1.8, 2.2, 1.6]} pos={[0, 1.1, 0]} map={bricks("#8a4a35", [0.5, 0.5])} />
        <Box size={[1.5, 1.6, 1.3]} pos={[0, 3.0, 0]} map={bricks("#7a4030", [0.4, 0.4])} />
        <Box size={[1.1, 1.2, 1.0]} pos={[0, 4.4, 0]} map={bricks("#6a3528", [0.3, 0.3])} />
        <Box size={[1.3, 0.25, 1.2]} pos={[0, 5.1, 0]} color="#c9a227" />
        <Box size={[0.5, 1.4, 0.1]} pos={[-s * 0.45, 1.1, 0.85]} color="#2a1a12" />
      </group>
    ))}
  </group>
);

// Open pavilion: stone platform, pillars, two-tier terracotta roof, throne dais
export const Pendopo: React.FC<{ pos?: V3; rotY?: number; children?: React.ReactNode }> = ({ pos = [0, 0, -10], rotY = 0, children }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[10, 0.5, 7]} pos={[0, 0.25, 0]} map={painted("#b8a888", [4, 3], 400)} />
    <Box size={[10.6, 0.2, 7.6]} pos={[0, 0.55, 0]} color="#8a7a5a" />
    {[-4, -1.3, 1.3, 4].map((x) => [-2.6, 2.6].map((z) => (
      <Cyl key={x + "" + z} r={0.28} h={3.4} pos={[x, 0.6 + 1.7, z]} map={planks("#6a3a1e", [1, 1], true)} />
    )))}
    <Roof w={11} d={8} h={1.8} pos={[0, 4.0, 0]} over={0.6} map={painted("#a34a2a", [3, 1], 500)} />
    <Roof w={7} d={5} h={1.4} pos={[0, 5.7, 0]} over={0.5} map={painted("#8a3a22", [2, 1], 500)} />
    <Box size={[0.5, 0.9, 0.5]} pos={[0, 7.3, 0]} color="#c9a227" />
    {/* throne dais */}
    <Box size={[3.2, 0.6, 2.2]} pos={[0, 0.9, -1]} map={painted("#7a5a2a", [2, 1], 300)} />
    <Box size={[2.2, 1.0, 0.3]} pos={[0, 1.7, -1.9]} map={painted("#8a1f1f", [2, 1], 300)} />
    <Box size={[2.6, 0.12, 0.5]} pos={[0, 2.25, -1.9]} color="#c9a227" />
    {children}
  </group>
);

// Bridal palanquin: platform, canopy, gold trim
export const Palanquin: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[2.2, 0.25, 1.4]} pos={[0, 0.9, 0]} map={planks("#7a5a2a", [1, 1])} />
    {[-1, 1].map((x) => [-0.6, 0.6].map((z) => <Cyl key={x + "" + z} r={0.06} h={1.6} pos={[x, 1.7, z]} color="#c9a227" />))}
    <Roof w={2.4} d={1.6} h={0.7} pos={[0, 2.5, 0]} over={0.2} map={painted("#b03060", [1, 1], 300)} />
    <Box size={[3.2, 0.08, 0.08]} pos={[0, 0.9, 0.75]} color="#3a2416" />
    <Box size={[3.2, 0.08, 0.08]} pos={[0, 0.9, -0.75]} color="#3a2416" />
  </group>
);

// A spear stuck in the ground (battlefield dressing)
export const Spear: React.FC<{ pos: V3; rot?: V3 }> = ({ pos, rot = [0, 0, 0.25] }) => (
  <group position={pos} rotation={rot}>
    <Cyl r={0.04} h={2.4} pos={[0, 1.2, 0]} color="#6a4a2a" />
    <Box size={[0.1, 0.5, 0.04]} pos={[0, 2.6, 0]} color="#c9c9d9" />
  </group>
);

// The Bubat field: dry-earth ground, a road along x, palms, banners, red-brick
// houses with tiered roofs behind, optional gate + pendopo.
export const Field: React.FC<{ gate?: boolean; pendopo?: boolean; dusk?: boolean; banners?: number; children?: React.ReactNode }> = ({ gate = true, pendopo = true, dusk = false, banners = 4, children }) => {
  const brick = ["#8a4a35", "#7a4030", "#96543c"];
  return (
    <group>
      <Ground map={cobbles("#b89a6a", [80, 80])} size={240} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[240, 16]} />
        <meshStandardMaterial map={painted("#c9a86a", [30, 2], 600)} roughness={1} />
      </mesh>
      {/* distant houses with tiered roofs */}
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
        <group key={"h" + i} position={[i * 9 - 4, 0, -16]}>
          <Box size={[6, 3.4, 5]} pos={[0, 1.7, 0]} map={bricks(brick[(i + 3) % 3], [1.5, 1])} />
          <Roof w={6.5} d={5.5} h={1.6} pos={[0, 3.4, 0]} over={0.4} map={painted("#a34a2a", [2, 1], 400)} />
          <Roof w={4} d={3.5} h={1.1} pos={[0, 4.9, 0]} over={0.3} map={painted("#8a3a22", [1, 1], 400)} />
        </group>
      ))}
      <Palm pos={[-11, 0, -3]} h={6.5} />
      <Palm pos={[12, 0, -4]} h={7} lean={-0.1} />
      <Palm pos={[-14, 0, 5]} h={5.5} lean={0.15} />
      <Palm pos={[15, 0, 4]} h={6} />
      {Array.from({ length: banners }).map((_, i) => (
        <Banner key={"b" + i} pos={[-9 + i * 6, 0, -3.5]} color={i % 2 ? "#3a6a3a" : "#8a1f1f"} />
      ))}
      {gate ? <CandiBentar /> : null}
      {pendopo ? <Pendopo /> : null}
      {dusk ? (
        <group>
          {/* NOTE: loose spears were removed — near the camera they read as giant
              diagonal poles crossing the frame (shots 17/23). Soldiers carry canes. */}
          <Banner pos={[-6, 0, 2]} color="#8a1f1f" />
        </group>
      ) : null}
      {children}
    </group>
  );
};
