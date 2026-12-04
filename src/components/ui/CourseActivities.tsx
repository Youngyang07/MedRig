import { lessonUrl, type ReferenceLesson } from "@/lib/reference-types";

export function CourseActivities({ lessons }: { lessons: ReferenceLesson[] }) {
  const groups = new Map<string, ReferenceLesson[]>();
  for (const lesson of lessons) {
    const group = lesson.section;
    const previous = groups.get(group);
    if (previous) previous.push(lesson);
    else groups.set(group, [lesson]);
  }
  return (
    <section className="mt-8" aria-labelledby="more-labs">
      <h2 id="more-labs" className="text-2xl font-bold tracking-tight">Course activities</h2>
      <p className="mb-4 mt-1 text-sm">Explore guided processes, interactive labs, clinical cases and atlas lessons.</p>
      {[...groups].map(([group, entries]) => (
        <details key={group} className="border-b border-slate-300 py-3">
          <summary className="cursor-pointer font-semibold">{group} <span className="ml-1 text-xs font-normal">({entries.length})</span></summary>
          <ul className="mt-3 grid gap-2 pl-4 sm:grid-cols-2">
            {entries.map(lesson => <li key={lesson.id}><a className="text-sm underline hover:text-teal-700" href={lessonUrl(lesson)}>{lesson.title}</a></li>)}
          </ul>
        </details>
      ))}
    </section>
  );
}
