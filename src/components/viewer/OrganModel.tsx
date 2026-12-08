"use client";

import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { copyAnatomyMaterials, highlightMaterials } from "./anatomy-material";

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

function OrganPiece({ url, color, selected, muted }: {
  url: string; color: string; selected: boolean; muted: boolean;
}) {
  const { scene } = useGLTF(url);
  const invalidate = useThree(s => s.invalidate);
  const { object, materials } = useMemo(() => {
    const object = scene.clone(true);
    return { object, materials: copyAnatomyMaterials(object, color) };
  }, [scene, color]);
  useEffect(() => {
    highlightMaterials(materials, color, selected, muted);
    invalidate();
  }, [materials, color, selected, muted, invalidate]);
  useEffect(() => () => materials.forEach(material => material.dispose()), [materials]);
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
          selected={selected}
          muted={muted}
        />
      ))}
    </group>
  );
}
