export interface VisualLesson {kind:"flow"|"comparison"|"cycle";labels:string[];caption:string;note:string}
export const VISUAL_LESSONS:Record<string,VisualLesson>={
  "dna-structure": {
    "kind": "comparison",
    "labels": [
      "5′ A–G–C–T 3′",
      "3′ T–C–G–A 5′"
    ],
    "caption": "Antiparallel complementary strands. A–T forms two hydrogen bonds and G–C three; the sugar-phosphate backbone is covalent.",
    "note": "B-DNA averages about 10.5 base pairs per turn. Base stacking contributes substantially to helix stability; GC content alone does not determine melting behavior."
  },
  "transcription-translation": {
    "kind": "flow",
    "labels": [
      "DNA template",
      "RNA transcript",
      "Processed mRNA",
      "Polypeptide"
    ],
    "caption": "Transcription precedes RNA processing in eukaryotes; ribosomes translate mRNA codons into a polypeptide.",
    "note": "RNA polymerase synthesizes RNA 5′→3′. Ribosomes read mRNA 5′→3′ and extend a polypeptide from the amino to the carboxyl terminus."
  },
  "mendelian-patterns": {
    "kind": "comparison",
    "labels": [
      "AA: 25%",
      "Aa: 50%",
      "aa: 25%"
    ],
    "caption": "Expected genotype proportions for Aa × Aa at one autosomal locus; not a prediction of individual family outcomes.",
    "note": "With complete dominance, the phenotype ratio is 3:1. Penetrance, linkage and variable expressivity can complicate pedigree interpretation."
  },
  "mutation-types": {
    "kind": "comparison",
    "labels": [
      "Synonymous",
      "Missense",
      "Nonsense",
      "Frameshift"
    ],
    "caption": "Distinct coding-sequence consequences; a frameshift changes the downstream reading frame.",
    "note": "Variants may also affect splicing, regulatory sequences or copy number. Functional effect cannot be inferred solely from variant class."
  },
  "down-syndrome": {
    "kind": "comparison",
    "labels": [
      "Typical: two copies of 21",
      "Trisomy: three copies of 21"
    ],
    "caption": "Chromosome copy-number comparison, not a karyotype image.",
    "note": "Most cases involve free trisomy 21; translocation and mosaic forms also occur. Screening estimates probability; diagnostic cytogenetics establishes chromosome status."
  },
  "glycolysis": {
    "kind": "flow",
    "labels": [
      "Glucose (6C)",
      "Fructose-1,6-bisphosphate",
      "2 triose phosphates",
      "2 pyruvate (3C each)"
    ],
    "caption": "Net per glucose: 2 ATP and 2 NADH. Two ATP are invested and four produced.",
    "note": "Cytosolic pathway with ten reactions; PFK-1 is a major regulated step. Lactate formation regenerates NAD⁺, and elevated lactate is not specific for tissue hypoxia."
  },
  "tca-cycle": {
    "kind": "cycle",
    "labels": [
      "Citrate",
      "Isocitrate",
      "α-ketoglutarate",
      "Succinyl-CoA",
      "Succinate",
      "Fumarate",
      "Malate",
      "Oxaloacetate"
    ],
    "caption": "Acetyl-CoA enters at citrate formation; oxaloacetate is regenerated. Per turn: 3 NADH, 1 FADH₂, 1 GTP equivalent and 2 CO₂.",
    "note": "The cycle is amphibolic. Succinate dehydrogenase is embedded in the inner mitochondrial membrane; most other cycle enzymes reside in the matrix."
  },
  "oxidative-phosphorylation": {
    "kind": "flow",
    "labels": [
      "NADH / FAD-linked electrons",
      "Respiratory chain",
      "Proton gradient",
      "ATP synthase"
    ],
    "caption": "Electron transfer to oxygen supports proton pumping at complexes I, III and IV; ATP synthase uses the gradient.",
    "note": "Complex II feeds electrons into ubiquinone without pumping protons. Oxygen is reduced to water at complex IV. ATP yield depends on coupling and shuttle pathways."
  },
  "enzyme-kinetics": {
    "kind": "comparison",
    "labels": [
      "Low [S]: rate rises",
      "[S] = Km: v = Vmax/2",
      "High [S]: v approaches Vmax"
    ],
    "caption": "Michaelis–Menten model under initial-rate assumptions; these are conceptual states, not a plotted dataset.",
    "note": "v = Vmax[S]/(Km + [S]). Km is not always a binding dissociation constant. Vmax depends on active enzyme concentration."
  },
  "enzyme-inhibition": {
    "kind": "comparison",
    "labels": [
      "Competitive: apparent Km ↑",
      "Pure noncompetitive: Vmax ↓",
      "Uncompetitive: Km and Vmax ↓"
    ],
    "caption": "Idealized reversible inhibition patterns; mixed inhibition has different effects.",
    "note": "Competitive inhibition leaves Vmax unchanged in the classical model. Pure noncompetitive inhibition leaves Km unchanged. Mixed inhibition changes both."
  },
  "protein-structure": {
    "kind": "flow",
    "labels": [
      "Primary sequence",
      "Secondary motifs",
      "Tertiary fold",
      "Quaternary assembly (if present)"
    ],
    "caption": "Hierarchy of structural description, not an obligatory sequential folding pathway.",
    "note": "Hydrophobic effects, hydrogen bonds, ionic interactions and sometimes disulfide bonds contribute to stability. Chaperones assist folding without specifying primary sequence."
  },
  "haemoglobin": {
    "kind": "comparison",
    "labels": [
      "Low PO₂: unloading",
      "High PO₂: loading",
      "Right shift: lower affinity"
    ],
    "caption": "Conceptual oxygen-binding states; adult HbA is an α₂β₂ tetramer with four haem groups.",
    "note": "Cooperative binding produces a sigmoid saturation curve. Increased CO₂, H⁺, temperature and 2,3-BPG favor oxygen unloading."
  },
  "b12-folate": {
    "kind": "flow",
    "labels": [
      "5-methyl-THF",
      "B12-dependent methionine synthase",
      "THF regeneration",
      "Nucleotide synthesis"
    ],
    "caption": "Folate and B12 metabolism intersect at methionine synthase.",
    "note": "Both deficiencies can cause megaloblastic anemia; B12 deficiency may cause neurological injury and elevated methylmalonic acid. Folate alone does not correct B12-related neurological disease."
  },
  "vitamin-d": {
    "kind": "flow",
    "labels": [
      "Skin / diet",
      "Liver: 25(OH)D",
      "Kidney: 1,25(OH)₂D",
      "Vitamin D receptor"
    ],
    "caption": "Hepatic 25-hydroxylation and regulated renal 1α-hydroxylation produce active calcitriol.",
    "note": "Calcitriol promotes intestinal calcium and phosphate absorption. PTH, phosphate and FGF23 regulate renal metabolism; 25(OH)D is the usual status marker."
  },
  "pcr": {
    "kind": "flow",
    "labels": [
      "Template DNA",
      "Strand separation",
      "Primer recognition",
      "DNA synthesis"
    ],
    "caption": "Conceptual amplification of a synthetic target; no experimental settings or protocol.",
    "note": "PCR detects a nucleic-acid target, not necessarily viable organisms. Quantitative assays require validated controls and calibration; Ct values are not directly interchangeable across assays."
  },
  "gel-electrophoresis": {
    "kind": "comparison",
    "labels": [
      "Near wells: larger DNA",
      "Farther toward anode: smaller DNA"
    ],
    "caption": "For typical linear DNA fragments in a suitable gel, smaller fragments migrate farther. Not a laboratory protocol.",
    "note": "DNA carries a negative phosphate backbone. Protein electrophoresis depends on the method; SDS-PAGE is predominantly mass-based, whereas native methods also depend on charge and shape."
  },
  "recombinant-dna": {
    "kind": "flow",
    "labels": [
      "Genetic information",
      "Recombinant expression concept",
      "Protein product",
      "Quality evaluation"
    ],
    "caption": "Conceptual relationship between a coding sequence and a recombinant therapeutic product.",
    "note": "Recombinant expression depends on a suitable expression system, protein folding and product quality. Therapeutic insulin requires validated manufacturing and purification; this diagram is not a production workflow."
  },
  "crispr": {
    "kind": "flow",
    "labels": [
      "Guide recognition",
      "Cas-associated target interaction",
      "Cellular repair outcome"
    ],
    "caption": "Conceptual genome editing mechanism using abstract synthetic targets; no sequences or experimental guidance.",
    "note": "Editing outcomes depend on target context and repair mechanisms. Off-target effects, mosaicism and delivery limitations are important scientific and ethical considerations."
  },
  "monoclonal-antibodies": {
    "kind": "flow",
    "labels": [
      "Antibody binding site",
      "Antigen epitope",
      "Target-specific interaction"
    ],
    "caption": "Antigen recognition occurs through the variable regions; downstream effects depend on antibody properties.",
    "note": "Fab regions mediate binding; Fc regions can recruit immune effector mechanisms. Clinical effects depend on target, affinity, isotype and pharmacokinetics."
  },
  "vaccine-platforms": {
    "kind": "comparison",
    "labels": [
      "Protein/subunit antigen",
      "Nucleic-acid platform",
      "Vector platform",
      "Live or inactivated platform"
    ],
    "caption": "Platform comparison; each presents antigen to the immune system by different means.",
    "note": "Adaptive immunity involves antigen-specific B and T cells and memory. Platform choice affects immune response and safety considerations; recommendations are product- and population-specific."
  },
  "history-taking": {
    "kind": "flow",
    "labels": [
      "Presenting concern",
      "History of present illness",
      "Relevant background",
      "Focused review and summary"
    ],
    "caption": "Structured information gathering; communication remains patient-centered.",
    "note": "Clarify chronology, symptoms, medications, allergies and relevant social/family history. Obtain consent, avoid leading questions and document uncertainty."
  },
  "clinical-examination": {
    "kind": "flow",
    "labels": [
      "Consent and preparation",
      "General observation",
      "Focused examination",
      "Document findings"
    ],
    "caption": "Examination is guided by the clinical question; technique and sequence vary by system.",
    "note": "Interpret findings in context. Inspection, palpation, percussion and auscultation are common modalities, not an invariant order for every system."
  },
  "pharmacokinetics": {
    "kind": "flow",
    "labels": [
      "Absorption",
      "Distribution",
      "Metabolism",
      "Excretion"
    ],
    "caption": "ADME is a conceptual framework; processes overlap in time.",
    "note": "Bioavailability, volume of distribution, clearance and half-life characterize drug disposition. Under linear kinetics, t½ = 0.693 × Vd/CL."
  },
  "vital-signs": {
    "kind": "comparison",
    "labels": [
      "Respiratory rate",
      "Pulse and blood pressure",
      "Temperature",
      "Oxygen saturation and consciousness"
    ],
    "caption": "Vital signs describe different physiological domains; trends and context matter.",
    "note": "Measurement technique and baseline affect interpretation. Early warning scores support escalation under local policy and do not replace clinical judgment."
  },
  "infection-prevention": {
    "kind": "flow",
    "labels": [
      "Recognize exposure risk",
      "Standard precautions",
      "Additional precautions as indicated",
      "Review and document"
    ],
    "caption": "Conceptual infection prevention framework; follow institutional protocols.",
    "note": "Standard precautions apply to all patients. Transmission-based precautions supplement them according to risk and route. Hand hygiene and safe sharps handling are fundamental."
  },
  "safe-administration": {
    "kind": "flow",
    "labels": [
      "Verify prescription",
      "Confirm patient and allergies",
      "Check medication details",
      "Document and monitor"
    ],
    "caption": "Educational safety framework, not a substitute for local medication administration policy.",
    "note": "Check indication, dose, route, timing, contraindications and relevant monitoring. Clarify discrepancies rather than proceeding; document administration and response."
  },
  "bacterial-structure": {
    "kind": "comparison",
    "labels": [
      "Cell envelope",
      "Nucleoid",
      "70S ribosomes",
      "Surface appendages"
    ],
    "caption": "Functional parts of a generic bacterium; not all bacteria possess every structure.",
    "note": "The cytoplasmic membrane supports transport and energy transduction. Peptidoglycan is typical of bacterial walls, with exceptions such as Mycoplasma."
  },
  "gram-comparison": {
    "kind": "comparison",
    "labels": [
      "Gram-positive: thick peptidoglycan",
      "Gram-negative: outer membrane + thin peptidoglycan"
    ],
    "caption": "Typical envelope architectures; exceptions exist.",
    "note": "Gram-negative outer membranes typically contain lipopolysaccharide or related molecules. Gram reaction is a laboratory phenotype, not a complete taxonomic identification."
  },
  "bacterial-morphology": {
    "kind": "comparison",
    "labels": [
      "Coccus: spherical",
      "Bacillus: rod-shaped",
      "Vibrio: curved rod",
      "Spiral forms"
    ],
    "caption": "Morphology categories; shape alone cannot identify species.",
    "note": "Arrangement reflects division planes and cell association. Morphology is combined with other evidence for identification."
  },
  "binary-fission": {
    "kind": "flow",
    "labels": [
      "Parent cell",
      "Chromosome replication and segregation",
      "Septum formation",
      "Daughter cells"
    ],
    "caption": "Generic cell division schematic, not a growth model.",
    "note": "Bacterial division involves coordinated chromosome segregation and envelope remodeling; FtsZ participates in division in many species."
  },
  "viral-structure": {
    "kind": "comparison",
    "labels": [
      "Genome",
      "Capsid",
      "Envelope (some viruses)",
      "Surface proteins"
    ],
    "caption": "Viral components vary by virus family.",
    "note": "Viruses have DNA or RNA genomes and rely on host cells for replication. Enveloped and non-enveloped viruses differ in structure and environmental stability."
  },
  "viral-cycle": {
    "kind": "flow",
    "labels": [
      "Host interaction",
      "Intracellular replication concept",
      "Assembly",
      "Release"
    ],
    "caption": "High-level conceptual sequence; mechanisms vary by virus family.",
    "note": "Viral tropism depends on host factors and cellular permissiveness. Genome type influences replication strategy. No experimental propagation guidance is provided."
  },
  "bacteriophage": {
    "kind": "comparison",
    "labels": [
      "Genome-containing head",
      "Tail structures (some phages)",
      "Host recognition"
    ],
    "caption": "Generic tailed phage architecture; not all phages have tails.",
    "note": "Phages infect bacteria; temperate phages may persist as prophages, while lytic infection can culminate in host-cell lysis."
  },
  "fungal-cell": {
    "kind": "comparison",
    "labels": [
      "Polysaccharide wall",
      "Ergosterol-rich membrane",
      "Nucleus",
      "Vacuole"
    ],
    "caption": "Typical fungal cellular features.",
    "note": "Fungi are eukaryotes. Cell walls contain glucans and chitin in varying proportions; membrane sterols and wall synthesis are important antifungal targets."
  },
  "fungal-morphology": {
    "kind": "comparison",
    "labels": [
      "Yeast",
      "Pseudohyphae",
      "True hyphae"
    ],
    "caption": "Fungal forms differ in growth architecture; some species change morphology.",
    "note": "Yeasts are unicellular forms; hyphae form filamentous networks. Dimorphism is species-dependent and morphology alone is not definitive identification."
  },
  "protozoa": {
    "kind": "comparison",
    "labels": [
      "Unicellular eukaryote",
      "Host-associated forms",
      "Species-specific life cycle"
    ],
    "caption": "Generic categories, not a single parasite life cycle.",
    "note": "Protozoan parasites vary in organelles, motility, host range and life-cycle stages. Identification requires appropriate clinical and laboratory context."
  },
  "helminths": {
    "kind": "comparison",
    "labels": [
      "Nematodes: cylindrical",
      "Cestodes: flattened, typically segmented",
      "Trematodes: flattened, often leaf-shaped"
    ],
    "caption": "Broad morphological comparison.",
    "note": "Helminths are multicellular parasites. Diagnostic stages and host relationships differ substantially across taxa."
  },
  "immune-response": {
    "kind": "flow",
    "labels": [
      "Recognition",
      "Engulfment",
      "Phagosome maturation",
      "Intracellular processing"
    ],
    "caption": "Conceptual phagocytosis sequence; not every immune response involves phagocytosis.",
    "note": "Innate receptors recognize microbial or damage-associated patterns. Phagolysosomal mechanisms, inflammatory signaling and antigen presentation contribute to host defense."
  },
  "antimicrobial-mechanisms": {
    "kind": "comparison",
    "labels": [
      "Cell wall synthesis",
      "Protein synthesis",
      "Nucleic acid processes",
      "Metabolic pathways"
    ],
    "caption": "Broad drug target categories; not a prescribing or resistance-selection guide.",
    "note": "Selective toxicity exploits differences between microbial and host biology. Susceptibility depends on organism, agent and validated laboratory interpretation."
  },
  "biofilm": {
    "kind": "comparison",
    "labels": [
      "Surface association",
      "Microbial community",
      "Extracellular matrix"
    ],
    "caption": "Structural relationships within a generic biofilm; no formation conditions are shown.",
    "note": "Biofilm matrices may contain polysaccharides, proteins and extracellular DNA. Physiological heterogeneity can contribute to antimicrobial tolerance, distinct from inherited resistance."
  },
  "virtual-microscopy": {
    "kind": "comparison",
    "labels": [
      "Magnification",
      "Resolution",
      "Contrast"
    ],
    "caption": "Separate optical concepts; increasing magnification does not necessarily improve resolution.",
    "note": "Resolution depends on wavelength and numerical aperture. Contrast makes structures distinguishable; artefacts and specimen preparation affect interpretation."
  },
  "susceptibility": {
    "kind": "flow",
    "labels": [
      "Synthetic laboratory result",
      "Validated interpretive criteria",
      "Quality control",
      "Report interpretation"
    ],
    "caption": "Conceptual interpretation, not a test procedure or treatment recommendation.",
    "note": "Zone size or MIC must be interpreted using organism- and agent-specific standards and quality controls. Raw values alone do not establish clinical susceptibility."
  }
};
export const TOPIC_NOTES:Record<string,string>={
  "skeletal": "Bone and cartilage provide support, protection and leverage. Bone remodeling couples osteoclast resorption to osteoblast formation; joints determine movement and load transfer.",
  "muscular": "Skeletal muscle generates force through actin–myosin interaction regulated by calcium and ATP. Motor units coordinate recruitment, while architecture influences force and excursion.",
  "cardiovascular": "The heart drives pulmonary and systemic circulation. Pressure gradients, vascular resistance, compliance and autonomic control determine flow and arterial pressure.",
  "respiratory": "Ventilation renews alveolar gas; diffusion across the alveolar-capillary barrier and perfusion enable exchange. Gas transport and respiratory control maintain homeostasis.",
  "nervous": "Neurons integrate electrical and chemical signals; glia support neural function. Central and peripheral circuits mediate sensory input, motor output and autonomic regulation.",
  "digestive": "The gastrointestinal tract coordinates motility, secretion, digestion and absorption. Accessory organs contribute enzymes and bile; enteric and hormonal signaling regulate function.",
  "urinary": "Nephrons filter plasma and modify tubular fluid by reabsorption and secretion. Renal regulation of volume, electrolytes and acid–base balance supports homeostasis.",
  "endocrine": "Hormones signal through specific receptors. Feedback loops regulate secretion; signaling mechanisms vary with hormone chemistry and receptor location.",
  "lymphatic": "Lymphatic vessels return interstitial fluid and transport immune cells. Lymphoid organs support antigen encounter and adaptive immune responses.",
  "reproductive": "Gametogenesis and endocrine regulation support reproduction. Gonadal hormones participate in feedback across the hypothalamic–pituitary–gonadal axis.",
  "sense-organs": "Sensory receptors transduce physical or chemical stimuli into neural signals. Central pathways process modality-specific information.",
  "integumentary": "Skin provides a barrier, sensation, thermoregulation and immune surveillance. Epidermal and dermal structures have distinct roles in protection and repair.",
  "bacteriology": "Bacterial classification integrates morphology, envelope architecture, physiology and molecular evidence. Structure–function relationships explain many diagnostic and therapeutic concepts.",
  "virology": "Viral genome and capsid architecture influence host interactions. Viral replication is host-dependent and varies across genome classes; laboratory detection does not necessarily establish infectivity.",
  "mycology": "Fungi are eukaryotes with distinctive walls and membranes. Yeast, filamentous and dimorphic forms illustrate diversity in morphology and host interactions.",
  "parasitology": "Medical parasitology integrates organism morphology, host relationships, life-cycle concepts and diagnostic interpretation. Species-specific evidence is essential.",
  "microbial-immunology": "Innate and adaptive host defenses interact with microbial structures. Antimicrobial action, resistance and tolerance are distinct concepts.",
  "diagnostic-microbiology": "Diagnostic interpretation integrates specimen context, analytical performance, quality control and clinical probability. Virtual results are educational, not clinical decisions."
};
