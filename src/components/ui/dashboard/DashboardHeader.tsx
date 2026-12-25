"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DashboardIcon as Icon } from "./DashboardIcon";

const destinations = [
  ["Dashboard", "/dashboard", "home"], ["3D Anatomy", "/models", "cube"],
  ["Simulation Studio", "/simulations", "screen"], ["Animations", "/animations", "screen"], ["Molecular Atlas", "/molecular-atlas", "cube"], ["Cells & Microbes", "/cell-explorer", "cube"], ["Histology & Pathology", "/histology", "screen"], ["Clinical Cases", "/cases", "book"], ["Learning Journeys", "/journeys", "book"], ["Library", "/subjects", "book"], ["Knowledge Hub", "/knowledge", "book"], ["Academic Standards", "/academic-standards", "cap"],
  ["Assessments", "/quiz", "cap"], ["My Learning", "/study", "book"],
  ["Progress", "/dashboard#dashboard-progress-section", "chart"],
] as const;

export function DashboardSidebar() {
  const pathname = usePathname();
  return <aside className="student-sidebar">
    <Link className="student-brand" href="/dashboard" aria-label="MedRig dashboard"><Icon name="pulse" size={46} />MedRig</Link>
    <nav aria-label="Student navigation">{destinations.map(([title, href, icon]) =>
      <Link key={href} href={href} aria-current={(pathname === href || (href !== "/dashboard" && pathname.startsWith(href + "/"))) ? "page" : undefined}><Icon name={icon} size={27} /><span>{title}</span></Link>)}<Link href="/settings" aria-current={pathname === "/settings" ? "page" : undefined}><Icon name="help" size={27}/><span>Settings</span></Link></nav>
  </aside>;
}

export function DashboardToolbar({ query, onSearch, due }: {query: string; onSearch: (query: string) => void; due: number}) {
  const [open, setOpen] = useState<"reminders" | "help" | "profile" | null>(null);
  const tools = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => { if (!tools.current?.contains(event.target as Node) && !(event.target as Element).closest('.student-settings-link')) setOpen(null); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(null); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", escape); };
  }, [open]);
  return <div className="student-toolbar">
    <div className="student-search" role="search"><Icon name="search" size={20} />
      <input aria-label="Search courses, topics, models or simulations" type="search" placeholder="Search courses, topics, or simulations..." value={query}
        onChange={event => onSearch(event.target.value)} onKeyDown={event => { if (event.key === "Escape") onSearch(""); }} />
    </div>
    <div className="student-tools" ref={tools}>
      <button type="button" aria-label="Study reminders" aria-expanded={open === "reminders"} onClick={() => setOpen(open === "reminders" ? null : "reminders")}><Icon name="bell" size={25} />{due > 0 && <i />}</button>
      <button type="button" aria-label="Dashboard help" aria-expanded={open === "help"} onClick={() => setOpen(open === "help" ? null : "help")}><Icon name="help" size={25} /></button>
      <button type="button" aria-label="Student profile" aria-expanded={open === "profile"} onClick={() => setOpen(open === "profile" ? null : "profile")}><b>A</b><Icon name="chevron" size={16} /></button>
      {open && <section className="student-popover" aria-label={open}>
        {open === "reminders" && <><h2>Study reminders</h2><p>{due ? due + " previously reviewed cards are ready to revisit." : "You’re up to date on previously reviewed cards."}</p><Link href="/study">Open study room →</Link></>}
        {open === "help" && <><h2>Dashboard help</h2><p>Search by course, organ, or process. Course covers are illustrations. The anatomy lab opens reference meshes, and simulations play through teaching examples.</p><Link href="/models">Browse 3D models →</Link></>}
        {open === "profile" && <><h2>Your learning profile</h2><p>Your reviews and active study time are saved in this browser. Course progress measures cards you’ve reviewed.</p><Link href="/settings">Open settings →</Link></>}
      </section>}
    </div>
  </div>;
}
