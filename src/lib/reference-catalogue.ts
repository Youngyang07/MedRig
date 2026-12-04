import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReferenceCatalogue } from "./reference-types";

export function getReferenceCatalogue(): ReferenceCatalogue {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), "public/reference/catalogue.json"), "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { organs: [], lessons: [], surfaces: {} };
  }
}
