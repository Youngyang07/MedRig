const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

// Load the same curriculum used by the app, including its path aliases.
const sources = path.join(__dirname, "../src");
const cache = new Map();
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const stem = path.join(sources, name.replace(/^@\//, ""));
  if (stem.endsWith(".json")) return JSON.parse(fs.readFileSync(stem, "utf8"));
  const filename = fs.existsSync(stem + ".ts") ? stem + ".ts" : path.join(stem, "index.ts");
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  const exports = {};
  cache.set(name, exports);
  vm.runInNewContext(compiled.outputText, { exports, require: load, URLSearchParams }, { filename });
  return exports;
}
const { REVISION_CATALOGUE: catalogue } = load("@/lib/revision-catalogue");
const { CURRICULUM_DESIGN: curriculum } = load("@/lib/curriculum-design");
const { ALL_ENTRIES, ALL_TOPICS } = load("@/lib/content");
const { PHYSIOLOGY_MODULES } = load("@/lib/content/physiology");

test("every curriculum module, named syllabus topic, topic reader, lesson and physiology simulation has a revision map", () => {
  const modules = Object.values(curriculum).flat().flatMap(year => year.modules);
  assert.equal(catalogue.filter(r => r.level === "module").length, modules.length + PHYSIOLOGY_MODULES.length);
  assert.equal(catalogue.filter(r => r.level === "topic").length, ALL_TOPICS.length + modules.flatMap(m => m.subtopics).length);
  assert.equal(catalogue.filter(r => r.level === "lesson").length, ALL_ENTRIES.length);
});

test("each syllabus topic opens with teaching content and every branch links to an existing map", () => {
  const keys = new Set(catalogue.map(row => [row.course, row.level, row.id].join(":")));
  assert.equal(keys.size, catalogue.length);
  for (const item of catalogue.filter(item => !item.entry)) {
    const branches = item.branches();
    assert.ok(branches[0]?.text[0]?.trim(), item.name);
    if (item.level === "topic" && item.id.includes("/")) assert.equal(branches[0].title.toLowerCase(), item.name.toLowerCase());
    for (const branch of branches) {
      for (const link of branch.links ?? []) {
        const params = new URLSearchParams(link.href.split("#")[1]);
        assert.ok(keys.has(["course", "level", "item"].map(key => params.get(key)).join(":")), link.href);
      }
    }
  }
});
