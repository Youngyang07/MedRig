const fs=require('node:fs');
const path=require('node:path');
const zlib=require('node:zlib');
const vm=require('node:vm');
const G=require('./geometry.js');
const sharp=require('sharp');
const scratch=process.argv[2];
if(!scratch) throw Error('Supply a build directory');
const root=path.resolve(__dirname,'..');

function writeGlb(parts, sex) {
  const title=sex==='female'?'Female':'Male';
  const credit='BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Human Atlas adaptations.';
  const femaleCredit=' HuBMAP Human Reference Atlas, Kristen Browne and Heidi Schlehlein, from the NLM Visible Human Project. Supplementary female lower-limb geometry by Andreassen et al. (2023). CC BY 4.0.';
  const gltf={asset:{version:'2.0',generator:'MedRig',copyright:credit+(sex==='female'?femaleCredit:'')},
    scene:0,scenes:[{name:title+' reference body',nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[{byteLength:0}],
    extras:{reference:sex,units:'metres',source:'https://github.com/slorksmo/Human-Atlas/blob/main/public/ATTRIBUTION.md',license:'https://creativecommons.org/licenses/by/4.0/'}};
  const chunks=[], groups=new Map(), materialCache=new Map();
  let length=0;
  function accessor(array,type,componentType,count,target,limits={}) {
    const bytes=Buffer.from(array.buffer,array.byteOffset,array.byteLength);
    const i=gltf.bufferViews.push({buffer:0,byteOffset:length,byteLength:bytes.length,target})-1;
    chunks.push(bytes);length+=bytes.length;
    if(length%4){const pad=4-length%4;chunks.push(Buffer.alloc(pad));length+=pad}
    return gltf.accessors.push({bufferView:i,componentType,type,count,...limits})-1;
  }
  function material(p) {
    const key=p.rgb.join(',');
    if(!materialCache.has(key)){
      const factor=p.rgb.map(ch=>{const s=ch/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4});
      const idx=gltf.materials.push({name:G.labels[p.group],pbrMetallicRoughness:{baseColorFactor:[...factor,1],metallicFactor:0,roughnessFactor:.78},doubleSided:true})-1;
      materialCache.set(key,idx);
    }
    return materialCache.get(key);
  }
  for(const p of parts) {
    const group=p.system==='donor-muscle'?'Supplementary lower-limb muscles':p.system==='borrowed'?'Fitted bones and cartilage':G.labels[p.group];
    if(!groups.has(group)) {
      const i=gltf.nodes.push({name:group,children:[]})-1;groups.set(group,i);
      if(p.group==='pregnancy'){
        gltf.scenes.push({name:'Pregnancy reference · placenta and cord',nodes:[i]});
      } else gltf.scenes[0].nodes.push(i);
    }
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],norm=new Float32Array(p.normal.length);
    for(let j=0;j<p.xyz.length;j+=3){
      const n=Math.hypot(p.normal[j],p.normal[j+1],p.normal[j+2])||1;
      for(let k=0;k<3;k++){
        const x=p.xyz[j+k];if(!Number.isFinite(x))throw Error('Invalid position '+p.id);
        lo[k]=Math.min(lo[k],x);hi[k]=Math.max(hi[k],x);norm[j+k]=p.normal[j+k]/n;
      }
      if(norm[j]===0&&norm[j+1]===0&&norm[j+2]===0)norm[j+2]=1;
    }
    if(p.faces.some(x=>x>=p.vertexCount))throw Error('Out-of-range mesh index '+p.id);
    const POSITION=accessor(p.xyz,'VEC3',5126,p.vertexCount,34962,{min:lo,max:hi});
    const NORMAL=accessor(norm,'VEC3',5126,p.vertexCount,34962);
    const indices=accessor(p.faces,'SCALAR',5125,p.faces.length,34963);
    const mesh=gltf.meshes.push({name:p.name,primitives:[{attributes:{POSITION,NORMAL},indices,material:material(p)}]})-1;
    const leaf=gltf.nodes.push({name:p.name,mesh,extras:{meshId:p.id,conceptId:p.conceptId,sourceGroup:p.system}})-1;
    gltf.nodes[groups.get(group)].children.push(leaf);
  }
  gltf.buffers[0].byteLength=length;
  const json=Buffer.from(JSON.stringify(gltf)), jsonLen=Math.ceil(json.length/4)*4, header=Buffer.alloc(20),binHeader=Buffer.alloc(8);
  header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+jsonLen+length,8);header.writeUInt32LE(jsonLen,12);header.write('JSON',16);
  binHeader.writeUInt32LE(length);binHeader.writeUInt32LE(0x004e4942,4);
  const fname=path.join(root,'public','MedRig-'+title+'.glb'),stream=fs.openSync(fname,'w');
  try{for(const b of [header,json,Buffer.alloc(jsonLen-json.length,32),binHeader,...chunks])fs.writeFileSync(stream,b)}finally{fs.closeSync(stream)}
}
async function prepare(sex) {
  const file=sex==='female'?'female.html':'Your-MedRig-Atlas.html';
  const html=fs.readFileSync(path.join(root,'public','classic',file),'utf8');
  if(sex==='male'){
    const lessons=html.match(/const systems=(\[[\s\S]*?\n\]);/)[1];
    fs.writeFileSync(path.join(scratch,'lessons.json'),JSON.stringify(vm.runInNewContext(lessons,{}, {timeout:1000})));
  }
  const entries=JSON.parse(html.match(/<script [^>]*id="anatomyIndex"[^>]*>([^<]*)<\/script>/)[1]);
  const packed=[...html.matchAll(/<script [^>]*class="packed"[^>]*>([^<]*)<\/script>/g)].map(m=>m[1]);
  const raw=packed.map(b=>{const buf=zlib.gunzipSync(Buffer.from(b,'base64'));return buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength)});
  const parts=G.attach(entries,raw);
  // The imported index can include vertices lost during upstream mesh simplification.
  // Fit each study view to the vertices that are actually present in the packaged surface.
  for(const p of parts){
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    for(let i=0;i<p.xyz.length;i+=3)for(let axis=0;axis<3;axis++){
      lo[axis]=Math.min(lo[axis],p.xyz[i+axis]);hi[axis]=Math.max(hi[axis],p.xyz[i+axis]);
    }
    entries[p.index].bounds=p.bounds=[lo,hi];
  }
  fs.writeFileSync(path.join(scratch,sex+'-payload.html'), '<script type="application/json" id="index-'+sex+'">'+JSON.stringify(entries)+'</script>\n'+packed.map(b=>'<script type="text/plain" class="packed-'+sex+'">'+b+'</script>').join('\n'));
  writeGlb(parts,sex);
  const cell=96,large=160,cols=8,per=64, sheets=[];
  let minCoverage=Infinity;
  for(let offset=0;offset<parts.length;offset+=per){
    const montage=Buffer.alloc(cols*large*cols*large*3);
    const side=cols*large;
    for(let j=0;j<per;j++){
      const p=parts[offset+j];if(!p)break;
      let output;
      for(const [yaw,pitch] of [[-.40,.14],[.92,-.36],[1.8,.7]]){
        const cam=G.frame([p],large,large,yaw,pitch,1,0,0,.84);
        output=G.raster([p],large,large,cam,{background:[29,49,49]});
        if(output.touched>2)break;
      }
      if(!output.touched)throw Error('Blank gallery rendering '+sex+' '+p.id);
      minCoverage=Math.min(minCoverage,output.touched);
      for(let y=0;y<large;y++){
        let px=((Math.floor(j/cols)*large+y)*side+(j%cols)*large)*3;
        for(let x=0;x<large;x++){
          const src=(y*large+x)*4;
          montage[px++]=output.rgba[src];montage[px++]=output.rgba[src+1];montage[px++]=output.rgba[src+2];
        }
      }
    }
    const image=await sharp(montage,{raw:{width:side,height:side,channels:3}}).resize(cols*cell,cols*cell).webp({quality:88,effort:3}).toBuffer();
    sheets.push('data:image/webp;base64,'+image.toString('base64'));
  }
  const posterParts=parts.filter(p=>G.inView(p,'overview'));
  const pw=680,ph=846,cam=G.frame(posterParts,pw,ph,0,0,1,0,0,.92);
  const poster=G.raster(posterParts,pw,ph,cam);
  const preview=await sharp(Buffer.from(poster.rgba.buffer),{raw:{width:pw,height:ph,channels:4}}).webp({quality:93,alphaQuality:95}).toBuffer();
  fs.writeFileSync(path.join(scratch,sex+'-poster.webp'),preview);
  fs.writeFileSync(path.join(scratch,sex+'-gallery.json'),JSON.stringify({sheets,poster:'data:image/webp;base64,'+preview.toString('base64')}));
  console.log(sex,parts.length,'meshes',parts.reduce((n,p)=>n+p.indexCount/3,0),'triangles',sheets.length,'contact sheets, minimum thumbnail coverage',minCoverage,'pixels');
}
(async()=>{fs.mkdirSync(scratch,{recursive:true});for(const sex of ['female','male'])await prepare(sex)})().catch(err=>{console.error(err);process.exitCode=1});
