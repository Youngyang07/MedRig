import Image from "next/image";
import { useState } from "react";
import { OrganPreview } from "./OrganPreview";
import { getStructure } from "@/lib/anatomy/systems";
import type { BodyModelId, PhysiologyStep } from "@/lib/content-types";
import contexts from "@/lib/content/phase-context.json";

export function PhasePreview({ moduleId, step, model }: { moduleId: string; step: PhysiologyStep; model: BodyModelId }) {
  const [failed, setFailed] = useState(false);
  const ids = step.highlights ?? [];
  if (failed) return <OrganPreview ids={ids} model={model} />;
  const names = ids.map(id => getStructure(id)?.name ?? id).join(" · ");
  const notes = ids.flatMap(id => contexts[id as keyof typeof contexts]?.note ?? []);
  return (
    <figure className="flex h-full flex-col items-center justify-center gap-2 p-4">
      <Image unoptimized width={1600} height={1100} src={"/reference/phases/" + moduleId + "/" + step.id + ".png"}
        alt={notes.length ? "Reference anatomy for " + step.title : names}
        className="min-h-0 w-full flex-1 object-contain" onError={() => setFailed(true)} />
      <figcaption className="text-center text-sm"><strong>{names}</strong>
        {notes.length > 0 && <span className="mt-1 block text-xs">{notes.join(" ")}</span>}
      </figcaption>
    </figure>
  );
}
