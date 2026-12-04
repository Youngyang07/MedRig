"use client";

import Image from "next/image";
import { useState } from "react";
import { organUrl, type OrganRecord } from "@/lib/reference-types";

export function ModelGrid({ organs }: { organs: OrganRecord[] }) {
  const [query, setQuery] = useState("");
  const [body, setBody] = useState("");
  const [system, setSystem] = useState("");
  const systems = [...new Set(organs.map(organ => organ.system))].sort();
  const words = query.trim().toLowerCase().split(/\s+/);
  const visible = organs.filter(organ => (!body || organ.sex === body) && (!system || organ.system === system)
    && words.every(word => [organ.name, organ.id, organ.system].join(" ").toLowerCase().includes(word)));
  const field = "mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900";
  return (
    <section aria-labelledby="organ-models">
      <h2 id="organ-models" className="text-2xl font-bold">Organ models</h2>
      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-[2fr_1fr_1fr]">
        <label>Find a model<input type="search" value={query} onChange={event => setQuery(event.target.value)} className={field} placeholder="Search by organ or system" /></label>
        <label>Reference<select value={body} onChange={event => setBody(event.target.value)} className={field}>
          <option value="">Both bodies</option><option value="female">Female</option><option value="male">Male</option>
        </select></label>
        <label>System<select value={system} onChange={event => setSystem(event.target.value)} className={field}>
          <option value="">All systems</option>{systems.map(value => <option key={value}>{value}</option>)}
        </select></label>
      </div>
      <p role="status" className="my-4 text-sm">{visible.length} of {organs.length} models</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visible.map(organ => <li key={organ.sex + organ.id}>
          <a className="block h-full overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-900 hover:border-teal-600" href={organUrl(organ)}>
            <Image src={"/anatomy/previews/" + organ.sex + "/" + organ.id + ".webp"} alt="" width={236} height={236} unoptimized className="h-28 w-full bg-[#e7edeb] object-contain" />
            <div className="p-3"><strong className="block text-sm">{organ.name}</strong>
              <span className="text-xs capitalize text-slate-600">{organ.sex} · {organ.system}</span></div>
          </a></li>)}
      </ul>
    </section>
  );
}
