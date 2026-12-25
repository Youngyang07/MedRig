"use client";
// Progressive path tracing of the current view (three-gpu-pathtracer): global illumination, soft area-light
// shadows, light transmission with absorption through membranes and cytoplasm, and physical depth of field.
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BufferAttribute, BufferGeometry, Color, InstancedMesh, Material, Matrix4, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  PerspectiveCamera, RectAreaLight, Scene, Vector3,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GradientEquirectTexture, PhysicalCamera, WebGLPathTracer } from "three-gpu-pathtracer";

type Cut = { on: boolean; depth: number; shells: Set<string>; all: boolean };

/** Geometry in world space, respecting draw ranges, with cutaway triangles removed. */
function bake(geometry: BufferGeometry, world: Matrix4, cut: boolean, depth: number) {
  let g = geometry.clone();
  const range = geometry.drawRange;
  if (g.index && range.count !== Infinity && range.count < g.index.count) {
    g.setIndex(new BufferAttribute(g.index.array.slice(range.start, range.start + range.count), 1));
  }
  g.applyMatrix4(world);
  if (cut) {
    g = g.index ? g.toNonIndexed() : g;
    const pos = g.attributes.position, keep: number[] = [];
    for (let i = 0; i < pos.count; i += 3) if ((pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3 <= depth) keep.push(i);
    const out = new BufferGeometry();
    for (const [name, attr] of Object.entries(g.attributes)) {
      const size = attr.itemSize, src = attr.array as Float32Array, dst = new Float32Array(keep.length * 3 * size);
      keep.forEach((v, k) => dst.set(src.subarray(v * size, (v + 3) * size), k * 3 * size));
      out.setAttribute(name, new BufferAttribute(dst, size));
    }
    g = out;
  }
  for (const name of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(name)) g.deleteAttribute(name);
  if (!g.attributes.uv) g.setAttribute("uv", new BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  return g;
}

/** Translucent teaching materials become transmissive, absorbing media (cytoplasm and membranes have n ≈ 1.35–1.45). */
function photoreal(source: Material) {
  const m = new MeshPhysicalMaterial();
  if (source instanceof MeshStandardMaterial) {
    m.color.copy(source.color); m.roughness = source.roughness; m.metalness = 0; m.normalMap = source.normalMap; m.normalScale.copy(source.normalScale);
    m.emissive.copy(source.emissive); m.emissiveIntensity = source.emissiveIntensity;
  }
  if (source instanceof MeshPhysicalMaterial) {
    m.sheen = source.sheen; m.sheenColor.copy(source.sheenColor); m.sheenRoughness = source.sheenRoughness;
    m.clearcoat = source.clearcoat; m.clearcoatRoughness = source.clearcoatRoughness;
    m.iridescence = source.iridescence; m.iridescenceIOR = source.iridescenceIOR; m.iridescenceThicknessRange = [...source.iridescenceThicknessRange];
  }
  m.side = source.side;
  if (source.transparent && source.opacity < 0.95) {
    m.transmission = Math.min(0.97, 1 - source.opacity * 0.45); m.ior = 1.38; m.thickness = 0.4;
    m.attenuationColor = new Color(m.color).lerp(new Color("#ffffff"), 0.35); m.attenuationDistance = 1.2 + 4 * (1 - source.opacity);
    m.roughness = Math.min(m.roughness, 0.25);
  }
  return m;
}

function buildProxy(src: Scene, cut: Cut) {
  const scene = new Scene(), byMaterial = new Map<Material, { geos: BufferGeometry[]; mat: Material }>();
  src.updateMatrixWorld(true);
  const add = (material: Material, g: BufferGeometry) => {
    let e = byMaterial.get(material); if (!e) { e = { geos: [], mat: photoreal(material) }; byMaterial.set(material, e); }
    e.geos.push(g);
  };
  const m = new Matrix4(), w = new Matrix4();
  src.traverseVisible(o => {
    if (!(o instanceof Mesh) || Array.isArray(o.material) || !o.geometry.attributes.position) return;
    const part = o.userData?.part as string | undefined;
    const clip = cut.on && !!part && (cut.all || cut.shells.has(part));
    if (o instanceof InstancedMesh) {
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m); if (Math.abs(m.determinant()) < 1e-9) continue;
        add(o.material, bake(o.geometry, w.multiplyMatrices(o.matrixWorld, m), clip, cut.depth));
      }
    } else add(o.material, bake(o.geometry, o.matrixWorld, clip, cut.depth));
  });
  for (const { geos, mat } of byMaterial.values()) {
    const nonEmpty = geos.filter(g => g.attributes.position.count > 0).map(g => (g.index ? g.toNonIndexed() : g));
    if (!nonEmpty.length) continue;
    const merged = mergeGeometries(nonEmpty, false); nonEmpty.forEach(g => g.dispose());
    if (merged) scene.add(new Mesh(merged, mat));
  }
  // Studio lighting: a large soft key, a cool rim and a dim gradient sky.
  const key = new RectAreaLight("#fff3e6", 9, 9, 9); key.position.set(-7, 9, 9); key.lookAt(0, 0, 0); scene.add(key);
  const rim = new RectAreaLight("#bcd6ff", 5, 7, 7); rim.position.set(8, 3, -8); rim.lookAt(0, 0, 0); scene.add(rim);
  const sky = new GradientEquirectTexture(256); sky.topColor.set("#5a6f96"); sky.bottomColor.set("#05070d"); sky.exponent = 1.6; sky.update();
  scene.background = sky; scene.environment = sky; scene.environmentIntensity = 0.55; scene.backgroundIntensity = 0.45;
  return scene;
}

export type PathTraceProps = { cut: Cut; focus: Vector3; onSamples: (n: number) => void; saveRequest: number; fileName: string };
export function PathTraceView({ cut, focus, onSamples, saveRequest, fileName }: PathTraceProps) {
  const get = useThree(s => s.get);
  const state = useRef<{ tracer: WebGLPathTracer; scene: Scene; camera: PhysicalCamera; last: Matrix4; ready: boolean; save: number; shown: number } | null>(null);
  useEffect(() => {
    const { gl, scene: src, camera: live } = get();
    const scene = buildProxy(src, cut);
    const camera = new PhysicalCamera(); camera.copy(live as PerspectiveCamera);
    camera.apertureBlades = 6; camera.fStop = 3.2;
    const tracer = new WebGLPathTracer(gl);
    tracer.bounces = 6; tracer.transmissiveBounces = 10; tracer.filterGlossyFactor = 0.5; tracer.minSamples = 1; tracer.renderDelay = 0; tracer.fadeDuration = 300;
    tracer.tiles.set(2, 2);
    const s = { tracer, scene, camera, last: new Matrix4(), ready: false, save: saveRequest, shown: -1 };
    state.current = s;
    let alive = true;
    tracer.setScene(scene, camera); if (alive) s.ready = true;
    return () => {
      alive = false; state.current = null; tracer.dispose();
      scene.traverse(o => { if (o instanceof Mesh) { o.geometry.dispose(); (o.material as Material).dispose(); } });
      (scene.background as GradientEquirectTexture | null)?.dispose();
    };
    // The proxy is rebuilt only when the cutaway changes; camera moves just restart sampling.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [get, cut.on, cut.depth]);
  useFrame(({ camera: live, gl }) => {
    const s = state.current; if (!s || !s.ready) return;
    if (!s.last.equals(live.matrixWorld)) {
      s.last.copy(live.matrixWorld); s.camera.copy(live as PerspectiveCamera);
      s.camera.apertureBlades = 6; s.camera.fStop = 3.2; s.camera.focusDistance = live.position.distanceTo(focus);
      s.tracer.updateCamera();
    }
    s.tracer.renderSample();
    const n = Math.floor(s.tracer.samples); if (n !== s.shown) { s.shown = n; onSamples(n); }
    if (saveRequest !== s.save) {
      s.save = saveRequest;
      gl.domElement.toBlob(blob => { if (!blob) return; const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fileName; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, "image/png");
    }
  }, 1);
  return null;
}
