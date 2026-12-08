"use client";

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Mesh, MeshStandardMaterial } from "three";
import type { BodyModelId } from "@/lib/content-types";
import { organUrl } from "./OrganModel";

/** The atlas skin shares world coordinates with the same reference body's organs. */
export function BodyShell({ model }: { model: BodyModelId }) {
  const { scene } = useGLTF(organUrl(model, "skin"));
  const { shell, material } = useMemo(() => {
    const shell = scene.clone(true);
    const material = new MeshStandardMaterial({
      color: "#adc6c7", roughness: .68, transparent: true, opacity: .14, depthWrite: false,
    });
    shell.traverse(part => {
      if (part instanceof Mesh) part.material = material;
    });
    return { shell, material };
  }, [scene]);
  useEffect(() => () => material.dispose(), [material]);
  return <primitive object={shell} />;
}
