import type { Metadata } from "next";
import Link from "next/link";
import {CourseCover} from "@/components/ui/CourseCover";

import {COURSE_YEARS} from "@/lib/course-years";
import { SUBJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Subjects",
  description:
    "Explore medicine, nursing, anatomy, biochemistry, genetics, biotechnology, microbiology, pharmacology and pharmacy in one learning library.",
};

export default function SubjectsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Subjects
        </h1>
        <p className="mt-0.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Explore all {SUBJECTS.length} disciplines in one unified learning library.
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {SUBJECTS.map((subject) => {
          const entries = subject.topics.reduce((n, t) => n + t.entries.length, 0);
          return (
            <li key={subject.id}>
              <Link
                href={`/subjects/${subject.id}`}
                className="flex h-full flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
              >
                <CourseCover subject={subject.id} className="h-32 w-full rounded-lg sm:h-36"/>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <h2 className="font-semibold text-slate-900 dark:text-white">
                    {subject.name}
                  </h2>
                  {subject.hasModel && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      3D model
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {subject.tagline}
                </p>
                <p className="mt-auto pt-1 text-[11px] text-slate-500 dark:text-slate-500">
                  {COURSE_YEARS[subject.id].length} years · {subject.topics.length} topics · {entries} lessons
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
