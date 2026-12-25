"use client";
// Original MedRig conceptual 3D models of cells and microbes, with illustrative process simulations.
// Not to scale; colours illustrative; motion is time-compressed and not a quantitative model.
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, OrbitControls, RoundedBox } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, N8AO, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import {
  BufferAttribute, BufferGeometry, CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry, DataTexture, DoubleSide, Euler, IcosahedronGeometry,
  InstancedMesh, Matrix4, Mesh, MeshPhysicalMaterial, Plane, Quaternion, RepeatWrapping, SphereGeometry, Vector2, Vector3, type Group,
} from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { SpecimenId, StainId } from "@/lib/cell-models";
import { PathTraceView } from "./PathTraceView";

type V = [number, number, number];
type Focus = Record<string, { p: V; d: number; v?: V }>;
export type SimClock = { t: number; playing: boolean; speed: number };
/** Model output loaded from /sim-data (Tellurium or Vivarium); see models/ in the repository. */
export type SimData = {
  parameters: Record<string, number | string | string[] | Record<string, number>>;
  series?: Record<string, number[]>; motility?: Record<string, number[]>; growth?: Record<string, number[]>;
} | null;
type SimProps = { sim: RefObject<SimClock>; active: boolean; data?: SimData; model?: (t: number) => number };
/** Linear interpolation of ys at x over ascending xs. */
export function sample(xs: number[], ys: number[], x: number) {
  if (!xs.length) return 0; if (x <= xs[0]) return ys[0]; if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
  let lo = 0, hi = xs.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] <= x) lo = mid; else hi = mid; }
  const k = (x - xs[lo]) / (xs[hi] - xs[lo]); return ys[lo] + (ys[hi] - ys[lo]) * k;
}
/** Value of a step signal (last sample at or before x). */
function stepAt(xs: number[], ys: number[], x: number) {
  let lo = 0, hi = xs.length - 1; if (x <= xs[0]) return ys[0]; if (x >= xs[hi]) return ys[hi];
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] <= x) lo = mid; else hi = mid; } return ys[lo];
}
const num = (v: unknown, fallback: number) => (typeof v === "number" ? v : fallback);

/* ------------------------------------------------------------------ deterministic helpers */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function wobble(x: number, y: number, z: number, f: number, s: number) {
  return 0.5 * (Math.sin(f * x + s) * Math.cos(f * 1.3 * y + s * 2) + Math.sin(f * 1.7 * z + s * 3) * Math.cos(f * 0.9 * x + s)) + 0.25 * Math.sin(f * 2.3 * (x + y + z) + s);
}
/** Organic, smoothly shaded closed surface with spherical UVs for surface detail. */
function blob(r: number, scale: V = [1, 1, 1], amp = 0.04, freq = 2.5, seed = 1, detail = 5): BufferGeometry {
  let g: BufferGeometry = new IcosahedronGeometry(1, detail);
  g.deleteAttribute("normal"); g.deleteAttribute("uv");
  g = mergeVertices(g);
  const p = g.attributes.position, v = new Vector3(), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    uv[i * 2] = 0.5 + Math.atan2(v.z, v.x) / (2 * Math.PI); uv[i * 2 + 1] = 0.5 + Math.asin(v.y) / Math.PI;
    const k = r * (1 + amp * wobble(v.x, v.y, v.z, freq, seed));
    p.setXYZ(i, v.x * k * scale[0], v.y * k * scale[1], v.z * k * scale[2]);
  }
  g.setAttribute("uv", new BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}
function walk(rand: () => number, n: number, radii: V, step: number, start: V = [0, 0, 0], centre: V = [0, 0, 0]) {
  const c = new Vector3(...centre), pts: Vector3[] = [new Vector3(...start)], dir = new Vector3(1, 0, 0);
  for (let i = 1; i < n; i++) {
    dir.add(new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(1.2)).normalize();
    const next = pts[i - 1].clone().addScaledVector(dir, step), q = next.clone().sub(c);
    if ((q.x / radii[0]) ** 2 + (q.y / radii[1]) ** 2 + (q.z / radii[2]) ** 2 > 1) { dir.multiplyScalar(-1).add(q.clone().negate().normalize()).normalize(); next.copy(pts[i - 1]).addScaledVector(dir, step); }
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
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => { const k = clamp01(x); return k * k * (3 - 2 * k); };
/** Eased progress of t through [a, b]. */
const seg = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const noPick = () => null;

/* ------------------------------------------------------------------ procedural textures */
let grainTexture: DataTexture | null = null;
function grain() {
  if (grainTexture) return grainTexture;
  const n = 128, data = new Uint8Array(n * n * 4), rand = rng(7);
  for (let i = 0; i < n * n; i++) { const v = 90 + rand() * 165; data.set([v, v, v, 255], i * 4); }
  grainTexture = new DataTexture(data, n, n);
  grainTexture.wrapS = grainTexture.wrapT = RepeatWrapping; grainTexture.repeat.set(6, 6); grainTexture.needsUpdate = true;
  return grainTexture;
}
let organicTexture: DataTexture | null = null;
/** Tileable normal map from fractal value noise: soft folds and pits like a biological surface. */
function organic() {
  if (organicTexture) return organicTexture;
  const n = 256, h = new Float32Array(n * n), rand = rng(21);
  for (let o = 0, cells = 6, amp = 1; o < 5; o++, cells *= 2, amp *= 0.5) {
    const g = Array.from({ length: cells * cells }, () => rand());
    const at = (i: number, j: number) => g[((j % cells) * cells) + (i % cells)];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const fx = x / n * cells, fy = y / n * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = ease(fx - x0), ty = ease(fy - y0);
      const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx, b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
      h[y * n + x] += (a + (b - a) * ty) * amp;
    }
  }
  const data = new Uint8Array(n * n * 4), H = (x: number, y: number) => h[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = new Vector3((H(x - 1, y) - H(x + 1, y)) * 3, (H(x, y - 1) - H(x, y + 1)) * 3, 1).normalize();
    data.set([(v.x * 0.5 + 0.5) * 255, (v.y * 0.5 + 0.5) * 255, (v.z * 0.5 + 0.5) * 255, 255], (y * n + x) * 4);
  }
  organicTexture = new DataTexture(data, n, n);
  organicTexture.wrapS = organicTexture.wrapT = RepeatWrapping; organicTexture.repeat.set(3, 3); organicTexture.needsUpdate = true;
  return organicTexture;
}

/* ------------------------------------------------------------------ colours and selection */
const HAEMATOXYLIN = new Set(["nucleus", "chromatin", "nucleolus", "ribosomes", "rer", "pores", "nucleoid", "plasmids", "dna", "rnp"]);
const GRAM_POS = new Set(["pos-wall", "pos-membrane", "teichoic"]);
/** Lipid bilayers: thin-film interference sheen. */
const FILMS = new Set(["membrane", "inner", "outer", "envelope", "pos-membrane", "neg-membrane", "neg-outer", "vacuole"]);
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
const NORMAL_SCALE = new Vector2(0.35, 0.35);

function Mat({ part, c, o = 1, r = 0.5, sheen = 0.6, flat = false, bump = false, side2 = false }: { part: string; c: string; o?: number; r?: number; sheen?: number; flat?: boolean; bump?: boolean; side2?: boolean }) {
  const { selected, hovered, stain, specimen, shells, clip } = useContext(SceneCtx);
  const colour = stainColour(stain, specimen, part, c);
  const glow = selected === part ? 0.55 : hovered === part ? 0.22 : 0;
  const shell = shells.has(part) || specimen === "gram";
  const transparent = o < 1, film = FILMS.has(part);
  return <meshPhysicalMaterial color={colour} emissive={colour} emissiveIntensity={glow} roughness={r} metalness={0} clearcoat={0.35} clearcoatRoughness={0.4}
    sheen={sheen} sheenColor={new Color(colour).offsetHSL(0, -0.1, 0.25)} sheenRoughness={0.5} flatShading={flat}
    iridescence={film ? 0.45 : 0} iridescenceIOR={1.3} iridescenceThicknessRange={[180, 420]}
    transparent={transparent} opacity={o} depthWrite={!transparent} side={shell || side2 || transparent ? DoubleSide : undefined}
    normalMap={flat ? null : organic()} normalScale={NORMAL_SCALE}
    bumpMap={bump ? grain() : null} bumpScale={bump ? 0.6 : 1} clippingPlanes={shell ? clip : []} />;
}
/** Mesh tagged with its part id for picking. */
function M({ part, geometry, p, rot, s, children, ref }: { part: string; geometry?: BufferGeometry; p?: V; rot?: V; s?: V | number; children?: ReactNode; ref?: RefObject<Mesh | null> }) {
  return <mesh ref={ref} userData={{ part }} geometry={geometry} position={p} rotation={rot} scale={s}>{children}</mesh>;
}
function Instanced({ part, geometry, matrices, children, pick = true, ref }: { part?: string; geometry: BufferGeometry; matrices: Matrix4[]; children: ReactNode; pick?: boolean; ref?: RefObject<InstancedMesh | null> }) {
  const own = useRef<InstancedMesh>(null), mesh = ref ?? own;
  useEffect(() => { const m = mesh.current; if (!m) return; matrices.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }, [matrices, mesh]);
  return <instancedMesh ref={mesh} userData={part ? { part } : {}} raycast={pick ? undefined : noPick} args={[geometry, undefined, matrices.length]}>{children}</instancedMesh>;
}
function Tube({ part, curve, r, c, seg = 200, o = 1, ref }: { part: string; curve: CatmullRomCurve3; r: number; c: string; seg?: number; o?: number; ref?: RefObject<Mesh | null> }) {
  return <mesh ref={ref} userData={{ part }}><tubeGeometry args={[curve, seg, r, 8, false]} /><Mat part={part} c={c} o={o} r={0.45} /></mesh>;
}
/** Plain translucent material for context objects (host cells, medium) that are not explorable parts. */
function Context({ c, o = 0.3 }: { c: string; o?: number }) {
  return <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.35} sheen={1} sheenColor={c} iridescence={0.35} side={DoubleSide} normalMap={organic()} normalScale={NORMAL_SCALE} />;
}
/** Apply fn to every physical material under a group. */
function eachMaterial(root: Group | Mesh | null, fn: (m: MeshPhysicalMaterial, mesh: Mesh) => void) {
  root?.traverse(o => { if (o instanceof Mesh && o.material instanceof MeshPhysicalMaterial) fn(o.material, o); });
}

/* ------------------------------------------------------------------ placement helpers */
const inside = (p: Vector3, r: V, f = 1) => (p.x / r[0]) ** 2 + (p.y / r[1]) ** 2 + (p.z / r[2]) ** 2 < f * f;
function scatter(rand: () => number, n: number, radii: V, ok: (p: Vector3) => boolean, f = 0.85) {
  const out: Vector3[] = []; let guard = 0;
  while (out.length < n && guard++ < n * 200) { const p = new Vector3((rand() * 2 - 1) * radii[0], (rand() * 2 - 1) * radii[1], (rand() * 2 - 1) * radii[2]); if (inside(p, radii, f) && ok(p)) out.push(p); }
  return out;
}
function randomQuat(rand: () => number) { return new Quaternion().setFromUnitVectors(UP, new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize()); }
/** Crowded cytoplasm: thousands of protein-sized specks give depth without being pickable. */
function Crowd({ radii, count, seed, colour = "#bcd4ff", avoid }: { radii: V; count: number; seed: number; colour?: string; avoid?: (p: Vector3) => boolean }) {
  const geo = useMemo(() => new IcosahedronGeometry(0.014, 0), []);
  const mats = useMemo(() => { const rand = rng(seed); return scatter(rand, count, radii, p => !avoid || !avoid(p), 0.95).map(p => new Matrix4().compose(p, new Quaternion(), new Vector3(1, 1, 1).multiplyScalar(0.6 + rand() * 1.2))); }, [radii, count, seed, avoid]);
  return <Instanced geometry={geo} matrices={mats} pick={false}><meshStandardMaterial color={colour} roughness={0.6} transparent opacity={0.55} depthWrite={false} /></Instanced>;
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
/** Mitochondrion with an outer membrane and a folded inner membrane (cristae). */
function Mito({ m, part = "mitochondria" }: { m: Matrix4; part?: string }) {
  const p = new Vector3(), q = new Quaternion(), s = new Vector3(); m.decompose(p, q, s);
  const inner = useMemo(() => {
    const g = new CapsuleGeometry(0.19, 0.5, 8, 40).rotateZ(Math.PI / 2), pos = g.attributes.position, v = new Vector3();
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const fold = 1 - 0.55 * Math.max(0, Math.sin(v.x * 26)) ** 3; pos.setXYZ(i, v.x, v.y * fold, v.z * (0.7 + 0.3 * fold)); }
    g.computeVertexNormals(); return g;
  }, []);
  return <group position={p} quaternion={q} scale={s}>
    <M part={part} rot={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.22, 0.55, 8, 24]} /><Mat part={part} c="#e07b39" o={0.5} r={0.45} bump /></M>
    <M part={part} geometry={inner}><Mat part={part} c="#f59e0b" r={0.55} /></M>
  </group>;
}
function Golgi({ at, rot, part = "golgi" }: { at: V; rot: V; part?: string }) {
  const sheet = useMemo(() => new SphereGeometry(1.2, 48, 12, 0, Math.PI * 2, 0, 0.42), []);
  return <group position={at} rotation={rot}>
    {Array.from({ length: 6 }, (_, i) => <M key={i} part={part} geometry={sheet} p={[0, -1.2 + i * 0.11, 0]} s={[1 - i * 0.07, 1, 0.75 - i * 0.04]}><Mat part={part} c="#65c94a" r={0.45} side2 /></M>)}
    {Array.from({ length: 10 }, (_, i) => { const a = i * 0.63; return <M key={"v" + i} part="vesicles" p={[Math.cos(a) * 0.55, -0.55 + (i % 3) * 0.12, Math.sin(a) * 0.4]}><sphereGeometry args={[0.05, 16, 12]} /><Mat part="vesicles" c="#fde047" r={0.35} /></M>; })}
  </group>;
}
function RoughER({ at, r, seed = 5, ribosomes = true, ref }: { at: V; r: number; seed?: number; ribosomes?: boolean; ref?: RefObject<Group | null> }) {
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
  return <group ref={ref} position={at}>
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

/* ------------------------------------------------------------------ animal cell + secretory pathway */
const ANIMAL_R: V = [4.0, 3.0, 3.3], NUC: V = [-0.5, 0.25, 0], GOLGI: V = [2.1, -0.9, 0.5], GOLGI_ROT: V = [0.3, 0.4, 1.9];
const nearNucleus = (p: Vector3) => p.distanceTo(new Vector3(...NUC)) < 1.45;
export const ANIMAL_FOCUS: Focus = {
  membrane: { p: [3.4, 1.2, 1.4], d: 4 }, nucleus: { p: NUC, d: 4.6, v: [0.15, 0.9, 1] }, nucleolus: { p: [-0.2, 0.5, 0.2], d: 2.6, v: [1, 0.5, 1] }, chromatin: { p: [-0.7, 0, 0.3], d: 2.6 }, pores: { p: [-0.5, 1.4, 0.4], d: 2.2 },
  rer: { p: [0.9, -0.5, 0.6], d: 2.8 }, ser: { p: [-2.4, -1.3, 0.6], d: 2.6 }, golgi: { p: [2.1, -0.9, 0.5], d: 2.6 }, mitochondria: { p: [1.8, 1.2, 1.2], d: 2.2 }, lysosomes: { p: [-2.4, 1.2, 0.8], d: 2.4 },
  peroxisomes: { p: [-1.6, -1.8, -0.6], d: 2.4 }, vesicles: { p: [2.4, -0.4, 0.8], d: 2 }, ribosomes: { p: [0.8, -0.9, 1.1], d: 1.6 }, centrosome: { p: [1.0, 1.15, 0.7], d: 1.6 }, cytoskeleton: { p: [2, 1.6, 0.6], d: 3 },
};
/** Carriers drawn from the first-order model: each leaves the ER after an exponential time (rate kER) and the
 *  Golgi after another (rate kG), then travels for the measured post-Golgi carrier lifetime and fuses. */
function Secretion({ sim, rer, data, model }: { sim: RefObject<SimClock>; rer: RefObject<Group | null>; data?: SimData; model?: (t: number) => number }) {
  const kER = num(data?.parameters.kER_per_min, 0.0284), kG = num(data?.parameters.kG_per_min, 0.0303), life = num(data?.parameters.carrier_lifetime_min, 3.8);
  const setup = useMemo(() => {
    const gm = new Matrix4().compose(new Vector3(...GOLGI), new Quaternion().setFromEuler(new Euler(...GOLGI_ROT)), new Vector3(1, 1, 1));
    const a = new Vector3(0, -0.15, 0).applyMatrix4(gm), b = new Vector3(0, 0.75, 0).applyMatrix4(gm), nuc = new Vector3(...NUC);
    const [cis, trans] = a.distanceTo(nuc) < b.distanceTo(nuc) ? [a, b] : [b, a];
    const rand = rng(11), base = new Vector3(0.85, -0.5, 0.45).normalize();
    const carriers = Array.from({ length: 40 }, () => {
      const er = nuc.clone().add(new Vector3(-1.75 * Math.cos(0.2 + rand() * 0.6), -0.5 + rand() * 1.0, 1.75 * Math.sin(0.2 + rand() * 0.6)));
      const dir = base.clone().add(new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.9)).normalize();
      const k = 1 / Math.sqrt((dir.x / ANIMAL_R[0]) ** 2 + (dir.y / ANIMAL_R[1]) ** 2 + (dir.z / ANIMAL_R[2]) ** 2), exit = dir.clone().multiplyScalar(k * 0.965);
      return {
        exitER: -Math.log(1 - rand()) / kER, inGolgi: -Math.log(1 - rand()) / kG, er, exit, normal: dir,
        toGolgi: new CatmullRomCurve3([er, er.clone().lerp(cis, 0.5).add(new Vector3(0, -0.4, 0.5)), cis.clone().add(new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.2))]),
        through: new CatmullRomCurve3([cis, cis.clone().lerp(trans, 0.5).add(new Vector3(0, 0, 0.12)), trans]),
        out: new CatmullRomCurve3([trans, trans.clone().lerp(exit, 0.5).add(new Vector3(0, 0.25, 0.2)), exit]),
      };
    });
    return { carriers };
  }, [kER, kG]);
  const meshes = useRef<(Mesh | null)[]>([]);
  const ER = data?.series?.ER, T = data?.series?.t;
  useFrame(() => {
    const m = model ? model(sim.current.t) : sim.current.t * 5, travel = 1.5;
    const erFraction = ER && T ? sample(T, ER, m) : Math.exp(-kER * m);
    eachMaterial(rer.current, mat => { mat.emissiveIntensity = 0.45 * erFraction; });
    setup.carriers.forEach((c, i) => {
      const v = meshes.current[i]; if (!v) return;
      const a = c.exitER, b = a + c.inGolgi, f = b + life;
      let s = 1, flat = 1;
      if (m < a) { v.position.copy(c.er); s = 0.55; }
      else if (m < a + travel) c.toGolgi.getPointAt(ease((m - a) / travel), v.position);
      else if (m < b) c.through.getPointAt(clamp01((m - a - travel) / Math.max(0.01, c.inGolgi - travel)), v.position);
      else if (m < f) c.out.getPointAt(ease((m - b) / life), v.position);
      else { v.position.copy(c.exit); flat = 0.25; s = 1.3; }
      v.scale.set(s, s * flat, s); if (flat < 1) v.quaternion.setFromUnitVectors(UP, c.normal); else v.quaternion.identity();
    });
  });
  return <>{setup.carriers.map((_, i) => <mesh key={i} ref={el => { meshes.current[i] = el; }} userData={{ part: "vesicles" }}><sphereGeometry args={[0.09, 20, 14]} /><Mat part="vesicles" c="#fde047" r={0.3} /></mesh>)}</>;
}
function AnimalCell({ sim, active, data, model }: SimProps) {
  const L = useMemo(() => {
    const rand = rng(42), nuc = new Vector3(...NUC), golgi = new Vector3(...GOLGI);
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
  const rer = useRef<Group>(null);
  return <>
    <M part="membrane" geometry={membrane}><Mat part="membrane" c="#6aa7ff" o={0.3} r={0.22} sheen={1} /></M>
    <Crowd radii={ANIMAL_R} count={2600} seed={4} avoid={nearNucleus} />
    <Nucleus at={NUC} r={1.3} />
    <RoughER ref={rer} at={NUC} r={1.55} />
    <Golgi at={GOLGI} rot={GOLGI_ROT} />
    {L.mito.map((m, i) => <Mito key={i} m={m} />)}
    <Spheres part="lysosomes" items={L.lyso} c="#facc15" />
    <Spheres part="peroxisomes" items={L.perox} c="#fb923c" />
    <Spheres part="vesicles" items={L.ves} c="#fde047" />
    <Instanced part="ribosomes" geometry={ribo} matrices={L.ribo}><Mat part="ribosomes" c="#1e3a8a" r={0.6} /></Instanced>
    <Centrosome at={[1.0, 1.15, 0.7]} />
    {L.tubules.map((c, i) => <Tube key={i} part="cytoskeleton" curve={c} r={0.008} c="#a5f3fc" seg={24} o={0.35} />)}
    {L.ser.map((c, i) => <Tube key={i} part="ser" curve={c} r={0.045} c="#34d399" seg={80} />)}
    {active && <Secretion sim={sim} rer={rer} data={data} model={model} />}
  </>;
}

/* ------------------------------------------------------------------ plant cell + streaming */
export const PLANT_FOCUS: Focus = {
  wall: { p: [3.4, 1.6, 2.2], d: 3.6 }, membrane: { p: [3.2, -1.4, 2.0], d: 3 }, plasmodesmata: { p: [3.5, 0.5, 0], d: 2 }, vacuole: { p: [0.4, 0, 0], d: 6 },
  chloroplasts: { p: [0.7, 1.75, 0], d: 3.4, v: [0.2, 1, 0.7] }, nucleus: { p: [-2.3, 1.0, 0.9], d: 3 }, nucleolus: { p: [-2.15, 1.15, 1.0], d: 1.6 }, mitochondria: { p: [-2.6, -1.4, 1.2], d: 2 }, golgi: { p: [-2.7, -0.4, -1.3], d: 2.2 }, rer: { p: [-1.6, 0.6, 1.1], d: 2.2 }, ribosomes: { p: [-1.5, 0.5, 1.2], d: 1.4 },
};
/** Streaming loop around the vacuole: straight runs along x joined by half-circles at the ends. */
function loopPoint(s: number, out: Vector3, normal: Vector3, cx = 1.6, rr = 1.72) {
  const straight = 2 * cx, arc = Math.PI * rr, total = 2 * straight + 2 * arc; let u = ((s % total) + total) % total;
  if (u < straight) { out.set(-cx + u, rr, 0); normal.set(0, 1, 0); return; } u -= straight;
  if (u < arc) { const a = Math.PI / 2 - u / rr; out.set(cx + Math.cos(a) * rr, Math.sin(a) * rr, 0); normal.set(Math.cos(a), Math.sin(a), 0); return; } u -= arc;
  if (u < straight) { out.set(cx - u, -rr, 0); normal.set(0, -1, 0); return; } u -= straight;
  const a = -Math.PI / 2 - u / rr; out.set(-cx + Math.cos(a) * rr, Math.sin(a) * rr, 0); normal.set(Math.cos(a), Math.sin(a), 0);
}
const LOOP = 2 * 3.2 + 2 * Math.PI * 1.72;
function Chloroplast({ ref }: { ref?: (g: Group | null) => void }) {
  return <group ref={ref}>
    <M part="chloroplasts" s={[0.75, 0.32, 0.5]}><sphereGeometry args={[1, 32, 20]} /><Mat part="chloroplasts" c="#4ade80" o={0.5} r={0.4} bump /></M>
    {Array.from({ length: 6 }, (_, g) => <group key={g} position={[(g % 3 - 1) * 0.42, 0, g < 3 ? 0.18 : -0.18]}>
      {Array.from({ length: 5 }, (_, k) => <M key={k} part="chloroplasts" p={[0, -0.12 + k * 0.055, 0]}><cylinderGeometry args={[0.12, 0.12, 0.035, 20]} /><Mat part="chloroplasts" c="#15803d" r={0.5} /></M>)}
    </group>)}
    <M part="chloroplasts" p={[0.1, 0.05, 0]} s={[0.16, 0.08, 0.1]}><sphereGeometry args={[1, 16, 12]} /><Mat part="chloroplasts" c="#f8fafc" r={0.3} /></M>
  </group>;
}
function PlantCell({ sim, active }: SimProps) {
  const L = useMemo(() => {
    const rand = rng(17);
    // xy-loop chloroplasts sit behind the nucleus (negative z); xz-loop ones sit below it (negative y).
    const chl = Array.from({ length: 14 }, (_, i) => ({ plane: i % 2 ? "xz" : "xy", s: (i / 14) * LOOP + rand() * 0.6, off: -0.25 - rand() * 0.85 }));
    const mito = [[-2.6, -1.4, 1.2], [-2.9, 0.4, -1.4], [2.9, -1.2, -1.3], [2.6, 1.3, -1.2]].map(p => new Matrix4().compose(new Vector3(...p as V), randomQuat(rand), new Vector3(0.8, 0.8, 0.8)));
    const plasmo = Array.from({ length: 6 }, (_, i) => [3.45 * (i % 2 ? 1 : -1), -1.2 + (i >> 1) * 1.2, (rand() - 0.5) * 2] as V);
    return { chl, mito, plasmo };
  }, []);
  const vacuole = useMemo(() => blob(1, [2.4, 1.35, 1.35], 0.05, 2, 21, 5), []);
  const groups = useRef<(Group | null)[]>([]);
  const bubbles = useRef<InstancedMesh>(null);
  const bubbleGeo = useMemo(() => new SphereGeometry(0.035, 10, 8), []);
  const tmp = useMemo(() => ({ p: new Vector3(), n: new Vector3(), q: new Quaternion(), m: new Matrix4(), s: new Vector3() }), []);
  useFrame(() => {
    const t = active ? sim.current.t : 0;
    groups.current.forEach((g, i) => {
      if (!g) return; const c = L.chl[i];
      loopPoint(c.s + t * 0.45, tmp.p, tmp.n);
      if (c.plane === "xz") { tmp.p.set(tmp.p.x, c.off, tmp.p.y); tmp.n.set(tmp.n.x, 0, tmp.n.y); } else tmp.p.z = c.off;
      g.position.copy(tmp.p); g.quaternion.setFromUnitVectors(UP, tmp.n);
      if (active) eachMaterial(g, m => { m.emissiveIntensity = t > 9 ? 0.18 + 0.12 * Math.sin(t * 3 + i) : 0; });
    });
    const b = bubbles.current; if (!b) return;
    for (let i = 0; i < 60; i++) {
      const g = groups.current[i % 14], life = (((t - 9) * 0.5 + i * 0.137) % 1 + 1) % 1;
      if (!active || t < 9 || !g) { tmp.m.makeScale(1e-4, 1e-4, 1e-4); b.setMatrixAt(i, tmp.m); continue; }
      tmp.p.copy(g.position).add(new Vector3(Math.sin(i) * 0.3, 0.2 + life * 1.1, Math.cos(i * 1.7) * 0.3));
      const s = Math.max(1e-4, Math.sin(life * Math.PI)); tmp.s.set(s, s, s); tmp.m.compose(tmp.p, tmp.q, tmp.s); b.setMatrixAt(i, tmp.m);
    }
    b.instanceMatrix.needsUpdate = true;
  });
  return <>
    <RoundedBox userData={{ part: "wall" }} args={[7.2, 4.8, 4.8]} radius={0.7} smoothness={6}><Mat part="wall" c="#a3e635" o={0.4} r={0.7} bump /></RoundedBox>
    <RoundedBox userData={{ part: "membrane" }} args={[6.8, 4.4, 4.4]} radius={0.55} smoothness={6}><Mat part="membrane" c="#6aa7ff" o={0.22} r={0.3} sheen={1} /></RoundedBox>
    <Crowd radii={[3.2, 2.0, 2.0]} count={1600} seed={8} colour="#d9f99d" />
    {L.plasmo.map((p, i) => <M key={i} part="plasmodesmata" p={p} rot={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 0.5, 12]} /><Mat part="plasmodesmata" c="#f59e0b" /></M>)}
    <M part="vacuole" geometry={vacuole} p={[0.4, 0, 0]}><Mat part="vacuole" c="#93c5fd" o={0.35} r={0.15} sheen={1} /></M>
    {L.chl.map((_, i) => <Chloroplast key={i} ref={g => { groups.current[i] = g; }} />)}
    <instancedMesh ref={bubbles} raycast={noPick} args={[bubbleGeo, undefined, 60]}><meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.6} roughness={0.05} iridescence={0.6} /></instancedMesh>
    <Nucleus at={[-2.3, 1.0, 0.9]} r={0.75} seed={8} />
    <RoughER at={[-2.3, 1.0, 0.9]} r={0.9} seed={9} />
    {L.mito.map((m, i) => <Mito key={i} m={m} />)}
    <Golgi at={[-2.7, -0.4, -1.3]} rot={[0.4, 0, 1.2]} />
  </>;
}

/* ------------------------------------------------------------------ yeast + budding */
export const YEAST_FOCUS: Focus = {
  wall: { p: [-1.6, 1.4, 1.2], d: 3.2 }, membrane: { p: [-1.5, -1.3, 1.1], d: 2.6 }, bud: { p: [2.7, 0.7, 0], d: 3 }, budscar: { p: [-1.5, 1.45, -0.6], d: 2 },
  nucleus: { p: [-0.4, 0.3, 0], d: 2.6 }, vacuole: { p: [0.5, -0.5, 0.1], d: 2.8 }, mitochondria: { p: [-1.2, -0.7, 0.8], d: 1.8 }, rer: { p: [-0.4, 0.3, 0.6], d: 2 },
};
const YEAST_R: V = [2.2, 1.85, 1.85], BUD_AT = new Vector3(2.65, 0.75, 0);
function onYeast(p: Vector3) {
  const k = Math.sqrt((p.x / YEAST_R[0]) ** 2 + (p.y / YEAST_R[1]) ** 2 + (p.z / YEAST_R[2]) ** 2), v = p.clone().divideScalar(k);
  return { p: v, q: new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), new Vector3(v.x / YEAST_R[0] ** 2, v.y / YEAST_R[1] ** 2, v.z / YEAST_R[2] ** 2).normalize()) };
}
function Yeast({ sim, active }: SimProps) {
  const mother = useMemo(() => blob(1, YEAST_R, 0.03, 2, 31, 5), []);
  const motherIn = useMemo(() => blob(1, [2.05, 1.7, 1.7], 0.03, 2, 31, 5), []);
  const budGeo = useMemo(() => blob(1.05, [1, 1, 1], 0.03, 2, 33, 4), []);
  const vac = useMemo(() => blob(0.8, [1.1, 0.9, 1], 0.06, 3, 34, 4), []);
  const mito = useMemo(() => { const rand = rng(5); return [[-1.1, -0.6, 0.6], [-1.0, 0.5, -0.7], [0.3, 0.8, 0.7], [0.7, -0.8, -0.6]].map(p => new Matrix4().compose(new Vector3(...p as V), randomQuat(rand), new Vector3(0.7, 0.7, 0.7))); }, []);
  const budMito = useMemo(() => new Matrix4().compose(new Vector3(0.1, -0.15, 0.2), new Quaternion(), new Vector3(0.7, 0.7, 0.7)), []);
  const scars = useMemo(() => ([[-1.5, 1.45, -0.6], [-1.9, 0.2, 1.3], [-0.4, -1.75, -0.6]] as V[]).map(p => onYeast(new Vector3(...p))), []);
  const neck = useMemo(() => onYeast(BUD_AT.clone()), []);
  const bud = useRef<Group>(null), budNuc = useRef<Mesh>(null), nuc = useRef<Group>(null), newScar = useRef<Mesh>(null);
  const dir = useMemo(() => BUD_AT.clone().sub(neck.p).normalize(), [neck]);
  useFrame(() => {
    const t = active ? sim.current.t : 99;
    const grow = active ? (t < 3 ? 0 : t < 10 ? 0.7 * seg(t, 3, 10) : 0.7 + 0.3 * seg(t, 17, 22)) : 1;
    if (bud.current) { bud.current.scale.setScalar(Math.max(0.001, grow)); const off = active ? seg(t, 20, 24) * 0.6 : 0; bud.current.position.copy(neck.p).addScaledVector(dir, BUD_AT.distanceTo(neck.p) * grow + off); }
    if (nuc.current) { const go = active ? seg(t, 10, 13) * (1 - seg(t, 15, 17.5)) : 0; nuc.current.position.set(-0.4 + go * 1.6, 0.3 + go * 0.3, 0); nuc.current.scale.set(1 + go * 0.5, 1 - go * 0.15, 1 - go * 0.15); }
    if (budNuc.current) budNuc.current.scale.setScalar(active ? Math.max(0.001, 0.45 * seg(t, 13.5, 16)) : 0.45);
    if (newScar.current) newScar.current.scale.setScalar(active ? Math.max(0.001, seg(t, 21, 23.5)) : 0.001);
  });
  return <>
    <M part="wall" geometry={mother}><Mat part="wall" c="#d6b36a" o={0.45} r={0.75} bump /></M>
    <M part="membrane" geometry={motherIn}><Mat part="membrane" c="#6aa7ff" o={0.25} r={0.3} sheen={1} /></M>
    <Crowd radii={[2.0, 1.65, 1.65]} count={900} seed={6} colour="#fde68a" />
    <group ref={bud} position={BUD_AT.toArray()}>
      <M part="bud" geometry={budGeo}><Mat part="bud" c="#e4c27f" o={0.45} r={0.7} bump /></M>
      <M ref={budNuc} part="bud" s={0.45}><sphereGeometry args={[1, 24, 16]} /><Mat part="nucleus" c="#e879c6" o={0.75} /></M>
      <Mito m={budMito} />
    </group>
    {scars.map((s, i) => <mesh key={i} userData={{ part: "budscar" }} position={s.p} quaternion={s.q}><torusGeometry args={[0.28, 0.06, 10, 28]} /><Mat part="budscar" c="#92400e" r={0.8} /></mesh>)}
    <mesh ref={newScar} userData={{ part: "budscar" }} position={neck.p} quaternion={neck.q} scale={0.001}><torusGeometry args={[0.42, 0.07, 10, 32]} /><Mat part="budscar" c="#92400e" r={0.8} /></mesh>
    <group ref={nuc} position={[-0.4, 0.3, 0]}><Nucleus at={[0, 0, 0]} r={0.7} seed={12} /></group>
    <RoughER at={[-0.4, 0.3, 0]} r={0.85} seed={13} />
    <M part="vacuole" geometry={vac} p={[0.6, -0.45, 0.1]}><Mat part="vacuole" c="#93c5fd" o={0.5} r={0.2} sheen={1} /></M>
    {mito.map((m, i) => <Mito key={i} m={m} />)}
  </>;
}

/* ------------------------------------------------------------------ bacterium + swimming and fission */
const ROD_L = 3.4;
function rodPoint(dir: Vector3, r: number, L = ROD_L) { const p = dir.clone().multiplyScalar(r); p.x += Math.sign(dir.x || 1) * L / 2; return p; }
const capX = (r: number, L = ROD_L) => new CapsuleGeometry(r, L, 16, 48).rotateZ(Math.PI / 2);
export const BACTERIUM_FOCUS: Focus = {
  capsule: { p: [1.6, 1.25, 0.8], d: 3.5 }, outer: { p: [0.6, 0.95, 0.6], d: 2.6 }, peptidoglycan: { p: [0.2, 0.88, 0.5], d: 2.2 }, inner: { p: [-0.4, 0.82, 0.5], d: 2.2 },
  nucleoid: { p: [0, 0, 0], d: 3 }, plasmids: { p: [1.4, -0.3, 0.2], d: 1.6 }, ribosomes: { p: [-1.2, 0.3, 0.3], d: 1.6 }, flagella: { p: [-4.5, -1.2, 0.5], d: 5 }, pili: { p: [0.5, 1.4, 0.3], d: 2.2 }, inclusions: { p: [-1.5, -0.35, -0.2], d: 1.6 },
};
function Flagellum({ base, dir, phase, sim, active, motion, rate }: { base: Vector3; dir: Vector3; phase: number; motion: boolean; rate: RefObject<number> } & SimProps) {
  const ref = useRef<Group>(null);
  const curve = useMemo(() => new CatmullRomCurve3(Array.from({ length: 120 }, (_, i) => { const t = i / 119, a = t * Math.PI * 2 * 4.5 + phase; return new Vector3(Math.cos(a) * 0.28 * Math.min(1, t * 6), t * 6.5, Math.sin(a) * 0.28 * Math.min(1, t * 6)); })), [phase]);
  const q = useMemo(() => new Quaternion().setFromUnitVectors(UP, dir.clone().normalize()), [dir]);
  useFrame((_, dt) => { if (!ref.current) return; ref.current.rotation.y += dt * (active ? rate.current * Math.min(2, sim.current.speed) * (sim.current.playing ? 1 : 0) : motion ? 6 : 0); });
  return <group position={base} quaternion={q}>
    <M part="flagella"><torusGeometry args={[0.09, 0.03, 8, 20]} /><Mat part="flagella" c="#f97316" /></M>
    <group ref={ref}><Tube part="flagella" curve={curve} r={0.03} c="#fcd34d" seg={300} /></group>
  </group>;
}
function Envelope({ L = ROD_L }: { L?: number }) {
  const g = useMemo(() => ({ capsule: capX(1.28, L), outer: capX(1.02, L), pg: capX(0.97, L), inner: capX(0.92, L) }), [L]);
  return <>
    <M part="capsule" geometry={g.capsule}><Mat part="capsule" c="#c4b5fd" o={0.14} r={0.9} sheen={1} /></M>
    <M part="outer" geometry={g.outer}><Mat part="outer" c="#60a5fa" o={0.42} r={0.35} bump /></M>
    <M part="peptidoglycan" geometry={g.pg}><Mat part="peptidoglycan" c="#fbbf24" o={0.55} r={0.6} bump /></M>
    <M part="inner" geometry={g.inner}><Mat part="inner" c="#38bdf8" o={0.35} r={0.3} /></M>
  </>;
}
function Bacterium({ sim, active, motion, data, model }: SimProps & { motion: boolean }) {
  const D = useMemo(() => {
    const rand = rng(77);
    const nucleoid = walk(rand, 700, [1.3, 0.45, 0.45], 0.07);
    const copy = walk(rng(78), 700, [1.3, 0.45, 0.45], 0.07);
    const ribo = scatter(rand, 800, [ROD_L / 2 + 0.75, 0.78, 0.78], p => Math.abs(p.x) < ROD_L / 2 || new Vector3(Math.abs(p.x) - ROD_L / 2, p.y, p.z).length() < 0.78, 1)
      .filter(p => Math.hypot(p.y, p.z) < 0.8).map(p => new Matrix4().makeTranslation(p.x, p.y, p.z));
    const pili = fibonacci(60).filter((_, i) => i % 2 === 0).map(n => { const base = rodPoint(n, 1.0); return { m: oriented(base, n, 0.6 + rand() * 0.6), x: base.x }; });
    const flag = [[-1, -0.3, 0.2], [-1, 0.4, -0.3], [-0.3, -1, 0.1], [-0.2, 0.7, -0.7], [0.4, -0.5, -0.9]].map((d, i) => { const dir = new Vector3(...d as V).normalize(); return { base: rodPoint(dir, 1.05), dir: dir.clone().add(new Vector3(-0.35, 0, 0)).normalize(), phase: i * 1.3 }; });
    const v = new Vector3(), side = (ms: Matrix4[], left: boolean) => ms.filter(m => (v.setFromMatrixPosition(m).x < 0) === left);
    const fluid = Array.from({ length: 220 }, () => new Vector3((rand() - 0.5) * 16, (rand() - 0.5) * 7, (rand() - 0.5) * 7));
    return { nucleoid, copy, ribo: [side(ribo, true), side(ribo, false)], pili: [pili.filter(p => p.x < 0).map(p => p.m), pili.filter(p => p.x >= 0).map(p => p.m)], flag, fluid };
  }, []);
  const riboGeo = useMemo(() => new SphereGeometry(0.03, 6, 5), []);
  const piliGeo = useMemo(() => { const g = new CylinderGeometry(0.012, 0.012, 1, 5); g.translate(0, 0.5, 0); return g; }, []);
  const fluidGeo = useMemo(() => new IcosahedronGeometry(0.03, 0), []);
  const root = useRef<Group>(null), left = useRef<Group>(null), right = useRef<Group>(null), whole = useRef<Group>(null), daughters = useRef<Group>(null);
  const nucA = useRef<Mesh>(null), nucB = useRef<Mesh>(null), ring = useRef<Mesh>(null), fluid = useRef<InstancedMesh>(null);
  const m4 = useMemo(() => new Matrix4(), []);
  const yaw = useRef(0), spin = useRef(14);
  const mot = data?.motility, gro = data?.growth;
  useFrame((_, dt) => {
    const t = active ? sim.current.t : 0, m = model ? model(t) : t;
    // Motility (Vivarium trace, real time): heading and run/tumble state.
    const running = active && t < 11 ? (mot ? stepAt(mot.t, mot.running, t) : 1) : 1;
    const heading = active && t < 11 && mot ? stepAt(mot.t, mot.heading_deg, t) - mot.heading_deg[0] : 0;
    yaw.current += ((heading * Math.PI) / 180 - yaw.current) * Math.min(1, dt * (t < 11 ? 9 : 2));
    spin.current = !active ? 14 : t < 11 ? (running ? 14 : -14) : 3;
    if (root.current) root.current.rotation.set(running ? 0 : 0.2, yaw.current, running ? 0 : 0.15);
    // Growth and division (Vivarium growth + adder processes).
    const L = active && t >= 11 && gro ? sample(gro.t, gro.length_um, Math.min(m, 1201.9)) : 2;
    const s = L / 2, divided = active && t >= 25, sep = active ? seg(t, 25, 28) : 0, shift = (s - 1) * 1.7;
    const rep = active ? seg(t, 15, 19) : 0;
    if (nucA.current) { nucA.current.position.x = -0.9 * rep; nucA.current.scale.set(1 - 0.45 * rep, 1, 1); }
    if (nucB.current) { nucB.current.visible = active && t > 15; nucB.current.position.x = 0.9 * rep; nucB.current.scale.set(Math.max(0.01, 0.55 * rep), 1, 1); }
    if (ring.current) { ring.current.visible = active && t > 19 && t < 25.2; const k = 1 - 0.8 * seg(t, 19, 25); ring.current.scale.set(1, k, k); }
    if (whole.current) { whole.current.visible = !divided; whole.current.scale.set(s, 1, 1); }
    if (daughters.current) { daughters.current.visible = divided; daughters.current.children.forEach((c, i) => { c.position.x = (i ? 1 : -1) * (2.72 + 0.6 * sep); }); }
    if (left.current) left.current.position.x = -shift - (divided ? 0.6 * sep : 0);
    if (right.current) right.current.position.x = shift + (divided ? 0.6 * sep : 0);
    const f = fluid.current; if (!f) return;
    f.visible = active && t < 11;
    // 14.2 um/s at the model's scale (2 um cell = 3.4 + 2 x 1.02 units, about 2.7 units per um).
    const flow = active && sim.current.playing && t < 11 && running ? num(data?.parameters.speed_um_s, 14.2) * 2.7 : 0;
    D.fluid.forEach((p, i) => { p.x -= flow * dt * Math.min(2, sim.current.speed); if (p.x < -8) p.x += 16; m4.makeTranslation(p.x, p.y, p.z); f.setMatrixAt(i, m4); });
    f.instanceMatrix.needsUpdate = true;
  });
  return <group ref={root}>
    <group ref={whole}><Envelope /></group>
    <group ref={daughters} visible={false}>
      <group position={[-2.72, 0, 0]}><Envelope /></group>
      <group position={[2.72, 0, 0]}><Envelope /></group>
    </group>
    <mesh ref={ring} rotation={[0, Math.PI / 2, 0]} visible={false} raycast={noPick}><torusGeometry args={[0.95, 0.06, 12, 48]} /><meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={0.6} /></mesh>
    <group ref={left}>
      <Tube ref={nucA} part="nucleoid" curve={D.nucleoid} r={0.018} c="#c026d3" seg={2400} />
      <Instanced part="ribosomes" geometry={riboGeo} matrices={D.ribo[0]}><Mat part="ribosomes" c="#1d4ed8" r={0.6} /></Instanced>
      <Instanced part="pili" geometry={piliGeo} matrices={D.pili[0]}><Mat part="pili" c="#e2e8f0" r={0.5} /></Instanced>
      <M part="plasmids" p={[-1.1, 0.35, -0.3]} rot={[1, 0.7, 0]}><torusGeometry args={[0.16, 0.018, 8, 40]} /><Mat part="plasmids" c="#f472b6" /></M>
      <Spheres part="inclusions" items={[{ p: [-1.5, -0.35, -0.2], r: 0.16 }, { p: [-0.5, -0.45, 0.4], r: 0.1 }]} c="#a3e635" />
      {D.flag.map((f, i) => <Flagellum key={i} base={f.base} dir={f.dir} phase={f.phase} sim={sim} active={active} motion={motion} rate={spin} />)}
    </group>
    <group ref={right}>
      <Tube ref={nucB} part="nucleoid" curve={D.copy} r={0.018} c="#c026d3" seg={2400} />
      <Instanced part="ribosomes" geometry={riboGeo} matrices={D.ribo[1]}><Mat part="ribosomes" c="#1d4ed8" r={0.6} /></Instanced>
      <Instanced part="pili" geometry={piliGeo} matrices={D.pili[1]}><Mat part="pili" c="#e2e8f0" r={0.5} /></Instanced>
      {([[1.4, -0.3, 0.2], [1.7, 0.3, -0.25]] as V[]).map((p, i) => <M key={i} part="plasmids" p={p} rot={[i, i * 0.7, 0]}><torusGeometry args={[0.16, 0.018, 8, 40]} /><Mat part="plasmids" c="#f472b6" /></M>)}
      <Spheres part="inclusions" items={[{ p: [0.6, 0.4, -0.35], r: 0.12 }]} c="#a3e635" />
    </group>
    <instancedMesh ref={fluid} raycast={noPick} visible={false} args={[fluidGeo, undefined, D.fluid.length]}><meshStandardMaterial color="#94a3b8" transparent opacity={0.45} depthWrite={false} /></instancedMesh>
  </group>;
}

/* ------------------------------------------------------------------ Gram envelopes + Gram stain */
/** Points on a capsule (radius r, straight section 2.6 along y) with outward normals. */
const onCapsule = (count: number, r: number) => fibonacci(count).map(n => oriented(new Vector3(n.x * r, n.y * r + Math.sign(n.y) * 1.3, n.z * r), n));
const capY = (r: number) => new CapsuleGeometry(r, 2.6, 12, 48);
export const GRAM_FOCUS: Focus = {
  "pos-wall": { p: [-2.6, 0.4, 0], d: 4.6, v: [0.35, 0.55, 1] }, "pos-membrane": { p: [-2.6, -0.2, 0], d: 4.6, v: [0.35, 0.55, 1] }, teichoic: { p: [-2.6, 0.9, 0], d: 4.6, v: [0.35, 0.55, 1] },
  "neg-outer": { p: [2.6, 0.4, 0], d: 4.6, v: [-0.35, 0.55, 1] }, "neg-wall": { p: [2.6, 0, 0], d: 4.6, v: [-0.35, 0.55, 1] }, "neg-membrane": { p: [2.6, -0.3, 0], d: 4.6, v: [-0.35, 0.55, 1] }, porins: { p: [2.6, 0.9, 0], d: 4.6, v: [-0.35, 0.55, 1] },
};
const STAIN = { none: new Color("#eef2f7"), violet: new Color("#7c3aed"), complex: new Color("#4c1d95"), washed: new Color("#f3e8f5"), safranin: new Color("#ec4899") };
function gramColour(t: number, positive: boolean, out: Color) {
  out.copy(STAIN.none).lerp(STAIN.violet, seg(t, 3, 5.5)).lerp(STAIN.complex, seg(t, 8, 10.5));
  if (!positive) out.lerp(STAIN.washed, seg(t, 12.5, 15.5)).lerp(STAIN.safranin, seg(t, 17, 20.5));
  return out;
}
function GramCompare({ sim, active }: SimProps) {
  const G = useMemo(() => ({ m: capY(1.0), pg: [1.06, 1.13, 1.2, 1.27, 1.34].map(capY), nIn: capY(1.0), nPg: capY(1.09), nOut: capY(1.16) }), []);
  const teich = useMemo(() => { const g = new CylinderGeometry(0.012, 0.012, 0.42, 5); g.translate(0, 0.21, 0); return g; }, []);
  const teichM = useMemo(() => onCapsule(120, 1.0), []);
  const lps = useMemo(() => onCapsule(260, 1.16), []);
  const porin = useMemo(() => new CylinderGeometry(0.05, 0.05, 0.1, 10, 1, true), []);
  const porinM = useMemo(() => onCapsule(70, 1.16), []);
  const hair = useMemo(() => { const g = new CylinderGeometry(0.008, 0.008, 0.16, 4); g.translate(0, 0.08, 0); return g; }, []);
  const pos = useRef<Group>(null), neg = useRef<Group>(null), outer = useRef<Group>(null);
  const c = useMemo(() => new Color(), []);
  useFrame(() => {
    if (!active) return;
    const t = sim.current.t;
    eachMaterial(pos.current, (m, mesh) => { m.color.copy(gramColour(t, true, c)); m.emissive.copy(c); m.emissiveIntensity = mesh.userData.part === "pos-membrane" ? 0.05 : 0.12; });
    eachMaterial(neg.current, m => { m.color.copy(gramColour(t, false, c)); m.emissive.copy(c); m.emissiveIntensity = 0.12; });
    // The decolouriser disrupts the outer membrane of the Gram-negative cell.
    const gone = seg(t, 12.5, 15.5);
    eachMaterial(outer.current, m => { if (!m.transparent) { m.transparent = true; m.needsUpdate = true; } m.depthWrite = gone < 0.5; m.opacity = 1 - 0.75 * gone; });
  });
  return <>
    <group ref={pos} position={[-2.6, 0, 0]}>
      <M part="pos-membrane" geometry={G.m}><Mat part="pos-membrane" c="#38bdf8" r={0.3} /></M>
      {G.pg.map((g, i) => <M key={i} part="pos-wall" geometry={g}><Mat part="pos-wall" c={i % 2 ? "#f59e0b" : "#fcd34d"} r={0.6} bump /></M>)}
      <Instanced part="teichoic" geometry={teich} matrices={teichM}><Mat part="teichoic" c="#f43f5e" /></Instanced>
      <Html position={[0, -2.95, 0]} center zIndexRange={[10, 0]} className="pointer-events-none whitespace-nowrap rounded bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">Gram-positive</Html>
    </group>
    <group ref={neg} position={[2.6, 0, 0]}>
      <M part="neg-membrane" geometry={G.nIn}><Mat part="neg-membrane" c="#38bdf8" r={0.3} /></M>
      <M part="neg-wall" geometry={G.nPg}><Mat part="neg-wall" c="#fbbf24" r={0.6} /></M>
      <group ref={outer}>
        <M part="neg-outer" geometry={G.nOut}><Mat part="neg-outer" c="#60a5fa" r={0.35} bump /></M>
        <Instanced part="neg-outer" geometry={hair} matrices={lps}><Mat part="neg-outer" c="#93c5fd" /></Instanced>
        <Instanced part="porins" geometry={porin} matrices={porinM}><Mat part="porins" c="#a855f7" /></Instanced>
      </group>
      <Html position={[0, -2.95, 0]} center zIndexRange={[10, 0]} className="pointer-events-none whitespace-nowrap rounded bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">Gram-negative</Html>
    </group>
  </>;
}

/* ------------------------------------------------------------------ influenza-like virus + entry */
export const VIRUS_FOCUS: Focus = { envelope: { p: [1.4, 1.2, 1.0], d: 3.4 }, ha: { p: [1.5, 1.6, 0.8], d: 1.6 }, na: { p: [-1.2, 1.7, 1.0], d: 1.6 }, matrix: { p: [1.0, -0.9, 1.0], d: 2.2 }, rnp: { p: [0, 0, 0], d: 3 } };
const HOST_TOP = -2.55;
function HostSurface() {
  const receptors = useMemo(() => { const rand = rng(2), out: Matrix4[] = []; for (let i = 0; i < 240; i++) { const x = (rand() - 0.5) * 12, z = (rand() - 0.5) * 9; const y = Math.sqrt(16 * 16 - x * x - z * z) - 18.55; out.push(oriented(new Vector3(x, y, z), new Vector3(x, y + 18.55, z).normalize(), 0.7 + rand() * 0.6)); } return out; }, []);
  const stalk = useMemo(() => { const g = new CylinderGeometry(0.012, 0.012, 0.3, 5); g.translate(0, 0.15, 0); return g; }, []);
  const crowd = useMemo(() => { const rand = rng(12); return Array.from({ length: 900 }, () => new Matrix4().makeTranslation((rand() - 0.5) * 12, HOST_TOP - 0.3 - rand() * 5, (rand() - 0.5) * 9)); }, []);
  const speck = useMemo(() => new IcosahedronGeometry(0.02, 0), []);
  return <>
    <mesh position={[0, -18.55, 0]} raycast={noPick}><sphereGeometry args={[16, 128, 96, 0, Math.PI * 2, 0, 0.55]} /><Context c="#fda4af" o={0.42} /></mesh>
    <Instanced geometry={stalk} matrices={receptors} pick={false}><meshStandardMaterial color="#f9a8d4" /></Instanced>
    <Instanced geometry={speck} matrices={crowd} pick={false}><meshStandardMaterial color="#fecdd3" transparent opacity={0.5} depthWrite={false} /></Instanced>
    <Html position={[-5.5, HOST_TOP + 0.6, 2]} zIndexRange={[10, 0]} className="pointer-events-none whitespace-nowrap rounded bg-slate-900/80 px-2 py-1 text-xs text-white">Host epithelial cell</Html>
  </>;
}
function Virus({ sim, active }: SimProps) {
  const env = useMemo(() => blob(2.0, [1, 1, 1], 0.03, 3, 51, 5), []);
  const env2 = useMemo(() => blob(1.92, [1, 1, 1], 0.03, 3, 51, 5), []);
  const mat = useMemo(() => blob(1.82, [1, 1, 1], 0.03, 3, 51, 4), []);
  const S = useMemo(() => {
    const pts = fibonacci(300), rand = rng(9), ha: Matrix4[] = [], na: Matrix4[] = [], heads: Matrix4[] = [];
    pts.forEach(n => { const base = n.clone().multiplyScalar(2.0); if (rand() < 0.83) { ha.push(oriented(base, n)); heads.push(oriented(base.clone().addScaledVector(n, 0.42), n)); } else na.push(oriented(base, n)); });
    const centres = [new Vector3(0, 0, 0), ...Array.from({ length: 7 }, (_, i) => new Vector3(Math.cos(i * 0.9) * 0.55, 0, Math.sin(i * 0.9) * 0.55))];
    const rnp = centres.map((_, i) => {
      const len = 1.1 + (i % 4) * 0.25; return new CatmullRomCurve3(Array.from({ length: 160 }, (_, k) => { const t = k / 159, a = t * Math.PI * 2 * 14; const side = t < 0.5 ? 1 : -1, y = (t < 0.5 ? t * 2 : 2 - t * 2) * len - len / 2; return new Vector3(Math.cos(a) * 0.05 + side * 0.05, y, Math.sin(a) * 0.05); }));
    });
    const out = centres.map((c, i) => new Vector3(c.x * 4 + Math.sin(i * 2.1) * 1.2, -2.5 - (i % 3) * 0.8, c.z * 4 + Math.cos(i * 1.3) * 1.2));
    return { ha, na, heads, rnp, centres, out };
  }, []);
  const stalk = useMemo(() => { const g = new CylinderGeometry(0.035, 0.05, 0.4, 8); g.translate(0, 0.2, 0); return g; }, []);
  const head = useMemo(() => new SphereGeometry(0.075, 12, 10), []);
  const naGeo = useMemo(() => { const g = new CylinderGeometry(0.015, 0.015, 0.34, 6); g.translate(0, 0.17, 0); return g; }, []);
  const naHead = useMemo(() => { const g = new CylinderGeometry(0.1, 0.1, 0.07, 4); g.translate(0, 0.38, 0); return g; }, []);
  const root = useRef<Group>(null), coat = useRef<Group>(null), spikes = useRef<Group>(null), endo = useRef<Mesh>(null), heads = useRef<InstancedMesh>(null);
  const rnps = useRef<(Group | null)[]>([]);
  const col = useMemo(() => ({ a: new Color("#c7d2fe"), b: new Color("#fb923c"), ha: new Color("#fde047"), haLow: new Color("#ef4444"), tmp: new Color() }), []);
  useFrame(() => {
    if (!active) return;
    const t = sim.current.t;
    if (root.current) root.current.position.y = 4.4 * (1 - seg(t, 0, 5)) - 5.4 * seg(t, 5.5, 11);
    if (endo.current) { const s = seg(t, 5, 9); endo.current.scale.setScalar(Math.max(0.001, s)); const m = endo.current.material as MeshPhysicalMaterial; m.color.copy(col.tmp.copy(col.a).lerp(col.b, seg(t, 11, 14))); m.opacity = 0.3 * (1 - seg(t, 16, 19)) * s; endo.current.visible = t > 5 && t < 19.5; }
    const fade = 1 - seg(t, 15, 18.5);
    eachMaterial(coat.current, m => { if (m.userData.base === undefined) { m.userData.base = m.opacity; m.transparent = true; m.depthWrite = false; m.needsUpdate = true; } m.opacity = m.userData.base * fade; });
    if (coat.current) coat.current.visible = fade > 0.02;
    if (spikes.current) { spikes.current.visible = fade > 0.02; spikes.current.scale.setScalar(0.85 + 0.15 * fade); }
    if (heads.current) (heads.current.material as MeshPhysicalMaterial).color.copy(col.tmp.copy(col.ha).lerp(col.haLow, seg(t, 11.5, 14)));
    rnps.current.forEach((g, i) => { if (!g) return; const k = seg(t, 19 + i * 0.25, 25); g.position.copy(S.centres[i]).lerp(S.out[i], k); g.rotation.set(k * (i + 1) * 0.6, k * i * 0.4, k * 0.8); });
  });
  return <>
    {active && <HostSurface />}
    <group ref={root}>
      <group ref={coat}>
        <M part="envelope" geometry={env}><Mat part="envelope" c="#f0abfc" o={0.55} r={0.35} bump /></M>
        <M part="envelope" geometry={env2}><Mat part="envelope" c="#e879f9" o={0.45} r={0.4} /></M>
        <M part="matrix" geometry={mat}><Mat part="matrix" c="#fb7185" o={0.6} r={0.55} bump /></M>
      </group>
      <group ref={spikes}>
        <Instanced part="ha" geometry={stalk} matrices={S.ha}><Mat part="ha" c="#facc15" r={0.45} /></Instanced>
        <Instanced ref={heads} part="ha" geometry={head} matrices={S.heads}><Mat part="ha" c="#fde047" r={0.45} /></Instanced>
        <Instanced part="na" geometry={naGeo} matrices={S.na}><Mat part="na" c="#4ade80" /></Instanced>
        <Instanced part="na" geometry={naHead} matrices={S.na}><Mat part="na" c="#22c55e" /></Instanced>
      </group>
      {S.rnp.map((c, i) => <group key={i} ref={g => { rnps.current[i] = g; }} position={S.centres[i]}><Tube part="rnp" curve={c} r={0.03} c="#6366f1" seg={400} /></group>)}
      {active && <mesh ref={endo} raycast={noPick} scale={0.001}><sphereGeometry args={[2.75, 64, 48]} /><meshPhysicalMaterial color="#c7d2fe" transparent opacity={0} depthWrite={false} roughness={0.2} iridescence={0.5} side={DoubleSide} /></mesh>}
    </group>
  </>;
}

/* ------------------------------------------------------------------ bacteriophage T4 + infection */
export const PHAGE_FOCUS: Focus = { head: { p: [0, 2.4, 0], d: 4 }, dna: { p: [0, 2.4, 0], d: 3 }, collar: { p: [0, 1.0, 0], d: 2 }, sheath: { p: [0, -0.1, 0], d: 3 }, baseplate: { p: [0, -1.35, 0], d: 2.4 }, fibres: { p: [1.8, -1.2, 1.0], d: 4 } };
const ENVELOPE_TOP = -1.72;
function HostEnvelope() {
  const lps = useMemo(() => { const rand = rng(31), out: Matrix4[] = []; for (let i = 0; i < 900; i++) out.push(oriented(new Vector3((rand() - 0.5) * 14, ENVELOPE_TOP, (rand() - 0.5) * 10), UP, 0.6 + rand() * 0.8)); return out; }, []);
  const hair = useMemo(() => { const g = new CylinderGeometry(0.01, 0.01, 0.2, 4); g.translate(0, 0.1, 0); return g; }, []);
  const ribo = useMemo(() => { const rand = rng(32); return Array.from({ length: 700 }, () => new Matrix4().makeTranslation((rand() - 0.5) * 14, ENVELOPE_TOP - 0.7 - rand() * 3, (rand() - 0.5) * 10)); }, []);
  const speck = useMemo(() => new SphereGeometry(0.035, 6, 5), []);
  return <group>
    {([[0, "#60a5fa", 0.2], [-0.22, "#fbbf24", 0.16], [-0.42, "#38bdf8", 0.14]] as [number, string, number][]).map(([y, c, o]) => <mesh key={y} position={[0, ENVELOPE_TOP - 0.04 + y, 0]} raycast={noPick}><boxGeometry args={[14, 0.07, 10]} /><Context c={c} o={o} /></mesh>)}
    <Instanced geometry={hair} matrices={lps} pick={false}><meshStandardMaterial color="#93c5fd" /></Instanced>
    <Instanced geometry={speck} matrices={ribo} pick={false}><meshStandardMaterial color="#1d4ed8" transparent opacity={0.6} depthWrite={false} /></Instanced>
    <Html position={[-5.2, ENVELOPE_TOP - 0.9, 2.5]} zIndexRange={[10, 0]} className="pointer-events-none whitespace-nowrap rounded bg-slate-900/80 px-2 py-1 text-xs text-white">E. coli envelope and cytoplasm</Html>
  </group>;
}
function Phage({ sim, active }: SimProps) {
  const progeny = useRef<InstancedMesh>(null);
  const kids = useMemo(() => { const rand = rng(41); return Array.from({ length: 44 }, () => ({ home: new Vector3((rand() - 0.5) * 3.2, ENVELOPE_TOP - 1.2 - rand() * 1.8, (rand() - 0.5) * 2.4), dir: new Vector3(rand() - 0.5, 0.6 + rand(), rand() - 0.5).normalize(), speed: 1.5 + rand() * 2.5 })); }, []);
  const kidGeo = useMemo(() => new IcosahedronGeometry(0.14, 1), []), kid = useMemo(() => ({ m: new Matrix4(), p: new Vector3(), q: new Quaternion(), s: new Vector3() }), []);
  const head = useMemo(() => { const g = new IcosahedronGeometry(1, 1); g.scale(0.85, 1.2, 0.85); return g; }, []);
  const dna = useMemo(() => new CatmullRomCurve3(walk(rng(4), 900, [0.65, 0.95, 0.65], 0.06).points.map(p => p.add(new Vector3(0, 2.4, 0)))), []);
  const injected = useMemo(() => walk(rng(5), 700, [2.2, 0.9, 1.6], 0.07, [0, -2.9, 0], [0, -3.4, 0]), []);
  const fibres = useMemo(() => Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 + 0.3; return new CatmullRomCurve3([new Vector3(Math.cos(a) * 0.5, -1.35, Math.sin(a) * 0.5), new Vector3(Math.cos(a) * 1.9, -0.35, Math.sin(a) * 1.9), new Vector3(Math.cos(a) * 2.7, -1.75, Math.sin(a) * 2.7)], false, "catmullrom", 0.1); }), []);
  const tubeGeo = useMemo(() => { const g = new CylinderGeometry(0.075, 0.075, 1.4, 16); g.translate(0, -0.7, 0); return g; }, []);
  const root = useRef<Group>(null), upper = useRef<Group>(null), sheath = useRef<Group>(null), tail = useRef<Mesh>(null), dnaIn = useRef<Mesh>(null), dnaOut = useRef<Mesh>(null);
  useFrame(() => {
    const t = active ? sim.current.t : 0;
    if (root.current) root.current.position.y = active ? 3.6 * (1 - seg(t, 0, 5)) : 0;
    const c = active ? seg(t, 9, 12.5) : 0;
    if (sheath.current) sheath.current.scale.set(1 + 0.32 * c, 1 - 0.55 * c, 1 + 0.32 * c);
    if (upper.current) upper.current.position.y = -1.2 * c;
    if (tail.current) { tail.current.visible = c > 0.01; tail.current.scale.set(1, Math.max(0.001, c), 1); }
    const inj = active ? seg(t, 13, 15.5) : 0;
    const draw = (mesh: Mesh | null, f: number) => { const g = mesh?.geometry; if (!g?.index) return; g.setDrawRange(0, Math.floor((g.index.count * clamp01(f)) / 6) * 6); };
    draw(dnaIn.current, 1 - inj); draw(dnaOut.current, inj);
    if (dnaOut.current) dnaOut.current.visible = active && inj > 0 && t < 16.5;
    // Latent period: progeny assemble in the host; at the burst they are released.
    const pg = progeny.current; if (!pg) return;
    pg.visible = active && t > 16;
    kids.forEach((k, i) => {
      const grow = seg(t, 16 + (i % 8) * 0.12, 17.2), fly = Math.max(0, t - 17.3);
      kid.p.copy(k.home).addScaledVector(k.dir, fly * k.speed); const sc = Math.max(1e-4, grow * (1 - seg(t, 24, 28) * 0.6));
      kid.s.set(sc, sc * 1.25, sc); kid.q.setFromAxisAngle(UP, i + fly); kid.m.compose(kid.p, kid.q, kid.s); pg.setMatrixAt(i, kid.m);
    });
    pg.instanceMatrix.needsUpdate = true;
  });
  return <>
    {active && <HostEnvelope />}
    <group ref={root}>
      <group ref={upper}>
        <M part="head" geometry={head} p={[0, 2.4, 0]}><Mat part="head" c="#c084fc" o={0.55} r={0.35} flat /></M>
        <Tube ref={dnaIn} part="dna" curve={dna} r={0.02} c="#f472b6" seg={3000} />
        <M part="collar" p={[0, 1.05, 0]}><cylinderGeometry args={[0.42, 0.3, 0.16, 24]} /><Mat part="collar" c="#38bdf8" /></M>
      </group>
      <group ref={sheath} position={[0, -1.25, 0]}>
        {Array.from({ length: 22 }, (_, i) => <M key={i} part="sheath" p={[0, 2.15 - i * 0.1, 0]}><cylinderGeometry args={[0.27, 0.27, 0.075, 6]} /><Mat part="sheath" c={i % 2 ? "#0ea5e9" : "#38bdf8"} r={0.4} flat /></M>)}
      </group>
      <mesh ref={tail} geometry={tubeGeo} position={[0, -1.45, 0]} visible={false} userData={{ part: "sheath" }}><Mat part="sheath" c="#e2e8f0" r={0.3} /></mesh>
      <M part="baseplate" p={[0, -1.38, 0]}><cylinderGeometry args={[0.58, 0.5, 0.2, 6]} /><Mat part="baseplate" c="#f59e0b" flat /></M>
      {Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return <M key={i} part="baseplate" p={[Math.cos(a) * 0.45, -1.62, Math.sin(a) * 0.45]}><coneGeometry args={[0.05, 0.3, 8]} /><Mat part="baseplate" c="#d97706" /></M>; })}
      {fibres.map((c, i) => <Tube key={i} part="fibres" curve={c} r={0.035} c="#fde68a" seg={60} />)}
    </group>
    <Tube ref={dnaOut} part="dna" curve={injected} r={0.022} c="#f472b6" seg={2400} />
    {active && <instancedMesh ref={progeny} raycast={noPick} visible={false} args={[kidGeo, undefined, kids.length]}><meshPhysicalMaterial color="#c084fc" roughness={0.35} flatShading emissive="#7c3aed" emissiveIntensity={0.25} /></instancedMesh>}
  </>;
}

/* ------------------------------------------------------------------ camera, picking, effects, scene */
export const FOCUS: Record<SpecimenId, Focus> = { animal: ANIMAL_FOCUS, plant: PLANT_FOCUS, yeast: YEAST_FOCUS, bacterium: BACTERIUM_FOCUS, gram: GRAM_FOCUS, virus: VIRUS_FOCUS, phage: PHAGE_FOCUS };
const HOME: Record<SpecimenId, { p: V; t: V }> = {
  animal: { p: [5.5, 3.2, 8.5], t: [0, 0, 0] }, plant: { p: [6.5, 4, 9], t: [0, 0, 0] }, yeast: { p: [4.5, 2.6, 7.5], t: [0.5, 0, 0] },
  bacterium: { p: [4.5, 3, 7], t: [-0.8, 0, 0] }, gram: { p: [0, 6.5, 10.5], t: [0, 0, 0] }, virus: { p: [4.4, 3.0, 7.2], t: [0, 0, 0] }, phage: { p: [6.5, 2.6, 9.5], t: [0, 0.2, 0] },
};
/** Wider framing while a simulation plays, so the host or daughter cells stay in view. */
const SIM_HOME: Record<SpecimenId, { p: V; t: V }> = {
  animal: { p: [6, 2.2, 8.5], t: [0.8, -0.5, 0.5] }, plant: { p: [5.5, 4.5, 8.5], t: [0, 0, 0] }, yeast: { p: [3.5, 2.4, 8.5], t: [1.0, 0.2, 0] },
  bacterium: { p: [1.5, 3.6, 10], t: [0, 0, 0] }, gram: { p: [0, 2.6, 10.5], t: [0, 0, 0] }, virus: { p: [9.5, 1.5, 13], t: [0, -2.8, 0] }, phage: { p: [7.8, -0.4, 10.5], t: [0, -1.5, 0] },
};
type Controls = { target: Vector3; update: () => void };
function CameraRig({ specimen, selected, reduced, home, simActive }: { specimen: SpecimenId; selected: string | null; reduced: boolean; home: number; simActive: boolean }) {
  const camera = useThree(s => s.camera), controls = useThree(s => s.controls) as unknown as Controls | null;
  const goal = useRef<{ p: Vector3; t: Vector3; left: number } | null>(null);
  useEffect(() => {
    const f = selected && !simActive ? FOCUS[specimen][selected] : null, h = (simActive ? SIM_HOME : HOME)[specimen];
    let p: Vector3, t: Vector3;
    if (f) { t = new Vector3(...f.p); const out = f.v ? new Vector3(...f.v) : t.clone().sub(new Vector3(...h.t)); if (out.lengthSq() < 0.01) out.set(0.4, 0.3, 1); if (!f.v) out.normalize().add(new Vector3(0, 0.25, 0.6)); out.normalize(); p = t.clone().addScaledVector(out, f.d); }
    else { p = new Vector3(...h.p); t = new Vector3(...h.t); }
    goal.current = { p, t, left: reduced ? 0 : 1.2 };
  }, [specimen, selected, reduced, home, simActive]);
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
  useFrame(({ clock }) => { if (!ref.current) return; const t = clock.elapsedTime; ref.current.rotation.y = motion ? Math.sin(t * 0.12) * 0.12 : 0; ref.current.position.y = motion ? Math.sin(t * 0.6) * 0.03 : 0; });
  return <group ref={ref}>{children}</group>;
}
/** Cinematic pass: ambient occlusion, depth of field on the subject, gentle bloom, vignette, filmic tone mapping. */
function Effects({ focus }: { focus: V }) {
  return <EffectComposer multisampling={4}>
    <N8AO aoRadius={0.55} intensity={2.2} distanceFalloff={0.8} quality="performance" halfRes color="#05070d" />
    <DepthOfField target={focus} focalLength={0.09} bokehScale={1.4} height={540} />
    <Bloom intensity={0.45} luminanceThreshold={0.72} luminanceSmoothing={0.25} mipmapBlur />
    <Vignette offset={0.28} darkness={0.6} />
    <ToneMapping mode={ToneMappingMode.AGX} />
  </EffectComposer>;
}

export type Quality = "cinematic" | "fast";
export type CellSceneProps = {
  specimen: SpecimenId; selected: string | null; hovered: string | null; stain: StainId; shells: string[];
  cut: boolean; cutDepth: number; motion: boolean; reduced: boolean; home: number; names: Record<string, string>;
  quality: Quality; sim: RefObject<SimClock>; simActive: boolean; simData?: SimData; modelAt?: (t: number) => number;
  /** Photoreal mode: path-trace the frozen current view. */
  photo: boolean; onSamples: (n: number) => void; saveRequest: number; fileName: string;
  onSelect: (part: string | null) => void; onHover: (part: string | null) => void;
};
export function CellScene(props: CellSceneProps) {
  const { specimen, selected, hovered, stain, cut, cutDepth, motion, reduced, home, names, quality, sim, simActive, photo, onSamples, saveRequest, fileName, onSelect, onHover, simData, modelAt } = props;
  const clip = useMemo(() => cut ? [new Plane(new Vector3(0, 0, -1), cutDepth)] : [], [cut, cutDepth]);
  const shells = useMemo(() => new Set(props.shells), [props.shells]);
  const ctx = useMemo<Ctx>(() => ({ selected, hovered, stain, specimen, shells, clip }), [selected, hovered, stain, specimen, shells, clip]);
  const getState = useThree(s => s.get);
  useEffect(() => { getState().gl.localClippingEnabled = true; }, [getState]);
  const pick = (e: ThreeEvent<PointerEvent | MouseEvent>) => {
    const hits = e.intersections.filter(h => { const part = h.object.userData?.part as string | undefined; return part && !(cut && (shells.has(part) || specimen === "gram") && h.point.z > cutDepth); });
    const inner = hits.find(h => !shells.has(h.object.userData.part)); const first = hits[0];
    // Prefer a structure seen through a translucent shell, unless the shell itself is much nearer.
    return (inner && (!first || !shells.has(first.object.userData.part) || inner.distance - first.distance < 2.5) ? inner : first)?.object.userData.part as string | undefined;
  };
  const label = selected ?? hovered, f = label ? FOCUS[specimen][label] : null;
  const focus: V = selected && !simActive ? FOCUS[specimen][selected]?.p ?? HOME[specimen].t : (simActive ? SIM_HOME : HOME)[specimen].t;
  const s = { sim, active: simActive, data: simData, model: modelAt };
  return <SceneCtx.Provider value={ctx}>
    <color attach="background" args={["#050b16"]} />
    <fog attach="fog" args={["#050b16", 16, 38]} />
    <pointLight position={[0, 0, 0]} intensity={4} distance={6} color="#ffd9f2" />
    <spotLight position={[-6, 8, 6]} angle={0.5} penumbra={0.9} intensity={60} color="#cfe3ff" />
    <group onClick={e => { e.stopPropagation(); onSelect(pick(e) ?? null); }} onPointerMove={e => { e.stopPropagation(); const p = pick(e) ?? null; if (p !== hovered) onHover(p); }} onPointerOut={() => onHover(null)}>
      <Drift motion={motion && !simActive && !photo}>
        {specimen === "animal" && <AnimalCell {...s} />}
        {specimen === "plant" && <PlantCell {...s} />}
        {specimen === "yeast" && <Yeast {...s} />}
        {specimen === "bacterium" && <Bacterium {...s} motion={motion} />}
        {specimen === "gram" && <GramCompare {...s} />}
        {specimen === "virus" && <Virus {...s} />}
        {specimen === "phage" && <Phage {...s} />}
      </Drift>
    </group>
    {f && label && !simActive && !photo && <Html position={f.p} center zIndexRange={[20, 0]} className="pointer-events-none">
      <div className="-translate-y-6 whitespace-nowrap rounded-md border border-teal-300/60 bg-slate-950/85 px-2 py-1 text-xs font-semibold text-teal-100 shadow-lg">{names[label] ?? label}</div>
    </Html>}
    <OrbitControls makeDefault enableDamping dampingFactor={0.08} minDistance={1} maxDistance={22} />
    <CameraRig specimen={specimen} selected={selected} reduced={reduced} home={home} simActive={simActive} />
    {photo ? <PathTraceView cut={{ on: cut, depth: cutDepth, shells, all: specimen === "gram" }} focus={new Vector3(...focus)} onSamples={onSamples} saveRequest={saveRequest} fileName={fileName} />
      : quality === "cinematic" && <Effects focus={focus} />}
  </SceneCtx.Provider>;
}
