import type {DetailedChapter} from "@/lib/content/detailed-chapters";
/** Original MedRig scientific foundations. Independent review and deeper specialty coverage pending. */
export const MBBS_CORE_EXPANSION:DetailedChapter[]=[
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "mbbs-core-y2-m1-s1",
    "name": "Cell injury and death",
    "objective": "Explain reversible injury, necrosis and apoptosis at the cellular level.",
    "foundations": "Cell injury begins when a disturbance exceeds adaptive capacity. Hypoxia, mechanical stress, toxins, immune responses and metabolic abnormalities can alter membranes, enzymes and organelles. ATP depletion impairs ion pumps and may cause swelling. Accumulation of intracellular calcium can activate damaging enzymes, while mitochondrial dysfunction and oxidative stress can amplify injury. Early changes can be reversible if the disturbance resolves; the boundary depends on severity, duration and cell type.",
    "mechanism": "Necrosis involves loss of membrane integrity and cellular contents entering surrounding tissue. It commonly elicits inflammation. Apoptosis is regulated cell death involving pathways that activate proteases called caspases, nuclear fragmentation and controlled packaging of cellular material for clearance. It contributes to normal development and tissue turnover as well as disease. Regulated necrotic mechanisms also exist, so the distinction is not simply accidental versus programmed. Morphology alone may not identify the molecular pathway.",
    "application": "Compare fictional cells with reversible swelling, membrane rupture and small membrane-bound fragments. Explain why swelling does not establish irreversible death, and why several independent observations may be needed to identify a death pathway.",
    "labels": [
      "ATP depletion",
      "Reversible injury",
      "Membrane disruption",
      "Regulated cell death"
    ],
    "question": "Which finding most directly supports necrotic membrane failure?",
    "options": [
      "Loss of plasma membrane integrity",
      "Normal cellular division",
      "Unchanged ion gradients",
      "Transient swelling alone"
    ],
    "answer": 0,
    "answerExplanation": "Loss of membrane integrity distinguishes many necrotic patterns from reversible swelling and early apoptotic changes.",
    "sourceLabel": "Alberts et al., Molecular Biology of the Cell, 4th ed., Programmed Cell Death; NCBI Bookshelf NBK26873; StatPearls, Histology, Cell Death, NBK526045.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK526045/",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "mbbs-core-y2-m1-s2",
    "name": "Inflammation and repair",
    "objective": "Explain acute inflammation, chronic inflammation and tissue repair.",
    "foundations": "Inflammation coordinates vascular, cellular and molecular responses to tissue injury. Resident cells sense injury-related changes and release mediators that affect vessel tone, permeability and immune recruitment. Increased blood flow and fluid transfer contribute to redness, warmth and swelling. Endothelial changes allow recruited leukocytes to interact with the vessel wall and enter surrounding tissue. The response is protective in many contexts but can damage healthy tissue.",
    "mechanism": "Acute inflammation may resolve through removal of the stimulus and regulated clearance of cells and mediators. Persistent stimulation can lead to chronic inflammation, often involving macrophages and lymphocytes, tissue destruction and matrix remodeling. Repair may restore tissue architecture through regeneration or replace damaged structures with fibrous tissue. Angiogenesis and fibroblast activity support repair; the relative balance depends on tissue type, extent of damage and perfusion.",
    "application": "A fictional section shows recruited inflammatory cells near injured tissue. A later section has collagen-rich scar tissue. Explain how repair can restore continuity without reproducing the original architecture or function. Inflammation alone does not prove infection.",
    "labels": [
      "Vascular response",
      "Leukocyte recruitment",
      "Resolution",
      "Repair and remodeling"
    ],
    "question": "Can repair restore continuity without fully restoring normal function?",
    "options": [
      "No, continuity guarantees function",
      "Yes",
      "Only if there is no injury",
      "Scar tissue always replicates original architecture"
    ],
    "answer": 1,
    "answerExplanation": "Fibrous repair can stabilize tissue while changing its specialized structure and function.",
    "sourceLabel": "StatPearls, Acute Inflammatory Response, NCBI Bookshelf NBK556083; public record checked 8 December 2026.",
    "reference": "https://www.ncbi.nlm.nih.gov/sites/books/NBK556083/",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "mbbs-core-y2-m1-s3",
    "name": "Hemodynamic disorders",
    "objective": "Distinguish edema, congestion, thrombosis, embolism and infarction.",
    "foundations": "Edema is excess interstitial fluid. Congestion is accumulation of blood within a vascular bed due to impaired outflow, whereas hyperemia reflects increased inflow. Hydrostatic pressure, plasma protein-associated osmotic forces, barrier permeability and lymphatic drainage affect fluid distribution. Thrombosis is clot formation within the circulation; embolism refers to material traveling through blood and lodging elsewhere. An infarct is tissue necrosis due to inadequate blood supply in the affected region.",
    "mechanism": "Normal hemostasis involves platelet adhesion and activation, coagulation and fibrin stabilization. Regulation and fibrinolysis constrain the response. Pathological thrombosis is associated with changes in vessel wall integrity, blood flow and coagulation tendency. A clot may obstruct local flow or embolize. Ischemic injury depends on collateral circulation, tissue demand and duration; obstruction does not have identical consequences in all organs. Edema may result from several mechanisms, including increased permeability or impaired lymph return.",
    "application": "In a fictional model, venous outflow resistance rises while arterial inflow initially continues. Predict increased upstream venous pressure and possible interstitial fluid accumulation. Explain why this mechanism differs from increased arterial inflow and why edema does not prove thrombosis.",
    "labels": [
      "Blood flow",
      "Vascular pressure",
      "Fluid exchange",
      "Tissue perfusion"
    ],
    "question": "Which term describes material carried in blood that lodges downstream?",
    "options": [
      "Hyperemia",
      "Interstitial edema",
      "Embolus",
      "Apoptotic body in every case"
    ],
    "answer": 2,
    "answerExplanation": "Embolism refers to traveling intravascular material that obstructs or lodges elsewhere.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §18.5 Hemostasis and §20.3 Capillary Exchange, foundational context.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-5-hemostasis",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "mbbs-core-y2-m1-s4",
    "name": "Immune-mediated disease",
    "objective": "Compare mechanisms of immune-mediated tissue injury and loss of tolerance.",
    "foundations": "Immune-mediated disease can arise when defense responses damage host tissues or fail to discriminate adequately between self and nonself. Hypersensitivity describes harmful immune responses. Type I commonly involves IgE-mediated activation of mast cells; type II involves antibodies directed against cellular or tissue-associated targets; type III involves immune-complex-associated injury; type IV involves T-cell-mediated processes. Actual diseases may combine mechanisms.",
    "mechanism": "Antibody-mediated effects can include complement activation, altered receptor function or clearance of targeted cells. Immune complexes can deposit in tissues and recruit inflammation. T cells can promote macrophage activation or directly injure targeted cells. Autoimmunity involves disrupted tolerance to self-antigens, whereas immunodeficiency concerns inadequate immune function; either may coexist with inflammatory injury. An autoantibody can be present without establishing an active autoimmune disease.",
    "application": "Compare a fictional antibody interfering with a cell-surface receptor and a separate T-cell-mediated inflammatory lesion. Explain why the effector pathways differ and why antigen recognition alone does not establish disease severity.",
    "labels": [
      "IgE and mast cells",
      "Cell-associated antibodies",
      "Immune complexes",
      "T-cell mechanisms"
    ],
    "question": "Which category is primarily T-cell mediated?",
    "options": [
      "Type I only",
      "Type II only",
      "Type III only",
      "Type IV"
    ],
    "answer": 3,
    "answerExplanation": "Type IV hypersensitivity is mediated predominantly by T cells rather than antibodies.",
    "sourceLabel": "Microbiology (2016), §19.1 Hypersensitivities and chapter 19 overview.",
    "reference": "https://openstax.org/books/microbiology/pages/19-1-hypersensitivities",
    "activity": "/subjects/microbiology#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-core-y2-m2-s3",
    "name": "Hepatic and endocrine disorders",
    "objective": "Connect hepatocellular injury, cholestasis and endocrine feedback to laboratory patterns.",
    "foundations": "The liver participates in nutrient processing, bile production, protein synthesis and clearance of endogenous substances. Hepatocellular injury can release intracellular enzymes into blood; impaired bile formation or flow may affect bilirubin handling and other measurements. Albumin and selected coagulation-related measurements reflect aspects of synthetic function but can also be influenced by other processes. Hormonal regulation links hepatic metabolism with pancreatic and other endocrine functions.",
    "mechanism": "Bilirubin arises largely from heme breakdown, is transported to liver, conjugated and excreted through bile. Disturbances before hepatic uptake, within hepatocytes or in bile flow can produce different patterns. Endocrine disorders may arise from altered gland secretion, feedback signaling, hormone metabolism or receptor response. For example, abnormal target hormone levels can alter upstream trophic signals through feedback. Patterns guide hypotheses but must be interpreted with timing and context.",
    "application": "A fictional panel contains elevated aminotransferases but no measurements of bilirubin or synthetic function. Explain why it supports possible cellular injury without establishing the extent of hepatic functional impairment. Identify missing categories of evidence.",
    "labels": [
      "Hepatocyte injury",
      "Bile handling",
      "Synthetic function",
      "Endocrine feedback"
    ],
    "question": "Does an elevated aminotransferase value directly quantify every liver function?",
    "options": [
      "No",
      "Yes, all functions are identical",
      "Only when albumin is unknown",
      "Only if the value is repeated"
    ],
    "answer": 0,
    "answerExplanation": "Injury markers, excretory function and synthesis represent different aspects of hepatic physiology.",
    "sourceLabel": "MSD Manual Professional, Laboratory Tests of the Liver and Gallbladder, reviewed November 2025; Anatomy and Physiology 2e §17.2 Hormones.",
    "reference": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder",
    "activity": "/subjects/biochemistry#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-core-y2-m2-s4",
    "name": "Neurological and musculoskeletal pathology",
    "objective": "Contrast neural injury, demyelination and musculoskeletal remodeling.",
    "foundations": "Neural dysfunction may reflect damage to neuronal cell bodies, axons, myelin, synapses or supporting tissues. The functional consequences depend on pathway location and extent. Ischemia can disrupt energy-dependent transport; inflammation may affect myelin or other neural structures. Muscle weakness may arise from central motor pathways, peripheral nerves, neuromuscular transmission or muscle itself. A symptom does not uniquely localize pathology.",
    "mechanism": "Bone is maintained by remodeling involving osteoclast-mediated resorption and osteoblast-mediated formation. Imbalanced remodeling can alter mass and architecture, while cartilage and joint tissues have distinct injury responses. Muscle atrophy can follow disuse, impaired innervation or metabolic disturbances. Demyelination alters conduction properties without necessarily destroying every affected axon. Structure, physiology and temporal pattern must be considered together.",
    "application": "Compare fictional weakness from reduced neural conduction with weakness from loss of contractile tissue. Describe what observations could distinguish the mechanism rather than identifying a diagnosis from weakness alone.",
    "labels": [
      "Neural pathway",
      "Myelin and conduction",
      "Muscle structure",
      "Bone and joint function"
    ],
    "question": "Does muscle weakness alone establish a primary muscle disorder?",
    "options": [
      "Yes, always",
      "No, neural and other mechanisms can produce weakness",
      "Only if sensation is normal",
      "It establishes bone injury"
    ],
    "answer": 1,
    "answerExplanation": "Weakness is a functional finding with multiple possible anatomical and physiological causes.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §12.2 Nervous Tissue and §6.4 Bone Formation and Development, foundational background.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-core-y2-m2-s5",
    "name": "Reproductive and hematologic pathology",
    "objective": "Explain mechanisms linking reproductive physiology and hematological abnormalities.",
    "foundations": "Reproductive tissues undergo hormonal regulation, including hypothalamic-pituitary-gonadal signaling. Cyclic changes in endometrial tissue depend on ovarian hormones, while pregnancy introduces additional physiological adaptations. Bleeding abnormalities can involve structural, endocrine or hemostatic factors. Hematological pathology includes disorders of cell production, destruction, loss, coagulation and immune function. Red-cell indices describe morphology and hemoglobin-related properties rather than one specific disease.",
    "mechanism": "Blood loss can reduce circulating red-cell mass and, if persistent, affect iron stores. Reduced production or shortened red-cell survival can also cause anemia. Platelet function and coagulation pathways affect hemostasis; alterations may influence bleeding patterns. During pregnancy, plasma volume and red-cell mass can change by different proportions, altering measured hemoglobin concentration. Mechanisms overlap and clinical interpretation requires appropriate evidence.",
    "application": "A fictional history describes recurrent bleeding and reduced hemoglobin. Consider blood loss and iron availability as mechanism categories while acknowledging alternatives. Distinguish a measured hemoglobin concentration from blood volume, cell mass and the source of bleeding.",
    "labels": [
      "Hormonal regulation",
      "Tissue bleeding",
      "Red-cell production and loss",
      "Hemostatic function"
    ],
    "question": "Can a fall in measured hemoglobin concentration arise partly from increased plasma volume?",
    "options": [
      "No, concentration always equals total red-cell mass",
      "Only when clotting is absent",
      "Yes",
      "Hemoglobin is independent of blood volume"
    ],
    "answer": 2,
    "answerExplanation": "Concentration is quantity per volume and can change when the denominator changes.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §18.3 Erythrocytes, chapter 27 reproductive physiology; background.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-3-erythrocytes",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m3",
    "id": "mbbs-core-y2-m3-s1",
    "name": "Microbial structure and diversity",
    "objective": "Compare bacteria, archaea, fungi, protozoa, helminths and viruses using structural evidence.",
    "foundations": "Bacteria and archaea are cellular organisms without a membrane-bound nucleus. Their membrane composition and wall structures differ; bacterial walls commonly contain peptidoglycan. Fungi and protozoa are eukaryotic, with nuclei and organelles; fungal walls have distinct polysaccharide components. Helminths are multicellular eukaryotic parasites. Viruses are acellular infectious entities with a genome and protein capsid, sometimes surrounded by a lipid envelope.",
    "mechanism": "Cellular structure influences metabolism, staining and susceptibility to selected drug classes. Bacterial and eukaryotic ribosomes differ, while viruses depend on host-cell machinery for reproduction. Gram staining relates to envelope properties, but neither shape nor staining alone establishes species identity. Microbiota may support host function or coexist without disease, and an organism's presence requires contextual interpretation. Practical microbiology requires appropriate containment and supervision.",
    "application": "Compare fictional diagrams of a nucleated fungal cell, bacterial cell and enveloped virus. Identify which structures are shared and which are distinct. Explain why a virus should not be described as a miniature bacterial cell.",
    "labels": [
      "Bacteria and archaea",
      "Eukaryotic microbes",
      "Multicellular parasites",
      "Viruses"
    ],
    "question": "Which feature distinguishes a typical virus from a bacterial cell?",
    "options": [
      "It always contains a nucleus",
      "It always has peptidoglycan",
      "It performs independent cellular metabolism",
      "It lacks cellular organization and depends on host cells for reproduction"
    ],
    "answer": 3,
    "answerExplanation": "Viruses are acellular and depend on host-cell processes.",
    "sourceLabel": "Microbiology (2016), §1.3 Types of Microorganisms and §§3.3–3.4 cellular structure.",
    "reference": "https://openstax.org/books/microbiology/pages/1-3-types-of-microorganisms",
    "activity": "/subjects/microbiology#year-1",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m3",
    "id": "mbbs-core-y2-m3-s3",
    "name": "Pathogenesis and transmission concepts",
    "objective": "Distinguish exposure, colonization, infection, disease and transmission evidence.",
    "foundations": "Exposure indicates possible contact with a microorganism. Colonization describes presence or growth at a site without necessarily producing clinically significant disease. Infection involves an interaction with the host and may be symptomatic or asymptomatic. Disease reflects disturbance of host function. The outcome depends on the organism, host immunity, tissue context and environment. Detecting microbial material is not equivalent to establishing causation.",
    "mechanism": "Transmission describes movement between sources and susceptible hosts through routes that vary by organism and setting. Epidemiological evidence combines time, place and person patterns with appropriate clinical and laboratory data. Host responses may cause much of the observed tissue injury. The same organism can have different significance in different specimens or hosts; an association can also reflect contamination or unrelated presence. These are conceptual principles, not instructions for propagating or transmitting organisms.",
    "application": "A fictional dataset contains several positive test results but variable symptoms and specimen contexts. Explain why infection, colonization and contamination are separate hypotheses and why transmission cannot be inferred solely from simultaneous positive tests.",
    "labels": [
      "Exposure",
      "Host interaction",
      "Clinical manifestations",
      "Epidemiological interpretation"
    ],
    "question": "Does finding the same organism in two individuals establish direct transmission between them?",
    "options": [
      "No",
      "Yes, always",
      "Only if both tests are positive",
      "It establishes the exact route"
    ],
    "answer": 0,
    "answerExplanation": "Shared detection alone does not establish the transmission route or exclude other sources.",
    "sourceLabel": "Microbiology (2016), §15.1 Characteristics of Infectious Disease and §15.2 How Pathogens Cause Disease.",
    "reference": "https://openstax.org/books/microbiology/pages/15-1-characteristics-of-infectious-disease",
    "activity": "/subjects/microbiology#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m3",
    "id": "mbbs-core-y2-m3-s4",
    "name": "Diagnostic principles",
    "objective": "Explain how microscopy, antigen tests, nucleic acid tests and serology provide different evidence.",
    "foundations": "Diagnostic microbiology may examine morphology, microbial components, genetic material, host responses or other measured properties. Microscopy provides visual information subject to resolution and sample limitations. Antigen tests detect selected molecular targets; nucleic acid tests detect specified genetic sequences; serology detects immune responses or related markers. Each modality answers a different question and has a defined performance context.",
    "mechanism": "Sensitivity and specificity depend on the reference definition, specimen characteristics and disease spectrum. Detection of nucleic acid does not automatically prove viability; antibodies may persist after prior exposure. Contamination, sampling timing and assay interference can influence results. A negative test does not universally exclude disease. An appropriate interpretation integrates clinical context, prior probability and the test's limitations; actual specimen procedures require authorized training.",
    "application": "A fictional test detects a microbial sequence after symptoms have resolved. List possibilities consistent with detection, including residual material, and explain why the result alone cannot establish ongoing disease. Compare with a test measuring host antibodies.",
    "labels": [
      "Clinical question",
      "Measurement target",
      "Result",
      "Context and limitations"
    ],
    "question": "Does detection of nucleic acid necessarily establish viable organisms?",
    "options": [
      "Yes, always",
      "No",
      "Only for any respiratory sample",
      "It proves the severity of disease"
    ],
    "answer": 1,
    "answerExplanation": "A molecular target can persist without demonstrating viability or clinical significance.",
    "sourceLabel": "CDC Field Epidemiology Manual, Optimizing Epidemiology–Laboratory Collaborations (2024).",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/epi-lab-collaboration.html",
    "activity": "/simulations/microbiology/diagnostic-values",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m3",
    "id": "mbbs-core-y2-m3-s5",
    "name": "Infection prevention and antimicrobial resistance",
    "objective": "Explain layered infection prevention and distinguish antimicrobial resistance from host immunity.",
    "foundations": "Infection prevention aims to reduce opportunities for transmission in healthcare and community settings. Standard precautions are based on anticipated exposure and are supported by accessible supplies, training, appropriate environmental measures and reliable communication. Antimicrobial resistance is a property of microorganisms or their populations that reduces susceptibility to a particular agent; it is not the patient's body becoming resistant to a medicine.",
    "mechanism": "Antimicrobial exposure can change the relative representation of susceptible and resistant organisms. Resistance may involve altered targets, transport or enzymatic mechanisms, but interpretation depends on the organism and agent. Stewardship aims for appropriate use and patient safety while reducing unnecessary exposure; it complements infection prevention rather than replacing it. Laboratory results, surveillance and clinical context inform qualified decisions. Specific local precautions and clinical decisions require current authorized guidance.",
    "application": "In a fictional ward, an infection-prevention measure is inconsistently available. Identify the system problem and propose a nonclinical improvement measure such as availability checks. Explain why tracking resistant isolates alone does not measure the complete quality of infection prevention.",
    "labels": [
      "Exposure prevention",
      "Host and environment",
      "Microbial susceptibility",
      "Stewardship and surveillance"
    ],
    "question": "Who or what becomes resistant in antimicrobial resistance?",
    "options": [
      "The patient's body in every case",
      "Every immune cell",
      "The microorganism or microbial population",
      "The test instrument"
    ],
    "answer": 2,
    "answerExplanation": "Resistance describes microbial susceptibility characteristics, not the patient's immune response.",
    "sourceLabel": "WHO Infection prevention and control pre-service education and training curriculum (2025), ISBN 9789240109964; Microbiology §14.5 Drug Resistance.",
    "reference": "https://www.who.int/publications/i/item/9789240109964",
    "activity": "/subjects/microbiology#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "pharmacology-basics",
    "id": "mbbs-core-y2-m4-s2",
    "name": "Absorption, distribution, metabolism and excretion",
    "objective": "Trace absorption, distribution, metabolism and excretion, with explicit definitions.",
    "foundations": "Absorption is movement from an administration site into systemic circulation; bioavailability is the fraction of an administered amount reaching systemic circulation unchanged. Distribution describes partitioning among blood and tissues. Apparent volume of distribution relates the amount in the modeled body to measured concentration; it is not necessarily a physical fluid volume. Metabolism changes chemical structure and can generate inactive, active or toxic metabolites. Excretion removes substances through routes including renal and biliary pathways.",
    "mechanism": "First-pass metabolism can reduce systemic availability for some orally administered substances. Protein binding affects free concentrations; perfusion, permeability and binding influence distribution. Clearance is elimination rate divided by concentration under the stated model. Renal handling may involve filtration, secretion and reabsorption. Hepatic clearance depends on several factors, including blood flow and enzyme activity. Changes in organ function can alter exposure but do not imply a single uniform effect for every drug.",
    "application": "In a hypothetical tracer model, amount present is 80 units and plasma concentration is 2 units/L, giving apparent volume 40 L. Explain why this calculated parameter may differ from the body's actual fluid volume. This is not a real medication or dosing exercise.",
    "labels": [
      "Absorption",
      "Distribution",
      "Metabolism",
      "Excretion"
    ],
    "question": "What does apparent volume of distribution relate?",
    "options": [
      "Heart rate to pressure",
      "Saturation to hemoglobin",
      "Enzyme activity to tissue size",
      "Amount in the body to measured concentration"
    ],
    "answer": 3,
    "answerExplanation": "Vd is modeled amount divided by concentration, not necessarily an actual anatomical volume.",
    "sourceLabel": "Nursing Pharmacology, 2nd ed. (2023), chapter 1, NCBI Bookshelf NBK595006; Pharmacology for Nurses §2.2.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK595006/",
    "activity": "/subjects/pharmacology#year-1",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "pharmacology-basics",
    "id": "mbbs-core-y2-m4-s3",
    "name": "Pharmacokinetic models",
    "objective": "Calculate normalized first-order elimination and interpret assumptions.",
    "foundations": "In a one-compartment teaching model, a substance is treated as distributed within an apparent homogeneous volume. First-order elimination means that the elimination rate is proportional to amount present, producing an exponential decline. The elimination rate constant k has inverse-time units. Half-life is ln(2)/k. Under simple assumptions, half-life also equals ln(2) times apparent volume divided by clearance.",
    "mechanism": "A normalized remaining fraction after time t is exp(−kt), or 2^(−t/half-life). Linear models assume parameter constancy; saturation, multiple compartments, time-varying physiology and active metabolites can cause departures. A plotted concentration-time curve describes exposure, not therapeutic benefit or safety. Area under the concentration-time curve is an exposure measure; its interpretation depends on how concentrations were obtained and the model assumptions.",
    "application": "A fictional tracer with half-life 3 hours has 100% remaining at time zero, 50% at 3 hours, 25% at 6 and 12.5% at 9. Compare with a tracer whose half-life is 6 hours. No medication amount, dosing schedule or clinical adjustment is inferred.",
    "labels": [
      "Initial quantity",
      "Elimination constant",
      "Exponential decline",
      "Remaining fraction"
    ],
    "question": "What fraction remains after three half-lives?",
    "options": [
      "12.5%",
      "25%",
      "33.3%",
      "75%"
    ],
    "answer": 0,
    "answerExplanation": "Three successive halvings give 1/8 = 12.5%.",
    "sourceLabel": "Nursing Pharmacology, 2nd ed. (2023), chapter 1, NCBI Bookshelf NBK595006; Pharmacology for Nurses §2.2.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK595006/",
    "activity": "/simulations/pharmacology/pharmacology-kinetics-lesson",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "pharmacology-basics",
    "id": "mbbs-core-y2-m4-s4",
    "name": "Dose-response and adverse effects",
    "objective": "Interpret concentration–response curves and distinguish potency, efficacy and adverse effects.",
    "foundations": "A concentration–response relation links a measured exposure to a defined effect in a specified system. Potency concerns the exposure required to produce a specified effect; efficacy concerns the maximal effect that can be achieved under those conditions. A simple Emax relation may use E = Emax × C/(EC50+C). EC50 is the concentration giving half of the modeled maximum response, not necessarily half receptor occupancy.",
    "mechanism": "The curve may vary with receptor expression, signaling amplification, baseline function and exposure timing. Adverse effects may arise from intended target effects in another tissue, additional molecular targets, immune reactions or other processes. A therapeutic index is a population-level comparison of selected effective and toxic exposures, not an assurance of individual safety. Benefit and harm can occur at overlapping exposures, and clinical assessment requires evidence beyond a simplified curve.",
    "application": "For a synthetic response with Emax 80 response units and EC50 2 concentration units, C=2 gives 40 units; C=6 gives 60 units. Compare these responses with a model having the same EC50 but lower Emax. Do not convert the abstract concentration into a real dose.",
    "labels": [
      "Exposure",
      "Response curve",
      "Potency and efficacy",
      "Adverse effect evidence"
    ],
    "question": "In this model, at C = EC50 what is the response?",
    "options": [
      "Emax",
      "Half Emax",
      "Zero",
      "Twice Emax"
    ],
    "answer": 1,
    "answerExplanation": "Substitution into the model gives Emax/2.",
    "sourceLabel": "Nursing Pharmacology, 2nd ed. (2023), chapter 1, NCBI Bookshelf NBK595006; Pharmacology for Nurses §2.2.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK595006/",
    "activity": "/subjects/pharmacology#year-1",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "pharmacology-basics",
    "id": "mbbs-core-y2-m4-s5",
    "name": "Drug interaction principles",
    "objective": "Differentiate pharmacokinetic and pharmacodynamic interactions.",
    "foundations": "An interaction occurs when one exposure changes the disposition or effect of another. Pharmacokinetic interactions can affect absorption, distribution, metabolism or excretion. For example, a change in metabolic activity can alter the exposure of a substance processed by the relevant pathway. Pharmacodynamic interactions affect the combined functional response and can occur even when concentrations are unchanged. Both mechanisms can coexist.",
    "mechanism": "An inhibitory or inducing effect on metabolism does not have the same implications for every substance, particularly where metabolites are active. Binding, transporter activity and organ function can contribute to variability. At a functional level, overlapping effects may increase or decrease a measured response. A theoretical interaction does not establish its clinical importance; evidence depends on the specific substances, exposure, patient factors and outcomes. Actual medicine combinations require current professional review.",
    "application": "Two fictional tracers have unchanged concentrations when studied together, but their combined measured cellular effect differs from either alone. Identify a pharmacodynamic explanation as a hypothesis and distinguish it from a change in clearance.",
    "labels": [
      "Exposure A",
      "Disposition of B",
      "Combined response",
      "Evidence assessment"
    ],
    "question": "Can a pharmacodynamic interaction occur without a concentration change?",
    "options": [
      "No",
      "Only when absorption stops",
      "Yes",
      "Only when both are identical substances"
    ],
    "answer": 2,
    "answerExplanation": "A pharmacodynamic interaction concerns combined effects, not necessarily changed exposure.",
    "sourceLabel": "Nursing Pharmacology, 2nd ed. (2023), chapter 1, NCBI Bookshelf NBK595006; Pharmacology for Nurses §2.2.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK595006/",
    "activity": "/subjects/pharmacology#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m5",
    "id": "mbbs-core-y2-m5-s2",
    "name": "Respiratory and renal mechanisms",
    "objective": "Relate airway smooth muscle, inflammatory signaling and nephron transport to drug mechanisms.",
    "foundations": "Respiratory drug mechanisms may involve airway smooth muscle tone, inflammatory signaling or secretion-related processes. Renal drug mechanisms may involve transport proteins that influence solute and water handling, or regulatory pathways affecting renal hemodynamics. These mechanisms target distinct components of physiology rather than simply increasing or decreasing organ function in a uniform way.",
    "mechanism": "Airway caliber influences airflow resistance; inflammatory changes can alter airway wall properties and luminal conditions. Renal transport is segment-specific, and a change in sodium handling can influence water balance and other electrolytes. Drug responses can be modified by systemic physiology, including cardiovascular function and compensation. A change in a modeled physiological variable does not establish clinical benefit, safety or an appropriate treatment.",
    "application": "Compare a fictional receptor mechanism altering airway muscle tone with a transporter mechanism altering tubular sodium reabsorption. Explain how the target location and measured response differ, and why neither alone predicts patient outcome.",
    "labels": [
      "Airway smooth muscle",
      "Inflammatory signaling",
      "Tubular transport",
      "Systemic regulation"
    ],
    "question": "Does changing a renal sodium transporter necessarily affect only urine sodium?",
    "options": [
      "Yes, all variables are independent",
      "Only airway resistance changes",
      "It proves clinical benefit",
      "No, water and other electrolyte handling may also change"
    ],
    "answer": 3,
    "answerExplanation": "Nephron transport processes and systemic regulation are coupled.",
    "sourceLabel": "Pharmacology for Nurses (2024), organ-system chapters and introductory pharmacology; background, not a current prescribing protocol.",
    "reference": "https://openstax.org/books/pharmacology/pages/preface",
    "activity": "/subjects/pharmacology#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m5",
    "id": "mbbs-core-y2-m5-s3",
    "name": "Endocrine and neural mechanisms",
    "objective": "Distinguish hormone-related signaling and neuronal drug targets.",
    "foundations": "Endocrine drug mechanisms can involve hormone synthesis, secretion, receptor activation or blockade, and metabolic signaling. Neural mechanisms often involve ion channels, neurotransmitter receptors, transporters or enzymes. Both systems use molecular signaling, but the time scale, anatomical distribution and regulatory feedback may differ. A drug can act at targets in more than one system.",
    "mechanism": "Membrane receptor signaling can alter intracellular messengers and ion conductance, while nuclear receptor signaling may affect transcription over longer time scales. Neural communication also depends on transmitter release, receptor response and signal termination. Feedback and adaptation may alter the relationship between an initial molecular event and sustained physiological change. A mechanism is not sufficient to establish an appropriate clinical indication or outcome.",
    "application": "In a fictional neural model, transmitter concentration is unchanged but postsynaptic responsiveness increases. Identify receptor or downstream signaling changes as plausible explanations. Contrast this with a model in which hormone secretion changes through negative feedback.",
    "labels": [
      "Hormone synthesis",
      "Receptor signaling",
      "Neural transmission",
      "Feedback"
    ],
    "question": "Can a response change while transmitter concentration stays constant?",
    "options": [
      "Yes, receptor or downstream responses may change",
      "No, concentration determines all response",
      "Only if all receptors disappear",
      "Only when endocrine signaling stops"
    ],
    "answer": 0,
    "answerExplanation": "Signal response depends on receptor properties and downstream mechanisms as well as concentration.",
    "sourceLabel": "Pharmacology for Nurses (2024), organ-system chapters and introductory pharmacology; background, not a current prescribing protocol.",
    "reference": "https://openstax.org/books/pharmacology/pages/preface",
    "activity": "/subjects/pharmacology#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m5",
    "id": "mbbs-core-y2-m5-s4",
    "name": "Antimicrobial and anticancer principles",
    "objective": "Compare selective toxicity and the evidence needed for antimicrobial and anticancer mechanisms.",
    "foundations": "Antimicrobial agents exploit biological differences between microorganisms and host cells, such as selected structures or molecular processes. Anticancer agents may affect proliferative processes, signaling dependencies, immune interactions or other features of malignant disease. Selectivity is relative: useful effects can coexist with effects on host tissues. Biological heterogeneity affects responses to both categories.",
    "mechanism": "A target may be present but not equally important in every biological context. Changes in exposure, target function, cellular state or population composition may alter measured susceptibility or response. Resistance and adverse effects require context-specific evaluation. Molecular activity in a laboratory system does not prove meaningful clinical benefit, and the relation between a biological marker and outcome must be established through appropriate evidence. Current treatment choices are outside this conceptual chapter.",
    "application": "Compare two fictional candidates with similar target binding but different effects in a conceptual biological model. Identify what evidence would be needed to distinguish target interaction, functional response and host safety. No experimental optimization or treatment selection is included.",
    "labels": [
      "Molecular target",
      "Selective effect",
      "Biological variability",
      "Benefit and safety evidence"
    ],
    "question": "Does high affinity for a selected target guarantee clinical selectivity and benefit?",
    "options": [
      "Yes, by definition",
      "No",
      "Only if the target has a known name",
      "It eliminates all adverse effects"
    ],
    "answer": 1,
    "answerExplanation": "Target affinity is only one part of exposure, functional effects and safety evidence.",
    "sourceLabel": "Pharmacology for Nurses (2024), organ-system chapters and introductory pharmacology; background, not a current prescribing protocol.",
    "reference": "https://openstax.org/books/pharmacology/pages/preface",
    "activity": "/subjects/biotechnology#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m5",
    "id": "mbbs-core-y2-m5-s5",
    "name": "Drug safety",
    "objective": "Recognize adverse reactions, medication errors and safety signals as distinct concepts.",
    "foundations": "An adverse event is an unfavorable occurrence temporally associated with an exposure, without necessarily establishing causation. An adverse drug reaction involves a suspected causal relationship to a medicine. Medication errors are preventable events that may lead to inappropriate medication use or harm, depending on circumstances. A near miss is an event intercepted before harm occurs. These concepts overlap but are not interchangeable.",
    "mechanism": "Safety assessment considers time course, other explanations, underlying conditions and the quality of evidence. Individual reports can generate signals that require further investigation; they cannot automatically establish incidence or causation. Medication-use systems involve prescribing, dispensing, administration, monitoring, communication and transitions. Reliable documentation and appropriate reporting help detect problems. Reporting requirements and real clinical responses depend on applicable local guidance and professional responsibilities.",
    "application": "A fictional symptom occurs after a medicine exposure, but other possible causes exist. Record the sequence and uncertainty rather than declaring causation. Identify how a qualified safety assessment could consider competing explanations and report according to authorized procedures.",
    "labels": [
      "Adverse occurrence",
      "Causal assessment",
      "Reporting",
      "System learning"
    ],
    "question": "Does temporal association alone prove that a medicine caused an event?",
    "options": [
      "Yes, always",
      "Only if the event was documented",
      "No",
      "It excludes all alternative causes"
    ],
    "answer": 2,
    "answerExplanation": "Timing is relevant evidence but does not rule out other explanations.",
    "sourceLabel": "WHO Medication Without Harm: Policy Brief (2024), ISBN 9789240062764; WHO Patient Safety Curriculum Guide (2011).",
    "reference": "https://www.who.int/publications-detail-redirect/9789240062764",
    "activity": "/subjects/pharmacy#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m6",
    "id": "mbbs-core-y2-m6-s2",
    "name": "Diagnostic test performance",
    "objective": "Calculate sensitivity, specificity and predictive values in a defined population.",
    "foundations": "Diagnostic performance relates results to a reference definition of the target condition. A two-by-two table distinguishes true positive, false positive, false negative and true negative results. Sensitivity = TP/(TP+FN); specificity = TN/(TN+FP). PPV = TP/(TP+FP); NPV = TN/(TN+FN). Sensitivity and specificity condition on the reference classification, whereas predictive values condition on the observed result.",
    "mechanism": "Predictive values vary with condition prevalence when other characteristics are held constant. Test performance itself may also vary across populations, thresholds and sampling methods. Imperfect reference definitions, selective verification and measurement error can affect estimates. Positive likelihood ratio equals sensitivity/(1−specificity) when defined; negative likelihood ratio equals (1−sensitivity)/specificity. Interpretation requires prior probability and a clinically relevant question.",
    "application": "In 1,000 synthetic observations with 20% prevalence, sensitivity 80% and specificity 90%, expected TP=160, FN=40, FP=80, TN=720. PPV=160/240=66.7%; NPV=720/760=94.7%. Compare the result at lower prevalence using the internal data laboratory.",
    "labels": [
      "True positive",
      "False positive",
      "False negative",
      "True negative"
    ],
    "question": "What is the PPV in the fictional cohort?",
    "options": [
      "80%",
      "90%",
      "20%",
      "66.7%"
    ],
    "answer": 3,
    "answerExplanation": "PPV uses all positive results as denominator: 160/(160+80).",
    "sourceLabel": "CDC Field Epidemiology Manual, Optimizing Epidemiology–Laboratory Collaborations (2024).",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/epi-lab-collaboration.html",
    "activity": "/simulations/microbiology/diagnostic-values",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m6",
    "id": "mbbs-core-y2-m6-s3",
    "name": "Histopathology interpretation",
    "objective": "Describe histopathology interpretation and the distinction between pattern and diagnosis.",
    "foundations": "Histopathology examines tissue architecture and cellular morphology. Hematoxylin and eosin staining provides contrast between many nuclear and cytoplasmic or extracellular components. Section thickness, orientation, fixation and staining influence appearance. A typical assessment considers tissue identity, architecture, cellular arrangement, nuclei, matrix and inflammatory or vascular changes. An image represents a selected region and time, not the entire organ.",
    "mechanism": "Injury patterns include cellular swelling, nuclear changes, loss of architecture, inflammatory infiltrates and repair-associated matrix changes. Neoplasia may show altered differentiation, atypia or invasion, but individual features require contextual interpretation. Immunohistochemical or other tests can add information about selected molecular properties; they do not automatically resolve all diagnostic uncertainty. Sampling and artifacts can mimic or obscure changes. Actual reporting requires qualified pathology assessment.",
    "application": "Compare a fictional normal epithelial schematic with one showing disrupted architecture and recruited cells. Describe the differences without assigning a diagnosis. Identify why a single field of view might not represent the entire lesion.",
    "labels": [
      "Tissue architecture",
      "Cell morphology",
      "Staining and artifacts",
      "Pattern interpretation"
    ],
    "question": "Does nuclear atypia in one image prove a specific malignant diagnosis?",
    "options": [
      "No",
      "Yes, always",
      "Only if the image is magnified",
      "It proves metastatic stage"
    ],
    "answer": 0,
    "answerExplanation": "Atypia is a feature that must be interpreted with architecture, sampling and other evidence.",
    "sourceLabel": "StatPearls, Histology, Cell Death, NCBI Bookshelf NBK526045; Acute Inflammatory Response NBK556083.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK526045/",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m6",
    "id": "mbbs-core-y2-m6-s4",
    "name": "Medical law and forensic principles",
    "objective": "Explain the distinction between objective medical documentation, expert interpretation and legal responsibility.",
    "foundations": "Medical documentation can be relevant to clinical continuity and legal proceedings. A record should distinguish observations, patient-reported information, timing, measurement and interpretation. Forensic medicine applies appropriate medical expertise to legally relevant questions, but an educational learner should not independently certify cause, responsibility or legal conclusions. Professional roles, reporting obligations and confidentiality exceptions vary by jurisdiction.",
    "mechanism": "Traceability matters when information or material is used for formal evaluation: record provenance, authorized handling and uncertainty according to applicable procedures. A clinical finding may have multiple explanations, and absence of a finding does not necessarily exclude an event. Consent and privacy remain important; access and disclosure must follow applicable legal grounds and professional policy. This lesson does not assert Bhutan-specific law or replace authorized forensic training.",
    "application": "In a fictional report, a measurement is accompanied by a claim about how an injury happened. Separate the measurement from the causal claim and identify why expert interpretation and independent corroboration may be needed. Do not use real patient records.",
    "labels": [
      "Reported history",
      "Observed findings",
      "Traceable records",
      "Qualified interpretation"
    ],
    "question": "Does a medical observation automatically establish legal responsibility?",
    "options": [
      "Yes, always",
      "No",
      "Only if a student records it",
      "Every injury has one legally certain cause"
    ],
    "answer": 1,
    "answerExplanation": "Legal conclusions require applicable processes and evidence beyond an isolated observation.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide (2011), professional responsibility; specific Bhutan medico-legal rules not verified.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/academic-standards",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m6",
    "id": "mbbs-core-y2-m6-s5",
    "name": "Research integrity",
    "objective": "Distinguish research misconduct from error and explain transparent correction.",
    "foundations": "Research integrity requires honest design, observation, analysis and reporting. Fabrication is invention of data or results; falsification involves misrepresentation through manipulation or omission; plagiarism presents another person's work without appropriate attribution. These distinctions are reflected in established research-integrity frameworks. Honest mistakes and scientific disagreement are not automatically misconduct, though errors still need correction.",
    "mechanism": "Reliable research records document methods, data provenance, transformations and analysis choices. Prespecified outcomes and transparent deviations can reduce selective reporting. Author contributions, conflicts of interest and data access should be disclosed according to applicable standards. Research with human participants requires appropriate ethical oversight, consent and privacy safeguards. Jurisdiction-specific definitions and institutional procedures differ; this lesson is not a misconduct determination.",
    "application": "In a fictional project, a measurement is missing. One learner reports it as missing; another invents a plausible value and presents it as measured. Explain why these actions differ, and outline a transparent correction if an honest data entry error is discovered.",
    "labels": [
      "Data provenance",
      "Honest analysis",
      "Attribution",
      "Correction and accountability"
    ],
    "question": "What is inventing an observation and presenting it as measured data?",
    "options": [
      "Ordinary sampling variability",
      "Transparent correction",
      "Fabrication",
      "Peer review"
    ],
    "answer": 2,
    "answerExplanation": "Fabrication involves making up data or results, not reporting genuine uncertainty.",
    "sourceLabel": "U.S. Office of Research Integrity, Definition of Research Misconduct; WMA Declaration of Helsinki, 2024 revision. Jurisdiction-specific rules differ.",
    "reference": "https://ori.hhs.gov/definition-research-misconduct",
    "activity": "/subjects/mbbs#year-5",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "population-health",
    "id": "mbbs-core-y5-m1-s1",
    "name": "Incidence and prevalence",
    "objective": "Calculate incidence proportion, incidence rate and point prevalence with defined denominators.",
    "foundations": "Point prevalence is existing cases divided by the population at a specified time. Incidence proportion is new cases divided by the initially at-risk population over a defined period, under appropriate follow-up assumptions. Incidence rate uses person-time at risk. These quantities answer different questions: prevalence describes burden, while incidence concerns occurrence. A count of new cases alone lacks a denominator and cannot establish comparable risk.",
    "mechanism": "Disease duration, recovery, death and migration influence prevalence as well as new occurrence. Person-time can accommodate differing observation durations, though interpretation depends on how at-risk time and case definitions are determined. Comparisons require consistent denominators, periods and ascertainment. A higher prevalence need not indicate greater incidence if average duration differs. Estimates are affected by missing observations and measurement quality.",
    "application": "In a fictional population of 2,000, 100 existing cases give prevalence 5%. Of 1,900 initially unaffected, 38 develop the condition during follow-up, giving incidence proportion 2% assuming complete follow-up. If 1,800 person-years are observed, incidence rate is about 21.1 per 1,000 person-years.",
    "labels": [
      "Existing cases",
      "Population denominator",
      "New events",
      "Time at risk"
    ],
    "question": "What is the incidence proportion in this example?",
    "options": [
      "5%",
      "1.9% using the entire population",
      "21.1%",
      "2%"
    ],
    "answer": 3,
    "answerExplanation": "38/1,900 = 0.02; the initially affected group is excluded.",
    "sourceLabel": "CDC Field Epidemiology Manual, Describing Epidemiologic Data (2024) and Analyzing and Interpreting Data (2025).",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m2",
    "id": "mbbs-core-y5-m2-s1",
    "name": "Risk measures",
    "objective": "Compare absolute risk, risk ratios and odds with clear direction of comparison.",
    "foundations": "Risk is a probability over a defined period. A risk difference subtracts one risk from another, using a specified direction. A risk ratio divides comparison risk by reference risk if the reference is nonzero. Odds equal risk divided by one minus risk, and odds ratios compare odds rather than probabilities. These measures may differ substantially when events are common.",
    "mechanism": "For risks 20% and 10%, the comparison/reference risk ratio is 0.5 and the reference-minus-comparison difference is 10 percentage points. Odds are 0.2/0.8=0.25 and 0.1/0.9≈0.111; comparison/reference odds ratio is about 0.444. The reciprocal of an absolute causal risk reduction can express a number needed to treat under suitable assumptions, but an observational difference alone does not establish a treatment effect.",
    "application": "Compare a second synthetic pair with reference risk 2% and comparison risk 1%. The ratio is again 0.5 but the absolute difference is 1 percentage point. Explain why both relative and absolute measures are needed, and why neither proves causation.",
    "labels": [
      "Reference risk",
      "Comparison risk",
      "Risk difference",
      "Risk ratio"
    ],
    "question": "If risks are 2% and 1%, what is the absolute reduction?",
    "options": [
      "1 percentage point",
      "50 percentage points",
      "0.5 percentage points",
      "2 percentage points"
    ],
    "answer": 0,
    "answerExplanation": "Subtracting 1% from 2% gives 1 percentage point.",
    "sourceLabel": "CDC Field Epidemiology Manual, Describing Epidemiologic Data (2024) and Analyzing and Interpreting Data (2025).",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m2",
    "id": "mbbs-core-y5-m2-s3",
    "name": "Diagnostic accuracy",
    "objective": "Assess diagnostic accuracy beyond a single test statistic.",
    "foundations": "Diagnostic accuracy describes how a test classifies a target condition relative to an appropriate reference. A threshold determines which continuous results are designated positive or negative. Changing the threshold can alter sensitivity and specificity. A receiver operating characteristic curve displays sensitivity against false-positive rate across thresholds; area under the curve summarizes discrimination under the studied conditions but does not establish clinical usefulness.",
    "mechanism": "Predictive values depend on prior probability. Accuracy estimates can change with disease severity, sample selection, reference definition and measurement quality. Verification bias occurs when reference assessment depends on the test result. A highly discriminating test can still have limited utility if follow-up is unavailable, consequences of false results are substantial or the intended population differs from the research sample. Clinical implementation requires more than a single accuracy measure.",
    "application": "Compare two fictional settings with the same test characteristics but different prevalence. Use the diagnostic data lab to inspect expected true and false positives. Explain why an accuracy estimate from a referral population may not transfer directly to screening.",
    "labels": [
      "Threshold",
      "Sensitivity and specificity",
      "Predictive values",
      "Applicability"
    ],
    "question": "Does a high area under an ROC curve guarantee benefit from a screening programme?",
    "options": [
      "Yes, always",
      "No",
      "Only if prevalence is low",
      "It eliminates all false results"
    ],
    "answer": 1,
    "answerExplanation": "Discrimination does not establish downstream outcomes, feasibility or clinical utility.",
    "sourceLabel": "CDC Field Epidemiology Manual, Optimizing Epidemiology–Laboratory Collaborations (2024).",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/epi-lab-collaboration.html",
    "activity": "/simulations/microbiology/diagnostic-values",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-transition",
    "id": "mbbs-core-y6-m1-s3",
    "name": "Prioritization and escalation",
    "objective": "Prioritize information and escalate uncertainty appropriately in fictional scenarios.",
    "foundations": "Prioritization in clinical learning distinguishes new or worsening concerns, time-sensitive information, unresolved discrepancies and routine background. A learner must recognize that a simulated score or isolated measurement cannot establish real clinical safety. Escalation communicates concern to an appropriately qualified person using the approved local process; the learner's scope, setting and urgency matter.",
    "mechanism": "Changes from a person's baseline, multiple conflicting findings and incomplete records can all require reassessment. Clear communication includes what was observed, when, relevant context, uncertainty and the requested review. Confirmation of receipt helps reduce ambiguity about responsibility. Escalation is not the same as independently selecting management. Real emergencies require immediate appropriate professional response.",
    "application": "In a fictional handover, an observation changes substantially while another remains unchanged. Explain why one stable value does not erase the concerning trend. State the uncertainty and request authorized assessment rather than declaring the person stable.",
    "labels": [
      "Observation",
      "Concern and uncertainty",
      "Escalation",
      "Confirmation"
    ],
    "question": "What should be communicated when a new concerning trend is unexplained?",
    "options": [
      "A diagnosis invented to speed communication",
      "Only the stable value",
      "The finding, its timing, uncertainty and need for qualified review",
      "Nothing until every cause is known"
    ],
    "answer": 2,
    "answerExplanation": "A clear account of uncertainty and change supports qualified assessment.",
    "sourceLabel": "WHO Medication Without Harm: Policy Brief (2024), ISBN 9789240062764; WHO Patient Safety Curriculum Guide (2011).",
    "reference": "https://www.who.int/publications-detail-redirect/9789240062764",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m3",
    "id": "mbbs-core-y6-m3-s3",
    "name": "Human factors",
    "objective": "Explain human factors and system design in patient safety.",
    "foundations": "Human factors examines interactions among people, tasks, tools, environments and organizations. Cognitive workload, interruptions, interface design, fatigue, communication and role ambiguity influence performance. A system may rely on memory or repeated manual transcription in ways that increase opportunities for error. Safety improvement examines these conditions rather than assuming every error reflects a lack of motivation or knowledge.",
    "mechanism": "A hazard is a potential source of harm; risk depends on likelihood and consequences within a context. Defenses can prevent an error, detect it or reduce its effect. Multiple defenses may fail together if they rely on the same information source or assumptions. Near misses provide opportunities to learn. A proposed change should be assessed for unintended consequences and measured rather than assumed effective.",
    "application": "In a fictional interface, two similarly named record fields are repeatedly confused. Identify how clearer field labels, better workflow and independent verification could address different failure modes. Consider how to evaluate improvement using synthetic data.",
    "labels": [
      "Task and environment",
      "Potential error",
      "Defenses",
      "Learning and improvement"
    ],
    "question": "Why examine the system after a near miss?",
    "options": [
      "It proves every worker acted negligently",
      "It establishes zero future risk",
      "It removes the need for evidence",
      "It can reveal vulnerabilities before harm occurs"
    ],
    "answer": 3,
    "answerExplanation": "Near misses expose conditions that could contribute to future incidents.",
    "sourceLabel": "WHO Medication Without Harm: Policy Brief (2024), ISBN 9789240062764; WHO Patient Safety Curriculum Guide (2011).",
    "reference": "https://www.who.int/publications-detail-redirect/9789240062764",
    "activity": "/cases",
    "diagramKind": "comparison"
  }
];
