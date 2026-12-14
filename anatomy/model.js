/* The organ exports retain the atlas's indexed, metre-scale surfaces and mesh identifiers. */
const MedRigOrganModel = (() => {
  function read(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (view.getUint32(0, true) !== 0x46546c67 || view.getUint32(4, true) !== 2 ||
        view.getUint32(8, true) !== bytes.byteLength || view.getUint32(16, true) !== 0x4e4f534a) {
      throw Error('Invalid MedRig GLB header.');
    }
    const end = 20 + view.getUint32(12, true);
    const doc = JSON.parse(new TextDecoder().decode(bytes.subarray(20, end)));
    if (view.getUint32(end + 4, true) !== 0x004e4942 || end + 8 + view.getUint32(end, true) !== bytes.byteLength) {
      throw Error('Invalid MedRig GLB buffer.');
    }
    return {doc, binary: bytes.subarray(end + 8)};
  }

  function surfaces(model) {
    const {doc, binary} = model;
    function values(index, Type, components) {
      const a = doc.accessors[index], v = doc.bufferViews[a.bufferView];
      return new Type(binary.buffer, binary.byteOffset + (v.byteOffset || 0) + (a.byteOffset || 0), a.count * components);
    }
    return doc.nodes.filter(node => node.mesh !== undefined).map((node, index) => {
      const primitive = doc.meshes[node.mesh].primitives[0], a = primitive.attributes;
      const pos = doc.accessors[a.POSITION], idx = doc.accessors[primitive.indices];
      const normal = Int16Array.from(values(a.NORMAL, Float32Array, 3), n => Math.round(Math.max(-1, Math.min(1, n)) * 32767));
      const color = doc.materials[primitive.material].pbrMetallicRoughness.baseColorFactor;
      return {
        id: node.extras.meshId, name: node.name, group: node.extras.sourceGroup, index, bounds: [pos.min, pos.max],
        rgb: color.slice(0, 3).map(v => Math.round(255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055))),
        xyz: values(a.POSITION, Float32Array, 3), normal, vertexCount: pos.count,
        faces: values(primitive.indices, Uint32Array, 1), indexCount: idx.count
      };
    });
  }
  function clipSurface(p,axis,limit){
 if(p.bounds[1][axis]<=limit)return p;
 if(p.bounds[0][axis]>limit)return null;
 const xyz=[],normal=[],faces=[],lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 const vertex=i=>({x:Array.from(p.xyz.subarray(i*3,i*3+3)),n:Array.from(p.normal.subarray(i*3,i*3+3))});
 const cross=(a,b)=>{const t=(limit-a.x[axis])/(b.x[axis]-a.x[axis]);const x=a.x.map((v,i)=>v+(b.x[i]-v)*t);x[axis]=limit;const n=a.n.map((v,i)=>v+(b.n[i]-v)*t);const length=Math.hypot(...n);return {x,n:length?n.map(v=>Math.round(v*32767/length)):n};};
 for(let k=0;k<p.faces.length;k+=3){const tri=[vertex(p.faces[k]),vertex(p.faces[k+1]),vertex(p.faces[k+2])],poly=[];for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3],inside=a.x[axis]<=limit,next=b.x[axis]<=limit;if(inside)poly.push(a);if(inside!==next)poly.push(cross(a,b));}if(poly.length<3)continue;const start=xyz.length/3;for(const v of poly){xyz.push(...v.x);normal.push(...v.n);v.x.forEach((x,i)=>{lo[i]=Math.min(lo[i],x);hi[i]=Math.max(hi[i],x);});}for(let j=1;j<poly.length-1;j++)faces.push(start,start+j,start+j+1);}
 if(!faces.length)return null;
 return {...p,xyz:new Float32Array(xyz),normal:new Int16Array(normal),faces:new Uint32Array(faces),bounds:[lo,hi],vertexCount:xyz.length/3,indexCount:faces.length};
}
  return {read, surfaces, clipSurface};
})();
if (typeof module !== 'undefined') module.exports = MedRigOrganModel;
