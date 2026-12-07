import type {DetailedChapter} from "@/lib/content/detailed-chapters";
/** Original clinical foundations; draft material, not clinical practice authorization. */
export const MBBS_CLINICAL_FOUNDATIONS:DetailedChapter[]=[
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mbbs-clin-y3-m1-s1",
    "name": "History taking",
    "objective": "Construct a clinical history that preserves the patient's account, time course and context.",
    "foundations": "A clinical history starts with the person's own description of their concern. Relevant dimensions include onset, evolution, location, quality, associated features, aggravating or relieving circumstances and effect on daily activities. Background information can include prior conditions, medicines, allergies, family history and social or environmental context. A symptom is a reported experience; a sign is an observation. Neither should be rewritten as a diagnosis before evidence supports it.",
    "mechanism": "The time course helps distinguish sudden changes, recurrent episodes and progressive patterns. Open questions support an unprompted narrative; focused questions clarify ambiguities. Information may come from the patient, records or another person, and their sources should remain explicit. Recall and communication limitations can affect the history. A problem representation condenses important features without discarding uncertainty or the patient's priorities.",
    "application": "In a fictional history, a person reports two weeks of breathlessness with activity, but no examination or laboratory data are supplied. Summarize the onset, duration, precipitating context and missing information without assuming an underlying cardiac or pulmonary disease.",
    "labels": [
      "Patient narrative",
      "Time course",
      "Relevant background",
      "Problem representation"
    ],
    "question": "Which statement preserves the source of information?",
    "options": [
      "The person reports breathlessness on exertion",
      "Heart failure is confirmed",
      "The patient has abnormal oxygen content",
      "A lung disease is established"
    ],
    "answer": 0,
    "answerExplanation": "The first statement accurately records reported symptoms without adding unsupported causal claims.",
    "sourceLabel": "Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201 and NBK361. Historical foundations, not current clinical guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mbbs-clin-y3-m1-s2",
    "name": "General and system examination concepts",
    "objective": "Explain the purpose of general and system examinations and distinguish observed findings from interpretation.",
    "foundations": "Examination provides structured observations of a person's physical state, with consent, privacy and appropriate supervision. General examination considers appearance, interaction, measured physiological variables and other relevant findings. System examination focuses on anatomical and functional questions. Inspection, palpation, percussion and auscultation describe different ways of obtaining information; not all methods are appropriate to every system or patient.",
    "mechanism": "A finding depends on the underlying physiology and on the examination method. Position, equipment, technique and observer variability affect reliability. Comparison with baseline, related findings and history improves interpretation. A normal finding can have limited ability to exclude a condition. Physical assessment is a learned professional skill requiring direct observation, feedback and practice; online descriptions do not establish bedside competence.",
    "application": "A fictional record describes an audible sound, its location and timing but no additional observations. Distinguish the acoustic observation from a hypothesis about the structure generating it. Identify what history or independent evidence would help clarify the finding.",
    "labels": [
      "Consent and context",
      "Observation method",
      "Finding",
      "Interpretation"
    ],
    "question": "Does a normal isolated physical finding exclude all disease of that organ?",
    "options": [
      "Yes, always",
      "No, sensitivity and context matter",
      "Only if written down",
      "It proves all other organs are normal"
    ],
    "answer": 1,
    "answerExplanation": "An isolated finding has limited diagnostic sensitivity and must be interpreted with other evidence.",
    "sourceLabel": "Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201 and NBK361. Historical foundations, not current clinical guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/subjects/anatomy",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mbbs-clin-y3-m1-s4",
    "name": "Differential reasoning",
    "objective": "Build a mechanism-based differential and revise it as evidence changes.",
    "foundations": "A differential diagnosis is a set of plausible explanations for a presentation, rather than a list of unrelated disease names. A useful starting point is a concise problem representation organized by time course, affected systems and key observations. Mechanism categories might include impaired perfusion, inflammation, metabolic disturbance, structural change or altered regulation. Their relevance depends on the case.",
    "mechanism": "Clinical reasoning weighs prior probability and the discriminating value of new findings. A feature common to several hypotheses may contribute little to differentiating them. Anchoring and premature closure can limit consideration of alternatives. Conflicting evidence should prompt re-evaluation rather than being ignored. Clinical urgency and likelihood are separate dimensions: a less likely but potentially serious explanation may still warrant qualified attention.",
    "application": "In a fictional case with fatigue and reduced exercise tolerance, compare oxygen-carrying capacity, circulatory output and metabolic hypotheses. For each, identify a different measurement that could add evidence. Explain what remains unknown without selecting a diagnosis.",
    "labels": [
      "Problem representation",
      "Mechanism hypotheses",
      "Discriminating evidence",
      "Revision"
    ],
    "question": "What should happen when new evidence conflicts with the initial hypothesis?",
    "options": [
      "Discard the new evidence automatically",
      "Declare certainty",
      "Reconsider the hypothesis and plausible alternatives",
      "Choose the first explanation regardless"
    ],
    "answer": 2,
    "answerExplanation": "Reasoning is iterative; conflicting reliable evidence may require a revised explanation.",
    "sourceLabel": "Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201 and NBK361. Historical foundations, not current clinical guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mbbs-clin-y3-m1-s5",
    "name": "Diagnostic uncertainty and communication",
    "objective": "Communicate clinical uncertainty accurately and distinguish probability from certainty.",
    "foundations": "Uncertainty arises from incomplete information, variable measurement, overlapping disease presentations and limits of available evidence. It is not a failure of communication to acknowledge uncertainty. Distinguish what is established, what is suspected and what remains unknown. Risk can be expressed using a consistent denominator and time horizon; avoid implying exact individual probabilities when only population estimates exist.",
    "mechanism": "Communication should be accessible, respectful and responsive to the person's goals and preferences. Absolute risks can convey effect magnitude more clearly than relative effects alone. Shared decision-making involves discussion of options, likely benefits, harms and uncertainties, with appropriate professional support. Verification of understanding is important; reassurance should not exceed evidence. Real follow-up and escalation arrangements require local professional assessment.",
    "application": "In a fictional trial, 10 of 100 participants have an event in one group and 5 of 100 in another. Explain both the relative reduction and five-percentage-point absolute difference, and state why this cannot automatically predict an individual's outcome.",
    "labels": [
      "Known findings",
      "Uncertainty",
      "Accessible risk explanation",
      "Confirm understanding"
    ],
    "question": "Which explanation gives the absolute difference between 10% and 5%?",
    "options": [
      "Fifty percentage points",
      "Five times the risk",
      "Zero difference",
      "Five percentage points"
    ],
    "answer": 3,
    "answerExplanation": "Subtracting the two probabilities yields 0.05, or five percentage points.",
    "sourceLabel": "NICE NG197, Shared Decision Making (2021), recommendations; UK context, not Bhutan legal requirements.",
    "reference": "https://www.nice.org.uk/guidance/ng197/chapter/recommendations",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m2",
    "id": "mbbs-clin-y3-m2-s2",
    "name": "Gastrointestinal and hepatic presentations",
    "objective": "Relate digestive symptoms and jaundice to anatomy and transport mechanisms.",
    "foundations": "Gastrointestinal function depends on motility, secretion, digestion, absorption and barrier integrity. Abdominal pain may arise from visceral distension, inflammation, ischemia or somatic structures. Diarrhea can reflect altered secretion, absorption, motility or inflammation. Hepatic and biliary disease may affect bilirubin metabolism, bile flow and synthesis of selected plasma proteins. Symptoms can overlap across these mechanisms.",
    "mechanism": "Heme breakdown generates bilirubin that circulates bound to albumin before hepatic uptake and conjugation. Conjugated bilirubin enters bile and ultimately the intestine. Increased production, impaired processing and impaired excretion may lead to different biochemical patterns. Aminotransferases reflect cellular injury more than overall functional capacity. Biliary markers, bilirubin fractions and synthetic measures address other questions, and results depend on timing and context.",
    "application": "A fictional case has yellow sclerae and uncertain liver markers. Draw the sequence from heme breakdown to biliary excretion. List increased bilirubin production, hepatocellular disturbance and altered bile flow as separate hypotheses, without selecting a diagnosis or intervention.",
    "labels": [
      "Heme breakdown",
      "Hepatic processing",
      "Biliary transport",
      "Intestinal fate"
    ],
    "question": "Does jaundice establish obstruction of the bile duct?",
    "options": [
      "No, several mechanisms can increase bilirubin",
      "Yes, always",
      "Only if pain is absent",
      "It proves all hepatic functions have failed"
    ],
    "answer": 0,
    "answerExplanation": "Jaundice reflects increased bilirubin; production, processing and excretion mechanisms can all contribute.",
    "sourceLabel": "MSD Manual Professional, Evaluation of the Patient With a Liver Disorder, reviewed August 2025; public page consulted 8 Dec 2026.",
    "reference": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/evaluation-of-the-patient-with-a-liver-disorder",
    "activity": "/subjects/biochemistry#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m2",
    "id": "mbbs-clin-y3-m2-s4",
    "name": "Hematologic and infectious presentations",
    "objective": "Compare reduced red-cell production, loss, destruction and inflammatory presentations.",
    "foundations": "Anemia is reduced hemoglobin concentration relative to an appropriate reference and is a manifestation rather than a single cause. Red-cell indices characterize aspects of cell size and hemoglobin content. Reticulocytes provide information about marrow response. Infectious and inflammatory processes can alter blood counts and iron handling; fever and fatigue are nonspecific observations.",
    "mechanism": "Reduced erythropoiesis may follow insufficient substrates, altered regulatory signals or marrow dysfunction. Blood loss and hemolysis reduce red-cell mass by different routes. An inflammatory response can restrict iron availability and affect production, while ferritin can change with inflammation. Leukocyte counts and inflammatory markers reflect selected host processes but do not alone establish microbial cause. Clinical history, longitudinal data and independent tests are needed.",
    "application": "Two fictional profiles have reduced hemoglobin: one has a low marrow-response marker, another has an increased response. Compare insufficient production with increased loss or destruction as mechanism groups. Identify limitations of the marker and missing evidence.",
    "labels": [
      "Hemoglobin",
      "Marrow response",
      "Loss or destruction",
      "Host inflammation"
    ],
    "question": "Does low hemoglobin independently identify iron deficiency?",
    "options": [
      "Yes, always",
      "No, anemia has multiple mechanisms",
      "Only in adults",
      "It proves infection"
    ],
    "answer": 1,
    "answerExplanation": "Hemoglobin describes a measured concentration; additional evidence is required to determine its cause.",
    "sourceLabel": "MSD Manual Professional, Evaluation of Anemia; public page consulted 8 Dec 2026.",
    "reference": "https://www.msdmanuals.com/professional/hematology/approach-to-the-patient-with-anemia/evaluation-of-anemia",
    "activity": "/subjects/mbbs#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m2",
    "id": "mbbs-clin-y3-m2-s5",
    "name": "Neurological presentations",
    "objective": "Use functional neuroanatomy to organize neurological presentations without assuming a diagnosis.",
    "foundations": "Neurological assessment links symptoms and findings to possible regions or pathways. Motor function depends on central pathways, peripheral nerves, neuromuscular transmission and muscle. Sensation is transmitted through peripheral and central pathways with differing modalities and anatomical distributions. Cognition, language, vision, balance and awareness depend on distributed networks. Time course and associated features inform localization.",
    "mechanism": "A lesion in a descending central motor pathway can alter patterns of movement and reflex regulation; peripheral nerve dysfunction may affect muscles and sensory territories supplied by that nerve. A diffuse metabolic disturbance may alter awareness without a single focal lesion. Similar symptoms can arise through different mechanisms. Actual sudden neurological changes require urgent professional assessment rather than reliance on an educational model.",
    "application": "Compare a fictional loss of sensation restricted to a nerve territory with a broader pattern involving movement and language. Explain why the distributions suggest different localization questions, not an established disease.",
    "labels": [
      "Motor pathways",
      "Sensory territories",
      "Distributed networks",
      "Localization"
    ],
    "question": "Does weakness alone identify the anatomical site of dysfunction?",
    "options": [
      "Yes, it always localizes to muscle",
      "It proves a spinal lesion",
      "No, several levels of the motor system can contribute",
      "It excludes peripheral nerves"
    ],
    "answer": 2,
    "answerExplanation": "Motor impairment can arise anywhere along several linked functional pathways.",
    "sourceLabel": "Clinical Methods, 3rd ed., An Overview of the Nervous System (1990), NBK373. Foundational localization concepts.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK373/",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m3",
    "id": "mbbs-clin-y3-m3-s1",
    "name": "Surgical anatomy",
    "objective": "Relate surgical anatomy to tissue planes, regional relationships and physiological function.",
    "foundations": "Surgical anatomy concerns spatial relationships between organs, vessels, nerves, fascia and other tissues. The thorax contains pleural spaces and mediastinal structures, while the abdominal cavity contains organs in different relationships to peritoneum. A tissue plane is an anatomical interface, not necessarily an empty space. Regional variation, previous injury and disease can change expected relationships.",
    "mechanism": "Vascular supply supports tissue viability; venous and lymphatic drainage influence fluid distribution. Nerves transmit motor, sensory and autonomic signals, so regional injury may affect functions beyond the visibly damaged structure. In the abdomen, the mesentery carries vessels and nerves to supported bowel segments. Cross-sectional imaging shows relationships in a particular orientation and slice; multiple planes may be needed to understand complex anatomy.",
    "application": "Use a fictional cross-section to locate the kidney posterior to the peritoneal cavity and compare it with an intraperitoneal bowel loop. Explain why spatial relations matter for imaging interpretation. This is anatomy education, not surgical access instruction.",
    "labels": [
      "Regional landmarks",
      "Tissue interfaces",
      "Neurovascular relations",
      "Functional consequences"
    ],
    "question": "Which description is anatomically correct for the kidneys?",
    "options": [
      "Within pleural cavities",
      "Within the pericardial sac",
      "Inside the small intestine",
      "Predominantly retroperitoneal"
    ],
    "answer": 3,
    "answerExplanation": "The kidneys lie posterior to the peritoneal cavity.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §1.2 Structural Organization, §23.1 Digestive System; foundational context.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-1-overview-of-the-digestive-system",
    "activity": "/subjects/anatomy#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m3",
    "id": "mbbs-clin-y3-m3-s2",
    "name": "Inflammation and healing",
    "objective": "Explain overlapping hemostatic, inflammatory, proliferative and remodeling processes in healing.",
    "foundations": "After tissue injury, platelet activity and coagulation help limit blood loss. The inflammatory response recruits cells that remove damaged material and provide regulatory signals. Proliferative processes include fibroblast activity, matrix deposition, angiogenesis and epithelial migration. Remodeling reorganizes extracellular matrix and can change tissue strength over time. The phases overlap and their durations vary.",
    "mechanism": "Regeneration restores specialized cells where the tissue and environment permit; fibrous repair can restore continuity without reproducing original architecture. Oxygen availability, perfusion, tissue viability, immune function and mechanical conditions affect healing. Excessive or persistent inflammation may impair repair, while scar tissue can alter mobility or specialized function. Surface appearance does not measure all deeper processes.",
    "application": "In two fictional healing diagrams, one shows surface closure while underlying matrix remains disorganized. Explain why visible closure does not establish normal mechanical strength. Compare the roles of epithelial cells and fibroblasts.",
    "labels": [
      "Hemostasis",
      "Inflammation",
      "Proliferation",
      "Remodeling"
    ],
    "question": "Does complete epithelial coverage imply full restoration of tissue strength?",
    "options": [
      "No, matrix remodeling may still be incomplete",
      "Yes, always",
      "Only when scar tissue is absent",
      "Tissue strength is unrelated to healing"
    ],
    "answer": 0,
    "answerExplanation": "Surface restoration and deeper matrix organization are different processes.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §4.6 Tissue Injury and Aging.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/4-6-tissue-injury-and-aging",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m3",
    "id": "mbbs-clin-y3-m3-s3",
    "name": "Perioperative assessment concepts",
    "objective": "Explain perioperative assessment as an integrated review of clinical and functional context.",
    "foundations": "Perioperative assessment examines factors relevant before, during and after a proposed procedure. These include the person's goals, relevant history, functional status, medications, previous reactions, organ function and the nature of the planned intervention. It is a coordinated process involving appropriately qualified professionals rather than a single laboratory threshold. Consent and communication are central.",
    "mechanism": "Physiological reserve affects the ability to respond to stress. Cardiopulmonary function influences oxygen delivery; renal and hepatic function influence handling of fluids and substances. Existing conditions, the procedure and its context can affect risk. A checklist can support shared understanding but cannot replace clinical judgment or evidence-based individual assessment. Actual risk estimates and perioperative management depend on current professional guidance.",
    "application": "In a fictional preparation record, the planned procedure is documented but medicine history is inconsistent and the functional history is missing. Identify why the assessment is incomplete and describe the need for qualified clarification without deciding whether surgery should proceed.",
    "labels": [
      "Patient goals",
      "Clinical context",
      "Procedure-related considerations",
      "Team verification"
    ],
    "question": "Does one normal laboratory result establish readiness for every surgical procedure?",
    "options": [
      "Yes, always",
      "No",
      "Only if recorded twice",
      "It replaces consent"
    ],
    "answer": 1,
    "answerExplanation": "Readiness requires individualized assessment of multiple factors and qualified decisions.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide (2011); WHO Clinical Checklists public overview, consulted 8 Dec 2026.",
    "reference": "https://www.who.int/tools/clinical-checklists",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m3",
    "id": "mbbs-clin-y3-m3-s4",
    "name": "Surgical infection and safety",
    "objective": "Connect surgical infection prevention with system reliability and team communication.",
    "foundations": "Surgical infection risk involves interactions among host factors, tissue condition, microorganisms and the care environment. Tissue injury can alter barrier function and local physiology. Infection prevention therefore combines appropriate preparation, environmental and equipment measures, professional practice and postoperative surveillance. The purpose of a safety checklist is to support coordinated verification, not to replace clinical expertise.",
    "mechanism": "A team can reduce omissions by communicating relevant concerns at defined transitions and confirming that responsibilities are understood. Systems may fail through interruptions, inconsistent supplies or ambiguous records. A wound finding can reflect inflammation, healing, infection or another process, so infection cannot be established solely from one visual feature. Specific preventive procedures and antimicrobial decisions must follow current authorized protocols and training.",
    "application": "A fictional theatre team identifies conflicting documentation before a procedure. Explain why explicit clarification and team verification matter rather than assuming someone else resolved the issue. No operational surgical instruction is supplied.",
    "labels": [
      "Host and tissue factors",
      "Care environment",
      "Team verification",
      "Surveillance"
    ],
    "question": "What is a key purpose of a surgical safety checklist?",
    "options": [
      "Guarantee zero complications",
      "Replace professional judgment",
      "Support reliable team verification and communication",
      "Prove absence of infection"
    ],
    "answer": 2,
    "answerExplanation": "Checklists help teams address omissions, but they do not eliminate every risk or substitute for assessment.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide (2011); WHO Clinical Checklists public overview, consulted 8 Dec 2026.",
    "reference": "https://www.who.int/tools/clinical-checklists",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m4",
    "id": "mbbs-clin-y3-m4-s2",
    "name": "Pediatric assessment concepts",
    "objective": "Adapt assessment reasoning to developmental stage, caregiver information and physiological context.",
    "foundations": "Pediatric assessment considers the child's age, developmental stage, communication abilities and prior health. History may combine the child's account and caregiver observations; sources should be documented separately. Growth measurements, activity, feeding, hydration-related observations and other findings must be interpreted using age-appropriate context. Pediatric physiological variables change across development.",
    "mechanism": "A child's behavior during an unfamiliar encounter may differ from usual behavior, influencing observations. A caregiver's account of baseline function can help identify change but does not replace the child's perspective where feasible. A single measurement may be affected by distress, technique or biological variation. Trends and related observations can improve interpretation. Consent, assent, safeguarding and actual examination procedures depend on age, context and local professional rules.",
    "application": "In a fictional case, a caregiver describes decreased activity compared with the child's usual baseline. Record this as a caregiver-reported change, distinguish it from directly measured variables and identify what additional qualified assessment would be needed.",
    "labels": [
      "Developmental context",
      "Child and caregiver accounts",
      "Observed findings",
      "Reassessment"
    ],
    "question": "Should adult reference values automatically be used for every child?",
    "options": [
      "Yes, always",
      "Only if height is measured",
      "Only in children who can speak",
      "No, age and development affect interpretation"
    ],
    "answer": 3,
    "answerExplanation": "Physiological and developmental reference context differs across age groups.",
    "sourceLabel": "Clinical Methods, 3rd ed. (1990), NCBI Bookshelf NBK201 and NBK361. Historical foundations, not current clinical guidance.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK201/",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m4",
    "id": "mbbs-clin-y3-m4-s3",
    "name": "Nutrition and prevention",
    "objective": "Explain childhood nutrition, growth and prevention through biological and social context.",
    "foundations": "Nutrition supports growth, tissue maintenance, energy metabolism and immune function. Nutrient needs change with developmental stage. Complementary feeding introduces other foods when milk alone no longer meets all requirements; it complements rather than automatically replaces breastfeeding. Diet quality, food safety, availability, affordability and responsive feeding influence nutritional outcomes. Growth reflects more than reported food intake alone.",
    "mechanism": "Energy and protein support tissue growth, while micronutrients participate in biochemical processes including oxygen transport, enzyme activity and mineral regulation. Absorption, illness, losses and metabolic needs influence nutritional status. Prevention includes accessible nutrition support, safe environments and appropriate healthcare. WHO's 2023 complementary feeding guidance and 2026 implementation materials emphasize population and programme context; individual care requires qualified assessment.",
    "application": "Compare fictional communities with similar food availability but different access to diverse foods and health services. Explain how dietary intake and social barriers may affect growth trajectories. Identify data needed to examine the hypothesis rather than assigning a deficiency diagnosis.",
    "labels": [
      "Diet quality",
      "Absorption and metabolism",
      "Growth trajectory",
      "Prevention and access"
    ],
    "question": "Does body weight alone establish micronutrient sufficiency?",
    "options": [
      "No, different nutrient needs and measurements must be considered",
      "Yes, always",
      "Only in infancy",
      "It directly measures every vitamin"
    ],
    "answer": 0,
    "answerExplanation": "Body mass is not a complete measurement of micronutrient status.",
    "sourceLabel": "WHO Guideline for complementary feeding of infants and young children (2023); implementation guidance dated 23 September 2026.",
    "reference": "https://www.who.int/publications/i/item/9789240121683",
    "activity": "/subjects/biochemistry#year-1",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m4",
    "id": "mbbs-clin-y3-m4-s4",
    "name": "Common childhood illness mechanisms",
    "objective": "Relate common childhood respiratory and gastrointestinal presentations to age-dependent physiology.",
    "foundations": "Respiratory symptoms may reflect airway resistance, inflammation, altered ventilation or gas exchange. Gastrointestinal symptoms can involve motility, secretion, absorption or barrier disruption. Children have age-dependent airway dimensions, fluid turnover and physiological reserve. The same mechanism may therefore have different consequences at different developmental stages. A symptom such as cough or diarrhea is not a disease diagnosis.",
    "mechanism": "Airway narrowing can increase resistance, while gastrointestinal fluid losses can change extracellular volume and electrolyte balance. The effects depend on intake, losses, compensation and baseline condition. Fever may alter metabolic demand and fluid needs; its presence does not determine an infectious cause. Actual severity assessment uses multiple observations, age-specific context and professional evaluation; a simplified model is not an emergency triage tool.",
    "application": "In a fictional fluid-balance model, intake is 600 units and total losses are 750 units over an interval. Net balance is −150 units. Explain why net balance does not directly identify the cause of losses or establish the person's circulation or hydration status.",
    "labels": [
      "Airway function",
      "Gastrointestinal exchange",
      "Fluid balance",
      "Developmental context"
    ],
    "question": "What is the net balance in the fictional 600/750 model?",
    "options": [
      "+150 units",
      "−150 units",
      "1,350 units",
      "Zero"
    ],
    "answer": 1,
    "answerExplanation": "Net balance is intake minus losses, 600−750 = −150.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §1.2 Structural Organization, §23.1 Digestive System; foundational context.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-1-overview-of-the-digestive-system",
    "activity": "/subjects/anatomy#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m4",
    "id": "mbbs-clin-y3-m4-s5",
    "name": "Safeguarding",
    "objective": "Explain safeguarding, respectful communication and the limits of educational assessment.",
    "foundations": "Safeguarding protects children from harm and supports their rights, dignity and wellbeing. Concerns may arise from observations, reports or patterns of unmet needs. A concern is not equivalent to a confirmed cause or legal conclusion. Responses should prioritize safety, respectful communication and appropriate qualified support. Children should be heard in developmentally appropriate ways without pressure or blame.",
    "mechanism": "Accurate documentation distinguishes observed findings, the child's words where appropriate, caregiver reports and professional interpretation. Avoid leading questions or unsupported conclusions. Confidentiality has limits where protection obligations apply, but the exact reporting and referral rules depend on jurisdiction. Qualified safeguarding professionals and local procedures are necessary for real cases. WHO guidance provides an international framework, not a determination of Bhutan's specific legal requirements.",
    "application": "In a fictional learning scenario, a child reports feeling unsafe. Identify why the report should be taken seriously, recorded accurately and communicated through appropriate safeguarding procedures. Do not independently investigate or promise absolute secrecy.",
    "labels": [
      "Concern",
      "Supportive communication",
      "Accurate record",
      "Qualified safeguarding response"
    ],
    "question": "Should a learner promise absolute secrecy before hearing a safeguarding concern?",
    "options": [
      "Yes, in every case",
      "Only if a caregiver agrees",
      "No, protection obligations may require appropriate sharing",
      "It removes the need for professional support"
    ],
    "answer": 2,
    "answerExplanation": "Confidentiality and safeguarding duties must be explained in an age-appropriate way within applicable rules.",
    "sourceLabel": "WHO Responding to Child Maltreatment: A Clinical Handbook (2022), ISBN 9789240048737.",
    "reference": "https://www.who.int/publications/i/item/9789240048737",
    "activity": "/academic-standards",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m5",
    "id": "mbbs-clin-y3-m5-s1",
    "name": "Reproductive physiology",
    "objective": "Trace reproductive endocrine feedback, gametogenesis and cyclic tissue changes.",
    "foundations": "The hypothalamic-pituitary-gonadal axis coordinates reproductive function. Pulsatile gonadotropin-releasing hormone supports pituitary secretion of LH and FSH. In ovarian physiology, follicular development, ovulation and corpus luteum function involve changing hormone levels. The uterine endometrium responds to ovarian hormones through proliferative and secretory changes. Cycle length and timing vary between individuals and cycles.",
    "mechanism": "Estradiol participates in feedback regulation; under particular preovulatory conditions, sustained estradiol elevation contributes to the LH surge. Following ovulation, progesterone from the corpus luteum supports secretory endometrial changes. Without sustained pregnancy-related signaling, luteal function declines and menstruation may follow. In testicular physiology, gonadotropin and androgen signaling support spermatogenesis and endocrine function. Hormone values require temporal and physiological context.",
    "application": "Compare fictional hormone profiles before and after ovulation. Relate a rise in progesterone to luteal activity and explain why a single hormone value does not define the entire cycle or establish fertility status.",
    "labels": [
      "Hypothalamus",
      "Pituitary gonadotropins",
      "Gonadal hormones",
      "Target tissue and feedback"
    ],
    "question": "Which hormone is strongly associated with luteal endometrial support?",
    "options": [
      "Hemoglobin",
      "Bilirubin",
      "Creatinine",
      "Progesterone"
    ],
    "answer": 3,
    "answerExplanation": "Progesterone from the corpus luteum supports secretory endometrial changes.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapter 27, reproductive physiology; foundational context.",
    "reference": "https://openstax.org/books/anatomy-and-physiology/pages/27-2-anatomy-and-physiology-of-the-female-reproductive-system",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m5",
    "id": "mbbs-clin-y3-m5-s3",
    "name": "Antenatal care concepts",
    "objective": "Explain the goals of antenatal care and why risk assessment is longitudinal.",
    "foundations": "Antenatal care supports maternal and fetal health, communication, prevention, assessment and continuity throughout pregnancy. It includes attention to the person's concerns, physiological adaptation, relevant history, nutritional context and appropriate investigations. Gestational age provides a temporal framework for interpreting development and measurements. The international guidance emphasizes a positive pregnancy experience as well as health outcomes.",
    "mechanism": "Maternal blood volume, circulation, renal function and metabolism change during pregnancy. Placental function and fetal development introduce additional physiological considerations. A single observation cannot establish the trajectory of pregnancy. Changes over time, measurement quality and relevant context inform qualified assessment. WHO's antenatal and postnatal adaptation toolkit highlights the need to adapt recommendations to country context; actual schedules and interventions require verified local clinical guidance.",
    "application": "A fictional antenatal record contains two measurements but uncertain gestational dates. Explain why interpretation depends on accurate timing, previous observations and appropriate clinical review rather than comparing the values without context.",
    "labels": [
      "Maternal context",
      "Gestational timing",
      "Longitudinal observations",
      "Continuity"
    ],
    "question": "Why is gestational age important when interpreting antenatal observations?",
    "options": [
      "Physiology and development change over time",
      "It guarantees all results are normal",
      "It replaces clinical assessment",
      "It establishes every diagnosis"
    ],
    "answer": 0,
    "answerExplanation": "Gestational timing provides context for expected developmental and physiological changes.",
    "sourceLabel": "WHO Recommendations on Antenatal Care (2016); WHO adaptation toolkit (2025), public descriptions consulted. Not a local schedule.",
    "reference": "https://www.who.int/publications/i/item/9789240105164",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m5",
    "id": "mbbs-clin-y3-m5-s4",
    "name": "Labor and postpartum physiology",
    "objective": "Describe physiological feedback during labor and postpartum adaptation.",
    "foundations": "Labor involves coordinated uterine contractions, cervical changes and fetal passage. Hormonal signaling, mechanical stretch and local mediators contribute to the process. The myometrium generates force through smooth-muscle contraction; timing and coordination influence the physiological response. Delivery of the placenta initiates additional circulatory and endocrine changes. Individual labor trajectories vary.",
    "mechanism": "After birth, the uterus undergoes involution and placental hormone levels change. Prolactin contributes to milk synthesis, whereas oxytocin promotes milk ejection through myoepithelial contraction. Maternal circulation and fluid distribution adapt after pregnancy; changes in bleeding, symptoms or function require professional interpretation. These mechanisms are not instructions for conducting labor, managing complications or prescribing medicines.",
    "application": "In a fictional endocrine diagram, compare prolactin-associated milk production with oxytocin-associated milk ejection. Explain how different hormones support related but distinct processes and why a physiological model does not establish adequate feeding in an individual infant.",
    "labels": [
      "Uterine signaling",
      "Placental delivery",
      "Postpartum adaptation",
      "Lactation"
    ],
    "question": "Which hormone promotes milk ejection?",
    "options": [
      "Insulin only",
      "Oxytocin",
      "Thyroxine only",
      "Hemoglobin"
    ],
    "answer": 1,
    "answerExplanation": "Oxytocin promotes myoepithelial contraction; prolactin supports milk synthesis.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §§28.4 and 28.6, pregnancy, labor and lactation.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/28-4-changes-during-pregnancy-labor-and-birth",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m5",
    "id": "mbbs-clin-y3-m5-s5",
    "name": "Gynecological disease mechanisms",
    "objective": "Compare structural, hormonal and inflammatory mechanisms of gynecological presentations.",
    "foundations": "Gynecological symptoms may involve reproductive organs, endocrine feedback, surrounding structures or other systems. Abnormal bleeding can arise from altered endometrial regulation, structural changes or hemostatic mechanisms. Pelvic pain can involve distension, inflammation, muscular or neural processes. Changes in menstrual patterns may reflect hormonal, physiological or pathological factors. Symptoms alone do not establish cause.",
    "mechanism": "Endometrial tissue normally responds to cyclic hormone changes. Altered regulation can affect tissue growth and shedding. Structural lesions can alter local anatomy and bleeding patterns, while inflammatory processes may affect tissue sensitivity and function. Pregnancy-related and nonreproductive causes can overlap in presentation. Interpretation requires timing, history, examination and appropriate tests, with patient-centered communication and confidentiality.",
    "application": "In a fictional history of irregular bleeding and pelvic discomfort, organize hypotheses into structural, hormonal, inflammatory and other mechanisms. State what observations could help distinguish them without assigning a diagnosis or treatment.",
    "labels": [
      "Endometrial regulation",
      "Structural changes",
      "Inflammation",
      "Clinical interpretation"
    ],
    "question": "Does irregular bleeding alone identify a hormonal disorder?",
    "options": [
      "Yes, always",
      "It proves infection",
      "No, structural and other mechanisms may contribute",
      "It excludes all other causes"
    ],
    "answer": 2,
    "answerExplanation": "Bleeding patterns are nonspecific and need contextual assessment.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), chapter 27, reproductive physiology; foundational context.",
    "reference": "https://openstax.org/books/anatomy-and-physiology/pages/27-2-anatomy-and-physiology-of-the-female-reproductive-system",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m6",
    "id": "mbbs-clin-y3-m6-s2",
    "name": "Laboratory patterns",
    "objective": "Interpret common laboratory patterns as measurements of distinct physiological processes.",
    "foundations": "A complete blood count measures cell-related quantities including hemoglobin, leukocytes, platelets and red-cell indices. Biochemical panels measure selected circulating substances or enzyme activities. A reference interval represents a defined distribution and is not interchangeable with a diagnostic threshold. Laboratory results should be considered with units, timing, method and the clinical question.",
    "mechanism": "Patterns may reflect production, release, distribution, clearance or sample-related effects. Hemoglobin concentration depends on red-cell mass and volume; creatinine depends on generation and elimination; enzyme activity may reflect cellular release rather than overall organ function. Correlated measurements may not provide independent evidence. Repeat values can reveal change but may also be influenced by biological and analytical variability.",
    "application": "A fictional panel shows reduced hemoglobin, elevated aminotransferase activity and no prior measurements. Explain why the findings address different processes and do not by themselves establish one unifying cause. Identify additional context and trends needed.",
    "labels": [
      "Cell counts",
      "Biochemical measures",
      "Measurement context",
      "Pattern and uncertainty"
    ],
    "question": "Does an enzyme injury marker directly quantify an organ's total functional capacity?",
    "options": [
      "Yes, always",
      "Only when the value is high",
      "It measures all tissues equally",
      "No"
    ],
    "answer": 3,
    "answerExplanation": "Injury-related measurements and functional measures reflect different physiological properties.",
    "sourceLabel": "MSD Manual Professional, Evaluation of Anemia; public page consulted 8 Dec 2026.",
    "reference": "https://www.msdmanuals.com/professional/hematology/approach-to-the-patient-with-anemia/evaluation-of-anemia",
    "activity": "/subjects/biochemistry#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m6",
    "id": "mbbs-clin-y3-m6-s4",
    "name": "Consent and shared decision-making",
    "objective": "Describe informed consent and shared decision-making in a simulated encounter.",
    "foundations": "Shared decision-making integrates the person's preferences and circumstances with relevant evidence and professional expertise. Informed consent involves information about the proposed action, benefits, harms, alternatives and uncertainties as applicable, with understanding and voluntary choice. A signature alone does not establish these conditions. Legal capacity and consent rules vary by jurisdiction.",
    "mechanism": "Risk communication is clearer when probabilities use consistent denominators and time periods. A person may reasonably value outcomes differently from a clinician. Decision aids may support conversation but cannot replace dialogue or individualized professional assessment. Checking understanding can reveal unclear explanations. The option of not proceeding may be relevant, depending on the clinical situation and applicable rules.",
    "application": "In a fictional discussion of two educationally described options, one person values convenience while another prioritizes a different outcome. Explain why evidence about average outcomes does not automatically establish a single best option for everyone. Do not decide actual treatment.",
    "labels": [
      "Relevant information",
      "Patient preferences",
      "Understanding and uncertainty",
      "Voluntary decision"
    ],
    "question": "Is shared decision-making the same as persuading a person to agree?",
    "options": [
      "No, it combines evidence and the person's preferences",
      "Yes, always",
      "It removes the need for consent",
      "It guarantees identical decisions"
    ],
    "answer": 0,
    "answerExplanation": "Shared decisions respect informed preferences rather than enforcing agreement.",
    "sourceLabel": "NICE NG197, Shared Decision Making (2021), recommendations; UK context, not Bhutan legal requirements.",
    "reference": "https://www.nice.org.uk/guidance/ng197/chapter/recommendations",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m6",
    "id": "mbbs-clin-y3-m6-s5",
    "name": "Interprofessional teamwork",
    "objective": "Explain complementary team roles, closed-loop communication and coordinated care.",
    "foundations": "Interprofessional healthcare draws on different professional perspectives. Medical, nursing, pharmacy, rehabilitation and allied health roles contribute distinct forms of information and expertise. Actual responsibilities depend on training, authorization and local practice. Patient goals should remain central, and communication must preserve confidentiality and relevant uncertainty.",
    "mechanism": "Team failures may arise from unclear roles, omitted information, assumptions or conflicting records. Closed-loop communication confirms that important information has been received and understood; explicit responsibility reduces ambiguity about unresolved concerns. Medication reconciliation and transitions of care require collaboration rather than independent changes by unauthorized learners. Team reflection can reveal system issues and support improvement.",
    "application": "In a fictional transfer, nursing observations describe changing function and pharmacy records show a discrepancy. Identify how each perspective contributes to a medical assessment and what remains unresolved. Specify that qualified team members must clarify the issue.",
    "labels": [
      "Patient goals",
      "Complementary expertise",
      "Shared information",
      "Confirmed responsibility"
    ],
    "question": "What is the benefit of closed-loop communication?",
    "options": [
      "It guarantees all outcomes",
      "It helps confirm receipt and understanding of important information",
      "It replaces clinical competence",
      "It removes confidentiality duties"
    ],
    "answer": 1,
    "answerExplanation": "Confirmation reduces misunderstandings but does not eliminate the need for professional judgment.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), public overview.",
    "reference": "https://www.who.int/publications/i/item/9789241501958/",
    "activity": "/subjects/nursing#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "mbbs-clin-y4-m1-s3",
    "name": "Gastroenterology and hepatology",
    "objective": "Integrate gastrointestinal and hepatic mechanisms in advanced clinical reasoning.",
    "foundations": "The gut and liver interact through portal blood flow, bile delivery and nutrient metabolism. Gastrointestinal symptoms may reflect motility, barrier, secretory, absorptive or vascular disturbances. Liver pathology can involve cellular injury, altered bile transport, fibrosis, portal circulation or reduced synthesis. Different processes can coexist, so one abnormal marker cannot establish the mechanism or extent of disease.",
    "mechanism": "Fibrosis changes hepatic architecture and can alter resistance to portal flow. Portal circulation and plasma protein-associated osmotic forces contribute to fluid distribution. Bilirubin processing and biliary transport influence excretory measurements, while albumin and selected coagulation measurements have multiple determinants. Systemic inflammation and renal changes can modify the presentation. These mechanisms require appropriate clinical evidence and current professional guidance for actual management.",
    "application": "In a fictional case, abdominal fluid accumulation accompanies altered hepatic markers. Compare portal pressure, albumin-related forces and other fluid-regulation hypotheses. Describe why a single observation cannot establish which mechanism predominates.",
    "labels": [
      "Portal circulation",
      "Hepatic architecture",
      "Fluid distribution",
      "Integrated interpretation"
    ],
    "question": "Can hepatic fibrosis influence portal blood flow?",
    "options": [
      "No, the liver has no blood vessels",
      "Only when bilirubin is absent",
      "Yes, altered architecture can increase vascular resistance",
      "Fibrosis always improves flow"
    ],
    "answer": 2,
    "answerExplanation": "Changes in hepatic architecture can alter vascular resistance and portal hemodynamics.",
    "sourceLabel": "MSD Manual Professional, Evaluation of the Patient With a Liver Disorder, reviewed August 2025; public page consulted 8 Dec 2026.",
    "reference": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/evaluation-of-the-patient-with-a-liver-disorder",
    "activity": "/subjects/mbbs#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m2",
    "id": "mbbs-clin-y4-m2-s4",
    "name": "Wound healing and complications",
    "objective": "Distinguish delayed healing, scar remodeling and complications at the tissue level.",
    "foundations": "Tissue repair depends on coordinated cellular activity and extracellular matrix organization. Re-epithelialization restores a surface barrier; fibroblasts deposit matrix; vascular growth supports local tissue demands. Remodeling changes collagen organization and mechanical properties. Scar formation may stabilize tissue but can alter original function. Healing is influenced by tissue type, perfusion, underlying conditions and mechanical stress.",
    "mechanism": "Persistent inflammation, impaired blood supply and disruption of tissue integrity can interfere with recovery. Wound separation, excessive scar formation or infection may involve different mechanisms. Surface redness or swelling can occur during inflammation without establishing infection, while the absence of a visible change does not guarantee normal deep tissue healing. Actual postoperative concerns require qualified assessment and local guidance.",
    "application": "Compare fictional repair schematics showing continuous surface epithelium with different underlying matrix organization. Explain why superficial appearance alone cannot establish healing quality or predict mechanical function.",
    "labels": [
      "Epithelial repair",
      "Matrix deposition",
      "Remodeling",
      "Functional recovery"
    ],
    "question": "Can a superficially closed wound still have incomplete deeper repair?",
    "options": [
      "No, surface closure proves full recovery",
      "Only when no collagen exists",
      "Deep tissue does not heal",
      "Yes"
    ],
    "answer": 3,
    "answerExplanation": "Surface continuity and deeper mechanical remodeling are distinct aspects of healing.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §4.6 Tissue Injury and Aging.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/4-6-tissue-injury-and-aging",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m6",
    "id": "mbbs-clin-y4-m6-s5",
    "name": "Human factors and escalation",
    "objective": "Analyze human factors and communication in simulated acute care escalation.",
    "foundations": "Human factors examines how people, tasks, technology, environment and organization interact. Acute care can involve competing demands, interruptions, uncertainty and rapidly changing information. A team needs accurate observations and clarity about responsibility; a single stable value or computer-generated score cannot establish clinical safety. Recognizing limits and requesting qualified review are essential educational competencies.",
    "mechanism": "Communication failure can result from ambiguous wording, delayed information transfer or unconfirmed assumptions. Clear escalation separates observation, timing and concern from unverified explanations, while the receiving team confirms receipt and responsibility. Debriefing identifies contributors and opportunities for improvement rather than attributing every problem to one person. Actual acute care must follow professional roles and approved emergency pathways.",
    "application": "A fictional team receives conflicting observations from two monitors. Explain why equipment and measurement context should be reviewed without dismissing the potential concern. Identify how to communicate uncertainty and request qualified assessment.",
    "labels": [
      "Observation",
      "Human and system factors",
      "Escalation",
      "Debrief"
    ],
    "question": "Does a stable reading from one device justify ignoring other concerning changes?",
    "options": [
      "No",
      "Yes, always",
      "Only if the device is expensive",
      "It establishes a diagnosis"
    ],
    "answer": 0,
    "answerExplanation": "Different measurements represent different processes and may reveal conflicting evidence.",
    "sourceLabel": "WHO Patient Safety Curriculum Guide: Multi-professional Edition (2011), public overview.",
    "reference": "https://www.who.int/publications/i/item/9789241501958/",
    "activity": "/cases",
    "diagramKind": "comparison"
  }
];
