const fs=require('node:fs');
const path=require('node:path');
const scratch=process.argv[2];
if(!scratch)throw Error('Supply the directory produced by prepare.cjs');
const root=path.resolve(__dirname,'..');
const read=(dir,name)=>fs.readFileSync(path.join(dir,name),'utf8');
const source=read(root,'Your-MedRig-Atlas.html');
const diagrams=source.slice(source.indexOf('<section id="atlas">'),source.indexOf('<article style="margin:20px 0">'));
const shim='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font:15px/1.45 Arial;color:#173d37;background:#f4f4ec}h2{font:27px Georgia;margin:0}button,select{padding:5px 7px;font:inherit;color:inherit}#atlas{margin:0!important}</style>'+diagrams+'</html>';
const assets=Object.fromEntries(['female','male'].map(sex=>[sex,read(scratch,sex+'-gallery.json')]));
for (const [sex, gallery] of Object.entries(assets)) {
  const poster = JSON.parse(gallery).poster.split(',')[1];
  fs.writeFileSync(path.join(__dirname,sex+'-reference.webp'),Buffer.from(poster,'base64'));
}
const pakoPath=path.dirname(require.resolve('pako/package.json'));
const pako=read(pakoPath,'dist/pako_inflate.min.js')+'\n/*\n'+read(pakoPath,'LICENSE').replace(/\*\//g,'* /')+'\n*/';
const esc=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const slots={
  COURSES:read(__dirname,'courses.js'),
  STYLE:read(__dirname,'style.css'),FIRST_POSTER:JSON.parse(assets.female).poster,
  CORE_LESSONS:read(scratch,'lessons.json'),SCHEMATIC:esc(shim),INFLATE:pako,
  ASSETS:['female','male'].map(sex=>read(scratch,sex+'-payload.html')+'\n<script type="application/json" id="art-'+sex+'">'+assets[sex]+'</script>').join('\n'),
  GEOMETRY:read(__dirname,'geometry.js'),RENDERER:read(__dirname,'renderer.js'),LESSONS:read(__dirname,'lessons.js'),APP:read(__dirname,'app.js')
};
const html=read(__dirname,'layout.html').replace(/@@([A-Z_]+)@@/g,(_,slot)=>slots[slot]);
fs.writeFileSync(path.join(root,'MedRig-Atlas.html'),html);
console.log('Anatomy atlas',Buffer.byteLength(html),'bytes');
