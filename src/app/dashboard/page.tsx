import type { Metadata } from "next";
import { Dashboard } from "@/components/ui/Dashboard";
import { getReferenceCatalogue } from "@/lib/reference-catalogue";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your MedRig courses, study progress, 3D anatomy models and learning simulations.",
};

export default function DashboardPage() {
  return <Dashboard catalogue={getReferenceCatalogue()} />;
}
