"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Link from "next/link";
import { DashboardSidebar } from "./dashboard/DashboardHeader";

export function SiteNav({children}: {children: ReactNode}) {
  const pathname = usePathname();
  if (pathname === "/dashboard") return <main className="flex-1">{children}</main>;
  return <div className="student-dashboard integrated-shell flex-1">
    <DashboardSidebar />
    <div className="student-main">
      <header className="student-toolbar integrated-toolbar">
        <Link href="/dashboard" className="integrated-back">← Dashboard</Link>
        <span>MedRig learning workspace</span>
      </header>
      <main className="integrated-content">{children}</main>
    </div>
  </div>;
}
