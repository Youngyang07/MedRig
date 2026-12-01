// node anatomy/build.cjs [directory for the single-file offline edition]
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const sharp = require('sharp');
const G = require('../atlas/geometry.js');
const Model = require('./model.js');
const membership = require('./membership.json');
const root = path.resolve(__dirname, '..');
const offlineDir = process.argv[2];
const sexes = ['female', 'male'];
const title = word => word[0].toUpperCase() + word.slice(1);
const license = 'https://creativecommons.org/licenses/by/4.0/';
const catalog = [];
const inline = [];

// Distinguish adjacent structures in the study model. Colors are illustrative.
function tint(name, system) {
  const n = name.toLowerCase();
  if (system === 'arterial' || system === 'venous') return null;
  if (/^(?:left|right) (?:cardiac atrium|ventricle)$|wall of .*atrium|cavity of .*atrium|cavity of .*ventricle/.test(n)) {
    return /right/.test(n) ? [158, 116, 146] : [190, 97, 94];
  }
  if (/aortic valve|pulmonary valve|mitral valve|tricuspid valve/.test(n)) return [230, 185, 152];
  if (/^renal pyramid/.test(n)) return [173, 92, 86];
  if (/^renal papilla/.test(n)) return [215, 153, 122];
  if (/calyx|renal pelvis/.test(n)) return [229, 192, 147];
  if (/cortex of kidney|kidney capsule/.test(n)) return [170, 108, 110];
  if (system === 'sensory') {
    if (/sclera|cornea|conjunctiva/.test(n)) return [215, 217, 200];
    if (/iris/.test(n)) return [106, 165, 155];
    if (/lens|humor|vitreous/.test(n)) return [163, 192, 194];
    if (/retina|fovea|macula/.test(n)) return [207, 148, 114];
  }
  if (/white matter|corpus callosum/.test(n)) return [224, 204, 165];
  if (/brain|nervous/.test(system) && /gyrus|cortex|lobule|operculum/.test(n)) return [200, 154, 131];
  if (system === 'respiratory' && /bronch|trachea/.test(n) && !/segment$/.test(n)) return [197, 177, 146];
  return null;
}

function organGlb(source, nodesById, entry, sex) {
  const {doc: body, binary} = source, info = entry[sex];
  const doc = {
    asset: {...body.asset, generator: 'MedRig Anatomy'}, scene: 0,
    scenes: [{name: entry.name + ' · ' + title(sex), nodes: []}],
    nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [{byteLength: 0}],
    extras: {reference: sex, organ: entry.name, system: entry.system, units: 'metres', concepts: info.concepts,
      coverage: info.coverage || '', source: membership.source, license}
  };
  const chunks = [], materials = new Map();
  let size = 0;
  function accessor(index) {
    const a = body.accessors[index], v = body.bufferViews[a.bufferView], off = v.byteOffset || 0;
    const bytes = binary.subarray(off, off + v.byteLength);
    const id = doc.bufferViews.push({...v, byteOffset: size}) - 1;
    chunks.push(bytes); size += bytes.length;
    if (size % 4) {const padding = 4 - size % 4; chunks.push(Buffer.alloc(padding)); size += padding;}
    return doc.accessors.push({...a, bufferView: id}) - 1;
  }
  for (const id of info.meshes) {
    const node = nodesById.get(id);
    if (!node) throw Error('Missing ' + sex + ' surface ' + id + ' in ' + entry.name);
    const original = body.meshes[node.mesh], p = original.primitives[0];
    const rgb = tint(node.name, node.extras.sourceGroup);
    const key = p.material + '/' + (rgb || []).join(',');
    if (!materials.has(key)) {
      const mat = structuredClone(body.materials[p.material]);
      if (rgb) mat.pbrMetallicRoughness.baseColorFactor = [...rgb.map(c => {
        const s = c / 255; return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
      }), 1];
      materials.set(key, doc.materials.push(mat) - 1);
    }
    const mesh = doc.meshes.push({name: original.name, primitives: [{attributes: {
      POSITION: accessor(p.attributes.POSITION), NORMAL: accessor(p.attributes.NORMAL)},
      indices: accessor(p.indices), material: materials.get(key)}]}) - 1;
    doc.scenes[0].nodes.push(doc.nodes.push({...node, mesh}) - 1);
  }
  doc.buffers[0].byteLength = size;
  const json = Buffer.from(JSON.stringify(doc)), jsonSize = Math.ceil(json.length / 4) * 4;
  const head = Buffer.alloc(20), binHead = Buffer.alloc(8);
  head.write('glTF'); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + jsonSize + size, 8);
  head.writeUInt32LE(jsonSize, 12); head.write('JSON', 16);
  binHead.writeUInt32LE(size); binHead.write('BIN\0', 4);
  return Buffer.concat([head, json, Buffer.alloc(jsonSize - json.length, 32), binHead, ...chunks]);
}

function pose(entry) {
  if (entry.id === 'skin' || entry.id === 'spinal-cord') return [0, 0];
  if (entry.id === 'placenta' || entry.id === 'omentum') return [-.25, .42];
  return [-.40, .12];
}

async function buildReference(sex) {
  const file = path.join(root, 'MedRig-' + title(sex) + '.glb');
  const source = Model.read(fs.readFileSync(file));
  const nodes = new Map(source.doc.nodes.filter(n => n.mesh !== undefined).map(n => [n.extras.meshId, n]));
  const dir = path.join(__dirname, sex);
  fs.mkdirSync(dir, {recursive: true});
  for (const entry of membership.organs.filter(e => e[sex])) {
    const stem = sex + '/' + entry.id;
    const bytes = organGlb(source, nodes, entry, sex);
    const parts = Model.surfaces(Model.read(bytes));
    if (!parts.length || new Set(parts.map(p => p.id)).size !== parts.length) throw Error('Invalid model ' + stem);
    const angle = pose(entry), size = 1920;
    const img = G.raster(parts, size, size, G.frame(parts, size, size, ...angle, 1, 0, 0, .91));
    if (img.touched < 100) throw Error('Blank render for ' + stem);
    const raw = sharp(Buffer.from(img.rgba.buffer), {raw: {width: size, height: size, channels: 4}});
    const prefix = path.join(__dirname, stem);
    fs.writeFileSync(prefix + '.glb', bytes);
    await raw.clone().withMetadata({exif: {IFD0: {ImageDescription: entry.name + ' · ' + title(sex) + ' reference',
      Artist: 'MedRig', Copyright: source.doc.asset.copyright + ' ' + license}}}).png({compressionLevel: 8}).toFile(prefix + '.png');
    const thumb = await raw.clone().resize(236, 236).webp({quality: 88, alphaQuality: 96}).toBuffer();
    const c = {id: entry.id, name: entry.name, system: entry.system, sex, pose: angle,
      surfaces: parts.length, triangles: parts.reduce((n, p) => n + p.faces.length / 3, 0),
      coverage: entry[sex].coverage || '', thumbnail: 'data:image/webp;base64,' + thumb.toString('base64')};
    catalog.push(c);
    if (offlineDir) inline.push('<script type="text/plain" id="mesh-' + sex + '-' + entry.id + '">' +
      zlib.gzipSync(bytes, {level: 6}).toString('base64') + '</script>');
  }
  console.log(title(sex), catalog.filter(e => e.sex === sex).length, 'organ models and 1920 px PNG renders.');
}

async function main() {
  for (const sex of sexes) await buildReference(sex);
  const js = 'const MedRigOrgans = ' + JSON.stringify(catalog) + ';\n';
  fs.writeFileSync(path.join(__dirname, 'catalog.js'), js);
  if (!offlineDir) return;
  fs.mkdirSync(offlineDir, {recursive: true});
  const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
  let html = read('index.html').replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read('style.css') + '</style>');
  html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => '<script>' + read(src) + '</script>');
  const pako = path.dirname(require.resolve('pako/package.json'));
  const inflate = fs.readFileSync(path.join(pako, 'dist/pako_inflate.min.js'), 'utf8');
  const notice = fs.readFileSync(path.join(pako, 'LICENSE'), 'utf8').replaceAll('*/', '* /');
  html = html.replace('<!-- offline-assets -->', () => inline.join('\n') + '\n<script>' + inflate + '\n/*' + notice + '*/</script>');
  fs.writeFileSync(path.join(offlineDir, 'MedRig-Organs.html'), html);
}
main().catch(e => {console.error(e); process.exitCode = 1;});
