import './pages.css';
import { createViewer, renderTopbar, esc } from './shared/viewer.js';
import { loadZAtlas, SYSTEM_LABELS, displayName } from './shared/zatlas.js';

renderTopbar('deep');
const $ = (id) => document.getElementById(id);
const viewer = createViewer($('stage'));
const { THREE } = viewer;
const HILITE = new THREE.Color('#2f80ed');

const visibleByDefault = new Set(['muscular', 'skeletal', 'visceral', 'cardiovascular', 'nervous', 'lymphoid', 'joints']);
let Z, selected = null;

(async () => {
  Z = await loadZAtlas(viewer, {
    onProgress: (f, chunk) => { $('bar').style.width = (f * 100).toFixed(0) + '%'; $('loadText').textContent = `Loaded ${SYSTEM_LABELS[chunk.system] || chunk.system}…`; },
  });
  $('loader').classList.add('done');
  const leaves = Z.atlas.structures.filter((s) => s.k === 's');
  $('structCount').textContent = leaves.length.toLocaleString();
  for (const [id, g] of Object.entries(Z.groups)) g.visible = visibleByDefault.has(id);
  buildSystems();
  handleDeepLink();
})();

function buildSystems() {
  $('systems').innerHTML = Z.atlas.systems.map((s) => `
    <label class="sys-row"><input type="checkbox" data-sys="${s.id}" ${Z.groups[s.id].visible ? 'checked' : ''} />
      <span class="dot" style="background:${s.color}"></span><span class="name">${SYSTEM_LABELS[s.id] || s.id}</span>
      <span class="count">${(Z.childCount.get(s.id) || 0).toLocaleString()}</span></label>`).join('');
  $('systems').addEventListener('change', (e) => {
    const sys = e.target.dataset.sys;
    if (sys) Z.groups[sys].visible = e.target.checked;
    if (sys === 'regions') $('xray').checked = e.target.checked;
  });
}

$('xray').addEventListener('change', (e) => {
  Z.groups.regions.visible = e.target.checked;
  const box = document.querySelector('[data-sys=regions]'); if (box) box.checked = e.target.checked;
});

let overlay = null, ghosted = false;
const overlayMat = new THREE.MeshStandardMaterial({ color: '#2f80ed', roughness: 0.45, emissive: '#0c2a55', emissiveIntensity: 0.35, side: THREE.DoubleSide });
function setGhost(on) { ghosted = on; Z.ghost(on); $('ghostBtn').textContent = on ? 'Solid view' : 'See-through'; }
function select(s, { fly = false } = {}) {
  if (selected) Z.paint(selected, null);
  if (overlay) { viewer.scene.remove(overlay); overlay.geometry.dispose(); overlay = null; }
  selected = s;
  if (!s) { $('info').hidden = true; if (ghosted) setGhost(false); return; }
  overlay = new THREE.Mesh(Z.extract(s), overlayMat);
  overlay.renderOrder = 10;
  viewer.scene.add(overlay);
  Z.groups[s.s].visible = true;
  const box = document.querySelector(`[data-sys="${s.s}"]`); if (box) box.checked = true;
  Z.paint(s, HILITE);
  $('info').hidden = false;
  $('infoSys').textContent = SYSTEM_LABELS[s.s] || s.s;
  $('infoName').textContent = displayName(s);
  $('infoLatin').textContent = s.la || '';
  const trail = Z.path(s).filter((p) => p.k === 'g').map((p) => esc(p.n));
  $('infoPath').innerHTML = trail.length ? `Part of: ${trail.join(' › ')}` : '';
  const muscle = s.s === 'muscular' || /muscle/i.test(s.n);
  $('infoExtra').innerHTML = muscle
    ? `<a class="chip" href="./muscles.html?q=${encodeURIComponent(s.n.replace(/ muscle$/i, ''))}">Exercises that train it →</a>`
    : '';
  history.replaceState(null, '', '#s=' + encodeURIComponent(s.id));
  if (fly) { focus(s); setGhost(true); }
}

function focus(s) {
  const box = Z.bounds(s);
  if (box.isEmpty()) return;
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const front = c.z >= 0 ? 1 : -1;
  viewer.flyTo(c, Math.max(0.35, size * 2.4), new THREE.Vector3(0, 0.15, front));
}

viewer.onClick((e) => {
  if (!Z) return;
  const visible = Z.meshes.filter((m) => m.parent && isShown(m) && !(ghosted && m.userData.chunk.system === 'regions'));
  const s = Z.structureAt(viewer.pick(e, visible));
  select(s);
});
function isShown(o) { for (let c = o; c; c = c.parent) if (!c.visible) return false; return true; }

$('infoClose').onclick = () => { select(null); history.replaceState(null, '', location.pathname + location.search); };
$('focusBtn').onclick = () => selected && focus(selected);
$('ghostBtn').onclick = () => setGhost(!ghosted);
$('fascia').addEventListener('change', (e) => { for (const g of Z.fasciae) g.visible = e.target.checked; });
$('hideBtn').onclick = () => { if (selected) { const s = selected; select(null); Z.hide([s]); } };
$('isolateBtn').onclick = () => {
  if (!selected) return;
  if ($('isolateBtn').dataset.on) { Z.showAll(); delete $('isolateBtn').dataset.on; $('isolateBtn').textContent = 'Isolate'; return; }
  Z.isolate([selected]); focus(selected); $('isolateBtn').dataset.on = '1'; $('isolateBtn').textContent = 'Show all';
};
$('reset').onclick = () => {
  Z?.showAll(); select(null);
  delete $('isolateBtn').dataset.on; $('isolateBtn').textContent = 'Isolate';
  viewer.flyTo(new THREE.Vector3(0, 0.9, 0), 4.2, new THREE.Vector3(0, 0.03, 1));
};

// search
let hits = [], active = 0;
function norm(t) { return t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
$('q').addEventListener('input', () => {
  const q = norm($('q').value);
  const list = $('results');
  if (q.length < 2 || !Z) { list.hidden = true; $('systems').hidden = false; return; }
  const words = q.split(' ');
  const seen = new Set();
  hits = [];
  for (const s of Z.atlas.structures) {
    if (s.k !== 's') continue;
    const hay = norm(s.n + ' ' + (s.la || ''));
    if (!words.every((w) => hay.includes(w))) continue;
    const key = s.n + '|' + s.s;
    if (seen.has(key)) continue;
    seen.add(key);
    hits.push(s);
    if (hits.length >= 60) break;
  }
  hits.sort((a, b) => (norm(a.n).startsWith(q) ? 0 : 1) - (norm(b.n).startsWith(q) ? 0 : 1) || a.n.length - b.n.length);
  active = 0;
  list.innerHTML = hits.length ? hits.map((s, i) => `<li data-i="${i}" class="${i === 0 ? 'active' : ''}">${esc(s.n)}<small>${esc(SYSTEM_LABELS[s.s] || s.s)}${s.la ? ' · ' + esc(s.la) : ''}</small></li>`).join('') : '<li class="muted">No match</li>';
  list.hidden = false; $('systems').hidden = true;
});
$('results').addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) pickHit(+li.dataset.i); });
$('q').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && hits.length) pickHit(active);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    active = (active + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
    [...$('results').children].forEach((li, i) => li.classList.toggle('active', i === active));
  }
  if (e.key === 'Escape') { $('q').value = ''; $('q').dispatchEvent(new Event('input')); }
});
function pickHit(i) {
  const s = hits[i]; if (!s) return;
  $('q').value = ''; $('results').hidden = true; $('systems').hidden = false;
  select(s, { fly: true });
}
document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement !== $('q')) { e.preventDefault(); $('q').focus(); } });

function handleDeepLink() {
  const m = location.hash.match(/s=([^&]+)/);
  const q = new URLSearchParams(location.search).get('q');
  if (m) { const s = Z.byId.get(decodeURIComponent(m[1])); if (s) select(s, { fly: true }); }
  else if (q) {
    $('q').value = q; $('q').dispatchEvent(new Event('input'));
    // open straight away when the name matches one structure (ignoring a trailing "muscle")
    const nq = norm(q).replace(/ muscle$/, '');
    const exact = hits.findIndex((s) => norm(s.n).replace(/ muscle$/, '') === nq);
    if (exact >= 0) pickHit(exact);
    else if (hits.length === 1) pickHit(0);
  }
}
