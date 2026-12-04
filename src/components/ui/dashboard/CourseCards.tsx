import Link from "next/link";
import Image from "next/image";
import { subjectProgress, topicProgress } from "@/lib/study/session";
import type { StudyData } from "@/lib/study/store";
import type { LearningLevel } from "@/lib/content-types";
import { DashboardIcon as Icon } from "./DashboardIcon";

const courses = [
  { title: "The Human Heart", category: "Cardiovascular system", about: "Anatomy, function, blood flow, and key clinical correlations.", image: "heart", subject: "anatomy", topic: "cardiovascular" },
  { title: "DNA and Gene Expression", category: "Genetics", about: "From DNA structure to gene regulation and clinical applications.", image: "genetics", subject: "genetics", topic: "molecular-genetics" },
  { title: "Core Biochemistry", category: "Biochemistry", about: "Key molecules, metabolic pathways, and their relevance in health and disease.", image: "biochemistry", subject: "biochemistry", topic: null },
] as const;

export function CourseCards({data, level, now}: { data: StudyData; level: LearningLevel; now: number }) {
  const subjects = subjectProgress(data, level, now);
  return <section aria-labelledby="dashboard-learning" className="student-learning">
    <div className="student-section-head"><h2 id="dashboard-learning">Continue learning</h2><Link href="/subjects">View all courses <Icon name="arrow" size={17}/></Link></div>
    <ul className="student-courses">{courses.map(course => {
      const status = course.topic ? topicProgress(data, level, course.subject, now).find(t => t.id === course.topic) : subjects.find(s => s.id === course.subject);
      const total = status?.total ?? 0;
      const seen = status ? Math.round((status.known + status.learning) * total) : 0;
      const percent = total ? Math.round(seen / total * 100) : 0;
      const href = "/subjects/" + course.subject + (course.topic ? "#topic-" + course.topic : "");
      return <li key={course.image}>
        <Link href={href} tabIndex={-1} aria-hidden="true"><Image unoptimized alt="" width={362} height={146} src={"/dashboard/" + course.image + "-course.webp"} /></Link>
        <div className="student-course-info"><p className="student-category">{course.category}</p><h3><Link href={href}>{course.title}</Link></h3>
          <p className="student-description">{course.about}</p>
          <div className="student-course-progress"><progress value={percent} max={100} aria-label={course.title + " review progress"}/><span>{percent}%</span></div>
          <div className="student-course-foot"><span><Icon name="screen" size={18} />{seen} of {total} cards reviewed</span><Link className="student-continue" href={href}>{seen ? "Continue" : "Start"} <Icon name="arrow" size={16}/></Link></div>
        </div>
      </li>;
    })}</ul>
  </section>;
}
