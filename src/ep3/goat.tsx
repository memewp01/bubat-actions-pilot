// A cartoon goat (side view), drawn in the same ink style as drawHorse.
// Faces +x unless flipped. Poses: stand | dance (bouncing) | eat (head down)
// | sleep (lying down, eyes closed). One card per goat; colour/size vary.
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { LAYER_CHAR, V3 } from "../engine/Stage";

const INK = "#161212";

const darker = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`;
};

export type GoatPose = "stand" | "dance" | "eat" | "sleep";

export function drawGoat(g: CanvasRenderingContext2D, t: number, pose: GoatPose, color = "#f2ede2") {
  g.clearRect(0, 0, 1024, 1024);
  const ground = 980;
  const bob = pose === "dance" ? Math.abs(Math.sin(t * 6)) * 46 : pose === "eat" ? 0 : Math.sin(t * 1.8) * 3;
  const tilt = pose === "dance" ? Math.sin(t * 6) * 0.06 : 0;
  const bodyY = (pose === "sleep" ? 700 : 600) - bob;
  const bx = 470;
  g.save();
  g.translate(bx, bodyY);
  g.rotate(tilt);
  g.translate(-bx, -bodyY);
  g.lineCap = "round";
  g.lineJoin = "round";
  // ---- legs ----
  const legY0 = bodyY + 90;
  const legLen = pose === "sleep" ? 40 : 300;
  const legSpread = pose === "sleep" ? 0 : 1;
  for (const [dx, phase] of [[-170, 0], [-120, Math.PI], [150, Math.PI], [200, 0]] as const) {
    const lift = pose === "dance" ? Math.max(0, Math.sin(t * 6 + phase)) * 70 : 0;
    const fx = bx + dx + (pose === "dance" ? Math.sin(t * 6 + phase) * 24 : 0);
    const fy = ground - 14 - lift;
    g.strokeStyle = INK; g.lineWidth = 26;
    g.beginPath(); g.moveTo(bx + dx, legY0); g.lineTo(fx, fy - legLen * 0 + 0); g.stroke();
    // leg body (colour) + ink outline: draw as a thick coloured line with ink edges
    g.strokeStyle = color; g.lineWidth = 22;
    g.beginPath(); g.moveTo(bx + dx, legY0); g.lineTo(fx, fy); g.stroke();
    g.fillStyle = INK;
    g.beginPath(); g.roundRect(fx - 18, fy - 8, 38, 22, 6); g.fill();
    void legSpread;
  }
  // ---- tail ----
  g.strokeStyle = color; g.lineWidth = 20;
  g.beginPath(); g.moveTo(bx - 265, bodyY - 30); g.quadraticCurveTo(bx - 330, bodyY - 90, bx - 300, bodyY - 150 + Math.sin(t * 3) * 8); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(bx - 265, bodyY - 30); g.quadraticCurveTo(bx - 330, bodyY - 90, bx - 300, bodyY - 150 + Math.sin(t * 3) * 8); g.stroke();
  // ---- body ----
  g.fillStyle = color; g.lineWidth = 9; g.strokeStyle = INK;
  g.beginPath(); g.ellipse(bx, bodyY, 270, 125, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  // belly shade
  g.fillStyle = darker(color, 0.88);
  g.beginPath(); g.ellipse(bx + 20, bodyY + 62, 210, 52, 0, 0, Math.PI * 2); g.fill();
  // ---- neck + head ----
  const headLow = pose === "eat";
  const hx = headLow ? bx + 300 : bx + 330;
  const hy = headLow ? bodyY + 190 : bodyY - 190;
  // neck
  g.fillStyle = color; g.lineWidth = 9; g.strokeStyle = INK;
  g.beginPath();
  if (headLow) {
    g.moveTo(bx + 190, bodyY - 60); g.lineTo(hx + 40, hy - 60); g.lineTo(hx + 90, hy + 30); g.lineTo(bx + 150, bodyY + 40); g.closePath();
  } else {
    g.moveTo(bx + 180, bodyY - 70); g.lineTo(hx - 30, hy + 40); g.lineTo(hx + 60, hy + 70); g.lineTo(bx + 240, bodyY + 20); g.closePath();
  }
  g.fill(); g.stroke();
  // head
  g.fillStyle = color;
  g.beginPath(); g.ellipse(hx, hy, 95, 62, headLow ? 0.5 : 0.35, 0, Math.PI * 2); g.fill(); g.stroke();
  // muzzle
  g.fillStyle = darker(color, 0.92);
  g.beginPath(); g.ellipse(hx + 72, hy + 18, 42, 28, 0.3, 0, Math.PI * 2); g.fill(); g.lineWidth = 5; g.stroke();
  // nostril
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 92, hy + 12, 6, 4, 0.3, 0, Math.PI * 2); g.fill();
  // beard
  g.fillStyle = "#e8e3da"; g.lineWidth = 5; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(hx + 30, hy + 52); g.lineTo(hx + 62, hy + 108); g.lineTo(hx + 84, hy + 50); g.closePath(); g.fill(); g.stroke();
  // horns (curved back)
  g.strokeStyle = "#c9a227"; g.lineWidth = 16;
  for (const s of [0, 1]) {
    g.beginPath(); g.moveTo(hx - 30 - s * 22, hy - 40);
    g.quadraticCurveTo(hx - 70 - s * 26, hy - 120, hx - 20 - s * 30, hy - 130); g.stroke();
  }
  g.strokeStyle = INK; g.lineWidth = 4;
  for (const s of [0, 1]) {
    g.beginPath(); g.moveTo(hx - 30 - s * 22, hy - 40);
    g.quadraticCurveTo(hx - 70 - s * 26, hy - 120, hx - 20 - s * 30, hy - 130); g.stroke();
  }
  // ear
  g.fillStyle = color; g.lineWidth = 6; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(hx - 60, hy - 30); g.lineTo(hx - 120, hy - 70); g.lineTo(hx - 95, hy - 5); g.closePath(); g.fill(); g.stroke();
  // eye
  const closed = pose === "sleep";
  g.strokeStyle = INK; g.fillStyle = INK;
  if (closed) {
    g.lineWidth = 6; g.beginPath(); g.moveTo(hx + 18, hy - 18); g.lineTo(hx + 46, hy - 18); g.stroke();
  } else {
    g.beginPath(); g.ellipse(hx + 32, hy - 18, 9, 12, 0, 0, Math.PI * 2); g.fill();
    g.lineWidth = 6; g.beginPath(); g.moveTo(hx + 12, hy - 42); g.lineTo(hx + 52, hy - 46); g.stroke();
  }
  // mouth
  g.lineWidth = 5; g.strokeStyle = INK;
  g.beginPath(); g.arc(hx + 62, hy + 30, 14, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
  g.restore();
}

const useCard = (w: number, h: number) =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
    return { c, g: c.getContext("2d")!, tex, depth };
  }, [w, h]);

export const Goat: React.FC<{
  pos: V3; size?: number; color?: string; pose?: GoatPose; flip?: boolean; seed?: number;
}> = ({ pos, size = 1.7, color = "#f2ede2", pose = "stand", flip, seed = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = useCard(1024, 1024);
  const grp = useRef<THREE.Group>(null);
  drawGoat(card.g, frame / fps + seed * 1.37, pose, color);
  card.tex.needsUpdate = true;
  useFrame(({ camera }) => {
    if (!grp.current) return;
    // side-view card: fixed in the world (faces +x), no billboarding
    void camera;
  });
  return (
    <group ref={grp} position={pos}>
      <mesh layers={LAYER_CHAR} position={[0, size / 2 - size * 0.012, 0]} scale={[flip ? -1 : 1, 1, 1]} castShadow customDepthMaterial={card.depth}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial map={card.tex} alphaTest={0.5} side={THREE.DoubleSide} roughness={1} metalness={0} emissive="#ffffff" emissiveMap={card.tex} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
};
