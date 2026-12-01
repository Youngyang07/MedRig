"use client";

import { useRef, useState } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

import type { Structure } from "@/lib/content-types";

interface StructureMeshProps {
  structure: Structure;
  color: string;
  selected: boolean;
  /** Dimmed when another structure is the focus of the current step. */
  muted: boolean;
  showLabel: boolean;
  onSelect: (id: string) => void;
}

/**
 * One clickable anatomical structure.
 *
 * Renders the primitive described by `structure.placement`. When a real
 * mesh asset is supplied (`structure.mesh`), `AnatomyScene` swaps in a
 * glTF loader instead — see `docs/ASSETS.md`. Keeping the primitive path
 * as the default means the app is fully usable before any licensed
 * anatomical model is added, and the interaction code never changes.
 */
export function StructureMesh({
  structure,
  color,
  selected,
  muted,
  showLabel,
  onSelect,
}: StructureMeshProps) {
  const ref = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  // Entries without a placement (biochemistry, genetics, biotechnology)
  // have no position in the body and are simply not drawn. Hooks run
  // first so the hook order stays stable.
  const placement = structure.placement;
  const { position, size, rotation, shape = "sphere" } = placement ?? {
    position: [0, 0, 0] as [number, number, number],
    size: [0, 0, 0] as [number, number, number],
  };

  // A slow pulse on the selected structure. Driven on the render loop
  // rather than by CSS so it stays in sync with the 3D transform.
  useFrame(({ clock }) => {
    if (!ref.current || !placement) return;
    const base = selected ? 1.12 : 1;
    const pulse = selected ? 1 + Math.sin(clock.elapsedTime * 2.4) * 0.035 : 1;
    const target = base * pulse * (hovered ? 1.05 : 1);
    ref.current.scale.set(size[0] * target, size[1] * target, size[2] * target);
  });

  if (!placement) return null;

  // Deliberately faint. These primitives are schematic stand-ins for
  // structures the body model does not contain, and they sit in the
  // same scene as real geometry — at solid opacity they both occlude
  // the real meshes and read as though they were just as accurate.
  const emphasis = selected ? 0.5 : hovered ? 0.25 : 0;
  const opacity = muted && !selected && !hovered ? 0.06 : selected ? 0.4 : 0.16;

  return (
    <group position={position} rotation={rotation ?? [0, 0, 0]}>
      <mesh
        ref={ref}
        scale={size}
        onClick={(e) => {
          // Without this, the click also reaches structures behind this one.
          e.stopPropagation();
          onSelect(structure.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {shape === "box" ? (
          <boxGeometry args={[1, 1, 1]} />
        ) : shape === "capsule" ? (
          <capsuleGeometry args={[1, 1, 8, 20]} />
        ) : shape === "cylinder" ? (
          <cylinderGeometry args={[1, 1, 1, 24]} />
        ) : (
          <sphereGeometry args={[1, 32, 24]} />
        )}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emphasis}
          transparent
          opacity={opacity}
          roughness={0.45}
          metalness={0.05}
          // Never occlude real anatomy behind a placeholder.
          depthWrite={false}
        />
      </mesh>

      {(showLabel || selected || hovered) && (
        <Html
          position={[0, size[1] * 1.3, 0]}
          center
          // distanceFactor keeps labels in world scale so they shrink with
          // distance instead of crowding the screen when zoomed out.
          distanceFactor={1.6}
          zIndexRange={[20, 0]}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(structure.id);
            }}
            className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-medium shadow-sm transition-colors ${
              selected
                ? "border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "border-slate-300/70 bg-white/85 text-slate-700 hover:bg-white dark:border-slate-600/70 dark:bg-slate-800/85 dark:text-slate-200"
            }`}
          >
            {structure.name}
          </button>
        </Html>
      )}
    </group>
  );
}
