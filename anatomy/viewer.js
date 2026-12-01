(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const entries = MedRigOrgans, offline = !!document.getElementById('mesh-female-heart');
  const count = n => n.toLocaleString('en-US');
  const title = s => s[0].toUpperCase() + s.slice(1);
  const poses = {anterior: [0, 0], posterior: [Math.PI, 0], left: [-Math.PI / 2, 0], right: [Math.PI / 2, 0]};
  const aliases = {oesophagus: 'esophagus food pipe', caecum: 'cecum', appendix: 'vermiform',
    testis: 'testes testicle', 'uterine-tube': 'fallopian oviduct', 'ductus-deferens': 'vas deferens',
    eye: 'ocular eyeball', kidney: 'renal', lung: 'pulmonary bronchial', heart: 'cardiac coronary',
    breast: 'mammary', 'adrenal-gland': 'suprarenal', 'pituitary-gland': 'hypophysis'};
  let sex, current, parts = [], renderer, ready = false, version = 0, aborter, blobUrl, frameId;
  let activeFile = '';

  function catalog() {
    const query = $('search').value.trim().toLowerCase();
    const system = $('system').value;
    const matches = e => {
      if (system && e.system !== system) return false;
      const synonyms = Object.entries(aliases).filter(([id]) => e.id === id || e.id.endsWith('-' + id)).map(([, words]) => words).join(' ');
      const terms = query.split(/\s+/).filter(Boolean);
      const text = (e.name + ' ' + e.system + ' ' + synonyms).toLowerCase();
      return terms.every(word => text.includes(word) || (word.length > 3 && word.endsWith('s') && text.includes(word.slice(0, -1))));
    };
    const list = entries.filter(e => e.sex === sex && matches(e)).sort((a, b) => a.name.localeCompare(b.name));
    $('items').replaceChildren(...list.map(e => {
      const button = document.createElement('button');button.className = 'organ-item';button.type = 'button';
      if (e === current) button.setAttribute('aria-current', 'true');
      const img = new Image();img.alt = '';img.width = 46;img.height = 43;img.src = e.thumbnail;
      const copy = document.createElement('span'), name = document.createElement('strong'), sys = document.createElement('small');
      name.textContent = e.name;sys.textContent = e.system;copy.append(name, sys);button.append(img, copy);
      button.onclick = () => {
        select(e);
        if (matchMedia('(max-width:730px)').matches) $('model-title').focus();
      };
      return button;
    }));
    $('match-count').textContent = list.length + ' ' + sex + ' model' + (list.length === 1 ? '' : 's');
    $('no-matches').hidden = list.length > 0;
    $('no-matches').textContent = 'No matching models in the ' + sex + ' reference.';
    $('other-reference').replaceChildren();
    if (query && !list.length) {
      const other = entries.filter(e => e.sex !== sex && matches(e));
      for (const e of other) {
        const button = document.createElement('button');button.textContent = 'Open ' + e.name.toLowerCase() + ' · ' + e.sex + ' reference';
        button.onclick = () => select(e);$('other-reference').append(button);
      }
    }
  }

  function schedule(fast = false) {
    if (!ready) return;
    if (frameId) cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(() => {frameId = 0;if (ready) renderer.draw(undefined, undefined, fast);});
  }
  function home() {
    const orientation = $('orientation').value;
    renderer.home(...(poses[orientation] || current.pose));schedule();
  }
  function reset() {$('orientation').value = 'default';home();}
  function isolate(value) {
    if (!ready) return;
    const p = value === '' ? null : parts[Number(value)];
    $('structure').value = p ? String(p.index) : '';
    renderer.scene(p ? [p] : parts);
    $('metrics').textContent = p ? p.name + ' · ' + p.id + ' · ' + count(p.faces.length / 3) + ' triangles' : modelMetrics(current);
    home();
  }
  function modelMetrics(e) {
    return e.surfaces + (e.surfaces === 1 ? ' source surface' : ' source surfaces') + ' · ' + count(e.triangles) + ' triangles';
  }
  function controls(enabled) {
    for (const id of ['structure', 'orientation', 'larger', 'smaller', 'fit', 'save-png']) $(id).disabled = !enabled;
  }
  function showPoster(visible) {
    $('poster').hidden = !visible;
    for (const id of ['gpu', 'software']) $(id).style.visibility = visible ? 'hidden' : '';
  }
  function initRenderer() {
    if (renderer) return;
    renderer = new MedRigRenderer($('gpu'), $('software'));
    const zoom = medRigOrbit($('viewport'), renderer, {ready: () => ready, draw: schedule,
      rotated: () => {$('orientation').value = 'custom';}, fit: reset,
      pick: i => isolate($('structure').value === String(i) ? '' : String(i))});
    $('larger').onclick = () => zoom(1.25);$('smaller').onclick = () => zoom(.8);
  }
  async function unpack(text) {
    const compressed = typeof Uint8Array.fromBase64 === 'function' ? Uint8Array.fromBase64(text) : Uint8Array.from(atob(text), c => c.charCodeAt(0));
    if (typeof DecompressionStream === 'function') {
      try {return new Uint8Array(await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());}
      catch (error) {if (!window.pako) throw error;}
    }
    return window.pako.ungzip(compressed);
  }
  function display(bytes, e, ticket) {
    if (ticket !== version) return;
    const model = MedRigOrganModel.read(bytes);
    if (model.doc.extras.reference !== e.sex || model.doc.extras.organ !== e.name) throw Error('This file belongs to a different organ or reference.');
    if (offline) {
      blobUrl = URL.createObjectURL(new Blob([bytes], {type: 'model/gltf-binary'}));
      $('download-model').href = blobUrl;
    }
    initRenderer();
    parts = MedRigOrganModel.surfaces(model);renderer.load(parts);renderer.scene(parts);
    renderer.home(...e.pose);
    const options = parts.map(p => new Option(p.name + ' · ' + p.id, String(p.index)));
    $('structure').replaceChildren(new Option('Entire model', ''), ...options);
    $('structure').value = '';ready = true;controls(true);$('structure').disabled = parts.length === 1;
    showPoster(false);renderer.draw();
    $('stage-status').textContent = 'Drag to rotate · Scroll or pinch to zoom';
    $('file-help').hidden = true;$('viewport').setAttribute('aria-busy', 'false');
  }
  function select(e, {historyMode = 'push', message = ''} = {}) {
    const ticket = ++version;
    if (aborter) aborter.abort();
    aborter = new AbortController();
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl = null;ready = false;parts = [];
    if (renderer) renderer.scene([]);
    const changed = e.sex !== sex;sex = e.sex;current = e;
    if (changed) {
      const previous = $('system').value, systems = [...new Set(entries.filter(x => x.sex === sex).map(x => x.system))].sort();
      $('system').replaceChildren(new Option('All systems', ''), ...systems.map(s => new Option(s, s)));
      $('system').value = systems.includes(previous) ? previous : '';
    }
    for (const id of ['female', 'male']) $(id).setAttribute('aria-pressed', String(id === sex));
    const bodyLink = $('body-atlas'), bodyUrl = new URL(bodyLink.getAttribute('href'), location.href);
    bodyUrl.searchParams.set('body', sex);bodyLink.href = bodyUrl.href;
    if (historyMode) {
      const url = new URL(location.href);url.searchParams.set('body', sex);url.searchParams.set('organ', e.id);
      if (url.href !== location.href) try {history[historyMode + 'State'](null, '', url);} catch {}
    }
    document.title = e.name + ' · ' + title(sex) + ' · MedRig Anatomy';
    $('model-title').textContent = e.name;$('current-system').textContent = title(sex) + ' · ' + e.system;
    $('coverage').textContent = e.coverage;$('coverage').hidden = !e.coverage;$('metrics').textContent = modelMetrics(e);
    $('notice').textContent = message;$('file-help').hidden = true;$('local-file').value = '';
    $('structure').replaceChildren(new Option('Entire model', ''));$('orientation').value = 'default';controls(false);
    const stem = sex + '/' + e.id;activeFile = 'MedRig-' + sex + '-' + e.id;
    const modelLink = $('download-model'), pngLink = $('download-render');modelLink.download = activeFile + '.glb';pngLink.download = activeFile + '.png';
    if (offline) {modelLink.removeAttribute('href');pngLink.href = '#export-render';}
    else {modelLink.href = stem + '.glb';pngLink.href = stem + '.png';}
    $('poster').alt = e.name + ', ' + sex + ' reference, atlas view';$('poster').src = offline ? e.thumbnail : stem + '.png';
    showPoster(true);$('stage-status').textContent = 'Opening 3D…';$('viewport').setAttribute('aria-busy', 'true');
    catalog();
    const bytes = offline ? unpack($('mesh-' + sex + '-' + e.id).textContent) :
      fetch(stem + '.glb', {signal: aborter.signal}).then(r => {if (!r.ok) throw Error('HTTP ' + r.status);return r.arrayBuffer();}).then(b => new Uint8Array(b));
    bytes.then(data => display(data, e, ticket)).catch(() => {
      if (ticket !== version) return;
      ready = false;controls(false);showPoster(true);$('viewport').setAttribute('aria-busy', 'false');
      $('stage-status').textContent = 'Rendered atlas view';
      $('notice').textContent = 'The interactive model could not open. The rendered view is available.';
      if (location.protocol === 'file:' && !offline) {
        $('file-help').hidden = false;$('file-hint').textContent = 'Choose ' + stem + '.glb from the extracted atlas to enable rotation.';
      }
    });
  }
  function fromAddress(mode) {
    const query = new URLSearchParams(location.search), body = query.get('body') === 'male' ? 'male' : 'female';
    const id = query.get('organ') || 'heart';
    const match = entries.find(e => e.sex === body && e.id === id);
    const fallback = entries.find(e => e.sex === body && e.id === 'heart');
    select(match || fallback, {historyMode: mode, message: match ? '' : 'This organ is unavailable in the ' + body + ' reference. Showing the heart.'});
  }
  for (const body of ['female', 'male']) $(body).onclick = () => {
    if (sex === body) return;
    const match = entries.find(e => e.sex === body && e.id === current.id);
    const prior = current.name;
    if (!match) {$('search').value = '';$('system').value = '';}
    select(match || entries.find(e => e.sex === body && e.id === 'heart'),
      {message: match ? '' : prior + ' is unavailable in the ' + body + ' reference. Showing the heart.'});
  };
  $('search').oninput = catalog;$('system').onchange = catalog;
  $('orientation').onchange = home;$('fit').onclick = reset;$('structure').onchange = () => isolate($('structure').value);
  $('local-file').onchange = async () => {
    const e = current, ticket = version, file = $('local-file').files[0];if (!file) return;
    try {const bytes = new Uint8Array(await file.arrayBuffer());display(bytes, e, ticket);if (ticket === version) $('notice').textContent = '';}
    catch (err) {if (ticket === version) $('notice').textContent = err.message;}
  };
  $('save-png').onclick = async () => {
    if (!ready) return;
    const btn = $('save-png'), ticket = version, p = $('structure').value === '' ? null : parts[Number($('structure').value)];
    btn.disabled = true;
    try {
      await renderer.savePNG(p ? p.name : current.name, 'MedRig Anatomy · ' + title(sex) + ' · ' + $('orientation').selectedOptions[0].text,
        activeFile + (p ? '-' + p.id : '') + '-4K.png');
    } catch (err) {if (ticket === version) $('notice').textContent = err.message;}
    finally {if (ticket === version) btn.disabled = !ready;}
  };
  $('download-render').onclick = async event => {
    if (!offline) return;
    event.preventDefault();if (!ready) return;
    const size = 1920, file = activeFile, e = current;
    const img = MRGeometry.raster(parts, size, size, MRGeometry.frame(parts, size, size, ...e.pose, 1, 0, 0, .91));
    const canvas = document.createElement('canvas');canvas.width = canvas.height = size;
    canvas.getContext('2d').putImageData(new ImageData(img.rgba, size, size), 0, 0);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));if (!blob) return;
    const a = document.createElement('a'), url = URL.createObjectURL(blob);a.href = url;a.download = file + '.png';
    document.body.append(a);a.click();a.remove();setTimeout(() => URL.revokeObjectURL(url), 30000);
  };
  window.addEventListener('popstate', () => fromAddress(false));
  fromAddress('replace');
})();
