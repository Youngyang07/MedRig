"use client";
import dynamic from "next/dynamic";
import type { CellExplorerProps } from "./CellExplorer";

/** Loads the WebGL explorer only in the browser. */
export const CellExplorerLoader = dynamic<CellExplorerProps>(() => import("./CellExplorer").then(m => m.CellExplorer), {
  ssr: false,
  loading: () => <p role="status" className="rounded-2xl bg-slate-950 p-6 text-sm text-slate-300">Loading the 3D cell explorer…</p>,
});
