import './pages.css';
import { createViewer, renderTopbar, esc, store } from './shared/viewer.js';
import { loadZAtlas } from './shared/zatlas.js';

renderTopbar('spot');
const $ = (id) => document.getElementById(id);
const viewer = createViewer($('stage'));
const { THREE } = viewer;

// Decks: plain-English structure names from the Z-Anatomy model; left/right count as the same answer.
const DECKS = {
  bones: { label: 'Major bones', blurb: 'Skull, spine, limbs, hands and feet', systems: ['skeletal'], names: ['Femur', 'Tibia', 'Fibula', 'Patella', 'Humerus', 'Radius', 'Ulna', 'Clavicle', 'Scapula', 'Hip bone', 'Sacrum', 'Coccyx', 'Mandible', 'Maxilla', 'Frontal bone', 'Parietal bone', 'Temporal bone', 'Occipital bone', 'Sphenoid bone', 'Zygomatic bone', 'Nasal bone', 'Hyoid bone', 'Atlas (C1)', 'Axis (C2)', 'Manubrium of sternum', 'Body of sternum', 'Xiphoid process', 'First rib', 'Calcaneus', 'Talus', 'Navicular bone', 'Cuboid bone', 'Scaphoid bone', 'Lunate bone', 'Pisiform bone', 'Hamate bone', 'Capitate bone', 'Trapezium', 'First metacarpal bone', 'First metatarsal bone'] },
  muscles: { label: 'Major muscles', blurb: 'The muscles you train and stretch', systems: ['muscular'], names: ['Gluteus maximus muscle', 'Gluteus medius muscle', 'Rectus femoris muscle', 'Vastus lateralis muscle', 'Vastus medialis muscle', 'Sartorius muscle', 'Gracilis muscle', 'Adductor longus', 'Adductor magnus', 'Semitendinosus muscle', 'Semimembranosus muscle', 'Long head of biceps femoris', 'Medial head of gastrocnemius', 'Soleus muscle', 'Tibialis anterior muscle', 'Fibularis longus muscle', 'Rectus abdominis muscle', 'External abdominal oblique muscle', 'Latissimus dorsi muscle', 'Descending part of trapezius muscle', 'Rhomboid major muscle', 'Levator scapulae', 'Serratus anterior muscle', 'Clavicular head of pectoralis major muscle', 'Sternocostal head of pectoralis major muscle', 'Pectoralis minor muscle', 'Acromial part of deltoid muscle', 'Supraspinatus muscle', 'Infraspinatus muscle', 'Teres major muscle', 'Long head of biceps brachii', 'Long head of triceps brachii', 'Brachialis muscle', 'Brachioradialis muscle', 'Sternocleidomastoid muscle', 'Temporalis muscle', 'Frontalis muscle', 'Zygomaticus major muscle', 'Platysma', 'Diaphragm', 'Psoas major', 'Iliacus muscle', 'Piriformis muscle', 'Quadratus lumborum muscle', 'Tensor fasciae latae muscle'] },
  organs: { label: 'Organs', blurb: 'Digestive, urinary, respiratory and glands', systems: ['visceral'], names: ['Liver', 'Stomach', 'Gallbladder', 'Pancreas', 'Duodenum', 'Jejunum', 'Ascending colon', 'Transverse colon', 'Descending colon', 'Sigmoid colon', 'Vermiform appendix', 'Oesophagus', 'Trachea', 'Superior lobe of right lung', 'Middle lobe of right lung', 'Inferior lobe of left lung', 'Urinary bladder', 'Ureter', 'Renal cortex', 'Suprarenal gland', 'Thyroid gland', 'Tongue', 'Parotid gland', 'Submandibular gland', 'Prostate', 'Testis', 'Epiglottis', 'Greater omentum'] },
  heart: { label: 'Heart & vessels', blurb: 'Chambers, great vessels and limb arteries', systems: ['cardiovascular'], names: ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium', 'Ascending aorta', 'Aortic arch', 'Thoracic aorta', 'Abdominal aorta', 'Pulmonary trunk', 'Superior vena cava', 'Inferior vena cava (abdominal part)', 'Internal jugular vein', 'External jugular vein', 'Femoral artery', 'Femoral vein', 'Great saphenous vein', 'Popliteal artery', 'Brachial artery', 'Radial artery', 'Ulnar artery', 'Right coronary artery', 'Left coronary artery', 'Internal carotid artery', 'External carotid artery', 'Basilic vein', 'Cephalic vein', 'Axillary artery', 'Coeliac trunk', 'Left renal vein'] },
  nerves: { label: 'Brain & nerves', blurb: 'Brain parts, cranial and limb nerves', systems: ['nervous'], names: ['Corpus callosum', 'Hippocampus', 'Thalamus', 'Hypothalamus', 'Pons', 'Medulla oblongata', 'Midbrain', 'Optic chiasm', 'Optic nerve (II)', 'Olfactory nerve (I)', 'Vagus nerve (X)', 'Sciatic nerve', 'Femoral nerve', 'Median nerve', 'Ulnar nerve', 'Radial nerve', 'Common fibular nerve', 'Axillary nerve', 'Caudate nucleus', 'Fornix', 'Lens', 'Retina', 'Cauda equina', 'Tympanic membrane', 'Cingulate gyrus (Posteroventral part*)'] },
};

const clean = (n) => n.replace(/\s*\(Posteroventral part\*\)/, '').replace(/\s*\(abdominal part\)/, '');
let Z, deckItems = {}, mode = store.get('spot:mode', 'find'), deckId = 'bones', round = null;
const GOOD = new THREE.Color('#2fa36b'), BAD = new THREE.Color('#d9534f'), TARGET = new THREE.Color('#2f80ed');
let overlays = [];

// seeded RNG so a shared challenge link gives everyone the same questions
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffle(a, rand) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

(async () => {
  Z = await loadZAtlas(viewer, {
    systems: ['skeletal', 'muscular', 'visceral', 'cardiovascular', 'nervous'],
    onProgress: (f) => { $('bar').style.width = (f * 100).toFixed(0) + '%'; },
  });
  for (const [id, d] of Object.entries(DECKS)) {
    const leaves = Z.atlas.structures.filter((s) => s.k === 's' && d.systems.includes(s.s));
    deckItems[id] = d.names.map((n) => ({ name: n, parts: leaves.filter((s) => s.n === n) })).filter((x) => x.parts.length);
  }
  $('loader').classList.add('done');
  const p = new URLSearchParams(location.search);
  if (p.get('deck') && DECKS[p.get('deck')]) deckId = p.get('deck');
  if (p.get('mode') === 'name' || p.get('mode') === 'find') mode = p.get('mode');
  showDeck(deckId);
  renderSide();
  if (p.get('seed')) start(+p.get('seed'), p.get('score'));
})();

function showDeck(id) {
  for (const [sys, g] of Object.entries(Z.groups)) g.visible = DECKS[id].systems.includes(sys);
  Z.showAll();
}

function renderSide() {
  document.querySelectorAll('#mode button').forEach((b) => b.classList.toggle('on', b.dataset.m === mode));
  const best = store.get('spot:best', {});
  $('decks').innerHTML = Object.entries(DECKS).map(([id, d]) => `<button class="deck ${id === deckId ? 'on' : ''}" data-d="${id}"><b>${d.label}</b><small>${d.blurb} · ${deckItems[id]?.length || 0} parts${best[id + ':' + mode] != null ? ` · best ${best[id + ':' + mode]}/10` : ''}</small></button>`).join('');
  const misses = store.get('spot:misses', {});
  const missCount = Object.keys(misses[deckId] || {}).length;
  $('progressBox').innerHTML = progressCard() + (missCount ? `<button class="btn ghost" id="practise" style="width:100%;margin-top:10px">Practise my ${missCount} missed part${missCount > 1 ? 's' : ''}</button>` : '');
  $('practise')?.addEventListener('click', () => start(Date.now() % 1e9, null, true));
}

function progressCard() {
  const hist = store.get('spot:history', []);
  const total = hist.reduce((a, h) => a + h.score, 0), qs = hist.length * 10;
  const learn = ['digestive', 'respiratory', 'lymphoid'].map((s) => {
    const p = store.get('learn:' + s, null); if (!p) return null;
    const right = Object.values(p.mcq || {}).filter(Boolean).length + Object.values(p.fib || {}).filter(Boolean).length;
    return `<div class="row" style="justify-content:space-between;font-size:12px"><span>${s[0].toUpperCase() + s.slice(1)} quiz answers right</span><b>${right}</b></div>`;
  }).filter(Boolean).join('');
  return `<div class="eyebrow">My MedRig progress</div>
    <div class="row" style="justify-content:space-between;font-size:12px;margin-top:6px"><span>Spot It rounds played</span><b>${hist.length}</b></div>
    <div class="row" style="justify-content:space-between;font-size:12px"><span>Parts found or named</span><b>${total}${qs ? ` / ${qs}` : ''}</b></div>
    ${learn || '<div class="muted" style="font-size:12px;margin-top:4px">Your Learn quiz progress will show here too.</div>'}
    <p class="notice">Saved only on this device.</p>`;
}

$('mode').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b || round) return; mode = b.dataset.m; store.set('spot:mode', mode); renderSide(); });
$('decks').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b || round) return; deckId = b.dataset.d; showDeck(deckId); renderSide(); });
$('start').addEventListener('click', () => (round ? endRound(true) : start(Math.floor(Math.random() * 1e9))));

function start(seed, challengeScore, missesOnly = false) {
  const rand = rng(seed);
  let pool = deckItems[deckId];
  if (missesOnly) { const m = store.get('spot:misses', {})[deckId] || {}; pool = pool.filter((x) => m[x.name]); }
  const qs = shuffle(pool, rand).slice(0, 10);
  if (!qs.length) return;
  round = { seed, qs, i: 0, score: 0, rand, missesOnly, challengeScore: challengeScore != null ? +challengeScore : null, answered: false };
  showDeck(deckId);
  $('start').textContent = 'End round';
  $('prompt').hidden = false;
  ask();
}

function clearMarks() {
  Z.clearPaint();
  for (const o of overlays) { viewer.scene.remove(o); o.geometry.dispose(); }
  overlays = [];
  Z.ghost(false);
}
function mark(item, color) {
  for (const s of item.parts) {
    const o = new THREE.Mesh(Z.extract(s), new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: 0.25, side: THREE.DoubleSide }));
    o.renderOrder = 10; viewer.scene.add(o); overlays.push(o);
  }
}
function centre(item) {
  const box = new THREE.Box3();
  for (const s of item.parts) box.union(Z.bounds(s));
  return box;
}
function flyToItem(item) {
  const box = centre(item); if (box.isEmpty()) return;
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  viewer.flyTo(c, Math.max(0.6, size * 2.2 + 0.4), new THREE.Vector3(0, 0.12, c.z >= -0.02 ? 1 : -1));
}

function ask() {
  clearMarks();
  $('feedback').hidden = true;
  const q = round.qs[round.i];
  round.answered = false;
  $('qnum').textContent = `${DECKS[deckId].label} · ${round.i + 1} of ${round.qs.length}`;
  $('scoreLine').textContent = `Score ${round.score}` + (round.challengeScore != null ? ` · challenger scored ${round.challengeScore}/10` : '');
  if (mode === 'find') {
    $('target').textContent = 'Find: ' + clean(q.name);
    $('options').hidden = true;
    $('hint').textContent = 'Click the part on the body · either side counts · drag to rotate';
    viewer.flyTo(new THREE.Vector3(0, 0.9, 0), 4.2, new THREE.Vector3(0, 0.04, 1));
  } else {
    $('target').textContent = 'What is the highlighted part?';
    Z.ghost(true); mark(q, TARGET); flyToItem(q);
    const others = shuffle(deckItems[deckId].filter((x) => x.name !== q.name), round.rand).slice(0, 3);
    const opts = shuffle([q, ...others], round.rand);
    $('options').hidden = false;
    $('options').innerHTML = opts.map((o) => `<button data-n="${esc(o.name)}">${esc(clean(o.name))}</button>`).join('');
    $('hint').textContent = 'Rotate to get a better look, then choose a name';
  }
}

$('options').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-n]'); if (!b || !round || round.answered) return;
  const q = round.qs[round.i];
  const ok = b.dataset.n === q.name;
  $('options').querySelectorAll('button').forEach((x) => { if (x.dataset.n === q.name) x.classList.add('right'); });
  if (!ok) b.classList.add('wrong');
  answer(ok, ok ? 'Correct!' : `It's the <b>${esc(clean(q.name))}</b>.`);
});

viewer.onClick((ev) => {
  if (!round || mode !== 'find' || round.answered) return;
  const vis = Z.meshes.filter((m) => { for (let c = m; c; c = c.parent) if (!c.visible) return false; return true; });
  const s = Z.structureAt(viewer.pick(ev, vis));
  if (!s) return;
  const q = round.qs[round.i];
  const ok = s.n === q.name;
  Z.ghost(!ok);
  if (ok) mark(q, GOOD);
  else { mark({ parts: [s] }, BAD); mark(q, TARGET); flyToItem(q); }
  answer(ok, ok ? `Correct — that's the ${esc(clean(q.name))}.` : `That's the <b>${esc(s.n)}</b>. The ${esc(clean(q.name))} is shown in blue.`);
});

function answer(ok, html) {
  round.answered = true;
  const q = round.qs[round.i];
  if (ok) round.score++;
  const misses = store.get('spot:misses', {});
  misses[deckId] = misses[deckId] || {};
  if (ok) delete misses[deckId][q.name]; else misses[deckId][q.name] = true;
  store.set('spot:misses', misses);
  const last = round.i + 1 >= round.qs.length;
  const fb = $('feedback');
  fb.className = 'feedback card ' + (ok ? 'good' : 'bad');
  fb.hidden = false;
  fb.innerHTML = `<div>${html}</div><div class="row" style="justify-content:center;margin-top:10px;gap:8px"><a class="chip" href="./deep.html#s=${encodeURIComponent(q.parts[0].id)}" target="_blank" rel="noopener">Explore in Deep Atlas</a><button class="btn" id="nextBtn">${last ? 'See result' : 'Next ›'}</button></div>`;
  $('scoreLine').textContent = `Score ${round.score}` + (round.challengeScore != null ? ` · challenger scored ${round.challengeScore}/10` : '');
  $('nextBtn').onclick = () => { round.i++; if (round.i >= round.qs.length) endRound(); else ask(); };
}

function endRound(abandoned = false) {
  const r = round; round = null;
  clearMarks();
  $('prompt').hidden = true;
  $('start').textContent = 'Start a round of 10';
  $('hint').textContent = 'Drag to rotate · scroll to zoom · right-drag to pan';
  if (abandoned || !r) { $('feedback').hidden = true; renderSide(); return; }
  const n = r.qs.length;
  const hist = store.get('spot:history', []); hist.push({ deck: deckId, mode, score: r.score, n, at: Date.now() }); store.set('spot:history', hist.slice(-200));
  const best = store.get('spot:best', {}); const key = deckId + ':' + mode;
  const isBest = !r.missesOnly && n === 10 && (best[key] == null || r.score > best[key]);
  if (isBest) { best[key] = r.score; store.set('spot:best', best); }
  const url = new URL(location.href.split('#')[0].split('?')[0]);
  url.searchParams.set('deck', deckId); url.searchParams.set('mode', mode); url.searchParams.set('seed', r.seed); url.searchParams.set('score', r.score);
  const vs = r.challengeScore != null ? (r.score > r.challengeScore ? ' — you beat the challenger!' : r.score === r.challengeScore ? ' — a tie with the challenger.' : ` — the challenger got ${r.challengeScore}.`) : '';
  const fb = $('feedback');
  fb.className = 'feedback card'; fb.hidden = false;
  fb.innerHTML = `<div class="eyebrow">${DECKS[deckId].label} · ${mode === 'find' ? 'Find it' : 'Name it'}</div><div style="font-size:28px;font-weight:700;margin:4px 0">${r.score} / ${n}</div>
    <div class="muted">${isBest ? 'New personal best! ' : ''}${vs}</div>
    ${r.missesOnly ? '' : `<div style="margin-top:12px;text-align:left"><div class="eyebrow">Challenge a friend with the same ${n} questions</div><input class="share" id="shareUrl" readonly value="${esc(url.toString())}" /><div class="row" style="margin-top:8px;justify-content:center"><button class="btn ghost" id="copy">Copy link</button><button class="btn" id="again">Play again</button></div></div>`}`;
  $('copy')?.addEventListener('click', async () => {
    const text = `I scored ${r.score}/${n} on Your MedRig Spot It (${DECKS[deckId].label}). Can you beat me? ${url}`;
    try { await navigator.clipboard.writeText(text); $('copy').textContent = 'Copied!'; } catch { $('shareUrl').select(); }
  });
  $('again')?.addEventListener('click', () => start(Math.floor(Math.random() * 1e9)));
  renderSide();
}
