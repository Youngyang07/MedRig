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

Object.assign(VISUAL_LESSONS,{"pharmacology-general-lesson":{"kind":"flow","labels":["Target recognition","Target interaction","Functional response"],"caption":"Distinguish target binding from functional response and therapeutic benefit.","note":"Drugs modify biological processes through receptors, enzymes, ion channels, transporters or physicochemical mechanisms. Selectivity is relative and concentration-dependent; off-target effects may increase with exposure."},"pharmacology-kinetics-lesson":{"kind":"flow","labels":["Absorption","Distribution","Metabolism and excretion"],"caption":"ADME processes overlap. Half-life depends on clearance and distribution volume.","note":"Bioavailability is the fraction of administered dose reaching systemic circulation unchanged. Apparent volume of distribution relates amount in the body to plasma concentration. Clearance relates elimination rate to concentration; in a linear one-compartment model half-life equals ln(2) × Vd / CL."},"pharmacology-dynamics-lesson":{"kind":"flow","labels":["Free ligand","Receptor binding","Response or blockade"],"caption":"Affinity describes binding; efficacy describes functional activation. EC50 need not equal Kd.","note":"A reversible ligand binding a single class of independent sites at equilibrium has fractional occupancy [L]/(Kd+[L]). Agonist efficacy, receptor reserve and downstream signaling determine response. Competitive antagonists can shift agonist concentration–response curves rightward in ideal models."},"pharmacology-autonomic-lesson":{"kind":"flow","labels":["Neurotransmitter release","Receptor recognition","Effector response"],"caption":"Receptor subtype, location and signaling determine organ response.","note":"Acetylcholine activates nicotinic ion channels or muscarinic GPCRs. Adrenergic alpha and beta receptors are GPCRs with subtype-specific signaling. Tissue distribution explains diverse autonomic effects."},"pharmacology-cardiac-lesson":{"kind":"flow","labels":["Target interaction","Cardiac or vascular response","Haemodynamic change"],"caption":"Blood pressure reflects cardiac output and systemic vascular resistance; effects vary by drug and patient.","note":"Cardiovascular drugs can alter heart rate, contractility, vascular resistance and fluid balance. Beta-adrenoceptor blockade can reduce cardiac adrenergic signaling; calcium channel blockade affects electrical activity or smooth muscle depending on selectivity."},"pharmacology-neural-lesson":{"kind":"flow","labels":["Transmitter release","Postsynaptic receptor","Signal termination"],"caption":"Distinguish neurotransmitter concentration from receptor activation.","note":"Synaptic transmission involves transmitter release, receptor activation and signal termination through uptake, diffusion or metabolism. Drugs may affect any of these processes. Ionotropic receptors act through channels; metabotropic receptors act through signaling pathways."},"pharmacology-endocrine-lesson":{"kind":"flow","labels":["Hormone binding","Intracellular signaling","Metabolic response"],"caption":"Hormone action depends on target tissue and receptor signaling.","note":"Peptide hormones often signal at cell-surface receptors; steroid hormones act primarily through intracellular receptors that regulate transcription. Insulin receptor tyrosine kinase signaling regulates metabolism and GLUT4 trafficking in muscle and adipose tissue."},"pharmacology-respiratory-lesson":{"kind":"flow","labels":["Receptor binding","cAMP signaling","Smooth muscle relaxation"],"caption":"Mechanism and clinical indication are distinct; follow current clinical guidelines.","note":"Beta2-adrenergic signaling can relax airway smooth muscle through cAMP-dependent pathways. Anti-inflammatory agents act on distinct inflammatory processes; bronchodilation and inflammation control are not interchangeable."},"pharmacology-renal-lesson":{"kind":"flow","labels":["Tubular transporter","Transport inhibition","Altered solute handling"],"caption":"Sites of action differ along the nephron; clinical effects depend on renal function and physiology.","note":"Renal transport proteins control electrolyte and water handling. Loop diuretics inhibit NKCC2 in the thick ascending limb; thiazide-type agents inhibit NCC in the distal convoluted tubule. Altered solute transport affects downstream water and electrolyte balance."},"pharmacology-antimicrobial-lesson":{"kind":"flow","labels":["Microbial target","Target interaction","Functional disruption"],"caption":"Drug target, organism and host context affect antimicrobial activity.","note":"Antimicrobial agents target differences in microbial and host biology, including cell wall synthesis, ribosomes and nucleic acid processes. Resistance and tolerance are distinct phenomena; clinical susceptibility is interpreted using validated standards."},"pharmacology-gi-lesson":{"kind":"flow","labels":["Secretory stimulation","Proton pump","Gastric acid secretion"],"caption":"Acid suppression is mechanistically distinct from neutralization of existing acid.","note":"Parietal cells secrete acid through the apical H+/K+ ATPase. Histamine, gastrin and acetylcholine regulate secretion through interacting pathways. Drug classes may reduce stimulation or inhibit the final secretory mechanism."},"pharmacology-immune-lesson":{"kind":"flow","labels":["Immune target","Binding or signaling modulation","Altered immune response"],"caption":"Target specificity does not guarantee absence of systemic effects.","note":"Immune-modifying agents can alter cytokine signaling, lymphocyte activation or immune effector mechanisms. Therapeutic antibodies bind specific targets; their biological effects depend on target and antibody properties."},"pharmacology-toxicology-lesson":{"kind":"flow","labels":["Exposure","Biological interaction","Adverse outcome"],"caption":"Hazard is distinct from risk; suspected poisoning requires urgent professional assessment.","note":"Toxicity depends on exposure, susceptibility, mechanism and time. Adverse drug reactions may be predictable from pharmacology or arise through less predictable immune or idiosyncratic mechanisms. Therapeutic index is a population-level concept and does not define a safe individual dose."},"pharmacology-clinical-lesson":{"kind":"flow","labels":["Medication review","Interaction assessment","Clinical monitoring"],"caption":"Do not use educational models for prescribing or dosing decisions.","note":"Drug interactions may be pharmacokinetic, altering exposure, or pharmacodynamic, altering effects without necessarily changing concentration. Evidence appraisal considers study design, population, effect size and uncertainty. Therapeutic monitoring requires validated drug-specific interpretation."},"pharmacy-pharmaceutics-lesson":{"kind":"flow","labels":["Dosage form","Release","Availability"],"caption":"Formulation design balances product quality, performance and patient needs.","note":"Dosage forms deliver active ingredients through appropriate routes. Excipients can affect stability, release, acceptability and manufacturability. Immediate and modified release describe different delivery objectives, not interchangeable products."},"pharmacy-chemistry-lesson":{"kind":"flow","labels":["Chemical structure","Ionization","Solubility and partitioning"],"caption":"pKa is an equilibrium property; pH affects ionization.","note":"Weak acids and bases partition between ionized and unionized species according to pH and pKa. Ionization influences aqueous solubility and membrane partitioning. Other factors including molecular size, transporters and solid-state properties affect drug behavior."},"pharmacy-medicinal-lesson":{"kind":"flow","labels":["Molecular structure","Target recognition","Measured activity"],"caption":"Binding affinity alone cannot establish clinical efficacy.","note":"Structural changes can alter target affinity, selectivity, metabolism and physicochemical properties. Hydrogen bonding, electrostatic interactions and hydrophobic effects contribute to molecular recognition. Experimental evidence is required to establish activity."},"pharmacy-physical-lesson":{"kind":"flow","labels":["Solid surface","Dissolved molecules","Diffusive transport"],"caption":"Diffusion and dissolution are distinct; simplified models require stated assumptions.","note":"Diffusion is net movement down a chemical potential gradient. In a simplified dilute system, Fick's first law relates flux to the concentration gradient. Dissolution also depends on interfacial area and concentration differences."},"pharmacy-natural-lesson":{"kind":"flow","labels":["Natural source","Chemical characterization","Evidence assessment"],"caption":"Botanical identity and standardization are important; avoid unverified therapeutic claims.","note":"Natural products include diverse secondary metabolites such as alkaloids, terpenoids and phenolic compounds. Identity, purity, variability and evidence of benefit and harm require evaluation. Natural origin does not imply safety."},"pharmacy-biopharmaceutics-lesson":{"kind":"flow","labels":["Dosage form","Dissolution","Absorption and systemic exposure"],"caption":"In vitro release does not necessarily predict individual plasma concentrations.","note":"For many oral solid forms, disintegration and dissolution precede absorption. Membrane permeability, first-pass metabolism and gastrointestinal conditions can influence systemic availability. Dissolution testing and bioequivalence address different questions."},"pharmacy-analysis-lesson":{"kind":"flow","labels":["Sample signal","Separation or detection","Validated interpretation"],"caption":"A peak or signal requires validated identification and quantification.","note":"Chromatography separates components based on differential interactions with stationary and mobile phases. Spectroscopy measures interactions with electromagnetic radiation. Validation evaluates relevant characteristics such as specificity, accuracy, precision and range."},"pharmacy-microbiology-lesson":{"kind":"flow","labels":["Quality requirements","Validated controls","Quality assessment"],"caption":"Distinguish sterility assurance from a single test result.","note":"Microbiological quality depends on product type, intended use and applicable standards. Sterile products require validated sterility assurance systems; nonsterile products have appropriate microbial quality requirements. Quality controls support but do not replace process assurance."},"pharmacy-industry-lesson":{"kind":"flow","labels":["Product requirements","Process controls","Quality evaluation"],"caption":"Quality must be built into processes rather than relying only on finished-product testing.","note":"Good manufacturing practice integrates qualified systems, documentation, validated processes, change control and investigation of deviations. Quality by design links product attributes to process understanding and risk management."},"pharmacy-hospital-lesson":{"kind":"flow","labels":["Medication history","Reconciliation","Communication"],"caption":"Medication reconciliation compares reliable medication information across transitions of care.","note":"Hospital pharmacy supports medication selection, procurement, storage, reconciliation and safe distribution within multidisciplinary care. Medication discrepancies and high-risk processes require structured safeguards and local procedures."},"pharmacy-clinical-lesson":{"kind":"flow","labels":["Collect information","Assess medication issues","Collaborative plan"],"caption":"Patient-centered review is not a generic dose calculator.","note":"Medication review evaluates indication, effectiveness, safety, adherence and patient preferences. Evidence is interpreted in context of comorbidities, organ function and treatment goals. Recommendations require professional judgment and current guidance."},"pharmacy-community-lesson":{"kind":"flow","labels":["Listen","Explain","Confirm understanding"],"caption":"Counseling must be adapted to language, literacy and patient circumstances.","note":"Pharmaceutical care involves clear communication, confidentiality, medication literacy and recognition of situations requiring referral. Teach-back checks understanding by asking a person to explain information in their own words."},"pharmacy-biotech-lesson":{"kind":"flow","labels":["Protein structure","Quality attributes","Comparative evidence"],"caption":"Biologics require appropriate characterization; similarity is not established by sequence alone.","note":"Therapeutic proteins have higher-order structures and product-specific quality attributes. Aggregation, post-translational modifications and biological activity can affect performance. Biosimilarity requires a comparative evidence framework."},"pharmacy-ethics-lesson":{"kind":"flow","labels":["Identify issue","Consider duties","Document justified decision"],"caption":"Ethical principles do not replace applicable law or professional standards.","note":"Pharmacy ethics includes respect for autonomy, confidentiality, accountability and avoidance of harm. Legal obligations vary by jurisdiction and change over time; consult current official requirements and institutional policies."},"pharmacy-safety-lesson":{"kind":"flow","labels":["Suspected reaction","Safety report","Signal evaluation"],"caption":"Signal detection and causal assessment are distinct.","note":"Pharmacovigilance collects and evaluates suspected adverse reactions to identify possible safety signals. Spontaneous reports are subject to underreporting, confounding and reporting bias. A signal warrants assessment but is not proof of causation."}});

Object.assign(VISUAL_LESSONS,{"alveolar-barrier":{"kind":"flow","labels":["Alveolar gas","Type I epithelium","Basal laminae","Capillary endothelium","Blood"],"caption":"Surfactant reduces surface tension. Edema can impair gas transfer by increasing diffusion distance.","note":"Type I alveolar epithelial cells form a thin gas exchange surface. Type II cells produce surfactant and contribute to epithelial repair. The diffusion barrier includes alveolar lining, epithelium, basal laminae and capillary endothelium. Flux increases with surface area and partial-pressure gradient and decreases with thickness."},"epithelial-histology":{"kind":"comparison","labels":["Apical surface","Epithelial cells","Basement membrane","Connective tissue"],"caption":"Classify stratified epithelia by surface-cell shape, not basal-cell shape.","note":"Epithelia are classified by cell layers and apical cell shape. Simple squamous epithelium facilitates exchange; cuboidal and columnar cells often support secretion or absorption; stratified squamous epithelia provide protection. All epithelia have polarity and rest on a basement membrane."},"sickle-variant":{"kind":"flow","labels":["HBB variant","Altered beta globin","HbS polymerization","Red cell deformation"],"caption":"A missense variant changes an amino acid; genetic variation is not synonymous with disease.","note":"The HbS variant replaces glutamate with valine at residue six of mature beta globin. Under deoxygenated conditions HbS can polymerize, deforming red cells and contributing to hemolysis and vaso-occlusion. Disease severity depends on genotype and modifying factors."},"haem-structure":{"kind":"comparison","labels":["Alpha globin","Beta globin","Haem groups","Oxygen binding"],"caption":"Deoxyhaemoglobin structure 4HHB is a structural snapshot, not a moving molecule.","note":"Adult HbA is a tetramer of two alpha and two beta globin chains, each containing a haem group. Ferrous iron binds oxygen reversibly; cooperative interactions between subunits contribute to the sigmoidal oxygen-binding curve."},"mechanism-anemia":{"kind":"flow","labels":["Hemoglobin concentration","Oxygen content","Tissue oxygen delivery"],"caption":"Oxygen saturation describes the proportion of occupied binding sites, not total hemoglobin concentration.","note":"Anemia reduces hemoglobin concentration and may impair blood oxygen content even with normal oxygen saturation. Mean corpuscular volume helps categorize anemia, but does not establish its cause. Mechanisms include reduced production, blood loss and increased destruction. Interpret history and laboratory results together."},"oxygen-assessment-concept":{"kind":"flow","labels":["Optical signal","Estimated saturation","Clinical assessment"],"caption":"A reading must be interpreted with the whole patient, not in isolation.","note":"Pulse oximetry estimates arterial oxygen saturation using differential light absorption. It does not directly measure ventilation, hemoglobin concentration or tissue oxygen delivery. Motion and reduced perfusion may affect readings. Integrate respiratory effort, symptoms and trends with the clinical context."},"biologic-structure-quality":{"kind":"flow","labels":["Sequence","Higher-order structure","Functional characterization"],"caption":"A structural model is one component of characterization, not an assay of therapeutic effectiveness.","note":"Protein therapeutics depend on sequence, three-dimensional folding, chemical modifications and biological activity. Characterization requires complementary analytical evidence; a single structural observation cannot establish product equivalence or clinical performance."},"envelope-selectivity":{"kind":"comparison","labels":["Cytoplasmic membrane","Peptidoglycan","Outer membrane in typical Gram-negative cells"],"caption":"Human cells lack peptidoglycan; exceptions to typical bacterial envelope patterns exist.","note":"Typical Gram-positive cells have thick peptidoglycan outside the cytoplasmic membrane. Typical Gram-negative cells have a thinner peptidoglycan layer in a periplasm bounded by inner and outer membranes. Envelope architecture influences molecular access and target availability, but does not determine susceptibility alone."},"affinity-efficacy":{"kind":"flow","labels":["Free ligand","Receptor binding","Signal transduction","Measured response"],"caption":"For simple independent sites at equilibrium, occupancy is [L]/([L]+Kd). Occupancy does not equal clinical effect.","note":"Affinity describes binding preference; efficacy describes the ability of a bound ligand to produce a response. Potency describes the concentration or dose needed for a specified effect in a defined system. Receptor reserve and downstream signaling can make EC50 different from Kd."},"release-exposure":{"kind":"flow","labels":["Dosage form","Dissolved drug","Absorption","Systemic exposure"],"caption":"A normalized dissolution model must not be used as a personal dosing calculator.","note":"For many oral solid medicines, release and dissolution precede absorption. Systemic exposure depends also on permeability, presystemic metabolism and clearance. In vitro release curves measure a different quantity from plasma concentration–time profiles. Formulation-specific performance requires validated evidence."}});

Object.assign(VISUAL_LESSONS,{"cardiac-conduction":{"kind":"flow","labels":["SA node","Atrial myocardium","AV node","His–Purkinje system","Ventricular myocardium"],"caption":"A conduction disturbance may alter activation timing; an ECG is interpreted with clinical context, not from one waveform alone.","note":"Pacemaker cells depolarize spontaneously through changing ionic conductances; ventricular myocytes instead have a relatively stable resting potential and a prolonged calcium-associated plateau. Refractoriness limits summation of contractions. The surface ECG records summed electrical activity rather than muscle force."},"renal-filtration":{"kind":"flow","labels":["Glomerulus","Bowman space","Proximal tubule","Loop of Henle","Distal tubule and collecting duct"],"caption":"Albumin in urine can reflect barrier or tubular abnormalities; filtration estimates must be interpreted in context.","note":"The proximal tubule recovers much filtered water and solute; the loop of Henle contributes to medullary gradients. Distal segments adjust electrolyte and acid-base balance. Collecting ducts vary water permeability in response to vasopressin. Excretion equals filtration minus reabsorption plus secretion for a substance."},"neuronal-excitability":{"kind":"flow","labels":["Resting potential","Threshold","Depolarization","Repolarization","Synaptic transmission"],"caption":"Excitability is a membrane property; not every depolarization reaches threshold. Different cell types have different action-potential mechanisms.","note":"In a typical axon, voltage-gated sodium channels support rapid depolarization and potassium conductance supports repolarization. Myelination increases conduction efficiency through saltatory propagation between nodes. At chemical synapses, calcium entry triggers transmitter release; receptor properties determine postsynaptic responses."},"cell-injury":{"kind":"comparison","labels":["Stress","Adaptation or injury","Reversible dysfunction","Irreversible injury or regulated death"],"caption":"Pathology integrates morphology, mechanism and clinical setting; no single morphological feature establishes every diagnosis.","note":"Apoptosis involves regulated cellular dismantling, commonly with caspase activation, nuclear fragmentation and removal of cellular remnants. Necrosis involves loss of membrane integrity and leakage of contents, frequently with inflammation. Regulated necrotic pathways also exist; the distinction is not simply programmed versus accidental death."},"inflammation-repair":{"kind":"comparison","labels":["Tissue injury","Vascular response","Leukocyte recruitment","Resolution or repair"],"caption":"Inflammation can be protective or harmful. Symptoms and laboratory markers are nonspecific and require clinical interpretation.","note":"Resolution involves termination of inflammatory signals, clearance of debris and restoration of tissue homeostasis. Regeneration depends on viable cells and preserved supporting architecture; repair by fibrosis may occur when damage is extensive. Chronic inflammation involves persistent stimuli, immune activation and tissue remodeling."},"clinical-evidence":{"kind":"comparison","labels":["Study question","Population and comparison","Outcome measurement","Effect estimate and uncertainty"],"caption":"Consider population, outcomes, follow-up, harms and applicability before generalizing study findings. These are fictional numbers.","note":"In a synthetic trial, event risk is 20% in one group and 10% in another. The relative risk is 0.5 and absolute risk difference is 10 percentage points. Confidence intervals describe uncertainty under statistical assumptions; statistical significance does not alone establish clinical importance."},"fluid-assessment":{"kind":"comparison","labels":["Intake and losses","Fluid compartments","Clinical observations","Document and communicate"],"caption":"Communicate unexpected changes using local escalation pathways; the educational discussion is not an individualized fluid prescription.","note":"Edema describes excess interstitial fluid and can coexist with reduced effective circulating volume. Nursing assessment integrates documented intake and output, weight trends, symptoms, examination and prescribed monitoring. Isolated observations cannot determine the cause of fluid imbalance."},"maternal-newborn":{"kind":"comparison","labels":["Placental exchange","Birth transition","Pulmonary circulation","Postnatal adaptation"],"caption":"Maternal and newborn care requires supervised skills and context-specific protocols. Abnormal observations require timely assessment rather than assumptions based on normal adaptation.","note":"At birth, lung expansion and falling pulmonary vascular resistance redirect blood toward the lungs. Loss of placental circulation changes systemic resistance and pressure relationships; fetal shunts undergo functional and later anatomical changes over varying time courses."},"nursing-communication":{"kind":"comparison","labels":["Listen","Clarify needs","Explain options","Check understanding","Document and communicate"],"caption":"Use fictional examples for learning. Real assessments require supervision and local professional standards.","note":"Community health considers social determinants, access barriers, prevention and continuity of care. Health promotion requires culturally appropriate communication, informed consent and confidentiality. A structured handover separates observed facts from interpretation and communicates unresolved concerns."},"beta-oxidation":{"kind":"flow","labels":["Fatty acyl-CoA","Mitochondrial entry","Beta-oxidation","Acetyl-CoA","TCA or ketone production"],"caption":"Energy yield depends on substrate and accounting assumptions; do not equate nutritional ketosis with pathological ketoacidosis.","note":"Acetyl-CoA can enter the TCA cycle or support hepatic ketone-body production during appropriate metabolic states. Ketone bodies are exported and used by extrahepatic tissues with suitable enzymes. The liver lacks the enzyme needed for ordinary ketone-body utilization. Odd-chain fatty acids also yield propionyl-CoA."},"amino-acid-nitrogen":{"kind":"flow","labels":["Amino acid","Transamination","Nitrogen transport","Hepatic urea cycle","Renal excretion"],"caption":"Ammonia accumulation can impair brain function; interpretation of abnormal nitrogen metabolism requires clinical evidence.","note":"In the liver, mitochondrial and cytosolic reactions convert nitrogen into urea. One urea nitrogen derives from ammonia and the other from aspartate. The carbon derives from bicarbonate. The pathway consumes three ATP molecules corresponding to four high-energy phosphate bonds."},"nucleotide-turnover":{"kind":"comparison","labels":["Precursors","De novo synthesis or salvage","Nucleotide pools","DNA and RNA or degradation"],"caption":"Folate-dependent reactions connect one-carbon metabolism to nucleotide synthesis. A high urate concentration alone does not establish a specific disease.","note":"Salvage pathways reuse bases or nucleosides and reduce the need for de novo synthesis. Ribonucleotide reductase contributes to deoxyribonucleotide production. Purine degradation in humans ultimately produces uric acid; pyrimidine degradation follows different routes. Balanced nucleotide pools support DNA replication and repair."},"gene-regulation":{"kind":"flow","labels":["Chromatin accessibility","Transcription","RNA processing and stability","Translation","Protein regulation"],"caption":"Gene expression varies between cell types even when most cells share the same genome. A single chromatin mark is not a universal switch.","note":"RNA processing, stability, localization and translation provide additional regulatory layers. Protein modification and degradation alter the abundance or activity of final products. Epigenetic regulation concerns changes in gene activity associated with chromatin or related mechanisms, without necessarily changing DNA sequence."},"hardy-weinberg":{"kind":"comparison","labels":["Allele frequencies","Model assumptions","Expected genotype frequencies","Compare observed and expected"],"caption":"These are population expectations, not a prediction of an individual's genetic condition.","note":"If p = 0.8 and q = 0.2 in a fictional population, the expected heterozygote proportion is 2 × 0.8 × 0.2 = 0.32. Departures from expected proportions can have multiple causes, including population structure, nonrandom mating or sampling variation."},"variant-interpretation":{"kind":"comparison","labels":["Variant detection","Evidence categories","Classification","Contextual interpretation"],"caption":"A variant of uncertain significance is not equivalent to a confirmed disease-causing variant. Genetic counseling and interpretation require qualified specialists.","note":"Evidence can include population frequency, segregation, functional studies, computational predictions and established disease mechanisms. Evidence strength varies, and classifications may change as new information becomes available. Penetrance and expressivity affect genotype–phenotype relationships."},"sequence-evidence":{"kind":"comparison","labels":["Reference sequence","Alignment","Similarity evidence","Functional hypothesis"],"caption":"Use benign illustrative sequences and curated annotations; distinguish prediction from experimental observation.","note":"Sequence similarity can support hypotheses about homology, conserved domains or functional relationships. It does not by itself prove identical function, substrate specificity or clinical behavior. Annotation should integrate orthogonal evidence, and database identifiers and versions should be recorded."},"bioprocess-concepts":{"kind":"comparison","labels":["Inputs","Biological transformation","Recovery","Quality characterization"],"caption":"This is a systems-level description, not a culturing, manufacturing or optimization protocol.","note":"Yield describes recovery or formation relative to a stated basis. Purity, identity, activity and stability describe different product attributes. A higher yield does not necessarily improve product quality. Measurement uncertainty and variability must be understood before comparing performance."},"immunoassay-principles":{"kind":"comparison","labels":["Recognition","Signal generation","Calibration and controls","Interpretation"],"caption":"A positive signal is not automatically evidence of a particular disease or organism. No experimental conditions or diagnostic recommendations are provided.","note":"Analytical sensitivity concerns the ability to measure low amounts of an analyte; diagnostic sensitivity is the proportion of people with a defined condition who test positive in an evaluated setting. Specificity, calibration, controls and measurement uncertainty support interpretation."},"innate-adaptive":{"kind":"comparison","labels":["Barrier and recognition","Innate effectors","Antigen presentation","Adaptive response","Memory"],"caption":"Immune activation can be protective or contribute to tissue injury. A single immune marker is rarely sufficient for diagnosis.","note":"Adaptive responses involve antigen-specific lymphocytes. B cells can differentiate into antibody-secreting plasma cells; T-cell subsets support regulation, coordination and responses to infected or abnormal cells. Memory contributes to more efficient responses after some subsequent exposures. The two immune systems cooperate rather than operate as isolated sequences."},"diagnostic-probability":{"kind":"comparison","labels":["Test result","Reference classification","Contingency table","Predictive value"],"caption":"The example is synthetic and not an instruction for diagnosis or specimen handling.","note":"In a fictional dataset, 30 results are true positive and 10 are false positive. Positive predictive value is 30/(30+10) = 75%. Sampling, reference-standard limitations and clinical context affect the usefulness of such estimates. A laboratory signal may reflect a target without establishing active disease."},"host-microbe":{"kind":"comparison","labels":["Microbial presence","Host interaction","Host response","Clinical significance"],"caption":"Avoid interpreting a teaching example as a real patient result. This lesson does not provide organism cultivation or infection procedures.","note":"The host barrier, immune response, microbial properties and local environment influence outcomes. Commensal relationships can change when barriers or host conditions change. Detection of microbial material alone may not establish causation or viability. Clinical microbiology combines relevant observations with validated test interpretation."},"clearance-distribution":{"kind":"comparison","labels":["Distribution","Clearance","Elimination constant","Relative concentration decline"],"caption":"This calculation is normalized and nonclinical; it cannot determine a person's dose, interval or treatment.","note":"For an ideal linear one-compartment model, elimination rate constant k = CL/V and half-life = ln(2)/k. If k = 0.35 per abstract time unit, half-life is about 1.98 time units. Multi-compartment behavior, nonlinear elimination and changing physiology can invalidate simple assumptions."},"concentration-response":{"kind":"comparison","labels":["Ligand concentration","Receptor interaction","Signal transduction","Graded response"],"caption":"Curves compare abstract laboratory responses. They do not establish safety, therapeutic superiority or patient dosing.","note":"In an ideal reversible competitive-antagonism model, an antagonist increases the agonist concentration needed for a given response while the same maximum may be attainable. Other interaction mechanisms may change maximal response. Receptor occupancy, downstream amplification and receptor reserve affect curve shape."},"interaction-evidence":{"kind":"comparison","labels":["Exposure or target interaction","Altered concentration or response","Evidence evaluation","Professional interpretation"],"caption":"Always consult current approved drug information and qualified professionals for actual prescribing. This lesson gives no medication-specific advice.","note":"An abstract example of reduced elimination illustrates increased exposure under fixed linear assumptions. Two agents acting on a common physiological process may instead have additive or opposing effects. Clinical importance depends on magnitude, patient factors, evidence and therapeutic context."},"formulation-properties":{"kind":"comparison","labels":["Active ingredient and excipients","Dosage form","Release behavior","Quality evidence"],"caption":"Conceptual learning only; no formulation recipe, production settings or instructions for modifying medicines.","note":"A quality specification identifies attributes and acceptance criteria supported by appropriate evidence. Modified-release forms may rely on diverse mechanisms, so visual appearance cannot establish release behavior. Product-specific information is required to understand administration restrictions."},"analytical-validation":{"kind":"comparison","labels":["Intended measurand","Analytical signal","Performance evaluation","Validated interpretation"],"caption":"A teaching result is not a release decision for a real pharmaceutical batch. No laboratory procedure or acceptance threshold is prescribed.","note":"An assay can be precise but inaccurate when repeated measurements cluster around a biased value. Calibration, reference materials, system suitability and uncertainty assessment support defensible interpretation. Validation requirements depend on the method and applicable quality framework."},"medication-quality-review":{"kind":"flow","labels":["Collect medication information","Compare sources","Clarify discrepancies","Collaborative review and documentation"],"caption":"Professional practice requires supervised training and jurisdiction-specific standards. No real medication changes are advised.","note":"A fictional case with inconsistent medication lists illustrates an information problem rather than a reason to independently change treatment. Clarification may involve checking reliable records and discussing discrepancies with the responsible care team. Confidentiality and patient involvement are essential."}});

Object.assign(VISUAL_LESSONS,{"medical-homeostasis":{"kind":"cycle","labels":["Disturbance","Sensor","Integrating center","Effector","Feedback"],"caption":"Use the MedRig anatomy and physiology lessons to trace structure, function and regulation. A teaching feedback model is not a diagnosis or treatment algorithm.","note":"Negative feedback reduces a disturbance in a controlled variable. For example, increased plasma osmolality stimulates hypothalamic pathways that promote vasopressin release and thirst; changes in renal water handling and intake influence osmolality. Feedback systems interact with one another, and set points, response strength and delays can change with physiological state."},"clinical-handover-safety":{"kind":"flow","labels":["Situation","Background","Assessment and uncertainty","Communication and follow-up"],"caption":"This is a preparation lesson for supervised clinical practice, not an internship, professional qualification, independent patient assessment or treatment recommendation.","note":"In a fictional case, a student observes a change in vital signs and an incomplete record. An effective handover distinguishes measured observations from hypotheses, states uncertainty, identifies the responsible team and communicates the need for further assessment through local procedures. Checking understanding and closed-loop communication can clarify responsibilities."},"integrated-homeostasis":{"kind":"flow","labels":["Ventilation and gas exchange","Blood transport","Tissue metabolism","Renal and autonomic regulation"],"caption":"Compare the cardiac cycle, gas exchange and renal physiology models within MedRig. Their simplified readouts are educational and cannot establish an individual diagnosis.","note":"The kidneys alter water and electrolyte excretion over time, influencing extracellular fluid volume. Baroreceptor responses act more rapidly on autonomic regulation of heart and vessels. Respiratory and renal processes contribute to acid-base balance on different time scales. Integrated models must specify their assumptions because variables such as pressure, volume, oxygen content and flow are related but not interchangeable."},"biochemical-test-interpretation":{"kind":"flow","labels":["Biochemical production","Distribution","Removal","Measured concentration"],"caption":"Use synthetic examples and compare the effects of production and removal rather than assigning a diagnosis from one numerical value. Actual interpretation requires validated methods and clinical context.","note":"In a simplified steady-state compartment, production and removal rates are equal even when turnover is rapid. Concentration can change with altered production, clearance, distribution volume or sampling conditions. Enzyme activity assays and concentrations describe different quantities. Reference intervals and decision limits have distinct purposes and may depend on assay, population and clinical setting."}});

Object.assign(VISUAL_LESSONS,{"instrument-signal-chain":{"kind":"flow","labels":["Measurand","Sensor and transducer","Signal conditioning","Digitization","Interpretation"],"caption":"In a synthetic sensor model, compare input-dependent response with background and identify which assumptions are needed to infer the input. Instrument specifications and actual experimental performance are different.","note":"A transducer converts a physical or chemical change into a measurable signal, which may be conditioned, amplified or digitized before interpretation. Noise contributes random variation, while offset and drift may introduce systematic variation. Calibration relates the measured response to reference quantities within a defined range. A display with many decimal places does not establish equivalent measurement accuracy."},"spectrophotometry":{"kind":"flow","labels":["Incident light","Sample absorption","Transmitted light","Optical detector","Calculated absorbance"],"caption":"Compare hypothetical absorbance values with transmitted fractions and explain why a calibration range matters. This is an optical teaching model, not a protocol for measuring a biological sample.","note":"For an ideal absorbing species at a fixed wavelength, path length and absorption coefficient, doubling concentration doubles absorbance, but does not halve transmitted light. For example, A = 1 corresponds to T = 0.1, while A = 2 corresponds to T = 0.01. Stray light, scattering, chemical equilibria and instrumental limits can cause departures from the ideal relation."},"fluorescence-instruments":{"kind":"flow","labels":["Excitation light","Fluorophore","Emitted photons","Optical filtering","Detected signal"],"caption":"When interpreting fictional fluorescent images, consider background, detector saturation, spectral overlap and appropriate independent evidence before attributing a signal change to biology.","note":"Detected fluorescence depends on excitation, fluorophore abundance, quantum yield, collection efficiency and other factors. Autofluorescence, quenching, photobleaching and overlapping spectra can change intensity without changing the intended biological quantity. Spatial resolution and magnification are distinct: magnifying a blurred image does not recover lost detail."},"molecular-recognition":{"kind":"flow","labels":["Free ligand and target","Reversible interaction","Equilibrium occupancy","Conformational response"],"caption":"Use the MedRig receptor model to compare affinity and fractional occupancy. Interpret differences in binding separately from downstream effect, selectivity, safety and efficacy.","note":"For independent equivalent binding sites at equilibrium, with free ligand concentration L, fractional occupancy is L/(L + Kd). At L = Kd, half the sites are occupied. Occupancy is not necessarily proportional to biological response because a receptor may have signal amplification, feedback, or multiple functional states. A structural prediction is a hypothesis about interaction geometry, not experimental evidence of binding."},"cell-signaling-mechanisms":{"kind":"flow","labels":["Signal","Receptor","Intracellular switches","Cellular response","Feedback"],"caption":"Construct a conceptual signal map that distinguishes the receptor, intermediate molecular switches and downstream readout. A change in one readout does not uniquely identify the affected molecular step.","note":"In a generic kinase cascade, receptor activation changes the activity of downstream proteins, which can regulate metabolism, cytoskeletal behavior or transcription. Phosphatases and other regulatory processes can terminate or modify signaling. Amplification, feedback and pathway crosstalk make the timing and magnitude of a response dependent on cellular context."},"gene-expression-regulation":{"kind":"flow","labels":["Regulatory signal","Transcription","RNA processing and turnover","Translation","Protein activity and turnover"],"caption":"Compare the stages of gene expression in MedRig and explain why RNA-level and protein-level evidence should be distinguished.","note":"Transcription alters the production of RNA; RNA degradation changes its abundance even when transcription is unchanged. Translation and degradation independently influence protein abundance. Consequently a change in messenger RNA does not necessarily predict an equal change in protein concentration or activity. Feedback can link protein function to transcription and alter the response over time."},"target-evidence":{"kind":"flow","labels":["Disease biology","Therapeutic hypothesis","Target evidence","Functional evidence","Reassessment"],"caption":"Evaluate a fictional target hypothesis by separating association, interaction, functional change and potential patient benefit. No experimental drug design or clinical recommendation is implied.","note":"Evidence for a therapeutic hypothesis can include convergent genetic, biochemical and biological findings, interpreted in the context of model limitations. Target engagement means evidence that a candidate interacts with its proposed target in a relevant context. A downstream change is not automatically direct evidence of engagement. Multiple independent forms of evidence can help distinguish target-related effects from alternative explanations."},"screening-evidence":{"kind":"flow","labels":["Initial signal","Alternative explanations","Independent measurement","Biological interpretation"],"caption":"Review fictional assay results and distinguish a detection artifact from evidence that warrants further investigation. MedRig does not provide operational screening protocols.","note":"An apparent signal can arise from optical interference, nonspecific interactions or effects on a reporter rather than the intended process. Orthogonal evidence uses a different measurement principle to reduce reliance on one source of error. Independent evidence of interaction and function is more informative than repeated measurement of the same artifact."},"lead-characterization":{"kind":"flow","labels":["Preliminary hit","Characterization","Independent evidence","Exposure and safety context","Candidate decision"],"caption":"Compare fictional candidate profiles by identifying evidence gaps rather than selecting or optimizing a real molecule. An in-vitro result is not proof of therapeutic benefit.","note":"Affinity is an equilibrium binding property; potency is the concentration associated with a defined effect in a specified system. Efficacy describes the magnitude of effect attainable in that system. These properties can differ because exposure, signaling and biological context differ. Improvement in one property does not establish improvement in the others."},"drug-development-evidence":{"kind":"flow","labels":["Discovery","Nonclinical evidence","Clinical research","Regulatory review","Post-market monitoring"],"caption":"Interpret a fictional development timeline and identify the evidence needed at each decision point. Do not infer safety or efficacy from a discovery-stage observation.","note":"Clinical study phases have different typical objectives, including early safety and tolerability, preliminary efficacy and broader evaluation of benefit and risk. The appropriate design depends on the product, indication and regulatory setting; phases do not always proceed in a rigid sequence. A regulatory decision evaluates submitted evidence for a specific use and does not eliminate uncertainty. Post-market monitoring can identify risks not fully characterized before approval."},"biomarker-interpretation":{"kind":"flow","labels":["Biological hypothesis","Model measurement","Biomarker response","Clinical outcome","Evidence evaluation"],"caption":"Critically compare fictional biomarker and outcome data. Identify what evidence is missing before claiming a treatment benefit.","note":"A biomarker change can provide evidence about a pathway or response, yet it is not necessarily a validated surrogate for an outcome that matters to patients. Differences between model systems and human populations, measurement variability, confounding and study design all affect interpretation. Evidence from distinct stages of research must be interpreted together."}});

Object.assign(VISUAL_LESSONS,{"mbbs-anatomical-organization":{"kind":"comparison","labels":["Anatomical planes","Germ layers","Tissue architecture","Organ function"],"caption":"Simplified concept map: Human structure, histology and embryonic development. Consult the explanation for relationships and limitations.","note":"Cell differentiation, signaling, migration and folding contribute to regional anatomy. Thin simple epithelia support exchange, while stratified epithelia provide protection against abrasion. Connective extracellular matrix provides support; muscle converts chemical energy into force; neural tissue processes and transmits information. Embryonic origins are useful for understanding relationships but do not alone determine an individual's pathology."},"mbbs-cellular-compartments":{"kind":"flow","labels":["DNA","RNA","Protein","Cell function"],"caption":"Simplified concept map: Cell membranes, organelles and molecular information. Consult the explanation for relationships and limitations.","note":"Passive movement follows an electrochemical gradient. Active transport couples movement against a gradient to an energy source. DNA replication preserves information for cell division; transcription and translation produce RNA and proteins. Checkpoints and signaling networks regulate division, differentiation and survival. RNA abundance does not necessarily predict the amount or activity of a protein because translation and degradation also matter."},"mbbs-oxygen-flow-foundations":{"kind":"comparison","labels":["Heart pump","Pulmonary exchange","Tissue delivery","Renal regulation"],"caption":"Simplified concept map: Cardiac output, gas exchange and renal regulation. Consult the explanation for relationships and limitations.","note":"Oxygen delivery depends on blood flow and arterial oxygen content, which strongly depends on hemoglobin concentration and oxygen saturation. Pressure alone cannot establish tissue perfusion. Renal filtration delivers water and solutes into tubular space, and selective reabsorption or secretion alters the final excretion. Neural and hormonal feedback coordinate systems over different time scales."},"mbbs-metabolic-integration":{"kind":"flow","labels":["Nutrients","Enzymatic pathways","ATP and biosynthesis","Storage or mobilization"],"caption":"Simplified concept map: Energy metabolism, enzymes and nutritional state. Consult the explanation for relationships and limitations.","note":"Insulin supports nutrient storage in the fed state and glucose uptake in responsive tissues. During fasting, glucagon and other signals favor hepatic glucose production and fuel mobilization. Fatty acid oxidation produces acetyl-CoA and reducing equivalents; ketone production can increase with prolonged fasting. Regulation depends on substrate availability, cellular energy state and tissue-specific enzyme expression."},"mbbs-person-centered-context":{"kind":"flow","labels":["Observed event","Context","Communication","Shared understanding"],"caption":"Simplified concept map: Development, social determinants and professional communication. Consult the explanation for relationships and limitations.","note":"A history may be incomplete because of language, stigma, memory, travel constraints, cost or fear. These factors can influence attendance and outcomes without establishing lack of motivation. Neutral questions and checking understanding uncover context and reduce attribution error. Bhutan's geography, languages and service arrangements require local contextual study using authoritative national information."},"mbbs-measurement-and-safety":{"kind":"comparison","labels":["Measurement","Random variation","Systematic bias","Verification"],"caption":"Simplified concept map: Scientific observation, measurement and patient safety. Consult the explanation for relationships and limitations.","note":"Random variation contributes spread, whereas systematic bias can shift results in one direction. Calibration, context and independent evidence help assess results. Patient safety also depends on human factors: workload, interface design, interruptions and communication can influence error. A learning-oriented system considers contributing conditions rather than assuming a single individual caused every event."},"mbbs-inflammatory-tissue-response":{"kind":"flow","labels":["Cell injury","Inflammation","Resolution or persistent injury","Repair or fibrosis"],"caption":"Simplified concept map: Cell injury, inflammation and repair. Consult the explanation for relationships and limitations.","note":"Vascular dilation and permeability changes increase delivery of fluid and immune components. Leukocyte recruitment supports clearance of damaged material and host defense. Resolution may occur after removal of the stimulus; persistent injury may sustain inflammation and fibrosis. Fibroblasts and matrix remodeling influence structural repair. Neoplasia differs from repair because regulation of growth is altered, although signaling pathways may overlap."},"mbbs-systemic-pathology-patterns":{"kind":"flow","labels":["Injury","Structural change","Functional reserve","Organ effects"],"caption":"Simplified concept map: Systemic pathology: perfusion, edema and functional reserve. Consult the explanation for relationships and limitations.","note":"Reduced flow can restrict nutrient and oxygen delivery and metabolite removal. Changes in vascular permeability, hydrostatic pressure, oncotic forces or lymphatic drainage can redistribute fluid. Chronic remodeling may preserve one function temporarily while imposing other costs. Similar-sized lesions can have different consequences depending on the structures involved and available reserve."},"mbbs-host-defense-infection":{"kind":"flow","labels":["Barrier","Innate defense","Adaptive response","Host-microbe outcome"],"caption":"Simplified concept map: Medical microbiology and host defense. Consult the explanation for relationships and limitations.","note":"Innate defenses include barriers, soluble mediators and cells such as phagocytes. Adaptive immunity involves antigen-specific B and T cells and memory. Inflammation can result from infection or sterile damage. Antimicrobial action depends on selective targets and biological context; resistance and adverse effects complicate interpretation. Test performance and prior probability influence the meaning of findings."},"mbbs-drug-exposure-response":{"kind":"flow","labels":["Exposure","Distribution and elimination","Target interaction","Response"],"caption":"Simplified concept map: Pharmacokinetics and pharmacodynamics. Consult the explanation for relationships and limitations.","note":"For a simple first-order elimination model, remaining fraction is 2^(−time/half-life). Receptor affinity differs from potency and efficacy. In a one-site equilibrium binding model, occupancy is half when free ligand concentration equals Kd. Actual systems may involve nonlinear kinetics, active metabolites, delayed responses, altered binding and individual variability."},"mbbs-system-drug-targets":{"kind":"comparison","labels":["Target","Molecular interaction","Organ response","Evidence and safety"],"caption":"Simplified concept map: System pharmacology and molecular targets. Consult the explanation for relationships and limitations.","note":"Target interactions alter ion movement, signaling or metabolism. Selectivity is relative and can depend on exposure or context. Compensation, disease state and other exposures may modify a response. Molecular mechanism alone does not determine clinical indication, safety, dosing or benefit. Those questions require separate contemporary evidence and qualified judgment."},"mbbs-lab-result-interpretation":{"kind":"flow","labels":["Prior probability","Test characteristics","Expected counts","Predictive values"],"caption":"Simplified concept map: Laboratory medicine, predictive values and evidence integrity. Consult the explanation for relationships and limitations.","note":"Predictive values depend on prior probability or prevalence. In a fictional cohort of 1,000 with 10% prevalence, 90% sensitivity and 95% specificity, expected true positives are 90, false negatives 10, false positives 45 and true negatives 855. Positive predictive value is 90 divided by 135, approximately 66.7%. Sample quality, interference and selection bias influence interpretation."},"mbbs-clinical-reasoning-framework":{"kind":"flow","labels":["History","Observations","Competing hypotheses","Reassessment"],"caption":"Simplified concept map: Clinical history, examination and diagnostic reasoning. Consult the explanation for relationships and limitations.","note":"Clinical reasoning combines prior plausibility and discriminating observations. Findings common to several conditions may be less useful for differentiating them than observations that meaningfully shift relative probabilities. Anchoring and premature closure constrain reasoning. Reassessment matters when new observations conflict with a working explanation. Absence of a finding is only informative when measurement is sufficiently reliable."},"mbbs-dyspnea-and-edema":{"kind":"comparison","labels":["Pulmonary exchange","Hemoglobin content","Cardiac flow","Tissue demand"],"caption":"Simplified concept map: Cardiorespiratory, renal and metabolic symptom mechanisms. Consult the explanation for relationships and limitations.","note":"Ventilation–perfusion inequality can impair gas exchange. Reduced hemoglobin lowers oxygen content even with unchanged saturation. Elevated venous pressure can favor movement of fluid into tissues; renal responses can alter extracellular volume. Metabolic disturbance can influence ventilatory drive. A symptom therefore does not identify one organ or mechanism by itself."},"mbbs-surgical-tissue-healing":{"kind":"flow","labels":["Hemostasis","Inflammation","Proliferation","Remodeling"],"caption":"Simplified concept map: Surgical anatomy and tissue repair. Consult the explanation for relationships and limitations.","note":"Platelets and coagulation contribute to early clot formation. Immune cells clear damaged material and signal repair. Fibroblasts produce matrix, angiogenesis supplies developing tissue, and epithelial migration can restore surface continuity. Remodeling changes tissue organization and mechanical strength. Timing and outcome vary with injury and biological conditions."},"mbbs-child-development-context":{"kind":"flow","labels":["Measurement","Age and context","Trajectory","Interpretation"],"caption":"Simplified concept map: Pediatric growth and developmental assessment. Consult the explanation for relationships and limitations.","note":"Growth reflects genetic, nutritional, endocrine and environmental influences. Development is multidimensional and variable. A change in trajectory may warrant assessment but does not identify a cause by itself. Caregiver accounts and children's perspectives may provide complementary observations. Safeguarding and consent require respectful, age-appropriate and locally governed professional practice."},"mbbs-pregnancy-physiology":{"kind":"flow","labels":["Placental exchange","Fetal circulation","Lung expansion","Postnatal circulation"],"caption":"Simplified concept map: Reproductive physiology, pregnancy and neonatal transition. Consult the explanation for relationships and limitations.","note":"Fetal circulation uses the placenta for gas exchange, with vascular connections bypassing parts of fetal lungs and liver. After birth, lung expansion alters pulmonary vascular resistance and separation from placental circulation changes systemic hemodynamics. Pressure changes support the transition toward postnatal flow; anatomical closure of fetal vascular connections is not necessarily instantaneous."},"mbbs-clinical-tests-and-consent":{"kind":"comparison","labels":["Clinical question","Measurement","Result","Interpretation"],"caption":"Simplified concept map: Clinical investigations, imaging and informed decisions. Consult the explanation for relationships and limitations.","note":"Testing should answer a defined question. Results update reasoning according to prior probability and test performance. An abnormal result can have multiple causes, and a normal result does not universally exclude disease. Benefits, burdens, alternatives, consent and patient preferences also matter. Real test selection and interpretation require appropriate clinical competence."},"mbbs-multisystem-organ-dysfunction":{"kind":"comparison","labels":["Cardiac function","Renal regulation","Fluid distribution","Systemic interaction"],"caption":"Simplified concept map: Integrated internal medicine: interacting organ mechanisms. Consult the explanation for relationships and limitations.","note":"Reduced cardiac pumping may change renal perfusion and activate neurohormonal pathways. Changes in fluid handling can then alter cardiac filling and tissue congestion. Systemic inflammation may influence vascular tone, metabolism and coagulation. Adaptation may preserve function initially while contributing to later dysfunction. A single abnormal value need not identify the initiating process."},"mbbs-fracture-and-tissue-mechanics":{"kind":"flow","labels":["Load","Structural injury","Biological repair","Remodeling"],"caption":"Simplified concept map: Orthopedics: bone architecture, injury and repair. Consult the explanation for relationships and limitations.","note":"Repair involves inflammation, formation of reparative tissue and remodeling. Mechanical environment and biological conditions influence the balance of direct and indirect healing. Bone cells respond to loading and molecular signals. Perfusion and tissue viability matter, while functional recovery also depends on adjacent joints, muscle and neural function."},"mbbs-maternal-child-transition":{"kind":"comparison","labels":["Maternal physiology","Placental exchange","Fetal adaptation","Neonatal transition"],"caption":"Simplified concept map: Women's and children's health: exchange and adaptation. Consult the explanation for relationships and limitations.","note":"Maternal illness or impaired placental function may affect fetal conditions through different mechanisms. An observed association does not establish an individual's cause. Fluid turnover, respiratory mechanics and energy requirements differ across developmental stages. Family context and healthcare access influence prevention and assessment. Growth measures are best interpreted with longitudinal context."},"mbbs-neural-localization-and-mental-health":{"kind":"flow","labels":["Observed features","Pathway localization","Alternative mechanisms","Context and review"],"caption":"Simplified concept map: Neuroscience, localization and mental health reasoning. Consult the explanation for relationships and limitations.","note":"Damage to particular pathways may produce a characteristic distribution of impairment, whereas distributed networks can generate complex effects. Seizure-like events do not automatically establish epilepsy. A psychiatric symptom also does not establish a diagnosis in isolation. Time course, associated observations and context inform reasoning; communication, stigma and safety may affect assessment."},"mbbs-sensory-and-barrier-specialties":{"kind":"comparison","labels":["Stimulus","Specialized structure","Signal or transport","Functional effect"],"caption":"Simplified concept map: Specialty medicine: vision, hearing, skin and urinary function. Consult the explanation for relationships and limitations.","note":"Sensory dysfunction can arise at conductive, receptor or neural stages. Similar subjective symptoms may reflect different anatomical mechanisms. Skin changes can involve barrier injury, inflammation, pigmentation or circulation. Urinary symptoms may involve urine formation, storage, transport or outlet function. Localization needs appropriate context and evidence beyond an isolated symptom."},"mbbs-shock-and-oxygen-delivery":{"kind":"flow","labels":["Gas exchange","Arterial oxygen content","Blood flow","Tissue utilization"],"caption":"Simplified concept map: Acute care physiology: shock and oxygen delivery. Consult the explanation for relationships and limitations.","note":"Global oxygen delivery equals cardiac output multiplied by arterial oxygen content with consistent units. Compensatory changes in heart rate or vascular tone can preserve arterial pressure despite impaired flow. Regional distribution, tissue demand and extraction also matter. Lactate elevation is not specific to inadequate oxygen availability. Real deterioration requires qualified assessment and approved local procedures."},"mbbs-disease-frequency-and-study-design":{"kind":"comparison","labels":["Population","Existing cases","New cases","Denominator"],"caption":"Simplified concept map: Epidemiology: disease frequency, study design and bias. Consult the explanation for relationships and limitations.","note":"Prevalence depends on incidence, duration and population changes. Selection bias concerns how inclusion or follow-up distorts estimates; information bias concerns measurement. Confounding occurs when factors distort the target comparison. Randomization reduces systematic baseline confounding on average but does not eliminate all bias. Causal inference depends on design and assumptions."},"mbbs-risk-and-statistical-uncertainty":{"kind":"comparison","labels":["Reference risk","Comparison risk","Effect size","Uncertainty"],"caption":"Simplified concept map: Biostatistics: effect sizes, uncertainty and evidence. Consult the explanation for relationships and limitations.","note":"In a fictional comparison, event risks are 20% and 10%. The absolute reduction is 10 percentage points and comparison/reference risk ratio is 0.5. An estimate does not by itself establish causality, especially when groups differ systematically. Measurement, sample size, missing data, study design and applicability affect interpretation. Systematic reviews also depend on their methods and included studies."},"mbbs-primary-care-continuity":{"kind":"flow","labels":["Community needs","Access","Prevention and care","Continuity"],"caption":"Simplified concept map: Community and family medicine: prevention and continuity. Consult the explanation for relationships and limitations.","note":"A screening programme is more than a test. Benefit depends on population, test performance, follow-up availability, effective subsequent care and potential harms. Continuity connects information across encounters. Community assessment may expose barriers not visible during individual consultations. Real referral arrangements and eligibility must be verified in their local context."},"mbbs-bhutan-health-equity":{"kind":"flow","labels":["Population","Access barriers","Service measures","Equity interpretation"],"caption":"Simplified concept map: Bhutan's healthcare context and health equity. Consult the explanation for relationships and limitations.","note":"Aggregate indicators can conceal local variation. Comparisons require appropriate population denominators, time periods and data quality. A strategy describes priorities and arrangements, not an individual facility's current capabilities or a clinical protocol. Actual services, national rules and referral requirements must be verified with relevant local authorities."},"mbbs-ethics-and-quality":{"kind":"flow","labels":["Event or near miss","System factors","Improvement proposal","Evaluation"],"caption":"Simplified concept map: Public ethics, patient safety and quality improvement. Consult the explanation for relationships and limitations.","note":"Safety events may emerge from interactions among communication, workload, interfaces and procedures. A near miss can reveal vulnerabilities before harm occurs. Improvement efforts define problems, measure outcomes and assess intended and unintended effects. Research and quality improvement can have different oversight requirements depending on local rules and purpose."},"mbbs-research-design-and-integrity":{"kind":"flow","labels":["Question","Design and oversight","Analysis","Reporting"],"caption":"Simplified concept map: Research methodology, ethics and scientific reporting. Consult the explanation for relationships and limitations.","note":"Bias, confounding, missing data and analytical choices affect evidence. Statistical significance alone is not clinical relevance. The 2024 Declaration of Helsinki emphasizes participant protection, scientifically sound design, ethical review and responsible dissemination. Actual studies require appropriate oversight, consent arrangements and data governance rather than an online exercise alone."},"mbbs-handover-reconciliation":{"kind":"flow","labels":["Information","Record comparison","Clarification","Handover"],"caption":"Simplified concept map: Clinical transition: handover and medication reconciliation. Consult the explanation for relationships and limitations.","note":"Structured communication can reduce omissions, especially when responsibilities and receiver understanding are explicit. Record the source and time of observations; distinguish hypotheses from findings. Reconciliation does not authorize a learner to independently change a medicine. Actual clinical responsibilities depend on training, supervision and verified local procedures."},"mbbs-multimorbidity-and-continuity":{"kind":"flow","labels":["Multiple conditions","New observations","Alternative explanations","Coordinated review"],"caption":"Simplified concept map: Complex clinical reasoning and multimorbidity. Consult the explanation for relationships and limitations.","note":"Renal, hepatic, cardiac and metabolic changes may interact and alter measurement interpretation or drug exposure. New symptoms may reflect disease progression, unrelated conditions or adverse effects. Previous records provide temporal context but should not override new evidence. Coordinated review, patient preferences and supervised decision-making matter."},"mbbs-deterioration-and-team-factors":{"kind":"flow","labels":["Observation trend","Recognize concern","Communicate uncertainty","Qualified reassessment"],"caption":"Simplified concept map: Acute deterioration, trends and human factors. Consult the explanation for relationships and limitations.","note":"Teams need accurate observations, communication and timely escalation under approved procedures. Interruptions, role ambiguity and assumptions about responsibility can delay recognition. Debriefing explores observations, interpretation and communication with attention to learning and system factors. Actual acute care requires qualified personnel and current protocols."},"mbbs-professional-boundaries":{"kind":"flow","labels":["Recognize role","Identify uncertainty","Seek supervision","Reflect"],"caption":"Simplified concept map: Professional ethics, patient rights and reflective practice. Consult the explanation for relationships and limitations.","note":"Ethical conflicts may involve competing concerns such as privacy and safety or preferences and resource limits. Reasoned decisions require relevant facts, applicable rules, consultation and transparent justification. Reflection examines evidence, reasoning and opportunities to improve. Online content completion is not proof of professional authorization or clinical competence."},"mbbs-interprofessional-care":{"kind":"flow","labels":["Patient goals","Complementary expertise","Shared information","Continuity"],"caption":"Simplified concept map: Interprofessional practice and continuity of care. Consult the explanation for relationships and limitations.","note":"Rehabilitation focuses on function and participation, not only disease labels. Medication records, mobility, home circumstances and available services may interact. A plan based on unverified resources may fail. Shared documentation and closed-loop communication can clarify responsibilities, but real discharge and referral decisions require authorized assessment."},"mbbs-capstone-readiness":{"kind":"flow","labels":["Observations","Mechanism and alternatives","Evidence appraisal","Reflection"],"caption":"Simplified concept map: Integrated case portfolio and supervised practice readiness. Consult the explanation for relationships and limitations.","note":"A rubric can assess coherence, scientific accuracy, calculations, source evaluation, communication and recognition of limitations. Clinical competence additionally requires direct observation, feedback, relevant supervision and qualified evaluation. Simulations test selected aspects of reasoning but cannot alone establish bedside performance or licensure."}});
