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
  return {read, surfaces};
})();
if (typeof module !== 'undefined') module.exports = MedRigOrganModel;
