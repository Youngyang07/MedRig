"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import {
  Color,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  type Object3DEventMap,
} from "three";

import type { BodyModelId, Entry } from "@/lib/content-types";

export const BODY_MODEL_URLS: Record<BodyModelId, string> = {
  male: "/models/medrig-male.glb",
  female: "/models/medrig-female.glb",
};

// Only the default is preloaded. The other model is a separate download
// and most sessions never switch, so fetching both up front would double
// the cost for no benefit.
useGLTF.preload(BODY_MODEL_URLS.male);

/**
 * Node names an entry uses in a given model, if that model has it.
 *
 * The two models are independent datasets — different coverage,
 * different naming — so an entry can have geometry in one and not the
 * other, and falls back to its primitive where it does not.
 */
export function nodesFor(entry: Entry, model: BodyModelId): string[] {
  return entry.meshNodes?.[model] ?? [];
}

/**
 * Normalise a node name for lookup.
 *
 * three.js sanitises glTF node names when it builds the scene graph —
 * notably replacing whitespace with underscores — so "Fifth lumbar
 * vertebra" in the file arrives as "Fifth_lumbar_vertebra" in the
 * scene. Indexing and looking up through the same normaliser makes the
 * match independent of that, and of case and punctuation drift between
 * the content files and the model.
 */
function normalizeNodeName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}


/**
 * Renders real anatomy from the shared body model.
 *
 * The model is one glTF holding named Terminologia Anatomica nodes, so
 * an entry is drawn by cloning the nodes it names rather than by
 * loading a file of its own. Clones have the original world transform
 * baked in, which lets them be reparented out of the model's system
 * groups without moving.
 *
 * Materials are cloned per entry too. The source shares materials
 * across structures, so tinting a selection in place would light up
 * every organ that happens to share its material.
 */
function cloneForEntry(source: Object3D, color: string): Object3D<Object3DEventMap> {
  source.updateWorldMatrix(true, false);
  const clone = source.clone(true);

  // Bake the world transform so the clone sits correctly once detached
  // from its original parent chain.
  clone.matrix.copy(source.matrixWorld);
  clone.matrix.decompose(clone.position, clone.quaternion, clone.scale);

  const tint = new Color(color);
  clone.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const base = Array.isArray(child.material) ? child.material[0] : child.material;
    const mat = new MeshStandardMaterial({
      color: tint,
      roughness: 0.55,
      metalness: 0.02,
    });
    // Keep whatever the source said about double-sidedness; anatomical
    // meshes are often open shells and vanish from the inside otherwise.
    if (base && "side" in base) mat.side = base.side;
    child.material = mat;
    child.castShadow = false;
    child.receiveShadow = false;
  });

  return clone;
}

interface EntryMeshProps {
  entry: Entry;
  color: string;
  selected: boolean;
  muted: boolean;
  onSelect: (id: string) => void;
  nodes: Map<string, Object3D>;
  model: BodyModelId;
}

function EntryMesh({
  entry,
  color,
  selected,
  muted,
  onSelect,
  nodes,
  model,
}: EntryMeshProps) {
  // Cloning is the expensive part, so do it once per entry rather than
  // on every selection change.
  const objects = useMemo(
    () =>
      nodesFor(entry, model)
        .map((name) => nodes.get(normalizeNodeName(name)))
        .filter((o): o is Object3D => Boolean(o))
        .map((o) => cloneForEntry(o, color)),
    [entry, model, nodes, color],
  );

  const opacity = selected ? 1 : muted ? 0.12 : 1;
  const emissive = selected ? 0.35 : 0;

  // Re-tint in place on selection instead of re-cloning.
  //
  // `transparent` is set only when the mesh actually needs blending.
  // Leaving it on at full opacity puts solid anatomy into the sorted
  // transparent pass, where the translucent body shell in front of it
  // washes it out — which is what hid the vertebral column.
  useMemo(() => {
    for (const obj of objects) {
      obj.traverse((child) => {
        if (!(child instanceof Mesh)) return;
        const mat = child.material as MeshStandardMaterial;
        const blended = opacity < 1;
        mat.transparent = blended;
        mat.opacity = opacity;
        mat.depthWrite = !blended;
        mat.emissive.set(color);
        mat.emissiveIntensity = emissive;
        mat.needsUpdate = true;
      });
    }
  }, [objects, opacity, emissive, color]);

  if (objects.length === 0) return null;

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onSelect(entry.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {objects.map((obj, i) => (
        <primitive key={`${entry.id}-${i}`} object={obj} />
      ))}
    </group>
  );
}

export interface BodyModelProps {
  entries: { entry: Entry; color: string }[];
  selectedId: string | null;
  focusIds?: string[];
  onSelect: (id: string) => void;
  model: BodyModelId;
}

export function BodyModel({
  entries,
  selectedId,
  focusIds,
  onSelect,
  model,
}: BodyModelProps) {
  const { scene } = useGLTF(BODY_MODEL_URLS[model]);

  // Normalised name -> node, built once per loaded model.
  const nodes = useMemo(() => {
    const map = new Map<string, Object3D>();
    scene.updateMatrixWorld(true);
    scene.traverse((o) => {
      if (!o.name) return;
      const key = normalizeNodeName(o.name);
      if (!map.has(key)) map.set(key, o);
    });
    return map;
  }, [scene]);

  const focusing = Boolean(focusIds?.length);

  return (
    <group>
      {entries.map(({ entry, color }) => (
        <EntryMesh
          key={`${model}-${entry.id}`}
          entry={entry}
          color={color}
          nodes={nodes}
          model={model}
          selected={selectedId === entry.id}
          muted={focusing && !focusIds?.includes(entry.id)}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}
