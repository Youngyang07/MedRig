import type {Subject, Topic, TopicId, QuizQuestion} from "@/lib/content-types";
export const DRUG_LESSONS=[
  {
    "subject": "pharmacology",
    "id": "pharmacology-general",
    "title": "General pharmacology",
    "name": "Drug action and selectivity",
    "description": "Drugs modify biological processes through receptors, enzymes, ion channels, transporters or physicochemical mechanisms. Selectivity is relative and concentration-dependent; off-target effects may increase with exposure.",
    "note": "Distinguish target binding from functional response and therapeutic benefit.",
    "labels": [
      "Target recognition",
      "Target interaction",
      "Functional response"
    ],
    "question": "What is selectivity?",
    "options": [
      "Preferential action at a target",
      "Absence of all adverse effects"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-kinetics",
    "title": "Pharmacokinetics",
    "name": "Absorption, distribution, metabolism and excretion",
    "description": "Bioavailability is the fraction of administered dose reaching systemic circulation unchanged. Apparent volume of distribution relates amount in the body to plasma concentration. Clearance relates elimination rate to concentration; in a linear one-compartment model half-life equals ln(2) × Vd / CL.",
    "note": "ADME processes overlap. Half-life depends on clearance and distribution volume.",
    "labels": [
      "Absorption",
      "Distribution",
      "Metabolism and excretion"
    ],
    "question": "Under linear kinetics, what increases half-life if Vd is fixed?",
    "options": [
      "Reduced clearance",
      "Increased clearance"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-dynamics",
    "title": "Pharmacodynamics",
    "name": "Receptors and concentration–response",
    "description": "A reversible ligand binding a single class of independent sites at equilibrium has fractional occupancy [L]/(Kd+[L]). Agonist efficacy, receptor reserve and downstream signaling determine response. Competitive antagonists can shift agonist concentration–response curves rightward in ideal models.",
    "note": "Affinity describes binding; efficacy describes functional activation. EC50 need not equal Kd.",
    "labels": [
      "Free ligand",
      "Receptor binding",
      "Response or blockade"
    ],
    "question": "What is fractional occupancy when [L] = Kd?",
    "options": [
      "50%",
      "100%"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-autonomic",
    "title": "Autonomic pharmacology",
    "name": "Cholinergic and adrenergic receptors",
    "description": "Acetylcholine activates nicotinic ion channels or muscarinic GPCRs. Adrenergic alpha and beta receptors are GPCRs with subtype-specific signaling. Tissue distribution explains diverse autonomic effects.",
    "note": "Receptor subtype, location and signaling determine organ response.",
    "labels": [
      "Neurotransmitter release",
      "Receptor recognition",
      "Effector response"
    ],
    "question": "Which receptor is a ligand-gated ion channel?",
    "options": [
      "Nicotinic acetylcholine receptor",
      "Beta-adrenergic receptor"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-cardiac",
    "title": "Cardiovascular pharmacology",
    "name": "Cardiovascular drug targets",
    "description": "Cardiovascular drugs can alter heart rate, contractility, vascular resistance and fluid balance. Beta-adrenoceptor blockade can reduce cardiac adrenergic signaling; calcium channel blockade affects electrical activity or smooth muscle depending on selectivity.",
    "note": "Blood pressure reflects cardiac output and systemic vascular resistance; effects vary by drug and patient.",
    "labels": [
      "Target interaction",
      "Cardiac or vascular response",
      "Haemodynamic change"
    ],
    "question": "Which variables contribute to mean arterial pressure?",
    "options": [
      "Cardiac output and vascular resistance",
      "Blood glucose alone"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-neural",
    "title": "Neuropharmacology",
    "name": "Synaptic signaling",
    "description": "Synaptic transmission involves transmitter release, receptor activation and signal termination through uptake, diffusion or metabolism. Drugs may affect any of these processes. Ionotropic receptors act through channels; metabotropic receptors act through signaling pathways.",
    "note": "Distinguish neurotransmitter concentration from receptor activation.",
    "labels": [
      "Transmitter release",
      "Postsynaptic receptor",
      "Signal termination"
    ],
    "question": "Which receptor class directly gates an ion channel?",
    "options": [
      "Ionotropic",
      "Metabotropic"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-endocrine",
    "title": "Endocrine pharmacology",
    "name": "Hormone receptor mechanisms",
    "description": "Peptide hormones often signal at cell-surface receptors; steroid hormones act primarily through intracellular receptors that regulate transcription. Insulin receptor tyrosine kinase signaling regulates metabolism and GLUT4 trafficking in muscle and adipose tissue.",
    "note": "Hormone action depends on target tissue and receptor signaling.",
    "labels": [
      "Hormone binding",
      "Intracellular signaling",
      "Metabolic response"
    ],
    "question": "Which receptor has intrinsic tyrosine kinase activity?",
    "options": [
      "Insulin receptor",
      "Nicotinic receptor"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-respiratory",
    "title": "Respiratory pharmacology",
    "name": "Airway smooth muscle and inflammation",
    "description": "Beta2-adrenergic signaling can relax airway smooth muscle through cAMP-dependent pathways. Anti-inflammatory agents act on distinct inflammatory processes; bronchodilation and inflammation control are not interchangeable.",
    "note": "Mechanism and clinical indication are distinct; follow current clinical guidelines.",
    "labels": [
      "Receptor binding",
      "cAMP signaling",
      "Smooth muscle relaxation"
    ],
    "question": "What is the direct effect of beta2 signaling in airway smooth muscle?",
    "options": [
      "Relaxation",
      "Contraction"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-renal",
    "title": "Renal pharmacology",
    "name": "Tubular transport and diuretics",
    "description": "Renal transport proteins control electrolyte and water handling. Loop diuretics inhibit NKCC2 in the thick ascending limb; thiazide-type agents inhibit NCC in the distal convoluted tubule. Altered solute transport affects downstream water and electrolyte balance.",
    "note": "Sites of action differ along the nephron; clinical effects depend on renal function and physiology.",
    "labels": [
      "Tubular transporter",
      "Transport inhibition",
      "Altered solute handling"
    ],
    "question": "Where is NKCC2 located?",
    "options": [
      "Thick ascending limb",
      "Glomerular basement membrane"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-antimicrobial",
    "title": "Antimicrobial pharmacology",
    "name": "Selective toxicity",
    "description": "Antimicrobial agents target differences in microbial and host biology, including cell wall synthesis, ribosomes and nucleic acid processes. Resistance and tolerance are distinct phenomena; clinical susceptibility is interpreted using validated standards.",
    "note": "Drug target, organism and host context affect antimicrobial activity.",
    "labels": [
      "Microbial target",
      "Target interaction",
      "Functional disruption"
    ],
    "question": "Why is peptidoglycan a selective target?",
    "options": [
      "Human cells lack peptidoglycan walls",
      "Human cells lack membranes"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-gi",
    "title": "Gastrointestinal pharmacology",
    "name": "Gastric acid secretion",
    "description": "Parietal cells secrete acid through the apical H+/K+ ATPase. Histamine, gastrin and acetylcholine regulate secretion through interacting pathways. Drug classes may reduce stimulation or inhibit the final secretory mechanism.",
    "note": "Acid suppression is mechanistically distinct from neutralization of existing acid.",
    "labels": [
      "Secretory stimulation",
      "Proton pump",
      "Gastric acid secretion"
    ],
    "question": "What is the final acid-secreting transporter?",
    "options": [
      "H+/K+ ATPase",
      "GLUT4"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-immune",
    "title": "Immunopharmacology",
    "name": "Immune modulation",
    "description": "Immune-modifying agents can alter cytokine signaling, lymphocyte activation or immune effector mechanisms. Therapeutic antibodies bind specific targets; their biological effects depend on target and antibody properties.",
    "note": "Target specificity does not guarantee absence of systemic effects.",
    "labels": [
      "Immune target",
      "Binding or signaling modulation",
      "Altered immune response"
    ],
    "question": "Which antibody region directly recognizes antigen?",
    "options": [
      "Variable Fab region",
      "Constant Fc region alone"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-toxicology",
    "title": "Toxicology",
    "name": "Adverse effects and exposure",
    "description": "Toxicity depends on exposure, susceptibility, mechanism and time. Adverse drug reactions may be predictable from pharmacology or arise through less predictable immune or idiosyncratic mechanisms. Therapeutic index is a population-level concept and does not define a safe individual dose.",
    "note": "Hazard is distinct from risk; suspected poisoning requires urgent professional assessment.",
    "labels": [
      "Exposure",
      "Biological interaction",
      "Adverse outcome"
    ],
    "question": "Does a wider therapeutic index eliminate risk?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacology",
    "id": "pharmacology-clinical",
    "title": "Clinical pharmacology",
    "name": "Evidence and drug interactions",
    "description": "Drug interactions may be pharmacokinetic, altering exposure, or pharmacodynamic, altering effects without necessarily changing concentration. Evidence appraisal considers study design, population, effect size and uncertainty. Therapeutic monitoring requires validated drug-specific interpretation.",
    "note": "Do not use educational models for prescribing or dosing decisions.",
    "labels": [
      "Medication review",
      "Interaction assessment",
      "Clinical monitoring"
    ],
    "question": "An interaction changing clearance is primarily what type?",
    "options": [
      "Pharmacokinetic",
      "Pharmacodynamic"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-pharmaceutics",
    "title": "Pharmaceutics",
    "name": "Dosage forms and formulation",
    "description": "Dosage forms deliver active ingredients through appropriate routes. Excipients can affect stability, release, acceptability and manufacturability. Immediate and modified release describe different delivery objectives, not interchangeable products.",
    "note": "Formulation design balances product quality, performance and patient needs.",
    "labels": [
      "Dosage form",
      "Release",
      "Availability"
    ],
    "question": "What can excipients influence?",
    "options": [
      "Release and stability",
      "Nothing"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-chemistry",
    "title": "Pharmaceutical chemistry",
    "name": "Ionization and drug properties",
    "description": "Weak acids and bases partition between ionized and unionized species according to pH and pKa. Ionization influences aqueous solubility and membrane partitioning. Other factors including molecular size, transporters and solid-state properties affect drug behavior.",
    "note": "pKa is an equilibrium property; pH affects ionization.",
    "labels": [
      "Chemical structure",
      "Ionization",
      "Solubility and partitioning"
    ],
    "question": "What changes the ionized fraction of a weak acid?",
    "options": [
      "pH relative to pKa",
      "Tablet color"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-medicinal",
    "title": "Medicinal chemistry",
    "name": "Structure–activity relationships",
    "description": "Structural changes can alter target affinity, selectivity, metabolism and physicochemical properties. Hydrogen bonding, electrostatic interactions and hydrophobic effects contribute to molecular recognition. Experimental evidence is required to establish activity.",
    "note": "Binding affinity alone cannot establish clinical efficacy.",
    "labels": [
      "Molecular structure",
      "Target recognition",
      "Measured activity"
    ],
    "question": "Can affinity alone prove clinical effectiveness?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-physical",
    "title": "Physical pharmacy",
    "name": "Diffusion and dissolution",
    "description": "Diffusion is net movement down a chemical potential gradient. In a simplified dilute system, Fick's first law relates flux to the concentration gradient. Dissolution also depends on interfacial area and concentration differences.",
    "note": "Diffusion and dissolution are distinct; simplified models require stated assumptions.",
    "labels": [
      "Solid surface",
      "Dissolved molecules",
      "Diffusive transport"
    ],
    "question": "What drives passive diffusion?",
    "options": [
      "Chemical potential gradient",
      "ATP consumption directly"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-natural",
    "title": "Pharmacognosy",
    "name": "Natural products",
    "description": "Natural products include diverse secondary metabolites such as alkaloids, terpenoids and phenolic compounds. Identity, purity, variability and evidence of benefit and harm require evaluation. Natural origin does not imply safety.",
    "note": "Botanical identity and standardization are important; avoid unverified therapeutic claims.",
    "labels": [
      "Natural source",
      "Chemical characterization",
      "Evidence assessment"
    ],
    "question": "Does natural origin guarantee safety?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-biopharmaceutics",
    "title": "Biopharmaceutics",
    "name": "Release and bioavailability",
    "description": "For many oral solid forms, disintegration and dissolution precede absorption. Membrane permeability, first-pass metabolism and gastrointestinal conditions can influence systemic availability. Dissolution testing and bioequivalence address different questions.",
    "note": "In vitro release does not necessarily predict individual plasma concentrations.",
    "labels": [
      "Dosage form",
      "Dissolution",
      "Absorption and systemic exposure"
    ],
    "question": "What is bioavailability?",
    "options": [
      "Fraction reaching systemic circulation unchanged",
      "Fraction remaining in a tablet"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-analysis",
    "title": "Pharmaceutical analysis",
    "name": "Analytical method principles",
    "description": "Chromatography separates components based on differential interactions with stationary and mobile phases. Spectroscopy measures interactions with electromagnetic radiation. Validation evaluates relevant characteristics such as specificity, accuracy, precision and range.",
    "note": "A peak or signal requires validated identification and quantification.",
    "labels": [
      "Sample signal",
      "Separation or detection",
      "Validated interpretation"
    ],
    "question": "What describes closeness to an accepted reference value?",
    "options": [
      "Accuracy",
      "Precision alone"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-microbiology",
    "title": "Pharmaceutical microbiology",
    "name": "Microbial quality principles",
    "description": "Microbiological quality depends on product type, intended use and applicable standards. Sterile products require validated sterility assurance systems; nonsterile products have appropriate microbial quality requirements. Quality controls support but do not replace process assurance.",
    "note": "Distinguish sterility assurance from a single test result.",
    "labels": [
      "Quality requirements",
      "Validated controls",
      "Quality assessment"
    ],
    "question": "Does one negative microbial test prove every unit is sterile?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-industry",
    "title": "Industrial pharmacy",
    "name": "Quality systems",
    "description": "Good manufacturing practice integrates qualified systems, documentation, validated processes, change control and investigation of deviations. Quality by design links product attributes to process understanding and risk management.",
    "note": "Quality must be built into processes rather than relying only on finished-product testing.",
    "labels": [
      "Product requirements",
      "Process controls",
      "Quality evaluation"
    ],
    "question": "Can final testing replace a quality system?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-hospital",
    "title": "Hospital pharmacy",
    "name": "Medication systems",
    "description": "Hospital pharmacy supports medication selection, procurement, storage, reconciliation and safe distribution within multidisciplinary care. Medication discrepancies and high-risk processes require structured safeguards and local procedures.",
    "note": "Medication reconciliation compares reliable medication information across transitions of care.",
    "labels": [
      "Medication history",
      "Reconciliation",
      "Communication"
    ],
    "question": "What is medication reconciliation intended to identify?",
    "options": [
      "Medication discrepancies",
      "Blood type"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-clinical",
    "title": "Clinical pharmacy",
    "name": "Medication review",
    "description": "Medication review evaluates indication, effectiveness, safety, adherence and patient preferences. Evidence is interpreted in context of comorbidities, organ function and treatment goals. Recommendations require professional judgment and current guidance.",
    "note": "Patient-centered review is not a generic dose calculator.",
    "labels": [
      "Collect information",
      "Assess medication issues",
      "Collaborative plan"
    ],
    "question": "What is central to medication review?",
    "options": [
      "Indication, effectiveness and safety",
      "Brand appearance alone"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-community",
    "title": "Community pharmacy",
    "name": "Communication and referral",
    "description": "Pharmaceutical care involves clear communication, confidentiality, medication literacy and recognition of situations requiring referral. Teach-back checks understanding by asking a person to explain information in their own words.",
    "note": "Counseling must be adapted to language, literacy and patient circumstances.",
    "labels": [
      "Listen",
      "Explain",
      "Confirm understanding"
    ],
    "question": "What does teach-back assess?",
    "options": [
      "Understanding",
      "Product price"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-biotech",
    "title": "Pharmaceutical biotechnology",
    "name": "Biologic medicines",
    "description": "Therapeutic proteins have higher-order structures and product-specific quality attributes. Aggregation, post-translational modifications and biological activity can affect performance. Biosimilarity requires a comparative evidence framework.",
    "note": "Biologics require appropriate characterization; similarity is not established by sequence alone.",
    "labels": [
      "Protein structure",
      "Quality attributes",
      "Comparative evidence"
    ],
    "question": "Is amino acid sequence alone sufficient to establish biosimilarity?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-ethics",
    "title": "Pharmaceutical ethics and law",
    "name": "Professional responsibility",
    "description": "Pharmacy ethics includes respect for autonomy, confidentiality, accountability and avoidance of harm. Legal obligations vary by jurisdiction and change over time; consult current official requirements and institutional policies.",
    "note": "Ethical principles do not replace applicable law or professional standards.",
    "labels": [
      "Identify issue",
      "Consider duties",
      "Document justified decision"
    ],
    "question": "Are pharmacy laws identical worldwide?",
    "options": [
      "No",
      "Yes"
    ]
  },
  {
    "subject": "pharmacy",
    "id": "pharmacy-safety",
    "title": "Pharmacovigilance",
    "name": "Adverse reaction surveillance",
    "description": "Pharmacovigilance collects and evaluates suspected adverse reactions to identify possible safety signals. Spontaneous reports are subject to underreporting, confounding and reporting bias. A signal warrants assessment but is not proof of causation.",
    "note": "Signal detection and causal assessment are distinct.",
    "labels": [
      "Suspected reaction",
      "Safety report",
      "Signal evaluation"
    ],
    "question": "Does a safety signal alone establish causation?",
    "options": [
      "No",
      "Yes"
    ]
  }
] as const;
function course(id:"pharmacology"|"pharmacy"):Subject{const color=id==="pharmacology"?"#6d5fc5":"#138879";const topics:Topic[]=DRUG_LESSONS.filter(r=>r.subject===id).map(r=>({id:r.id as TopicId,subject:id,name:r.title,color,tagline:r.note,overview:{school:r.note,mbbs:r.description},entries:[{id:r.id+"-lesson",name:r.name,subject:id,topic:r.id as TopicId,summary:r.note,description:{school:r.note,mbbs:r.description},function:{school:r.note,mbbs:r.note}}]}));return {id,name:id==="pharmacology"?"Pharmacology":"Pharmacy",short:id==="pharmacology"?"Pharmacology":"Pharmacy",kind:"subject",color,hasModel:false,tagline:id==="pharmacology"?"Drug action, disposition and therapeutic mechanisms":"Pharmaceutical science, medicines quality and patient care",overview:{school:"University-level foundational modules with diagrams and revision questions.",mbbs:"A growing academic foundation for medical and pharmaceutical science. Lessons are educational drafts, not prescribing guidance or a degree-equivalent curriculum."},topics}}
export const pharmacology=course("pharmacology");export const pharmacy=course("pharmacy");
export const DRUG_QUESTIONS:QuizQuestion[]=DRUG_LESSONS.map((r,i)=>({id:"q-"+r.id,subject:r.subject,topic:r.id as TopicId,levels:["school","nursing","mbbs"],prompt:r.question,options:i%2?[r.options[1],r.options[0]]:[...r.options],answer:i%2,explanation:r.description}));
