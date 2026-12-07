import {GENETICS_LABS} from "@/lib/genetics-labs";
import {BIOCHEMISTRY_LABS} from "@/lib/biochemistry-labs";
import {MICRO_LABS} from "@/lib/microbiology-labs";
import {PHYSIOLOGY_MODULES} from "@/lib/content/physiology";
export const SIMULATION_REGISTRY=[
 ...GENETICS_LABS.map(l=>({id:l.id,subject:"genetics" as const,topic:l.topic,name:l.name,description:l.description,format:"Interactive model"})),
 ...BIOCHEMISTRY_LABS.map(l=>({id:l.id,subject:"biochemistry" as const,topic:l.topic,name:l.name,description:l.description,format:"3D teaching model"})),
 ...MICRO_LABS.map(l=>({id:l.id,subject:"microbiology" as const,topic:l.topic,name:l.name,description:l.description,format:"3D teaching model"})),
 ...PHYSIOLOGY_MODULES.map(l=>({id:l.id,subject:"physiology" as const,topic:l.topic,name:l.name,description:l.tagline,format:"Guided simulation"}))
];
export type SimulationRecord=typeof SIMULATION_REGISTRY[number];
export function simulationHref(l:SimulationRecord){return l.subject==="physiology"?"/physiology/"+l.id:"/simulations/"+l.subject+"/"+l.id;}
export function findSimulation(subject:string,id:string){return SIMULATION_REGISTRY.find(l=>l.subject===subject&&l.id===id);}
