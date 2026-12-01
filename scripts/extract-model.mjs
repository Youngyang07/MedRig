import { NodeIO } from '@gltf-transform/core';
import { prune, dedup, weld, resample } from '@gltf-transform/functions';
import { EXTMeshoptCompression } from '@gltf-transform/extensions';
import { MeshoptEncoder } from 'meshoptimizer';
import fs from 'node:fs';

const SRC = process.argv[2];
const OUT = process.argv[3];
const KEEP = JSON.parse(fs.readFileSync(process.argv[4], 'utf8')); // array of node names

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(SRC);
const root = doc.getRoot();

const wanted = new Set(KEEP);
const all = root.listNodes();

// Direct hits, then everything beneath them (an organ is usually a group).
const keep = new Set();
const addSubtree = (n) => { if (keep.has(n)) return; keep.add(n); n.listChildren().forEach(addSubtree); };
for (const n of all) if (wanted.has(n.getName())) addSubtree(n);

// Keep ancestors too, so world transforms survive the trim.
const parentOf = new Map();
for (const n of all) for (const c of n.listChildren()) parentOf.set(c, n);
for (const n of [...keep]) { let p = parentOf.get(n); while (p) { keep.add(p); p = parentOf.get(p); } }

const matched = [...wanted].filter((w) => all.some((n) => n.getName() === w));
const missing = [...wanted].filter((w) => !matched.includes(w));

// Detach everything else.
let removed = 0;
for (const n of all) {
  if (keep.has(n)) continue;
  const p = parentOf.get(n);
  if (p) p.removeChild(n);
  for (const s of root.listScenes()) s.removeChild(n);
  n.dispose();
  removed++;
}

await doc.transform(
  weld(),
  dedup(),
  resample(),
  prune({ keepAttributes: false, keepLeaves: false }),
);

// Meshopt rather than Draco: decodes far faster on a phone, which is the
// device this is actually for, and compresses geometry-only models well.
doc.createExtension(EXTMeshoptCompression)
  .setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });

await io.write(OUT, doc);

const kept = root.listNodes().filter((n) => n.getMesh());
console.log(JSON.stringify({
  requested: wanted.size, matched: matched.length, missing,
  nodesRemoved: removed, meshNodesKept: kept.length,
  srcMB: +(fs.statSync(SRC).size / 1048576).toFixed(1),
  outMB: +(fs.statSync(OUT).size / 1048576).toFixed(2),
}, null, 1));
