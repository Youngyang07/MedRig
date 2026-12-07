import Link from "next/link";
import type { Metadata } from "next";

import { StudyRoom } from "@/components/ui/StudyRoom";

export const metadata: Metadata = {
  title: "Study room",
  description:
    "Spaced-repetition revision over MedRig's structures and questions. Cards come back just before you would forget them.",
};

export default function StudyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Study room
        </h1>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
          Short sessions, spaced out. Each card comes back just before you would
          have forgotten it — grade yourself honestly and the schedule does the
          rest.
        </p>
      </div>
      <Link href="/study/revision" className="mb-5 inline-block rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white">Mind maps &amp; notes →</Link>
      <StudyRoom />
    </div>
  );
}
