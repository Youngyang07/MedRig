"use client";

import { Component, type ReactNode, useEffect, useMemo, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree, type CanvasProps } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { Mesh, NeutralToneMapping, Object3D, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function StudioLighting({ anatomy }: { anatomy: boolean }) {
  const extent = anatomy ? 1.1 : 4;
  const target = useMemo(() => {
    const object = new Object3D();
    object.position.y = anatomy ? .9 : 0;
    return object;
  }, [anatomy]);
  // Imported glTF scenes and animated primitives can arrive after the first frame.
  // Transparent context and highlighted ghosts must never shadow the subject.
  useFrame(({ scene }) => {
    scene.traverseVisible(node => {
      if (!(node instanceof Mesh)) return;
      const material = node.material;
      const opaque = Array.isArray(material)
        ? material.every(m => !m.transparent && m.depthWrite)
        : !material.transparent && material.depthWrite;
      node.castShadow = opaque;
      node.receiveShadow = opaque;
    });
  }, -1);
  const getState = useThree(state => state.get);
  useEffect(() => {
    const { gl, scene, invalidate } = getState();
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    const target = generator.fromScene(room, 0.04);
    const previous = scene.environment;
    const strength = scene.environmentIntensity;
    scene.environment = target.texture;
    scene.environmentIntensity = 0.48;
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
      <primitive object={target} />
      <hemisphereLight args={["#f3f7ff", "#997e71", 0.34]} />
      <directionalLight position={[-3, 5, 5]} target={target} color="#fff4e8" intensity={2.45}
        castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-extent} shadow-camera-right={extent}
        shadow-camera-top={extent} shadow-camera-bottom={-extent} shadow-camera-near={.1}
        shadow-camera-far={16} shadow-bias={-.00015} shadow-normalBias={extent * .0008} />
      <directionalLight position={[3, 2, -4]} color="#d9e9ff" intensity={1.15} />
      <directionalLight position={[-4, 1, -2]} color="#fff1e8" intensity={0.55} />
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

export function StudioCanvas({ children, fallback, anatomy = false, ...props }: CanvasProps & { anatomy?: boolean }) {
  const supported = useSyncExternalStore(subscribe, supportsWebGL2, serverSupport);
  if (!supported) return fallback ?? <p>The 3D view is unavailable.</p>;
  return (
    <RenderBoundary fallback={fallback ?? <p>The 3D view is unavailable.</p>}>
      <Canvas dpr={[1, 3]} shadows="percentage" gl={{ antialias: true, alpha: true, precision: "highp", powerPreference: "high-performance", toneMapping: NeutralToneMapping }} performance={{ min: 0.65 }}
        fallback={fallback} {...props}>
        <StudioLighting anatomy={anatomy} />
        {children}
      </Canvas>
    </RenderBoundary>
  );
}
