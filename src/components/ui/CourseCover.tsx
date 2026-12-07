"use client";
import Image from "next/image";
import {useState} from "react";
import {COURSE_COVERS} from "@/lib/course-covers";
import sources from "@/lib/course-photo-sources.json";
import local from "@/lib/course-photo-local.json";
import type {SubjectId} from "@/lib/content-types";
export function CourseCover({subject,className}:{subject:SubjectId;className:string}){
 const source=sources.find(s=>s.subject===subject);
 const staged=(local as string[]).includes(subject);
 const [attempt,setAttempt]=useState(0);
 const photo=source&&(staged&&attempt===0?"/dashboard/photos/"+subject+".jpg":attempt<(staged?2:1)?source.url:null);
 const src=photo||COURSE_COVERS[subject];
 return <span className={"relative block overflow-hidden "+className} style={{backgroundImage:"url("+COURSE_COVERS[subject]+")",backgroundSize:"cover",backgroundPosition:"center"}}><Image key={src} src={src} alt="" fill unoptimized sizes="(max-width:640px) 50vw, 33vw" className="object-cover" onError={()=>{if(photo)setAttempt(a=>a+1)}}/></span>
}
