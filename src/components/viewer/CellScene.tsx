"use client";
// Original MedRig conceptual 3D models of cells and microbes. Not to scale; colours illustrative.
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, OrbitControls, RoundedBox } from "@react-three/drei";
import {
  BufferGeometry, CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry, DataTexture, DoubleSide, IcosahedronGeometry,
  InstancedMesh, Matrix4, Plane, Quaternion, RepeatWrapping, SphereGeometry, Vector3, type Group,
} from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { SpecimenId, StainId } from "@/lib/cell-models";

type V = [number, number, number];
type Focus = Record<string, { p: V; d: number; v?: V }>;

/* ------------------------------------------------------------------ deterministic helpers */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function wobble(x: number, y: number, z: number, f: number, s: number) {
  return 0.5 * (Math.sin(f * x + s) * Math.cos(f * 1.3 * y + s * 2) + Math.sin(f * 1.7 * z + s * 3) * Math.cos(f * 0.9 * x + s)) + 0.25 * Math.sin(f * 2.3 * (x + y + z) + s);
}
/** Organic, smoothly shaded closed surface. */
function blob(r: number, scale: V = [1, 1, 1], amp = 0.04, freq = 2.5, seed = 1, detail = 5): BufferGeometry {
  let g: BufferGeometry = new IcosahedronGeometry(1, detail);
  g.deleteAttribute("normal"); g.deleteAttribute("uv");
  g = mergeVertices(g);
  const p = g.attributes.position, v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const k = r * (1 + amp * wobble(v.x, v.y, v.z, freq, seed));
    p.setXYZ(i, v.x * k * scale[0], v.y * k * scale[1], v.z * k * scale[2]);
  }
  g.computeVertexNormals();
  return g;
}
function walk(rand: () => number, n: number, radii: V, step: number, start: V = [0, 0, 0]) {
  const pts: Vector3[] = [new Vector3(...start)], dir = new Vector3(1, 0, 0);
  for (let i = 1; i < n; i++) {
    dir.add(new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(1.2)).normalize();
    const next = pts[i - 1].clone().addScaledVector(dir, step);
    const q = (next.x / radii[0]) ** 2 + (next.y / radii[1]) ** 2 + (next.z / radii[2]) ** 2;
    if (q > 1) { dir.multiplyScalar(-1).add(new Vector3(-next.x, -next.y, -next.z).normalize()).normalize(); next.copy(pts[i - 1]).addScaledVector(dir, step); }
    pts.push(next);
  }
  return new CatmullRomCurve3(pts);
}
function fibonacci(n: number) {
  return Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return new Vector3(r * Math.cos(a), y, r * Math.sin(a)); });
}
const UP = new Vector3(0, 1, 0);
function oriented(pos: Vector3, normal: Vector3, scale = 1) {
  return new Matrix4().compose(pos, new Quaternion().setFromUnitVectors(UP, normal.clone().normalize()), new Vector3(scale, scale, scale));
}
let grainTexture: DataTexture | null = null;
function grain() {
  if (grainTexture) return grainTexture;
  const n = 128, data = new Uint8Array(n * n * 4), rand = rng(7);
  for (let i = 0; i < n * n; i++) { const v = 90 + rand() * 165; data.set([v, v, v, 255], i * 4); }
  grainTexture = new DataTexture(data, n, n);
  grainTexture.wrapS = grainTexture.wrapT = RepeatWrapping; grainTexture.repeat.set(6, 6); grainTexture.needsUpdate = true;
  return grainTexture;
}

/* ------------------------------------------------------------------ colours and selection */
const HAEMATOXYLIN = new Set(["nucleus", "chromatin", "nucleolus", "ribosomes", "rer", "pores", "nucleoid", "plasmids", "dna", "rnp"]);
const GRAM_POS = new Set(["pos-wall", "pos-membrane", "teichoic"]);
function stainColour(stain: StainId, specimen: SpecimenId, part: string, base: string) {
  if (stain === "he") {
    if (HAEMATOXYLIN.has(part)) return part === "nucleolus" ? "#2b1d63" : part === "ribosomes" || part === "rer" ? "#6f5fb8" : "#43358f";
    return ["wall", "membrane", "inner", "envelope"].includes(part) ? "#f7cfdc" : part === "vacuole" ? "#fbe8ee" : part === "mitochondria" ? "#e0668f" : "#ef9fb8";
  }
  if (stain === "gram") {
    if (specimen === "gram") return GRAM_POS.has(part) ? (part === "teichoic" ? "#7d4bb3" : "#5a2a8c") : part === "porins" ? "#c94f73" : "#e57696";
    return ["capsule"].includes(part) ? "#f6c4d2" : HAEMATOXYLIN.has(part) ? "#c2416a" : "#e8809d";
  }
  return base;
}
type Ctx = { selected: string | null; hovered: string | null; stain: StainId; specimen: SpecimenId; shells: Set<string>; clip: Plane[] };
const SceneCtx = createContext<Ctx>({ selected: null, hovered: null, stain: "illustrative", specimen: "animal", shells: new Set(), clip: [] });

function Mat({ part, c, o = 1, r = 0.5, sheen = 0.6, flat = false, bump = false, side2 = false }: { part: string; c: string; o?: number; r?: number; sheen?: number; flat?: boolean; bump?: boolean; side2?: boolean }) {
  const { selected, hovered, stain, specimen, shells, clip } = useContext(SceneCtx);
  const colour = stainColour(stain, specimen, part, c);
  const glow = selected === part ? 0.55 : hovered === part ? 0.22 : 0;
  const shell = shells.has(part) || specimen === "gram";
  const transparent = o < 1;
  return <meshPhysicalMaterial color={colour} emissive={colour} emissiveIntensity={glow} roughness={r} metalness={0} clearcoat={0.35} clearcoatRoughness={0.4}
    sheen={sheen} sheenColor={new Color(colour).offsetHSL(0, -0.1, 0.25)} sheenRoughness={0.5} flatShading={flat}
    transparent={transparent} opacity={o} depthWrite={!transparent} side={shell || side2 || transparent ? DoubleSide : undefined}
    bumpMap={bump ? grain() : null} bumpScale={bump ? 0.6 : 1} clippingPlanes={shell ? clip : []} />;
}
/** Mesh tagged with its part id for picking. */
function M({ part, geometry, p, rot, s, children }: { part: string; geometry?: BufferGeometry; p?: V; rot?: V; s?: V | number; children?: ReactNode }) {
  return <mesh userData={{ part }} geometry={geometry} position={p} rotation={rot} scale={s}>{children}</mesh>;
}
function Instanced({ part, geometry, matrices, children }: { part: string; geometry: BufferGeometry; matrices: Matrix4[]; children: ReactNode }) {
  const ref = useRef<InstancedMesh>(null);
  useEffect(() => { const m = ref.current; if (!m) return; matrices.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }, [matrices]);
  return <instancedMesh ref={ref} userData={{ part }} args={[geometry, undefined, matrices.length]}>{children}</instancedMesh>;
}
function Tube({ part, curve, r, c, seg = 200, o = 1 }: { part: string; curve: CatmullRomCurve3; r: number; c: string; seg?: number; o?: number }) {
  return <mesh userData={{ part }}><tubeGeometry args={[curve, seg, r, 8, false]} /><Mat part={part} c={c} o={o} r={0.45} /></mesh>;
}

/* ------------------------------------------------------------------ organelles */
function Nucleus({ at, r, pores = true, seed = 3 }: { at: V; r: number; pores?: boolean; seed?: number }) {
  const geo = useMemo(() => blob(r, [1.05, 0.95, 1], 0.05, 3, seed, 5), [r, seed]);
  const inner = useMemo(() => blob(r * 0.96, [1.05, 0.95, 1], 0.05, 3, seed, 4), [r, seed]);
  const nucleolusGeo = useMemo(() => blob(r * 0.3, [1, 0.9, 1], 0.12, 4, seed + 4, 4), [r, seed]);
  const chromatin = useMemo(() => { const rand = rng(seed * 11); return Array.from({ length: 5 }, () => walk(rand, 90, [r * 0.75, r * 0.65, r * 0.7], r * 0.09)); }, [r, seed]);
  const poreGeo = useMemo(() => new CylinderGeometry(r * 0.045, r * 0.045, r * 0.05, 10, 1, true), [r]);
  const poreMats = useMemo(() => fibonacci(140).map(n => oriented(n.clone().multiplyScalar(r * 0.995).multiply(new Vector3(1.05, 0.95, 1)), n)), [r]);
  return <group position={at}>
    <M part="nucleus" geometry={geo}><Mat part="nucleus" c="#e879c6" o={0.82} r={0.55} bump /></M>
    <M part="nucleus" geometry={inner}><Mat part="nucleus" c="#c25aa8" o={0.5} r={0.7} bump /></M>
    {pores && <Instanced part="pores" geometry={poreGeo} matrices={poreMats}><Mat part="pores" c="#fde68a" r={0.4} /></Instanced>}
    <M part="nucleolus" geometry={nucleolusGeo} p={[r * 0.2, r * 0.18, r * 0.15]}><Mat part="nucleolus" c="#9d174d" r={0.6} bump /></M>
    {chromatin.map((c, i) => <Tube key={i} part="chromatin" curve={c} r={r * 0.018} c="#7c3aed" seg={260} />)}
  </group>;
}
function Mito({ m, part = "mitochondria" }: { m: Matrix4; part?: string }) {
  const p = new Vector3(), q = new Quaternion(), s = new Vector3(); m.decompose(p, q, s);
  return <group position={p} quaternion={q} scale={s}>
    <M part={part} rot={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.22, 0.55, 8, 24]} /><Mat part={part} c="#e07b39" o={0.55} r={0.45} bump /></M>
    <M part={part} rot={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.19, 0.5, 8, 20]} /><Mat part={part} c="#b45309" o={0.45} r={0.6} /></M>
    {[-0.3, -0.18, -0.06, 0.06, 0.18, 0.3].map((x, i) => <M key={x} part={part} p={[x, i % 2 ? 0.03 : -0.03, 0]}><boxGeometry args={[0.025, 0.28, 0.3]} /><Mat part={part} c="#fbbf24" r={0.5} /></M>)}
  </group>;
}
function Golgi({ at, rot, part = "golgi" }: { at: V; rot: V; part?: string }) {
  const sheet = useMemo(() => new SphereGeometry(1.2, 48, 12, 0, Math.PI * 2, 0, 0.42), []);
  return <group position={at} rotation={rot}>
    {Array.from({ length: 6 }, (_, i) => <M key={i} part={part} geometry={sheet} p={[0, -1.2 + i * 0.11, 0]} s={[1 - i * 0.07, 1, 0.75 - i * 0.04]}><Mat part={part} c="#65c94a" r={0.45} side2 /></M>)}
    {Array.from({ length: 10 }, (_, i) => { const a = i * 0.63; return <M key={"v" + i} part="vesicles" p={[Math.cos(a) * 0.55, -0.55 + (i % 3) * 0.12, Math.sin(a) * 0.4]}><sphereGeometry args={[0.05, 16, 12]} /><Mat part="vesicles" c="#fde047" r={0.35} /></M>; })}
  </group>;
}
function RoughER({ at, r, seed = 5, ribosomes = true }: { at: V; r: number; seed?: number; ribosomes?: boolean }) {
  const sheets = useMemo(() => Array.from({ length: 4 }, (_, i) => {
    const g = new SphereGeometry(r + i * r * 0.12, 64, 32, -0.6 + i * 0.15, 1.7, 0.9, 1.3);
    const p = g.attributes.position, v = new Vector3();
    for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); v.multiplyScalar(1 + 0.05 * Math.sin(v.y * 9 + i + seed) * Math.cos(v.x * 7)); p.setXYZ(k, v.x, v.y, v.z); }
    g.computeVertexNormals(); return g;
  }), [r, seed]);
  const ribo = useMemo(() => {
    if (!ribosomes) return [];
    const rand = rng(seed * 3), out: Matrix4[] = [];
    sheets.forEach(g => { const p = g.attributes.position, n = g.attributes.normal; for (let k = 0; k < p.count; k += 7) if (rand() < 0.45) { const pos = new Vector3().fromBufferAttribute(p, k), nor = new Vector3().fromBufferAttribute(n, k); out.push(oriented(pos.addScaledVector(nor, 0.02), nor)); } });
    return out;
  }, [sheets, ribosomes, seed]);
  const riboGeo = useMemo(() => new SphereGeometry(0.022, 6, 5), []);
  return <group position={at}>
    {sheets.map((g, i) => <M key={i} part="rer" geometry={g}><Mat part="rer" c="#38bdf8" o={0.5} r={0.5} side2 /></M>)}
    {ribo.length > 0 && <Instanced part="ribosomes" geometry={riboGeo} matrices={ribo}><Mat part="ribosomes" c="#1e3a8a" r={0.6} /></Instanced>}
  </group>;
}
function Spheres({ part, items, c, o = 1 }: { part: string; items: { p: V; r: number }[]; c: string; o?: number }) {
  return <>{items.map((x, i) => <M key={i} part={part} p={x.p}><sphereGeometry args={[x.r, 24, 18]} /><Mat part={part} c={c} o={o} r={0.4} bump /></M>)}</>;
}
function Centrosome({ at }: { at: V }) {
  const geo = useMemo(() => new CylinderGeometry(0.018, 0.018, 0.42, 6), []);
  const mats = useMemo(() => { const out: Matrix4[] = []; [0, 1].forEach(c => { for (let i = 0; i < 9; i++) for (let t = 0; t < 3; t++) { const a = i * Math.PI * 2 / 9 + t * 0.07, rr = 0.11 + t * 0.03; const pos = c ? new Vector3(Math.cos(a) * rr, 0, Math.sin(a) * rr) : new Vector3(Math.cos(a) * rr, Math.sin(a) * rr, 0.3); out.push(oriented(pos, c ? UP : new Vector3(0, 0, 1))); } }); return out; }, []);
  return <group position={at}><Instanced part="centrosome" geometry={geo} matrices={mats}><Mat part="centrosome" c="#22d3ee" r={0.35} /></Instanced></group>;
}

/* ------------------------------------------------------------------ specimens */
const inside = (p: Vector3, r: V, f = 1) => (p.x / r[0]) ** 2 + (p.y / r[1]) ** 2 + (p.z / r[2]) ** 2 < f * f;
function scatter(rand: () => number, n: number, radii: V, ok: (p: Vector3) => boolean, f = 0.85) {
  const out: Vector3[] = []; let guard = 0;
  while (out.length < n && guard++ < n * 200) { const p = new Vector3((rand() * 2 - 1) * radii[0], (rand() * 2 - 1) * radii[1], (rand() * 2 - 1) * radii[2]); if (inside(p, radii, f) && ok(p)) out.push(p); }
  return out;
}
function randomQuat(rand: () => number) { return new Quaternion().setFromUnitVectors(UP, new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize()); }

const ANIMAL_R: V = [4.0, 3.0, 3.3], NUC: V = [-0.5, 0.25, 0];
export const ANIMAL_FOCUS: Focus = {
  membrane: { p: [3.4, 1.2, 1.4], d: 4 }, nucleus: { p: NUC, d: 4.6, v: [0.15, 0.9, 1] }, nucleolus: { p: [-0.2, 0.5, 0.2], d: 2.6, v: [1, 0.5, 1] }, chromatin: { p: [-0.7, 0, 0.3], d: 2.6 }, pores: { p: [-0.5, 1.4, 0.4], d: 2.2 },
  rer: { p: [0.9, -0.5, 0.6], d: 2.8 }, ser: { p: [-2.4, -1.3, 0.6], d: 2.6 }, golgi: { p: [2.1, -0.9, 0.5], d: 2.6 }, mitochondria: { p: [1.8, 1.2, 1.2], d: 2.2 }, lysosomes: { p: [-2.4, 1.2, 0.8], d: 2.4 },
  peroxisomes: { p: [-1.6, -1.8, -0.6], d: 2.4 }, vesicles: { p: [2.4, -0.4, 0.8], d: 2 }, ribosomes: { p: [0.8, -0.9, 1.1], d: 1.6 }, centrosome: { p: [1.0, 1.15, 0.7], d: 1.6 }, cytoskeleton: { p: [2, 1.6, 0.6], d: 3 },
};
function AnimalCell() {
  const L = useMemo(() => {
    const rand = rng(42), nuc = new Vector3(...NUC), golgi = new Vector3(2.1, -0.9, 0.5);
    const away = (p: Vector3, d = 2.0) => p.distanceTo(nuc) > d && p.distanceTo(golgi) > 1.1;
    const mito = scatter(rand, 10, ANIMAL_R, p => away(p, 2.15), 0.78).map(p => new Matrix4().compose(p, randomQuat(rand), new Vector3(1, 1, 1).multiplyScalar(0.9 + rand() * 0.5)));
    const lyso = scatter(rand, 8, ANIMAL_R, p => away(p), 0.8).map(p => ({ p: p.toArray() as V, r: 0.12 + rand() * 0.1 }));
    const perox = scatter(rand, 6, ANIMAL_R, p => away(p), 0.8).map(p => ({ p: p.toArray() as V, r: 0.09 + rand() * 0.06 }));
    const ves = scatter(rand, 26, ANIMAL_R, p => away(p, 1.6), 0.85).map(p => ({ p: p.toArray() as V, r: 0.045 + rand() * 0.03 }));
    const ribo = scatter(rand, 650, ANIMAL_R, p => p.distanceTo(nuc) > 1.4, 0.9).map(p => new Matrix4().makeTranslation(p.x, p.y, p.z));
    const centro = new Vector3(1.0, 1.15, 0.7);
    const tubules = fibonacci(28).map(n => { const end = n.clone().multiply(new Vector3(...ANIMAL_R)).multiplyScalar(0.93); const mid = centro.clone().lerp(end, 0.5).add(new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.6)); return new CatmullRomCurve3([centro.clone(), mid, end]); });
    const ser = Array.from({ length: 7 }, () => walk(rand, 26, [0.9, 0.6, 0.7], 0.16)).map(c => new CatmullRomCurve3(c.points.map(p => p.add(new Vector3(-2.4, -1.3, 0.5)))));
    return { mito, lyso, perox, ves, ribo, tubules, ser };
  }, []);
  const membrane = useMemo(() => blob(1, ANIMAL_R, 0.035, 2.2, 9, 6), []);
  const ribo = useMemo(() => new SphereGeometry(0.022, 6, 5), []);
  return <>
    <M part="membrane" geometry={membrane}><Mat part="membrane" c="#6aa7ff" o={0.32} r={0.25} sheen={1} /></M>
    <Nucleus at={NUC} r={1.3} />
    <RoughER at={NUC} r={1.55} />
    <Golgi at={[2.1, -0.9, 0.5]} rot={[0.3, 0.4, 1.9]} />
    {L.mito.map((m, i) => <Mito key={i} m={m} />)}
    <Spheres part="lysosomes" items={L.lyso} c="#facc15" />
    <Spheres part="peroxisomes" items={L.perox} c="#fb923c" />
    <Spheres part="vesicles" items={L.ves} c="#fde047" />
    <Instanced part="ribosomes" geometry={ribo} matrices={L.ribo}><Mat part="ribosomes" c="#1e3a8a" r={0.6} /></Instanced>
    <Centrosome at={[1.0, 1.15, 0.7]} />
    {L.tubules.map((c, i) => <Tube key={i} part="cytoskeleton" curve={c} r={0.008} c="#a5f3fc" seg={24} o={0.35} />)}
    {L.ser.map((c, i) => <Tube key={i} part="ser" curve={c} r={0.045} c="#34d399" seg={80} />)}
  </>;
}

export const PLANT_FOCUS: Focus = {
  wall: { p: [3.4, 1.6, 2.2], d: 3.6 }, membrane: { p: [3.2, -1.4, 2.0], d: 3 }, plasmodesmata: { p: [3.5, 0.5, 0], d: 2 }, vacuole: { p: [0.4, 0, 0], d: 6 },
  chloroplasts: { p: [0.7, 1.75, 0], d: 3.4, v: [0.2, 1, 0.7] }, nucleus: { p: [-2.3, 1.0, 0.9], d: 3 }, nucleolus: { p: [-2.15, 1.15, 1.0], d: 1.6 }, mitochondria: { p: [-2.6, -1.4, 1.2], d: 2 }, golgi: { p: [-2.7, -0.4, -1.3], d: 2.2 }, rer: { p: [-1.6, 0.6, 1.1], d: 2.2 }, ribosomes: { p: [-1.5, 0.5, 1.2], d: 1.4 },
};
function Chloroplast({ m }: { m: Matrix4 }) {
  const p = new Vector3(), q = new Quaternion(), s = new Vector3(); m.decompose(p, q, s);
  return <group position={p} quaternion={q}>
    <M part="chloroplasts" s={[0.75, 0.32, 0.5]}><sphereGeometry args={[1, 32, 20]} /><Mat part="chloroplasts" c="#4ade80" o={0.5} r={0.4} bump /></M>
    {Array.from({ length: 6 }, (_, g) => <group key={g} position={[(g % 3 - 1) * 0.42, 0, g < 3 ? 0.18 : -0.18]}>
      {Array.from({ length: 5 }, (_, k) => <M key={k} part="chloroplasts" p={[0, -0.12 + k * 0.055, 0]}><cylinderGeometry args={[0.12, 0.12, 0.035, 20]} /><Mat part="chloroplasts" c="#15803d" r={0.5} /></M>)}
    </group>)}
    <M part="chloroplasts" p={[0.1, 0.05, 0]} s={[0.16, 0.08, 0.1]}><sphereGeometry args={[1, 16, 12]} /><Mat part="chloroplasts" c="#f8fafc" r={0.3} /></M>
  </group>;
}
function PlantCell() {
  const L = useMemo(() => {
    const rand = rng(17), out: Matrix4[] = [];
    const faces: [V, V][] = [[[0, 1, 0], [0, 1.72, 0]], [[0, -1, 0], [0, -1.72, 0]], [[0, 0, 1], [0, 0, 1.72]], [[0, 0, -1], [0, 0, -1.72]]];
    faces.forEach(([n, c], f) => { for (let i = 0; i < 4; i++) { const pos = new Vector3(...c).add(new Vector3(-2.2 + i * 1.35 + rand() * 0.4, f >= 2 ? (rand() - 0.5) * 2.2 : 0, f < 2 ? (rand() - 0.5) * 2.2 : 0)); if (pos.x < -1.5 && pos.y > 0.3 && f !== 1) continue; out.push(new Matrix4().compose(pos, new Quaternion().setFromUnitVectors(UP, new Vector3(...n)), new Vector3(1, 1, 1))); } });
    const mito = [[-2.6, -1.4, 1.2], [-2.9, 0.4, -1.4], [2.9, -1.2, -1.3], [2.6, 1.3, -1.2]].map(p => new Matrix4().compose(new Vector3(...p as V), randomQuat(rand), new Vector3(0.8, 0.8, 0.8)));
    const plasmo = Array.from({ length: 6 }, (_, i) => [3.45 * (i % 2 ? 1 : -1), -1.2 + (i >> 1) * 1.2, (rand() - 0.5) * 2] as V);
    return { chl: out, mito, plasmo };
  }, []);
  const vacuole = useMemo(() => blob(1, [2.4, 1.35, 1.35], 0.05, 2, 21, 5), []);
  return <>
    <RoundedBox userData={{ part: "wall" }} args={[7.2, 4.8, 4.8]} radius={0.7} smoothness={6}><Mat part="wall" c="#a3e635" o={0.4} r={0.7} bump /></RoundedBox>
    <RoundedBox userData={{ part: "membrane" }} args={[6.8, 4.4, 4.4]} radius={0.55} smoothness={6}><Mat part="membrane" c="#6aa7ff" o={0.22} r={0.3} sheen={1} /></RoundedBox>
    {L.plasmo.map((p, i) => <M key={i} part="plasmodesmata" p={p} rot={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 0.5, 12]} /><Mat part="plasmodesmata" c="#f59e0b" /></M>)}
    <M part="vacuole" geometry={vacuole} p={[0.4, 0, 0]}><Mat part="vacuole" c="#93c5fd" o={0.35} r={0.15} sheen={1} /></M>
    {L.chl.map((m, i) => <Chloroplast key={i} m={m} />)}
    <Nucleus at={[-2.3, 1.0, 0.9]} r={0.75} seed={8} />
    <RoughER at={[-2.3, 1.0, 0.9]} r={0.9} seed={9} />
    {L.mito.map((m, i) => <Mito key={i} m={m} />)}
    <Golgi at={[-2.7, -0.4, -1.3]} rot={[0.4, 0, 1.2]} />
  </>;
}

export const YEAST_FOCUS: Focus = {
  wall: { p: [-1.6, 1.4, 1.2], d: 3.2 }, membrane: { p: [-1.5, -1.3, 1.1], d: 2.6 }, bud: { p: [2.7, 0.7, 0], d: 3 }, budscar: { p: [-1.5, 1.45, -0.6], d: 2 },
  nucleus: { p: [-0.4, 0.3, 0], d: 2.6 }, vacuole: { p: [0.5, -0.5, 0.1], d: 2.8 }, mitochondria: { p: [-1.2, -0.7, 0.8], d: 1.8 }, rer: { p: [-0.4, 0.3, 0.6], d: 2 },
};
function Yeast() {
  const mother = useMemo(() => blob(1, [2.2, 1.85, 1.85], 0.03, 2, 31, 5), []);
  const motherIn = useMemo(() => blob(1, [2.05, 1.7, 1.7], 0.03, 2, 31, 5), []);
  const bud = useMemo(() => blob(1.05, [1, 1, 1], 0.03, 2, 33, 4), []);
  const vac = useMemo(() => blob(0.8, [1.1, 0.9, 1], 0.06, 3, 34, 4), []);
  const scars = useMemo(() => ([[-1.5, 1.45, -0.6], [-1.9, 0.2, 1.3], [-0.4, -1.75, -0.6]] as V[]).map(p => {
    const v = new Vector3(...p), k = Math.sqrt((v.x / 2.2) ** 2 + (v.y / 1.85) ** 2 + (v.z / 1.85) ** 2); v.divideScalar(k);
    const n = new Vector3(v.x / 2.2 ** 2, v.y / 1.85 ** 2, v.z / 1.85 ** 2).normalize();
    return { p: v.toArray() as V, q: new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), n) };
  }), []);
  const mito = useMemo(() => { const rand = rng(5); return [[-1.1, -0.6, 0.6], [-1.0, 0.5, -0.7], [0.3, 0.8, 0.7], [0.7, -0.8, -0.6], [2.75, 0.6, 0.2]].map(p => new Matrix4().compose(new Vector3(...p as V), randomQuat(rand), new Vector3(0.7, 0.7, 0.7))); }, []);
  return <>
    <M part="wall" geometry={mother}><Mat part="wall" c="#d6b36a" o={0.45} r={0.75} bump /></M>
    <M part="membrane" geometry={motherIn}><Mat part="membrane" c="#6aa7ff" o={0.25} r={0.3} sheen={1} /></M>
    <group position={[2.65, 0.75, 0]}>
      <M part="bud" geometry={bud}><Mat part="bud" c="#e4c27f" o={0.45} r={0.7} bump /></M>
      <M part="bud" p={[0, 0, 0]} s={0.45}><sphereGeometry args={[1, 24, 16]} /><Mat part="nucleus" c="#e879c6" o={0.75} /></M>
    </group>
    {scars.map((s, i) => <mesh key={i} userData={{ part: "budscar" }} position={s.p} quaternion={s.q}><torusGeometry args={[0.28, 0.06, 10, 28]} /><Mat part="budscar" c="#92400e" r={0.8} /></mesh>)}
    <Nucleus at={[-0.4, 0.3, 0]} r={0.7} seed={12} />
    <RoughER at={[-0.4, 0.3, 0]} r={0.85} seed={13} />
    <M part="vacuole" geometry={vac} p={[0.6, -0.45, 0.1]}><Mat part="vacuole" c="#93c5fd" o={0.5} r={0.2} sheen={1} /></M>
    {mito.map((m, i) => <Mito key={i} m={m} />)}
  </>;
}

const ROD_L = 3.4;
function rodPoint(dir: Vector3, r: number, L = ROD_L) { const p = dir.clone().multiplyScalar(r); p.x += Math.sign(dir.x || 1) * L / 2; return p; }
export const BACTERIUM_FOCUS: Focus = {
  capsule: { p: [1.6, 1.25, 0.8], d: 3.5 }, outer: { p: [0.6, 0.95, 0.6], d: 2.6 }, peptidoglycan: { p: [0.2, 0.88, 0.5], d: 2.2 }, inner: { p: [-0.4, 0.82, 0.5], d: 2.2 },
  nucleoid: { p: [0, 0, 0], d: 3 }, plasmids: { p: [1.4, -0.3, 0.2], d: 1.6 }, ribosomes: { p: [-1.2, 0.3, 0.3], d: 1.6 }, flagella: { p: [-4.5, -1.2, 0.5], d: 5 }, pili: { p: [0.5, 1.4, 0.3], d: 2.2 }, inclusions: { p: [-1.5, -0.35, -0.2], d: 1.6 },
};
function Flagellum({ base, dir, phase, spin }: { base: Vector3; dir: Vector3; phase: number; spin: boolean }) {
  const ref = useRef<Group>(null);
  const curve = useMemo(() => new CatmullRomCurve3(Array.from({ length: 120 }, (_, i) => { const t = i / 119, a = t * Math.PI * 2 * 4.5 + phase; return new Vector3(Math.cos(a) * 0.28 * Math.min(1, t * 6), t * 6.5, Math.sin(a) * 0.28 * Math.min(1, t * 6)); })), [phase]);
  const q = useMemo(() => new Quaternion().setFromUnitVectors(UP, dir.clone().normalize()), [dir]);
  useFrame((_, dt) => { if (spin && ref.current) ref.current.rotation.y += dt * 6; });
  return <group position={base} quaternion={q}>
    <M part="flagella"><torusGeometry args={[0.09, 0.03, 8, 20]} /><Mat part="flagella" c="#f97316" /></M>
    <group ref={ref}><Tube part="flagella" curve={curve} r={0.03} c="#fcd34d" seg={300} /></group>
  </group>;
}
function Bacterium({ motion }: { motion: boolean }) {
  const L = useMemo(() => {
    const rand = rng(77);
    const nucleoid = walk(rand, 700, [1.3, 0.45, 0.45], 0.07);
    const ribo = scatter(rand, 800, [ROD_L / 2 + 0.75, 0.78, 0.78], p => Math.abs(p.x) < ROD_L / 2 || new Vector3(Math.abs(p.x) - ROD_L / 2, p.y, p.z).length() < 0.78, 1)
      .filter(p => Math.hypot(p.y, p.z) < 0.8).map(p => new Matrix4().makeTranslation(p.x, p.y, p.z));
    const pili = fibonacci(60).filter((_, i) => i % 2 === 0).map(n => { const base = rodPoint(n, 1.0); return oriented(base, n, 0.6 + rand() * 0.6); });
    const flag = [[-1, -0.3, 0.2], [-1, 0.4, -0.3], [-0.3, -1, 0.1], [-0.2, 0.7, -0.7], [0.4, -0.5, -0.9]].map((d, i) => { const dir = new Vector3(...d as V).normalize(); return { base: rodPoint(dir, 1.05), dir: dir.clone().add(new Vector3(-0.35, 0, 0)).normalize(), phase: i * 1.3 }; });
    return { nucleoid, ribo, pili, flag };
  }, []);
  const riboGeo = useMemo(() => new SphereGeometry(0.03, 6, 5), []);
  const piliGeo = useMemo(() => { const g = new CylinderGeometry(0.012, 0.012, 1, 5); g.translate(0, 0.5, 0); return g; }, []);
  const shells = useMemo(() => ({ capsule: capX(1.28), outer: capX(1.02), pg: capX(0.97), inner: capX(0.92) }), []);
  return <>
    <M part="capsule" geometry={shells.capsule}><Mat part="capsule" c="#c4b5fd" o={0.14} r={0.9} sheen={1} /></M>
    <M part="outer" geometry={shells.outer}><Mat part="outer" c="#60a5fa" o={0.42} r={0.35} bump /></M>
    <M part="peptidoglycan" geometry={shells.pg}><Mat part="peptidoglycan" c="#fbbf24" o={0.55} r={0.6} bump /></M>
    <M part="inner" geometry={shells.inner}><Mat part="inner" c="#38bdf8" o={0.35} r={0.3} /></M>
    <Tube part="nucleoid" curve={L.nucleoid} r={0.018} c="#c026d3" seg={2400} />
    {[[1.4, -0.3, 0.2], [-1.1, 0.35, -0.3], [1.7, 0.3, -0.25]].map((p, i) => <M key={i} part="plasmids" p={p as V} rot={[i, i * 0.7, 0]}><torusGeometry args={[0.16, 0.018, 8, 40]} /><Mat part="plasmids" c="#f472b6" /></M>)}
    <Instanced part="ribosomes" geometry={riboGeo} matrices={L.ribo}><Mat part="ribosomes" c="#1d4ed8" r={0.6} /></Instanced>
    <Instanced part="pili" geometry={piliGeo} matrices={L.pili}><Mat part="pili" c="#e2e8f0" r={0.5} /></Instanced>
    {L.flag.map((f, i) => <Flagellum key={i} base={f.base} dir={f.dir} phase={f.phase} spin={motion} />)}
    <Spheres part="inclusions" items={[{ p: [-1.5, -0.35, -0.2], r: 0.16 }, { p: [0.6, 0.4, -0.35], r: 0.12 }, { p: [-0.5, -0.45, 0.4], r: 0.1 }]} c="#a3e635" />
  </>;
}

/** Points on a capsule (radius r, straight section 2.6 along y) with outward normals. */
const onCapsule = (count: number, r: number) => fibonacci(count).map(n => oriented(new Vector3(n.x * r, n.y * r + Math.sign(n.y) * 1.3, n.z * r), n));
const capY = (r: number) => new CapsuleGeometry(r, 2.6, 12, 48);
const capX = (r: number) => new CapsuleGeometry(r, ROD_L, 16, 48).rotateZ(Math.PI / 2);
export const GRAM_FOCUS: Focus = {
  "pos-wall": { p: [-2.6, 0.4, 0], d: 4.6, v: [0.35, 0.55, 1] }, "pos-membrane": { p: [-2.6, -0.2, 0], d: 4.6, v: [0.35, 0.55, 1] }, teichoic: { p: [-2.6, 0.9, 0], d: 4.6, v: [0.35, 0.55, 1] },
  "neg-outer": { p: [2.6, 0.4, 0], d: 4.6, v: [-0.35, 0.55, 1] }, "neg-wall": { p: [2.6, 0, 0], d: 4.6, v: [-0.35, 0.55, 1] }, "neg-membrane": { p: [2.6, -0.3, 0], d: 4.6, v: [-0.35, 0.55, 1] }, porins: { p: [2.6, 0.9, 0], d: 4.6, v: [-0.35, 0.55, 1] },
};
function GramCompare() {
  const G = useMemo(() => ({ m: capY(1.0), pg: [1.06, 1.13, 1.2, 1.27, 1.34].map(capY), nIn: capY(1.0), nPg: capY(1.09), nOut: capY(1.16) }), []);
  const teich = useMemo(() => { const g = new CylinderGeometry(0.012, 0.012, 0.42, 5); g.translate(0, 0.21, 0); return g; }, []);
  const teichM = useMemo(() => onCapsule(120, 1.0), []);
  const lps = useMemo(() => onCapsule(260, 1.16), []);
  const porin = useMemo(() => new CylinderGeometry(0.05, 0.05, 0.1, 10, 1, true), []);
  const porinM = useMemo(() => onCapsule(70, 1.16), []);
  const hair = useMemo(() => { const g = new CylinderGeometry(0.008, 0.008, 0.16, 4); g.translate(0, 0.08, 0); return g; }, []);
  return <>
    <group position={[-2.6, 0, 0]}>
      <M part="pos-membrane" geometry={G.m}><Mat part="pos-membrane" c="#38bdf8" r={0.3} /></M>
      {G.pg.map((g, i) => <M key={i} part="pos-wall" geometry={g}><Mat part="pos-wall" c={i % 2 ? "#f59e0b" : "#fcd34d"} r={0.6} bump /></M>)}
      <Instanced part="teichoic" geometry={teich} matrices={teichM}><Mat part="teichoic" c="#f43f5e" /></Instanced>
      <Html position={[0, -2.95, 0]} center zIndexRange={[10, 0]} className="pointer-events-none whitespace-nowrap rounded bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">Gram-positive</Html>
    </group>
    <group position={[2.6, 0, 0]}>
      <M part="neg-membrane" geometry={G.nIn}><Mat part="neg-membrane" c="#38bdf8" r={0.3} /></M>
      <M part="neg-wall" geometry={G.nPg}><Mat part="neg-wall" c="#fbbf24" r={0.6} /></M>
      <M part="neg-outer" geometry={G.nOut}><Mat part="neg-outer" c="#60a5fa" r={0.35} bump /></M>
      <Instanced part="neg-outer" geometry={hair} matrices={lps}><Mat part="neg-outer" c="#93c5fd" /></Instanced>
      <Instanced part="porins" geometry={porin} matrices={porinM}><Mat part="porins" c="#a855f7" /></Instanced>
      <Html position={[0, -2.95, 0]} center zIndexRange={[10, 0]} className="pointer-events-none whitespace-nowrap rounded bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">Gram-negative</Html>
    </group>
  </>;
}

export const VIRUS_FOCUS: Focus = { envelope: { p: [1.4, 1.2, 1.0], d: 3.4 }, ha: { p: [1.5, 1.6, 0.8], d: 1.6 }, na: { p: [-1.2, 1.7, 1.0], d: 1.6 }, matrix: { p: [1.0, -0.9, 1.0], d: 2.2 }, rnp: { p: [0, 0, 0], d: 3 } };
function Virus() {
  const env = useMemo(() => blob(2.0, [1, 1, 1], 0.03, 3, 51, 5), []);
  const env2 = useMemo(() => blob(1.92, [1, 1, 1], 0.03, 3, 51, 5), []);
  const mat = useMemo(() => blob(1.82, [1, 1, 1], 0.03, 3, 51, 4), []);
  const S = useMemo(() => {
    const pts = fibonacci(300), rand = rng(9), ha: Matrix4[] = [], na: Matrix4[] = [], heads: Matrix4[] = [];
    pts.forEach(n => { const base = n.clone().multiplyScalar(2.0); if (rand() < 0.83) { ha.push(oriented(base, n)); heads.push(oriented(base.clone().addScaledVector(n, 0.42), n)); } else na.push(oriented(base, n)); });
    const rnp = [[0, 0, 0], ...Array.from({ length: 7 }, (_, i) => [Math.cos(i * 0.9) * 0.55, 0, Math.sin(i * 0.9) * 0.55])].map((c, i) => {
      const len = 1.1 + (i % 4) * 0.25; return new CatmullRomCurve3(Array.from({ length: 160 }, (_, k) => { const t = k / 159, a = t * Math.PI * 2 * 14; const side = t < 0.5 ? 1 : -1, y = (t < 0.5 ? t * 2 : 2 - t * 2) * len - len / 2; return new Vector3(c[0] + Math.cos(a) * 0.05 + side * 0.05, y, c[2] + Math.sin(a) * 0.05); }));
    });
    return { ha, na, heads, rnp };
  }, []);
  const stalk = useMemo(() => { const g = new CylinderGeometry(0.035, 0.05, 0.4, 8); g.translate(0, 0.2, 0); return g; }, []);
  const head = useMemo(() => new SphereGeometry(0.075, 12, 10), []);
  const naGeo = useMemo(() => { const g = new CylinderGeometry(0.015, 0.015, 0.34, 6); g.translate(0, 0.17, 0); return g; }, []);
  const naHead = useMemo(() => { const g = new CylinderGeometry(0.1, 0.1, 0.07, 4); g.translate(0, 0.38, 0); return g; }, []);
  return <>
    <M part="envelope" geometry={env}><Mat part="envelope" c="#f0abfc" o={0.55} r={0.35} bump /></M>
    <M part="envelope" geometry={env2}><Mat part="envelope" c="#e879f9" o={0.45} r={0.4} /></M>
    <M part="matrix" geometry={mat}><Mat part="matrix" c="#fb7185" o={0.6} r={0.55} bump /></M>
    <Instanced part="ha" geometry={stalk} matrices={S.ha}><Mat part="ha" c="#facc15" r={0.45} /></Instanced>
    <Instanced part="ha" geometry={head} matrices={S.heads}><Mat part="ha" c="#fde047" r={0.45} /></Instanced>
    <Instanced part="na" geometry={naGeo} matrices={S.na}><Mat part="na" c="#4ade80" /></Instanced>
    <Instanced part="na" geometry={naHead} matrices={S.na}><Mat part="na" c="#22c55e" /></Instanced>
    {S.rnp.map((c, i) => <Tube key={i} part="rnp" curve={c} r={0.03} c="#6366f1" seg={400} />)}
  </>;
}

export const PHAGE_FOCUS: Focus = { head: { p: [0, 2.4, 0], d: 4 }, dna: { p: [0, 2.4, 0], d: 3 }, collar: { p: [0, 1.0, 0], d: 2 }, sheath: { p: [0, -0.1, 0], d: 3 }, baseplate: { p: [0, -1.35, 0], d: 2.4 }, fibres: { p: [1.8, -1.2, 1.0], d: 4 } };
function Phage() {
  const head = useMemo(() => { const g = new IcosahedronGeometry(1, 1); g.scale(0.85, 1.2, 0.85); return g; }, []);
  const dna = useMemo(() => new CatmullRomCurve3(walk(rng(4), 900, [0.65, 0.95, 0.65], 0.06).points.map(p => p.add(new Vector3(0, 2.4, 0)))), []);
  const fibres = useMemo(() => Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 + 0.3; return new CatmullRomCurve3([new Vector3(Math.cos(a) * 0.5, -1.35, Math.sin(a) * 0.5), new Vector3(Math.cos(a) * 1.9, -0.35, Math.sin(a) * 1.9), new Vector3(Math.cos(a) * 2.7, -2.3, Math.sin(a) * 2.7)], false, "catmullrom", 0.1); }), []);
  return <>
    <M part="head" geometry={head} p={[0, 2.4, 0]}><Mat part="head" c="#c084fc" o={0.55} r={0.35} flat /></M>
    <Tube part="dna" curve={dna} r={0.02} c="#f472b6" seg={3000} />
    <M part="collar" p={[0, 1.05, 0]}><cylinderGeometry args={[0.42, 0.3, 0.16, 24]} /><Mat part="collar" c="#38bdf8" /></M>
    {Array.from({ length: 22 }, (_, i) => <M key={i} part="sheath" p={[0, 0.9 - i * 0.1, 0]}><cylinderGeometry args={[0.27, 0.27, 0.075, 6]} /><Mat part="sheath" c={i % 2 ? "#0ea5e9" : "#38bdf8"} r={0.4} flat /></M>)}
    <M part="baseplate" p={[0, -1.38, 0]}><cylinderGeometry args={[0.58, 0.5, 0.2, 6]} /><Mat part="baseplate" c="#f59e0b" flat /></M>
    {Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return <M key={i} part="baseplate" p={[Math.cos(a) * 0.45, -1.62, Math.sin(a) * 0.45]}><coneGeometry args={[0.05, 0.3, 8]} /><Mat part="baseplate" c="#d97706" /></M>; })}
    {fibres.map((c, i) => <Tube key={i} part="fibres" curve={c} r={0.035} c="#fde68a" seg={60} />)}
  </>;
}

/* ------------------------------------------------------------------ camera, picking, scene */
export const FOCUS: Record<SpecimenId, Focus> = { animal: ANIMAL_FOCUS, plant: PLANT_FOCUS, yeast: YEAST_FOCUS, bacterium: BACTERIUM_FOCUS, gram: GRAM_FOCUS, virus: VIRUS_FOCUS, phage: PHAGE_FOCUS };
const HOME: Record<SpecimenId, { p: V; t: V }> = {
  animal: { p: [5.5, 3.2, 8.5], t: [0, 0, 0] }, plant: { p: [6.5, 4, 9], t: [0, 0, 0] }, yeast: { p: [4.5, 2.6, 7.5], t: [0.5, 0, 0] },
  bacterium: { p: [4.5, 3, 7], t: [-0.8, 0, 0] }, gram: { p: [0, 6.5, 10.5], t: [0, 0, 0] }, virus: { p: [4.4, 3.0, 7.2], t: [0, 0, 0] }, phage: { p: [6.5, 2.6, 9.5], t: [0, 0.2, 0] },
};
type Controls = { target: Vector3; update: () => void };
function CameraRig({ specimen, selected, reduced, home }: { specimen: SpecimenId; selected: string | null; reduced: boolean; home: number }) {
  const camera = useThree(s => s.camera), controls = useThree(s => s.controls) as unknown as Controls | null;
  const goal = useRef<{ p: Vector3; t: Vector3; left: number } | null>(null);
  useEffect(() => {
    const f = selected ? FOCUS[specimen][selected] : null, h = HOME[specimen];
    let p: Vector3, t: Vector3;
    if (f) { t = new Vector3(...f.p); const out = f.v ? new Vector3(...f.v) : t.clone().sub(new Vector3(...h.t)); if (out.lengthSq() < 0.01) out.set(0.4, 0.3, 1); if (!f.v) out.normalize().add(new Vector3(0, 0.25, 0.6)); out.normalize(); p = t.clone().addScaledVector(out, f.d); }
    else { p = new Vector3(...h.p); t = new Vector3(...h.t); }
    goal.current = { p, t, left: reduced ? 0 : 1.2 };
  }, [specimen, selected, reduced, home]);
  useFrame((_, dt) => {
    const g = goal.current; if (!g || !controls) return;
    const k = g.left <= 0 ? 1 : Math.min(1, dt * 3.2);
    camera.position.lerp(g.p, k); controls.target.lerp(g.t, k); controls.update();
    g.left -= dt; if (g.left <= -0.2 || camera.position.distanceTo(g.p) < 0.01) goal.current = null;
  });
  return null;
}
function Drift({ motion, children }: { motion: boolean; children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => { if (!ref.current) return; const t = clock.elapsedTime; ref.current.rotation.y = motion ? Math.sin(t * 0.12) * 0.12 : ref.current.rotation.y; ref.current.position.y = motion ? Math.sin(t * 0.6) * 0.03 : 0; });
  return <group ref={ref}>{children}</group>;
}

export type CellSceneProps = {
  specimen: SpecimenId; selected: string | null; hovered: string | null; stain: StainId; shells: string[];
  cut: boolean; cutDepth: number; motion: boolean; reduced: boolean; home: number; names: Record<string, string>;
  onSelect: (part: string | null) => void; onHover: (part: string | null) => void;
};
export function CellScene(props: CellSceneProps) {
  const { specimen, selected, hovered, stain, cut, cutDepth, motion, reduced, home, names, onSelect, onHover } = props;
  const clip = useMemo(() => cut ? [new Plane(new Vector3(0, 0, -1), cutDepth)] : [], [cut, cutDepth]);
  const shells = useMemo(() => new Set(props.shells), [props.shells]);
  const ctx = useMemo<Ctx>(() => ({ selected, hovered, stain, specimen, shells, clip }), [selected, hovered, stain, specimen, shells, clip]);
  const getState = useThree(s => s.get);
  useEffect(() => { getState().gl.localClippingEnabled = true; }, [getState]);
  const pick = (e: ThreeEvent<PointerEvent | MouseEvent>) => {
    const hits = e.intersections.filter(h => { const part = h.object.userData?.part as string | undefined; return part && !(cut && (shells.has(part) || specimen === "gram") && h.point.z > cutDepth); });
    const inner = hits.find(h => !shells.has(h.object.userData.part)); const first = hits[0];
    // Prefer a structure seen through a translucent shell, unless the shell itself is much nearer and opaque enough to block it.
    return (inner && (!first || !shells.has(first.object.userData.part) || inner.distance - first.distance < 2.5) ? inner : first)?.object.userData.part as string | undefined;
  };
  const label = selected ?? hovered, f = label ? FOCUS[specimen][label] : null;
  return <SceneCtx.Provider value={ctx}>
    <color attach="background" args={["#060d1a"]} />
    <fog attach="fog" args={["#060d1a", 14, 34]} />
    <pointLight position={[0, 0, 0]} intensity={4} distance={6} color="#ffd9f2" />
    <group onClick={e => { e.stopPropagation(); onSelect(pick(e) ?? null); }} onPointerMove={e => { e.stopPropagation(); const p = pick(e) ?? null; if (p !== hovered) onHover(p); }} onPointerOut={() => onHover(null)}>
      <Drift motion={motion}>
        {specimen === "animal" && <AnimalCell />}
        {specimen === "plant" && <PlantCell />}
        {specimen === "yeast" && <Yeast />}
        {specimen === "bacterium" && <Bacterium motion={motion} />}
        {specimen === "gram" && <GramCompare />}
        {specimen === "virus" && <Virus />}
        {specimen === "phage" && <Phage />}
      </Drift>
    </group>
    {f && label && <Html position={f.p} center zIndexRange={[20, 0]} className="pointer-events-none">
      <div className="-translate-y-6 whitespace-nowrap rounded-md border border-teal-300/60 bg-slate-950/85 px-2 py-1 text-xs font-semibold text-teal-100 shadow-lg">{names[label] ?? label}</div>
    </Html>}
    <OrbitControls makeDefault enableDamping dampingFactor={0.08} minDistance={1} maxDistance={18} />
    <CameraRig specimen={specimen} selected={selected} reduced={reduced} home={home} />
  </SceneCtx.Provider>;
}
