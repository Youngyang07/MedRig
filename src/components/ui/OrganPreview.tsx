import Image from "next/image";
import { getStructure } from "@/lib/anatomy/systems";
import type { BodyModelId } from "@/lib/content-types";

export function OrganPreview({ ids, model }: { ids: string[]; model: BodyModelId }) {
  return (
    <div className="flex h-full flex-wrap items-center justify-center gap-3 overflow-auto p-3">
      {ids.map((id) => {
        const structure = getStructure(id);
        if (!structure) return null;
        const organs = structure.organs?.[model] ?? [];
        return (
          <figure key={id} className="text-center">
            {organs.map((organ) => (
              <Image
                key={organ}
                src={`/reference/organs/${model}/${organ}.png`}
                width={1024} height={630} alt="" unoptimized
                className="inline-block h-auto w-32 max-w-full object-contain sm:w-40"
              />
            ))}
            <figcaption className="text-sm font-semibold">{structure.name}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
