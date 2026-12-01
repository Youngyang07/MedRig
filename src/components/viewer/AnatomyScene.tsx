"use client";

import { Suspense } from "react";
import { OrbitControls } from "@react-three/drei";

import { BodyModel, nodesFor } from "@/components/viewer/BodyModel";
import { BodyShell } from "@/components/viewer/BodyShell";
import { OrganMesh, organsFor } from "@/components/viewer/OrganModel";
import { StructureMesh } from "@/components/viewer/StructureMesh";
import type { BodyModelId, BodySystem } from "@/lib/content-types";

export interface AnatomySceneProps {
  systems: BodySystem[];
  selectedId: string | null;
  /** When set, only these structure ids render at full strength. */
  focusIds?: string[];
  showLabels: boolean;
  showShell: boolean;
  onSelect: (id: string) => void;
  /** Which anatomical model to draw. */
  model: BodyModelId;
}

/** Scene contents. Must be rendered inside a `<Canvas>`. */
export function AnatomyScene({
  systems,
  selectedId,
  focusIds,
  showLabels,
  showShell,
  onSelect,
  model,
}: AnatomySceneProps) {
  const focusing = Boolean(focusIds?.length);
  const isFocus = (id: string) => Boolean(focusIds?.includes(id));

  /**
   * Whether to draw this entry from its catalogue organ model.
   *
   * The organ files are uncompressed, unlike the meshopt-packed body
   * model, so fetching every one up front would add 6 MB to the male
   * view and 9 MB to the female — several times the body model itself,
   * on the page a student opens first. This app is built for patchy
   * connections, so an organ is fetched when it is actually wanted:
   * when its structure is selected, or highlighted by a physiology
   * step. Everything else keeps the geometry it has today, so nothing
   * disappears and the default view costs exactly what it did before.
   */
  const drawsOrgan = (entry: BodySystem["entries"][number]) =>
    organsFor(entry, model).length > 0 &&
    (selectedId === entry.id || isFocus(entry.id));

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

      {/* Three sources of geometry, best first: a dedicated organ model
          from the Anatomy catalogue, then the whole-body model's own
          nodes, then a primitive. Each entry takes the best it has for
          the current model, so a system is never empty and never drawn
          more coarsely than its assets allow.

          Each organ is suspended on its own rather than behind one
          boundary for the whole scene: they are megabyte-scale separate
          downloads, and a shared boundary would blank every structure
          until the slowest of them arrived. */}
      {systems.flatMap((system) =>
        system.entries
          .filter(drawsOrgan)
          .map((entry) => (
            <Suspense
              key={`organ-${entry.id}`}
              // Hold the entry's approximate shape while the organ file
              // downloads, so selecting a structure never makes it blink
              // out. A primitive loads nothing, so this fallback cannot
              // itself suspend.
              fallback={
                entry.placement ? (
                  <StructureMesh
                    structure={entry}
                    color={system.color}
                    selected={selectedId === entry.id}
                    muted={focusing && !isFocus(entry.id)}
                    showLabel={showLabels || isFocus(entry.id)}
                    onSelect={onSelect}
                  />
                ) : null
              }
            >
              <OrganMesh
                entry={entry}
                color={system.color}
                model={model}
                selected={selectedId === entry.id}
                muted={focusing && !isFocus(entry.id)}
                onSelect={onSelect}
              />
            </Suspense>
          )),
      )}

      <Suspense fallback={null}>
        <BodyModel
          entries={systems.flatMap((system) =>
            system.entries
              .filter((e) => !drawsOrgan(e) && nodesFor(e, model).length > 0)
              .map((entry) => ({ entry, color: system.color })),
          )}
          selectedId={selectedId}
          focusIds={focusIds}
          onSelect={onSelect}
          model={model}
        />
      </Suspense>

      {systems.map((system) =>
        system.entries
          // Coverage differs between the two models, so the fallback is
          // decided per model rather than once for the whole app.
          .filter(
            (e) => !drawsOrgan(e) && nodesFor(e, model).length === 0 && e.placement,
          )
          .map((structure) => (
            <StructureMesh
              key={structure.id}
              structure={structure}
              color={system.color}
              selected={selectedId === structure.id}
              muted={focusing && !isFocus(structure.id)}
              showLabel={showLabels || isFocus(structure.id)}
              onSelect={onSelect}
            />
          )),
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
