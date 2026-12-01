import type { Metadata } from "next";

import { Quiz } from "@/components/ui/Quiz";

export const metadata: Metadata = {
  title: "Quiz",
  description:
    "Self-test on anatomy and physiology, with questions pitched to your study level and an explanation for every answer.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Test yourself
        </h1>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
          Questions are filtered to your study level. Every answer comes with an
          explanation — read it even when you got it right.
        </p>
      </div>
      <Quiz />
    </div>
  );
}
