// Teaching content for the 3D Cell & Microbe Explorer.
// Sizes are typical textbook ranges for orientation only; real values vary by organism, cell type and state.
// The 3D models are original MedRig conceptual models: not to scale, colours illustrative.

export type CellPart = {
  id: string;
  name: string;
  role: string;
  size: string;
  /** Part of an outer layer that the cutaway opens. */
  shell?: boolean;
};

export type SpecimenId = "animal" | "plant" | "yeast" | "bacterium" | "gram" | "virus" | "phage";
export type StainId = "illustrative" | "he" | "gram";

export type Specimen = {
  id: SpecimenId;
  name: string;
  group: "Eukaryotic cells" | "Bacteria" | "Viruses";
  realSize: string;
  summary: string;
  stains: StainId[];
  parts: CellPart[];
  tour: string[];
};

export const STAIN_LABELS: Record<StainId, { name: string; note: string }> = {
  illustrative: { name: "Illustrative colours", note: "Colours are chosen to tell parts apart. Cells are mostly colourless in life." },
  he: { name: "H&E-like", note: "Simulated haematoxylin (blue-purple: nucleus, RNA-rich regions) and eosin (pink: most cytoplasmic proteins). Real H&E is a light-microscopy stain of tissue sections, where structures smaller than about 0.2 µm are not resolved." },
  gram: { name: "Gram stain", note: "Simulated Gram reaction: Gram-positive cells retain crystal violet (purple); Gram-negative cells lose it and take up the safranin counterstain (pink). Exceptions and variable reactions exist." },
};

const membrane: CellPart = { id: "membrane", name: "Plasma membrane", role: "Phospholipid bilayer with embedded proteins that controls what enters and leaves the cell and carries receptors for signals.", size: "≈ 7–10 nm thick", shell: true };
const nucleus: CellPart = { id: "nucleus", name: "Nucleus", role: "Holds the chromosomes. The double nuclear envelope, perforated by nuclear pores, separates transcription from translation.", size: "≈ 5–10 µm across", shell: true };
const nucleolus: CellPart = { id: "nucleolus", name: "Nucleolus", role: "Region of the nucleus where ribosomal RNA is transcribed and ribosomal subunits are assembled. It has no membrane.", size: "≈ 1–2 µm" };
const chromatin: CellPart = { id: "chromatin", name: "Chromatin", role: "DNA wrapped around histone proteins. Loosely packed euchromatin is usually active; dense heterochromatin is usually silent.", size: "DNA ≈ 2 nm wide; nucleosome ≈ 11 nm" };
const pores: CellPart = { id: "pores", name: "Nuclear pores", role: "Large protein channels in the nuclear envelope that let RNA, proteins and ribosomal subunits pass in and out of the nucleus.", size: "≈ 100–120 nm complex" };
const rer: CellPart = { id: "rer", name: "Rough endoplasmic reticulum", role: "Flattened membrane sacs studded with ribosomes. Makes secreted and membrane proteins and starts their folding and glycosylation.", size: "Sheets ≈ 50 nm thick" };
const ser: CellPart = { id: "ser", name: "Smooth endoplasmic reticulum", role: "Tubular network without ribosomes. Makes lipids and steroids, detoxifies drugs (especially in liver cells) and stores calcium.", size: "Tubules ≈ 30–60 nm wide" };
const golgi: CellPart = { id: "golgi", name: "Golgi apparatus", role: "Stack of cisternae that modifies, sorts and packages proteins and lipids from the ER into vesicles bound for the membrane, lysosomes or secretion.", size: "Stack ≈ 1–3 µm" };
const mito: CellPart = { id: "mitochondria", name: "Mitochondria", role: "Double-membrane organelles; the folded inner membrane (cristae) carries the electron transport chain that makes most of the cell's ATP. They contain their own DNA.", size: "≈ 0.5–1 µm wide, 1–4 µm long" };
const lyso: CellPart = { id: "lysosomes", name: "Lysosomes", role: "Acidic vesicles full of hydrolytic enzymes that break down worn-out organelles, engulfed material and macromolecules.", size: "≈ 0.1–1.2 µm" };
const perox: CellPart = { id: "peroxisomes", name: "Peroxisomes", role: "Oxidise very-long-chain fatty acids and break down hydrogen peroxide with catalase.", size: "≈ 0.1–1 µm" };
const vesicles: CellPart = { id: "vesicles", name: "Transport vesicles", role: "Small membrane bubbles that carry cargo between the ER, Golgi, membrane and lysosomes.", size: "≈ 50–100 nm" };
const ribosomes: CellPart = { id: "ribosomes", name: "Ribosomes (80S)", role: "RNA–protein machines that translate mRNA into protein, free in the cytosol or bound to the rough ER.", size: "≈ 25–30 nm" };
const centrosome: CellPart = { id: "centrosome", name: "Centrosome (centrioles)", role: "Main microtubule-organising centre. Its two centrioles, each nine triplets of microtubules, sit at right angles and help organise the mitotic spindle.", size: "Centriole ≈ 0.2 µm wide, 0.5 µm long" };
const cytoskeleton: CellPart = { id: "cytoskeleton", name: "Microtubules", role: "Hollow tubulin polymers radiating from the centrosome. They give shape and act as tracks for motor proteins moving vesicles and organelles.", size: "≈ 25 nm wide" };

export const SPECIMENS: Specimen[] = [
  {
    id: "animal", name: "Animal cell", group: "Eukaryotic cells", realSize: "Typically 10–30 µm",
    summary: "A generalised animal cell with its membrane-bound organelles. Real cells differ greatly: a plasma cell is packed with rough ER, a muscle cell with mitochondria.",
    stains: ["illustrative", "he"],
    parts: [membrane, nucleus, nucleolus, chromatin, pores, rer, ser, golgi, mito, lyso, perox, vesicles, ribosomes, centrosome, cytoskeleton],
    tour: ["membrane", "nucleus", "nucleolus", "rer", "golgi", "vesicles", "mitochondria", "lysosomes", "centrosome"],
  },
  {
    id: "plant", name: "Plant cell", group: "Eukaryotic cells", realSize: "Typically 10–100 µm",
    summary: "A generalised leaf mesophyll cell. The rigid wall, large central vacuole and chloroplasts distinguish it from an animal cell.",
    stains: ["illustrative", "he"],
    parts: [
      { id: "wall", name: "Cell wall", role: "Cellulose microfibrils in a matrix of hemicellulose and pectin. Resists turgor pressure and gives the cell its shape.", size: "Primary wall ≈ 0.1–1 µm thick", shell: true },
      { ...membrane, role: "Lies pressed against the wall by turgor; controls exchange and makes cellulose at its surface." },
      { id: "plasmodesmata", name: "Plasmodesmata", role: "Membrane-lined channels through the wall that connect the cytoplasm of neighbouring cells.", size: "≈ 30–60 nm wide" },
      { id: "vacuole", name: "Central vacuole", role: "Large sac bounded by the tonoplast. Stores water, ions and pigments and keeps the cell turgid; often 80–90% of cell volume.", size: "Most of the cell" },
      { id: "chloroplasts", name: "Chloroplasts", role: "Sites of photosynthesis. Light reactions run on the thylakoid membranes (stacked into grana); the Calvin cycle runs in the stroma.", size: "≈ 5–10 µm long, 2–4 µm thick" },
      nucleus, nucleolus, mito, golgi, rer, ribosomes,
    ],
    tour: ["wall", "plasmodesmata", "vacuole", "chloroplasts", "nucleus", "mitochondria", "golgi"],
  },
  {
    id: "yeast", name: "Yeast (budding fungus)", group: "Eukaryotic cells", realSize: "Typically 3–10 µm (Saccharomyces cerevisiae)",
    summary: "A budding yeast cell. Fungi are eukaryotes with a chitin-containing wall and ergosterol in the membrane, the target of azole and polyene antifungals.",
    stains: ["illustrative"],
    parts: [
      { id: "wall", name: "Cell wall", role: "β-glucans, mannoproteins and chitin. Absent from human cells, so it is a target for echinocandin antifungals.", size: "≈ 0.1–0.2 µm thick", shell: true },
      { ...membrane, role: "Contains ergosterol instead of cholesterol, the target of amphotericin B and the azoles' pathway." },
      { id: "bud", name: "Bud (daughter cell)", role: "Yeasts divide by budding: the daughter grows from the mother and receives a nucleus after mitosis.", size: "Grows to near mother size" },
      { id: "budscar", name: "Bud scars", role: "Chitin-rich rings left on the mother's wall where earlier buds separated; they record how many times a cell has divided.", size: "≈ 1 µm rings" },
      nucleus, { id: "vacuole", name: "Vacuole", role: "Acidic compartment for storage and degradation, similar in role to the lysosome.", size: "≈ 1–3 µm" }, mito, rer,
    ],
    tour: ["wall", "bud", "budscar", "nucleus", "vacuole", "mitochondria"],
  },
  {
    id: "bacterium", name: "Bacterium (Gram-negative rod)", group: "Bacteria", realSize: "≈ 1–3 µm long, 0.5–1 µm wide (E. coli-like)",
    summary: "A prokaryote: no nucleus or membrane-bound organelles. Its DNA lies in the nucleoid and its envelope has an outer membrane over a thin peptidoglycan layer.",
    stains: ["illustrative", "gram"],
    parts: [
      { id: "capsule", name: "Capsule", role: "Loose polysaccharide layer that helps some bacteria resist phagocytosis and stick to surfaces.", size: "Up to ≈ 0.5 µm", shell: true },
      { id: "outer", name: "Outer membrane", role: "Asymmetric bilayer whose outer leaflet is lipopolysaccharide (endotoxin); porins let small molecules through. Found in Gram-negative bacteria.", size: "≈ 7–8 nm", shell: true },
      { id: "peptidoglycan", name: "Peptidoglycan (cell wall)", role: "Mesh of sugar chains cross-linked by short peptides that resists osmotic pressure. β-lactams block its cross-linking.", size: "Gram-negative ≈ 2–7 nm; Gram-positive ≈ 20–80 nm", shell: true },
      { ...membrane, id: "inner", name: "Cytoplasmic (inner) membrane", role: "Bacteria have no mitochondria: the respiratory chain and ATP synthase sit in this membrane." },
      { id: "nucleoid", name: "Nucleoid", role: "Region holding the single, usually circular chromosome, compacted by supercoiling and nucleoid proteins. No nuclear membrane.", size: "Chromosome ≈ 4.6 million bp (E. coli)" },
      { id: "plasmids", name: "Plasmids", role: "Small circular DNA molecules that replicate independently and often carry antibiotic-resistance or virulence genes.", size: "≈ 1–200 kb" },
      { id: "ribosomes", name: "Ribosomes (70S)", role: "Smaller than eukaryotic 80S ribosomes; aminoglycosides, tetracyclines and macrolides target them.", size: "≈ 20–25 nm" },
      { id: "flagella", name: "Flagella", role: "Helical filaments turned by a rotary motor in the envelope, driven by the proton gradient. They push the cell during swimming.", size: "≈ 20 nm wide, 5–10 µm long" },
      { id: "pili", name: "Pili (fimbriae)", role: "Thin protein fibres for attachment to host cells; sex pili join cells for conjugation.", size: "≈ 5–10 nm wide" },
      { id: "inclusions", name: "Inclusion bodies", role: "Storage granules such as polyphosphate or glycogen.", size: "≈ 0.1–0.5 µm" },
    ],
    tour: ["capsule", "outer", "peptidoglycan", "inner", "nucleoid", "plasmids", "ribosomes", "flagella", "pili"],
  },
  {
    id: "gram", name: "Gram-positive vs Gram-negative envelope", group: "Bacteria", realSize: "Envelopes ≈ 20–80 nm thick",
    summary: "Two cut-open cells side by side. The thick peptidoglycan of Gram-positive cells keeps the crystal-violet–iodine complex during alcohol decolourisation; the thin layer under the outer membrane of Gram-negative cells does not.",
    stains: ["illustrative", "gram"],
    parts: [
      { id: "pos-wall", name: "Thick peptidoglycan (Gram-positive)", role: "Many cross-linked layers threaded with teichoic and lipoteichoic acids. Retains crystal violet, so the cell stains purple.", size: "≈ 20–80 nm", shell: true },
      { id: "pos-membrane", name: "Cytoplasmic membrane (Gram-positive)", role: "The only membrane in a Gram-positive envelope.", size: "≈ 7–8 nm", shell: true },
      { id: "teichoic", name: "Teichoic acids", role: "Anionic polymers anchored in the peptidoglycan or membrane; involved in cell shape, ion binding and adhesion.", size: "Span the wall" },
      { id: "neg-outer", name: "Outer membrane with LPS (Gram-negative)", role: "Lipopolysaccharide outer leaflet: a permeability barrier and endotoxin. Alcohol disrupts it during the Gram stain.", size: "≈ 7–8 nm", shell: true },
      { id: "neg-wall", name: "Thin peptidoglycan (Gram-negative)", role: "One or a few layers in the periplasm. Too thin to retain crystal violet, so the cell takes up pink safranin.", size: "≈ 2–7 nm", shell: true },
      { id: "neg-membrane", name: "Inner membrane (Gram-negative)", role: "Cytoplasmic membrane beneath the periplasmic space.", size: "≈ 7–8 nm", shell: true },
      { id: "porins", name: "Porins", role: "Barrel-shaped channels in the outer membrane that let small hydrophilic molecules, including some antibiotics, cross.", size: "≈ 1 nm pore" },
    ],
    tour: ["pos-wall", "teichoic", "pos-membrane", "neg-outer", "porins", "neg-wall", "neg-membrane"],
  },
  {
    id: "virus", name: "Enveloped virus (influenza-like)", group: "Viruses", realSize: "≈ 80–120 nm across",
    summary: "An enveloped RNA virus modelled on influenza A. Viruses are not cells: they have no ribosomes or metabolism and replicate only inside a host cell.",
    stains: ["illustrative"],
    parts: [
      { id: "envelope", name: "Lipid envelope", role: "Taken from the host cell membrane as the virus buds out. Detergents and alcohol disrupt it, which is why enveloped viruses are relatively easy to inactivate.", size: "≈ 5 nm bilayer", shell: true },
      { id: "ha", name: "Haemagglutinin spikes (HA)", role: "Bind sialic-acid receptors on host cells and drive membrane fusion; the main target of neutralising antibodies and vaccines.", size: "≈ 13 nm long" },
      { id: "na", name: "Neuraminidase spikes (NA)", role: "Cleave sialic acid so new virions can leave the cell; blocked by oseltamivir and zanamivir.", size: "≈ 10–15 nm" },
      { id: "matrix", name: "Matrix protein layer (M1)", role: "Protein shell lining the envelope that shapes the virion and organises assembly.", size: "≈ 6 nm", shell: true },
      { id: "rnp", name: "Ribonucleoprotein segments", role: "Eight negative-sense RNA segments wrapped in nucleoprotein, each with its own polymerase. Reassortment of segments can create new strains.", size: "≈ 30–120 nm long rods" },
    ],
    tour: ["envelope", "ha", "na", "matrix", "rnp"],
  },
  {
    id: "phage", name: "Bacteriophage T4", group: "Viruses", realSize: "Head ≈ 120 × 86 nm; tail ≈ 100 nm",
    summary: "A tailed virus that infects E. coli. Its tail fibres find the host, the sheath contracts and the tail tube injects the DNA genome through the envelope.",
    stains: ["illustrative"],
    parts: [
      { id: "head", name: "Capsid head", role: "Elongated icosahedral protein shell built from repeating capsomers.", size: "≈ 120 × 86 nm", shell: true },
      { id: "dna", name: "Packaged DNA genome", role: "Double-stranded DNA packed at near-crystalline density by a motor at the head's portal.", size: "≈ 169 kb" },
      { id: "collar", name: "Neck and collar", role: "Connects the head to the tail and carries whiskers that help assembly.", size: "≈ 35 nm" },
      { id: "sheath", name: "Contractile tail sheath", role: "Helical protein sheath around the tail tube; it contracts on binding to drive the tube through the host envelope.", size: "≈ 100 nm long" },
      { id: "baseplate", name: "Baseplate", role: "Hexagonal hub that senses attachment and triggers sheath contraction.", size: "≈ 50 nm" },
      { id: "fibres", name: "Long tail fibres", role: "Bent fibres whose tips recognise receptors (LPS, OmpC) on the host's outer membrane.", size: "≈ 145 nm" },
    ],
    tour: ["head", "dna", "collar", "sheath", "baseplate", "fibres"],
  },
];

export const findSpecimen = (id: string) => SPECIMENS.find(s => s.id === id);

/** Which explorer view and highlighted part each microbiology lab phase uses. */
export const MICRO_LAB_VIEWS: Record<string, { specimen: SpecimenId; focus: (string | null)[]; cut?: boolean; stain?: (StainId | null)[]; note?: string }> = {
  "bacterial-structure": { specimen: "bacterium", focus: ["peptidoglycan", "nucleoid", "flagella"], cut: true },
  "gram-comparison": { specimen: "gram", focus: ["pos-wall", "neg-outer", null], cut: true, stain: [null, null, "gram"] },
  "viral-structure": { specimen: "virus", focus: ["matrix", "rnp", "envelope"], cut: true, note: "Influenza's genome is packed in helical nucleoprotein segments under a matrix layer rather than in a single icosahedral capsid; see the T4 phage for an icosahedral head." },
  "bacteriophage": { specimen: "phage", focus: ["head", "fibres", null] },
  "fungal-cell": { specimen: "yeast", focus: ["wall", "nucleus", "vacuole"], cut: true },
};
