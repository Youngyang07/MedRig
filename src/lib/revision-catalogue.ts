import { ALL_ENTRIES, SUBJECTS } from "@/lib/content";
import { PHYSIOLOGY_MODULES } from "@/lib/content/physiology";
import { atLevel, type Entry, type Topic } from "@/lib/content-types";
import { getChapter } from "@/lib/content/detailed-chapters";
import { CURRICULUM_DESIGN } from "@/lib/curriculum-design";
import { yearOfTopic } from "@/lib/course-years";
import syllabusNotes from "@/lib/syllabus-revision.json";
import { MODULE_REVISION_NOTES } from "@/lib/module-revision-notes";
import { moduleRevisionId, revisionHref, syllabusRevisionId, type RevisionLevel } from "@/lib/revision-links";

export interface RevisionBranch {
  title: string;
  text: string[];
  answer?: string;
  links?: { name: string; href: string }[];
}
interface Resource {
  id: string;
  course: string;
  year: number;
  name: string;
  context: string;
  level: RevisionLevel;
  source: string;
  entry?: Entry;
  branches: () => RevisionBranch[];
}

const readerLink = (entry: Entry) => "/subjects/" + entry.subject + "#entry-" + entry.id;
const topicOverview = (topic: Topic) => atLevel(topic.overview, topic.subject === "nursing" ? "nursing" : "mbbs");
function lessonNote(entry: Entry): RevisionBranch {
  const chapter = getChapter(entry.id);
  const note = chapter?.foundations ?? atLevel(entry.description, entry.subject === "nursing" ? "nursing" : "mbbs");
  return { title: entry.name, text: [...new Set([entry.summary, note].filter(Boolean))],
    links: [{ name: "Open lesson map", href: revisionHref("lesson", entry.subject, entry.id) }] };
}

function makeCatalogue() {
  const items: Resource[] = [];
  const topicNotes = new Map(syllabusNotes.flatMap(card => card.topics.map(name => [name.toLowerCase(), card.note] as const)));
  const namedLessons = new Map(ALL_ENTRIES.map(entry => [entry.name.toLowerCase(), entry]));

  for (const subject of SUBJECTS) {
    const course = subject.id;
    const coursePath = "/subjects/" + course;
    for (const topic of subject.topics) {
      const year = yearOfTopic(course, topic.id);
      items.push({ id: topic.id, course, year, name: topic.name, level: "topic", context: subject.name,
        source: coursePath + "#topic-" + topic.id,
        branches: () => [{title:"Overview", text:[topicOverview(topic)]}, ...topic.entries.map(lessonNote)] });
      for (const entry of topic.entries) {
        items.push({ id: entry.id, course, year, name: entry.name, level: "lesson", context: topic.name,
          source: readerLink(entry), entry, branches: () => [] });
      }
    }
    for (const yearPlan of CURRICULUM_DESIGN[course]) {
      const year = yearPlan.year;
      for (const block of yearPlan.modules) {
        const id = moduleRevisionId(year, block.title);
        const topics = subject.topics.filter(topic => block.topicIds.includes(topic.id));
        const entries = topics.flatMap(topic => topic.entries);
        const byName = new Map(entries.map(entry => [entry.name.toLowerCase(), entry]));
        const brief = MODULE_REVISION_NOTES[block.title];
        const overview = brief?.[0] ?? topics.map(topicOverview).join("\n\n");
        const moduleLink = { name: "Open module map", href: revisionHref("module",course,id) };
        const syllabusLinks = block.subtopics.map(name => ({
          name, href: revisionHref("topic", course, syllabusRevisionId(id,name))
        }));
        items.push({ id, course, year, name: block.title, context: subject.name, level: "module",
          source: coursePath + "#year-" + year, branches: () => [
            {title:"Core idea", text:[overview]},
            {title:"Syllabus topics", text:[block.subtopics.length + " topics in " + block.title + "."], links:syllabusLinks},
            ...topics.map(topic => ({title:topic.name, text:[topicOverview(topic)],
              links:[{name:"Open topic map", href:revisionHref("topic",course,topic.id)}]})),
            ...(brief ? [{title:"Apply the idea", text:[brief[1]]}] : []),
            {title:"Year objectives", text:[yearPlan.outcome, yearPlan.practical, yearPlan.assessment]},
          ] });
        for (const name of block.subtopics) {
          const entry = byName.get(name.toLowerCase()) ?? namedLessons.get(name.toLowerCase());
          const note = topicNotes.get(name.toLowerCase());
          const topic = topics.find(t => t.name.toLowerCase() === name.toLowerCase());
          items.push({ id:syllabusRevisionId(id,name), course, year, name, level:"topic", context:block.title,
            source:entry ? readerLink(entry) : coursePath + "#year-" + year,
            branches: () => [
              ...(entry ? [lessonNote(entry)] : []),
              ...(note ? [{title:name, text:[note]}] : []),
              ...(topic && !entry && !note ? [{title:topic.name,text:[topicOverview(topic)],links:[
                {name:"Open topic overview",href:revisionHref("topic",course,topic.id)}]}] : []),
              {title:"Module context",text:[overview],links:[moduleLink]},
              {title:"Related syllabus topics",text:["Other topics in " + block.title + "."],links:syllabusLinks.filter(l=>l.name!==name)},
              ...(brief ? [{title:"Module recall",text:[brief[1]]}] : []),
            ] });
        }
      }
    }
  }
  for (const simulation of PHYSIOLOGY_MODULES) {
    items.push({ id:"physiology-" + simulation.id, course:"anatomy", year:yearOfTopic("anatomy",simulation.topic),
      name:simulation.name, level:"module", context:"Physiology simulation", source:"/physiology/" + simulation.id,
      branches:()=>[{title:"Overview",text:[atLevel(simulation.overview,"mbbs")]}, ...simulation.steps.map(step=>({
        title:step.title, text:[atLevel(step.detail,"mbbs"), ...Object.entries(step.readouts ?? {}).map(([label,value])=>label+" · "+value)]
      }))] });
  }
  return items;
}
export const REVISION_CATALOGUE = makeCatalogue();
