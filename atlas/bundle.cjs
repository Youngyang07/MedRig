const fs=require('node:fs');
const path=require('node:path');
const scratch=process.argv[2];
if(!scratch)throw Error('Supply the directory produced by prepare.cjs');
const root=path.resolve(__dirname,'..');
const read=(dir,name)=>fs.readFileSync(path.join(dir,name),'utf8');
const source=read(path.join(root,'public','classic'),'Your-MedRig-Atlas.html');
const diagrams=source.slice(source.indexOf('<section id="atlas">'),source.indexOf('<article style="margin:20px 0">'));
const shim='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font:15px/1.45 Arial;color:#173d37;background:#f4f4ec}h2{font:27px Georgia;margin:0}button,select{padding:5px 7px;font:inherit;color:inherit}#atlas{margin:0!important}</style>'+diagrams+'</html>';
const assets=Object.fromEntries(['female','male'].map(sex=>[sex,read(scratch,sex+'-gallery.json')]));
const pakoPath=path.dirname(require.resolve('pako/package.json'));
const pako=read(pakoPath,'dist/pako_inflate.min.js')+'\n/*\n'+read(pakoPath,'LICENSE').replace(/\*\//g,'* /')+'\n*/';
const esc=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const slots={
  CURRICULUM:read(__dirname,'curriculum.js'),
  ACTIVITIES:read(__dirname,'activities.html').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;'),
  PHYSIOLOGY:read(__dirname,'physiology.html').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;'),
  DIVISION:read(__dirname,'division.html').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;'),
  STYLE:read(__dirname,'style.css'),FIRST_POSTER:JSON.parse(assets.female).poster,
  CORE_LESSONS:read(scratch,'lessons.json'),SCHEMATIC:esc(shim),INFLATE:pako,
  ASSETS:['female','male'].map(sex=>read(scratch,sex+'-payload.html')+'\n<script type="application/json" id="art-'+sex+'">'+assets[sex]+'</script>').join('\n'),
  GEOMETRY:read(__dirname,'geometry.js'),RENDERER:read(__dirname,'renderer.js'),LESSONS:read(__dirname,'lessons.js'),APP:read(__dirname,'app.js')
};
const html=read(__dirname,'layout.html').replace(/@@([A-Z_]+)@@/g,(_,slot)=>slots[slot]);
fs.writeFileSync(path.join(root,'public','MedRig-Study-Room.html'),html);
console.log('Shared room',Buffer.byteLength(html),'bytes');
