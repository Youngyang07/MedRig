"use client";

import { Component, type ReactNode, useEffect, useSyncExternalStore } from "react";
import { Canvas, useThree, type CanvasProps } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function StudioLighting() {
  const getState = useThree(state => state.get);
  useEffect(() => {
    const { gl, scene, invalidate } = getState();
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    const target = generator.fromScene(room, 0.04);
    const previous = scene.environment;
    const strength = scene.environmentIntensity;
    scene.environment = target.texture;
    scene.environmentIntensity = 0.36;
    room.dispose();
    generator.dispose();
    invalidate();
    return () => {
      scene.environment = previous;
      scene.environmentIntensity = strength;
      target.dispose();
    };
  }, [getState]);
  return (
    <>
      <hemisphereLight args={["#f3f7ff", "#997e71", 0.55]} />
      <directionalLight position={[-3, 5, 5]} color="#fff0df" intensity={2.1} />
      <directionalLight position={[3, 2, -4]} color="#c9e6ff" intensity={1.4} />
      <AdaptiveDpr />
    </>
  );
}

class RenderBoundary extends Component<{ children: ReactNode; fallback: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

let webGL2: boolean | undefined;
function supportsWebGL2() {
  if (webGL2 === undefined) {
    const probe = document.createElement("canvas").getContext("webgl2");
    webGL2 = Boolean(probe);
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webGL2;
}
const subscribe = () => () => {};
const serverSupport = () => false;

export function StudioCanvas({ children, fallback, ...props }: CanvasProps) {
  const supported = useSyncExternalStore(subscribe, supportsWebGL2, serverSupport);
  if (!supported) return fallback ?? <p>The 3D view is unavailable.</p>;
  return (
    <RenderBoundary fallback={fallback ?? <p>The 3D view is unavailable.</p>}>
      <Canvas dpr={[1.5, 3]} gl={{ antialias: true, alpha: true }} performance={{ min: 0.65 }}
        fallback={fallback} {...props}>
        <StudioLighting />
        {children}
      </Canvas>
    </RenderBoundary>
  );
}
