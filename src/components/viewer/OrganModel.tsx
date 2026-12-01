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

/**
 * Where the Anatomy catalogue's per-organ models are served from.
 *
 * `public/anatomy` is a symlink to the repository's `anatomy/`
 * directory, which the published site also serves. The files are 122 MB
 * in total, so they are referenced where they already live rather than
 * copied into `public/`.
 */
export function organUrl(model: BodyModelId, organ: string): string {
  return `/anatomy/${model}/${organ}.glb`;
}

/** Catalogue organ files an entry uses in a given model, if any. */
export function organsFor(entry: Entry, model: BodyModelId): string[] {
  return entry.organs?.[model] ?? [];
}

/**
 * One organ file, cloned and tinted for an entry.
 *
 * The catalogue exports each organ in the body's own world space, so
 * unlike `StructureMesh` there is nothing to position — the geometry
 * already sits where the organ belongs. Materials are replaced rather
 * than reused so that selecting a structure tints only that structure,
 * and so that organs read against the body shell at a glance.
 */
function useTintedOrgan(url: string, color: string): Object3D<Object3DEventMap> {
  const { scene } = useGLTF(url);

  return useMemo(() => {
    const clone = scene.clone(true);
    const tint = new Color(color);
    clone.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      const base = Array.isArray(child.material) ? child.material[0] : child.material;
      const mat = new MeshStandardMaterial({
        color: tint,
        roughness: 0.55,
        metalness: 0.02,
      });
      // Anatomical meshes are often open shells, which disappear from
      // the inside if the source asked for double-sided and we drop it.
      if (base && "side" in base) mat.side = base.side;
      child.material = mat;
      child.castShadow = false;
      child.receiveShadow = false;
    });
    return clone;
  }, [scene, color]);
}

interface OrganPieceProps {
  url: string;
  color: string;
  opacity: number;
  emissive: number;
}

function OrganPiece({ url, color, opacity, emissive }: OrganPieceProps) {
  const object = useTintedOrgan(url, color);

  // Re-tint in place on selection rather than re-cloning the organ.
  //
  // `transparent` is set only when blending is actually needed: left on
  // at full opacity it pushes solid anatomy into the sorted transparent
  // pass, where the body shell in front washes it out.
  useMemo(() => {
    object.traverse((child) => {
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
  }, [object, opacity, emissive, color]);

  return <primitive object={object} />;
}

interface OrganMeshProps {
  entry: Entry;
  color: string;
  selected: boolean;
  muted: boolean;
  onSelect: (id: string) => void;
  model: BodyModelId;
}

/** Every catalogue organ making up one entry, as a single click target. */
export function OrganMesh({
  entry,
  color,
  selected,
  muted,
  onSelect,
  model,
}: OrganMeshProps) {
  const organs = organsFor(entry, model);
  const opacity = selected ? 1 : muted ? 0.12 : 1;
  const emissive = selected ? 0.35 : 0;

  if (organs.length === 0) return null;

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
      {organs.map((organ) => (
        <OrganPiece
          key={`${entry.id}-${organ}`}
          url={organUrl(model, organ)}
          color={color}
          opacity={opacity}
          emissive={emissive}
        />
      ))}
    </group>
  );
}
