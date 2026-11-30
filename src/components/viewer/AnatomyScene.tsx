"use client";

import { Suspense } from "react";
import { OrbitControls, useGLTF } from "@react-three/drei";

import { BodyShell } from "@/components/viewer/BodyShell";
import { placedEntries } from "@/lib/content";
import { StructureMesh } from "@/components/viewer/StructureMesh";
import type { BodySystem, Structure } from "@/lib/content-types";

/**
 * Loads a real glTF/GLB asset for a structure.
 *
 * Dormant until anatomical assets are added under `public/models/`
 * (see `docs/ASSETS.md`). It is wired up now so that dropping in a
 * licensed model is a data change — set `mesh` on the structure — and
 * never a code change.
 */
function GltfStructure({
  structure,
  selected,
  onSelect,
}: {
  structure: Structure;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const { scene } = useGLTF(structure.mesh as string);
  const { position, rotation, size } = structure.placement ?? {
    position: [0, 0, 0] as [number, number, number],
    size: [1, 1, 1] as [number, number, number],
  };
  return (
    <primitive
      object={scene.clone()}
      position={position}
      rotation={rotation ?? [0, 0, 0]}
      scale={selected ? size.map((s) => s * 1.08) : size}
      onClick={(e: { stopPropagation: () => void }) => {
        e.stopPropagation();
        onSelect(structure.id);
      }}
    />
  );
}

export interface AnatomySceneProps {
  systems: BodySystem[];
  selectedId: string | null;
  /** When set, only these structure ids render at full strength. */
  focusIds?: string[];
  showLabels: boolean;
  showShell: boolean;
  onSelect: (id: string) => void;
}

/** Scene contents. Must be rendered inside a `<Canvas>`. */
export function AnatomyScene({
  systems,
  selectedId,
  focusIds,
  showLabels,
  showShell,
  onSelect,
}: AnatomySceneProps) {
  const focusing = Boolean(focusIds?.length);
  const isFocus = (id: string) => Boolean(focusIds?.includes(id));

  return (
    <>
      {/* Lit entirely with explicit lights rather than an HDR environment
          map. drei's <Environment preset> downloads a multi-megabyte .hdr
          from a public CDN at runtime: that is a hard dependency on an
          external host, a slow first paint on a phone connection, and a
          renderer crash when the fetch fails. Students on patchy networks
          are exactly who this app is for, so the scene is lit locally.
          Key, fill and rim give the organs readable form without it. */}
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 4]} intensity={1.15} />
      <directionalLight position={[-3, 2, -4]} intensity={0.5} />
      <directionalLight position={[0, 2, -5]} intensity={0.35} />

      <BodyShell visible={showShell} />

      {systems.map((system) =>
        // Only entries with a body placement can be drawn; the rest of
        // the platform's content lives outside the 3D model.
        placedEntries(system).map((structure) =>
          structure.mesh ? (
            <Suspense
              key={structure.id}
              fallback={
                <StructureMesh
                  structure={structure}
                  color={system.color}
                  selected={selectedId === structure.id}
                  muted={focusing && !isFocus(structure.id)}
                  showLabel={showLabels || isFocus(structure.id)}
                  onSelect={onSelect}
                />
              }
            >
              <GltfStructure
                structure={structure}
                selected={selectedId === structure.id}
                onSelect={onSelect}
              />
            </Suspense>
          ) : (
            <StructureMesh
              key={structure.id}
              structure={structure}
              color={system.color}
              selected={selectedId === structure.id}
              muted={focusing && !isFocus(structure.id)}
              showLabel={showLabels || isFocus(structure.id)}
              onSelect={onSelect}
            />
          ),
        ),
      )}

      <OrbitControls
        // Target chest height rather than the origin, so the first view is
        // centred on the body instead of its feet.
        target={[0, 1.1, 0]}
        enablePan
        minDistance={0.35}
        maxDistance={4}
        maxPolarAngle={Math.PI * 0.95}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}
