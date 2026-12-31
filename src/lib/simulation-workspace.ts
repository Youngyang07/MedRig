/** Pure discovery and playback helpers shared by the simulation workspace. */
type LabSummary = { name: string; description: string; subject: string; format: string };
type Filters = { query: string; subject: string; format: string };

export function filterSimulations<T extends LabSummary>(labs: readonly T[], filters: Filters): T[] {
  const terms = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return labs.filter(lab => {
    const haystack = [lab.name, lab.description, lab.subject, lab.format].join(" ").toLowerCase();
    return (filters.subject === "all" || lab.subject === filters.subject)
      && (filters.format === "all" || lab.format === filters.format)
      && terms.every(term => haystack.includes(term));
  });
}

export function nextPlayback(index: number, count: number, repeat: boolean) {
  if (count <= 1) return { index: 0, playing: false };
  if (index < count - 1) return { index: index + 1, playing: true };
  return repeat ? { index: 0, playing: true } : { index: count - 1, playing: false };
}

/** Missing values stay missing; never infer or subtract unlike units. */
export function readoutComparison(current: Record<string, string>, reference: Record<string, string>) {
  return [...new Set([...Object.keys(current), ...Object.keys(reference)])].map(label => ({
    label,
    current: current[label],
    reference: reference[label],
  }));
}
