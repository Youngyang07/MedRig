import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  pulse: <path d="M1 13h5l2-5 3 10 3-16 4 20 2-10 2 2h5" />,
  home: <><path d="m2 11 10-9 10 9" /><path d="M5 10v11h14V10M10 21v-7h4v7" /></>,
  book: <><path d="M2 4c4-2 7-1 10 1 3-2 7-3 10-1v15c-3-1-7-1-10 1-3-2-7-2-10-1Z" /><path d="M12 5v15" /></>,
  cube: <><path d="m12 2 9 5v10l-9 5-9-5V7Z" /><path d="m3 7 9 5 9-5m-9 5v10" /></>,
  screen: <><rect x="2" y="3" width="20" height="15" rx="2" /><path d="m10 7 5 3.5-5 3.5ZM8 21h8" /></>,
  search: <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 6-1 7-3 9h18c-2-2-3-3-3-9ZM10 20a2 2 0 0 0 4 0" /></>,
  help: <><circle cx="12" cy="12" r="9.5" /><path d="M9.5 8.5A2.6 2.6 0 0 1 12 7c3 0 3.5 3.1 1.2 4.7-.9.6-1.2 1.1-1.2 2.3m0 3h.01" /></>,
  cap: <><path d="m1.5 8 10.5-5L22.5 8 12 13Z" /><path d="M5 10v6c4 4 10 4 14 0v-6m3-2v8" /></>,
  clock: <><circle cx="12" cy="12" r="9.5" /><path d="M12 6v6l5 3" /></>,
  chart: <><path d="M4 20v-5m5 5v-9m5 9V8m5 12V3" strokeWidth="2.8" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
};

export function DashboardIcon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox={name === "pulse" ? "0 0 28 24" : "0 0 24 24"} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
