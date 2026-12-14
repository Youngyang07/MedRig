export type Representation = "space" | "compact";
// Conventional illustrative van der Waals radii in angstroms; Fe and unknown elements are approximate display values.
export function atomRadius(element: string, representation: Representation): number{const radii: Record<string, number>={C:1.70,N:1.55,O:1.52,P:1.80,S:1.80,FE:2.00};const radius=radii[element.trim().toUpperCase()]??1.70;return representation==="compact"?radius*.6:radius}
