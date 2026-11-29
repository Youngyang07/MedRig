"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LevelSwitcher } from "@/components/ui/useLevel";

const LINKS = [
  { href: "/explore", label: "Explore" },
  { href: "/physiology", label: "Physiology" },
  { href: "/study", label: "Study" },
  { href: "/quiz", label: "Quiz" },
] as const;

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:gap-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span
            aria-hidden
            className="grid h-6 w-6 place-items-center rounded-md bg-slate-900 text-[11px] font-bold text-white dark:bg-white dark:text-slate-900"
          >
            M
          </span>
          <span className="text-slate-900 dark:text-white">MedRig</span>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          {LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2.5 py-1.5 transition-colors ${
                  active
                    ? "bg-slate-100 font-medium text-slate-900 dark:bg-slate-800 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden sm:block">
          <LevelSwitcher compact />
        </div>
      </div>
    </header>
  );
}
