import {mkdir,writeFile,readFile} from "node:fs/promises";
const dir=new URL("../public/molecules/",import.meta.url);await mkdir(dir,{recursive:true});
for(const id of ["1BNA","4HHB"]){try{
const r=await fetch("https://files.rcsb.org/download/"+id+".pdb",{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error("HTTP "+r.status);const pdb=await r.text();
const atoms=[];for(const line of pdb.split(/\r?\n/)){const record=line.slice(0,6).trim(),residue=line.slice(17,20).trim(),alt=line[16];if(record!=="ATOM"&&!(record==="HETATM"&&residue==="HEM"))continue;if(alt!==" "&&alt!=="A")continue;const xyz=[30,38,46].map(i=>Number(line.slice(i,i+8)));if(!xyz.every(Number.isFinite))continue;const element=line.slice(76,78).trim()||line.slice(12,16).trim()[0];if(element==="H")continue;atoms.push([...xyz,line[21],element,residue]);}
if(atoms.length<200)throw Error("Unexpected atom count "+atoms.length);await writeFile(new URL(id+".json",dir),JSON.stringify(atoms));console.log("[molecules] "+id+" "+atoms.length+" heavy atoms staged");
}catch(e){console.warn("[molecules] "+id+" not staged: "+e.message);}}
