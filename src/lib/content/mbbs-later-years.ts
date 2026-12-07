import type {DetailedChapter} from "@/lib/content/detailed-chapters";
// Original topic-specific teaching notes for years 2–6; not full clinical management guidance.
export const MBBS_LATER_YEARS:DetailedChapter[]=[
  {
    "subject": "mbbs",
    "topic": "clinical-pathology",
    "id": "mbbs-y2-m1-sub5",
    "name": "Neoplasia and molecular pathology",
    "objective": "Distinguish benign and malignant growth and relate cancer to altered cellular regulation.",
    "foundations": "Neoplasia is abnormal clonal proliferation that persists beyond ordinary regulatory control. A benign tumor typically remains localized, whereas malignant neoplasms have the capacity to invade and may metastasize. Histological differentiation describes resemblance to the tissue of origin. Grade describes selected microscopic characteristics, while stage describes extent of disease; staging methods are tumor-specific. A high-grade tumor need not have the same stage as another tumor of the same grade.",
    "mechanism": "Oncogene activation can increase growth-promoting signaling, and loss of tumor-suppressor function can weaken restraints on proliferation or survival. Defects in DNA repair may increase genomic instability. Clonal evolution produces heterogeneous populations within tumors. Invasion involves altered interactions with extracellular matrix and surrounding tissue; metastasis requires additional steps including survival in a distant environment. A single molecular alteration is not sufficient to establish every feature of a cancer.",
    "application": "Compare two fictional histology descriptions: a localized, well-demarcated mass and a mass infiltrating neighboring tissue. Invasion supports a distinction in biological behavior, but diagnosis and stage require appropriate pathology and clinical evidence.",
    "labels": [
      "Growth regulation",
      "Clonal expansion",
      "Invasion",
      "Extent of disease"
    ],
    "question": "Which characteristic directly distinguishes invasive from in-situ epithelial neoplasia?",
    "options": [
      "Extension through the basement membrane",
      "Any increase in cell number",
      "Any expression of a growth receptor",
      "A single mitotic figure"
    ],
    "answer": 0,
    "answerExplanation": "Invasion extends beyond the normal epithelial boundary; proliferation alone is not evidence of invasion.",
    "sourceLabel": "NCBI Bookshelf, Understanding Cancer, NBK20362, NIH Curriculum Supplement Series (historical foundational material).",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK20362/?report=classic",
    "activity": "/subjects/genetics#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-y2-m2-sub2",
    "name": "Renal and gastrointestinal pathology",
    "objective": "Differentiate mechanisms of acute kidney injury and interpret renal measurements.",
    "foundations": "Acute kidney injury involves a relatively rapid deterioration of kidney function. Reduced filtration can arise from diminished effective renal perfusion, intrinsic injury to glomerular, tubular, interstitial or vascular structures, or obstruction to urinary outflow. These mechanisms can coexist or evolve. Serum creatinine is influenced by filtration, generation, distribution and time; urine output is influenced by tubular handling as well as filtration.",
    "mechanism": "Reduced perfusion may initially produce functional changes without structural tubular damage; prolonged or severe ischemia can injure tubules. Intrinsic glomerular injury alters filtration-barrier behavior, whereas tubular injury can disrupt transport. Obstruction raises downstream pressure and can reduce filtration. Gastrointestinal fluid losses may alter circulating volume, electrolyte concentrations and acid-base status, linking gut pathology to renal physiology. Real diagnosis requires time course, examination, laboratory findings and context.",
    "application": "In a fictional model with an acute fall in filtration, explain why measured creatinine may not reach its new steady state immediately. Do not assign the cause solely from one creatinine result or select a treatment.",
    "labels": [
      "Reduced perfusion",
      "Intrinsic injury",
      "Obstruction",
      "Measurement trajectory"
    ],
    "question": "Does a single creatinine value identify the mechanism of kidney injury?",
    "options": [
      "Yes, always",
      "No, multiple mechanisms may produce a similar value",
      "Yes, if urine is present",
      "Only if the value is rounded"
    ],
    "answer": 1,
    "answerExplanation": "A filtration-related marker does not independently distinguish perfusion, tissue injury and outflow obstruction.",
    "sourceLabel": "MSD Manual Professional Edition, Acute Kidney Injury, mechanism overview; accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki",
    "activity": "/subjects/anatomy#entry-renal-filtration",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m3",
    "id": "mbbs-y2-m3-sub2",
    "name": "Host defense",
    "objective": "Trace antigen recognition, antibody production and T-cell responses.",
    "foundations": "Innate defenses recognize patterns associated with microbes and injury. Dendritic cells and other antigen-presenting cells can process antigens and display peptide fragments in major histocompatibility complex molecules. CD4 helper T cells coordinate responses and CD8 cytotoxic T cells can recognize affected cells through specific peptide–MHC complexes. B lymphocytes recognize antigens through membrane immunoglobulin and can differentiate into antibody-secreting cells.",
    "mechanism": "Clonal selection expands antigen-responsive lymphocytes. Antibodies can neutralize targets or promote clearance; complement contributes to opsonization, inflammation and selected forms of membrane damage. Memory cells alter the speed and magnitude of subsequent responses. Immune responses are regulated because excessive or misdirected activation can injure host tissues. Antibody detection can reflect prior exposure or vaccination rather than active infection.",
    "application": "A fictional test detects an antigen-specific antibody in a person without other case information. Explain why an immune response is evidence of recognition but not necessarily current active infection.",
    "labels": [
      "Innate recognition",
      "Antigen presentation",
      "Clonal selection",
      "Effector and memory response"
    ],
    "question": "Which cells produce secreted antibodies?",
    "options": [
      "Erythrocytes",
      "Platelets",
      "Plasma cells differentiated from B cells",
      "Skeletal muscle cells"
    ],
    "answer": 2,
    "answerExplanation": "Plasma cells are antibody-secreting differentiated B lymphocytes.",
    "sourceLabel": "Microbiology (2016), chapter 18, adaptive immunity.",
    "reference": "https://openstax.org/books/microbiology/pages/18-1-overview-of-specific-adaptive-immunity",
    "activity": "/subjects/microbiology#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "pharmacology-basics",
    "id": "mbbs-y2-m4-sub1",
    "name": "Receptors and signaling",
    "objective": "Compare receptor occupancy, potency, efficacy and agonism.",
    "foundations": "Receptors recognize ligands and convert binding into a functional response. Ionotropic receptors directly regulate ion conductance, G protein-coupled receptors influence intracellular signaling, and enzyme-linked or nuclear receptors act through other mechanisms. Affinity describes binding under defined conditions. Agonists activate a receptor-mediated response, antagonists reduce agonist action, and partial agonists have lower maximal activity than full agonists in a specified system.",
    "mechanism": "For a simplified equilibrium model with independent sites, occupancy equals free ligand concentration divided by the sum of free concentration and Kd. Potency relates to concentration required for a defined effect, while efficacy relates to the attainable effect. Receptor reserve and downstream amplification can separate occupancy from response. Competitive antagonism can shift a response curve under ideal conditions; other mechanisms may alter maximum response. These mathematical concepts do not determine an individual's dose.",
    "application": "For a fictional ligand concentration equal to twice Kd, occupancy is 2/3, about 66.7%. Compare this with a measured biological response of 90% of maximum and explain why occupancy and response may differ.",
    "labels": [
      "Ligand binding",
      "Receptor occupancy",
      "Signal transduction",
      "Functional response"
    ],
    "question": "What is occupancy at free ligand concentration equal to Kd?",
    "options": [
      "0%",
      "100%",
      "The exact same value as efficacy in every system",
      "50%"
    ],
    "answer": 3,
    "answerExplanation": "The stated equilibrium equation gives Kd/(Kd+Kd) = 0.5.",
    "sourceLabel": "Pharmacology for Nurses (2024), section 2.2, exposure and response, foundational background.",
    "reference": "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics",
    "activity": "/subjects/pharmacology#year-1",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m5",
    "id": "mbbs-y2-m5-sub1",
    "name": "Autonomic and cardiovascular drug mechanisms",
    "objective": "Relate autonomic receptor classes to cardiovascular physiological effects.",
    "foundations": "Sympathetic and parasympathetic pathways regulate organ functions through neurotransmitters and receptor families. Adrenergic alpha and beta receptors have subtype-specific distributions and signaling. Muscarinic receptors mediate many parasympathetic effector responses. Nicotinic receptors mediate transmission at autonomic ganglia and neuromuscular junctions, with different receptor subtypes. Cardiovascular effects depend on tissue, receptor expression and physiological state.",
    "mechanism": "Beta-1 signaling contributes to cardiac rate and contractile regulation; alpha-1 signaling often promotes vascular smooth muscle contraction. Muscarinic M2 signaling can slow pacemaker activity. Baroreceptor feedback can modify the overall response to changes in vascular resistance or pressure. A molecule may affect more than one receptor, and selectivity can vary with concentration. Actual therapeutic use involves evidence about indication, contraindications, exposure and patient factors.",
    "application": "Compare fictional changes in cardiac rate and vascular resistance. Use the relationship among output, resistance and arterial pressure to explain why changing one receptor-mediated function does not uniquely determine total circulatory effect.",
    "labels": [
      "Adrenergic targets",
      "Cholinergic targets",
      "Organ response",
      "Feedback"
    ],
    "question": "Which receptor is strongly associated with sympathetic modulation of cardiac rate and contractility?",
    "options": [
      "Beta-1 adrenergic receptor",
      "Retinal photoreceptor only",
      "Nuclear vitamin D receptor only",
      "Hemoglobin"
    ],
    "answer": 0,
    "answerExplanation": "Beta-1 signaling is important in cardiac sympathetic regulation; whole-body responses depend on context.",
    "sourceLabel": "Pharmacology for Nurses (2024), section 2.2, exposure and response, foundational background.",
    "reference": "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics",
    "activity": "/subjects/pharmacology#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m6",
    "id": "mbbs-y2-m6-sub1",
    "name": "Hematology and clinical chemistry",
    "objective": "Interpret red-cell indices and distinguish mechanisms of anemia.",
    "foundations": "Hemoglobin concentration describes the quantity of hemoglobin per blood volume. Mean corpuscular volume estimates average red-cell size, while reticulocytes are young red cells that help assess marrow response. Anemia can reflect reduced production, blood loss or increased destruction. Small cells may be associated with impaired hemoglobin synthesis, while large cells may occur with impaired DNA synthesis or other conditions. Cell size alone is not a diagnosis.",
    "mechanism": "Iron is required for heme synthesis; insufficient available iron can impair hemoglobin production. Ferritin reflects iron storage but may also increase with inflammation. Hemolysis and blood loss can stimulate marrow production when resources and regulatory responses permit. Creatinine and other biochemical results describe different physiological quantities. A diagnosis integrates the blood count, clinical context, additional measurements and trends.",
    "application": "In a fictional blood count, hemoglobin is reduced and MCV is low. Propose impaired hemoglobin synthesis as a mechanism category, but distinguish iron deficiency from alternatives such as thalassemia or inflammatory iron restriction. The exercise does not prescribe supplementation.",
    "labels": [
      "Hemoglobin",
      "Cell size",
      "Marrow response",
      "Contextual interpretation"
    ],
    "question": "Does a low MCV prove iron deficiency?",
    "options": [
      "Yes, without additional data",
      "No, several mechanisms can cause microcytosis",
      "Yes, if saturation is normal",
      "It excludes all hemoglobin disorders"
    ],
    "answer": 1,
    "answerExplanation": "Microcytosis is a pattern and requires additional evidence to distinguish its causes.",
    "sourceLabel": "MSD Manual Professional Edition, Evaluation of Anemia and Iron Deficiency Anemia, accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia",
    "activity": "/subjects/mbbs#entry-mechanism-anemia",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mbbs-y3-m1-sub3",
    "name": "Clinical documentation",
    "objective": "Document findings, timing and uncertainty in a structured fictional clinical record.",
    "foundations": "Clinical documentation preserves information needed for reasoning and continuity. It distinguishes the patient's account, measured observations, clinician interpretation and plan or unresolved issues. Records should specify units, time and relevant context, and corrections should preserve integrity rather than obscure what was originally documented. Structured formats can organize information but do not replace precise observations.",
    "mechanism": "A problem list and assessment synthesize findings while identifying uncertainty. For example, reported breathlessness and a recorded pulse are separate from a hypothesis about their cause. Copying unverified information into a new record can propagate errors. Handover requires explicit ownership of unresolved concerns, and confidentiality and access rules remain important. Real record requirements vary by setting.",
    "application": "Construct a fictional note: reported exertional breathlessness, measured pulse 96 beats/min, time 10:15, cause undetermined. State what is reported, measured and inferred. Do not use real identifying information.",
    "labels": [
      "Reported history",
      "Measured findings",
      "Assessment",
      "Unresolved questions"
    ],
    "question": "Which record best preserves uncertainty?",
    "options": [
      "Definitive diagnosis without evidence",
      "Copy all assumptions as facts",
      "Cause of breathlessness remains undetermined",
      "Omit the time and units"
    ],
    "answer": 2,
    "answerExplanation": "Accurate documentation separates observations from unconfirmed interpretations.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m2",
    "id": "mbbs-y3-m2-sub1",
    "name": "Cardiovascular and respiratory presentations",
    "objective": "Explain airflow limitation and compare obstructive and circulatory mechanisms of breathlessness.",
    "foundations": "Asthma is a heterogeneous condition involving variable respiratory symptoms and variable expiratory airflow limitation, commonly associated with airway inflammation. Airway caliber depends on smooth muscle tone, wall thickness and luminal contents. Chronic airway changes may alter structure. Breathlessness can also result from impaired gas exchange, circulatory dysfunction, anemia or other causes.",
    "mechanism": "Airway narrowing raises resistance; the pressure-flow relationship is affected by airway geometry and flow pattern. Expiratory limitation can increase work of breathing and contribute to air trapping. Inflammatory mechanisms differ among people; a single biomarker or symptom does not define every asthma phenotype. Spirometry measures airflow and volumes under specified conditions, not the complete clinical context. A response to an intervention alone does not establish a universal diagnosis.",
    "application": "A fictional spirometry tracing shows reduced expiratory flow, but other measurements and clinical history are absent. Explain the possible mechanical meaning while identifying why it cannot by itself distinguish every cause of obstruction.",
    "labels": [
      "Airway caliber",
      "Expiratory resistance",
      "Work of breathing",
      "Clinical interpretation"
    ],
    "question": "Which feature is most directly related to obstructive airflow limitation?",
    "options": [
      "Increased hemoglobin concentration alone",
      "Increased bone density",
      "Reduced renal filtration alone",
      "Increased resistance to airflow"
    ],
    "answer": 3,
    "answerExplanation": "Airway obstruction increases resistance to airflow and can limit expiration.",
    "sourceLabel": "MSD Manual Professional Edition, Asthma, pathophysiology; accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/pulmonary-disorders/asthma-and-related-disorders/asthma",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m3",
    "id": "mbbs-y3-m3-sub5",
    "name": "Fluid and pain physiology",
    "objective": "Explain fluid compartments, perfusion and pain signaling in surgical physiology.",
    "foundations": "Total body water is distributed between intracellular and extracellular compartments. Plasma and interstitial fluid are extracellular subdivisions. Solute gradients and membrane properties influence water movement. Tissue injury can produce inflammatory mediators, edema and nociceptor activation. Pain is a complex sensory and emotional experience; intensity does not uniquely quantify tissue damage.",
    "mechanism": "Hydrostatic pressure, oncotic forces, endothelial permeability and lymphatic drainage affect fluid distribution. Changes in circulating volume can alter venous return and cardiac output. Nociceptive signals travel via peripheral afferents and spinal pathways, but modulation at peripheral and central levels influences perceived pain. Inflammatory mediators can sensitize nociceptors. Real perioperative fluid and analgesia decisions depend on clinical circumstances and qualified supervision.",
    "application": "In a fictional injury model, increased local vascular permeability produces interstitial edema despite unchanged total body water. Explain redistribution rather than assuming that edema proves whole-body fluid excess.",
    "labels": [
      "Fluid compartments",
      "Vascular exchange",
      "Nociception",
      "Integrated response"
    ],
    "question": "Does edema necessarily mean total body water has increased?",
    "options": [
      "No, redistribution can contribute",
      "Yes, always",
      "Only if pain is absent",
      "Edema has no relation to fluid distribution"
    ],
    "answer": 0,
    "answerExplanation": "Interstitial fluid can increase through redistribution and altered drainage even without a proportional total-water increase.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), human organ physiology; chapters 17–26, background reading.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m4",
    "id": "mbbs-y3-m4-sub1",
    "name": "Growth and development",
    "objective": "Interpret pediatric growth trajectories and explain standardized comparison.",
    "foundations": "Growth assessment uses measurements such as weight, length or height and sometimes head circumference, interpreted against age-appropriate standards. Length in a recumbent infant and standing height are different measurement procedures. Weight-for-age, height-for-age and weight-for-length or height describe different aspects of growth. A z-score expresses a standardized position relative to a reference distribution, using the relevant reference method.",
    "mechanism": "Growth reflects nutrition, endocrine signaling, genetics, illness and environment. Measurement errors, age recording and technique can alter apparent trajectories. Serial measurements provide evidence of change, but growth and developmental assessment address different questions. A standardized score is not a complete diagnosis. Appropriate charts, measurement methods and qualified follow-up are essential when interpreting real observations.",
    "application": "A fictional growth record has an unexpected decrease in measured length between two close visits. Before attributing it to biology, consider measurement technique, data entry and timing. Explain why serial quality-controlled observations are valuable.",
    "labels": [
      "Measurement",
      "Appropriate reference",
      "Trajectory",
      "Context"
    ],
    "question": "Why should the correct age and measurement method be recorded?",
    "options": [
      "They guarantee the diagnosis",
      "They affect standardized comparison and interpretation",
      "They eliminate all measurement error",
      "They are irrelevant to growth"
    ],
    "answer": 1,
    "answerExplanation": "Reference comparisons depend on valid inputs and appropriate measurement methods.",
    "sourceLabel": "WHO Child Growth Standards, public standards and educational descriptions, accessed 2026-12-07.",
    "reference": "https://www.who.int/tools/child-growth-standards/",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m5",
    "id": "mbbs-y3-m5-sub2",
    "name": "Pregnancy adaptation",
    "objective": "Explain maternal cardiovascular, renal and respiratory adaptation during pregnancy.",
    "foundations": "Pregnancy produces systemic physiological adaptations that support maternal and fetal requirements. Plasma volume and cardiac output generally rise, while changes in vascular resistance and heart rate contribute to the circulatory response. Red-cell mass also changes, but plasma expansion may exceed it, affecting measured hemoglobin concentration. Renal blood flow and filtration typically change during pregnancy. Respiratory adaptations support altered gas exchange demands.",
    "mechanism": "Placental exchange depends on maternal and fetal circulations and placental structure. Hormones and mechanical changes influence metabolism, vascular tone and respiratory physiology. A measured concentration may change through dilution rather than an equivalent change in total body amount. Physiological adaptation and pathology can overlap in presentation; interpretation must account for gestational stage and clinical findings. Current antenatal management is beyond this foundational lesson.",
    "application": "A fictional model increases plasma volume more than red-cell mass. Predict a decline in measured hemoglobin concentration despite increased total red-cell mass. Explain why concentration and total quantity are distinct.",
    "labels": [
      "Maternal volume",
      "Cardiac output",
      "Renal and respiratory adaptation",
      "Placental exchange"
    ],
    "question": "Can a concentration decrease when total quantity rises?",
    "options": [
      "No, by definition",
      "Only after delivery",
      "Yes, if distribution volume increases sufficiently",
      "Only when no blood is present"
    ],
    "answer": 2,
    "answerExplanation": "Concentration is amount divided by volume, so changes in volume can alter it independently of amount.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), reproductive and developmental physiology, chapters 27–28; textbook index consulted.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m6",
    "id": "mbbs-y3-m6-sub1",
    "name": "ECG and imaging principles",
    "objective": "Interpret ECG components and distinguish electrical from anatomical measurements.",
    "foundations": "An electrocardiogram records voltage differences generated by cardiac electrical activity. The P wave represents atrial depolarization, QRS complex primarily ventricular depolarization, and T wave ventricular repolarization. Intervals and morphology depend on conduction, lead orientation and recording quality. Electrical events are related to mechanical contraction but do not measure it directly. Imaging represents anatomy or function using modality-specific signals.",
    "mechanism": "Different ECG leads view electrical vectors from different orientations. Wave amplitudes and polarity vary with direction and distance as well as tissue characteristics. An ECG finding must be interpreted in context of symptoms, timing, technical factors and other data. Ultrasound can assess movement and blood-flow-related quantities, while radiography and cross-sectional modalities provide other kinds of anatomical evidence. Each measurement has limitations.",
    "application": "In a fictional tracing, organized QRS complexes are present but no mechanical measurements are supplied. Explain why you cannot calculate stroke volume or establish effective circulation from the ECG alone.",
    "labels": [
      "Atrial depolarization",
      "Ventricular depolarization",
      "Ventricular repolarization",
      "Mechanical correlation"
    ],
    "question": "What does the QRS complex primarily represent?",
    "options": [
      "Ventricular filling volume",
      "Atrial mechanical pressure",
      "Arterial oxygen content",
      "Ventricular depolarization"
    ],
    "answer": 3,
    "answerExplanation": "The QRS is an electrical depolarization event, not a measurement of pumping.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), human organ physiology; chapters 17–26, background reading.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/subjects/anatomy#entry-cardiac-conduction",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "mbbs-y4-m1-sub1",
    "name": "Cardiology and pulmonology",
    "objective": "Explain heart failure mechanisms, congestion and the meaning of ejection fraction.",
    "foundations": "Heart failure is a clinical syndrome in which cardiac structural or functional abnormalities contribute to inadequate output and/or elevated filling pressures. Left-sided dysfunction may contribute to pulmonary congestion; right-sided dysfunction can contribute to systemic venous congestion. Ejection fraction is stroke volume divided by end-diastolic volume, expressed as a fraction or percentage. Heart failure can occur with reduced or preserved ejection fraction.",
    "mechanism": "Altered contraction, relaxation and ventricular stiffness can affect output and pressures. Neurohormonal compensation may support perfusion initially while changing fluid retention and vascular tone. Congestion can arise from pressure and volume interactions; reduced renal perfusion or venous congestion may further alter renal function. Ejection fraction describes a proportion and cannot independently determine cardiac output or the full syndrome.",
    "application": "In a fictional ventricle with end-diastolic volume 120 mL and end-systolic volume 60 mL, stroke volume is 60 mL and EF 50%. A smaller ventricle ejecting 40 of 80 mL has the same EF but lower stroke volume.",
    "labels": [
      "Ventricular filling",
      "Ejection",
      "Congestion",
      "Compensation"
    ],
    "question": "Can two ventricles with equal ejection fraction have different stroke volumes?",
    "options": [
      "Yes, end-diastolic volumes can differ",
      "No, EF uniquely determines output",
      "Only if heart rate is zero",
      "Only in children"
    ],
    "answer": 0,
    "answerExplanation": "EF is a ratio; the absolute ejected volume also depends on the filling volume.",
    "sourceLabel": "MSD Manual Professional Edition, Overview of Heart Failure, pathophysiology; accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/overview-of-heart-failure",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m2",
    "id": "mbbs-y4-m2-sub2",
    "name": "Trauma and fracture principles",
    "objective": "Explain fracture biomechanics and soft tissue injury considerations.",
    "foundations": "A fracture disrupts bone continuity when load exceeds its structural capacity. Loads may be compressive, tensile, bending or torsional. Bone strength reflects material properties, cross-sectional geometry and architecture. Fracture patterns describe geometry, but surrounding tissue, blood supply, nerve function and mechanical environment also influence injury consequences. A closed injury can still involve substantial soft-tissue damage.",
    "mechanism": "Healing can involve hematoma, inflammatory signaling, reparative tissue and remodeling. Osteoblasts form bone matrix and osteoclasts resorb bone; coordinated turnover contributes to adaptation. Mechanical stability and perfusion influence healing mechanisms. Elevated pressure within a closed fascial compartment can compromise tissue perfusion, illustrating why the visible bone injury does not capture every relevant physiological concern. Actual injury assessment requires qualified urgent clinical judgment where indicated.",
    "application": "Compare fictional bone models subjected to bending versus torsion. Identify why the same material can fail differently depending on load direction and geometry. Do not infer an injury's full severity from a simulated image.",
    "labels": [
      "Load and geometry",
      "Bone failure",
      "Soft-tissue context",
      "Repair"
    ],
    "question": "Does a closed fracture exclude important soft-tissue injury?",
    "options": [
      "Yes, always",
      "No",
      "Only in the upper limb",
      "Only in children"
    ],
    "answer": 1,
    "answerExplanation": "Absence of an open wound does not establish the condition of underlying vessels, nerves or tissues.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), tissue architecture and skeletal anatomy, chapters 4, 6.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/6-3-bone-structure",
    "activity": "/subjects/anatomy#year-1",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m3",
    "id": "mbbs-y4-m3-sub1",
    "name": "Maternal complications and neonatal adaptation",
    "objective": "Explain placental exchange, maternal circulatory disturbances and neonatal adaptation.",
    "foundations": "Placental exchange depends on maternal perfusion, fetal blood flow, exchange area and barrier properties. Maternal and fetal blood normally remain in separate circulatory spaces. Maternal vascular and metabolic disturbances may influence the fetal environment through multiple mechanisms. Pregnancy complications have heterogeneous causes and cannot be established by one physiological change alone.",
    "mechanism": "After birth, lung expansion and changes in oxygenation reduce pulmonary vascular resistance, while interruption of placental flow changes systemic circulation. Pressure changes support transition away from fetal shunts, including functional closure of the foramen ovale as atrial pressure relationships change. Neonatal adaptation is dynamic and differs with developmental maturity. Clinical observations require gestational and temporal context.",
    "application": "A fictional diagram compares fetal blood flow that bypasses much of the pulmonary circuit with postnatal flow through the lungs. Explain why the circulatory pressure relationships change. No neonatal assessment or management decisions are implied.",
    "labels": [
      "Maternal perfusion",
      "Placental exchange",
      "Fetal circulation",
      "Neonatal adaptation"
    ],
    "question": "Why does pulmonary blood flow increase following normal neonatal transition?",
    "options": [
      "The placenta becomes the main postnatal gas exchanger",
      "All cardiac valves remain permanently closed",
      "Lung expansion and oxygenation reduce pulmonary vascular resistance",
      "The lungs stop receiving blood"
    ],
    "answer": 2,
    "answerExplanation": "Changes in pulmonary vascular resistance facilitate blood flow through the newly ventilated lungs.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), reproductive and developmental physiology, chapters 27–28; textbook index consulted.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m4",
    "id": "mbbs-y4-m4-sub2",
    "name": "Stroke and seizure mechanisms",
    "objective": "Distinguish ischemic stroke from seizure mechanisms and relate deficits to neural pathways.",
    "foundations": "Ischemic stroke arises from interruption of cerebral blood supply causing focal tissue injury. The pattern of dysfunction depends on the affected vascular territory and neural structures. Hemorrhagic stroke involves bleeding and has a different initiating mechanism. A seizure involves abnormal neuronal activity, with presentations ranging from focal sensory or motor phenomena to impaired awareness. These categories can overlap in some clinical situations.",
    "mechanism": "Interrupted blood flow can impair oxygen and glucose delivery, causing ATP depletion, ionic dysregulation and cell injury. Seizure activity reflects disturbed excitability and synchronization within neural networks. A focal deficit may involve cortical, subcortical or brainstem structures; time course and associated findings matter. Some seizure-related phenomena can resemble other neurological presentations. Sudden neurological symptoms require prompt qualified emergency evaluation in actual practice.",
    "application": "In a fictional localization exercise, compare a vascular-territory deficit with transient repetitive motor activity. Describe different plausible mechanisms and what information remains needed rather than diagnosing from this description.",
    "labels": [
      "Cerebral blood supply",
      "Cellular metabolism",
      "Neural pathways",
      "Observed deficit"
    ],
    "question": "What is the initiating mechanism in ischemic stroke?",
    "options": [
      "A primary increase in bone density",
      "A failure of intestinal absorption alone",
      "Normal physiological sleep",
      "Insufficient blood supply to brain tissue"
    ],
    "answer": 3,
    "answerExplanation": "Ischemia deprives tissue of adequate blood supply relative to metabolic requirements.",
    "sourceLabel": "MSD Manual Professional Edition, Ischemic Stroke, pathophysiology; accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m5",
    "id": "mbbs-y4-m5-sub1",
    "name": "Ophthalmology",
    "objective": "Trace optical focusing, retinal transduction and visual pathway organization.",
    "foundations": "The cornea and lens focus light onto the retina. Iris and pupil influence light entry, while lens shape changes contribute to accommodation. Retinal rods are highly sensitive in low-light conditions; cones support color vision and high-acuity vision in suitable conditions. Retinal signals are processed by interconnected cells before ganglion-cell axons form the optic nerve.",
    "mechanism": "Phototransduction converts light absorption into changes in photoreceptor membrane potential. Fibers from nasal hemiretina cross in the optic chiasm; subsequent pathways carry information about contralateral visual fields toward thalamic and cortical structures. Visual impairment can arise from optical focusing, retinal transduction, optic nerve conduction or central processing. Similar complaints can therefore have different localizations.",
    "application": "In a fictional optical model, the retinal image is blurred even though neural pathways are intact. Contrast this with intact focusing but impaired retinal signal processing. Both can reduce visual function through different stages.",
    "labels": [
      "Optical focusing",
      "Photoreceptors",
      "Optic pathways",
      "Cortical processing"
    ],
    "question": "Which structure contains rods and cones?",
    "options": [
      "Retina",
      "Cornea",
      "Iris",
      "Optic chiasm"
    ],
    "answer": 0,
    "answerExplanation": "Photoreceptors reside in the retinal tissue, whereas the cornea and lens focus light.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), nervous tissue and sensory physiology, chapters 12, 14.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m6",
    "id": "mbbs-y4-m6-sub4",
    "name": "Anesthesia principles",
    "objective": "Distinguish anesthetic goals and physiological variables requiring professional monitoring.",
    "foundations": "Anesthesia encompasses selected goals such as analgesia, unconsciousness, amnesia and immobility depending on the technique and context. Local and regional anesthesia affect neural transmission in targeted regions, whereas general anesthesia involves broader changes in central nervous system function. Sedation and general anesthesia are not identical states. Drug effects can influence respiratory drive, airway function and circulatory regulation.",
    "mechanism": "Ventilation, oxygenation, circulation and level of responsiveness describe different aspects of physiology. Pulse oximetry estimates saturation but does not directly measure ventilation or arterial carbon dioxide. Capnography represents exhaled carbon dioxide over time and has limitations related to ventilation, perfusion and equipment. ECG records electrical activity, not blood flow. Actual anesthetic selection, airway interventions, monitoring requirements and dosing require trained professionals and current protocols.",
    "application": "A fictional display shows stable oxygen saturation but changing exhaled carbon dioxide. Explain why these measurements represent different aspects of gas exchange and ventilation rather than treating one as proof of the other's normality.",
    "labels": [
      "Neural effect",
      "Ventilation",
      "Oxygenation",
      "Circulation"
    ],
    "question": "Does pulse oximetry directly measure ventilation?",
    "options": [
      "Yes, it directly measures carbon dioxide",
      "No, it estimates oxygen saturation",
      "Yes, it measures tidal volume",
      "It measures cardiac output"
    ],
    "answer": 1,
    "answerExplanation": "Saturation is distinct from ventilation and carbon dioxide elimination.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), human organ physiology; chapters 17–26, background reading.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "population-health",
    "id": "mbbs-y5-m1-sub3",
    "name": "Screening and prevention",
    "objective": "Distinguish screening from diagnosis and evaluate the role of prevalence.",
    "foundations": "Screening seeks to identify people who may have a condition or increased risk within a defined population, often before symptoms. Diagnostic evaluation addresses a clinical question for an individual. A positive screening result may require further evaluation; it is not itself a confirmed diagnosis. Sensitivity and specificity describe test performance relative to a reference definition. Predictive values depend on the population's condition frequency.",
    "mechanism": "Screening benefit depends on disease natural history, test validity, effective follow-up, treatment benefits and possible harms. False positives may lead to unnecessary concern or testing, while false negatives can provide false reassurance. Lead-time bias can make survival from diagnosis appear longer without changing the time of death; overdiagnosis identifies conditions that would not have caused harm during a person's lifetime. Appropriate programme evaluation examines patient-relevant outcomes.",
    "application": "A fictional test has 90% sensitivity, 95% specificity and prevalence 1% in 10,000 people: expected true positives 90, false positives 495, PPV about 15.4%. Compare this with a higher-prevalence setting.",
    "labels": [
      "Population selection",
      "Test result",
      "Follow-up",
      "Health outcomes"
    ],
    "question": "Why can PPV be low despite high specificity in a low-prevalence population?",
    "options": [
      "Specificity mathematically equals prevalence",
      "All positives are necessarily true",
      "False positives may outnumber true positives",
      "Sensitivity must be zero"
    ],
    "answer": 2,
    "answerExplanation": "The much larger group without the condition may generate more false positives even with a small false-positive proportion.",
    "sourceLabel": "CDC Field Epidemiology Manual, Collecting Data (2024) and chapters index.",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/collecting-data.html",
    "activity": "/simulations/microbiology/diagnostic-values",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m2",
    "id": "mbbs-y5-m2-sub2",
    "name": "Confidence intervals",
    "objective": "Explain confidence intervals and distinguish precision from causal validity.",
    "foundations": "An estimate summarizes information from a sample, such as a mean difference or risk ratio. Sampling variability means another sample can yield a different estimate. A confidence interval is constructed by a procedure designed to attain specified long-run coverage under stated assumptions. A narrower interval indicates greater statistical precision under those assumptions, not automatic absence of bias.",
    "mechanism": "For a conventional 95% confidence interval, repeated sampling and interval construction would cover the true parameter in approximately 95% of repetitions if the model assumptions hold. An interval may exclude a null value while the effect remains clinically small. Systematic error, confounding, measurement limitations and selective reporting are not automatically represented by the interval. Relative effects also require baseline risk for interpretation.",
    "application": "In fictional studies, estimate A has risk ratio 0.8 with interval 0.6–1.1; B has 0.8 with interval 0.76–0.84. B is more statistically precise under its assumptions; neither estimate alone establishes causal validity or applicability.",
    "labels": [
      "Estimate",
      "Sampling variability",
      "Confidence interval",
      "Context and bias"
    ],
    "question": "Does a narrow confidence interval guarantee an unbiased estimate?",
    "options": [
      "Yes, always",
      "Only for a risk ratio",
      "Only if the interval excludes one",
      "No"
    ],
    "answer": 3,
    "answerExplanation": "Precision and systematic bias are distinct; confidence intervals generally address modeled sampling uncertainty.",
    "sourceLabel": "CDC Field Epidemiology Manual, Collecting Data (2024) and chapters index.",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/collecting-data.html",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m3",
    "id": "mbbs-y5-m3-sub2",
    "name": "Chronic disease prevention",
    "objective": "Distinguish prevention levels and explain population-based prevention.",
    "foundations": "Primary prevention seeks to reduce the occurrence of disease or injury. Secondary prevention identifies conditions earlier where timely action can improve outcomes. Tertiary prevention aims to reduce complications and improve function after a condition is present. Community and family medicine link prevention with accessible services, continuity, personal circumstances and population needs.",
    "mechanism": "A preventive programme may act on environmental exposures, individual behaviors, social conditions or health-service delivery. Benefits and burdens differ across groups. Measures such as incidence, event rates, coverage and completion of follow-up can assess different aspects of effectiveness. A higher count of detected cases may reflect improved ascertainment rather than worsening incidence. Recommendations require current evidence and local programme verification.",
    "application": "In a fictional community project, safer public walking environments aim to reduce future risk, early detection aims to identify disease earlier, and rehabilitation aims to reduce disability. Classify the three actions by prevention level and consider access barriers.",
    "labels": [
      "Primary prevention",
      "Secondary prevention",
      "Tertiary prevention",
      "Evaluation"
    ],
    "question": "Which level aims to reduce complications of established disease?",
    "options": [
      "Tertiary prevention",
      "Primary prevention only",
      "Secondary prevention only",
      "No prevention category"
    ],
    "answer": 0,
    "answerExplanation": "Tertiary prevention addresses impact and complications once disease is established.",
    "sourceLabel": "WHO Primary health care fact sheet, accessed 2026-12-07.",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/primary-health-care",
    "activity": "/subjects/mbbs#entry-mbbs-disease-frequency-and-study-design",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m4",
    "id": "mbbs-y5-m4-sub2",
    "name": "Health economics",
    "objective": "Interpret opportunity cost, efficiency and equity in healthcare resource allocation.",
    "foundations": "Health economics examines choices when resources are limited. Opportunity cost is the value of the best alternative forgone when resources are committed. Cost-effectiveness compares incremental cost and incremental outcome between alternatives; the outcome may be measured in disease-specific units or broader health measures. Budget impact addresses affordability for a particular payer and time horizon, which is not the same as cost-effectiveness.",
    "mechanism": "An incremental cost-effectiveness ratio is a difference in cost divided by a difference in effect under a stated perspective and model. Uncertainty in costs, outcomes and assumptions affects comparisons. Efficiency alone does not guarantee equity: an intervention may deliver overall benefits yet leave underserved groups with limited access. Local priorities and ethically legitimate decision processes matter.",
    "application": "A fictional education programme costs 1,000 extra resource units and produces 20 extra completed assessments. Incremental cost per additional completed assessment is 50 units. The calculation does not establish value without considering alternative uses and whether completion reflects meaningful outcomes.",
    "labels": [
      "Resources",
      "Alternatives",
      "Incremental cost and outcome",
      "Equity"
    ],
    "question": "What is the opportunity cost of choosing an option?",
    "options": [
      "Its purchase price alone in every case",
      "Value of the best alternative forgone",
      "The number of patients only",
      "A statistical confidence interval"
    ],
    "answer": 1,
    "answerExplanation": "Opportunity cost concerns the next-best use of limited resources.",
    "sourceLabel": "WHO Primary health care fact sheet, accessed 2026-12-07.",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/primary-health-care",
    "activity": "/subjects/mbbs#entry-mbbs-bhutan-health-equity",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m5",
    "id": "mbbs-y5-m5-sub2",
    "name": "Consent and capacity",
    "objective": "Distinguish voluntary informed decisions from capacity and professional responsibility.",
    "foundations": "Informed decision-making requires communication of relevant information, understanding and voluntary choice. Capacity relates to a person's ability to make a particular decision at a particular time under applicable legal standards; it is not synonymous with agreeing with a clinician. Communication barriers and disabilities should not automatically be mistaken for incapacity. Where questions arise, qualified assessment and local law govern next steps.",
    "mechanism": "Ethical deliberation considers autonomy, benefit, harm and fairness. Supporting understanding can include accessible language, appropriate interpretation and time for questions. A refusal may reflect values or priorities rather than misunderstanding. Emergency exceptions, surrogate decision-making and documentation requirements vary by jurisdiction. Learners must recognize limits of their roles and avoid deciding capacity or consent independently in actual cases.",
    "application": "In a fictional conversation, a person declines a suggested option after explaining its possible consequences. Identify why disagreement alone does not prove incapacity and why respectful dialogue and professional assessment remain important.",
    "labels": [
      "Information",
      "Understanding",
      "Voluntariness",
      "Decision-specific assessment"
    ],
    "question": "Does refusal of a recommended option alone establish incapacity?",
    "options": [
      "Yes, always",
      "Only if the option is common",
      "No",
      "Only if the person is an adult"
    ],
    "answer": 2,
    "answerExplanation": "Capacity and agreement are distinct; refusal alone does not establish inability to decide.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/academic-standards",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y5-m6",
    "id": "mbbs-y5-m6-sub3",
    "name": "Data management",
    "objective": "Design a reproducible synthetic-data project and explain privacy safeguards.",
    "foundations": "A research dataset requires a clear data dictionary specifying variables, units, permissible values, collection context and missing-value conventions. Provenance records how data were obtained and transformed. De-identification and aggregation can reduce privacy risk but may not remove it entirely. Research involving identifiable human information is governed by ethical, institutional and jurisdictional requirements.",
    "mechanism": "Reproducibility improves when analysis code, data transformations, version information and assumptions are documented. Missing observations can arise for different reasons and may introduce bias. Distinguish missing values from true zeros. Prespecification reduces some selective-analysis risks, while transparent reporting of deviations helps readers assess credibility. The Declaration of Helsinki addresses human-participant research including identifiable data; actual projects require appropriate review.",
    "application": "Create a fictional dataset of five synthetic measurements with one missing observation. Document the units and missing-value convention and explain why replacing missing with zero without justification can distort results. No patient information should be collected in MedRig.",
    "labels": [
      "Data dictionary",
      "Provenance",
      "Quality checks",
      "Reproducible analysis"
    ],
    "question": "Why must missing values be distinguished from zero?",
    "options": [
      "They are always identical",
      "Zero always means missing",
      "Missing values eliminate bias",
      "They represent different information and affect analysis differently"
    ],
    "answer": 3,
    "answerExplanation": "Zero is a valid measured value in some contexts; missing indicates absence of an observation.",
    "sourceLabel": "World Medical Association, Declaration of Helsinki (October 2024), human-participant research ethics.",
    "reference": "https://www.wma.net/policies-post/wma-declaration-of-helsinki/",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-transition",
    "id": "mbbs-y6-m1-sub1",
    "name": "Structured handover",
    "objective": "Construct a structured simulated handover with clear unresolved issues.",
    "foundations": "Handover transfers relevant information and responsibility between care teams. A structure such as situation, background, assessment and recommendation or request can help organize a concise exchange. The situation describes the immediate concern; background gives relevant context; assessment distinguishes observations and interpretation; the final component communicates unresolved needs and responsibility. Handover is a communication process, not a substitute for clinical evaluation.",
    "mechanism": "Information loss can occur through omissions, ambiguous abbreviations, outdated records and assumptions about who will act. Closed-loop communication helps clarify what was received and understood. Medication discrepancies require reconciliation rather than automatic changes. Accurate time, sources and uncertainty support continuity. Actual escalation and clinical decisions must follow authorized local procedures.",
    "application": "For a fictional handover, state: a new symptom was reported, the time and measurement are documented, the cause is uncertain, and qualified review is requested. Identify which facts are established and what the receiving team needs to confirm.",
    "labels": [
      "Situation",
      "Background",
      "Assessment",
      "Request and confirmation"
    ],
    "question": "What should a handover include when a finding is unexplained?",
    "options": [
      "The observation, uncertainty and need for appropriate review",
      "A definitive diagnosis regardless of evidence",
      "Only the suspected cause",
      "No information until certainty is achieved"
    ],
    "answer": 0,
    "answerExplanation": "Uncertainty is relevant clinical information and should not be disguised as certainty.",
    "sourceLabel": "WHO Medication safety in transitions of care (2019), WHO/UHC/SDS/2019.9.",
    "reference": "https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m2",
    "id": "mbbs-y6-m2-sub1",
    "name": "Multimorbidity",
    "objective": "Integrate metabolic, renal and cardiovascular mechanisms in multimorbidity reasoning.",
    "foundations": "Diabetes involves elevated glucose related to inadequate effective insulin action. Chronic metabolic disturbances can be associated with vascular, renal and neural injury, but individual trajectories vary. Kidney function influences solute handling and exposure to substances; cardiovascular function influences tissue perfusion. Coexisting disease can change the meaning of symptoms, measurements and treatment burdens.",
    "mechanism": "Persistent hyperglycemia can alter proteins and cellular pathways, while vascular risk reflects multiple biological and environmental factors. Renal dysfunction can affect fluid balance and handling of medicines or metabolites. An isolated abnormal value does not identify all contributing mechanisms. Longitudinal observations and patient goals help clarify which concerns are new and which are established. Clinical management requires individual assessment and current evidence.",
    "application": "In a fictional person with metabolic disease and reduced kidney function, compare possible mechanisms for fatigue: altered oxygen delivery, metabolic disturbance, medication-related effects or unrelated conditions. State evidence needed to distinguish these rather than selecting treatment.",
    "labels": [
      "Metabolic regulation",
      "Vascular function",
      "Renal handling",
      "Integrated interpretation"
    ],
    "question": "Why can comorbid renal dysfunction change interpretation of a medicine response?",
    "options": [
      "It never affects exposure",
      "It may alter exposure and physiological context",
      "Every medicine is eliminated identically",
      "A disease label determines an exact response"
    ],
    "answer": 1,
    "answerExplanation": "Renal function and other physiological factors can influence disposition and response.",
    "sourceLabel": "MSD Manual Professional Edition, Overview of Diabetes Mellitus, mechanisms; accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/overview-of-diabetes-mellitus",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m3",
    "id": "mbbs-y6-m3-sub2",
    "name": "Shock and respiratory failure mechanisms",
    "objective": "Compare respiratory and circulatory failure using synthetic oxygen-transport quantities.",
    "foundations": "Respiratory failure involves inadequate gas exchange, including impaired oxygenation, ventilation or both. Circulatory failure involves insufficient perfusion or oxygen delivery/utilization relative to tissue needs. A person can have adequate arterial saturation but reduced blood flow or hemoglobin concentration; conversely, normal output does not guarantee adequate oxygen content. Multiple physiological failures can occur together.",
    "mechanism": "Arterial oxygen content is approximately 1.34 × Hb × saturation plus dissolved oxygen, where Hb is in g/dL, saturation is a fraction and the result is mL O2/dL; dissolved oxygen is often small under ordinary conditions. Global oxygen delivery multiplies content by flow with unit conversion. If content is 15 mL/dL and flow 4 L/min, calculated delivery is 600 mL/min. Regional perfusion, extraction and measurement uncertainty are omitted.",
    "application": "In a fictional model, flow remains 4 L/min but oxygen content falls to 12 mL/dL; delivery falls to 480 mL/min. This illustrates a mechanism, not a threshold for diagnosis or resuscitation. Actual deterioration requires immediate qualified evaluation.",
    "labels": [
      "Ventilation and gas exchange",
      "Oxygen content",
      "Blood flow",
      "Tissue oxygen delivery"
    ],
    "question": "What is calculated delivery with content 12 mL/dL and flow 4 L/min?",
    "options": [
      "48 mL/min",
      "12 mL/min",
      "480 mL/min",
      "4 mL/min"
    ],
    "answer": 2,
    "answerExplanation": "4 L/min equals 40 dL/min; 12 × 40 = 480 mL/min.",
    "sourceLabel": "MSD Manual Professional Edition, Shock, pathophysiology; accessed 2026-12-07.",
    "reference": "https://www.msdmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m4",
    "id": "mbbs-y6-m4-sub1",
    "name": "Ethical dilemmas",
    "objective": "Apply ethical reasoning to conflicting values without inventing local rules.",
    "foundations": "Ethical dilemmas arise when important values or responsibilities appear to conflict, for example privacy and protection from harm or individual preferences and fair resource allocation. Identify relevant facts, affected people and uncertainty before selecting an interpretation. Respectful communication seeks the individual's values rather than assuming them from demographic characteristics.",
    "mechanism": "A reasoned analysis identifies available options, potential benefits and harms, relevant professional duties and verified legal constraints. Consultation may be necessary when obligations are unclear. The least intrusive effective approach may be relevant in privacy conflicts, but no single principle decides every case. Documentation should explain reasoning and preserve confidentiality. A student must not make unauthorized decisions in real practice.",
    "application": "In a fictional case, a relative requests confidential information. Identify what authorization, patient preference, professional duty and local rule questions must be resolved rather than deciding that family relationship alone permits disclosure.",
    "labels": [
      "Facts",
      "Values and duties",
      "Options and consultation",
      "Justified reasoning"
    ],
    "question": "Does family relationship alone establish authority to receive confidential information?",
    "options": [
      "Yes, in every case",
      "Only if the relative is older",
      "Only if the student agrees",
      "No"
    ],
    "answer": 3,
    "answerExplanation": "Authority depends on patient permission or other applicable lawful and professional grounds.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), educational framework.",
    "reference": "https://www.who.int/publications/i/item/9789241501958",
    "activity": "/academic-standards",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m5",
    "id": "mbbs-y6-m5-sub3",
    "name": "Discharge planning concepts",
    "objective": "Identify the information needs of a coordinated fictional discharge transition.",
    "foundations": "Discharge transitions link inpatient or facility care with the person's home environment and ongoing services. Relevant information includes the reason for care, unresolved concerns, medicines, functional abilities, equipment or support needs and responsibility for follow-up. Patient education should be accessible and checked for understanding. A documented referral does not prove that the destination service is available or that the referral was completed.",
    "mechanism": "Medicine reconciliation addresses discrepancies across records. Nursing observations, pharmacy knowledge, rehabilitation assessment and medical reasoning may provide complementary information. Barriers involving transport, costs, communication, mobility or caregiving can affect continuity. Closed-loop communication helps establish that information was received and responsibilities are understood. Actual discharge decisions belong to authorized professionals and depend on current local requirements.",
    "application": "In a fictional transition, the person has limited mobility and one medication discrepancy. Identify what should be clarified by relevant team members and how an unresolved concern should be documented. Do not make an actual discharge or medication decision.",
    "labels": [
      "Patient goals",
      "Functional needs",
      "Medication reconciliation",
      "Follow-up coordination"
    ],
    "question": "What does a documented referral alone prove?",
    "options": [
      "A referral was recorded, not necessarily completed",
      "All follow-up occurred",
      "The service is guaranteed available",
      "No further communication is needed"
    ],
    "answer": 0,
    "answerExplanation": "Completion and service availability need confirmation rather than assumption.",
    "sourceLabel": "WHO Medication safety in transitions of care (2019), WHO/UHC/SDS/2019.9.",
    "reference": "https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9",
    "activity": "/subjects/nursing#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y6-m6",
    "id": "mbbs-y6-m6-sub2",
    "name": "Evidence appraisal",
    "objective": "Appraise evidence and communicate applicability in an integrated fictional case.",
    "foundations": "Evidence appraisal begins by matching a question to an appropriate study design. Examine population, exposure or intervention, comparator, outcome definitions and follow-up. Evaluate selection, measurement, confounding and missing-data risks. A systematic review may increase access to evidence but its conclusions depend on search quality, included studies and synthesis assumptions. Guidelines add considerations about values, feasibility and context.",
    "mechanism": "Quantitative estimates require magnitude, uncertainty and baseline risk. Statistical significance does not establish clinical importance. Evidence from a particular population may not apply directly to different ages, settings or comorbidities. Distinguish the authors' conclusions from what the methods and data support. In clinical learning, current verified guidance and qualified supervision matter in addition to literature appraisal.",
    "application": "A fictional study estimates a risk ratio of 0.75. At baseline risk 20%, the corresponding comparison risk under a constant-relative-effect assumption is 15%, absolute difference 5 percentage points. At baseline risk 4%, it is 3%, difference 1 point. Explain applicability limits.",
    "labels": [
      "Clinical question",
      "Study validity",
      "Effect and uncertainty",
      "Applicability"
    ],
    "question": "Why compare absolute effects alongside relative effects?",
    "options": [
      "Relative risk equals absolute difference",
      "Baseline risk changes the absolute difference",
      "Baseline risk is always identical",
      "Absolute risk proves causality"
    ],
    "answer": 1,
    "answerExplanation": "A constant relative effect can yield very different absolute differences across baseline risks.",
    "sourceLabel": "CDC Field Epidemiology Manual, Collecting Data (2024) and chapters index.",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/collecting-data.html",
    "activity": "/subjects/mbbs#entry-mbbs-risk-and-statistical-uncertainty",
    "diagramKind": "comparison"
  }
];
