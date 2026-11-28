// Props untuk episode 13_haji (Kakek Haji Cerita Zaman Dulu) — radio jadul, TV modern, HP.
// BUKAN bagian engine: prop ini hidup di folder episode, pola persis silet.tsx (07_kuku):
// gambar 2D CanvasTexture -> kartu plane -> ditempel di dunia (radio/TV) atau di tangan (HP).
// Radio + TV pakai meshStandardMaterial supaya ikut cahaya ruangan (radio duduk di set Jadul
// yang gelap berlilin — basic material akan kelihatan menyala sendiri). HP di tangan pakai
// meshBasicMaterial seperti silet (harus terbaca dari dekat).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import type {PersonP} from '../../engine/chars/rig';
/** Stage minimal yang dibutuhkan prop ini (hanya daftar orang). */
export type PropStage = {people: PersonP[]};

const INK = '#241726';
let radioCached: THREE.CanvasTexture | null = null;
let tvCached: THREE.CanvasTexture | null = null;
let hpCached: THREE.CanvasTexture | null = null;

/** radio kotak kayu jadul: badan kayu + grille speaker bundar + dial tuning + kenop. */
export function radioTex(): THREE.CanvasTexture {
  if (radioCached) return radioCached;
  const c = document.createElement('canvas'); c.width = 256; c.height = 176;
  const g = c.getContext('2d')!;
  g.lineJoin = g.lineCap = 'round';
  // badan kayu
  const wood = g.createLinearGradient(0, 0, 0, 176);
  wood.addColorStop(0, '#8a5426'); wood.addColorStop(0.5, '#6e3f1c'); wood.addColorStop(1, '#54300f');
  g.beginPath(); g.roundRect(6, 6, 244, 164, 10); g.fillStyle = wood; g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  // serat kayu horizontal
  g.strokeStyle = 'rgba(40,20,5,0.35)'; g.lineWidth = 2;
  for (const y of [30, 58, 150]) { g.beginPath(); g.moveTo(14, y); g.bezierCurveTo(90, y + 5, 170, y - 5, 242, y); g.stroke(); }
  // pelat merk kuningan + tulisan RADIO
  g.beginPath(); g.roundRect(96, 16, 64, 20, 4); g.fillStyle = '#c9a13a'; g.fill();
  g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('RADIO', 128, 27);
  // grille speaker bundar (kiri): lingkaran gelap + cincin + titik-titik
  g.beginPath(); g.arc(62, 102, 46, 0, Math.PI * 2); g.fillStyle = '#2e2015'; g.fill();
  g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 2;
  for (const r of [36, 26, 16]) { g.beginPath(); g.arc(62, 102, r, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#8a6a3a';
  for (let a = 0; a < 8; a++) { const t = (a / 8) * Math.PI * 2; g.beginPath(); g.arc(62 + Math.cos(t) * 46 * 0.82, 102 + Math.sin(t) * 46 * 0.82, 2.5, 0, Math.PI * 2); g.fill(); }
  // dial tuning (kanan atas): panel krem + garis frekuensi + jarum merah
  g.beginPath(); g.roundRect(122, 52, 116, 52, 6); g.fillStyle = '#f2e6c8'; g.fill();
  g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#5a4a30'; g.lineWidth = 2;
  for (let i = 0; i <= 8; i++) { const x = 132 + i * 12; g.beginPath(); g.moveTo(x, 62); g.lineTo(x, i % 2 ? 70 : 76); g.stroke(); }
  g.strokeStyle = '#c0392b'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(186, 62); g.lineTo(186, 96); g.stroke();
  // dua kenop di bawah dial
  for (const x of [150, 206]) {
    g.beginPath(); g.arc(x, 132, 16, 0, Math.PI * 2); g.fillStyle = '#3a2a18'; g.fill();
    g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(x, 132); g.lineTo(x + 9, 122); g.lineWidth = 3; g.strokeStyle = '#e8d8a8'; g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  radioCached = t; return t;
}

/** TV layar datar modern, layar mati (off): kaca gelap + kilau diagonal + LED standby merah. */
export function tvTex(): THREE.CanvasTexture {
  if (tvCached) return tvCached;
  const c = document.createElement('canvas'); c.width = 256; c.height = 144;
  const g = c.getContext('2d')!;
  // bezel hitam
  g.fillStyle = '#0c0d10'; g.fillRect(0, 0, 256, 144);
  // layar: gradasi gelap biru-kehitaman
  const scr = g.createLinearGradient(0, 0, 256, 144);
  scr.addColorStop(0, '#232833'); scr.addColorStop(0.5, '#14171e'); scr.addColorStop(1, '#0a0b0e');
  g.fillStyle = scr; g.fillRect(8, 8, 240, 120);
  // kilau diagonal samar (pantulan cahaya ruangan)
  g.fillStyle = 'rgba(255,255,255,0.07)';
  g.beginPath(); g.moveTo(60, 8); g.lineTo(110, 8); g.lineTo(40, 128); g.lineTo(8, 128); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(150, 8); g.lineTo(168, 8); g.lineTo(98, 128); g.lineTo(80, 128); g.closePath(); g.fill();
  // garis tepi layar
  g.lineWidth = 2; g.strokeStyle = '#000000'; g.strokeRect(8, 8, 240, 120);
  // LED standby merah di kanan bawah bezel
  g.beginPath(); g.arc(238, 136, 3, 0, Math.PI * 2); g.fillStyle = '#e33'; g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  tvCached = t; return t;
}

/** HP smartphone: bodi gelap + layar menyala redup (biru-abu, ikon aplikasi + balon chat). */
export function hpTex(): THREE.CanvasTexture {
  if (hpCached) return hpCached;
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d')!;
  g.lineJoin = g.lineCap = 'round';
  // bodi gelap
  g.beginPath(); g.roundRect(4, 4, 120, 248, 16); g.fillStyle = '#14161c'; g.fill();
  g.lineWidth = 3; g.strokeStyle = '#3a3f4a'; g.stroke();
  // layar menyala redup
  const scr = g.createLinearGradient(0, 12, 0, 244);
  scr.addColorStop(0, '#4a5c74'); scr.addColorStop(0.5, '#33414f'); scr.addColorStop(1, '#232f3c');
  g.beginPath(); g.roundRect(12, 12, 104, 232, 8); g.fillStyle = scr; g.fill();
  // status bar
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.beginPath(); g.roundRect(20, 20, 34, 5, 2); g.fill();
  g.beginPath(); g.roundRect(96, 20, 12, 5, 2); g.fill();
  // balon chat putih (pesan masuk)
  g.beginPath(); g.roundRect(22, 44, 66, 26, 8); g.fillStyle = '#e8eef4'; g.fill();
  g.fillStyle = '#7a8a9a';
  g.beginPath(); g.roundRect(28, 52, 54, 4, 2); g.fill();
  g.beginPath(); g.roundRect(28, 60, 38, 4, 2); g.fill();
  // balon chat hijau (balasan)
  g.beginPath(); g.roundRect(44, 82, 62, 26, 8); g.fillStyle = '#7fc97f'; g.fill();
  g.fillStyle = 'rgba(20,60,20,0.5)';
  g.beginPath(); g.roundRect(50, 90, 50, 4, 2); g.fill();
  g.beginPath(); g.roundRect(50, 98, 34, 4, 2); g.fill();
  // deret ikon aplikasi (redup)
  const cols = ['#c05a5a', '#5a8ac0', '#5ac08a', '#c0a05a'];
  cols.forEach((col, i) => {
    g.beginPath(); g.roundRect(22 + i * 24, 150, 18, 18, 5); g.fillStyle = col; g.fill();
  });
  // tombol home
  g.beginPath(); g.roundRect(54, 228, 20, 6, 3); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  hpCached = t; return t;
}

/** Posisi default tiap prop (dipakai test video + episode 13_haji):
 *  radio: ujung kiri meja rendah set Jadul ([-0.5, 0.46, 6.0]) — jauh dari lilin utama
 *    ([-0.3, 0.46, 6.35]) dan kendi ([0.35..0.5, 0.5, 5.85..6.2]).
 *  tv: dinding belakang set Rumah ([1.2, 0.95, -2.5]) — di antara jam dinding (x 0) dan
 *    jendela kanan (x 2.0..3.6), di atas bangku kayu. */
export const RADIO_POS: [number, number, number] = [-0.5, 0.46, 6.0];
export const RADIO_SIZE: [number, number] = [0.5, 0.32];   // ~1,7x radio kayu asli (30 cm)
export const TV_POS: [number, number, number] = [1.2, 0.95, -2.5];
export const TV_SIZE: [number, number] = [1.5, 0.84];      // ~1,2x TV 55" (1,23 m)

/** Radio di atas meja (dunia, bukan di tangan). Antena batang miring dari sudut kanan atas. */
export const RadioProp: React.FC<{pos?: [number, number, number]; size?: [number, number]}> = ({pos = RADIO_POS, size = RADIO_SIZE}) => {
  const tex = useMemo(() => (typeof document === 'undefined' ? null : radioTex()), []);
  if (!tex) return null;
  const [w, h] = size;
  const ax = pos[0] + w * 0.4, ay = pos[1] + h;   // pangkal antena: sudut kanan atas radio
  return (
    <group>
      <mesh position={[pos[0], pos[1] + h / 2, pos[2]]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.85} />
      </mesh>
      {/* antena: batang tipis miring ke kanan atas */}
      <mesh position={[ax + 0.14, ay + 0.22, pos[2]]} rotation={[0, 0, -0.55]}>
        <cylinderGeometry args={[0.008, 0.008, 0.55, 8]} />
        <meshStandardMaterial color="#3a3f46" roughness={0.4} metalness={0.6} />
      </mesh>
    </group>
  );
};

/** TV layar datar di atas bangku kayu rendah (dunia, bukan di tangan). */
export const TvProp: React.FC<{pos?: [number, number, number]; size?: [number, number]}> = ({pos = TV_POS, size = TV_SIZE}) => {
  const tex = useMemo(() => (typeof document === 'undefined' ? null : tvTex()), []);
  if (!tex) return null;
  const [w, h] = size;
  return (
    <group>
      {/* bangku TV: kotak kayu rendah di bawah layar */}
      <mesh position={[pos[0], 0.25, pos[2] - 0.12]}>
        <boxGeometry args={[1.3, 0.5, 0.45]} />
        <meshStandardMaterial color="#6a4526" roughness={0.9} />
      </mesh>
      <mesh position={[pos[0], pos[1], pos[2]]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.35} metalness={0.1} />
      </mesh>
    </group>
  );
};

/** HP di tangan kanan karakter `who` — posisi dihitung per frame dari charPts (pose rig),
 *  pola persis SiletHand: sedikit ke arah kamera + geser sepanjang sumbu supaya bola tangan
 *  terlihat memegang ujung bawah HP. */
export const HpHand: React.FC<{who: string; f: number; st: PropStage; cam: THREE.Vector3; tilt?: number; size?: number; grip?: number}> = ({who, f, st, cam, tilt = -0.2, size = 0.10, grip = 0.02}) => {
  const tex = useMemo(() => (typeof document === 'undefined' ? null : hpTex()), []);
  const sd = st.people.find((p: PersonP) => p.who === who);
  if (!sd || !tex) return null;
  const hp = charPts(sd, f, cam).handR;
  // sedikit ke arah kamera supaya tidak tertutup bidang badan karakter
  const dir = new THREE.Vector3().subVectors(cam, hp).normalize().multiplyScalar(0.025);
  const p = hp.clone().add(dir);
  const yaw = Math.atan2(cam.x - p.x, cam.z - p.z);
  // sumbu panjang HP di dunia (setelah yaw + tilt) — geser HP ke bawah supaya tangan
  // terlihat memegang ujung bawah HP, layar menghadap kamera
  const axis = new THREE.Vector3(Math.cos(yaw) * Math.cos(tilt), Math.sin(tilt), -Math.sin(yaw) * Math.cos(tilt));
  p.addScaledVector(axis, -grip);
  return (
    <mesh position={[p.x, p.y, p.z]} rotation={[0, yaw, tilt]}>
      <planeGeometry args={[size, size * 1.87]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
};
