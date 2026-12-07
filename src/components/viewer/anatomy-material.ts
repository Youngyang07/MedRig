import { Mesh, MeshStandardMaterial, type Material, type Object3D } from "three";

// Keep atlas colours, texture maps and sidedness. Only materials are owned by
// the instance; geometry and any textures still belong to the glTF cache.
export function copyAnatomyMaterials(root: Object3D, fallbackColor: string) {
  const materials = new Map<Material, MeshStandardMaterial>();
  function copy(source: Material) {
    let material = materials.get(source);
    if (!material) {
      material = source instanceof MeshStandardMaterial
        ? source.clone()
        : new MeshStandardMaterial({ color: fallbackColor, side: source.side });
      materials.set(source, material);
    }
    return material;
  }
  root.traverse(child => {
    if (child instanceof Mesh) {
      child.material = Array.isArray(child.material) ? child.material.map(copy) : copy(child.material);
    }
  });
  return [...materials.values()];
}

export function highlightMaterials(materials: MeshStandardMaterial[], color: string, selected: boolean, muted: boolean) {
  for (const material of materials) {
    material.transparent = muted && !selected;
    material.opacity = material.transparent ? 0.12 : 1;
    material.depthWrite = !material.transparent;
    material.emissive.set(color);
    material.emissiveIntensity = selected ? 0.22 : 0;
  }
}
