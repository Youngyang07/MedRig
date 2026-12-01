// Minimal three.js viewer shared by the Deep Atlas and Muscles & Exercises pages.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export function createViewer(container, { background = 0xeeeeec } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
  camera.position.set(0, 1.0, 4.2);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a8, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2.5, 4, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.7); rim.position.set(-3, 2, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffffff, 0.35); fill.position.set(0, -2, 2); scene.add(fill);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.target.set(0, 0.9, 0);
  controls.minDistance = 0.15;
  controls.maxDistance = 12;

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  let flight = null;
  function flyTo(target, distance, dir = new THREE.Vector3(0, 0.12, 1)) {
    const endT = target.clone();
    const endP = target.clone().add(dir.clone().normalize().multiplyScalar(distance));
    flight = { t: 0, fromT: controls.target.clone(), fromP: camera.position.clone(), endT, endP };
  }

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pick(event, objects) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(objects, true).find((h) => h.object.visible) || null;
  }

  // distinguish clicks from drags
  function onClick(handler) {
    let down = null;
    renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
    renderer.domElement.addEventListener('pointerup', (e) => {
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5) handler(e);
      down = null;
    });
  }

  renderer.setAnimationLoop(() => {
    if (flight) {
      flight.t = Math.min(1, flight.t + 0.045);
      const k = 1 - Math.pow(1 - flight.t, 3);
      controls.target.lerpVectors(flight.fromT, flight.endT, k);
      camera.position.lerpVectors(flight.fromP, flight.endP, k);
      if (flight.t >= 1) flight = null;
    }
    controls.update();
    renderer.render(scene, camera);
  });

  return { THREE, renderer, scene, camera, controls, loader, flyTo, pick, onClick, resize };
}

export const NAV = [
  { href: './index.html', label: 'Atlas', id: 'atlas' },
  { href: './deep.html', label: 'Deep Atlas', id: 'deep' },
  { href: './muscles.html', label: 'Muscles & Exercises', id: 'muscles' },
  { href: './learn.html', label: 'Learn', id: 'learn' },
  { href: './spot.html', label: 'Spot It', id: 'spot' },
  { href: './MedRig-Study-Room.html', label: 'Study Room', id: 'room' },
];

export function renderTopbar(current, extra = '') {
  const bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML = `<a class="brand" href="./index.html"><span class="brand-mark">M</span><b>Your MedRig</b></a>
    <nav class="nav" aria-label="MedRig sections">${NAV.map((n) => `<a href="${n.href}"${n.id === current ? ' aria-current="page"' : ''}>${n.label}</a>`).join('')}</nav>
    <span class="spacer"></span>${extra}`;
  document.body.prepend(bar);
  return bar;
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// tiny persistent store (localStorage can be unavailable)
export const store = {
  get(key, fallback) { try { const v = localStorage.getItem('medrig:' + key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem('medrig:' + key, JSON.stringify(value)); } catch { /* ignore */ } },
};
