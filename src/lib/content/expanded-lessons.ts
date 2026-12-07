import type {Entry,QuizQuestion,Subject,TopicId,SubjectId} from "@/lib/content-types";
export const EXPANDED_LESSONS=[
  {
    "subject": "anatomy",
    "topic": "respiratory",
    "id": "alveolar-barrier",
    "name": "Alveolar diffusion barrier",
    "description": "Type I alveolar epithelial cells form a thin gas exchange surface. Type II cells produce surfactant and contribute to epithelial repair. The diffusion barrier includes alveolar lining, epithelium, basal laminae and capillary endothelium. Flux increases with surface area and partial-pressure gradient and decreases with thickness.",
    "note": "Surfactant reduces surface tension. Edema can impair gas transfer by increasing diffusion distance.",
    "labels": [
      "Alveolar gas",
      "Type I epithelium",
      "Basal laminae",
      "Capillary endothelium",
      "Blood"
    ],
    "question": "What change generally reduces diffusion?",
    "correct": "Increased barrier thickness",
    "incorrect": "Increased surface area",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system"
  },
  {
    "subject": "anatomy",
    "topic": "integumentary",
    "id": "epithelial-histology",
    "name": "Epithelial histology",
    "description": "Epithelia are classified by cell layers and apical cell shape. Simple squamous epithelium facilitates exchange; cuboidal and columnar cells often support secretion or absorption; stratified squamous epithelia provide protection. All epithelia have polarity and rest on a basement membrane.",
    "note": "Classify stratified epithelia by surface-cell shape, not basal-cell shape.",
    "labels": [
      "Apical surface",
      "Epithelial cells",
      "Basement membrane",
      "Connective tissue"
    ],
    "question": "What defines simple epithelium?",
    "correct": "One cell layer",
    "incorrect": "Many cell layers",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/4-2-epithelial-tissue"
  },
  {
    "subject": "genetics",
    "topic": "mutation",
    "id": "sickle-variant",
    "name": "HBB variation and sickle cell disease",
    "description": "The HbS variant replaces glutamate with valine at residue six of mature beta globin. Under deoxygenated conditions HbS can polymerize, deforming red cells and contributing to hemolysis and vaso-occlusion. Disease severity depends on genotype and modifying factors.",
    "note": "A missense variant changes an amino acid; genetic variation is not synonymous with disease.",
    "labels": [
      "HBB variant",
      "Altered beta globin",
      "HbS polymerization",
      "Red cell deformation"
    ],
    "question": "What promotes HbS polymerization?",
    "correct": "Deoxygenation",
    "incorrect": "Oxygen binding",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK1377/"
  },
  {
    "subject": "biochemistry",
    "topic": "proteins",
    "id": "haem-structure",
    "name": "Haemoglobin structure and function",
    "description": "Adult HbA is a tetramer of two alpha and two beta globin chains, each containing a haem group. Ferrous iron binds oxygen reversibly; cooperative interactions between subunits contribute to the sigmoidal oxygen-binding curve.",
    "note": "Deoxyhaemoglobin structure 4HHB is a structural snapshot, not a moving molecule.",
    "labels": [
      "Alpha globin",
      "Beta globin",
      "Haem groups",
      "Oxygen binding"
    ],
    "question": "How many haem groups occur in one HbA tetramer?",
    "correct": "Four",
    "incorrect": "Two",
    "reference": "https://www.rcsb.org/structure/4HHB"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-foundations",
    "id": "mechanism-anemia",
    "name": "Mechanism-based clinical reasoning: anemia",
    "description": "Anemia reduces hemoglobin concentration and may impair blood oxygen content even with normal oxygen saturation. Mean corpuscular volume helps categorize anemia, but does not establish its cause. Mechanisms include reduced production, blood loss and increased destruction. Interpret history and laboratory results together.",
    "note": "Oxygen saturation describes the proportion of occupied binding sites, not total hemoglobin concentration.",
    "labels": [
      "Hemoglobin concentration",
      "Oxygen content",
      "Tissue oxygen delivery"
    ],
    "question": "Can normal saturation coexist with anemia?",
    "correct": "Yes",
    "incorrect": "No",
    "reference": "https://www.ncbi.nlm.nih.gov/books/NBK613075/"
  },
  {
    "subject": "nursing",
    "topic": "fundamentals-of-care",
    "id": "oxygen-assessment-concept",
    "name": "Oxygenation and clinical observation",
    "description": "Pulse oximetry estimates arterial oxygen saturation using differential light absorption. It does not directly measure ventilation, hemoglobin concentration or tissue oxygen delivery. Motion and reduced perfusion may affect readings. Integrate respiratory effort, symptoms and trends with the clinical context.",
    "note": "A reading must be interpreted with the whole patient, not in isolation.",
    "labels": [
      "Optical signal",
      "Estimated saturation",
      "Clinical assessment"
    ],
    "question": "Does pulse oximetry directly measure hemoglobin concentration?",
    "correct": "No",
    "incorrect": "Yes",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases"
  },
  {
    "subject": "biotechnology",
    "topic": "applications",
    "id": "biologic-structure-quality",
    "name": "Protein structure and biologic quality",
    "description": "Protein therapeutics depend on sequence, three-dimensional folding, chemical modifications and biological activity. Characterization requires complementary analytical evidence; a single structural observation cannot establish product equivalence or clinical performance.",
    "note": "A structural model is one component of characterization, not an assay of therapeutic effectiveness.",
    "labels": [
      "Sequence",
      "Higher-order structure",
      "Functional characterization"
    ],
    "question": "Is sequence alone enough to establish biological activity?",
    "correct": "No",
    "incorrect": "Yes",
    "reference": "https://www.rcsb.org/"
  },
  {
    "subject": "microbiology",
    "topic": "bacteriology",
    "id": "envelope-selectivity",
    "name": "Bacterial envelopes and selective targets",
    "description": "Typical Gram-positive cells have thick peptidoglycan outside the cytoplasmic membrane. Typical Gram-negative cells have a thinner peptidoglycan layer in a periplasm bounded by inner and outer membranes. Envelope architecture influences molecular access and target availability, but does not determine susceptibility alone.",
    "note": "Human cells lack peptidoglycan; exceptions to typical bacterial envelope patterns exist.",
    "labels": [
      "Cytoplasmic membrane",
      "Peptidoglycan",
      "Outer membrane in typical Gram-negative cells"
    ],
    "question": "Is envelope architecture alone sufficient to predict drug susceptibility?",
    "correct": "No",
    "incorrect": "Yes",
    "reference": "https://www.ncbi.nlm.nih.gov/books/"
  },
  {
    "subject": "pharmacology",
    "topic": "pharmacology-dynamics",
    "id": "affinity-efficacy",
    "name": "Affinity, efficacy and potency",
    "description": "Affinity describes binding preference; efficacy describes the ability of a bound ligand to produce a response. Potency describes the concentration or dose needed for a specified effect in a defined system. Receptor reserve and downstream signaling can make EC50 different from Kd.",
    "note": "For simple independent sites at equilibrium, occupancy is [L]/([L]+Kd). Occupancy does not equal clinical effect.",
    "labels": [
      "Free ligand",
      "Receptor binding",
      "Signal transduction",
      "Measured response"
    ],
    "question": "Does equal receptor occupancy guarantee equal response?",
    "correct": "No",
    "incorrect": "Yes",
    "reference": "https://www.ncbi.nlm.nih.gov/books/"
  },
  {
    "subject": "pharmacy",
    "topic": "pharmacy-biopharmaceutics",
    "id": "release-exposure",
    "name": "Release, absorption and systemic exposure",
    "description": "For many oral solid medicines, release and dissolution precede absorption. Systemic exposure depends also on permeability, presystemic metabolism and clearance. In vitro release curves measure a different quantity from plasma concentration–time profiles. Formulation-specific performance requires validated evidence.",
    "note": "A normalized dissolution model must not be used as a personal dosing calculator.",
    "labels": [
      "Dosage form",
      "Dissolved drug",
      "Absorption",
      "Systemic exposure"
    ],
    "question": "Is an in vitro release curve identical to a plasma concentration curve?",
    "correct": "No",
    "incorrect": "Yes",
    "reference": "https://www.fda.gov/drugs"
  }
];
export function expandSubject(subject:Subject):Subject{return {...subject,topics:subject.topics.map(topic=>({...topic,entries:[...topic.entries,...EXPANDED_LESSONS.filter(r=>r.subject===subject.id&&r.topic===topic.id).map(r=>({id:r.id,name:r.name,subject:subject.id,topic:topic.id,summary:r.note,description:{school:r.note,mbbs:r.description}} satisfies Entry))]}))}}
export const EXPANDED_QUESTIONS:QuizQuestion[]=EXPANDED_LESSONS.map((r,i)=>({id:"q-"+r.id,subject:r.subject as SubjectId,topic:r.topic as TopicId,levels:["mbbs","nursing"],prompt:r.question,options:i%2?[r.incorrect,r.correct]:[r.correct,r.incorrect],answer:i%2,explanation:r.description}));
export function lessonReference(id:string){return EXPANDED_LESSONS.find(r=>r.id===id)?.reference}
