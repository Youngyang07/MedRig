"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

import { getTopic } from "@/lib/content";
import type { AnatomyTopicId, BodySystem } from "@/lib/content-types";

/**
 * The body, on the dashboard.
 *
 * Loaded on a click rather than on mount. The model is a few megabytes
 * and this app is built for patchy connections, so a student who opens
 * the dashboard to check what is due should not pay for geometry they
 * did not ask for. Once they do ask, it is the same viewer the
 * explorer uses, not a second implementation.
 */
const AnatomyViewer = dynamic(
  () => import("@/components/viewer/AnatomyViewer").then((m) => m.AnatomyViewer),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full items-center justify-center text-[13px]"
        style={{ color: "var(--muted)" }}
      >
        Loading the 3D body…
      </div>
    ),
  },
);

const SPOTLIGHT: AnatomyTopicId[] = ["cardiovascular", "respiratory"];

export function BodySpotlight() {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>("heart");

  const systems = SPOTLIGHT.map((id) => getTopic(id)).filter(
    (t): t is BodySystem => t !== undefined,
  );

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[15px]" style={{ color: "var(--muted)" }}>
          The body
        </h2>
        <Link
          href="/explore"
          className="text-[12px] underline-offset-2 hover:underline"
          style={{ color: "var(--muted)" }}
        >
          Open the explorer
        </Link>
      </div>

      <div
        className="mt-3 overflow-hidden rounded-xl border"
        style={{ borderColor: "var(--rule)" }}
      >
        {open ? (
          <div className="relative h-[320px]">
            <AnatomyViewer
              systems={systems}
              selectedId={selectedId}
              showLabels={false}
              showShell
              onSelect={setSelectedId}
              model="male"
            />
            <p
              className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-[11px]"
              style={{ color: "var(--muted)" }}
            >
              Drag to rotate · scroll to zoom
            </p>
          </div>
        ) : (
          <div className="flex h-[200px] flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-[14px]" style={{ color: "var(--muted)" }}>
              The cardiovascular and respiratory systems, in 3D.
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-md px-4 py-2 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Load the 3D body
            </button>
            <p className="text-[12px]" style={{ color: "var(--muted)" }}>
              A few megabytes — loaded only when you ask for it.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
