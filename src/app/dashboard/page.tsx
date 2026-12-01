import type { Metadata } from "next";

import { Dashboard } from "@/components/ui/Dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Your MedRig dashboard — every area you study, your revision queue, and the tools shared across all of them.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
      <Dashboard />
    </div>
  );
}
