import Image from "next/image";

export const epithelialSlides = [
  { name: "Simple squamous", layers: 1, height: 13, note: "One layer of flattened cells, adapted for exchange.", file: "squamous", source: "Simple_Squamous_Epithelium_(41722161301)", specimen: "Human epithelial whole mount", alt: "A field of flattened cells viewed from the surface." },
  { name: "Simple cuboidal", layers: 1, height: 36, note: "One layer of approximately cubical cells, common in secretory and absorptive epithelia.", file: "cuboidal", source: "Simple_Cuboidal_Epithelium_(41681552782)", specimen: "Kidney tubule cross-section", alt: "Cuboidal epithelial cells surrounding the lumens of sectioned tubules." },
  { name: "Simple columnar", layers: 1, height: 65, note: "One layer of tall cells, often associated with absorption or secretion.", file: "columnar", source: "Simple_Columnar_Epithelium_(27854452618)", specimen: "Mammalian gut cross-section", alt: "Tall epithelial cells lining a section of the gut." },
  { name: "Stratified squamous", layers: 3, height: 23, note: "Multiple layers with flattened surface cells protect against abrasion.", file: "stratified", source: "Stratified_Squamous_Epithelium_(41994232802)", specimen: "Stratified epithelium cross-section", alt: "Multiple layers of epithelial cells with flattened cells near the free surface." },
];

export type EpithelialSlide = typeof epithelialSlides[number];

export function EpithelialMicroscopy({ slide }: { slide: EpithelialSlide }) {
  const src = "/histology/" + slide.file + ".jpg";
  return <figure className="overflow-hidden rounded-xl border border-slate-300 bg-[#101c25] text-slate-100">
    <Image src={src} width={3264} height={1840} sizes="(max-width: 800px) 94vw, 920px"
      alt={slide.name + " epithelium. " + slide.alt} className="block h-auto w-full" />
    <figcaption className="space-y-1 px-4 py-3 text-sm">
      <p><strong>{slide.specimen}</strong> · Light micrograph · 400× at capture</p>
      <p className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-200">
        <a className="underline" href={src} target="_blank" rel="noreferrer">Open full resolution (3264 × 1840)</a>
        <a className="underline" href={"https://commons.wikimedia.org/wiki/File:Epithelial_Tissues_" + slide.source + ".jpg"}
          target="_blank" rel="noreferrer">Berkshire Community College Bioscience Image Library · CC0</a>
      </p>
    </figcaption>
  </figure>;
}
