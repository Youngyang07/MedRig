import type { Metadata } from "next";

import { Dashboard } from "@/components/ui/Dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Your MedRig dashboard — every area you study, your revision queue, and the tools shared across all of them.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Learning dashboard
        </h1>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
          Everything you study, in one place.
        </p>
      </div>
      <Dashboard />
    </div>
  );
}
