import type {DetailedChapter} from "@/lib/content/detailed-chapters";
/** Original specialty foundations, not a clinical protocol or professional qualification. */
export const MBBS_SPECIALTIES:DetailedChapter[]=[
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "mbbs-special-y4-m1-s4",
    "name": "Hematology and oncology",
    "objective": "Relate marrow function, blood-cell disorders and malignancy to laboratory findings.",
    "foundations": "Hematopoietic stem cells generate red cells, white cells and platelets through regulated differentiation. Erythropoiesis depends on marrow function, nutrient supply and erythropoietin signaling. Anemia may reflect reduced production, loss or accelerated destruction. Leukopenia and thrombocytopenia concern different cell populations. A low count in several lineages can suggest a shared production problem but also has other explanations. Hematological malignancies arise from abnormal clonal populations at different stages of differentiation.",
    "mechanism": "Leukemia can disrupt marrow function through malignant cell expansion; lymphoma arises in lymphoid tissue and may involve marrow or other sites. Solid tumors may affect blood counts through inflammation, bleeding or marrow involvement. Morphology, immunophenotyping, molecular findings and clinical context contribute distinct evidence. Tumor grade describes selected biological or microscopic features; stage describes extent. Neither a blood count nor an isolated molecular marker establishes every feature of a malignancy.",
    "application": "Compare two fictional panels: one shows isolated low hemoglobin, another reductions in all three major cell lineages. Explain why the second raises a broader marrow-function question, without concluding that either establishes cancer.",
    "labels": [
      "Marrow stem cell",
      "Differentiation",
      "Circulating blood cells",
      "Disease mechanisms"
    ],
    "question": "Does low hemoglobin alone establish a malignant disorder?",
    "options": [
      "No, many production, loss and destruction mechanisms are possible",
      "Yes, in every adult",
      "Only when white cells are normal",
      "It proves a tumor stage"
    ],
    "answer": 0,
    "answerExplanation": "Anemia is a measured finding with many possible etiologies.",
    "sourceLabel": "MSD Manual Professional, Evaluation of Anemia; NCI Diagnosis and Staging. Background source records consulted 8 December 2026.",
    "reference": "https://www.msdmanuals.com/professional/hematology/approach-to-the-patient-with-anemia/evaluation-of-anemia",
    "activity": "/subjects/mbbs#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "mbbs-special-y4-m1-s5",
    "name": "Rheumatology and infectious disease",
    "objective": "Compare inflammatory joint disease, mechanical injury and infection.",
    "foundations": "Synovial joints contain articular cartilage, synovial fluid and supporting structures. Osteoarthritis involves changes in cartilage, subchondral bone and other joint tissues. Rheumatoid arthritis involves immune-mediated synovial inflammation and may affect other organs. Crystal-associated arthritis and infectious arthritis can also cause inflammatory symptoms. Pain, swelling and reduced movement do not independently establish one mechanism.",
    "mechanism": "Inflammatory mediators can increase vascular permeability, sensitization and tissue injury. Persistent synovitis can contribute to erosion and altered joint architecture. Mechanical loading may influence symptoms without establishing absence of inflammation. Infection within a joint can damage tissue rapidly and requires qualified clinical assessment. Inflammatory markers are nonspecific; the distribution, time course, clinical context and appropriate investigations help distinguish alternatives.",
    "application": "A fictional case includes swelling and stiffness in one joint. Compare infectious, crystal-associated, immune-mediated and mechanical hypotheses. Identify why a raised inflammatory marker cannot discriminate them alone; real acute painful swelling requires professional assessment.",
    "labels": [
      "Joint structure",
      "Inflammation",
      "Tissue injury",
      "Competing mechanisms"
    ],
    "question": "Does increased CRP alone distinguish infectious from autoimmune arthritis?",
    "options": [
      "Yes, always",
      "No",
      "Only if the joint is painful",
      "It proves mechanical injury"
    ],
    "answer": 1,
    "answerExplanation": "CRP reflects inflammatory activity but is not specific to one etiology.",
    "sourceLabel": "MSD Manual Professional, Evaluation of the Patient With Joint Symptoms; public source record consulted 8 December 2026.",
    "reference": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/approach-to-the-patient-with-joint-symptoms/evaluation-of-the-patient-with-joint-symptoms",
    "activity": "/subjects/microbiology#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m2",
    "id": "mbbs-special-y4-m2-s1",
    "name": "Abdominal and thoracic conditions",
    "objective": "Relate thoracoabdominal anatomy to obstruction, inflammation and impaired organ function.",
    "foundations": "Thoracic and abdominal conditions involve organs, cavities, supporting structures and shared vascular pathways. The pleural space normally supports lung movement through pressure relationships; gas or fluid accumulation can alter respiratory mechanics. Within the abdomen, the bowel transports and absorbs contents, the mesentery carries blood supply and peritoneal surfaces organize many organ relationships. Pain can originate from visceral or somatic structures.",
    "mechanism": "Intestinal obstruction impedes movement of contents and can produce distension, altered fluid distribution and impaired perfusion in some circumstances. Peritoneal inflammation can affect adjacent tissues and protective muscular responses. Pleural abnormalities can limit lung expansion independently of airway narrowing. Structural change, regional blood flow and pressure relationships may interact. Clinical presentations are not specific to one condition and require qualified examination and investigation.",
    "application": "Compare fictional cross-sections showing a distended bowel loop and a collection of pleural fluid. Describe the distinct effects on transport and lung mechanics, without interpreting them as actual diagnostic images or recommending surgery.",
    "labels": [
      "Regional anatomy",
      "Transport or pressure change",
      "Organ dysfunction",
      "Clinical evidence"
    ],
    "question": "Does pleural fluid directly occupy the intestinal lumen?",
    "options": [
      "Yes, in every case",
      "Only with bowel obstruction",
      "No, the pleural cavity is anatomically separate",
      "The two spaces are identical"
    ],
    "answer": 2,
    "answerExplanation": "Pleural and abdominal structures occupy distinct anatomical compartments.",
    "sourceLabel": "OpenStax Anatomy and Physiology 2e (2022), organ-system chapters; foundational reference, chapter index consulted.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/anatomy#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m2",
    "id": "mbbs-special-y4-m2-s3",
    "name": "Surgical oncology",
    "objective": "Distinguish local tumor extent, microscopic margins and systemic disease in surgical oncology.",
    "foundations": "Surgical oncology considers tumor location, anatomical relationships, extent and the person's overall condition. A biopsy provides tissue for pathological characterization. Staging describes the extent of a malignancy using disease-specific criteria; grading describes microscopic or biological characteristics. Local invasion, regional lymph-node involvement and distant spread are distinct observations. Surgery can serve diagnostic, local-control or symptom-related purposes depending on context.",
    "mechanism": "Pathological margin assessment examines the relationship between tumor and the edge of removed tissue. A negative sampled margin does not guarantee absence of disease elsewhere. Lymphatic and blood-borne dissemination are possible routes of spread, but patterns differ by tumor type. Decisions integrate pathology, imaging, patient goals, potential benefits and harms and multidisciplinary evidence. This chapter does not specify surgical techniques or management protocols.",
    "application": "In a fictional pathology report, a local specimen has a negative margin but no information on distant disease. Explain why the report cannot establish complete absence of malignancy in the body. Separate local findings from staging evidence.",
    "labels": [
      "Primary tumor",
      "Local invasion",
      "Regional or distant spread",
      "Multidisciplinary assessment"
    ],
    "question": "What does a negative sampled surgical margin establish?",
    "options": [
      "Proof of no distant disease",
      "A universal cure",
      "Exact future recurrence risk",
      "No tumor identified at that assessed edge"
    ],
    "answer": 3,
    "answerExplanation": "A margin concerns the assessed specimen edge, not all other sites or future outcomes.",
    "sourceLabel": "National Cancer Institute, Diagnosis and Staging; public overview consulted 8 December 2026.",
    "reference": "https://www.cancer.gov/about-cancer/diagnosis-staging",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m2",
    "id": "mbbs-special-y4-m2-s5",
    "name": "Perioperative patient safety",
    "objective": "Explain perioperative safety as a coordinated system of communication and verification.",
    "foundations": "Perioperative safety spans pre-procedure assessment, intervention and recovery. Relevant information includes patient identity, planned procedure, consent, allergies, medication information, equipment readiness and concerns identified by the team. Safety checks support a common understanding, but completion of a checklist alone does not establish clinical readiness or eliminate complications.",
    "mechanism": "Risks can arise when records conflict, information is missing, equipment fails or roles are unclear. Explicit verification and communication reduce reliance on assumptions. Human factors such as time pressure and interruptions can affect performance. Post-procedure transitions require accurate transfer of observations, concerns and responsibility. Real perioperative practice requires authorized personnel and current facility procedures; this lesson is a conceptual safety exercise.",
    "application": "A fictional checklist is marked complete despite conflicting procedure descriptions. Identify the discrepancy as unresolved and explain why qualified team clarification is needed rather than trusting the checkmark alone.",
    "labels": [
      "Assessment",
      "Team verification",
      "Recovery information",
      "Learning from incidents"
    ],
    "question": "Does a completed checklist guarantee that every underlying item is correct?",
    "options": [
      "No, meaningful verification remains necessary",
      "Yes, always",
      "It replaces consent",
      "It removes professional accountability"
    ],
    "answer": 0,
    "answerExplanation": "A checklist supports verification but cannot guarantee the accuracy of its inputs.",
    "sourceLabel": "WHO Clinical Checklists and Surgical Safety Checklist resources; public overview consulted 8 December 2026.",
    "reference": "https://www.who.int/tools/clinical-checklists",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m3",
    "id": "mbbs-special-y4-m3-s2",
    "name": "Pediatric respiratory and gastrointestinal disease",
    "objective": "Connect age-dependent respiratory and digestive physiology to childhood disease mechanisms.",
    "foundations": "Children have developing airways, lungs, immune systems and gastrointestinal functions. Respiratory disease can involve airflow obstruction, airway inflammation, impaired gas exchange or altered respiratory control. Gastrointestinal disease can involve secretion, absorption, motility or barrier injury. Fluid turnover and physiological reserve vary with age, so an adult presentation cannot automatically be used as a pediatric reference.",
    "mechanism": "Airway resistance increases as airway caliber decreases, with the precise relationship depending on flow and geometry. Vomiting or diarrhea may change net fluid and electrolyte balance. Nutrition, baseline health and ongoing losses influence the consequences. Respiratory effort, oxygenation and circulation are distinct variables; one measurement cannot establish overall stability. Actual illness severity and clinical management require age-appropriate professional assessment.",
    "application": "A fictional child model shows increasing respiratory resistance but unchanged oxygen saturation. Explain why increased work of breathing can occur despite a stable saturation. Separately calculate net balance from synthetic intake 500 and losses 650 units: −150 units.",
    "labels": [
      "Airway caliber",
      "Respiratory work",
      "Intestinal losses",
      "Age-dependent reserve"
    ],
    "question": "Does unchanged saturation establish unchanged respiratory effort?",
    "options": [
      "Yes, always",
      "No, oxygenation and effort are distinct",
      "It measures fluid losses",
      "It directly measures airway radius"
    ],
    "answer": 1,
    "answerExplanation": "A saturation measurement does not quantify mechanical effort or all aspects of ventilation.",
    "sourceLabel": "OpenStax Anatomy and Physiology 2e (2022), organ-system chapters; foundational reference, chapter index consulted.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/index",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m3",
    "id": "mbbs-special-y4-m3-s3",
    "name": "Developmental disorders",
    "objective": "Distinguish developmental domains and describe neurodevelopmental assessment principles.",
    "foundations": "Development includes communication, movement, cognition, adaptive functioning and social participation. Neurodevelopmental conditions can affect one or several domains and have heterogeneous presentations. Intellectual disability involves intellectual and adaptive functioning; autism involves characteristic patterns of social communication and restricted or repetitive behaviors, with substantial individual variation. A developmental difference is not a measure of a person's dignity or potential.",
    "mechanism": "Assessment considers history, developmental trajectory, hearing and vision where relevant, opportunities for learning, communication context and functional strengths and needs. A screening observation is not a diagnosis. Coexisting conditions and environmental barriers can change participation. Appropriate supports may address communication, accessibility and daily activities. Actual diagnosis and intervention planning require qualified assessment with the individual and family.",
    "application": "A fictional learner notices a difference in expressive language but has no information about comprehension, hearing or daily function. Identify the domains that need separate consideration instead of assigning a neurodevelopmental label.",
    "labels": [
      "Developmental domains",
      "Functional strengths",
      "Context and barriers",
      "Qualified assessment"
    ],
    "question": "Does one communication difference establish a specific neurodevelopmental diagnosis?",
    "options": [
      "Yes, always",
      "It measures intelligence exactly",
      "No, multiple domains and context matter",
      "It determines future abilities"
    ],
    "answer": 2,
    "answerExplanation": "A single observation cannot establish a complex developmental condition or individual prognosis.",
    "sourceLabel": "WHO Mental Health Gap Action Programme (mhGAP) guideline (2023), NCBI Bookshelf NBK598414; public overview consulted.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK598414/",
    "activity": "/subjects/nursing#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m3",
    "id": "mbbs-special-y4-m3-s4",
    "name": "Gynecologic pathology",
    "objective": "Compare structural and nonstructural mechanisms of gynecologic pathology.",
    "foundations": "Gynecologic pathology includes conditions of the uterus, cervix, ovaries and surrounding tissues. Fibroids are benign smooth-muscle tumors that can alter uterine anatomy. Endometriosis involves endometrial-like tissue outside the uterus and may be associated with inflammation and pain. Abnormal bleeding can result from structural abnormalities, ovulatory disturbance, endometrial processes or coagulation-related mechanisms. Pregnancy-related bleeding requires a different clinical context.",
    "mechanism": "Symptoms reflect interactions among tissue architecture, hormonal regulation, inflammation and sensory pathways. A structural lesion may be asymptomatic, while pain or bleeding can have multiple causes. Histological findings, imaging and laboratory measurements provide different evidence. Screening for cervical disease is distinct from evaluation of symptoms. Actual diagnostic classification and care depend on current evidence, clinical context and qualified professionals.",
    "application": "A fictional record describes abnormal bleeding and an image showing a uterine mass. Explain why the structural finding could be relevant but does not independently establish the source of symptoms or whether the lesion is malignant.",
    "labels": [
      "Structural pathology",
      "Hormonal regulation",
      "Inflammation",
      "Symptom interpretation"
    ],
    "question": "Does identification of a uterine mass automatically establish malignancy?",
    "options": [
      "Yes, always",
      "Only if bleeding is present",
      "All masses have identical biology",
      "No, tissue characterization and context are needed"
    ],
    "answer": 3,
    "answerExplanation": "Structural findings require appropriate characterization; benign and malignant processes differ.",
    "sourceLabel": "MSD Manual Professional, Introduction to Abnormal Uterine Bleeding; public source record consulted 8 December 2026.",
    "reference": "https://www.msdmanuals.com/professional/gynecology-and-obstetrics/abnormal-uterine-bleeding/introduction-to-abnormal-uterine-bleeding",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m3",
    "id": "mbbs-special-y4-m3-s5",
    "name": "Adolescent health",
    "objective": "Explain adolescent health through development, autonomy, prevention and psychosocial context.",
    "foundations": "Adolescence involves pubertal changes, evolving cognition, identity, relationships and increasing autonomy. Endocrine signals contribute to physical maturation, but developmental timing and social circumstances vary. Nutrition, sleep, activity, mental wellbeing, safety and access to healthcare can influence health. The adolescent's own account and preferences deserve respectful attention alongside relevant caregiver information.",
    "mechanism": "Health risks arise through interacting biological, social and environmental factors, including stigma and barriers to support. Confidential communication can help people seek care, while safeguarding and consent obligations depend on jurisdiction and context. Mental health symptoms require assessment of duration, impairment and alternative explanations. Prevention should support health literacy and access without making assumptions about behavior or identity.",
    "application": "A fictional adolescent reports difficulty sleeping and declining school participation. Consider biological timing, stress, environment and health-related mechanisms. Identify questions that respect the person's perspective and distinguish symptoms from unsupported labels.",
    "labels": [
      "Pubertal development",
      "Psychosocial context",
      "Health access",
      "Prevention and support"
    ],
    "question": "Does a change in school participation alone establish a psychiatric diagnosis?",
    "options": [
      "No, multiple explanations are possible",
      "Yes, always",
      "It proves poor motivation",
      "It establishes a specific hormone disorder"
    ],
    "answer": 0,
    "answerExplanation": "Functional changes need contextual assessment rather than assumptions about their cause.",
    "sourceLabel": "WHO Mental health of adolescents, fact sheet; public record consulted 8 December 2026.",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health",
    "activity": "/subjects/mbbs#year-5",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m4",
    "id": "mbbs-special-y4-m4-s1",
    "name": "Neurological localization",
    "objective": "Localize motor and sensory abnormalities using pathway anatomy.",
    "foundations": "The motor system includes cortical and subcortical networks, descending pathways, spinal motor neurons, peripheral nerves, neuromuscular junctions and muscle. Most corticospinal fibers cross in the lower medulla; damage at different levels can produce different distributions of motor impairment. Upper motor neuron dysfunction can alter reflex regulation and tone, while lower motor neuron dysfunction may reduce reflexes and contribute to denervation. Timing affects the observed pattern.",
    "mechanism": "Sensory modalities use partly distinct pathways. Dorsal-column pathways convey information including vibration and conscious position sense, while anterolateral pathways convey pain and temperature-related information. Peripheral nerve distributions differ from spinal root patterns. Cranial nerve findings can add information about brainstem or peripheral structures. Localization is a hypothesis based on combined findings and cannot by itself identify etiology.",
    "application": "Compare fictional unilateral motor impairment with a separate isolated peripheral nerve distribution. Explain how side, distribution and associated sensory observations inform the localization question. Actual sudden neurological symptoms require urgent professional evaluation.",
    "labels": [
      "Motor cortex",
      "Descending tract",
      "Spinal motor neuron",
      "Peripheral nerve and muscle"
    ],
    "question": "Does identifying a probable anatomical level establish the cause of the lesion?",
    "options": [
      "Yes, always",
      "No, localization and etiology are distinct",
      "It establishes a particular treatment",
      "It rules out all systemic disease"
    ],
    "answer": 1,
    "answerExplanation": "Anatomical localization describes where dysfunction may occur, not what caused it.",
    "sourceLabel": "OpenStax Anatomy and Physiology 2e (2022), §12.3 Function of Nervous Tissue and chapter 14 review.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-3-the-function-of-nervous-tissue",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m4",
    "id": "mbbs-special-y4-m4-s3",
    "name": "Cognitive disorders",
    "objective": "Distinguish acute changes in attention from longer-term cognitive syndromes.",
    "foundations": "Cognition includes attention, memory, language, executive function, perception and other processes. Delirium is characterized by an acute disturbance of attention and awareness with a fluctuating course, commonly associated with an underlying physiological disturbance. Dementia describes acquired cognitive decline affecting functioning; it has diverse etiologies and trajectories. Both can coexist. Cognitive symptoms are not inevitable consequences of aging.",
    "mechanism": "Acute illness, medication effects, metabolic disturbance, sleep disruption and other factors can affect attention and cognition. Longer-term neurodegenerative, vascular and other processes may alter cognitive networks. Baseline function, onset and fluctuation provide important evidence. Screening tasks sample selected domains and can be affected by language, education, hearing or vision. An isolated score does not establish diagnosis or capacity.",
    "application": "Compare fictional profile A with a rapid fluctuating change in attention and profile B with gradually changing daily function. Identify why time course changes the reasoning question, while recognizing that real acute confusion requires prompt qualified assessment.",
    "labels": [
      "Baseline cognition",
      "Time course",
      "Attention and function",
      "Competing causes"
    ],
    "question": "Which observation particularly supports an acute cognitive disturbance hypothesis?",
    "options": [
      "Age alone",
      "A low score without context",
      "New fluctuating attention compared with baseline",
      "A single forgotten word in every case"
    ],
    "answer": 2,
    "answerExplanation": "An acute fluctuating change in attention is a central feature of delirium, but cause needs assessment.",
    "sourceLabel": "WHO Mental Health Gap Action Programme (mhGAP) guideline (2023), NCBI Bookshelf NBK598414; public overview consulted.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK598414/",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m4",
    "id": "mbbs-special-y4-m4-s4",
    "name": "Mood and psychotic disorders",
    "objective": "Distinguish mood symptoms, psychotic phenomena and functional assessment.",
    "foundations": "Mood disorders involve clinically significant disturbances of mood and related function. Depressive presentations may involve persistent low mood or reduced interest with other changes. Bipolar disorders involve episodes of mania or hypomania and may include depression. Psychotic phenomena include delusions, hallucinations or disorganized thinking; they may occur in several psychiatric, neurological, medical or substance-related contexts.",
    "mechanism": "Clinical reasoning considers time course, severity, functional effects, safety, sleep, substance and medication exposure, and medical or neurological alternatives. A hallucination alone does not establish schizophrenia, nor does ordinary sadness establish a depressive disorder. Mental health conditions reflect interacting biological, psychological and social factors rather than one universal neurotransmitter explanation. Respectful assessment and support require qualified professional practice.",
    "application": "In a fictional presentation, a person describes an unusual perceptual experience with an uncertain time course. Identify missing context and explain why the experience should be described accurately without attaching a diagnosis or stigmatizing label.",
    "labels": [
      "Reported experience",
      "Time course",
      "Functional effect",
      "Context and qualified assessment"
    ],
    "question": "Does one hallucination independently establish schizophrenia?",
    "options": [
      "Yes, always",
      "Only in adolescents",
      "It identifies a single biological cause",
      "No, psychotic experiences may occur in several contexts"
    ],
    "answer": 3,
    "answerExplanation": "A symptom does not by itself meet criteria for a particular disorder.",
    "sourceLabel": "WHO Mental Health Gap Action Programme (mhGAP) guideline (2023), NCBI Bookshelf NBK598414; public overview consulted.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK598414/",
    "activity": "/subjects/mbbs#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m4",
    "id": "mbbs-special-y4-m4-s5",
    "name": "Psychosocial assessment",
    "objective": "Construct a respectful biopsychosocial formulation and distinguish it from a diagnosis.",
    "foundations": "Psychosocial assessment examines the person's concerns, functioning, relationships, living circumstances, supports, stressors and priorities. Biological contributors, psychological experiences and social conditions can influence one another. A formulation organizes plausible contributing and maintaining factors while preserving uncertainty. It differs from a diagnostic label, which applies defined clinical criteria where appropriate.",
    "mechanism": "Predisposing, precipitating, perpetuating and protective factors can provide a framework, but these are hypotheses rather than fixed facts. Cultural context, language, stigma and past experiences can affect disclosure and access to support. Identifying strengths and resources is as important as identifying difficulties. Confidentiality, consent and safety concerns require appropriate professional handling. A person's values must not be inferred solely from group membership.",
    "application": "For a fictional student experiencing poor sleep and reduced participation, outline possible stressors, supports and biological contributors. Label what is reported and what is inferred. Do not decide a diagnosis or collect identifiable information.",
    "labels": [
      "Biological context",
      "Psychological experience",
      "Social circumstances",
      "Protective factors"
    ],
    "question": "Is a biopsychosocial formulation a list of proven causes?",
    "options": [
      "No, it organizes evidence and revisable hypotheses",
      "Yes, every factor is proven",
      "It replaces the person's perspective",
      "It guarantees a diagnosis"
    ],
    "answer": 0,
    "answerExplanation": "Formulation supports understanding but remains open to revision as evidence changes.",
    "sourceLabel": "WHO Mental Health Gap Action Programme (mhGAP) guideline (2023), NCBI Bookshelf NBK598414; public overview consulted.",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK598414/",
    "activity": "/subjects/mbbs#year-5",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m5",
    "id": "mbbs-special-y4-m5-s2",
    "name": "Otolaryngology",
    "objective": "Trace auditory, vestibular and upper-airway functions in ENT presentations.",
    "foundations": "The external ear collects sound, the tympanic membrane and ossicles transmit mechanical vibration, and the cochlea converts vibration into neural activity through hair cells. Conductive hearing impairment concerns sound transmission to the inner ear, whereas sensorineural impairment concerns cochlear or neural function. Vestibular organs detect head motion and orientation. The nasal cavity, pharynx and larynx contribute to airflow, swallowing, voice and sensory function.",
    "mechanism": "Different stages of sound transmission can produce similar subjective hearing difficulty. Vestibular signals integrate with vision and proprioception to support balance; dizziness is not specific to vestibular disease. Upper-airway symptoms may reflect mucosal inflammation, obstruction or altered neural and muscular function. Examination and appropriate tests help distinguish mechanisms. Actual airway or sudden sensory changes require qualified clinical assessment.",
    "application": "Compare fictional sound-transmission diagrams: one with reduced ossicular movement, another with altered cochlear transduction. Explain why both reduce hearing through different stages and why the diagram is not a diagnosis.",
    "labels": [
      "External and middle ear",
      "Cochlear hair cells",
      "Auditory nerve",
      "Central processing"
    ],
    "question": "Where does mechanical sound vibration become a neural sensory signal?",
    "options": [
      "External ear canal alone",
      "Cochlear hair-cell system",
      "Nasal septum",
      "Tympanic membrane alone"
    ],
    "answer": 1,
    "answerExplanation": "Cochlear hair cells transduce mechanical motion into changes in cellular signaling.",
    "sourceLabel": "OpenStax Anatomy and Physiology 2e (2022), chapter 14 review: hearing and equilibrium.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-chapter-review",
    "activity": "/subjects/anatomy#year-3",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m5",
    "id": "mbbs-special-y4-m5-s3",
    "name": "Dermatology",
    "objective": "Connect skin architecture, inflammatory responses and lesion description.",
    "foundations": "Skin includes an epidermal barrier, dermal connective tissue, vessels, nerves and accessory structures. Keratinocytes contribute to barrier formation; melanocytes produce melanin; immune cells participate in local defense. The dermis provides support, sensation and vascular exchange. Skin findings may reflect altered barrier function, inflammation, infection, pigment change, vascular processes or abnormal growth.",
    "mechanism": "A lesion description records morphology, distribution, color, size and evolution rather than assuming a cause. Macules are flat changes in color, papules are small raised solid lesions, and vesicles contain fluid; terminology varies with size and context. Inflammation can alter color and texture differently across skin tones. Sampling, lighting and history matter. A photograph or single lesion type cannot independently establish diagnosis or malignancy.",
    "application": "Compare fictional diagrams of a flat color change, a raised solid lesion and a fluid-filled lesion. Describe their morphology before considering causes. Explain why different mechanisms can produce similar visual patterns.",
    "labels": [
      "Epidermal barrier",
      "Dermis and vessels",
      "Lesion morphology",
      "Context"
    ],
    "question": "What distinguishes a vesicle from a solid papule conceptually?",
    "options": [
      "It is always malignant",
      "It occurs only in one skin tone",
      "It contains fluid",
      "It has no relation to skin structure"
    ],
    "answer": 2,
    "answerExplanation": "Vesicles are small fluid-containing elevations; papules are solid elevations.",
    "sourceLabel": "OpenStax Anatomy and Physiology 2e (2022), chapter 5, integumentary system.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-introduction",
    "activity": "/histology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m5",
    "id": "mbbs-special-y4-m5-s4",
    "name": "Urology",
    "objective": "Distinguish renal filtration from urinary transport, storage and emptying.",
    "foundations": "Urine formed in the kidneys passes through collecting systems, ureters, bladder and urethra. Ureteral smooth muscle supports transport; the bladder stores urine through coordinated compliance and sphincter regulation. Voiding involves neural control of detrusor and outlet function. Urology addresses structural and functional conditions of the urinary tract and relevant reproductive structures, while nephrology emphasizes renal function and medical kidney disease.",
    "mechanism": "Obstruction can raise pressure upstream and affect renal function, while bladder dysfunction may alter storage or emptying without initially changing glomerular filtration. Hematuria describes blood in urine and may originate from multiple locations; urinary frequency can reflect urine production, bladder function or other factors. Symptoms, urine measurements, imaging and renal markers describe distinct aspects of physiology. Real urinary obstruction or bleeding requires professional assessment.",
    "application": "In a fictional model, urine production is held constant while bladder emptying becomes incomplete. Explain why residual volume can rise without establishing that filtration increased. Identify distinct questions about transport and kidney function.",
    "labels": [
      "Kidney filtration",
      "Ureteral transport",
      "Bladder storage",
      "Coordinated emptying"
    ],
    "question": "Does incomplete bladder emptying directly prove increased glomerular filtration?",
    "options": [
      "Yes, always",
      "Only when urine is visible",
      "It measures nephron number",
      "No"
    ],
    "answer": 3,
    "answerExplanation": "Storage and outlet function are separate from the amount filtered by the kidneys.",
    "sourceLabel": "OpenStax Anatomy and Physiology 2e (2022), chapter 25, urinary system.",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-introduction",
    "activity": "/subjects/anatomy#year-2",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m5",
    "id": "mbbs-special-y4-m5-s5",
    "name": "Rehabilitation and disability",
    "objective": "Distinguish impairment, activity limitations and participation restrictions.",
    "foundations": "Rehabilitation aims to optimize functioning and participation for people with health conditions, injury or disability. Impairments concern body structure or function, activity limitations concern tasks, and participation restrictions concern involvement in life situations. Environmental and personal factors influence how a condition affects daily life. Similar impairments can produce different functional consequences depending on support and accessibility.",
    "mechanism": "Rehabilitation may involve complementary expertise in movement, daily activities, communication, assistive products and psychological or social support. Goals should be meaningful to the individual and adapted to their circumstances. Functional outcomes may not change in parallel with a disease marker or anatomical image. Accessibility and environmental modification can improve participation even when an impairment persists. Individual rehabilitation plans require appropriately qualified professionals.",
    "application": "Compare two fictional people with similar mobility impairment but different access to transport and accessible buildings. Explain why participation can differ and identify possible outcome measures related to personally important activities.",
    "labels": [
      "Body function",
      "Activity",
      "Participation",
      "Environmental support"
    ],
    "question": "Can participation improve even if an underlying impairment persists?",
    "options": [
      "Yes, support and accessibility can change functioning",
      "No, impairment fixes every outcome",
      "Only after all symptoms disappear",
      "Participation is identical to laboratory results"
    ],
    "answer": 0,
    "answerExplanation": "Functioning depends on interactions between health, activities and environment.",
    "sourceLabel": "WHO Rehabilitation fact sheet; public overview consulted 8 December 2026.",
    "reference": "https://www.who.int/news-room/fact-sheets/detail/rehabilitation/",
    "activity": "/subjects/nursing#year-4",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m6",
    "id": "mbbs-special-y4-m6-s1",
    "name": "Recognition of deterioration",
    "objective": "Interpret changing physiological observations and recognize the limits of single measurements.",
    "foundations": "Clinical deterioration refers to worsening physiological or functional status. Ventilation, oxygenation, circulation, neurological function and other variables reflect different processes. A trend relative to baseline may provide information that a single measurement misses. Measurements can be affected by equipment, technique and biological variability, but possible error does not justify disregarding a concerning change.",
    "mechanism": "Compensatory responses may preserve arterial pressure temporarily despite reduced output or altered perfusion. Oxygen saturation does not measure ventilation or hemoglobin concentration. Altered awareness can have multiple physiological causes. Qualified assessment integrates observations and time course, and communication should make the concern and uncertainty explicit. Online calculations and fictional observations are not emergency assessment systems.",
    "application": "A fictional observation series has unchanged saturation while respiratory effort and responsiveness worsen. Describe the conflicting findings and the need for qualified assessment; do not infer stability from the saturation or independently choose an intervention.",
    "labels": [
      "Baseline",
      "Changing observations",
      "Integrated concern",
      "Qualified reassessment"
    ],
    "question": "Does a stable saturation rule out clinical deterioration?",
    "options": [
      "Yes, always",
      "No",
      "Only in acute care",
      "It directly measures awareness"
    ],
    "answer": 1,
    "answerExplanation": "Saturation represents only one part of physiology and may remain stable while other functions worsen.",
    "sourceLabel": "MSD Manual Professional, Shock; public source record consulted 8 December 2026. Pathophysiology only.",
    "reference": "https://www.msdmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock",
    "activity": "/cases",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m6",
    "id": "mbbs-special-y4-m6-s3",
    "name": "Shock mechanisms",
    "objective": "Differentiate hypovolemic, cardiogenic, obstructive and distributive circulatory failure.",
    "foundations": "Shock is circulatory failure with inadequate tissue perfusion and related cellular dysfunction. Hypovolemic mechanisms involve reduced effective circulating volume; cardiogenic mechanisms involve impaired cardiac pumping; obstructive mechanisms impede filling or ejection; distributive mechanisms involve abnormal vascular tone and flow distribution. Mixed mechanisms are possible. A single pressure value cannot identify the category or establish tissue oxygen delivery.",
    "mechanism": "Global oxygen delivery equals cardiac output multiplied by arterial oxygen content with appropriate unit conversion. Tissue extraction, microvascular distribution and oxygen utilization also influence outcomes. Reduced flow and inflammatory processes can contribute to cellular and organ injury. Lactate elevation has several potential mechanisms and is not exclusively a direct marker of oxygen deficiency. Actual shock is an emergency requiring immediate qualified care and current local protocols.",
    "application": "In a synthetic model with arterial content 18 mL/dL and cardiac output 5 L/min, delivery is 900 mL/min. At 3 L/min it falls to 540 mL/min with unchanged content. Explain why the calculation identifies a flow contribution but not the cause of reduced flow.",
    "labels": [
      "Circulating volume",
      "Pump function",
      "Flow obstruction",
      "Vascular distribution"
    ],
    "question": "At fixed oxygen content, what happens to modeled delivery when output falls from 5 to 3 L/min?",
    "options": [
      "It rises by 40%",
      "It stays unchanged",
      "It decreases by 40%",
      "It necessarily reaches zero"
    ],
    "answer": 2,
    "answerExplanation": "The delivery ratio is 3/5 = 0.6, a 40% decrease.",
    "sourceLabel": "MSD Manual Professional, Shock; public source record consulted 8 December 2026. Pathophysiology only.",
    "reference": "https://www.msdmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock",
    "activity": "/physiology",
    "diagramKind": "comparison"
  }
];
