import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { gunzipSync } from "node:zlib";
import geometry from "../atlas/geometry.js";

const runtimeFiles = [
  "app.js", "activities.html", "courses.js", "curriculum.js", "division.html", "entry.js",
  "female-reference.webp", "geometry.js", "lessons.js", "library.css", "library.js",
  "male-reference.webp", "orbit.js", "physiology-data.js", "physiology.html", "renderer.js", "style.css",
];

function hostedLinks(html) {
  return html.replace("</head>", '<script defer src="/study-time.js"></script></head>')
    .replaceAll("anatomy/index.html", "/anatomy/index.html")
    .replace('<nav class="rooms" aria-label="Main navigation">', '<nav class="rooms" aria-label="Main navigation"><a href="/dashboard">Dashboard</a>');
}

export function stageReferences(root) {
  const reference = join(root, "public", "reference");
  const atlas = join(reference, "atlas");
  mkdirSync(atlas, { recursive: true });
  for (const name of runtimeFiles) {
    const filename = join(root, "atlas", name);
    if (name === "app.js" || name === "entry.js") {
      writeFileSync(join(atlas, name), hostedLinks(readFileSync(filename, "utf8")));
    } else {
      copyFileSync(filename, join(atlas, name));
    }
  }
  writeFileSync(join(reference, "index.html"), hostedLinks(readFileSync(join(root, "index.html"), "utf8")));

  // Preserve the downloadable offline edition. The web edition opens its sprite sheets
  // and compressed geometry independently, so choosing one body never downloads both.
  let html = readFileSync(join(root, "MedRig-Atlas.html"), "utf8");
  const bodies = {};
  for (const sex of ["female", "male"]) {
    const folder = join(reference, sex);
    mkdirSync(folder, { recursive: true });
    const indexMatch = html.match(new RegExp('<script type="application/json" id="index-' + sex + '">([^<]+)</script>'));
    if (!indexMatch) throw Error("Missing body mesh index for " + sex);
    const rows = JSON.parse(indexMatch[1]);
    const buffers = [];
    html = html.replace(new RegExp('<script type="text/plain" class="packed-' + sex + '">([^<]+)</script>', "g"), (_, encoded) => {
      const name = "geometry-" + buffers.length + ".bin";
      const compressed = Buffer.from(encoded, "base64");
      const raw = gunzipSync(compressed);
      buffers.push(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
      writeFileSync(join(folder, name), compressed);
      return '<script type="text/plain" class="packed-' + sex + '" data-src="' + sex + '/' + name + '"></script>';
    });
    let sheets = 0;
    html = html.replace(new RegExp('(<script type="application/json" id="art-' + sex + '">)([^<]+)</script>'), (_, tag, json) => {
      const art = JSON.parse(json);
      const urls = art.sheets.map((sheet, i) => {
        if (!sheet.startsWith("data:image/webp;base64,")) throw Error("Invalid body gallery sheet");
        const name = "surfaces-" + i + ".webp";
        writeFileSync(join(folder, name), Buffer.from(sheet.slice(sheet.indexOf(",") + 1), "base64"));
        return sex + "/" + name;
      });
      sheets = urls.length;
      return tag + JSON.stringify({ poster: "atlas/" + sex + "-reference.webp", sheets: urls }) + "</script>";
    });
    if (sheets !== Math.ceil(rows.length / 64) || !buffers.length) throw Error("Incomplete reference body: " + sex);
    bodies[sex] = geometry.attach(rows, buffers);
  }
  // The offline edition embeds a frozen renderer. Load the current shared
  // runtime for hosted whole-body views, as the hosted organ viewer does.
  for (const [file, marker] of [["geometry.js", "const MRGeometry ="], ["renderer.js", "class MedRigRenderer {"]]) {
    const markerAt = html.indexOf(marker);
    const start = html.lastIndexOf("<script>", markerAt);
    const end = html.indexOf("</script>", markerAt);
    if (markerAt < 0 || start < 0 || end < 0) throw Error("Missing embedded " + file);
    html = html.slice(0, start) + '<script src="atlas/' + file + '"></script>' + html.slice(end + 9);
  }
  const finalScript = html.lastIndexOf("<script>");
  if (finalScript < 0 || !html.slice(finalScript).includes("function openModel(sex)")) throw Error("Atlas player not found");
  html = html.slice(0, finalScript) + '<script src="atlas/app.js"></script>' + html.slice(html.indexOf("</script>", finalScript) + 9);
  // The committed offline bundle predates the browser-only player.
  html = html.replace(/<button id="save-render"[^>]*>[^<]*<\/button>/, "");
  writeFileSync(join(reference, "MedRig-Atlas.html"), hostedLinks(html));

  const hostedOrgan = join(root, "public", "anatomy", "index.html");
  const organ = readFileSync(hostedOrgan, "utf8")
    .replace("</head>", '<script defer src="/study-time.js"></script></head>')
    .replaceAll('src="../atlas/', 'src="../reference/atlas/')
    .replace('href="../MedRig-Atlas.html"', 'href="../reference/MedRig-Atlas.html"')
    .replace('href="../index.html"', 'href="../reference/index.html"')
    .replace('<a href="?" aria-current="page">', '<a href="/dashboard">Dashboard</a><a href="?" aria-current="page">');
  writeFileSync(hostedOrgan, organ);

  const curriculum = ["courses.js", "physiology-data.js", "curriculum.js"]
    .map(name => readFileSync(join(atlas, name), "utf8")).join("\n");
  const lessons = runInNewContext(curriculum + "\nMedRigLessons.map(({id, title, course, section, atlasTopic}) => ({id, title, course, section, atlasTopic}))");
  return { bodies, lessons };
}
