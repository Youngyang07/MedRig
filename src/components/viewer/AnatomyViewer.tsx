"use client";

import { Canvas } from "@react-three/fiber";

import { AnatomyScene, type AnatomySceneProps } from "@/components/viewer/AnatomyScene";

/**
 * The WebGL canvas.
 *
 * Kept as its own client component so pages can stay Server Components
 * and only this subtree ships three.js to the browser.
 */
export function AnatomyViewer(props: AnatomySceneProps) {
  return (
    <Canvas
      // Anterior view, slightly off-axis. Facing the subject keeps the
      // anatomical convention students are taught — the subject's right
      // appears on the viewer's left — while the small offset stops the
      // scene reading as a flat diagram. Pulled far enough back to frame
      // head to pelvis, so nothing important starts off-screen.
      camera={{ position: [0.62, 1.3, 1.75], fov: 40, near: 0.05, far: 50 }}
      dpr={[1, 2]}
      // `demand` would stop the selection pulse, so render continuously but
      // cap the pixel ratio above to keep mid-range tablets comfortable.
      gl={{ antialias: true, alpha: true }}
      className="touch-none"
    >
      <AnatomyScene {...props} />
    </Canvas>
  );
}
