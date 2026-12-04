import type { Metadata } from "next";
import Link from "next/link";

import { Explorer } from "@/components/ui/Explorer";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "Rotate an interactive 3D human body, switch systems on and off, and click any structure to read about it at your study level.",
};

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-5">
      <div className="mb-4">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Explore the body
        </h1>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
          Toggle systems, rotate the model, and click a structure. Descriptions follow
          your selected study level.
        </p>
      </div>
      <Link href="/models" className="mb-4 inline-block font-semibold text-teal-700 underline dark:text-teal-300">Browse the full 3D model library →</Link>
      <Explorer />
    </div>
  );
}
