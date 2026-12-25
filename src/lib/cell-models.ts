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

/* ------------------------------------------------------------------ process simulations */
export type SimStep = { title: string; caption: string; start: number };
/** Piecewise-linear map from playback seconds [from, to] onto model time [m0, m1] in the dataset's units. */
export type TimeSegment = { from: number; to: number; m0: number; m1: number };
export type ChartSpec = {
  from: number; to: number; dataset?: string; title: string; xUnit: string; yUnit: string; log?: boolean;
  series: { key: string; label: string; colour: string }[];
};
export type SimModel = { file: string; library: string; summary: string; source: string; segments: TimeSegment[]; charts: ChartSpec[] };
export type Simulation = { name: string; duration: number; timeNote: string; steps: SimStep[]; model?: SimModel };

/** Model time at playback time t (clamped to the last segment). */
export function modelTime(model: SimModel, t: number) {
  const seg = model.segments.find(s => t >= s.from && t <= s.to) ?? (t < model.segments[0].from ? model.segments[0] : model.segments[model.segments.length - 1]);
  const k = Math.min(1, Math.max(0, (t - seg.from) / (seg.to - seg.from)));
  return seg.m0 + (seg.m1 - seg.m0) * k;
}

// Times are seconds of playback. Real durations are stated in timeNote; motion is illustrative, not a quantitative model.
export const SIMULATIONS: Record<SpecimenId, Simulation> = {
  animal: {
    name: "Secretory pathway", duration: 24,
    timeNote: "Driven by a Tellurium model: 24 s of playback cover 120 minutes, 5 minutes per second. Carriers leave the ER and Golgi at random times drawn at the measured rates, so the crowds in each compartment follow the model curves.",
    model: {
      file: "/sim-data/secretory.json", library: "Tellurium (libRoadRunner), Antimony model",
      summary: "First-order transport ER → Golgi → plasma membrane. Half the cargo has left the ER after 24 min; Golgi cargo peaks at 36% at 34 min; 74% has reached the membrane by 120 min.",
      source: "Rate constants for VSVG-GFP in COS cells: Hirschberg et al. 1998, J Cell Biol 143:1485 (ER export 2.84%/min, Golgi export 3.03%/min, PM loss 0.25%/min; post-Golgi carrier lifetime 3.8 min).",
      segments: [{ from: 0, to: 24, m0: 0, m1: 120 }],
      charts: [{ from: 0, to: 24, title: "Fraction of released cargo", xUnit: "min", yUnit: "fraction", series: [{ key: "ER", label: "ER", colour: "#38bdf8" }, { key: "Golgi", label: "Golgi", colour: "#65c94a" }, { key: "PM", label: "Plasma membrane", colour: "#fde047" }] }],
    },
    steps: [
      { start: 0, title: "Release from the ER", caption: "In the experiment the cargo protein (VSVG-GFP) is held misfolded in the ER at 40 °C. Shifting to 32 °C lets it fold, so the whole population starts leaving together." },
      { start: 2, title: "ER exit", caption: "Folded cargo leaves at ER exit sites in COPII-coated carriers. Each minute about 2.8% of what is left in the ER departs, so the ER empties exponentially (half-time ≈ 24 min)." },
      { start: 6.8, title: "Golgi processing", caption: "Cargo moves from cis to trans cisternae while its sugars are trimmed and extended. The Golgi pool peaks at about 34 minutes, when arrivals and departures balance." },
      { start: 9.5, title: "Post-Golgi carriers", caption: "Large tubular carriers bud from the trans-Golgi network and are carried by kinesin along microtubules; each lives about 3.8 minutes before fusing." },
      { start: 14, title: "Plasma membrane", caption: "SNARE-driven fusion delivers the cargo to the plasma membrane, where it accumulates; by two hours about three quarters of the released wave has arrived." },
    ],
  },
  plant: {
    name: "Cytoplasmic streaming and photosynthesis", duration: 20,
    timeNote: "Shown in 20 s. Streaming speeds range from a few µm/s in many plant cells to about 100 µm/s in giant algal cells.",
    steps: [
      { start: 0, title: "Cytoplasmic streaming", caption: "Myosin motors walk along actin cables and drag the cytoplasm and its organelles in a loop around the central vacuole (cyclosis)." },
      { start: 9, title: "Light reactions", caption: "In light, the thylakoid membranes of each chloroplast split water and release oxygen while making ATP and NADPH for the Calvin cycle (bubbles are stylised)." },
    ],
  },
  yeast: {
    name: "Budding cell cycle", duration: 24,
    timeNote: "Shown in 24 s. A budding-yeast cell cycle takes about 90 minutes in rich medium.",
    steps: [
      { start: 0, title: "G1", caption: "The unbudded cell grows until it is large enough to commit to division." },
      { start: 3, title: "Bud emergence", caption: "Growth is focused at one site; a bud emerges and the cell starts to replicate its DNA." },
      { start: 10, title: "Mitosis", caption: "The nucleus moves to the bud neck and divides without its envelope breaking down (closed mitosis); one nucleus enters the bud." },
      { start: 17, title: "Cytokinesis", caption: "A septum forms at the neck and the daughter separates, leaving a chitin-rich bud scar on the mother cell." },
    ],
  },
  bacterium: {
    name: "Swimming and binary fission", duration: 28,
    timeNote: "Driven by a Vivarium composite. The first 11 s play the motility process in real time; the 20-minute cell cycle is then compressed into 14 s, and the last 3 s show the daughters separating.",
    model: {
      file: "/sim-data/ecoli.json", library: "Vivarium (vivarium-core), three coupled processes",
      summary: "Motility (0.02 s steps), exponential growth and adder division (1 s steps). Over 1,500 simulated seconds the mean run was 0.88 s and the mean tumble 0.15 s; the cell divided at 20.0 min at 4.0 µm.",
      source: "Run 0.86 s, tumble 0.14 s, speed 14.2 µm/s, turn 68 ± 36°: Berg & Brown 1972, Nature 239:500. 20-min doubling in rich medium: Amir 2014, Phys Rev Lett 112:208102. Adder: Taheri-Araghi et al. 2015, Curr Biol 25:385. Birth length 2 µm is a teaching choice.",
      segments: [{ from: 0, to: 11, m0: 0, m1: 11 }, { from: 11, to: 25, m0: 0, m1: 1202 }, { from: 25, to: 28, m0: 1202, m1: 1300 }],
      charts: [
        { from: 0, to: 11, dataset: "motility", title: "Motor state (1 = run, 0 = tumble)", xUnit: "s", yUnit: "state", series: [{ key: "running", label: "Running", colour: "#fcd34d" }] },
        { from: 11, to: 28, dataset: "growth", title: "Cell length", xUnit: "s", yUnit: "µm", series: [{ key: "length_um", label: "Length", colour: "#38bdf8" }] },
      ],
    },
    steps: [
      { start: 0, title: "Run and tumble", caption: "When all motors turn counter-clockwise the flagella bundle and push the cell (a run, about 0.9 s). When motors reverse the bundle flies apart and the cell tumbles, then sets off about 68° away. Played in real time." },
      { start: 11, title: "Growth", caption: "The cell elongates exponentially, doubling its length in 20 minutes in rich medium." },
      { start: 15, title: "Chromosome segregation", caption: "Replicated chromosomes move to opposite halves of the cell. At 20-minute doublings, rounds of replication overlap, because copying the chromosome takes about 40 minutes." },
      { start: 19, title: "Septum formation", caption: "FtsZ forms a ring at mid-cell that recruits the divisome; the envelope constricts and new wall is laid down." },
      { start: 25, title: "Division", caption: "Having added one birth length (the adder rule), the cell divides into two daughters of about 2 µm each." },
    ],
  },
  gram: {
    name: "Gram stain", duration: 24,
    timeNote: "Shown in 24 s; the real stain takes a few minutes. This is a conceptual animation, not a laboratory protocol.",
    steps: [
      { start: 0, title: "Fixed smear", caption: "Unstained bacteria are almost colourless." },
      { start: 3, title: "Crystal violet", caption: "The primary stain enters both kinds of cell, which turn purple." },
      { start: 8, title: "Iodine", caption: "Iodine forms a large crystal violet–iodine complex inside both cells." },
      { start: 12, title: "Decolouriser", caption: "Alcohol or acetone dehydrates the thick peptidoglycan of Gram-positive cells, trapping the complex. In Gram-negative cells it disrupts the outer membrane and the thin wall lets the dye wash out." },
      { start: 17, title: "Safranin counterstain", caption: "The colourless Gram-negative cells take up the red counterstain and look pink; Gram-positive cells stay purple." },
    ],
  },
  virus: {
    name: "Entry into a host cell", duration: 26,
    timeNote: "Shown in 26 s. Influenza entry, from binding to release of the genome, takes roughly 10–30 minutes.",
    steps: [
      { start: 0, title: "Attachment", caption: "Haemagglutinin binds sialic-acid receptors on the surface of a respiratory epithelial cell." },
      { start: 5, title: "Endocytosis", caption: "The host membrane wraps the virion and pinches off an endosome that carries it into the cell." },
      { start: 11, title: "Acidification", caption: "Proton pumps acidify the endosome. Low pH changes the shape of haemagglutinin and the M2 channel acidifies the virion's interior." },
      { start: 15, title: "Membrane fusion", caption: "Haemagglutinin fuses the viral envelope with the endosome membrane, opening a pore." },
      { start: 19, title: "Uncoating", caption: "The eight RNP segments are released into the cytoplasm and imported into the nucleus, where replication begins." },
    ],
  },
  phage: {
    name: "Infection of E. coli", duration: 28,
    timeNote: "The first 13 s stretch about two minutes of attachment and injection; the rest maps onto 90 minutes of a Tellurium model of a whole culture.",
    model: {
      file: "/sim-data/phage.json", library: "Tellurium (libRoadRunner), Antimony model",
      summary: "Mass-action adsorption, a 12-stage latent period and burst release in a growing culture (1e8 cells/mL, MOI 0.01). 41% of phages are adsorbed in 10 min; free phage rises about 17,600-fold by 90 min.",
      source: "Adsorption constant 0.5 × 10⁻⁹ mL/min, latent period 27 min, burst 89 phages per cell, growth 0.98 per hour: Nabergoj et al. 2018, MicrobiologyOpen 7:e00558. Starting densities are teaching choices.",
      segments: [{ from: 0, to: 13, m0: 0, m1: 2 }, { from: 13, to: 28, m0: 2, m1: 90 }],
      charts: [{ from: 0, to: 28, title: "Culture model", xUnit: "min", yUnit: "per mL", log: true, series: [{ key: "free_phage", label: "Free phage", colour: "#c084fc" }, { key: "infected", label: "Infected cells", colour: "#f472b6" }, { key: "uninfected", label: "Uninfected cells", colour: "#38bdf8" }] }],
    },
    steps: [
      { start: 0, title: "Approach", caption: "The phage diffuses until its long tail fibres touch the host." },
      { start: 5, title: "Attachment", caption: "Fibre tips bind LPS and OmpC on the outer membrane; the baseplate settles onto the cell surface." },
      { start: 9, title: "Sheath contraction", caption: "The baseplate changes shape and the sheath contracts to about half its length, driving the rigid tail tube through the envelope." },
      { start: 13, title: "DNA injection", caption: "The genome passes through the tail tube into the cytoplasm, leaving the empty capsid outside." },
      { start: 16, title: "Latent period", caption: "Phage genes take over the cell: host DNA is degraded and new heads, tails and genomes are made and assembled." },
      { start: 17.3, title: "Lysis and burst", caption: "About 27 minutes after infection the cell bursts, releasing about 89 new phages, each able to infect another cell." },
    ],
  },
};
