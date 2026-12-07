"use client";

import Image from "next/image";
import {COURSE_COVERS} from "@/lib/course-covers";
import {ANIMATIONS,animationHref} from "@/lib/animations/registry";
import { JourneyCards } from "@/components/ui/JourneyCards";
import { SIMULATION_REGISTRY, simulationHref } from "@/lib/simulation-registry";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

import { ModulePlayer } from "@/components/ui/ModulePlayer";
import { DashboardSidebar, DashboardToolbar } from "./dashboard/DashboardHeader";
import { CourseCards } from "./dashboard/CourseCards";
import { DashboardIcon as Icon } from "./dashboard/DashboardIcon";
import { lessonUrl, organUrl, type ReferenceCatalogue } from "@/lib/reference-types";
import { useLevel } from "@/components/ui/useLevel";
import { ALL_TOPICS, SUBJECTS, getSubject, getTopic, searchEntries } from "@/lib/content";
import { PHYSIOLOGY_MODULES } from "@/lib/content/physiology";
import { getNow, getServerNow, subscribeClock } from "@/lib/study/clock";
import { getServerSnapshot, getSnapshot, subscribe } from "@/lib/study/store";
import { recentlyReviewed, reviewHistory, studyInsights } from "@/lib/study/insights";
import { link, panel } from "@/components/ui/dashboard/styles";
import { ActivityChart } from "@/components/ui/dashboard/ActivityChart";
import { DueForecast } from "@/components/ui/dashboard/DueForecast";
import { MasterySpread } from "@/components/ui/dashboard/MasterySpread";
import { RecentList } from "@/components/ui/dashboard/RecentList";

const Explorer = dynamic(() => import("@/components/ui/Explorer").then((mod) => mod.Explorer), {
  loading: () => <p role="status">Loading the anatomy explorer…</p>,
});

const explorer = {
  label: "3D anatomy explorer",
  detail: "Rotate the human body, isolate systems, and select structures.",
  href: "/explore",
};
const featuredSimulation = PHYSIOLOGY_MODULES.find((module) => module.id === "cardiac-cycle");

function findResults(query: string, catalogue: ReferenceCatalogue) {
  const matches = (...fields: string[]) =>
    fields.some((field) => field.toLowerCase().includes(query));

  return [
    ...SUBJECTS.filter((area) => matches(area.name, area.tagline)).map((area) => ({
      label: area.name, detail: area.kind === "programme" ? "Programme" : "Subject",
      href: `/subjects/${area.id}`,
    })),
    ...ALL_TOPICS.filter((topic) => matches(topic.name, topic.tagline)).map((topic) => ({
      label: topic.name, detail: getSubject(topic.subject)?.name ?? "Topic",
      href: `/subjects/${topic.subject}#topic-${topic.id}`,
    })),
    ...SIMULATION_REGISTRY.filter(l=>matches(l.name,l.description,l.subject,"simulation")).map(l=>({label:l.name,detail:l.subject+" · "+l.format,href:simulationHref(l)})),
    ...ANIMATIONS.filter(a=>matches(a.title,a.subject,"animation")).map(a=>({label:a.title,detail:a.subject+" · Animation",href:animationHref(a)})),
    ...(matches(explorer.label, explorer.detail, "model atlas") ? [explorer] : []),
    ...catalogue.organs.filter(organ => matches(organ.name, organ.id, organ.system)).map(organ => ({
      label: organ.name, detail: "3D model · " + organ.sex, href: organUrl(organ),
    })),
    ...catalogue.lessons.filter(lesson => matches(lesson.title, lesson.course, lesson.section)).map(lesson => ({
      label: lesson.title, detail: lesson.section, href: lessonUrl(lesson),
    })),
    ...searchEntries(query).map((entry) => ({
      label: entry.name, detail: getTopic(entry.topic)?.name ?? "Lesson",
      href: `/subjects/${entry.subject}#entry-${encodeURIComponent(entry.id)}`,
    })),
  ];
}

export function Dashboard({ catalogue }: { catalogue: ReferenceCatalogue }) {
  const { level } = useLevel();
  const [activeLab, setActiveLab] = useState<"anatomy" | "simulation" | null>(null);
  const [simulationId, setSimulationId] = useState(featuredSimulation?.id);
  const simulation = PHYSIOLOGY_MODULES.find((module) => module.id === simulationId);
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = useSyncExternalStore(subscribeClock, getNow, getServerNow);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const [showAll, setShowAll] = useState(false);
  const results = query ? findResults(query, catalogue) : [];

  // Projections over the same store the stats above read, so nothing
  // here can drift from the figures beside it.
  const history = reviewHistory(data, now);
  const insights = studyInsights(data, level, now);
  const recent = recentlyReviewed(data, now);

  const seen = insights.total - insights.unseen;
  const percent = insights.total ? Math.round(seen / insights.total * 100) : 0;

  return (
    <div className="student-dashboard">
      <DashboardSidebar />
      <div className="student-main">
        <DashboardToolbar query={search} onSearch={value => { setSearch(value); setShowAll(false); }} due={insights.overdue} />
        <div className="student-content">
      {query ? (
        <section aria-labelledby="dashboard-results">
          <h2 id="dashboard-results" className="font-display text-2xl">Search results</h2>
          <p role="status" className="mb-3 text-sm text-slate-600 dark:text-slate-400">
            {results.length ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "No matches. Try a subject, topic, or simulation."}
          </p>
          {results.length > 0 && (
            <ul className={`${panel} divide-y divide-slate-200 dark:divide-slate-700`}>
              {(showAll ? results : results.slice(0, 12)).map((result, index) => (
                <li key={`${result.href}:${result.label}:${index}`}>
                  <a href={result.href} className="block rounded-md px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800">
                    <span className="block font-semibold">{result.label}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">{result.detail}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {results.length > 12 && (
            <button type="button" onClick={() => setShowAll(!showAll)} className={`${link} mt-3 text-sm`}>
              {showAll ? "Show fewer results" : "Show all results"}
            </button>
          )}
        </section>
      ) : (
        <>
          <section className="medrig-welcome" aria-labelledby="medrig-welcome-title"><div><p className="medrig-eyebrow">YOUR MEDICAL LEARNING WORKSPACE · VERSION 1.0</p><h1 id="medrig-welcome-title">Discover science.<br/>Understand life.</h1><p>Explore the human body, investigate molecular mechanisms and connect science to clinical practice.</p><div className="medrig-actions"><Link href="/simulations">Open Simulation Studio →</Link><Link href="/animations">Watch scientific animations</Link><Link href="/journeys">Start a learning journey</Link></div></div><div className="medrig-orbit" aria-hidden="true"><span/><span/><span/><Icon name="pulse" size={76}/></div></section><div className="medrig-cycle" aria-label="MedRig learning method">{["Explore","Understand","Simulate","Apply","Master"].map((stage,i)=><span key={stage}><b>{String(i+1).padStart(2,"0")}</b>{stage}</span>)}</div>
          <dl className="student-stats" aria-label="Study activity">
            <div><span className="stat-icon"><Icon name="cap" size={35}/></span><div><dt>Courses</dt><dd>{SUBJECTS.length}</dd></div></div>
            <div><span className="stat-icon"><Icon name="cube" size={34}/></span><div><dt>3D Models</dt><dd>{catalogue.organs.length}</dd></div></div>
            <div><span className="stat-icon"><Icon name="screen" size={34}/></span><div><dt>Simulations</dt><dd>{SIMULATION_REGISTRY.length}</dd></div></div>
            <div><span className="stat-icon"><Icon name="chart" size={35}/></span><div><dt>Progress</dt><dd>{percent}% <progress value={percent} max={100} aria-label="Course cards reviewed"/></dd></div></div>
          </dl>
          <section id="dashboard-disciplines" aria-labelledby="dashboard-disciplines-heading">
            <h2 id="dashboard-disciplines-heading" className="dashboard-section-title">Explore disciplines</h2>
            <ul className="discipline-grid">
              {[...SUBJECTS].sort((a,b) => ["mbbs","nursing","biochemistry","genetics","biotechnology","microbiology","pharmacology","pharmacy","anatomy"].indexOf(a.id) - ["mbbs","nursing","biochemistry","genetics","biotechnology","microbiology","pharmacology","pharmacy","anatomy"].indexOf(b.id)).map(subject => (
                <li key={subject.id}>
                  <Link href={`/subjects/${subject.id}`} className="discipline-card">
                    <div className={`discipline-cover discipline-${subject.id}`} aria-hidden="true"><Image src={COURSE_COVERS[subject.id]} alt="" width={720} height={330} unoptimized className="discipline-cover-image"/></div>
                    <h3>{subject.name}</h3>
                    <p>{{mbbs:"Medicine & clinical sciences",nursing:"Clinical skills & patient care",biochemistry:"Molecules & metabolism",genetics:"DNA & inheritance",biotechnology:"Virtual laboratories",microbiology:"Microbes & virtual microscopy",anatomy:"Interactive human body",pharmacology:"Drug action & therapeutic mechanisms",pharmacy:"Medicines, formulation & patient safety"}[subject.id]}</p>
                    <span className="discipline-action">Explore <Icon name="arrow" size={16}/></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="student-hero" aria-labelledby="dashboard-hero">
            <div className="student-hero-art" aria-hidden="true" />
            <div className="student-hero-copy">
              <p>Featured exploration</p>
              <h2 id="dashboard-hero">Explore the<br/>human heart</h2>
              <span>A 3D, interactive journey through the heart’s anatomy, physiology, and clinical relevance.</span>
              <a href={catalogue.organs.length ? "/anatomy/index.html?body=male&organ=heart" : "/explore"} className="student-explore">Explore now <Icon name="arrow" size={19}/></a>
            </div>
          </section>
          <section aria-labelledby="medrig-journeys"><h2 id="medrig-journeys" className="dashboard-section-title">Connected learning journeys</h2><JourneyCards compact/><Link href="/journeys" className="mt-3 inline-block font-semibold text-teal-700 dark:text-teal-300">Explore all journeys →</Link></section>
          <CourseCards data={data} level={level} now={now} />
          <section id="dashboard-progress-section" aria-labelledby="dashboard-progress">
            <h2 id="dashboard-progress" className="font-display mb-3 text-3xl">Your progress</h2>
            {/* The two charts pair as a row; the spread bar and the recent
                list are short and full-width, so they do not get stretched
                to match a taller neighbour. */}
            <div className="grid gap-3 sm:grid-cols-2">
              <ActivityChart history={history} />
              <DueForecast
                forecast={insights.forecast}
                overdue={insights.overdue}
                unseen={insights.unseen}
              />
            </div>
            <div className="mt-3 grid gap-3">
              <MasterySpread spread={insights.spread} total={insights.total} />
              <RecentList items={recent} now={now} />
            </div>
          </section>

          <section aria-labelledby="dashboard-practice">
            <h2 id="dashboard-practice" className="font-display mb-3 text-3xl">Practice and explore</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <article className={`${panel} p-4`}>
                <h3 className="font-display text-2xl">3D Anatomy Lab</h3>
                <p className="mt-1 text-sm">Rotate a teaching model or open the full reference collection.</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <button type="button" className={link} aria-expanded={activeLab === "anatomy"} aria-controls="dashboard-anatomy" onClick={() => setActiveLab(activeLab === "anatomy" ? null : "anatomy")}>{activeLab === "anatomy" ? "Close explorer" : "Explore here"}</button>
                  <Link href="/models" className={link}>All 3D models</Link>
                </div>
              </article>
              {featuredSimulation && (
                <article className={`${panel} p-4`}>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Guided simulation · {featuredSimulation.steps.length} steps
                  </p>
                  <h3 className="mt-1 font-display text-2xl">{featuredSimulation.name}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{featuredSimulation.tagline}</p>
                  <p className="mt-2 text-sm">First phase · {featuredSimulation.steps[0].title}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <button
                      type="button"
                      aria-expanded={activeLab === "simulation"}
                      aria-controls="dashboard-simulation"
                      onClick={() => setActiveLab(activeLab === "simulation" ? null : "simulation")}
                      className={link}
                    >
                      {activeLab === "simulation" ? "Close simulation" : "Run a simulation here"}
                    </button>
                    <Link href="/physiology" className={link}>All simulations</Link>
                  </div>
                </article>
              )}
              <article className={`${panel} p-4`}>
                <h3 className="font-display text-2xl">Study room</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Review your due cards with spaced repetition, or test yourself with a quiz.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  <Link href="/study" className={link}>Start revising</Link>
                  <Link href="/quiz" className={link}>Open quiz</Link>
                </div>
              </article>
            </div>
          </section>
          <section id="dashboard-anatomy" aria-label="Interactive 3D anatomy" hidden={activeLab !== "anatomy"}>
            {activeLab === "anatomy" && <Explorer />}
          </section>
          <section
            id="dashboard-simulation"
            aria-label="Interactive simulation"
            hidden={activeLab !== "simulation"}
          >
            {activeLab === "simulation" && simulation && (
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <label className="block min-w-0 text-sm font-semibold">
                    Simulation
                    <select
                      value={simulation.id}
                      onChange={(event) => setSimulationId(event.target.value)}
                      className={`${panel} mt-1 block max-w-full px-3 py-2 font-normal`}
                    >
                      {PHYSIOLOGY_MODULES.map((module) => (
                        <option key={module.id} value={module.id}>{module.name}</option>
                      ))}
                    </select>
                  </label>
                  <Link href={`/physiology/${simulation.id}`} className={`${link} text-sm`}>
                    Open full simulation
                  </Link>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  This guided teaching simulation uses an illustrative model and readouts.
                </p>
                <ModulePlayer key={simulation.id} module={simulation} />
              </div>
            )}
          </section>
        </>
      )}
        </div>
      </div>
    </div>
  );
}
