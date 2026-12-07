// Stage photos into the deployment so browsers do not depend on third-party image hosts.
import {readFile,writeFile,mkdir,stat} from "node:fs/promises";
import {resolve} from "node:path";
const root=process.cwd();
const sources=JSON.parse(await readFile(resolve(root,"src/lib/course-photo-sources.json"),"utf8"));
const dir=resolve(root,"public/dashboard/photos");
await mkdir(dir,{recursive:true});
let sharp;try{sharp=(await import("sharp")).default;}catch{console.warn("[course-photos] sharp unavailable; using validated JPEG originals");}
await Promise.all(sources.map(async s=>{
 const target=resolve(dir,s.subject+".jpg");
 try{
   const response=await fetch(s.url,{signal:AbortSignal.timeout(18000),headers:{"User-Agent":"MedRig course cover staging (https://github.com/Youngyang07/MedRig)"}});
   if(!response.ok)throw Error("HTTP "+response.status);
   const bytes=Buffer.from(await response.arrayBuffer());
   if(bytes.length>20_000_000||bytes.length<1024||bytes[0]!==255||bytes[1]!==216)throw Error("Invalid or oversized JPEG");
   const out=sharp?await sharp(bytes).rotate().resize({width:1440,height:660,fit:"cover",position:"centre",withoutEnlargement:true}).jpeg({quality:86,mozjpeg:true}).toBuffer():bytes;
   await writeFile(target,out);
   console.log("[course-photos] staged "+s.subject+" ("+out.length+" bytes)");
 }catch(error){
   // Keep cached images if present; otherwise the browser uses the credited
   // source with a local illustration beneath it. Asset failures are nonfatal.
   console.warn("[course-photos] "+s.subject+": "+error.message);
 }
})); 
const available=[];for(const s of sources){try{if((await stat(resolve(dir,s.subject+".jpg"))).size>1024)available.push(s.subject);}catch{}}
await writeFile(resolve(root,"src/lib/course-photo-local.json"),JSON.stringify(available)+"\n");
console.log("[course-photos] "+available.length+"/"+sources.length+" locally staged");
