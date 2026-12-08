import { readFileSync, readdirSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { deflateSync } from "node:zlib";
import ts from "typescript";
import geometry from "../atlas/geometry.js";
import organModel from "../anatomy/model.js";

function readContent(filename) {
  // These curriculum modules export data and only import types.
  const code = ts.transpileModule(readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  runInNewContext(code, { exports }, { filename });
  return exports;
}

const normalize = name => name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// A transparent, 8-bit RGBA PNG from the atlas's CPU rasterizer. Each scanline
// uses the PNG Sub filter so a largely empty background compresses well.
const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let bit = 0; bit < 8; bit++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});

function pngChunk(name, payload) {
  const chunk = Buffer.alloc(payload.length + 12);
  chunk.writeUInt32BE(payload.length, 0);
  chunk.write(name, 4, 4, "ascii");
  payload.copy(chunk, 8);
  let crc = 0xffffffff;
  for (const byte of chunk.subarray(4, -4)) crc = crcTable[(crc ^ byte) & 255] ^ (crc >>> 8);
  chunk.writeUInt32BE((crc ^ 0xffffffff) >>> 0, chunk.length - 4);
  return chunk;
}

function writeFrame(filename, pixels, width, height) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  const stride = width * 4;
  const scanlines = Buffer.alloc((stride + 1) * height);
  for (let row = 0; row < height; row++) {
    const offset = row * (stride + 1);
    scanlines[offset] = 1;
    for (let x = 0; x < stride; x++) {
      const i = row * stride + x;
      scanlines[offset + 1 + x] = pixels[i] - (x < 4 ? 0 : pixels[i - 4]);
    }
  }
  writeFileSync(filename, Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"), pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(scanlines)), pngChunk("IEND", Buffer.alloc(0)),
  ]));
}

// Supersample the source triangles. Resolve coverage in premultiplied alpha
// so fine vessels keep their colour around the transparent silhouette.
function renderPlate(parts, width, height, yaw, pitch) {
  const w = width * 2, h = height * 2;
  const camera = geometry.frame(parts, w, h, yaw, pitch, 1, 0, 0, .88);
  const { rgba, touched } = geometry.raster(parts, w, h, camera);
  if (!touched) throw Error("Anatomical plate contains no visible triangles");
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dst = (y * width + x) * 4;
      const a = (2 * y * w + 2 * x) * 4, b = a + 4, c = a + w * 4, d = c + 4;
      const alpha = rgba[a+3] + rgba[b+3] + rgba[c+3] + rgba[d+3];
      if (!alpha) continue;
      pixels[dst+3] = Math.round(alpha / 4);
      // Transparent samples are black in the rasterizer, opaque samples have alpha 255.
      for (let k = 0; k < 3; k++) {
        pixels[dst+k] = Math.round((rgba[a+k]+rgba[b+k]+rgba[c+k]+rgba[d+k])*255/alpha);
      }
    }
  }
  return pixels;
}

export function renderOrganCards(root, records) {
  for (const entry of records) {
    const { id, sex, name, pose } = entry;
    const source = join(root, "anatomy", sex, id + ".glb");
    const model = organModel.read(readFileSync(source));
    if (model.doc.extras.reference !== sex || model.doc.extras.organ !== name) {
      throw Error("Reference mismatch in " + source);
    }
    const parts = organModel.surfaces(model);
    if (parts.length !== entry.surfaces) throw Error("Incomplete organ model: " + source);
    const width = 1024, height = 630;
    const pixels = renderPlate(parts, width, height, ...pose);
    const folder = join(root, "public/reference/organs", sex);
    mkdirSync(folder, { recursive: true });
    writeFrame(join(folder, id + ".png"), pixels, width, height);
  }
}

export function renderPhases(root, bodies) {
  const folder = join(root, "src/lib/anatomy/systems");
  const structures = new Map();
  for (const filename of readdirSync(folder).filter(name => name.endsWith(".ts") && name !== "index.ts")) {
    const system = Object.values(readContent(join(folder, filename)))[0];
    for (const entry of system.entries) structures.set(entry.id, entry);
  }
  const contexts = JSON.parse(readFileSync(join(root, "src/lib/content/phase-context.json"), "utf8"));
  const { PHYSIOLOGY_MODULES } = readContent(join(root, "src/lib/content/physiology.ts"));
  const cache = new Map();
  function organ(sex, id) {
    const filename = join(root, "anatomy", sex, id + ".glb");
    if (!cache.has(filename)) cache.set(filename, organModel.surfaces(organModel.read(readFileSync(filename))));
    return cache.get(filename);
  }
  let count = 0;
  for (const module of PHYSIOLOGY_MODULES) {
    const sex = module.id === "menstrual-cycle" ? "female" : "male";
    const out = join(root, "public/reference/phases", module.id);
    mkdirSync(out, { recursive: true });
    for (const step of module.steps) {
      const scene = new Map();
      for (const id of step.highlights) {
        const entry = structures.get(id);
        if (!entry) throw Error("Unknown simulation structure " + id);
        const files = entry.organs?.[sex] ?? [];
        const names = new Set((entry.meshNodes?.[sex] ?? []).map(normalize));
        let parts = files.length ? files.flatMap(file => organ(sex, file)) : bodies[sex].filter(p => names.has(normalize(p.name)));
        if (!parts.length && contexts[id]) parts = organ(sex, contexts[id].organ);
        if (!parts.length) throw Error("No rendered anatomy for " + id + " in " + module.id);
        for (const part of parts) scene.set(part.id, part);
      }
      const parts = [...scene.values()];
      const width = 1600, height = 1100;
      const pixels = renderPlate(parts, width, height, -.22, .09);
      writeFrame(join(out, step.id + ".png"), pixels, width, height);
      count++;
    }
  }
  return count;
}
