import type {Subject,Topic,TopicId,SubjectId,Entry,QuizQuestion} from "@/lib/content-types";
import {MBBS_CHAPTERS} from "@/lib/content/mbbs-chapters";
import {MBBS_YEAR_ONE} from "@/lib/content/mbbs-year-one";
import {MBBS_LATER_YEARS} from "@/lib/content/mbbs-later-years";
import {MBBS_DEPTH_CHAPTERS} from "@/lib/content/mbbs-depth";
import {MBBS_CORE_EXPANSION} from "@/lib/content/mbbs-core-expansion";
import {MBBS_CLINICAL_FOUNDATIONS} from "@/lib/content/mbbs-clinical-foundations";
import {MBBS_SPECIALTIES} from "@/lib/content/mbbs-specialties";
export interface DetailedChapter {subject:SubjectId;topic:TopicId;id:string;name:string;objective:string;foundations:string;mechanism:string;application:string;labels:string[];question:string;options:string[];answer:number;reference:string;activity:string;sourceLabel?:string;answerExplanation?:string;diagramKind?:"flow"|"comparison"|"cycle"}
export const CHAPTERS:DetailedChapter[]=[
...MBBS_CHAPTERS,
...MBBS_YEAR_ONE,
...MBBS_LATER_YEARS,
...MBBS_DEPTH_CHAPTERS,
...MBBS_CORE_EXPANSION,
...MBBS_CLINICAL_FOUNDATIONS,
...MBBS_SPECIALTIES,
{"subject":"biotechnology","topic":"bioinstrumentation","id":"instrument-signal-chain","name":"Measurement systems and signal transduction","objective":"Explain how a physical or biochemical quantity becomes a recorded measurement.","foundations":"A biological instrument couples a sensing element to a transducer and a signal-processing system. The measurand is the quantity intended to be measured. Sensitivity describes how the output changes with input; selectivity describes how well the method distinguishes the intended contribution from other contributions. Neither term by itself establishes accuracy.","mechanism":"A transducer converts a physical or chemical change into a measurable signal, which may be conditioned, amplified or digitized before interpretation. Noise contributes random variation, while offset and drift may introduce systematic variation. Calibration relates the measured response to reference quantities within a defined range. A display with many decimal places does not establish equivalent measurement accuracy.","application":"In a synthetic sensor model, compare input-dependent response with background and identify which assumptions are needed to infer the input. Instrument specifications and actual experimental performance are different.","labels":["Measurand","Sensor and transducer","Signal conditioning","Digitization","Interpretation"],"question":"What does calibration establish?","options":["A relationship between reference quantities and instrument response","That every result is accurate","That the sample is pure","That an instrument has no noise"],"answer":0,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK53196/","activity":"/simulations/biotechnology/signal-calibration"},
{"subject":"biotechnology","topic":"bioinstrumentation","id":"spectrophotometry","name":"UV-visible spectrophotometry and absorbance","objective":"Interpret absorbance, transmittance and the limitations of optical measurements.","foundations":"A spectrophotometer measures optical power transmitted through a sample relative to a reference. Absorbance is defined as A = −log₁₀(T), where T is the transmitted fraction. Absorbance is dimensionless. For a homogeneous, non-scattering medium within the assumptions of the Beer–Lambert law, A = εlc, where ε is the molar absorption coefficient, l is the optical path length and c is concentration.","mechanism":"For an ideal absorbing species at a fixed wavelength, path length and absorption coefficient, doubling concentration doubles absorbance, but does not halve transmitted light. For example, A = 1 corresponds to T = 0.1, while A = 2 corresponds to T = 0.01. Stray light, scattering, chemical equilibria and instrumental limits can cause departures from the ideal relation.","application":"Compare hypothetical absorbance values with transmitted fractions and explain why a calibration range matters. This is an optical teaching model, not a protocol for measuring a biological sample.","labels":["Incident light","Sample absorption","Transmitted light","Optical detector","Calculated absorbance"],"question":"What fraction of incident light is transmitted when ideal absorbance equals 1?","options":["1%","10%","50%","90%"],"answer":1,"reference":"https://goldbook.iupac.org/terms/view/B00626","activity":"/simulations/biotechnology/signal-calibration"},
{"subject":"biotechnology","topic":"bioinstrumentation","id":"fluorescence-instruments","name":"Fluorescence, microscopy and optical interference","objective":"Distinguish fluorescence detection from absorption and explain measurement artifacts.","foundations":"Fluorescence occurs when an excited fluorophore emits light as it returns toward a lower energy state. Optical instruments distinguish excitation from emission through filters or wavelength-selective optics. Microscopes additionally relate optical signal to spatial position; image intensity alone does not establish the identity or abundance of a molecular species.","mechanism":"Detected fluorescence depends on excitation, fluorophore abundance, quantum yield, collection efficiency and other factors. Autofluorescence, quenching, photobleaching and overlapping spectra can change intensity without changing the intended biological quantity. Spatial resolution and magnification are distinct: magnifying a blurred image does not recover lost detail.","application":"When interpreting fictional fluorescent images, consider background, detector saturation, spectral overlap and appropriate independent evidence before attributing a signal change to biology.","labels":["Excitation light","Fluorophore","Emitted photons","Optical filtering","Detected signal"],"question":"Can fluorescence change without a change in the quantity of the intended analyte?","options":["No, fluorescence always measures concentration directly","No, background is always zero","Yes, because optical interference and other factors affect the signal","Only if the microscope magnification changes"],"answer":2,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK343429/","activity":"/histology"},
{"subject":"biotechnology","topic":"biotech-molecular-mechanisms","id":"molecular-recognition","name":"Protein structure and molecular recognition","objective":"Distinguish binding affinity, occupancy, selectivity and functional response.","foundations":"A ligand interacts with a molecular target through physical complementarity and noncovalent interactions, including electrostatic interactions, hydrogen bonding, dispersion forces and hydrophobic effects. Binding can shift an ensemble of protein conformations. A dissociation constant Kd describes equilibrium affinity under a defined binding model and conditions.","mechanism":"For independent equivalent binding sites at equilibrium, with free ligand concentration L, fractional occupancy is L/(L + Kd). At L = Kd, half the sites are occupied. Occupancy is not necessarily proportional to biological response because a receptor may have signal amplification, feedback, or multiple functional states. A structural prediction is a hypothesis about interaction geometry, not experimental evidence of binding.","application":"Use the MedRig receptor model to compare affinity and fractional occupancy. Interpret differences in binding separately from downstream effect, selectivity, safety and efficacy.","labels":["Free ligand and target","Reversible interaction","Equilibrium occupancy","Conformational response"],"question":"When free ligand concentration equals Kd in a one-site equilibrium model, what is occupancy?","options":["0%","100%","It is necessarily equal to clinical efficacy","50%"],"answer":3,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK53196/","activity":"/simulations/pharmacology/pharmacology-dynamics-lesson"},
{"subject":"biotechnology","topic":"biotech-molecular-mechanisms","id":"cell-signaling-mechanisms","name":"Receptor signaling and molecular switches","objective":"Trace a signal from receptor activation to intracellular responses and explain feedback.","foundations":"Extracellular signals may activate ion channels, G-protein-coupled receptors or enzyme-linked receptors. Intracellular signaling proteins relay and transform signals through changes such as nucleotide binding, phosphorylation or localization. Many responses emerge from interacting pathways rather than a simple linear chain.","mechanism":"In a generic kinase cascade, receptor activation changes the activity of downstream proteins, which can regulate metabolism, cytoskeletal behavior or transcription. Phosphatases and other regulatory processes can terminate or modify signaling. Amplification, feedback and pathway crosstalk make the timing and magnitude of a response dependent on cellular context.","application":"Construct a conceptual signal map that distinguishes the receptor, intermediate molecular switches and downstream readout. A change in one readout does not uniquely identify the affected molecular step.","labels":["Signal","Receptor","Intracellular switches","Cellular response","Feedback"],"question":"Why can identical receptor occupancy produce different cellular responses?","options":["Downstream signaling and cellular context can differ","All receptors always produce identical outputs","Occupancy determines the exact clinical outcome","Intracellular pathways never interact"],"answer":0,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK26813/","activity":"/subjects/pharmacology#entry-pharmacology-dynamics-lesson"},
{"subject":"biotechnology","topic":"biotech-molecular-mechanisms","id":"gene-expression-regulation","name":"Gene regulation and molecular response","objective":"Explain how signaling changes gene expression and distinguish RNA from protein measurements.","foundations":"Gene expression depends on DNA accessibility, transcriptional regulators, RNA processing and stability, translation and protein turnover. A regulatory signal may change the amount or activity of a transcription factor, yet the final functional effect also depends on other cellular processes.","mechanism":"Transcription alters the production of RNA; RNA degradation changes its abundance even when transcription is unchanged. Translation and degradation independently influence protein abundance. Consequently a change in messenger RNA does not necessarily predict an equal change in protein concentration or activity. Feedback can link protein function to transcription and alter the response over time.","application":"Compare the stages of gene expression in MedRig and explain why RNA-level and protein-level evidence should be distinguished.","labels":["Regulatory signal","Transcription","RNA processing and turnover","Translation","Protein activity and turnover"],"question":"Does a twofold increase in messenger RNA prove a twofold increase in active protein?","options":["Yes, always","No; translation, turnover and activity may differ","Yes, if the DNA sequence is unchanged","Only the RNA measurement is relevant"],"answer":1,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK21054/","activity":"/subjects/genetics#entry-transcription-translation"},
{"subject":"biotechnology","topic":"drug-discovery","id":"target-evidence","name":"Drug discovery: therapeutic hypotheses and target validation","objective":"Evaluate whether biological evidence supports a proposed therapeutic target.","foundations":"Drug discovery begins with a question about unmet therapeutic needs and the biological processes associated with them. Target-based discovery examines a proposed molecular target; phenotypic discovery starts with an observable biological change, sometimes before its molecular basis is understood. An association with disease does not establish that changing the associated molecule will produce benefit.","mechanism":"Evidence for a therapeutic hypothesis can include convergent genetic, biochemical and biological findings, interpreted in the context of model limitations. Target engagement means evidence that a candidate interacts with its proposed target in a relevant context. A downstream change is not automatically direct evidence of engagement. Multiple independent forms of evidence can help distinguish target-related effects from alternative explanations.","application":"Evaluate a fictional target hypothesis by separating association, interaction, functional change and potential patient benefit. No experimental drug design or clinical recommendation is implied.","labels":["Disease biology","Therapeutic hypothesis","Target evidence","Functional evidence","Reassessment"],"question":"Does association of a protein with disease establish it as an effective drug target?","options":["Yes, for every associated protein","Yes, if the protein has a known structure","No; causal and functional evidence is needed","Yes, if it can bind a molecule"],"answer":2,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK92015/","activity":"/subjects/biotechnology#entry-molecular-recognition"},
{"subject":"biotechnology","topic":"drug-discovery","id":"screening-evidence","name":"Screening, assay quality and orthogonal evidence","objective":"Distinguish a screening signal from a confirmed biological effect.","foundations":"A screen compares observed responses against a defined expectation to identify candidates for further investigation. A hit is a preliminary observation, not a proven therapeutic agent. The readout may reflect the desired biology, an unrelated cellular process or an instrument or detection artifact.","mechanism":"An apparent signal can arise from optical interference, nonspecific interactions or effects on a reporter rather than the intended process. Orthogonal evidence uses a different measurement principle to reduce reliance on one source of error. Independent evidence of interaction and function is more informative than repeated measurement of the same artifact.","application":"Review fictional assay results and distinguish a detection artifact from evidence that warrants further investigation. MedRig does not provide operational screening protocols.","labels":["Initial signal","Alternative explanations","Independent measurement","Biological interpretation"],"question":"Why is an orthogonal measurement useful?","options":["It guarantees clinical benefit","It makes experimental uncertainty disappear","It replaces all biological interpretation","It can reduce dependence on artifacts of one detection principle"],"answer":3,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK343429/","activity":"/simulations/biotechnology/signal-calibration"},
{"subject":"biotechnology","topic":"drug-discovery","id":"lead-characterization","name":"Hit-to-lead reasoning and candidate characterization","objective":"Explain why a promising molecular interaction is only one element of candidate evaluation.","foundations":"Early discovery evaluates multiple properties of a candidate, including the biological relevance of its activity, selectivity, physical properties, and evidence about exposure and safety. Structure–activity relationships describe associations between chemical structure and observed activity; such associations require careful interpretation of the measurement and biological context.","mechanism":"Affinity is an equilibrium binding property; potency is the concentration associated with a defined effect in a specified system. Efficacy describes the magnitude of effect attainable in that system. These properties can differ because exposure, signaling and biological context differ. Improvement in one property does not establish improvement in the others.","application":"Compare fictional candidate profiles by identifying evidence gaps rather than selecting or optimizing a real molecule. An in-vitro result is not proof of therapeutic benefit.","labels":["Preliminary hit","Characterization","Independent evidence","Exposure and safety context","Candidate decision"],"question":"Which statement is true about a candidate with high binding affinity?","options":["It may still lack suitable functional effects, exposure or safety","It is automatically an approved drug","It necessarily has the greatest efficacy","It needs no further characterization"],"answer":0,"reference":"https://www.ncbi.nlm.nih.gov/books/NBK92015/","activity":"/subjects/pharmacology#entry-affinity-efficacy"},
{"subject":"biotechnology","topic":"translational-drug-development","id":"drug-development-evidence","name":"From discovery to clinical evidence","objective":"Distinguish discovery, nonclinical research, clinical investigation, regulatory review and post-market monitoring.","foundations":"A candidate discovered through biological research is not yet a medicine. Further investigations characterize its effects and risks, and clinical research evaluates specified questions in people under ethical and regulatory oversight. The process is iterative and many candidates do not progress.","mechanism":"Clinical study phases have different typical objectives, including early safety and tolerability, preliminary efficacy and broader evaluation of benefit and risk. The appropriate design depends on the product, indication and regulatory setting; phases do not always proceed in a rigid sequence. A regulatory decision evaluates submitted evidence for a specific use and does not eliminate uncertainty. Post-market monitoring can identify risks not fully characterized before approval.","application":"Interpret a fictional development timeline and identify the evidence needed at each decision point. Do not infer safety or efficacy from a discovery-stage observation.","labels":["Discovery","Nonclinical evidence","Clinical research","Regulatory review","Post-market monitoring"],"question":"Why is a discovery-stage hit insufficient to demonstrate clinical benefit?","options":["Because all hits are already approved","Its effects and risks in the intended patient population remain unestablished","Because clinical studies only measure binding","Because regulatory review is optional everywhere"],"answer":1,"reference":"https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process","activity":"/subjects/mbbs#entry-clinical-evidence"},
{"subject":"biotechnology","topic":"translational-drug-development","id":"biomarker-interpretation","name":"Biomarkers, translational models and uncertainty","objective":"Distinguish a biological measurement from evidence of meaningful clinical benefit.","foundations":"A biomarker is a measured characteristic that can indicate a biological process or response. Its usefulness depends on the specific question and context of use. A model may reproduce a selected aspect of biology without representing the whole patient population or disease.","mechanism":"A biomarker change can provide evidence about a pathway or response, yet it is not necessarily a validated surrogate for an outcome that matters to patients. Differences between model systems and human populations, measurement variability, confounding and study design all affect interpretation. Evidence from distinct stages of research must be interpreted together.","application":"Critically compare fictional biomarker and outcome data. Identify what evidence is missing before claiming a treatment benefit.","labels":["Biological hypothesis","Model measurement","Biomarker response","Clinical outcome","Evidence evaluation"],"question":"Does a change in a biomarker always prove clinical benefit?","options":["Yes, regardless of context","Yes, if the change is statistically significant","No; its relationship to meaningful outcomes must be established","Yes, if the marker is measured electronically"],"answer":2,"reference":"https://www.fda.gov/drugs/biomarker-qualification-program/biomarker-qualification-program-educational-module-series-module-2-how-biomarkers-can-improve-drug","activity":"/simulations/mbbs/risk-comparison"},

{"subject":"mbbs","topic":"medical-foundations","id":"medical-homeostasis","name":"Homeostasis and the organization of human function","objective":"Explain negative feedback and connect molecular processes to organ-system function.","foundations":"Human physiology emerges from the interactions of molecules, cells, tissues and organs. Homeostasis describes the regulation of internal conditions within ranges compatible with function, rather than maintenance of a single unchanging value. A regulated variable is sensed, integrated with signals and adjusted through effectors.","mechanism":"Negative feedback reduces a disturbance in a controlled variable. For example, increased plasma osmolality stimulates hypothalamic pathways that promote vasopressin release and thirst; changes in renal water handling and intake influence osmolality. Feedback systems interact with one another, and set points, response strength and delays can change with physiological state.","application":"Use the MedRig anatomy and physiology lessons to trace structure, function and regulation. A teaching feedback model is not a diagnosis or treatment algorithm.","labels":["Disturbance","Sensor","Integrating center","Effector","Feedback"],"question":"What characterizes negative feedback?","options":["It opposes a disturbance","It always amplifies a disturbance","It requires no sensing","It prevents every physiological change"],"answer":0,"reference":"OpenStax Anatomy and Physiology 2e, chapter 1, Homeostasis","activity":"/subjects/anatomy#topic-endocrine"},
{"subject":"mbbs","topic":"clinical-transition","id":"clinical-handover-safety","name":"Clinical handover, uncertainty and patient safety","objective":"Construct a structured handover of a fictional case and distinguish observations from interpretation.","foundations":"Safe transitions of care depend on communicating the patient's situation, relevant background, assessment and unresolved concerns. Structured communication can reduce omissions, but it does not substitute for clinical judgment, direct verification or supervised practice. Documentation should be clear, accurate and timely.","mechanism":"In a fictional case, a student observes a change in vital signs and an incomplete record. An effective handover distinguishes measured observations from hypotheses, states uncertainty, identifies the responsible team and communicates the need for further assessment through local procedures. Checking understanding and closed-loop communication can clarify responsibilities.","application":"This is a preparation lesson for supervised clinical practice, not an internship, professional qualification, independent patient assessment or treatment recommendation.","labels":["Situation","Background","Assessment and uncertainty","Communication and follow-up"],"question":"Which is the safest way to communicate an uncertain finding in a fictional handover?","options":["Present a hypothesis as a confirmed diagnosis","State the observation, uncertainty and need for review","Omit the finding until certainty is possible","Assume the next team has already seen it"],"answer":1,"reference":"WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), topic 4, Being an effective team player","activity":"/cases"},
{"subject":"anatomy","topic":"integrated-physiology","id":"integrated-homeostasis","name":"Integrated cardiovascular, respiratory and renal regulation","objective":"Explain how multiple organ systems jointly maintain perfusion, gas exchange and fluid balance.","foundations":"Cardiovascular transport links tissue metabolism to pulmonary gas exchange and renal regulation. Cardiac output and vascular resistance influence arterial pressure, while local vascular regulation helps match perfusion to tissue demands. Pulmonary ventilation and perfusion together determine effective gas exchange.","mechanism":"The kidneys alter water and electrolyte excretion over time, influencing extracellular fluid volume. Baroreceptor responses act more rapidly on autonomic regulation of heart and vessels. Respiratory and renal processes contribute to acid-base balance on different time scales. Integrated models must specify their assumptions because variables such as pressure, volume, oxygen content and flow are related but not interchangeable.","application":"Compare the cardiac cycle, gas exchange and renal physiology models within MedRig. Their simplified readouts are educational and cannot establish an individual diagnosis.","labels":["Ventilation and gas exchange","Blood transport","Tissue metabolism","Renal and autonomic regulation"],"question":"Which system contributes to longer-term regulation of extracellular fluid volume?","options":["The renal system","The lens alone","The epidermis alone","The auditory ossicles"],"answer":0,"reference":"OpenStax Anatomy and Physiology 2e, chapters 19, 20, 22, 25 and 26","activity":"/physiology"},
{"subject":"biochemistry","topic":"clinical-biochemistry","id":"biochemical-test-interpretation","name":"Biochemical measurements and metabolic interpretation","objective":"Distinguish a measured biochemical concentration from a metabolic flux and interpret limitations.","foundations":"Clinical biochemistry measures constituents of biological samples to support understanding of physiological and pathological processes. A concentration reflects the amount of a substance per volume at a sampling time. It does not directly specify the rate at which the substance is produced, consumed or transported.","mechanism":"In a simplified steady-state compartment, production and removal rates are equal even when turnover is rapid. Concentration can change with altered production, clearance, distribution volume or sampling conditions. Enzyme activity assays and concentrations describe different quantities. Reference intervals and decision limits have distinct purposes and may depend on assay, population and clinical setting.","application":"Use synthetic examples and compare the effects of production and removal rather than assigning a diagnosis from one numerical value. Actual interpretation requires validated methods and clinical context.","labels":["Biochemical production","Distribution","Removal","Measured concentration"],"question":"Does a constant concentration necessarily imply zero metabolic turnover?","options":["Yes","No","Only in blood","Only for enzymes"],"answer":1,"reference":"NCBI Bookshelf, Clinical Methods: The History, Physical, and Laboratory Examinations, 3rd edition (1990), laboratory testing principles","activity":"/subjects/biochemistry#entry-enzyme-kinetics"},

  {
    "subject": "anatomy",
    "topic": "cardiovascular",
    "id": "cardiac-conduction",
    "name": "Cardiac electrical conduction",
    "objective": "Trace the excitation pathway and distinguish pacemaker from ventricular electrical activity.",
    "foundations": "The sinoatrial node normally initiates excitation. Atrial depolarization spreads through myocardium to the atrioventricular node, where conduction slows. The His bundle, bundle branches and Purkinje network distribute excitation through the ventricles. This coordination allows ventricular filling before systole.",
    "mechanism": "Pacemaker cells depolarize spontaneously through changing ionic conductances; ventricular myocytes instead have a relatively stable resting potential and a prolonged calcium-associated plateau. Refractoriness limits summation of contractions. The surface ECG records summed electrical activity rather than muscle force.",
    "application": "A conduction disturbance may alter activation timing; an ECG is interpreted with clinical context, not from one waveform alone.",
    "labels": [
      "SA node",
      "Atrial myocardium",
      "AV node",
      "His–Purkinje system",
      "Ventricular myocardium"
    ],
    "question": "Where does physiological conduction delay mainly occur?",
    "options": [
      "AV node",
      "SA node",
      "Purkinje network",
      "Ventricular free wall"
    ],
    "answer": 0,
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/physiology/cardiac-cycle"
  },
  {
    "subject": "anatomy",
    "topic": "urinary",
    "id": "renal-filtration",
    "name": "Glomerular filtration and tubular handling",
    "objective": "Explain how filtration, reabsorption and secretion determine urinary excretion.",
    "foundations": "The renal corpuscle filters plasma through fenestrated endothelium, glomerular basement membrane and podocyte slit diaphragms. Water and small solutes enter Bowman space; most circulating cells and large proteins remain in blood. Filtration depends on hydrostatic and oncotic forces and filtration surface properties.",
    "mechanism": "The proximal tubule recovers much filtered water and solute; the loop of Henle contributes to medullary gradients. Distal segments adjust electrolyte and acid-base balance. Collecting ducts vary water permeability in response to vasopressin. Excretion equals filtration minus reabsorption plus secretion for a substance.",
    "application": "Albumin in urine can reflect barrier or tubular abnormalities; filtration estimates must be interpreted in context.",
    "labels": [
      "Glomerulus",
      "Bowman space",
      "Proximal tubule",
      "Loop of Henle",
      "Distal tubule and collecting duct"
    ],
    "question": "Which process returns filtered solute to the circulation?",
    "options": [
      "Secretion",
      "Reabsorption",
      "Filtration",
      "Excretion"
    ],
    "answer": 1,
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/physiology/nephron-function"
  },
  {
    "subject": "anatomy",
    "topic": "nervous",
    "id": "neuronal-excitability",
    "name": "Neuronal membrane potential and synapses",
    "objective": "Relate ion gradients, channel conductance and synaptic transmission to neuronal signaling.",
    "foundations": "The resting potential reflects unequal ion concentrations and selective membrane permeability, particularly potassium permeability in many neurons. The sodium–potassium ATPase maintains gradients over time; it does not directly generate each rapid action potential.",
    "mechanism": "In a typical axon, voltage-gated sodium channels support rapid depolarization and potassium conductance supports repolarization. Myelination increases conduction efficiency through saltatory propagation between nodes. At chemical synapses, calcium entry triggers transmitter release; receptor properties determine postsynaptic responses.",
    "application": "Excitability is a membrane property; not every depolarization reaches threshold. Different cell types have different action-potential mechanisms.",
    "labels": [
      "Resting potential",
      "Threshold",
      "Depolarization",
      "Repolarization",
      "Synaptic transmission"
    ],
    "question": "Which ion influx typically triggers chemical transmitter release?",
    "options": [
      "Chloride",
      "Potassium",
      "Calcium",
      "Phosphate"
    ],
    "answer": 2,
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/anatomy#topic-nervous"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "cell-injury",
    "name": "Cell adaptation, injury and cell death",
    "objective": "Distinguish adaptation, reversible injury, apoptosis and necrosis.",
    "foundations": "Cells adapt to sustained stress through changes such as hypertrophy, hyperplasia or atrophy. When stress exceeds adaptive capacity, ATP depletion, ionic imbalance, oxidative stress and membrane injury may impair function. Early cellular swelling may be reversible if the cause is removed.",
    "mechanism": "Apoptosis involves regulated cellular dismantling, commonly with caspase activation, nuclear fragmentation and removal of cellular remnants. Necrosis involves loss of membrane integrity and leakage of contents, frequently with inflammation. Regulated necrotic pathways also exist; the distinction is not simply programmed versus accidental death.",
    "application": "Pathology integrates morphology, mechanism and clinical setting; no single morphological feature establishes every diagnosis.",
    "labels": [
      "Stress",
      "Adaptation or injury",
      "Reversible dysfunction",
      "Irreversible injury or regulated death"
    ],
    "question": "Which feature is commonly associated with necrosis?",
    "options": [
      "Intact membrane throughout",
      "Loss of membrane integrity",
      "Normal ATP production",
      "Increased cell differentiation"
    ],
    "answer": 1,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/histology"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "inflammation-repair",
    "name": "Acute inflammation and tissue repair",
    "objective": "Differentiate inflammatory recruitment from tissue repair and explain major mechanisms.",
    "foundations": "Tissue damage activates resident immune and stromal cells, with mediator release and vascular responses. Increased local blood flow and permeability promote movement of fluid and proteins into tissue. Leukocyte adhesion and migration support removal of debris and threats.",
    "mechanism": "Resolution involves termination of inflammatory signals, clearance of debris and restoration of tissue homeostasis. Regeneration depends on viable cells and preserved supporting architecture; repair by fibrosis may occur when damage is extensive. Chronic inflammation involves persistent stimuli, immune activation and tissue remodeling.",
    "application": "Inflammation can be protective or harmful. Symptoms and laboratory markers are nonspecific and require clinical interpretation.",
    "labels": [
      "Tissue injury",
      "Vascular response",
      "Leukocyte recruitment",
      "Resolution or repair"
    ],
    "question": "Which outcome describes repair by collagen deposition?",
    "options": [
      "Fibrosis",
      "Hemolysis",
      "Osmosis",
      "Depolarization"
    ],
    "answer": 0,
    "reference": "https://openstax.org/books/microbiology/pages/17-introduction",
    "activity": "/cases"
  },
  {
    "subject": "mbbs",
    "topic": "population-health",
    "id": "clinical-evidence",
    "name": "Clinical epidemiology and evidence interpretation",
    "objective": "Calculate and distinguish absolute and relative risk in fictional data.",
    "foundations": "Incidence describes new events over a defined period or person-time; prevalence describes existing cases in a population at a time or interval. Study design affects which conclusions are justified. Randomization can reduce confounding on average, whereas observational associations require careful consideration of bias and alternative explanations.",
    "mechanism": "In a synthetic trial, event risk is 20% in one group and 10% in another. The relative risk is 0.5 and absolute risk difference is 10 percentage points. Confidence intervals describe uncertainty under statistical assumptions; statistical significance does not alone establish clinical importance.",
    "application": "Consider population, outcomes, follow-up, harms and applicability before generalizing study findings. These are fictional numbers.",
    "labels": [
      "Study question",
      "Population and comparison",
      "Outcome measurement",
      "Effect estimate and uncertainty"
    ],
    "question": "In the fictional example, what is the absolute risk reduction?",
    "options": [
      "50 percentage points",
      "20 percentage points",
      "10 percentage points",
      "0.5 percentage points"
    ],
    "answer": 2,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/quiz"
  },
  {
    "subject": "nursing",
    "topic": "nursing-adult-health",
    "id": "fluid-assessment",
    "name": "Fluid balance and patient observation",
    "objective": "Differentiate fluid volume from fluid distribution and explain why trends matter.",
    "foundations": "Fluid homeostasis depends on intake, renal and extrarenal losses, endocrine responses and movement across capillary barriers. Extracellular fluid includes plasma and interstitial fluid. Sodium is a major extracellular osmole; water distribution depends on effective osmotic gradients.",
    "mechanism": "Edema describes excess interstitial fluid and can coexist with reduced effective circulating volume. Nursing assessment integrates documented intake and output, weight trends, symptoms, examination and prescribed monitoring. Isolated observations cannot determine the cause of fluid imbalance.",
    "application": "Communicate unexpected changes using local escalation pathways; the educational discussion is not an individualized fluid prescription.",
    "labels": [
      "Intake and losses",
      "Fluid compartments",
      "Clinical observations",
      "Document and communicate"
    ],
    "question": "Can interstitial edema coexist with low effective circulating volume?",
    "options": [
      "Yes",
      "No",
      "Only during exercise",
      "Only with normal renal function"
    ],
    "answer": 0,
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/anatomy#topic-urinary"
  },
  {
    "subject": "nursing",
    "topic": "nursing-maternal-child",
    "id": "maternal-newborn",
    "name": "Maternal and newborn physiological adaptation",
    "objective": "Explain selected physiological changes during pregnancy and transition at birth.",
    "foundations": "Pregnancy involves changes in plasma volume, cardiac output and renal function to support maternal and fetal needs. Placental exchange permits transfer of gases and nutrients between separate maternal and fetal circulations, while endocrine signaling supports pregnancy.",
    "mechanism": "At birth, lung expansion and falling pulmonary vascular resistance redirect blood toward the lungs. Loss of placental circulation changes systemic resistance and pressure relationships; fetal shunts undergo functional and later anatomical changes over varying time courses.",
    "application": "Maternal and newborn care requires supervised skills and context-specific protocols. Abnormal observations require timely assessment rather than assumptions based on normal adaptation.",
    "labels": [
      "Placental exchange",
      "Birth transition",
      "Pulmonary circulation",
      "Postnatal adaptation"
    ],
    "question": "Which change normally accompanies lung expansion at birth?",
    "options": [
      "Increased pulmonary vascular resistance",
      "Reduced pulmonary vascular resistance",
      "Permanent cessation of pulmonary flow",
      "Loss of all oxygen transport"
    ],
    "answer": 1,
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/anatomy#topic-reproductive"
  },
  {
    "subject": "nursing",
    "topic": "nursing-community",
    "id": "nursing-communication",
    "name": "Therapeutic communication and community health",
    "objective": "Construct an educational example of person-centered communication.",
    "foundations": "Therapeutic communication combines attentive listening, open questions, acknowledgment of concerns and clear explanations. Teach-back checks whether an explanation was understandable by inviting a person to describe it in their own words; it is not a test of the person.",
    "mechanism": "Community health considers social determinants, access barriers, prevention and continuity of care. Health promotion requires culturally appropriate communication, informed consent and confidentiality. A structured handover separates observed facts from interpretation and communicates unresolved concerns.",
    "application": "Use fictional examples for learning. Real assessments require supervision and local professional standards.",
    "labels": [
      "Listen",
      "Clarify needs",
      "Explain options",
      "Check understanding",
      "Document and communicate"
    ],
    "question": "What is the main purpose of teach-back?",
    "options": [
      "Test intelligence",
      "Replace consent",
      "Check understanding",
      "Guarantee adherence"
    ],
    "answer": 2,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/cases"
  },
  {
    "subject": "biochemistry",
    "topic": "lipid-metabolism",
    "id": "beta-oxidation",
    "name": "Fatty acid oxidation and ketone bodies",
    "objective": "Explain the relationship between fatty acid oxidation, acetyl-CoA and energy metabolism.",
    "foundations": "Long-chain fatty acids are activated to acyl-CoA; mitochondrial entry involves the carnitine shuttle. Each ordinary beta-oxidation cycle includes oxidation, hydration, oxidation and thiolytic cleavage, shortening the chain by two carbon atoms and generating acetyl-CoA, NADH and FAD-linked reducing equivalents.",
    "mechanism": "Acetyl-CoA can enter the TCA cycle or support hepatic ketone-body production during appropriate metabolic states. Ketone bodies are exported and used by extrahepatic tissues with suitable enzymes. The liver lacks the enzyme needed for ordinary ketone-body utilization. Odd-chain fatty acids also yield propionyl-CoA.",
    "application": "Energy yield depends on substrate and accounting assumptions; do not equate nutritional ketosis with pathological ketoacidosis.",
    "labels": [
      "Fatty acyl-CoA",
      "Mitochondrial entry",
      "Beta-oxidation",
      "Acetyl-CoA",
      "TCA or ketone production"
    ],
    "question": "What is released in each ordinary beta-oxidation cycle?",
    "options": [
      "A six-carbon glucose",
      "A two-carbon acetyl-CoA",
      "A complete glycogen molecule",
      "Urea"
    ],
    "answer": 1,
    "reference": "https://openstax.org/books/biology-2e/pages/index",
    "activity": "/simulations/biochemistry/tca-cycle"
  },
  {
    "subject": "biochemistry",
    "topic": "nitrogen-metabolism",
    "id": "amino-acid-nitrogen",
    "name": "Amino acid metabolism and nitrogen disposal",
    "objective": "Explain transamination, ammonia handling and the purpose of the urea cycle.",
    "foundations": "Amino acid carbon skeletons can enter central metabolic pathways after nitrogen is transferred or removed. Aminotransferases commonly use pyridoxal phosphate and transfer amino groups to alpha-ketoglutarate, producing glutamate. Glutamine and alanine contribute to transport of nitrogen between tissues.",
    "mechanism": "In the liver, mitochondrial and cytosolic reactions convert nitrogen into urea. One urea nitrogen derives from ammonia and the other from aspartate. The carbon derives from bicarbonate. The pathway consumes three ATP molecules corresponding to four high-energy phosphate bonds.",
    "application": "Ammonia accumulation can impair brain function; interpretation of abnormal nitrogen metabolism requires clinical evidence.",
    "labels": [
      "Amino acid",
      "Transamination",
      "Nitrogen transport",
      "Hepatic urea cycle",
      "Renal excretion"
    ],
    "question": "Which molecule provides one nitrogen in the urea cycle?",
    "options": [
      "Aspartate",
      "Cholesterol",
      "Glucose",
      "Lactate"
    ],
    "answer": 0,
    "reference": "https://openstax.org/books/biology-2e/pages/index",
    "activity": "/subjects/biochemistry"
  },
  {
    "subject": "biochemistry",
    "topic": "nucleotide-metabolism",
    "id": "nucleotide-turnover",
    "name": "Purine and pyrimidine metabolism",
    "objective": "Differentiate de novo synthesis, salvage and degradation of nucleotides.",
    "foundations": "Nucleotides function in nucleic acids, energy transfer and signaling. De novo purine synthesis builds the ring on a ribose-phosphate scaffold; pyrimidine synthesis forms the ring before attachment to the ribose-derived scaffold. Both pathways are regulated and linked to cellular demands.",
    "mechanism": "Salvage pathways reuse bases or nucleosides and reduce the need for de novo synthesis. Ribonucleotide reductase contributes to deoxyribonucleotide production. Purine degradation in humans ultimately produces uric acid; pyrimidine degradation follows different routes. Balanced nucleotide pools support DNA replication and repair.",
    "application": "Folate-dependent reactions connect one-carbon metabolism to nucleotide synthesis. A high urate concentration alone does not establish a specific disease.",
    "labels": [
      "Precursors",
      "De novo synthesis or salvage",
      "Nucleotide pools",
      "DNA and RNA or degradation"
    ],
    "question": "Which pathway reuses preformed nucleobases?",
    "options": [
      "Glycolysis",
      "Beta-oxidation",
      "Salvage",
      "Glycogenolysis"
    ],
    "answer": 2,
    "reference": "https://openstax.org/books/biology-2e/pages/index",
    "activity": "/subjects/biochemistry#entry-b12-folate"
  },
  {
    "subject": "genetics",
    "topic": "molecular-genetics",
    "id": "gene-regulation",
    "name": "Eukaryotic gene regulation and chromatin",
    "objective": "Explain regulation at transcriptional and post-transcriptional levels.",
    "foundations": "DNA accessibility is influenced by nucleosome organization, chromatin-associated proteins and chemical modifications. Transcription factors bind regulatory regions and recruit or regulate transcription machinery. Enhancers can act over genomic distance through chromatin organization.",
    "mechanism": "RNA processing, stability, localization and translation provide additional regulatory layers. Protein modification and degradation alter the abundance or activity of final products. Epigenetic regulation concerns changes in gene activity associated with chromatin or related mechanisms, without necessarily changing DNA sequence.",
    "application": "Gene expression varies between cell types even when most cells share the same genome. A single chromatin mark is not a universal switch.",
    "labels": [
      "Chromatin accessibility",
      "Transcription",
      "RNA processing and stability",
      "Translation",
      "Protein regulation"
    ],
    "question": "Which mechanism regulates expression without requiring a DNA sequence change?",
    "options": [
      "Deletion of a chromosome",
      "Chromatin-associated regulation",
      "Base substitution",
      "Insertion mutation"
    ],
    "answer": 1,
    "reference": "https://openstax.org/books/biology-2e/pages/16-1-regulation-of-gene-expression",
    "activity": "/animations/genetics/transcription"
  },
  {
    "subject": "genetics",
    "topic": "population-genetics",
    "id": "hardy-weinberg",
    "name": "Population genetics and Hardy–Weinberg reasoning",
    "objective": "Calculate expected genotype frequencies in a defined idealized population.",
    "foundations": "For a diploid autosomal locus with two alleles, frequencies p and q sum to one. Under Hardy–Weinberg assumptions, genotype frequencies are p², 2pq and q². The model assumes random mating with respect to the locus and conditions that maintain allele frequencies, including absence of selection, mutation, migration and appreciable drift.",
    "mechanism": "If p = 0.8 and q = 0.2 in a fictional population, the expected heterozygote proportion is 2 × 0.8 × 0.2 = 0.32. Departures from expected proportions can have multiple causes, including population structure, nonrandom mating or sampling variation.",
    "application": "These are population expectations, not a prediction of an individual's genetic condition.",
    "labels": [
      "Allele frequencies",
      "Model assumptions",
      "Expected genotype frequencies",
      "Compare observed and expected"
    ],
    "question": "If p = 0.8 and q = 0.2, what is 2pq?",
    "options": [
      "0.04",
      "0.64",
      "0.32",
      "1.00"
    ],
    "answer": 2,
    "reference": "https://openstax.org/books/biology-2e/pages/19-2-population-genetics",
    "activity": "/simulations/genetics/punnett-square"
  },
  {
    "subject": "genetics",
    "topic": "genomics-interpretation",
    "id": "variant-interpretation",
    "name": "Genomic variation and evidence interpretation",
    "objective": "Distinguish variant detection from evidence of pathogenicity.",
    "foundations": "Genomic variants include substitutions, insertions, deletions, copy-number changes and larger rearrangements. Variant effects depend on location, gene function, inheritance pattern and molecular consequences. A detected variant may be benign, pathogenic or uncertain.",
    "mechanism": "Evidence can include population frequency, segregation, functional studies, computational predictions and established disease mechanisms. Evidence strength varies, and classifications may change as new information becomes available. Penetrance and expressivity affect genotype–phenotype relationships.",
    "application": "A variant of uncertain significance is not equivalent to a confirmed disease-causing variant. Genetic counseling and interpretation require qualified specialists.",
    "labels": [
      "Variant detection",
      "Evidence categories",
      "Classification",
      "Contextual interpretation"
    ],
    "question": "Does detection of a variant alone prove pathogenicity?",
    "options": [
      "No",
      "Yes",
      "Only when it is rare",
      "Only when it is inherited"
    ],
    "answer": 0,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/subjects/genetics#entry-sickle-variant"
  },
  {
    "subject": "biotechnology",
    "topic": "bioinformatics",
    "id": "sequence-evidence",
    "name": "Sequence alignment and bioinformatics",
    "objective": "Explain how sequence comparison supports biological inference and its limitations.",
    "foundations": "Sequence alignment arranges nucleotides or amino acids to identify similarities. Local alignment emphasizes matching regions; global alignment considers sequences across their length. Scores depend on match, substitution and gap models, and database search significance depends partly on database size.",
    "mechanism": "Sequence similarity can support hypotheses about homology, conserved domains or functional relationships. It does not by itself prove identical function, substrate specificity or clinical behavior. Annotation should integrate orthogonal evidence, and database identifiers and versions should be recorded.",
    "application": "Use benign illustrative sequences and curated annotations; distinguish prediction from experimental observation.",
    "labels": [
      "Reference sequence",
      "Alignment",
      "Similarity evidence",
      "Functional hypothesis"
    ],
    "question": "Which alignment emphasizes matching subsections?",
    "options": [
      "Global alignment only",
      "Local alignment",
      "Microscopy",
      "Chromatography"
    ],
    "answer": 1,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/molecular-atlas"
  },
  {
    "subject": "biotechnology",
    "topic": "bioprocess-quality",
    "id": "bioprocess-concepts",
    "name": "Bioprocess systems and product quality",
    "objective": "Describe high-level material flow and distinguish yield from quality.",
    "foundations": "A bioprocess can be described conceptually as inputs, a biological transformation and downstream product recovery. Upstream and downstream stages have different objectives; process performance depends on the system and on defined product requirements. Material balance tracks quantities entering, leaving and accumulating.",
    "mechanism": "Yield describes recovery or formation relative to a stated basis. Purity, identity, activity and stability describe different product attributes. A higher yield does not necessarily improve product quality. Measurement uncertainty and variability must be understood before comparing performance.",
    "application": "This is a systems-level description, not a culturing, manufacturing or optimization protocol.",
    "labels": [
      "Inputs",
      "Biological transformation",
      "Recovery",
      "Quality characterization"
    ],
    "question": "Does high yield guarantee product quality?",
    "options": [
      "Yes",
      "Only for proteins",
      "No",
      "Only when a process is large"
    ],
    "answer": 2,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/subjects/pharmacy#entry-pharmacy-industry-lesson"
  },
  {
    "subject": "biotechnology",
    "topic": "applications",
    "id": "immunoassay-principles",
    "name": "Immunoassay signal and analytical performance",
    "objective": "Distinguish antigen recognition, signal generation and result interpretation.",
    "foundations": "Immunoassays exploit antigen–antibody recognition to generate a measurable signal. Different conceptual assay formats relate the signal to the analyte in different ways. Binding interactions may be affected by cross-reactivity, nonspecific association and sample matrix effects.",
    "mechanism": "Analytical sensitivity concerns the ability to measure low amounts of an analyte; diagnostic sensitivity is the proportion of people with a defined condition who test positive in an evaluated setting. Specificity, calibration, controls and measurement uncertainty support interpretation.",
    "application": "A positive signal is not automatically evidence of a particular disease or organism. No experimental conditions or diagnostic recommendations are provided.",
    "labels": [
      "Recognition",
      "Signal generation",
      "Calibration and controls",
      "Interpretation"
    ],
    "question": "Which issue can produce binding to an unintended analyte?",
    "options": [
      "Cross-reactivity",
      "Perfect specificity",
      "Zero uncertainty",
      "Complete selectivity"
    ],
    "answer": 0,
    "reference": "https://openstax.org/books/microbiology/pages/preface",
    "activity": "/animations/biotechnology/antibody-binding"
  },
  {
    "subject": "microbiology",
    "topic": "microbial-immunology",
    "id": "innate-adaptive",
    "name": "Innate and adaptive immune responses",
    "objective": "Compare rapid innate recognition with antigen-specific adaptive responses.",
    "foundations": "Barrier defenses, phagocytes, complement and pattern-recognition receptors contribute to innate immunity. These systems respond to conserved microbial or damage-associated features. Cytokines coordinate communication and inflammatory recruitment; innate responses also shape adaptive activation.",
    "mechanism": "Adaptive responses involve antigen-specific lymphocytes. B cells can differentiate into antibody-secreting plasma cells; T-cell subsets support regulation, coordination and responses to infected or abnormal cells. Memory contributes to more efficient responses after some subsequent exposures. The two immune systems cooperate rather than operate as isolated sequences.",
    "application": "Immune activation can be protective or contribute to tissue injury. A single immune marker is rarely sufficient for diagnosis.",
    "labels": [
      "Barrier and recognition",
      "Innate effectors",
      "Antigen presentation",
      "Adaptive response",
      "Memory"
    ],
    "question": "Which cells can differentiate into antibody-secreting plasma cells?",
    "options": [
      "Erythrocytes",
      "B lymphocytes",
      "Platelets",
      "Fibroblasts"
    ],
    "answer": 1,
    "reference": "https://openstax.org/books/microbiology/pages/17-introduction",
    "activity": "/animations/microbiology/phagocytosis"
  },
  {
    "subject": "microbiology",
    "topic": "diagnostic-microbiology",
    "id": "diagnostic-probability",
    "name": "Diagnostic test performance and uncertainty",
    "objective": "Calculate a simple predictive value from fictional counts and explain prevalence effects.",
    "foundations": "Diagnostic sensitivity is the proportion of individuals with a defined target condition who test positive; specificity is the proportion without it who test negative. Predictive values depend on the test characteristics and the frequency of the target condition in the tested population.",
    "mechanism": "In a fictional dataset, 30 results are true positive and 10 are false positive. Positive predictive value is 30/(30+10) = 75%. Sampling, reference-standard limitations and clinical context affect the usefulness of such estimates. A laboratory signal may reflect a target without establishing active disease.",
    "application": "The example is synthetic and not an instruction for diagnosis or specimen handling.",
    "labels": [
      "Test result",
      "Reference classification",
      "Contingency table",
      "Predictive value"
    ],
    "question": "With 30 true positives and 10 false positives, what is positive predictive value?",
    "options": [
      "25%",
      "30%",
      "75%",
      "100%"
    ],
    "answer": 2,
    "reference": "https://openstax.org/books/microbiology/pages/preface",
    "activity": "/quiz"
  },
  {
    "subject": "microbiology",
    "topic": "clinical-microbiology",
    "id": "host-microbe",
    "name": "Colonization, infection and host response",
    "objective": "Differentiate colonization, infection and disease using conceptual examples.",
    "foundations": "Microorganisms may inhabit body sites without causing tissue injury or symptoms. Colonization, infection and disease are related but distinct concepts: infection involves microbial establishment in a host, while disease reflects a harmful process or dysfunction. Definitions vary with organism and clinical setting.",
    "mechanism": "The host barrier, immune response, microbial properties and local environment influence outcomes. Commensal relationships can change when barriers or host conditions change. Detection of microbial material alone may not establish causation or viability. Clinical microbiology combines relevant observations with validated test interpretation.",
    "application": "Avoid interpreting a teaching example as a real patient result. This lesson does not provide organism cultivation or infection procedures.",
    "labels": [
      "Microbial presence",
      "Host interaction",
      "Host response",
      "Clinical significance"
    ],
    "question": "Does detection of microbial material alone establish disease causation?",
    "options": [
      "No",
      "Yes",
      "Always for any nucleic acid signal",
      "Always for any surface organism"
    ],
    "answer": 0,
    "reference": "https://openstax.org/books/microbiology/pages/preface",
    "activity": "/subjects/microbiology"
  },
  {
    "subject": "pharmacology",
    "topic": "pharmacology-kinetics",
    "id": "clearance-distribution",
    "name": "Clearance, distribution and half-life",
    "objective": "Calculate a half-life in a normalized linear one-compartment teaching model.",
    "foundations": "Clearance is the proportionality between elimination rate and concentration; apparent volume of distribution relates amount in the body to a measured plasma concentration. Both are model parameters rather than direct measurements of physical anatomical volumes. Bioavailability describes unchanged drug reaching systemic circulation.",
    "mechanism": "For an ideal linear one-compartment model, elimination rate constant k = CL/V and half-life = ln(2)/k. If k = 0.35 per abstract time unit, half-life is about 1.98 time units. Multi-compartment behavior, nonlinear elimination and changing physiology can invalidate simple assumptions.",
    "application": "This calculation is normalized and nonclinical; it cannot determine a person's dose, interval or treatment.",
    "labels": [
      "Distribution",
      "Clearance",
      "Elimination constant",
      "Relative concentration decline"
    ],
    "question": "At fixed distribution volume, what happens to half-life when clearance decreases?",
    "options": [
      "Decreases",
      "Increases",
      "Always remains zero",
      "Becomes independent of clearance"
    ],
    "answer": 1,
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK557744/",
    "activity": "/simulations/pharmacology/pharmacology-kinetics-lesson"
  },
  {
    "subject": "pharmacology",
    "topic": "pharmacology-dynamics",
    "id": "concentration-response",
    "name": "Concentration–response relationships",
    "objective": "Differentiate potency, maximal response and competitive antagonism.",
    "foundations": "A graded concentration–response curve describes an effect in a defined experimental system. EC50 is the concentration producing half of that agonist's maximal response. Emax describes the maximal observed response. Neither is a universal property independent of the tissue and measurement system.",
    "mechanism": "In an ideal reversible competitive-antagonism model, an antagonist increases the agonist concentration needed for a given response while the same maximum may be attainable. Other interaction mechanisms may change maximal response. Receptor occupancy, downstream amplification and receptor reserve affect curve shape.",
    "application": "Curves compare abstract laboratory responses. They do not establish safety, therapeutic superiority or patient dosing.",
    "labels": [
      "Ligand concentration",
      "Receptor interaction",
      "Signal transduction",
      "Graded response"
    ],
    "question": "Which quantity describes the concentration producing half-maximal response?",
    "options": [
      "Kd in every system",
      "Clearance",
      "EC50",
      "Volume of distribution"
    ],
    "answer": 2,
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK595006/",
    "activity": "/simulations/pharmacology/pharmacology-dynamics-lesson"
  },
  {
    "subject": "pharmacology",
    "topic": "pharmacology-clinical",
    "id": "interaction-evidence",
    "name": "Drug interactions and evidence-based interpretation",
    "objective": "Classify conceptual pharmacokinetic and pharmacodynamic interactions.",
    "foundations": "A pharmacokinetic interaction changes the time course of exposure through absorption, distribution, metabolism or excretion. A pharmacodynamic interaction changes functional effects, potentially without changing plasma concentration. The same pair of substances can have more than one interaction mechanism.",
    "mechanism": "An abstract example of reduced elimination illustrates increased exposure under fixed linear assumptions. Two agents acting on a common physiological process may instead have additive or opposing effects. Clinical importance depends on magnitude, patient factors, evidence and therapeutic context.",
    "application": "Always consult current approved drug information and qualified professionals for actual prescribing. This lesson gives no medication-specific advice.",
    "labels": [
      "Exposure or target interaction",
      "Altered concentration or response",
      "Evidence evaluation",
      "Professional interpretation"
    ],
    "question": "An interaction that changes elimination clearance is primarily which category?",
    "options": [
      "Pharmacokinetic",
      "Anatomical",
      "Histological",
      "Genotypic only"
    ],
    "answer": 0,
    "reference": "https://www.merckmanuals.com/professional/clinical-pharmacology/pharmacokinetics/overview-of-pharmacokinetics",
    "activity": "/cases"
  },
  {
    "subject": "pharmacy",
    "topic": "pharmacy-pharmaceutics",
    "id": "formulation-properties",
    "name": "Dosage-form performance and excipients",
    "objective": "Explain why dosage-form performance depends on more than active-ingredient identity.",
    "foundations": "Dosage forms organize an active ingredient and other materials to support stability, administration and release. Excipients may affect physical integrity, wetting, disintegration, dissolution or compatibility. Different products with the same active ingredient can have different release objectives and performance characteristics.",
    "mechanism": "A quality specification identifies attributes and acceptance criteria supported by appropriate evidence. Modified-release forms may rely on diverse mechanisms, so visual appearance cannot establish release behavior. Product-specific information is required to understand administration restrictions.",
    "application": "Conceptual learning only; no formulation recipe, production settings or instructions for modifying medicines.",
    "labels": [
      "Active ingredient and excipients",
      "Dosage form",
      "Release behavior",
      "Quality evidence"
    ],
    "question": "Can appearance alone establish modified-release performance?",
    "options": [
      "Yes",
      "No",
      "Only if the tablet is round",
      "Only if it is colored"
    ],
    "answer": 1,
    "reference": "https://www.fda.gov/drugs",
    "activity": "/simulations/pharmacy/pharmacy-biopharmaceutics-lesson"
  },
  {
    "subject": "pharmacy",
    "topic": "pharmacy-analysis",
    "id": "analytical-validation",
    "name": "Analytical validation and measurement uncertainty",
    "objective": "Differentiate accuracy, precision, specificity and range in pharmaceutical analysis.",
    "foundations": "An analytical method must be suitable for its intended purpose. Accuracy concerns agreement with a reference; precision concerns dispersion under specified conditions. Specificity or selectivity concerns ability to distinguish the intended analyte from relevant interferences. Range describes the interval over which performance is appropriately demonstrated.",
    "mechanism": "An assay can be precise but inaccurate when repeated measurements cluster around a biased value. Calibration, reference materials, system suitability and uncertainty assessment support defensible interpretation. Validation requirements depend on the method and applicable quality framework.",
    "application": "A teaching result is not a release decision for a real pharmaceutical batch. No laboratory procedure or acceptance threshold is prescribed.",
    "labels": [
      "Intended measurand",
      "Analytical signal",
      "Performance evaluation",
      "Validated interpretation"
    ],
    "question": "Measurements cluster tightly around an incorrect value. What does this illustrate?",
    "options": [
      "High accuracy and low precision",
      "No repeatability",
      "High precision with bias",
      "Perfect specificity"
    ],
    "answer": 2,
    "reference": "https://www.fda.gov/drugs",
    "activity": "/subjects/pharmacy#entry-pharmacy-analysis-lesson"
  },
  {
    "subject": "pharmacy",
    "topic": "pharmacy-clinical",
    "id": "medication-quality-review",
    "name": "Medication reconciliation, safety and review",
    "objective": "Distinguish medication reconciliation from an evidence-based medication review.",
    "foundations": "Reconciliation establishes and compares medication information at transitions of care, identifying discrepancies for clarification. Medication review considers indication, effectiveness, safety, adherence, preferences and practical barriers in context. Both processes require accurate documentation and appropriate communication.",
    "mechanism": "A fictional case with inconsistent medication lists illustrates an information problem rather than a reason to independently change treatment. Clarification may involve checking reliable records and discussing discrepancies with the responsible care team. Confidentiality and patient involvement are essential.",
    "application": "Professional practice requires supervised training and jurisdiction-specific standards. No real medication changes are advised.",
    "labels": [
      "Collect medication information",
      "Compare sources",
      "Clarify discrepancies",
      "Collaborative review and documentation"
    ],
    "question": "What is the purpose of medication reconciliation?",
    "options": [
      "Identify and clarify discrepancies",
      "Automatically discontinue medicines",
      "Select a medicine by appearance",
      "Replace clinical judgment"
    ],
    "answer": 0,
    "reference": "https://www.ncbi.nlm.nih.gov/books/",
    "activity": "/subjects/pharmacy#entry-pharmacy-hospital-lesson"
  }
];
const NEW_TOPICS:Partial<Record<TopicId,string>>={"mbbs-y1-m1":"Human structure and development","mbbs-y1-m2":"Cell and molecular medicine","mbbs-y1-m4":"Medical biochemistry and nutrition","mbbs-y1-m5":"Behavioral science and professionalism","mbbs-y1-m6":"Scientific methods and early clinical foundations","mbbs-y2-m2":"Systemic pathology","mbbs-y2-m3":"Medical microbiology and immunology","mbbs-y2-m5":"System-based pharmacology","mbbs-y2-m6":"Laboratory medicine and legal ethics","mbbs-y3-m2":"Internal medicine foundations","mbbs-y3-m3":"General surgery foundations","mbbs-y3-m4":"Pediatrics and development","mbbs-y3-m5":"Obstetrics and gynecology foundations","mbbs-y3-m6":"Clinical investigations and ethics","mbbs-y4-m2":"Surgery and orthopedics","mbbs-y4-m3":"Women's and children's health","mbbs-y4-m4":"Neurosciences and mental health","mbbs-y4-m5":"Special senses and specialty practice","mbbs-y4-m6":"Acute care and anesthesiology principles","mbbs-y5-m2":"Biostatistics and evidence appraisal","mbbs-y5-m3":"Community and family medicine","mbbs-y5-m4":"Health systems and equity","mbbs-y5-m5":"Professional practice and public ethics","mbbs-y5-m6":"Research and scholarly project","mbbs-y6-m2":"Clinical medicine integration","mbbs-y6-m3":"Acute care integration","mbbs-y6-m4":"Professional responsibilities","mbbs-y6-m5":"Interprofessional practice","mbbs-y6-m6":"Capstone and readiness portfolio","bioinstrumentation":"Bioinstrumentation","biotech-molecular-mechanisms":"Molecular Mechanisms","drug-discovery":"Drug Discovery","translational-drug-development":"Translational Drug Development","medical-foundations":"Medical Science Foundations","clinical-transition":"Clinical Integration & Professional Practice","integrated-physiology":"Integrated Physiology","clinical-biochemistry":"Clinical Biochemistry","clinical-pathology":"General Pathology","clinical-medicine":"Clinical Medicine & Mechanisms","population-health":"Clinical Epidemiology & Public Health","nursing-adult-health":"Adult Health Nursing","nursing-maternal-child":"Maternal & Newborn Nursing","nursing-community":"Community Health & Communication","lipid-metabolism":"Lipid Metabolism","nitrogen-metabolism":"Amino Acid & Nitrogen Metabolism","nucleotide-metabolism":"Nucleotide Metabolism","population-genetics":"Population Genetics","genomics-interpretation":"Genomics & Variant Interpretation","bioinformatics":"Bioinformatics","bioprocess-quality":"Bioprocess & Quality Principles","clinical-microbiology":"Clinical Microbiology"};
export function addChapters(subject:Subject):Subject{
 const chapters=CHAPTERS.filter(c=>c.subject===subject.id);
 const existing=subject.topics.map(t=>({...t,entries:[...t.entries,...chapters.filter(c=>c.topic===t.id).map(toEntry)]}));
 const newIds=[...new Set(chapters.filter(c=>!existing.some(t=>t.id===c.topic)).map(c=>c.topic))];
 const additions:Topic[]=newIds.map(id=>({id,subject:subject.id,name:NEW_TOPICS[id]??id,color:subject.color,tagline:"Scientific concepts, mechanisms and applications",overview:{school:chapters.find(c=>c.topic===id)!.objective,mbbs:chapters.find(c=>c.topic===id)!.foundations},entries:chapters.filter(c=>c.topic===id).map(toEntry)}));
 return {...subject,topics:[...existing,...additions]};
}
function toEntry(c:DetailedChapter):Entry{return {id:c.id,subject:c.subject,topic:c.topic,name:c.name,summary:c.objective,description:{school:c.foundations,mbbs:c.foundations+" "+c.mechanism},clinical:{school:c.application,mbbs:c.application}}}
export const CHAPTER_QUESTIONS:QuizQuestion[]=CHAPTERS.map(c=>({id:"q-chapter-"+c.id,subject:c.subject,topic:c.topic,levels:["nursing","mbbs"],prompt:c.question,options:c.options,answer:c.answer,explanation:c.answerExplanation??c.mechanism}));
export function getChapter(id:string){return CHAPTERS.find(c=>c.id===id)}
