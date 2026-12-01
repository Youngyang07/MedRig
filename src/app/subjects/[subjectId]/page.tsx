import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SubjectBrowser } from "@/components/ui/SubjectBrowser";
import { SUBJECTS, getSubject } from "@/lib/content";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subjectId: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subjectId: string }>;
}): Promise<Metadata> {
  const { subjectId } = await params;
  const subject = getSubject(subjectId);
  if (!subject) return { title: "Subject not found" };
  return { title: subject.name, description: subject.tagline };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subjectId: string }>;
}) {
  const { subjectId } = await params;
  const subject = getSubject(subjectId);
  if (!subject) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <nav className="mb-3 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/subjects" className="hover:text-slate-900 dark:hover:text-white">
          Subjects
        </Link>
        <span aria-hidden> / </span>
        <span className="text-slate-700 dark:text-slate-300">{subject.name}</span>
      </nav>

      <div className="mb-4 flex flex-wrap items-baseline gap-3">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {subject.name}
        </h1>
        {subject.hasModel && (
          <Link
            href="/explore"
            className="text-xs text-slate-500 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            Open the 3D model
          </Link>
        )}
      </div>

      <SubjectBrowser subject={subject} />
    </div>
  );
}
