"use client";

import { useMemo } from "react";

/**
 * A translucent human silhouette for spatial context.
 *
 * Without something body-shaped around them, isolated organs float in
 * space and students lose the orientation that makes anatomy stick.
 * This is deliberately a plain, low-detail form built from primitives:
 * it reads as "a body" from any angle, costs almost nothing to render,
 * and never competes visually with the structure being studied.
 *
 * Proportions use the classic 7.5-heads-tall canon on a 1.75 m figure,
 * so the shell agrees with the metre-scale `Placement` coordinates the
 * structures use rather than drifting from them.
 */
export function BodyShell({ visible = true }: { visible?: boolean }) {
  // Segments are static; building them once avoids re-allocating on every
  // orbit frame, which matters on low-end tablets students actually use.
  const segments = useMemo(
    () =>
      [
        { pos: [0, 1.66, 0], size: [0.095, 0.115, 0.1], shape: "sphere" as const },
        { pos: [0, 1.52, 0], size: [0.055, 0.1, 0.055], shape: "capsule" as const },
        { pos: [0, 1.28, 0], size: [0.165, 0.33, 0.11], shape: "capsule" as const },
        { pos: [0, 0.99, 0], size: [0.14, 0.22, 0.1], shape: "capsule" as const },
        { pos: [0, 0.85, 0], size: [0.15, 0.1, 0.11], shape: "capsule" as const },
        // Arms: upper then forearm, both sides.
        { pos: [0.21, 1.3, 0], size: [0.045, 0.16, 0.045], shape: "capsule" as const },
        { pos: [-0.21, 1.3, 0], size: [0.045, 0.16, 0.045], shape: "capsule" as const },
        { pos: [0.235, 1.03, 0], size: [0.038, 0.15, 0.038], shape: "capsule" as const },
        { pos: [-0.235, 1.03, 0], size: [0.038, 0.15, 0.038], shape: "capsule" as const },
        // Legs: thigh then shin, both sides.
        { pos: [0.09, 0.62, 0], size: [0.065, 0.24, 0.065], shape: "capsule" as const },
        { pos: [-0.09, 0.62, 0], size: [0.065, 0.24, 0.065], shape: "capsule" as const },
        { pos: [0.09, 0.26, 0], size: [0.05, 0.22, 0.05], shape: "capsule" as const },
        { pos: [-0.09, 0.26, 0], size: [0.05, 0.22, 0.05], shape: "capsule" as const },
      ] satisfies {
        pos: [number, number, number];
        size: [number, number, number];
        shape: "sphere" | "capsule";
      }[],
    [],
  );

  if (!visible) return null;

  return (
    <group>
      {segments.map((seg, i) => (
        // Unit geometry scaled per segment, so one geometry description
        // serves all of them and the numbers above read as real extents.
        <mesh key={i} position={seg.pos} scale={seg.size}>
          {seg.shape === "sphere" ? (
            <sphereGeometry args={[1, 24, 18]} />
          ) : (
            <capsuleGeometry args={[1, 1, 6, 14]} />
          )}
          <meshStandardMaterial
            color="#94a9c9"
            transparent
            opacity={0.1}
            roughness={0.9}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
