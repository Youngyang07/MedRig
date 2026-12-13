"use client";

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Object3D, Vector2, Vector3, type Group, type InstancedMesh } from "three";
import { StudioCanvas } from "@/components/viewer/StudioCanvas";

type Point = [number, number, number];
const teal = "#48bba8", blue = "#699fe1", amber = "#f2bc5e", rose = "#cf7089";
const origin: Point = [0, 0, 0], unit: Point = [1, 1, 1];

// Interpolate in model space so orbiting and scrubbing share the same pose.
// Only request additional frames while a structure is actually moving.
function Pose({ at = origin, from, size = unit, children }: { at?: Point; from?: Point; size?: Point; children: ReactNode }) {
  const group = useRef<Group>(null);
  const initial = useRef(true);
  const invalidate = useThree(s => s.invalidate);
  const destination = useMemo(() => new Vector3(...at), [at]);
  const scale = useMemo(() => new Vector3(...size), [size]);
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (initial.current || reduced) {
      if (initial.current && from && !reduced) group.current!.position.set(...from);
      else group.current!.position.copy(destination);
      group.current!.scale.copy(scale);
      initial.current = false;
    }
    invalidate();
  }, [destination, from, scale, invalidate]);
  useFrame((_, dt) => {
    const node = group.current!;
    if (node.position.distanceToSquared(destination) + node.scale.distanceToSquared(scale) < 0.000001) return;
    const amount = 1 - Math.exp(-10 * Math.min(dt, 0.08));
    node.position.lerp(destination, amount);
    node.scale.lerp(scale, amount);
    invalidate();
  });
  return <group ref={group}>{children}</group>;
}

function Surface({ at = origin, size = unit, color, opacity = 1 }: {
  at?: Point; size?: Point; color: string; opacity?: number;
}) {
  return <mesh position={at} scale={size}><sphereGeometry args={[1, 40, 28]} />
    <meshStandardMaterial color={color} roughness={0.42} transparent={opacity < 1} opacity={opacity} depthWrite={opacity === 1} />
  </mesh>;
}

function Tube({ points, radius = .10, color }: { points: Point[]; radius?: number; color: string }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map(p => new Vector3(...p))), [points]);
  return <mesh><tubeGeometry args={[curve, Math.max(8, points.length * 4), radius, 20, false]} />
    <meshStandardMaterial color={color} roughness={.43} /></mesh>;
}

function Strand({ side, color, rna = false }: { side: number; color: string; rna?: boolean }) {
  const { rail, rungs } = useMemo(() => {
    function point(t: number): Point {
      const angle = t * Math.PI * 3.2 + side * Math.PI;
      return [(t - .5) * 4.8, Math.cos(angle) * .54, Math.sin(angle) * .54];
    }
    return {
      rail: Array.from({ length: 49 }, (_, i) => point(i / 48)),
      rungs: Array.from({ length: 17 }, (_, i) => point(i / 16)),
    };
  }, [side]);
  return <><Tube points={rail} color={color} radius={.075} />{rungs.map(([x, y, z], i) =>
    <Tube key={i} points={[[x, y, z], [x, y * .08, z * .08]]} radius={.052}
      color={rna ? amber : [blue, rose, amber, teal][(side ? 3 - i % 4 : i % 4)]} />)}</>;
}

function NucleicAcids({ scene, phase }: FrameProps) {
  const separated = phase > 0 && !(scene === "rna" && phase === 2);
  return <>{[0, 1].map(side => <Pose key={side} at={[0, separated ? (side ? -.9 : .9) : 0, 0]}>
    <Strand side={side} color={side ? blue : teal} />
    {scene !== "rna" && phase === 2 && <Strand side={1 - side} color={amber} />}
  </Pose>)}{scene === "rna" && phase > 0 && <Pose at={[0, phase === 2 ? -1.55 : -.65, .13]}
    size={[phase === 1 ? .58 : 1, .65, .65]}><Strand side={0} color={amber} rna /></Pose>}</>;
}

function Globin({ phase }: { phase: number }) {
  return <>{[[-.70, .46, .22], [.70, .46, -.22], [-.70, -.46, -.22], [.70, -.46, .22]].map(([x,y,z], i) =>
    <group key={i} position={[x,y,z]} rotation={[.1, x * .27, x * .35]}>
      <Surface size={[.85,.61,.57]} color={i % 2 ? teal : blue}/>
      <mesh position={[0,0,.52]} rotation={[0,0,.65]}><boxGeometry args={[.47,.47,.06]} />
        <meshStandardMaterial color="#a74958" /></mesh>
      <Surface at={[0,0,.58]} size={[.09,.09,.09]} color="#b87440" />
      <Pose size={i < phase * 2 ? unit : [.001,.001,.001]} at={[0,.02,.72]}>
        <Surface at={[-.06,0,0]} size={[.09,.09,.09]} color={rose} />
        <Surface at={[.06,0,0]} size={[.09,.09,.09]} color={rose} />
      </Pose>
    </group>)}</>;
}

// Two instanced leaflets keep the membrane cutaway legible while orbiting.
function Membrane({ y = 0 }: { y?: number }) {
  const heads = useRef<InstancedMesh>(null), tails = useRef<InstancedMesh>(null);
  const columns = 28, rows = 5, count = columns * rows * 2;
  useLayoutEffect(() => {
    const transform = new Object3D();
    let index = 0;
    for (const side of [-1, 1]) for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
      const x = (col - (columns - 1) / 2) * .188, z = (row - 2) * .188;
      transform.position.set(x, side * .185, z);
      transform.rotation.z = 0;
      transform.updateMatrix();
      heads.current!.setMatrixAt(index, transform.matrix);
      for (let tail = 0; tail < 2; tail++) {
        transform.position.set(x + (tail ? .034 : -.034), side * .08, z);
        transform.rotation.z = side * (tail ? .12 : -.12);
        transform.updateMatrix();
        tails.current!.setMatrixAt(index * 2 + tail, transform.matrix);
      }
      index++;
    }
    for (const instance of [heads.current!, tails.current!]) {
      instance.instanceMatrix.needsUpdate = true;
      instance.computeBoundingSphere();
    }
  }, [count]);
  return <group position={[0,y,0]}>
    <instancedMesh ref={heads} args={[undefined, undefined, count]}>
      <sphereGeometry args={[.093, 16, 12]} /><meshStandardMaterial color="#78a9b2" roughness={.42} />
    </instancedMesh>
    <instancedMesh ref={tails} args={[undefined, undefined, count * 2]}>
      <cylinderGeometry args={[.024, .024, .15, 8]} /><meshStandardMaterial color="#c8ac74" roughness={.64} />
    </instancedMesh>
  </group>;
}

const discProfile = Array.from({ length: 97 }, (_, i) => {
  const angle = i * Math.PI / 96, r = Math.sin(angle);
  return new Vector2(r, -Math.cos(angle) * (.09 + .43 * r * r - .16 * r ** 4));
});

function Binding({ scene, phase }: FrameProps) {
  if (scene === "enzyme") return <>
    <Tube points={[[.22,1,.05],[-.6,1.17,0],[-1.24,.55,-.1],[-1.25,-.45,.1],[-.62,-1,0],[.2,-.89,.05]]} radius={.49} color={teal} />
    {[0,1].map(i => <Pose key={i} at={[phase === 0 ? 1.9 : phase === 3 ? 1.7 : -.17,
      (i ? -1 : 1) * (phase === 3 ? .72 : .24), 0]}>
      <Surface size={[.46,.29,.38]} color={i && phase >= 2 ? rose : amber} />
    </Pose>)}</>;
  const antibody = scene === "antibody";
  return <>
    {antibody ? <>
      <Tube points={[[0,-1.35,0],[0,-.25,0],[-.56,.37,.03],[-1.31,1.06,.05]]} radius={.20} color={teal} />
      <Tube points={[[.25,-1.35,.04],[.25,-.25,.04],[.73,.37,.02],[1.48,1.06,0]]} radius={.20} color={teal} />
      {[-1,1].map(sign => <Tube key={sign} points={[[sign*.68,.16,.2],[sign*1.04,.52,.2],[sign*1.52,.91,.2]]} radius={.13} color={blue} />)}
    </> : <>
      <Membrane y={-.52} />
      <Tube points={[[.05,-1.25,0],[0,-.49,0],[-.47,.08,0],[-.63,.8,0]]} radius={.26} color={teal}/>
      <Tube points={[[0,-.51,0],[.45,.08,.04],[.60,.83,.04]]} radius={.24} color={teal}/>
    </>}
    <Pose at={phase === 0 ? [2.05,1.43,.4] : antibody ? [-1.42,phase === 1 ? 1.43 : 1.28,.10] : [0,phase === 1 ? 1.02 : .53,.05]}>
      <Surface size={[.34,.28,.30]} color={amber} />
    </Pose>
  </>;
}

function Transport({ phase }: { phase: number }) {
  return <><Membrane />
    {[-2,-1.02,0,1.02,2.05].map((x,i) => <group key={x} position={[x,0,0]}>
      <Surface size={[.32,i===1?.42:.6,.35]} color={i===4?amber:teal}/>
      {i===4 && <Surface at={[0,-.72,0]} size={[.47,.32,.43]} color={amber}/>}
    </group>)}
    {[-2,0,1.02].map(x=><Pose key={x} at={[x,phase===0?-.92:1.03,.18]}>
      <Surface size={[.13,.13,.13]} color={rose}/></Pose>)}
    <Pose at={[2.05,phase===2?-1.23:1.03,.14]}><Surface size={[.13,.13,.13]} color={rose}/></Pose>
  </>;
}

function Translation({ phase }: { phase: number }) {
  const x = [-1.35,0,1.35][phase];
  return <><Tube points={[[-2.5,-.42,0],[0,-.42,.12],[2.5,-.42,0]]} color={teal} />
    <Pose at={[x,0,0]}><Surface size={[.83,.53,.6]} color={blue}/>
      <Surface at={[0,-.64,0]} size={[.68,.22,.48]} color="#637cb0"/>
      {phase<2 && <Tube points={[[.22,.2,.38],[.22,.83,.38],[.47,1.12,.30]]} radius={.08} color={rose}/>}
    </Pose>
    <Pose at={[phase===2?1.5:x,phase===2?1.32:.69,.26]}>
      <Surface size={[.18,.18,.18]} color={amber}/>
      {phase>0&&<Surface at={[.29,.1,0]} size={[.18,.18,.18]} color={amber}/>}
    </Pose></>;
}

function Cells({ scene, phase }: FrameProps) {
  if (scene === "cell") return <>
    <Surface at={[-.6,0,0]} size={[1.45,1.24,1.0]} color={teal} opacity={.28}/>
    <Surface at={[-1,-.13,0]} size={[.51,.48,.42]} color={blue}/>
    <Pose at={[phase===0?2.05:phase===1?.89:.05,.35,.36]}>
      <Surface size={[.28,.24,.24]} color={amber}/>
      {phase>0&&<Surface size={[.41,.38,.37]} color={rose} opacity={.32}/>}
    </Pose></>;
  if (scene === "fission") return <>{[-1,1].map(sign=>
    <Pose key={sign} at={[sign*(phase===0?.40:phase===1?.73:1.4),0,0]} size={[phase===0?1.18:1,.73,.73]}>
      <Surface color={teal} opacity={.42}/>
      {(sign===-1||phase>0)&&<mesh><torusGeometry args={[.41,.055,12,48]}/><meshStandardMaterial color={amber}/></mesh>}
    </Pose>)}</>;
  return <>
    <Surface at={[0,.82,-.35]} size={[2.4,.82,.8]} color="#81c6cc" opacity={.23}/>
    <Tube points={[[-2.4,-.71,0],[0,-.78,-.1],[2.4,-.70,0]]} radius={.50} color="#be6573"/>
    {[-1.55,-.6,.55,1.65].map(x=><group position={[x,-.74,.39]} rotation={[.85,0,.22]} key={x}>
      <mesh scale={.39}><latheGeometry args={[discProfile,96]}/><meshPhysicalMaterial color="#a52c3c" roughness={.38} clearcoat={.24} clearcoatRoughness={.45}/></mesh>
    </group>)}
    {phase>0&&<Pose key={phase} from={[phase===1?-.3:.6,phase===1?.8:-.7,.61]} at={[phase===1?-.3:.6,phase===1?-.7:.8,.61]}>
      <Surface size={[.14,.14,.14]} color={phase===1?amber:blue}/></Pose>}
  </>;
}

type FrameProps = { scene: string; phase: number };
const legends: Record<string, string[]> = {
  dna: ["Teal and blue · parental strands", "Gold backbone · new DNA"],
  rna: ["Teal and blue · DNA", "Gold · RNA"], pcr: ["Teal and blue · template DNA", "Gold backbone · new DNA"],
  hb: ["Blue and teal · globin subunits", "Red plates · haem", "Pink pairs · oxygen"],
  enzyme: ["Teal · enzyme", "Gold · substrate", "Separated lobes · products"],
  antibody: ["Teal and blue · antibody chains", "Gold · antigen"], receptor: ["Teal · receptor", "Gold · ligand"],
  etc: ["Teal · complexes I–IV", "Gold · ATP synthase", "Pink · protons"],
  ribosome: ["Teal · mRNA", "Blue · ribosome", "Pink · tRNA", "Gold · peptide"],
  cell: ["Teal · cell membrane", "Blue · nucleus", "Gold · target"],
  fission: ["Teal · cell envelope", "Gold · chromosome"],
  gas: ["Blue chamber · alveolar air", "Red · capillary", "Gold · oxygen", "Blue particle · carbon dioxide"],
};

function Specimen(props: FrameProps) {
  switch (props.scene) {
    case "dna": case "rna": case "pcr": return <NucleicAcids {...props}/>;
    case "hb": return <Globin phase={props.phase}/>;
    case "enzyme": case "antibody": case "receptor": return <Binding {...props}/>;
    case "etc": return <Transport phase={props.phase}/>;
    case "ribosome": return <Translation phase={props.phase}/>;
    case "cell": case "fission": case "gas": return <Cells {...props}/>;
    default: return null;
  }
}

export default function SpatialAnimation({ scene, phase, labels, fallback }: FrameProps & { labels: boolean; fallback: ReactNode }) {
  if (!legends[scene]) return fallback;
  return <div className="overflow-hidden rounded-xl bg-[#091c26] text-white">
    <div className="h-72 sm:h-96" role="group" aria-label={scene + " 3D teaching animation"}>
      <StudioCanvas camera={{position:[.54,.58,7.2],fov:42}} frameloop="demand" fallback={fallback}>
        <Specimen scene={scene} phase={phase}/>
        <OrbitControls regress enablePan={false} minDistance={3.2} maxDistance={12}/>
      </StudioCanvas>
    </div>
    <p className="px-3 py-2 text-xs text-slate-200">Illustrative 3D teaching model · not to scale · colors and motion simplified.</p>
    {labels && <ul aria-label="Model legend" className="flex flex-wrap gap-x-4 gap-y-1 border-t border-white/20 px-3 py-2 text-xs text-slate-100">
      {legends[scene].map(label=><li key={label}>{label}</li>)}
    </ul>}
  </div>;
}
