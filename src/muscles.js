import './pages.css';
import { createViewer, renderTopbar, esc } from './shared/viewer.js';

renderTopbar('muscles');
const $ = (id) => document.getElementById(id);

// The 18 muscle groups of the detailed model, with friendly names.
const GROUPS = {
  chest: 'Chest', 'front-shoulders': 'Front shoulders', 'rear-shoulders': 'Rear shoulders & rotator cuff', biceps: 'Biceps & brachialis',
  triceps: 'Triceps', forearms: 'Forearms', abdominals: 'Abdominals', obliques: 'Obliques', traps: 'Upper trapezius',
  'traps-middle': 'Middle & lower trapezius', lats: 'Latissimus dorsi', lowerback: 'Lower back (erector spinae)', glutes: 'Glutes',
  quads: 'Quadriceps', adductors: 'Adductors', hamstrings: 'Hamstrings', tibialis: 'Shin (tibialis anterior)', calves: 'Calves',
};
// Exercise-catalog vocabulary -> model muscle groups
const VOCAB = {
  abs: ['abdominals'], abdominals: ['abdominals'], 'lower abs': ['abdominals'], core: ['abdominals', 'obliques'], obliques: ['obliques'],
  pectorals: ['chest'], chest: ['chest'], 'upper chest': ['chest'], 'serratus anterior': ['obliques'],
  biceps: ['biceps'], brachialis: ['biceps'], triceps: ['triceps'],
  delts: ['front-shoulders', 'rear-shoulders'], deltoids: ['front-shoulders', 'rear-shoulders'], shoulders: ['front-shoulders', 'rear-shoulders'],
  'rear deltoids': ['rear-shoulders'], 'rotator cuff': ['rear-shoulders'],
  'upper back': ['traps-middle', 'rear-shoulders'], rhomboids: ['traps-middle'], traps: ['traps'], trapezius: ['traps', 'traps-middle'], 'levator scapulae': ['traps'],
  lats: ['lats'], 'latissimus dorsi': ['lats'], back: ['lats', 'traps-middle'],
  spine: ['lowerback'], 'lower back': ['lowerback'],
  glutes: ['glutes'], abductors: ['glutes'], quads: ['quads'], quadriceps: ['quads'], 'hip flexors': ['quads'],
  hamstrings: ['hamstrings'], adductors: ['adductors'], 'inner thighs': ['adductors'], groin: ['adductors'],
  calves: ['calves'], soleus: ['calves'], shins: ['tibialis'], ankles: ['tibialis'], 'ankle stabilizers': ['tibialis'],
  forearms: ['forearms'], wrists: ['forearms'], 'wrist flexors': ['forearms'], 'wrist extensors': ['forearms'], 'grip muscles': ['forearms'], hands: ['forearms'],
};
const groupsOf = (list) => [...new Set(list.flatMap((m) => VOCAB[m] || []))];

const viewer = createViewer($('stage'), { background: 0xf0efec });
const { THREE } = viewer;
viewer.camera.position.set(0, 1.1, 4.3);
viewer.controls.target.set(0, 1.05, 0);

let regions = [], exercises = [], meshGroup = new Map(), meshesByGroup = new Map(), meshes = [];
let currentGroup = null, currentEx = null;
const MAIN = new THREE.Color('#2f80ed'), SECOND = new THREE.Color('#8fbdf5'), HOVER = new THREE.Color('#f2b84b');

(async () => {
  const [reg, cat] = await Promise.all([fetch('./muscles/regions.json').then((r) => r.json()), fetch('./exercises/catalog.json').then((r) => r.json())]);
  regions = reg.regions; exercises = cat.exercises;
  for (const r of regions) for (const n of r.meshNames) meshGroup.set(n, r);
  for (const e of exercises) { e.main = groupsOf([e.target]); e.also = groupsOf(e.secondaryMuscles).filter((g) => !e.main.includes(g)); }
  $('exCount').textContent = exercises.length.toLocaleString();
  const equip = [...new Set(exercises.map((e) => e.equipment))].sort();
  $('equip').innerHTML += equip.map((q) => `<option>${esc(q)}</option>`).join('');
  $('groups').innerHTML = Object.entries(GROUPS).map(([id, label]) => `<button class="chip" data-g="${id}">${esc(label)}</button>`).join('');
  renderList();

  const gltf = await viewer.loader.loadAsync('./muscles/muscles.glb', (ev) => { if (ev.total) $('bar').style.width = ((ev.loaded / ev.total) * 100).toFixed(0) + '%'; });
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const r = meshGroup.get(o.name) || meshGroup.get(o.parent?.name);
    o.material = o.material.clone();
    o.userData.region = r;
    o.userData.baseEmissive = o.material.emissive?.clone();
    o.userData.baseColor = o.material.color?.clone();
    if (r) { meshes.push(o); if (!meshesByGroup.has(r.muscle)) meshesByGroup.set(r.muscle, []); meshesByGroup.get(r.muscle).push(o); }
  });
  // model is 2 units tall with feet at y = 0
  viewer.scene.add(gltf.scene);
  $('loader').classList.add('done');
  applyParams();
})();

const BACK = new Set(['rear-shoulders', 'triceps', 'traps', 'traps-middle', 'lats', 'lowerback', 'glutes', 'hamstrings', 'calves']);
function tint(m, c, k) {
  const base = m.userData.baseColor; if (!base) return;
  if (c) { m.material.color.copy(base).lerp(c, k); if (m.material.emissive) { m.material.emissive.copy(c); m.material.emissiveIntensity = k * 0.35; } }
  else { m.material.color.copy(base); if (m.material.emissive) { m.material.emissive.copy(m.userData.baseEmissive || new THREE.Color(0)); m.material.emissiveIntensity = 1; } }
}
function paint() {
  const main = new Set(currentEx ? currentEx.main : currentGroup ? [currentGroup] : []);
  const also = new Set(currentEx ? currentEx.also : []);
  for (const m of meshes) {
    const g = m.userData.region.muscle;
    tint(m, main.has(g) ? MAIN : also.has(g) ? SECOND : null, main.has(g) ? 0.8 : 0.6);
  }
  document.querySelectorAll('#groups .chip').forEach((b) => b.classList.toggle('on', b.dataset.g === currentGroup));
}
function face(groups) {
  if (!groups.length) return;
  const back = groups.filter((g) => BACK.has(g)).length > groups.length / 2;
  const dir = new THREE.Vector3(back ? -0.15 : 0.15, 0.08, back ? -1 : 1);
  viewer.flyTo(new THREE.Vector3(0, 1.05, 0), 4.3, dir);
}

function selectGroup(g, { fromModel = false } = {}) {
  currentGroup = currentGroup === g && !fromModel ? null : g;
  currentEx = null;
  $('detail').hidden = true; $('list').hidden = false;
  $('eyebrow').textContent = currentGroup ? 'Muscle group' : 'Muscles & Exercises';
  $('title').textContent = currentGroup ? GROUPS[currentGroup] : 'Pick a muscle';
  const parts = currentGroup ? [...new Set(regions.filter((r) => r.muscle === currentGroup).map((r) => r.label))] : [];
  $('subtitle').innerHTML = currentGroup ? `Includes: ${parts.map(esc).join(', ')}` : `Or browse all ${exercises.length.toLocaleString()} exercises below.`;
  renderList();
  paint();
  if (currentGroup && !fromModel) face([currentGroup]);
}

function filtered() {
  const q = $('q').value.trim().toLowerCase();
  const eq = $('equip').value;
  const photos = $('photos').checked;
  let list = exercises.filter((e) => (!currentGroup || e.main.includes(currentGroup) || e.also.includes(currentGroup))
    && (!eq || e.equipment === eq) && (!photos || e.img) && (!q || (e.name + ' ' + e.target + ' ' + e.equipment).toLowerCase().includes(q)));
  if (currentGroup) list.sort((a, b) => (b.main.includes(currentGroup) - a.main.includes(currentGroup)) || (!!b.img - !!a.img));
  else list.sort((a, b) => (!!b.img - !!a.img));
  return list;
}

function renderList() {
  const list = filtered();
  $('list').innerHTML = list.slice(0, 250).map((e) => `<li data-id="${e.id}">${e.img ? `<img src="./exercises/${esc(e.img[0])}" alt="" loading="lazy" />` : '<span class="ph">◦</span>'}
    <span><b>${esc(e.name)}</b><small>${esc(e.target)} · ${esc(e.equipment)}${currentGroup && !e.main.includes(currentGroup) ? ' · secondary' : ''}</small></span></li>`).join('')
    + (list.length > 250 ? `<li class="muted" style="cursor:default">Showing 250 of ${list.length.toLocaleString()} — refine with search or equipment.</li>` : '')
    + (!list.length ? '<li class="muted" style="cursor:default">No exercises match these filters.</li>' : '');
}

function showExercise(e) {
  currentEx = e;
  const d = $('detail');
  d.hidden = false; $('list').hidden = true;
  d.innerHTML = `<button class="btn ghost" id="back">‹ Back to list</button>
    <div class="eyebrow" style="margin-top:14px">${esc(e.category)} · ${esc(e.equipment)}</div>
    <h2>${esc(e.name)}</h2>
    <div class="tags"><span class="chip on" style="cursor:default">Target: ${esc(e.target)}</span>${e.secondaryMuscles.map((m) => `<span class="chip" style="cursor:default">${esc(m)}</span>`).join('')}</div>
    ${e.img ? `<div class="imgs">${e.img.map((src) => `<img src="./exercises/${esc(src)}" alt="${esc(e.name)} position" loading="lazy" />`).join('')}</div><p class="notice">Photo: Free Exercise DB (public domain).</p>` : ''}
    <h3 style="font-size:14px;margin:16px 0 4px">How to do it</h3>
    <ol>${e.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    <p class="notice">General fitness information, not medical advice. Start light, keep good form, and stop if you feel pain. If you have an injury or health condition, check with a health professional first.</p>`;
  $('back').onclick = () => { currentEx = null; d.hidden = true; $('list').hidden = false; paint(); };
  paint();
  face(e.main);
}

$('groups').addEventListener('click', (ev) => { const b = ev.target.closest('[data-g]'); if (b) selectGroup(b.dataset.g); });
$('list').addEventListener('click', (ev) => { const li = ev.target.closest('li[data-id]'); if (li) showExercise(exercises.find((e) => e.id === li.dataset.id)); });
for (const id of ['q', 'equip', 'photos']) $(id).addEventListener('input', renderList);

viewer.onClick((ev) => {
  const hit = viewer.pick(ev, meshes);
  const r = hit?.object.userData.region;
  if (r) selectGroup(r.muscle, { fromModel: true });
});

// hover highlight + tooltip
const tip = Object.assign(document.createElement('div'), { className: 'card' });
Object.assign(tip.style, { position: 'absolute', pointerEvents: 'none', padding: '5px 9px', fontSize: '12px', display: 'none', zIndex: 5 });
$('stage').appendChild(tip);
let hovered = null;
viewer.renderer.domElement.addEventListener('pointermove', (ev) => {
  if (ev.buttons) return;
  const hit = viewer.pick(ev, meshes);
  const r = hit?.object.userData.region;
  if (hovered && hovered !== hit?.object) { hovered = null; paint(); }
  if (r) {
    const rect = $('stage').getBoundingClientRect();
    tip.style.display = 'block'; tip.style.left = ev.clientX - rect.left + 14 + 'px'; tip.style.top = ev.clientY - rect.top + 10 + 'px';
    tip.innerHTML = `<b>${esc(r.label)}</b> <span class="muted">${r.side === 'left' ? 'left' : r.side === 'right' ? 'right' : ''} · ${esc(GROUPS[r.muscle])}</span>`;
    if (hovered !== hit.object) { if (hovered) paint(); hovered = hit.object; tint(hovered, HOVER, 0.45); }
  } else tip.style.display = 'none';
});

// deep links: ?g=glutes, ?q=gluteus maximus (any muscle name), ?ex=0001
function applyParams() {
  const p = new URLSearchParams(location.search);
  if (p.get('g') && GROUPS[p.get('g')]) selectGroup(p.get('g'));
  const q = p.get('q');
  if (q) {
    const t = q.toLowerCase();
    const r = regions.find((x) => x.label.toLowerCase().includes(t)) || regions.find((x) => t.split(/\s+/).every((w) => x.label.toLowerCase().includes(w)));
    const v = Object.keys(VOCAB).find((k) => t.includes(k));
    const g = r?.muscle || (v && VOCAB[v][0]);
    if (g) selectGroup(g); else { $('q').value = q; renderList(); }
  }
  if (p.get('ex')) { const e = exercises.find((x) => x.id === p.get('ex')); if (e) showExercise(e); }
}
