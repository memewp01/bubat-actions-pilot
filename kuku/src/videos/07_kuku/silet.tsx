// SILET prop untuk episode 07_kuku (Pamali Potong Kuku Malam Hari) — pisau cukur zaman dulu.
// BUKAN bagian engine: prop ini hidup di folder episode supaya bisa dipakai 07_kuku nanti.
// Cara kerja: silet digambar sebagai kartu 2D (CanvasTexture, pola yang sama seperti horse/coin
// di engine/kits/downtown/street.tsx) lalu ditempel di posisi tangan kanan karakter memakai
// charPts() dari engine/camera/camera — posisi tangan dihitung dari pose yang sama seperti rig,
// jadi silet mengikuti tangan di setiap frame tanpa menyentuh file engine.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import type {PersonP} from '../../engine/chars/rig';
/** Stage minimal yang dibutuhkan prop ini (hanya daftar orang) — 07_kuku belum punya stage.ts sendiri. */
export type SiletStage = {people: PersonP[]};

const INK = '#241726';
let cached: THREE.CanvasTexture | null = null;
/** bilah silet: persegi panjang baja, tepi tajam bawah lebih terang, slot tengah khas silet. */
export function siletTex(): THREE.CanvasTexture {
  if (cached) return cached;
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d')!;
  g.lineJoin = g.lineCap = 'round';
  // badan bilah: gradasi baja
  const steel = g.createLinearGradient(0, 26, 0, 102);
  steel.addColorStop(0, '#eceff2'); steel.addColorStop(0.55, '#c9ced6'); steel.addColorStop(1, '#aab1ba');
  g.beginPath(); g.roundRect(14, 26, 228, 76, 8); g.fillStyle = steel; g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  // slot tengah khas silet cukur
  g.beginPath(); g.roundRect(92, 52, 72, 24, 10); g.fillStyle = '#3a3f46'; g.fill();
  g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  // kilau diagonal
  g.fillStyle = 'rgba(255,255,255,0.45)';
  g.beginPath(); g.moveTo(40, 30); g.lineTo(70, 30); g.lineTo(46, 98); g.lineTo(22, 98); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(180, 30); g.lineTo(196, 30); g.lineTo(172, 98); g.lineTo(156, 98); g.closePath(); g.fill();
  // tepi tajam: strip bawah hampir putih + garis tinta di atasnya
  g.beginPath(); g.roundRect(16, 88, 224, 12, 5); g.fillStyle = '#ffffff'; g.fill();
  g.beginPath(); g.moveTo(18, 88); g.lineTo(238, 88); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  cached = t; return t;
}

/** silet di tangan kanan karakter `who` — posisi dihitung per frame dari charPts (pose rig).
 *  `grip` menggeser bilah sepanjang sumbunya supaya bola tangan terlihat memegang ujung bilah,
 *  bukan tertutup seluruhnya di balik bilah. */
export const SiletHand: React.FC<{who: string; f: number; st: SiletStage; cam: THREE.Vector3; tilt?: number; size?: number; grip?: number}> = ({who, f, st, cam, tilt = -0.55, size = 0.105, grip = 0.03}) => {
  const tex = useMemo(() => (typeof document === 'undefined' ? null : siletTex()), []);
  const sd = st.people.find((p: PersonP) => p.who === who);
  if (!sd || !tex) return null;
  const hp = charPts(sd, f, cam).handR;
  // sedikit ke arah kamera supaya tidak tertutup bidang badan karakter
  const dir = new THREE.Vector3().subVectors(cam, hp).normalize().multiplyScalar(0.025);
  const p = hp.clone().add(dir);
  const yaw = Math.atan2(cam.x - p.x, cam.z - p.z);
  // sumbu panjang bilah di dunia (setelah yaw + tilt) — geser bilah ke bawah-kiri supaya tangan
  // terlihat memegang ujung kanan-atas bilah
  const axis = new THREE.Vector3(Math.cos(yaw) * Math.cos(tilt), Math.sin(tilt), -Math.sin(yaw) * Math.cos(tilt));
  p.addScaledVector(axis, -grip);
  return (
    <mesh position={[p.x, p.y, p.z]} rotation={[0, yaw, tilt]}>
      <planeGeometry args={[size, size / 2]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
};
