import type {DetailedChapter} from "@/lib/content/detailed-chapters";
/** Original MedRig module-opening lessons; not a comprehensive medical textbook or clinical protocol. */
export const MBBS_CHAPTERS:DetailedChapter[]=[
  {
    "subject": "mbbs",
    "topic": "mbbs-y1-m1",
    "id": "mbbs-anatomical-organization",
    "name": "Human structure, histology and embryonic development",
    "objective": "Relate anatomical organization and embryonic origin to tissue function.",
    "foundations": "Anatomical position defines a common orientation for describing structures. Superior and inferior refer to vertical relationships, medial and lateral to the midline, proximal and distal to a limb origin. Sagittal, coronal and transverse sections describe different views of the body. Organs contain epithelial, connective, muscular and nervous tissues. Gastrulation establishes ectoderm, mesoderm and endoderm, which contribute to different mature tissues.",
    "mechanism": "Cell differentiation, signaling, migration and folding contribute to regional anatomy. Thin simple epithelia support exchange, while stratified epithelia provide protection against abrasion. Connective extracellular matrix provides support; muscle converts chemical energy into force; neural tissue processes and transmits information. Embryonic origins are useful for understanding relationships but do not alone determine an individual's pathology.",
    "application": "In a fictional histology image, a thin epithelium adjacent to a capillary suggests an exchange surface. A multilayered surface suggests a protective role. Compare structure and location using MedRig's atlas before drawing conclusions.",
    "labels": [
      "Anatomical planes",
      "Germ layers",
      "Tissue architecture",
      "Organ function"
    ],
    "question": "Which architecture most directly reduces diffusion distance?",
    "options": [
      "Thin simple epithelium",
      "Thick stratified epithelium",
      "Dense collagen bundles",
      "Skeletal muscle fascicles"
    ],
    "answer": 0,
    "answerExplanation": "Thin exchange surfaces reduce diffusion distance; the complete barrier also includes extracellular and vascular components.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), sections 4.1, 28.2. Tissue types and embryonic development.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/4-1-types-of-tissues",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y1-m2",
    "id": "mbbs-cellular-compartments",
    "name": "Cell membranes, organelles and molecular information",
    "objective": "Connect compartmentalization, genetic information and cell regulation.",
    "foundations": "A lipid bilayer separates cytosol from extracellular fluid and organelles. The nucleus contains chromosomes; ribosomes translate messenger RNA; rough endoplasmic reticulum participates in synthesis of secreted and membrane proteins; Golgi compartments modify and sort cargo; lysosomes degrade selected cellular material. Mitochondria participate in ATP production, metabolic pathways and signaling. Membrane proteins control selective movement of substances.",
    "mechanism": "Passive movement follows an electrochemical gradient. Active transport couples movement against a gradient to an energy source. DNA replication preserves information for cell division; transcription and translation produce RNA and proteins. Checkpoints and signaling networks regulate division, differentiation and survival. RNA abundance does not necessarily predict the amount or activity of a protein because translation and degradation also matter.",
    "application": "Suppose a fictional cell loses ATP production. Energy-dependent transport weakens, ionic gradients may change and water can redistribute. Explain the mechanism rather than inferring a disease from cell swelling alone.",
    "labels": [
      "DNA",
      "RNA",
      "Protein",
      "Cell function"
    ],
    "question": "What directly drives passive ion movement through an open channel?",
    "options": [
      "ATP hydrolysis by the channel",
      "The electrochemical gradient",
      "DNA replication",
      "Protein synthesis"
    ],
    "answer": 1,
    "answerExplanation": "Passive ion movement follows its electrochemical gradient; active transport requires an energy source.",
    "sourceLabel": "Alberts et al., Molecular Biology of the Cell, 4th ed. (2002), NCBI Bookshelf NBK21054. Foundational cell biology.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK21054/",
    "activity": "/subjects/genetics#year-1",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "medical-foundations",
    "id": "mbbs-oxygen-flow-foundations",
    "name": "Cardiac output, gas exchange and renal regulation",
    "objective": "Calculate simplified cardiac output and relate ventilation and renal regulation to homeostasis.",
    "foundations": "Cardiac output is the product of heart rate and stroke volume. Stroke volume depends on filling, contractile function and resistance to ejection. Ventilation moves air; perfusion carries blood to pulmonary capillaries. Partial-pressure gradients support gas transfer. Kidneys regulate extracellular fluid volume, electrolyte composition and acid-base balance through filtration, tubular transport and regulatory responses.",
    "mechanism": "Oxygen delivery depends on blood flow and arterial oxygen content, which strongly depends on hemoglobin concentration and oxygen saturation. Pressure alone cannot establish tissue perfusion. Renal filtration delivers water and solutes into tubular space, and selective reabsorption or secretion alters the final excretion. Neural and hormonal feedback coordinate systems over different time scales.",
    "application": "In a fictional model, 75 beats/min multiplied by 70 mL/beat gives 5.25 L/min. At the same heart rate and 50 mL/beat, output becomes 3.75 L/min. These values demonstrate a relationship, not clinical treatment targets.",
    "labels": [
      "Heart pump",
      "Pulmonary exchange",
      "Tissue delivery",
      "Renal regulation"
    ],
    "question": "At fixed heart rate, what happens when stroke volume decreases?",
    "options": [
      "Cardiac output increases",
      "Cardiac output remains constant",
      "Cardiac output decreases",
      "Oxygen content must increase"
    ],
    "answer": 2,
    "answerExplanation": "Output is directly proportional to stroke volume when heart rate is held constant.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapters 19, 26. Cardiovascular physiology and fluid balance.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y1-m4",
    "id": "mbbs-metabolic-integration",
    "name": "Energy metabolism, enzymes and nutritional state",
    "objective": "Explain metabolic regulation during nutrient availability and scarcity.",
    "foundations": "Carbohydrates, lipids, amino acids and nucleotides have different structural and metabolic functions. Enzymes lower activation barriers without changing reaction equilibrium. Glycolysis converts glucose to pyruvate; mitochondrial acetyl-CoA oxidation and electron transport contribute to ATP synthesis. Amino acid nitrogen must be handled separately from carbon skeletons. Vitamins may participate as cofactor precursors or serve regulatory functions.",
    "mechanism": "Insulin supports nutrient storage in the fed state and glucose uptake in responsive tissues. During fasting, glucagon and other signals favor hepatic glucose production and fuel mobilization. Fatty acid oxidation produces acetyl-CoA and reducing equivalents; ketone production can increase with prolonged fasting. Regulation depends on substrate availability, cellular energy state and tissue-specific enzyme expression.",
    "application": "In a fictional enzyme dataset, reaction rate approaches a plateau at high substrate concentration. Under a simple Michaelis–Menten model, the plateau reflects limited catalytic capacity. It does not mean equilibrium has shifted.",
    "labels": [
      "Nutrients",
      "Enzymatic pathways",
      "ATP and biosynthesis",
      "Storage or mobilization"
    ],
    "question": "What does an enzyme change?",
    "options": [
      "The equilibrium constant",
      "Conservation of mass",
      "The overall reaction free energy",
      "The rate of approach to equilibrium"
    ],
    "answer": 3,
    "answerExplanation": "Catalysts lower activation barriers without changing the equilibrium constant.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapter 24. Metabolism and nutrition.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/24-1-overview-of-metabolic-reactions",
    "activity": "/subjects/biochemistry#year-2",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y1-m5",
    "id": "mbbs-person-centered-context",
    "name": "Development, social determinants and professional communication",
    "objective": "Distinguish observed behavior from assumptions about its cause.",
    "foundations": "Health reflects biology, environmental conditions, social resources, behavior and access to services. Developmental stage influences communication and support needs. Person-centered practice recognizes goals and circumstances rather than reducing a person to a disease label. Confidentiality, consent, cultural humility and clear communication are relevant from early medical learning.",
    "mechanism": "A history may be incomplete because of language, stigma, memory, travel constraints, cost or fear. These factors can influence attendance and outcomes without establishing lack of motivation. Neutral questions and checking understanding uncover context and reduce attribution error. Bhutan's geography, languages and service arrangements require local contextual study using authoritative national information.",
    "application": "A fictional student labels a missed appointment as irresponsibility. State the observable event instead: the appointment did not occur. Consider travel, caregiving and service access as possible explanations rather than asserting one.",
    "labels": [
      "Observed event",
      "Context",
      "Communication",
      "Shared understanding"
    ],
    "question": "What does a missed appointment alone establish?",
    "options": [
      "The visit did not occur; the cause is uncertain",
      "The person refused all care",
      "The diagnosis was wrong",
      "The person lacks motivation"
    ],
    "answer": 0,
    "answerExplanation": "The observation does not establish the reason; context must be explored.",
    "sourceLabel": "WHO Social determinants of health fact sheet (2025).",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/social-determinants-of-health",
    "activity": "/subjects/mbbs#year-5",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y1-m6",
    "id": "mbbs-measurement-and-safety",
    "name": "Scientific observation, measurement and patient safety",
    "objective": "Distinguish precision, accuracy and systematic error.",
    "foundations": "Clinical observations are measurements or descriptions rather than automatic explanations. Reliability concerns consistency; validity concerns whether a method represents the intended quantity. Precision describes spread in repeated measurements, while accuracy concerns agreement with a suitable reference. Terminology standardizes communication but should not conceal uncertainty.",
    "mechanism": "Random variation contributes spread, whereas systematic bias can shift results in one direction. Calibration, context and independent evidence help assess results. Patient safety also depends on human factors: workload, interface design, interruptions and communication can influence error. A learning-oriented system considers contributing conditions rather than assuming a single individual caused every event.",
    "application": "A fictional instrument gives tightly clustered readings centered above a reference value. The measurements are precise but biased. Record the discrepancy and seek verification instead of assuming that averaging eliminates bias.",
    "labels": [
      "Measurement",
      "Random variation",
      "Systematic bias",
      "Verification"
    ],
    "question": "Can a measurement be precise but inaccurate?",
    "options": [
      "No, precision guarantees accuracy",
      "Yes, repeated values may cluster around a biased value",
      "Only if no readings exist",
      "Only in diseased patients"
    ],
    "answer": 1,
    "answerExplanation": "Precision concerns repeatability, not necessarily agreement with a reference.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), ISBN 9789241501958. Educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/simulations/pharmacy/measurement-bias",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "mbbs-inflammatory-tissue-response",
    "name": "Cell injury, inflammation and repair",
    "objective": "Trace tissue injury to inflammation, resolution or scarring.",
    "foundations": "Cell injury may follow metabolic disturbance, hypoxia, immune responses or mechanical disruption. Reversible injury can precede permanent damage. Necrosis commonly involves membrane disruption and inflammatory responses; apoptosis is regulated cell death. Inflammation recruits vascular, immune and biochemical responses but can itself injure tissue.",
    "mechanism": "Vascular dilation and permeability changes increase delivery of fluid and immune components. Leukocyte recruitment supports clearance of damaged material and host defense. Resolution may occur after removal of the stimulus; persistent injury may sustain inflammation and fibrosis. Fibroblasts and matrix remodeling influence structural repair. Neoplasia differs from repair because regulation of growth is altered, although signaling pathways may overlap.",
    "application": "A fictional tissue section shows protein-rich interstitial fluid and recruited inflammatory cells. This supports an inflammatory process but does not establish an infectious cause. Identify the additional evidence needed.",
    "labels": [
      "Cell injury",
      "Inflammation",
      "Resolution or persistent injury",
      "Repair or fibrosis"
    ],
    "question": "Does inflammation necessarily establish infection?",
    "options": [
      "Yes, always",
      "Only without leukocytes",
      "No, sterile injury may also induce inflammation",
      "Inflammation never involves immunity"
    ],
    "answer": 2,
    "answerExplanation": "Inflammation can respond to infectious and noninfectious injury.",
    "sourceLabel": "NCBI Bookshelf NBK556083, Acute Inflammatory Response. Public record consulted 7 Dec 2026.",
    "reference": "https://www.ncbi.nlm.nih.gov/sites/books/NBK556083/",
    "activity": "/histology",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-systemic-pathology-patterns",
    "name": "Systemic pathology: perfusion, edema and functional reserve",
    "objective": "Compare local injury with organ-level dysfunction.",
    "foundations": "Systemic pathology relates cellular damage to organ architecture and functional reserve. Ischemia is insufficient blood supply relative to tissue need; hypoxia is inadequate oxygen availability at tissue level and may occur for other reasons. Congestion, edema, thrombosis and inflammation can alter tissue transport and structure. Clinical consequences depend on distribution, extent, duration and compensation.",
    "mechanism": "Reduced flow can restrict nutrient and oxygen delivery and metabolite removal. Changes in vascular permeability, hydrostatic pressure, oncotic forces or lymphatic drainage can redistribute fluid. Chronic remodeling may preserve one function temporarily while imposing other costs. Similar-sized lesions can have different consequences depending on the structures involved and available reserve.",
    "application": "Compare fictional organs with equivalent structural damage but differing remaining functional capacity. Less reserve may produce greater dysfunction. A single pathology image cannot quantify the full physiological consequences.",
    "labels": [
      "Injury",
      "Structural change",
      "Functional reserve",
      "Organ effects"
    ],
    "question": "Does normal arterial pressure prove adequate regional tissue perfusion?",
    "options": [
      "Yes, always",
      "Only without oxygen",
      "Pressure has no relation to circulation",
      "No, regional flow and oxygen delivery may still be impaired"
    ],
    "answer": 3,
    "answerExplanation": "Perfusion also depends on flow, regional distribution and oxygen content.",
    "sourceLabel": "Shock: aetiology, pathophysiology and management (2022), PMID 35439071; NCBI Bookshelf NBK531492. Mechanism reference only.",
    "reference": "https://pubmed.ncbi.nlm.nih.gov/35439071/",
    "activity": "/physiology",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m3",
    "id": "mbbs-host-defense-infection",
    "name": "Medical microbiology and host defense",
    "objective": "Distinguish microbial detection from clinically significant infection.",
    "foundations": "Bacteria, fungi and parasites are cellular organisms; viruses depend on host cells for replication. Microbes can occupy body sites without producing disease. Whether microbial presence is clinically important depends on the location, host defenses, microbial properties and surrounding context. Detection of a molecular component does not always demonstrate viable organisms or disease.",
    "mechanism": "Innate defenses include barriers, soluble mediators and cells such as phagocytes. Adaptive immunity involves antigen-specific B and T cells and memory. Inflammation can result from infection or sterile damage. Antimicrobial action depends on selective targets and biological context; resistance and adverse effects complicate interpretation. Test performance and prior probability influence the meaning of findings.",
    "application": "A fictional positive result comes from a site where colonization can occur. Consider sample context, host findings and test limitations. Detection alone cannot establish a diagnosis.",
    "labels": [
      "Barrier",
      "Innate defense",
      "Adaptive response",
      "Host-microbe outcome"
    ],
    "question": "Does detection of microbial material always prove active disease?",
    "options": [
      "No, colonization and other explanations are possible",
      "Yes, in all samples",
      "Only a negative test proves disease",
      "Host context is irrelevant"
    ],
    "answer": 0,
    "answerExplanation": "Detection must be interpreted alongside specimen context, host findings and method limitations.",
    "sourceLabel": "Microbiology (2016), chapters 17–18, innate and adaptive immunity.",
    "reference": "https://openstax.org/books/microbiology/pages/18-1-overview-of-specific-adaptive-immunity",
    "activity": "/subjects/microbiology#year-3",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "pharmacology-basics",
    "id": "mbbs-drug-exposure-response",
    "name": "Pharmacokinetics and pharmacodynamics",
    "objective": "Distinguish disposition from effect and interpret normalized elimination.",
    "foundations": "Pharmacokinetics describes concentration over time through absorption, distribution, metabolism and excretion. Clearance relates elimination rate to concentration within a defined model. Apparent volume of distribution relates amount to a measured concentration. Pharmacodynamics describes relationships among exposure, molecular interaction and functional effects, including adverse responses.",
    "mechanism": "For a simple first-order elimination model, remaining fraction is 2^(−time/half-life). Receptor affinity differs from potency and efficacy. In a one-site equilibrium binding model, occupancy is half when free ligand concentration equals Kd. Actual systems may involve nonlinear kinetics, active metabolites, delayed responses, altered binding and individual variability.",
    "application": "A fictional tracer begins with 100 normalized units and a four-hour model half-life. After eight hours, 25 units remain. This is a mathematical exercise, not advice on a real medicine or dosing schedule.",
    "labels": [
      "Exposure",
      "Distribution and elimination",
      "Target interaction",
      "Response"
    ],
    "question": "What fraction remains after two model half-lives?",
    "options": [
      "One half",
      "One quarter",
      "Three quarters",
      "Zero"
    ],
    "answer": 1,
    "answerExplanation": "Two successive halvings give 0.5 × 0.5 = 0.25.",
    "sourceLabel": "Pharmacology for Nurses (2024), section 2.2. Pharmacokinetics and pharmacodynamics, foundational concepts.",
    "reference": "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics",
    "activity": "/subjects/pharmacology#year-1",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m5",
    "id": "mbbs-system-drug-targets",
    "name": "System pharmacology and molecular targets",
    "objective": "Explain why organ response cannot be inferred from affinity alone.",
    "foundations": "Drug targets include receptors, ion channels, transporters and enzymes. Their distributions and roles vary among tissues. Autonomic signaling affects heart rate, vascular tone and glandular activity. Renal transporters influence solute handling, while endocrine signals regulate metabolism. Antimicrobial and antineoplastic agents address different biological processes and may also affect host systems.",
    "mechanism": "Target interactions alter ion movement, signaling or metabolism. Selectivity is relative and can depend on exposure or context. Compensation, disease state and other exposures may modify a response. Molecular mechanism alone does not determine clinical indication, safety, dosing or benefit. Those questions require separate contemporary evidence and qualified judgment.",
    "application": "Two fictional ligands bind a target equally strongly but generate different downstream signals. Distinguish target binding from functional response and consider downstream context or measurement limitations.",
    "labels": [
      "Target",
      "Molecular interaction",
      "Organ response",
      "Evidence and safety"
    ],
    "question": "Does equal affinity guarantee equal functional response?",
    "options": [
      "Yes, by definition",
      "Affinity determines clinical benefit",
      "No, efficacy and downstream context can differ",
      "Every ligand activates a receptor equally"
    ],
    "answer": 2,
    "answerExplanation": "Affinity is an equilibrium binding property, not the complete functional response.",
    "sourceLabel": "Pharmacology for Nurses (2024), section 2.2. Pharmacokinetics and pharmacodynamics, foundational concepts.",
    "reference": "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics",
    "activity": "/subjects/pharmacology#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m6",
    "id": "mbbs-lab-result-interpretation",
    "name": "Laboratory medicine, predictive values and evidence integrity",
    "objective": "Interpret diagnostic accuracy with explicit denominators.",
    "foundations": "Laboratory medicine measures selected cellular, chemical or structural quantities. Reference intervals describe distributions within defined populations; decision limits address specific clinical questions. Sensitivity is the proportion testing positive among people with a defined condition, while specificity is the proportion testing negative among those without it.",
    "mechanism": "Predictive values depend on prior probability or prevalence. In a fictional cohort of 1,000 with 10% prevalence, 90% sensitivity and 95% specificity, expected true positives are 90, false negatives 10, false positives 45 and true negatives 855. Positive predictive value is 90 divided by 135, approximately 66.7%. Sample quality, interference and selection bias influence interpretation.",
    "application": "Record units, assumptions and uncertainty in the fictional calculation. Keep observations distinct from clinical or legal conclusions. Real forensic and confidentiality requirements depend on verified jurisdiction-specific rules.",
    "labels": [
      "Prior probability",
      "Test characteristics",
      "Expected counts",
      "Predictive values"
    ],
    "question": "What is the positive predictive value in this hypothetical cohort?",
    "options": [
      "90%",
      "95%",
      "10%",
      "About 66.7%"
    ],
    "answer": 3,
    "answerExplanation": "PPV = true positives / all positives = 90/(90+45).",
    "sourceLabel": "Walker, Hall and Hurst, eds. Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201. Historical examination principles, not contemporary management guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/simulations/microbiology/diagnostic-values",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mbbs-clinical-reasoning-framework",
    "name": "Clinical history, examination and diagnostic reasoning",
    "objective": "Construct a problem representation without premature closure.",
    "foundations": "History establishes concerns, time course, associated symptoms, relevant background and personal context. Examination and investigations provide observations. A problem representation summarizes findings while preserving uncertainty. Symptoms, signs, syndromes and disease labels are distinct concepts. A diagnosis is an explanatory hypothesis supported by evidence to varying degrees.",
    "mechanism": "Clinical reasoning combines prior plausibility and discriminating observations. Findings common to several conditions may be less useful for differentiating them than observations that meaningfully shift relative probabilities. Anchoring and premature closure constrain reasoning. Reassessment matters when new observations conflict with a working explanation. Absence of a finding is only informative when measurement is sufficiently reliable.",
    "application": "In a fictional case, fatigue and breathlessness may reflect reduced oxygen content, respiratory abnormalities, circulatory limitations or other causes. List mechanism categories and identify evidence needed rather than assigning a diagnosis.",
    "labels": [
      "History",
      "Observations",
      "Competing hypotheses",
      "Reassessment"
    ],
    "question": "What is premature closure?",
    "options": [
      "Accepting an explanation before sufficiently considering alternatives",
      "Documenting uncertainty",
      "Seeking more evidence",
      "Revisiting a hypothesis"
    ],
    "answer": 0,
    "answerExplanation": "Premature closure restricts consideration of plausible alternatives before evidence warrants it.",
    "sourceLabel": "Walker, Hall and Hurst, eds. Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201. Historical examination principles, not contemporary management guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/cases",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m2",
    "id": "mbbs-dyspnea-and-edema",
    "name": "Cardiorespiratory, renal and metabolic symptom mechanisms",
    "objective": "Explain why breathlessness and edema can have different causes.",
    "foundations": "Dyspnea is an experience of breathing discomfort rather than a disease. It may reflect respiratory work, gas exchange, circulation, metabolic demand or perception. Edema is excess interstitial fluid and may involve hydrostatic pressure, vascular permeability, oncotic forces or lymphatic drainage. Several mechanisms can coexist.",
    "mechanism": "Ventilation–perfusion inequality can impair gas exchange. Reduced hemoglobin lowers oxygen content even with unchanged saturation. Elevated venous pressure can favor movement of fluid into tissues; renal responses can alter extracellular volume. Metabolic disturbance can influence ventilatory drive. A symptom therefore does not identify one organ or mechanism by itself.",
    "application": "Two fictional subjects have identical saturation but different hemoglobin concentrations. The one with lower hemoglobin has lower hemoglobin-bound oxygen content, other factors equal. This is not enough to identify the cause of symptoms.",
    "labels": [
      "Pulmonary exchange",
      "Hemoglobin content",
      "Cardiac flow",
      "Tissue demand"
    ],
    "question": "Can equal oxygen saturation coexist with different oxygen content?",
    "options": [
      "No, saturation specifies oxygen content",
      "Yes, hemoglobin concentration can differ",
      "Only at zero heart rate",
      "Hemoglobin never affects content"
    ],
    "answer": 1,
    "answerExplanation": "Saturation is a fraction of occupied sites rather than the total number of sites.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapters 19, 26. Cardiovascular physiology and fluid balance.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/simulations/nursing/oxygen-capacity",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m3",
    "id": "mbbs-surgical-tissue-healing",
    "name": "Surgical anatomy and tissue repair",
    "objective": "Connect regional structure, perfusion and wound healing.",
    "foundations": "Surgical anatomy considers tissue planes, vessels, nerves and relationships among organs. Healing after injury involves overlapping hemostatic, inflammatory, proliferative and remodeling processes. Tissue oxygenation, immune function, extracellular matrix and mechanical forces influence recovery. The visible surface does not describe the whole injury.",
    "mechanism": "Platelets and coagulation contribute to early clot formation. Immune cells clear damaged material and signal repair. Fibroblasts produce matrix, angiogenesis supplies developing tissue, and epithelial migration can restore surface continuity. Remodeling changes tissue organization and mechanical strength. Timing and outcome vary with injury and biological conditions.",
    "application": "Compare fictional wounds with different perfusion and mechanical stress. Explain why apparent surface closure does not prove restoration of deep tissue strength. Surgical procedures and real management require supervised clinical education.",
    "labels": [
      "Hemostasis",
      "Inflammation",
      "Proliferation",
      "Remodeling"
    ],
    "question": "Does surface closure guarantee restored tissue strength?",
    "options": [
      "Yes, always",
      "Only when collagen is absent",
      "No, deeper repair and remodeling remain relevant",
      "Strength is independent of healing"
    ],
    "answer": 2,
    "answerExplanation": "Epithelial closure and mechanical restoration are distinct processes.",
    "sourceLabel": "NCBI Bookshelf NBK535406, Physiology, Wound Healing. Public record consulted 7 Dec 2026.",
    "reference": "https://www.ncbi.nlm.nih.gov/sites/books/NBK535406/",
    "activity": "/histology",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m4",
    "id": "mbbs-child-development-context",
    "name": "Pediatric growth and developmental assessment",
    "objective": "Explain the importance of age, context and longitudinal measurements.",
    "foundations": "Growth describes changes in physical size; development includes motor, cognitive, functional and social changes. Body proportions, physiological regulation and communication evolve during childhood. Measurements should be considered in relation to appropriate references, measurement quality, previous trajectory and individual circumstances rather than adult assumptions.",
    "mechanism": "Growth reflects genetic, nutritional, endocrine and environmental influences. Development is multidimensional and variable. A change in trajectory may warrant assessment but does not identify a cause by itself. Caregiver accounts and children's perspectives may provide complementary observations. Safeguarding and consent require respectful, age-appropriate and locally governed professional practice.",
    "application": "A fictional chart contains three measurements along a similar trajectory. Compare plausible measurement variation with longitudinal change; do not infer a developmental diagnosis from the synthetic chart.",
    "labels": [
      "Measurement",
      "Age and context",
      "Trajectory",
      "Interpretation"
    ],
    "question": "Why are serial growth observations useful?",
    "options": [
      "They eliminate biological variation",
      "They diagnose every condition",
      "They replace developmental assessment",
      "They reveal change over time"
    ],
    "answer": 3,
    "answerExplanation": "Longitudinal observations give temporal context, although measurement and biological uncertainty remain.",
    "sourceLabel": "Walker, Hall and Hurst, eds. Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201. Historical examination principles, not contemporary management guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m5",
    "id": "mbbs-pregnancy-physiology",
    "name": "Reproductive physiology, pregnancy and neonatal transition",
    "objective": "Explain maternal adaptation and fetal-to-neonatal gas exchange.",
    "foundations": "Reproduction depends on coordinated endocrine signaling, gamete production and tissue responses. Pregnancy changes maternal cardiovascular, respiratory and renal physiology. Placental exchange supports fetal oxygen and substrate availability without requiring maternal and fetal blood to mix directly under normal conditions.",
    "mechanism": "Fetal circulation uses the placenta for gas exchange, with vascular connections bypassing parts of fetal lungs and liver. After birth, lung expansion alters pulmonary vascular resistance and separation from placental circulation changes systemic hemodynamics. Pressure changes support the transition toward postnatal flow; anatomical closure of fetal vascular connections is not necessarily instantaneous.",
    "application": "Trace fictional fetal and postnatal circulation maps. Identify where gas exchange occurs before and after birth rather than inferring clinical management from an educational diagram.",
    "labels": [
      "Placental exchange",
      "Fetal circulation",
      "Lung expansion",
      "Postnatal circulation"
    ],
    "question": "What becomes the main site of gas exchange after birth?",
    "options": [
      "Lungs",
      "Liver",
      "Kidneys",
      "Umbilical vein"
    ],
    "answer": 0,
    "answerExplanation": "Pulmonary ventilation and perfusion support gas exchange after the transition from placental circulation.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapter 28 and section 20.6: development and fetal circulation.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-6-development-of-blood-vessels-and-fetal-circulation",
    "activity": "/subjects/anatomy#topic-reproductive",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m6",
    "id": "mbbs-clinical-tests-and-consent",
    "name": "Clinical investigations, imaging and informed decisions",
    "objective": "Distinguish electrical, anatomical and biochemical measurements.",
    "foundations": "An ECG records electrical potential differences at the body surface, not direct mechanical force. Imaging modalities represent structure or function through different physical signals, with varying resolution and artifacts. Laboratory tests measure selected quantities affected by sampling, method and biological variation. No test provides a complete representation of a person.",
    "mechanism": "Testing should answer a defined question. Results update reasoning according to prior probability and test performance. An abnormal result can have multiple causes, and a normal result does not universally exclude disease. Benefits, burdens, alternatives, consent and patient preferences also matter. Real test selection and interpretation require appropriate clinical competence.",
    "application": "A fictional tracing shows organized electrical activity while the question concerns effective pumping. Explain why electrical activity alone cannot establish circulation. Distinguish what is measured from what is inferred.",
    "labels": [
      "Clinical question",
      "Measurement",
      "Result",
      "Interpretation"
    ],
    "question": "Does an ECG directly measure cardiac output?",
    "options": [
      "Yes, in all leads",
      "No, it records electrical activity",
      "Yes, at a normal heart rate",
      "It measures only arterial pressure"
    ],
    "answer": 1,
    "answerExplanation": "Electrical activation and mechanical output are related but distinct variables.",
    "sourceLabel": "Walker, Hall and Hurst, eds. Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201. Historical examination principles, not contemporary management guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/subjects/anatomy#entry-cardiac-conduction",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "mbbs-multisystem-organ-dysfunction",
    "name": "Integrated internal medicine: interacting organ mechanisms",
    "objective": "Relate dysfunction in one organ to physiological changes in another.",
    "foundations": "Internal medicine connects organ-system disturbances to presentations. Heart and lung function influence oxygen delivery; renal and hepatic function influence volume and handling of endogenous and exogenous substances; endocrine signaling regulates metabolism. Hematological and inflammatory processes can affect multiple systems at once. Compensatory responses alter the observed pattern.",
    "mechanism": "Reduced cardiac pumping may change renal perfusion and activate neurohormonal pathways. Changes in fluid handling can then alter cardiac filling and tissue congestion. Systemic inflammation may influence vascular tone, metabolism and coagulation. Adaptation may preserve function initially while contributing to later dysfunction. A single abnormal value need not identify the initiating process.",
    "application": "In a fictional patient with reduced output and increased edema, draw alternative causal maps involving perfusion and volume regulation. Mark measured observations separately from hypotheses; no diagnosis is established by the map.",
    "labels": [
      "Cardiac function",
      "Renal regulation",
      "Fluid distribution",
      "Systemic interaction"
    ],
    "question": "Why can dysfunction affect organs other than the initiating organ?",
    "options": [
      "Every organ operates independently",
      "Compensation prevents every effect",
      "Systems exchange blood, substrates and regulatory signals",
      "Only neural signals can affect other organs"
    ],
    "answer": 2,
    "answerExplanation": "Physiological systems share transport and regulatory networks.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapters 19, 26. Cardiovascular physiology and fluid balance.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m2",
    "id": "mbbs-fracture-and-tissue-mechanics",
    "name": "Orthopedics: bone architecture, injury and repair",
    "objective": "Relate mechanical loading and tissue viability to fracture repair.",
    "foundations": "Bone is a living composite material containing mineral and organic matrix. Cortical bone provides stiffness, while trabecular architecture distributes loads. Mechanical failure depends on geometry, material properties and applied forces. Fractures may disrupt adjacent soft tissues, vessels and nerves as well as bone continuity.",
    "mechanism": "Repair involves inflammation, formation of reparative tissue and remodeling. Mechanical environment and biological conditions influence the balance of direct and indirect healing. Bone cells respond to loading and molecular signals. Perfusion and tissue viability matter, while functional recovery also depends on adjacent joints, muscle and neural function.",
    "application": "Two fictional fracture images have similar geometry but different associated tissue damage. Explain why an image alone cannot establish the complete injury severity or recovery. No real procedural instructions are given.",
    "labels": [
      "Load",
      "Structural injury",
      "Biological repair",
      "Remodeling"
    ],
    "question": "What can influence repair besides fracture geometry?",
    "options": [
      "Only the visible fracture line",
      "Neither stability nor blood supply",
      "Patient name",
      "Perfusion and mechanical environment"
    ],
    "answer": 3,
    "answerExplanation": "Bone repair depends on biological viability and mechanical conditions.",
    "sourceLabel": "NCBI Bookshelf NBK535406, Physiology, Wound Healing. Public record consulted 7 Dec 2026.",
    "reference": "https://www.ncbi.nlm.nih.gov/sites/books/NBK535406/",
    "activity": "/subjects/anatomy#topic-skeletal",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m3",
    "id": "mbbs-maternal-child-transition",
    "name": "Women's and children's health: exchange and adaptation",
    "objective": "Compare physiological mechanisms across pregnancy, birth and childhood.",
    "foundations": "Maternal and fetal physiology are connected through placental exchange. Fetal oxygen and nutrients depend on maternal physiology, placental function and fetal blood flow. Birth introduces respiratory and circulatory changes; later growth reflects genetic, nutritional, endocrine and environmental influences. Age modifies the interpretation of many observations.",
    "mechanism": "Maternal illness or impaired placental function may affect fetal conditions through different mechanisms. An observed association does not establish an individual's cause. Fluid turnover, respiratory mechanics and energy requirements differ across developmental stages. Family context and healthcare access influence prevention and assessment. Growth measures are best interpreted with longitudinal context.",
    "application": "For a fictional maternal–newborn case, draw gas-exchange pathways before and after birth. Distinguish maternal, placental, fetal and neonatal factors without assigning treatment.",
    "labels": [
      "Maternal physiology",
      "Placental exchange",
      "Fetal adaptation",
      "Neonatal transition"
    ],
    "question": "Why distinguish fetal and neonatal physiology?",
    "options": [
      "Gas exchange site and circulatory pathways change at birth",
      "The placenta remains the exchange organ",
      "Circulation is identical",
      "Oxygen is irrelevant to development"
    ],
    "answer": 0,
    "answerExplanation": "After birth, lung gas exchange replaces placental exchange and circulation adapts.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapter 28 and section 20.6: development and fetal circulation.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-6-development-of-blood-vessels-and-fetal-circulation",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m4",
    "id": "mbbs-neural-localization-and-mental-health",
    "name": "Neuroscience, localization and mental health reasoning",
    "objective": "Distinguish structural localization from broader clinical formulation.",
    "foundations": "Neural pathways integrate sensory input, motor output, cognition and autonomic regulation. Localization uses patterns of findings to infer affected structures or networks. Seizures involve abnormal neuronal activity and have diverse manifestations. Mental health presentations involve interacting biological, psychological and social processes, not necessarily one neurotransmitter abnormality.",
    "mechanism": "Damage to particular pathways may produce a characteristic distribution of impairment, whereas distributed networks can generate complex effects. Seizure-like events do not automatically establish epilepsy. A psychiatric symptom also does not establish a diagnosis in isolation. Time course, associated observations and context inform reasoning; communication, stigma and safety may affect assessment.",
    "application": "In a fictional episode of altered awareness, record the observed description, duration and context. Consider multiple neurological and non-neurological mechanisms and identify missing information instead of labeling the event.",
    "labels": [
      "Observed features",
      "Pathway localization",
      "Alternative mechanisms",
      "Context and review"
    ],
    "question": "Does one episode of altered awareness establish epilepsy?",
    "options": [
      "Yes, always",
      "No, multiple explanations are possible",
      "Only if the learner is certain",
      "A symptom can never have a neural cause"
    ],
    "answer": 1,
    "answerExplanation": "Diagnosis requires additional context and evidence, since the presentation is nonspecific.",
    "sourceLabel": "NCBI Bookshelf NBK430765, Seizure, public record consulted 7 Dec 2026; Clinical Methods NBK201.",
    "reference": "https://www.ncbi.nlm.nih.gov/sites/books/NBK430765/",
    "activity": "/subjects/anatomy#topic-nervous",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m5",
    "id": "mbbs-sensory-and-barrier-specialties",
    "name": "Specialty medicine: vision, hearing, skin and urinary function",
    "objective": "Link sensory structures, barriers and transport to their functions.",
    "foundations": "The eye focuses light onto the retina; photoreceptors initiate neural signals. Optical clarity and neural processing are distinct. The ear transduces mechanical vibration, and vestibular structures contribute to balance. Skin provides a physical, immune, sensory and thermoregulatory interface. Urinary pathways conduct and store urine formed by the kidneys.",
    "mechanism": "Sensory dysfunction can arise at conductive, receptor or neural stages. Similar subjective symptoms may reflect different anatomical mechanisms. Skin changes can involve barrier injury, inflammation, pigmentation or circulation. Urinary symptoms may involve urine formation, storage, transport or outlet function. Localization needs appropriate context and evidence beyond an isolated symptom.",
    "application": "Compare fictional diagrams of impaired optical focusing and altered retinal signaling despite intact optics. Both can affect vision through different mechanisms. Explain what observations might discriminate them.",
    "labels": [
      "Stimulus",
      "Specialized structure",
      "Signal or transport",
      "Functional effect"
    ],
    "question": "Does enlarging an optically blurred image restore lost spatial information?",
    "options": [
      "Yes, always",
      "Only when hearing is normal",
      "No, magnification cannot recover missing detail",
      "Resolution equals image size"
    ],
    "answer": 2,
    "answerExplanation": "Resolution is the ability to distinguish detail, not merely image size.",
    "sourceLabel": "Walker, Hall and Hurst, eds. Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201. Historical examination principles, not contemporary management guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/subjects/anatomy#topic-sense-organs",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m6",
    "id": "mbbs-shock-and-oxygen-delivery",
    "name": "Acute care physiology: shock and oxygen delivery",
    "objective": "Distinguish circulatory failure mechanisms and interpret simplified delivery.",
    "foundations": "Shock involves circulatory failure with inadequate tissue perfusion or oxygen utilization relative to need. Hypovolemic, cardiogenic, obstructive and distributive mechanisms involve different disturbances in circulating volume, pump function, flow obstruction or vascular distribution. Mixed mechanisms occur. Respiratory failure can compound circulatory dysfunction by altering gas exchange.",
    "mechanism": "Global oxygen delivery equals cardiac output multiplied by arterial oxygen content with consistent units. Compensatory changes in heart rate or vascular tone can preserve arterial pressure despite impaired flow. Regional distribution, tissue demand and extraction also matter. Lactate elevation is not specific to inadequate oxygen availability. Real deterioration requires qualified assessment and approved local procedures.",
    "application": "In a fictional model with unchanged oxygen content and 30% lower cardiac output, calculated global delivery is also 30% lower. The example omits regional flow and extraction and is not a treatment target.",
    "labels": [
      "Gas exchange",
      "Arterial oxygen content",
      "Blood flow",
      "Tissue utilization"
    ],
    "question": "At fixed oxygen content, what does a 30% fall in cardiac output do to calculated global delivery?",
    "options": [
      "Increases it by 30%",
      "Leaves it unchanged",
      "Necessarily reduces it to zero",
      "Reduces it by 30%"
    ],
    "answer": 3,
    "answerExplanation": "In the stated model, delivery is proportional to cardiac output.",
    "sourceLabel": "Shock: aetiology, pathophysiology and management (2022), PMID 35439071; NCBI Bookshelf NBK531492. Mechanism reference only.",
    "reference": "https://pubmed.ncbi.nlm.nih.gov/35439071/",
    "activity": "/physiology",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "population-health",
    "id": "mbbs-disease-frequency-and-study-design",
    "name": "Epidemiology: disease frequency, study design and bias",
    "objective": "Calculate prevalence and incidence using the correct denominators.",
    "foundations": "Prevalence is the proportion with a condition at a defined point or period. Incidence proportion is the proportion initially at risk that develops it over an interval; incidence rate uses person-time at risk. Cross-sectional studies examine a snapshot, cohorts follow groups, case-control studies compare exposure characteristics by outcome and randomized studies assign interventions under a protocol.",
    "mechanism": "Prevalence depends on incidence, duration and population changes. Selection bias concerns how inclusion or follow-up distorts estimates; information bias concerns measurement. Confounding occurs when factors distort the target comparison. Randomization reduces systematic baseline confounding on average but does not eliminate all bias. Causal inference depends on design and assumptions.",
    "application": "In a fictional population of 1,000, 50 already have a condition and 19 of the remaining 950 develop it during one year. Baseline prevalence is 5% and incidence proportion is 19/950 = 2%, assuming complete follow-up.",
    "labels": [
      "Population",
      "Existing cases",
      "New cases",
      "Denominator"
    ],
    "question": "What is the incidence proportion in this example?",
    "options": [
      "2%",
      "5%",
      "1.9% using all 1,000 as the denominator",
      "19%"
    ],
    "answer": 0,
    "answerExplanation": "The initially affected 50 are excluded from the at-risk denominator.",
    "sourceLabel": "CDC Field Epidemiology Manual (2024), Describing Epidemiologic Data and Collecting Data.",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m2",
    "id": "mbbs-risk-and-statistical-uncertainty",
    "name": "Biostatistics: effect sizes, uncertainty and evidence",
    "objective": "Calculate comparative risks and explain why effect estimates require context.",
    "foundations": "Risk is probability over a specified interval. Risk difference compares probabilities in percentage points; risk ratio divides one by another. Relative effects require a baseline risk to understand their absolute implications. Confidence intervals describe statistical uncertainty under specified assumptions and do not automatically account for systematic bias.",
    "mechanism": "In a fictional comparison, event risks are 20% and 10%. The absolute reduction is 10 percentage points and comparison/reference risk ratio is 0.5. An estimate does not by itself establish causality, especially when groups differ systematically. Measurement, sample size, missing data, study design and applicability affect interpretation. Systematic reviews also depend on their methods and included studies.",
    "application": "Use the comparative risk laboratory to compare fictional groups with the same relative effect but different baseline risks. Identify how absolute effects differ and avoid extrapolating to a real treatment decision.",
    "labels": [
      "Reference risk",
      "Comparison risk",
      "Effect size",
      "Uncertainty"
    ],
    "question": "What is the absolute reduction from 20% to 10%?",
    "options": [
      "50 percentage points",
      "10 percentage points",
      "0.5 percentage points",
      "20 percentage points"
    ],
    "answer": 1,
    "answerExplanation": "The difference is 0.20 − 0.10 = 0.10.",
    "sourceLabel": "CDC Field Epidemiology Manual (2024), Describing Epidemiologic Data and Collecting Data.",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m3",
    "id": "mbbs-primary-care-continuity",
    "name": "Community and family medicine: prevention and continuity",
    "objective": "Explain how population needs, accessible services and follow-up interact.",
    "foundations": "Primary health care includes integrated services, community engagement and action on broader determinants of health. Primary care is a clinical component supporting first contact, continuity and coordination. Prevention includes reducing risk before disease, detecting conditions where early action helps, and reducing complications or disability once disease is present.",
    "mechanism": "A screening programme is more than a test. Benefit depends on population, test performance, follow-up availability, effective subsequent care and potential harms. Continuity connects information across encounters. Community assessment may expose barriers not visible during individual consultations. Real referral arrangements and eligibility must be verified in their local context.",
    "application": "A fictional rural community experiences low follow-up after screening because travel is difficult. Consider accessibility and continuity alongside test performance rather than attributing outcomes only to individual behavior.",
    "labels": [
      "Community needs",
      "Access",
      "Prevention and care",
      "Continuity"
    ],
    "question": "Is a highly accurate test sufficient for a beneficial screening programme?",
    "options": [
      "Yes, always",
      "Only specificity matters",
      "No, follow-up, outcomes and harms matter",
      "No care pathway is needed"
    ],
    "answer": 2,
    "answerExplanation": "Programme benefit depends on the whole pathway, not only the test.",
    "sourceLabel": "WHO Primary health care fact sheet (2025).",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/primary-health-care",
    "activity": "/subjects/mbbs#entry-mbbs-disease-frequency-and-study-design",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m4",
    "id": "mbbs-bhutan-health-equity",
    "name": "Bhutan's healthcare context and health equity",
    "objective": "Compare population measures and identify contextual access barriers.",
    "foundations": "Health systems organize governance, financing, workforce, information, supplies and delivery. Equity concerns unjust and avoidable differences in access or health rather than identical resources regardless of need. Geography, transport, language, disability and socioeconomic circumstances influence access. The Bhutan 2026–2030 country cooperation strategy provides national context.",
    "mechanism": "Aggregate indicators can conceal local variation. Comparisons require appropriate population denominators, time periods and data quality. A strategy describes priorities and arrangements, not an individual facility's current capabilities or a clinical protocol. Actual services, national rules and referral requirements must be verified with relevant local authorities.",
    "application": "In a fictional district comparison, 40 visits among 1,000 residents and 60 among 3,000 yield 4% and 2%. Counts and proportions differ; neither establishes unmet need without additional context.",
    "labels": [
      "Population",
      "Access barriers",
      "Service measures",
      "Equity interpretation"
    ],
    "question": "What best accounts for different district population sizes when comparing visit frequency?",
    "options": [
      "Raw counts alone",
      "District name",
      "Hospital count alone",
      "A proportion or rate with a defined denominator"
    ],
    "answer": 3,
    "answerExplanation": "Denominators account for population size but do not resolve all differences in need or data quality.",
    "sourceLabel": "WHO Country Cooperation Strategy: 2026–2030: Bhutan, ISBN 9789290220923. Strategy, not clinical protocol.",
    "reference": "https://www.who.int/publications/i/item/9789290220923",
    "activity": "/subjects/mbbs#entry-mbbs-disease-frequency-and-study-design",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m5",
    "id": "mbbs-ethics-and-quality",
    "name": "Public ethics, patient safety and quality improvement",
    "objective": "Explain how system learning can reduce recurring harm.",
    "foundations": "Ethical practice considers autonomy, avoiding harm, promoting benefit and fairness. Consent and confidentiality protect patient interests; capacity and safeguarding require context-sensitive professional assessment. Quality improvement examines processes and outcomes with the aim of safer and more effective services. Actual legal requirements vary by jurisdiction.",
    "mechanism": "Safety events may emerge from interactions among communication, workload, interfaces and procedures. A near miss can reveal vulnerabilities before harm occurs. Improvement efforts define problems, measure outcomes and assess intended and unintended effects. Research and quality improvement can have different oversight requirements depending on local rules and purpose.",
    "application": "A fictional discrepancy is caught before medication administration. Consider the record interface and checking process rather than assuming one person caused the entire problem. Protect privacy and follow authorized reporting processes.",
    "labels": [
      "Event or near miss",
      "System factors",
      "Improvement proposal",
      "Evaluation"
    ],
    "question": "Why investigate a near miss?",
    "options": [
      "It may reveal a vulnerability before harm occurs",
      "It proves there is no risk",
      "It always identifies one culpable person",
      "Only harmful events teach anything"
    ],
    "answer": 0,
    "answerExplanation": "Near misses can provide evidence about system conditions that could produce future harm.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), ISBN 9789241501958. Educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/cases",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m6",
    "id": "mbbs-research-design-and-integrity",
    "name": "Research methodology, ethics and scientific reporting",
    "objective": "Develop a synthetic research question with an explicit design and analysis plan.",
    "foundations": "Research begins with a focused question and suitable design. A protocol specifies population, variables, outcomes, methods and analysis before examining results where feasible. Comparisons and controls aid interpretation; replication, documentation and limitations support reproducibility. Research involving human participants or identifiable information requires appropriate ethical safeguards.",
    "mechanism": "Bias, confounding, missing data and analytical choices affect evidence. Statistical significance alone is not clinical relevance. The 2024 Declaration of Helsinki emphasizes participant protection, scientifically sound design, ethical review and responsible dissemination. Actual studies require appropriate oversight, consent arrangements and data governance rather than an online exercise alone.",
    "application": "Design a fictional project using synthetic data: specify a question, comparison groups, primary outcome, analysis and limitations. Do not enter patient identifiers or claim authorization to conduct actual clinical research.",
    "labels": [
      "Question",
      "Design and oversight",
      "Analysis",
      "Reporting"
    ],
    "question": "Why predefine outcomes and analysis methods when feasible?",
    "options": [
      "To guarantee significance",
      "To reduce selective reporting and data-driven analytical bias",
      "To eliminate all bias",
      "To omit limitations"
    ],
    "answer": 1,
    "answerExplanation": "Predefinition supports transparent analysis but cannot remove all uncertainty or bias.",
    "sourceLabel": "World Medical Association, Declaration of Helsinki, October 2024 revision.",
    "reference": "https://www.wma.net/policies-post/wma-declaration-of-helsinki/",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-transition",
    "id": "mbbs-handover-reconciliation",
    "name": "Clinical transition: handover and medication reconciliation",
    "objective": "Distinguish documented facts from discrepancies and unresolved concerns.",
    "foundations": "Transitions between teams can create gaps in information and responsibility. Handover communicates relevant observations, history, assessment, uncertainty and follow-up needs. Medication reconciliation compares medicine information across sources and clarifies discrepancies. An item in a record is not necessarily correct simply because it is documented.",
    "mechanism": "Structured communication can reduce omissions, especially when responsibilities and receiver understanding are explicit. Record the source and time of observations; distinguish hypotheses from findings. Reconciliation does not authorize a learner to independently change a medicine. Actual clinical responsibilities depend on training, supervision and verified local procedures.",
    "application": "A fictional transfer record lists a medicine in one source but omits it in another. Identify the discrepancy and request authorized clarification rather than assuming discontinuation or restarting it.",
    "labels": [
      "Information",
      "Record comparison",
      "Clarification",
      "Handover"
    ],
    "question": "What can be inferred from an unexplained omission?",
    "options": [
      "The medicine must be stopped",
      "The medicine must be restarted",
      "There is a discrepancy requiring clarification",
      "The older record is always correct"
    ],
    "answer": 2,
    "answerExplanation": "Reconciliation identifies discrepancies for authorized review; it is not prescribing authority.",
    "sourceLabel": "WHO Medication safety in transitions of care (2019), WHO/UHC/SDS/2019.9.",
    "reference": "https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9",
    "activity": "/cases",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m2",
    "id": "mbbs-multimorbidity-and-continuity",
    "name": "Complex clinical reasoning and multimorbidity",
    "objective": "Explain how interacting conditions and personal goals change interpretation.",
    "foundations": "Multimorbidity describes coexisting long-term conditions that may involve interacting symptoms, physiological effects and treatment burdens. Single-disease recommendations may conflict or be difficult to apply together. Longitudinal care considers goals, function, preferences, support needs and evolving evidence rather than treating each observation separately.",
    "mechanism": "Renal, hepatic, cardiac and metabolic changes may interact and alter measurement interpretation or drug exposure. New symptoms may reflect disease progression, unrelated conditions or adverse effects. Previous records provide temporal context but should not override new evidence. Coordinated review, patient preferences and supervised decision-making matter.",
    "application": "For a fictional person with several chronic conditions and new fatigue, construct alternative mechanism categories and identify missing information. Include functional changes and medication history without recommending treatment or diagnosing.",
    "labels": [
      "Multiple conditions",
      "New observations",
      "Alternative explanations",
      "Coordinated review"
    ],
    "question": "Why may a single-disease model be insufficient?",
    "options": [
      "All conditions are independent",
      "Symptoms always identify one cause",
      "Patient goals are irrelevant",
      "Conditions, treatments and context can interact"
    ],
    "answer": 3,
    "answerExplanation": "Interactions affect risks, burdens and interpretation.",
    "sourceLabel": "WHO Primary health care fact sheet (2025).",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/primary-health-care",
    "activity": "/cases",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m3",
    "id": "mbbs-deterioration-and-team-factors",
    "name": "Acute deterioration, trends and human factors",
    "objective": "Identify limitations of isolated measurements in fictional acute care.",
    "foundations": "Deterioration may involve changes in oxygen transport, ventilation, circulation or neurological function. Trends can reveal changes obscured by isolated readings. Shock and respiratory failure may coexist. Compensation can temporarily conceal impaired tissue function; no single teaching variable captures all important physiological processes.",
    "mechanism": "Teams need accurate observations, communication and timely escalation under approved procedures. Interruptions, role ambiguity and assumptions about responsibility can delay recognition. Debriefing explores observations, interpretation and communication with attention to learning and system factors. Actual acute care requires qualified personnel and current protocols.",
    "application": "In a fictional observation timeline, arterial pressure is unchanged while respiratory effort and alertness worsen. Identify the conflicting observations and communicate concern rather than inferring stability from pressure alone.",
    "labels": [
      "Observation trend",
      "Recognize concern",
      "Communicate uncertainty",
      "Qualified reassessment"
    ],
    "question": "Does unchanged arterial pressure exclude deterioration?",
    "options": [
      "No, other observations and trends matter",
      "Yes, always",
      "Only in younger patients",
      "Pressure is the sole relevant variable"
    ],
    "answer": 0,
    "answerExplanation": "Compensation or different mechanisms can preserve pressure despite deterioration.",
    "sourceLabel": "Shock: aetiology, pathophysiology and management (2022), PMID 35439071; NCBI Bookshelf NBK531492. Mechanism reference only.",
    "reference": "https://pubmed.ncbi.nlm.nih.gov/35439071/",
    "activity": "/cases",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m4",
    "id": "mbbs-professional-boundaries",
    "name": "Professional ethics, patient rights and reflective practice",
    "objective": "Distinguish academic participation from authority to practice.",
    "foundations": "Professional responsibility includes recognizing competence, role and limitations. Dignity, privacy and informed decisions apply across learning settings. Cultural humility recognizes that assumptions about others' values can be mistaken. Legal responsibilities and professional scope vary by jurisdiction and require authoritative verification.",
    "mechanism": "Ethical conflicts may involve competing concerns such as privacy and safety or preferences and resource limits. Reasoned decisions require relevant facts, applicable rules, consultation and transparent justification. Reflection examines evidence, reasoning and opportunities to improve. Online content completion is not proof of professional authorization or clinical competence.",
    "application": "A fictional learner is asked to interpret an unfamiliar patient result independently. Identify the limit of training and seek appropriate supervision. Use fictional information for educational reflection rather than patient identifiers.",
    "labels": [
      "Recognize role",
      "Identify uncertainty",
      "Seek supervision",
      "Reflect"
    ],
    "question": "Does completing an online medical course confer authority to practice?",
    "options": [
      "Yes, after one year",
      "No, qualifications, registration and supervised competence are separate",
      "Yes, after an MCQ examination",
      "Yes, after a simulation"
    ],
    "answer": 1,
    "answerExplanation": "Online study does not establish licensure or independently assessed clinical performance.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), ISBN 9789241501958. Educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/academic-standards",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m5",
    "id": "mbbs-interprofessional-care",
    "name": "Interprofessional practice and continuity of care",
    "objective": "Describe complementary roles and coordinated information sharing.",
    "foundations": "Interprofessional care brings together medicine, nursing, pharmacy, rehabilitation and community services. Responsibilities vary by training, setting and local scope. Care transitions require communication of personal goals, functional needs, medicines, uncertainty and follow-up responsibilities. Patient perspectives remain central.",
    "mechanism": "Rehabilitation focuses on function and participation, not only disease labels. Medication records, mobility, home circumstances and available services may interact. A plan based on unverified resources may fail. Shared documentation and closed-loop communication can clarify responsibilities, but real discharge and referral decisions require authorized assessment.",
    "application": "In a fictional discharge exercise, mobility limitations and uncertain medicine records coexist. Identify what information each professional can contribute, what remains uncertain and how to communicate the outstanding needs.",
    "labels": [
      "Patient goals",
      "Complementary expertise",
      "Shared information",
      "Continuity"
    ],
    "question": "Why specify follow-up responsibilities?",
    "options": [
      "To remove the need to communicate",
      "To replace consent",
      "To reduce ambiguity about unresolved needs",
      "To guarantee all outcomes"
    ],
    "answer": 2,
    "answerExplanation": "Explicit responsibility helps prevent information and care gaps during transitions.",
    "sourceLabel": "WHO Medication safety in transitions of care (2019), WHO/UHC/SDS/2019.9.",
    "reference": "https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9",
    "activity": "/subjects/nursing#year-4",
    "diagramKind": "flow"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m6",
    "id": "mbbs-capstone-readiness",
    "name": "Integrated case portfolio and supervised practice readiness",
    "objective": "Construct a fictional evidence-linked case and identify performance assessment limits.",
    "foundations": "An integrated portfolio documents links between biomedical mechanisms, observations, hypotheses, evidence and professional boundaries. A strong explanation considers alternatives and states uncertainty. Source dates, methods and applicability inform evidence appraisal. A simulated portfolio is not an actual clinical logbook unless authorized supervised activity has been independently documented.",
    "mechanism": "A rubric can assess coherence, scientific accuracy, calculations, source evaluation, communication and recognition of limitations. Clinical competence additionally requires direct observation, feedback, relevant supervision and qualified evaluation. Simulations test selected aspects of reasoning but cannot alone establish bedside performance or licensure.",
    "application": "Prepare a fictional MedRig case report with observations, a causal mechanism map, two competing explanations, missing evidence and a reflection on when qualified supervision is required. Do not include real patient identifiers.",
    "labels": [
      "Observations",
      "Mechanism and alternatives",
      "Evidence appraisal",
      "Reflection"
    ],
    "question": "Which evidence is needed to establish actual clinical performance?",
    "options": [
      "An online MCQ score alone",
      "A downloaded certificate alone",
      "A fictional case alone",
      "Appropriate supervised direct observation and assessment"
    ],
    "answer": 3,
    "answerExplanation": "Clinical competence requires authorized performance assessment beyond online knowledge exercises.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), ISBN 9789241501958. Educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/cases",
    "diagramKind": "flow"
  }
];
