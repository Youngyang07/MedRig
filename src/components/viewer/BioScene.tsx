"use client";
import {useRef,useState,useMemo} from "react";
import {Canvas,useFrame} from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";
import {CatmullRomCurve3,Vector3, type Group} from "three";
import type {BioLabId} from "@/lib/biochemistry-labs";
type Vec=[number,number,number];
export type BioSceneProps={id:BioLabId;phase?:number;amount?:number;activity?:number;mode?:string;flags?:boolean[]};
const teal="#39c7b5",gold="#fbbf24",red="#fb7185",blue="#60a5fa",purple="#a78bfa",gray="#94a3b8";
function Ball({p,r=.22,color=teal}:{p:Vec;r?:number;color?:string}){
return <mesh position={p}><sphereGeometry args={[r,24,16]}/><meshStandardMaterial color={color} roughness={.36}/></mesh>;
}
function Stick({a,b,color=gray,r=.045}:{a:Vec;b:Vec;color?:string;r?:number}){
const start=new Vector3(...a),end=new Vector3(...b),dir=end.clone().sub(start);const length=dir.length();
return <mesh position={start.clone().add(end).multiplyScalar(.5)} onUpdate={m=>m.quaternion.setFromUnitVectors(new Vector3(0,1,0),dir.clone().normalize())}><cylinderGeometry args={[r,r,length,10]}/><meshStandardMaterial color={color}/></mesh>;
}
function Chain({count,center=[0,0,0],ring=false,color=teal}:{count:number;center?:Vec;ring?:boolean;color?:string}){
const points:Vec[]=Array.from({length:count},(_,i)=>ring?[Math.cos(i*2*Math.PI/count)*.8,Math.sin(i*2*Math.PI/count)*.8,0]:[(i-(count-1)/2)*.52,(i%2-.5)*.32,Math.sin(i)*.15]);
return <group position={center}>{points.map((p,i)=><Ball key={i} p={p} color={color}/>)}{points.slice(1).map((p,i)=><Stick key={i} a={points[i]} b={p}/>)}{ring&&<Stick a={points[count-1]} b={points[0]}/>}</group>;
}
function Ribbon({phase}:{phase:number}){
const curves=useMemo(()=>Array.from({length:phase===3?4:1},(_,j)=>{
 const points=Array.from({length:45},(_,i)=>{const t=i/44*Math.PI*5;return phase===0?new Vector3(i/44*4-2,0,0):phase===1?new Vector3(i/44*4-2,.52*Math.cos(t),.52*Math.sin(t)):new Vector3(Math.sin(t)*.9+Math.cos(j*Math.PI/2)*1.25,Math.cos(t*1.3)*.85+Math.sin(j*Math.PI/2)*.9,Math.sin(t*.7)*.75);});
 return new CatmullRomCurve3(points);
}),[phase]);
return <>{curves.map((curve,i)=><mesh key={i}><tubeGeometry args={[curve,80,.12,10,false]}/><meshStandardMaterial color={[teal,purple,blue,red][i]}/></mesh>)}</>;
}
function MovingParticles({count,speed,paused,color=gold}:{count:number;speed:number;paused:boolean;color?:string}){
const group=useRef<Group>(null);const time=useRef(0);
useFrame((_,dt)=>{if(!paused)time.current+=dt*speed; if(group.current)group.current.children.forEach((child,i)=>{const t=(time.current+i/count)%1;child.position.set(-2.5+t*5,1.2+Math.sin(t*6.28+i)*.25,Math.cos(i*2.4)*.45);});});
return <group ref={group}>{Array.from({length:count},(_,i)=><Ball key={i} p={[-2.5+i/Math.max(count,1)*5,1.2,0]} color={color} r={.09}/>)}</group>;
}
function Content({id,phase=0,amount=1,activity=0,mode="none",flags=[],paused}:{paused:boolean}&BioSceneProps){
if(id==="glycolysis")return <>{phase<2?<Chain count={6} ring/>:<><Chain count={3} center={[-1.4,0,0]}/><Chain count={3} center={[1.4,0,0]}/></>}{phase===1&&<><Ball p={[0,1.3,0]} color={gold}/><Ball p={[0,-1.3,0]} color={gold}/></>}{phase===3&&<>{[0,1,2,3].map(i=><Ball key={i} p={[-1.5+i,1.1,0]} color={gold} r={.15}/>)}{[0,1].map(i=><Ball key={i} p={[-.5+i,-1.1,0]} color={blue} r={.15}/>)}</>}<MovingParticles count={amount} speed={.25} paused={paused}/></>;
if(id==="tca-cycle")return <>{Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return <group key={i} position={[Math.cos(a)*1.6,0,Math.sin(a)*1.6]}><Ball p={[0,0,0]} r={i===phase ? .34 : .22} color={i===phase?gold:teal}/><Stick a={[0,0,0]} b={[Math.cos(a+Math.PI/3)*1.6-Math.cos(a)*1.6,0,Math.sin(a+Math.PI/3)*1.6-Math.sin(a)*1.6]}/></group>})}<Chain count={[6,5,4,4,4,4][phase]??6} center={[0,.6,0]} color={blue}/><MovingParticles count={amount} speed={.25} paused={paused}/></>;
if(id==="oxidative-phosphorylation")return <>{[-.45,.45].map(y=><mesh key={y} position={[0,y,0]}><boxGeometry args={[5.6,.14,2.1]}/><meshStandardMaterial color="#30536f" transparent opacity={.65}/></mesh>)}{[-2.1,-1.05,0,1.05].map((x,i)=><mesh key={x} position={[x,0,0]}><boxGeometry args={[.55,1.5,.65]}/><meshStandardMaterial color={[teal,purple,blue,red][i]}/></mesh>)}<mesh position={[2.2,0,0]}><cylinderGeometry args={[.3,.3,1.6,24]}/><meshStandardMaterial color={gold}/></mesh><Ball p={[2.2,-.95,0]} color={gold} r={.45}/><MovingParticles count={Math.round(activity*18)} speed={activity*.7} paused={paused}/></>;
if(id==="protein-structure")return <Ribbon phase={phase}/>;
if(id==="haemoglobin")return <>{[[-.65,.55,.4],[.65,.55,-.4],[-.65,-.55,-.4],[.65,-.55,.4]].map((p,i)=><group key={i} position={p as Vec}><Ball p={[0,0,0]} r={.72} color={i%2?purple:blue}/><mesh position={[0,0,.66]}><torusGeometry args={[.24,.065,12,24]}/><meshStandardMaterial color={red}/></mesh>{i<Math.round(activity*4)&&<><Ball p={[-.12,0,.85]} r={.12} color={red}/><Ball p={[.12,0,.85]} r={.12} color={red}/></>}</group>)}</>;
if(id==="enzyme-kinetics"||id==="enzyme-inhibition")return <>{Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return <Ball key={i} p={[Math.cos(a)*.85,Math.sin(a)*.85,-.15]} r={.55} color={teal}/>})}<Ball p={[0,0,.55]} r={.3} color={mode==="competitive"?red:gold}/>{mode==="noncompetitive"&&<Ball p={[-1.1,.45,.2]} color={red} r={.3}/>}<MovingParticles count={Math.round(amount)} speed={activity} paused={paused}/></>;
return <>{flags.map((ok,i)=><group key={i} position={[(i-(flags.length-1)/2)*1.7,0,0]}><Chain count={id==="vitamin-d"?4:3} ring={id==="vitamin-d"} color={ok?teal:gray}/>{i<flags.length-1&&<Stick a={[.8,0,0]} b={[1.05,0,0]} color={ok&&flags[i+1]?gold:gray}/>}</group>)}<MovingParticles count={flags.every(Boolean)?6:0} speed={.25} paused={paused}/></>;
}
export function BioScene(props:BioSceneProps){
const [paused,setPaused]=useState(true),[reset,setReset]=useState(0);
return <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950 text-white"><div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"><span className="text-xs font-semibold text-teal-300">3D teaching model</span><div className="flex gap-2"><button type="button" className="rounded border border-slate-600 px-2 py-1 text-xs" onClick={()=>setPaused(p=>!p)}>{paused?"Play":"Pause"}</button><button type="button" className="rounded border border-slate-600 px-2 py-1 text-xs" onClick={()=>setReset(n=>n+1)}>Reset camera</button></div></div><div className="h-[280px] w-full sm:h-[350px]" role="img" aria-label={props.id+" interactive 3D teaching schematic"}><Canvas key={reset} camera={{position:[5,3.2,6],fov:42}} dpr={[1,1.5]} fallback={<p className="p-4">3D requires WebGL. The simulation controls and readouts remain available below.</p>}><color attach="background" args={["#071525"]}/><ambientLight intensity={1.2}/><directionalLight position={[4,6,5]} intensity={2}/><directionalLight position={[-3,1,-4]} intensity={1} color="#8abfff"/><Content {...props} paused={paused}/><OrbitControls enablePan={false} minDistance={3} maxDistance={14}/></Canvas></div><p className="px-3 py-2 text-xs text-slate-300">Drag to rotate · scroll or pinch to zoom. Stylized geometry, not experimentally resolved molecular structures. Particle motion is illustrative.</p></div>;
}
