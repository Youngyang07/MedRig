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
        : new MeshStandardMaterial({ color: fallbackColor, side: source.side, roughness: .62, metalness: 0 });
      // Respect authored PBR maps and physical materials; only improve the
      // neutral, untextured atlas defaults. No invented anatomical texture.
      if (source instanceof MeshStandardMaterial && source.type === "MeshStandardMaterial" && !source.roughnessMap && !source.metalnessMap && source.metalness === 0 && source.roughness === 1 && !source.transparent) {
        material.roughness = .72;
      }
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

const sourceAppearance = new WeakMap<MeshStandardMaterial, {
  transparent: boolean; opacity: number; depthWrite: boolean; emissive: number; intensity: number;
}>();

export function highlightMaterials(materials: MeshStandardMaterial[], color: string, selected: boolean, muted: boolean) {
  for (const material of materials) {
    let original = sourceAppearance.get(material);
    if (!original) {
      original = { transparent: material.transparent, opacity: material.opacity, depthWrite: material.depthWrite,
        emissive: material.emissive.getHex(), intensity: material.emissiveIntensity };
      sourceAppearance.set(material, original);
    }
    const ghost = muted && !selected;
    const transparent = ghost || original.transparent;
    if (material.transparent !== transparent) material.needsUpdate = true;
    material.transparent = transparent;
    material.opacity = ghost ? original.opacity * .12 : original.opacity;
    material.depthWrite = ghost ? false : original.depthWrite;
    material.emissive.set(selected ? color : original.emissive);
    material.emissiveIntensity = selected ? .22 : original.intensity;
  }
}
