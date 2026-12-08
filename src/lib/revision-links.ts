export type RevisionLevel = "module" | "topic" | "lesson";

export function moduleRevisionId(year: number, title: string) {
  return year + "-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export function revisionHref(level: RevisionLevel, course: string, item: string) {
  return "/study/revision#" + new URLSearchParams({ level, course, item });
}

export function syllabusRevisionId(moduleId: string, title: string) {
  return moduleId + "/" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}
