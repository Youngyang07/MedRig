export interface OrganRecord {
  id: string;
  sex: "male" | "female";
  name: string;
  system: string;
}

export interface ReferenceLesson {
  id: string;
  title: string;
  course: string;
  section: string;
  atlasTopic?: string;
}

export interface ReferenceCatalogue {
  organs: OrganRecord[];
  lessons: ReferenceLesson[];
  surfaces: Partial<Record<"male" | "female", number>>;
}

export function lessonUrl(lesson: ReferenceLesson) {
  const params = new URLSearchParams({ course: lesson.course });
  if (lesson.atlasTopic) {
    params.set("topic", lesson.atlasTopic);
    return "/reference/MedRig-Atlas.html?" + params;
  }
  params.set("lesson", lesson.id);
  return "/reference/index.html?" + params;
}

export function organUrl(organ: OrganRecord) {
  return "/anatomy/index.html?" + new URLSearchParams({ body: organ.sex, organ: organ.id });
}
