// Loads the Z-Anatomy (CC BY-SA 4.0) model set: one GLB chunk per region of each system.
// Every vertex carries an `_ID` attribute holding its global mesh index;
// atlas.json maps structures to those global mesh indices.

export const SYSTEM_LABELS = {
  regions: 'Skin & surface', muscular: 'Muscles', skeletal: 'Bones', joints: 'Joints & ligaments',
  cardiovascular: 'Heart & vessels', visceral: 'Organs', nervous: 'Nervous system',
  lymphoid: 'Lymphatic system', insertions: 'Muscle attachments',
};

function hash(n) { n = (n ^ 61) ^ (n >>> 16); n = n + (n << 3); n = n ^ (n >>> 4); n = Math.imul(n, 0x27d4eb2d); return ((n ^ (n >>> 15)) >>> 0) / 4294967295; }

export async function loadZAtlas(viewer, { base = './deep/', systems, onProgress } = {}) {
  const { THREE, loader, scene } = viewer;
  const atlas = await (await fetch(base + 'atlas.json')).json();
  const sysColor = Object.fromEntries(atlas.systems.map((s) => [s.id, new THREE.Color(s.color)]));
  const byId = new Map(atlas.structures.map((s) => [s.id, s]));
  const meshOwner = new Map();
  for (const s of atlas.structures) if (s.m) for (const m of s.m) meshOwner.set(m, s);
  const childCount = new Map();
  for (const s of atlas.structures) if (s.k === 's') childCount.set(s.s, (childCount.get(s.s) || 0) + 1);

  const root = new THREE.Group();
  scene.add(root);
  const groups = Object.fromEntries(atlas.systems.map((s) => [s.id, Object.assign(new THREE.Group(), { name: s.id })]));
  for (const g of Object.values(groups)) root.add(g);
  const meshes = []; // { mesh, chunk, ids: Uint16Array/Float32Array }
  const fasciae = [];
  const meshVerts = new Map(); // global mesh -> [{ mesh, idx:[vertex indices] }]
  const want = systems ? atlas.chunks.filter((c) => systems.includes(c.system)) : atlas.chunks;
  const total = want.reduce((a, c) => a + c.bytes, 0);
  let done = 0;

  const order = [...want].sort((a, b) => atlas.systems.findIndex((s) => s.id === a.system) - atlas.systems.findIndex((s) => s.id === b.system));
  const queue = order.slice();
  async function worker() {
    while (queue.length) {
      const chunk = queue.shift();
      const gltf = await loader.loadAsync(base + chunk.file);
      gltf.scene.traverse((o) => {
        if (!o.isMesh) return;
        const g = o.geometry;
        const idAttr = g.getAttribute('_id');
        const n = g.getAttribute('position').count;
        const colors = new Float32Array(n * 3);
        const base = sysColor[chunk.system] || new THREE.Color('#bbb');
        const tmp = new THREE.Color();
        for (let v = 0; v < n; v++) {
          const gid = (idAttr ? Math.round(idAttr.getX(v)) : chunk.start);
          const j = (hash(gid) - 0.5) * 0.16;
          tmp.copy(base).offsetHSL(0, 0, j);
          colors[v * 3] = tmp.r; colors[v * 3 + 1] = tmp.g; colors[v * 3 + 2] = tmp.b;
          let list = meshVerts.get(gid);
          if (!list) meshVerts.set(gid, (list = []));
          let entry = list[list.length - 1];
          if (!entry || entry.mesh !== o) list.push((entry = { mesh: o, idx: [] }));
          entry.idx.push(v);
        }
        g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        g.userData.baseColors = colors.slice();
        o.material = new THREE.MeshStandardMaterial({
          vertexColors: true, roughness: chunk.system === 'skeletal' ? 0.75 : 0.55, metalness: 0,
          transparent: chunk.system === 'regions', opacity: chunk.system === 'regions' ? 0.35 : 1,
          depthWrite: chunk.system !== 'regions', side: THREE.DoubleSide,
        });
        o.userData.chunk = chunk;
        meshes.push(o);
      });
      gltf.scene.userData.chunkId = chunk.id;
      if (/fasciae/.test(chunk.id)) { gltf.scene.visible = false; fasciae.push(gltf.scene); }
      groups[chunk.system].add(gltf.scene);
      done += chunk.bytes;
      onProgress?.(done / total, chunk);
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);

  // structure of a ray hit
  function structureAt(hit) {
    if (!hit) return null;
    const ids = hit.object.geometry.getAttribute('_id');
    const chunk = hit.object.userData.chunk;
    const gid = (ids ? Math.round(ids.getX(hit.face.a)) : chunk.start);
    return meshOwner.get(gid) || null;
  }

  // paint a structure (array of global mesh ids) with a colour; null restores base colours
  const painted = new Map();
  function paint(structure, color) {
    if (!structure?.m) return;
    for (const gid of structure.m) for (const { mesh, idx } of meshVerts.get(gid) || []) {
      const attr = mesh.geometry.getAttribute('color');
      const base = mesh.geometry.userData.baseColors;
      for (const v of idx) {
        if (color) { attr.array[v * 3] = color.r; attr.array[v * 3 + 1] = color.g; attr.array[v * 3 + 2] = color.b; }
        else { attr.array[v * 3] = base[v * 3]; attr.array[v * 3 + 1] = base[v * 3 + 1]; attr.array[v * 3 + 2] = base[v * 3 + 2]; }
      }
      attr.needsUpdate = true;
    }
    if (color) painted.set(structure.id, structure); else painted.delete(structure.id);
  }
  function clearPaint() { for (const s of [...painted.values()]) paint(s, null); }

  // world-space centre and size of a structure
  function bounds(structure) {
    const box = new THREE.Box3(); const p = new THREE.Vector3();
    for (const gid of structure.m || []) for (const { mesh, idx } of meshVerts.get(gid) || []) {
      mesh.updateWorldMatrix(true, false);
      const pos = mesh.geometry.getAttribute('position');
      const step = Math.max(1, Math.floor(idx.length / 400));
      for (let i = 0; i < idx.length; i += step) box.expandByPoint(p.fromBufferAttribute(pos, idx[i]).applyMatrix4(mesh.matrixWorld));
    }
    return box;
  }

  // structures that belong to a group (all descendants)
  const kids = new Map();
  for (const s of atlas.structures) if (s.p) { if (!kids.has(s.p)) kids.set(s.p, []); kids.get(s.p).push(s); }
  function leaves(id) {
    const out = []; const stack = [id];
    while (stack.length) { const c = stack.pop(); const s = byId.get(c); if (s?.k === 's') out.push(s); for (const k of kids.get(c) || []) stack.push(k.id); }
    return out;
  }
  function path(s) { const out = []; let c = s && byId.get(s.p); while (c && c.k !== 'x') { out.unshift(c); c = byId.get(c.p); } return out; }

  // hide individual structures by dropping their triangles from the index buffers
  const hidden = new Set();
  function applyHidden() {
    for (const mesh of meshes) {
      const g = mesh.geometry;
      if (!g.userData.fullIndex) g.userData.fullIndex = g.index.array.slice();
      const full = g.userData.fullIndex;
      const ids = g.getAttribute('_id');
      const start = mesh.userData.chunk.start;
      if (!hidden.size) { g.setIndex(new THREE.BufferAttribute(full, 1)); continue; }
      const out = new (full.constructor)(full.length);
      let k = 0;
      for (let t = 0; t < full.length; t += 3) {
        const s = meshOwner.get(ids ? Math.round(ids.getX(full[t])) : start);
        if (s && hidden.has(s.id)) continue;
        out[k++] = full[t]; out[k++] = full[t + 1]; out[k++] = full[t + 2];
      }
      g.setIndex(new THREE.BufferAttribute(out.slice(0, k), 1));
    }
  }
  function hide(list) { for (const s of list) hidden.add(s.id); applyHidden(); }
  function showAll() { hidden.clear(); applyHidden(); }
  function isolate(list) {
    const keep = new Set(list.map((s) => s.id));
    hidden.clear();
    for (const s of atlas.structures) if (s.k === 's' && !keep.has(s.id)) hidden.add(s.id);
    applyHidden();
  }

  // world-space copy of one structure's triangles (for a solid highlight drawn over a ghosted body)
  function extract(structure) {
    const want = new Set(structure.m || []);
    const pos = []; const nor = [];
    const v = new THREE.Vector3(); const nm = new THREE.Matrix3();
    for (const mesh of meshes) {
      const chunk = mesh.userData.chunk;
      if (!(structure.m || []).some((g) => g >= chunk.start && g < chunk.start + chunk.count)) continue;
      mesh.updateWorldMatrix(true, false);
      nm.getNormalMatrix(mesh.matrixWorld);
      const g = mesh.geometry; const idx = g.userData.fullIndex || g.index.array;
      const ids = g.getAttribute('_id'); const P = g.getAttribute('position'); const N = g.getAttribute('normal');
      for (let t = 0; t < idx.length; t += 3) {
        if (!want.has(ids ? Math.round(ids.getX(idx[t])) : chunk.start)) continue;
        for (let k = 0; k < 3; k++) {
          v.fromBufferAttribute(P, idx[t + k]).applyMatrix4(mesh.matrixWorld); pos.push(v.x, v.y, v.z);
          if (N) { v.fromBufferAttribute(N, idx[t + k]).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); }
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    if (nor.length) geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); else geo.computeVertexNormals();
    return geo;
  }
  // ghost: every model surface becomes faint glass
  function ghost(on) {
    for (const mesh of meshes) {
      const m = mesh.material; const sys = mesh.userData.chunk.system;
      if (on) { m.transparent = true; m.opacity = sys === 'regions' ? 0.06 : 0.13; m.depthWrite = false; }
      else { m.transparent = sys === 'regions'; m.opacity = sys === 'regions' ? 0.35 : 1; m.depthWrite = sys !== 'regions'; }
      m.needsUpdate = true;
    }
  }

  return { fasciae, extract, ghost, atlas, byId, groups, meshes, root, structureAt, paint, clearPaint, bounds, leaves, path, childCount, sysColor, hide, showAll, isolate, hidden };
}

export const sideLabel = (s) => (s?.side === 'l' ? 'Left' : s?.side === 'r' ? 'Right' : '');
export const displayName = (s) => {
  if (!s) return '';
  const side = sideLabel(s);
  return side ? `${s.n} (${side.toLowerCase()})` : s.n;
};
