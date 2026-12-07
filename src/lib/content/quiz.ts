import {CHAPTER_QUESTIONS} from "@/lib/content/detailed-chapters";
import {EXPANDED_QUESTIONS} from "@/lib/content/expanded-lessons";
import {DRUG_QUESTIONS} from "@/lib/content/drug-sciences";
import type { LearningLevel, QuizQuestion, SubjectId, TopicId } from "@/lib/content-types";

/**
 * Question bank.
 *
 * Each item declares the levels it suits, so a high-school learner is
 * never shown a Garden-classification question and an MBBS learner is
 * not insulted with "how many chambers does the heart have". Every
 * question carries an explanation, because a quiz that only says
 * "wrong" teaches nothing.
 */
export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  ...DRUG_QUESTIONS,
  ...EXPANDED_QUESTIONS,
  ...CHAPTER_QUESTIONS,
  // ---------------------------------------------------------------- school
  {
    id: "q-heart-chambers",
    subject: "anatomy",
    topic: "cardiovascular",
    levels: ["school"],
    prompt: "How many chambers does the human heart have?",
    options: ["Two", "Three", "Four", "Six"],
    answer: 2,
    explanation:
      "Four: two atria that receive blood and two ventricles that pump it out. Fish have two and most reptiles three, so four chambers is a mammalian and avian feature that fully separates oxygenated from deoxygenated blood.",
  },
  {
    id: "q-lobes",
    subject: "anatomy",
    topic: "respiratory",
    levels: ["school", "nursing"],
    prompt: "Why does the left lung have only two lobes while the right has three?",
    options: [
      "The left lung is less efficient",
      "The heart occupies space on the left",
      "The left lung develops later",
      "The liver pushes it upward",
    ],
    answer: 1,
    explanation:
      "The heart sits two-thirds to the left of the midline, and the left lung accommodates it with the cardiac notch — so it has two lobes and less volume. The liver does push the right dome of the diaphragm up, but that makes the right lung shorter, not fewer-lobed.",
  },
  {
    id: "q-diaphragm-role",
    subject: "anatomy",
    topic: "respiratory",
    levels: ["school"],
    prompt: "What happens to the diaphragm when you breathe in?",
    options: [
      "It relaxes and domes upward",
      "It contracts and flattens downward",
      "It stays still while only the ribs move",
      "It contracts and domes upward",
    ],
    answer: 1,
    explanation:
      "It contracts and flattens, descending 1-2 cm in quiet breathing. That enlarges the thorax, drops the pressure inside below atmospheric, and air flows in. Expiration at rest is passive — the diaphragm simply relaxes.",
  },
  {
    id: "q-longest-bone",
    subject: "anatomy",
    topic: "skeletal",
    levels: ["school"],
    prompt: "Which is the longest and strongest bone in the human body?",
    options: ["Tibia", "Humerus", "Femur", "Fibula"],
    answer: 2,
    explanation:
      "The femur, roughly a quarter of adult height. Its neck meets the shaft at about 125°, converting body weight into a bending load — which is why the neck is the classic fracture site after a fall in older adults.",
  },
  // --------------------------------------------------------------- nursing
  {
    id: "q-im-deltoid",
    subject: "anatomy",
    topic: "muscular",
    levels: ["nursing"],
    prompt:
      "What is the correct landmark for an intramuscular injection into the deltoid?",
    options: [
      "Directly over the acromion process",
      "Middle third of the muscle, 2.5-5 cm below the acromion",
      "The lowest point of the muscle near its insertion",
      "The posterior fibres, level with the scapular spine",
    ],
    answer: 1,
    explanation:
      "The middle third, 2.5-5 cm below the acromion, keeps the needle in bulk muscle and away from the axillary nerve and posterior circumflex humeral vessels that wrap the surgical neck of the humerus. Injecting too low risks the radial nerve; too high risks the subacromial bursa. Maximum volume is about 1 mL.",
  },
  {
    id: "q-lp-level",
    subject: "anatomy",
    topic: "nervous",
    levels: ["nursing", "mbbs"],
    prompt: "Why is a lumbar puncture performed at the L3-L4 or L4-L5 interspace?",
    options: [
      "The vertebral canal is widest there",
      "The spinal cord ends at L1-L2, so the needle avoids it",
      "The ligamentum flavum is absent at that level",
      "CSF is produced at that level",
    ],
    answer: 1,
    explanation:
      "The cord ends as the conus medullaris at L1-L2 in adults. Below that only the cauda equina roots float in CSF, and they are mobile enough to be pushed aside by a needle. The iliac crests mark approximately L4, giving the surface landmark.",
  },
  {
    id: "q-b12",
    subject: "anatomy",
    topic: "digestive",
    levels: ["nursing", "mbbs"],
    prompt:
      "A patient has had a total gastrectomy. Which deficiency must be anticipated and treated parenterally?",
    options: ["Vitamin C", "Vitamin B12", "Folate", "Vitamin K"],
    answer: 1,
    explanation:
      "Parietal cells secrete intrinsic factor, which is required for vitamin B12 absorption in the terminal ileum. Without a stomach there is no intrinsic factor, so oral B12 cannot be absorbed and injections are needed for life. The absorption site is ileal, but the missing cofactor is gastric.",
  },
  {
    id: "q-cauda-equina",
    subject: "anatomy",
    topic: "nervous",
    levels: ["nursing", "mbbs"],
    prompt:
      "Which combination of findings in a patient with severe low back pain demands immediate escalation?",
    options: [
      "Unilateral calf pain and a positive straight-leg raise",
      "New urinary retention with saddle anaesthesia",
      "Lumbar paraspinal tenderness and a reduced ankle reflex",
      "Pain worse on coughing with normal power",
    ],
    answer: 1,
    explanation:
      "New urinary retention or incontinence with saddle (S2-S4) anaesthesia is cauda equina syndrome — a surgical emergency, because delay causes permanent sphincter and sexual dysfunction. Ask about these symptoms directly; patients rarely volunteer them.",
  },
  {
    id: "q-sao2-anaemia",
    subject: "anatomy",
    topic: "respiratory",
    levels: ["nursing", "mbbs"],
    prompt:
      "A patient with haemoglobin 6 g/dL has an oxygen saturation of 98%. What does this tell you about oxygen delivery?",
    options: [
      "Delivery is adequate, since saturation is normal",
      "Delivery may be severely reduced despite the normal saturation",
      "The saturation reading must be erroneous",
      "Delivery is increased to compensate",
    ],
    answer: 1,
    explanation:
      "Saturation is the percentage of available haemoglobin that is carrying oxygen — not how much oxygen is present. With Hb of 6 g/dL, content is roughly half normal even at 98%. Oxygen content = (1.34 x Hb x SaO2) + dissolved, so anaemia reduces delivery while the pulse oximeter looks reassuring.",
  },
  // ------------------------------------------------------------------ mbbs
  {
    id: "q-pterion",
    subject: "anatomy",
    topic: "skeletal",
    levels: ["mbbs"],
    prompt:
      "A patient struck on the temple has a brief loss of consciousness, a lucid interval, then rapid deterioration. Which vessel is most likely injured?",
    options: [
      "Superior sagittal sinus",
      "Middle meningeal artery",
      "Bridging cortical veins",
      "Posterior communicating artery",
    ],
    answer: 1,
    explanation:
      "The pterion — the junction of frontal, parietal, temporal and sphenoid bones — is the thinnest part of the lateral skull and overlies the anterior division of the middle meningeal artery. Arterial bleeding gives an extradural haematoma: a lens-shaped collection that does not cross suture lines, with the classic lucid interval. Bridging vein tears give subdural haematoma, which is usually slower and crescent-shaped.",
  },
  {
    id: "q-brown-sequard",
    subject: "anatomy",
    topic: "nervous",
    levels: ["mbbs"],
    prompt:
      "Hemisection of the spinal cord at T10 produces which pattern below the lesion?",
    options: [
      "Contralateral motor loss with ipsilateral pain and temperature loss",
      "Ipsilateral motor and proprioceptive loss with contralateral pain and temperature loss",
      "Bilateral loss of all modalities",
      "Ipsilateral loss of all modalities",
    ],
    answer: 1,
    explanation:
      "Brown-Séquard syndrome. The corticospinal tract and dorsal columns have already crossed in the medulla, so damage below that produces ipsilateral motor and fine-touch/proprioceptive loss. Spinothalamic fibres cross within one to two segments of entry, so their interruption causes contralateral pain and temperature loss starting a couple of segments below the lesion.",
  },
  {
    id: "q-lad",
    subject: "anatomy",
    topic: "cardiovascular",
    levels: ["mbbs"],
    prompt:
      "ST elevation in leads V1-V4 most likely reflects occlusion of which artery?",
    options: [
      "Right coronary artery",
      "Left circumflex artery",
      "Left anterior descending artery",
      "Posterior descending artery",
    ],
    answer: 2,
    explanation:
      "V1-V4 are the anterior and septal leads. The LAD supplies the anterior two-thirds of the interventricular septum, the anterior left ventricular wall and the apex. RCA occlusion gives inferior changes (II, III, aVF) and often bradyarrhythmia, since it supplies the SA node in ~60% and the AV node in ~80-90%; the circumflex gives lateral changes (I, aVL, V5-V6).",
  },
  {
    id: "q-femoral-avn",
    subject: "anatomy",
    topic: "skeletal",
    levels: ["mbbs"],
    prompt:
      "Why does an intracapsular (subcapital) femoral neck fracture risk avascular necrosis, while an intertrochanteric fracture does not?",
    options: [
      "The intracapsular region has no periosteum",
      "It disrupts the retinacular vessels from the medial circumflex femoral artery",
      "Synovial fluid prevents callus formation",
      "The ligamentum teres is the sole supply to the head",
    ],
    answer: 1,
    explanation:
      "The femoral head is supplied mainly by retinacular branches of the medial circumflex femoral artery, which run proximally along the neck beneath the capsule. An intracapsular fracture tears them; the ligamentum teres contributes very little in adults. Intertrochanteric fractures lie distal to these vessels, so the head stays perfused — which is why the former is often replaced and the latter fixed.",
  },
  {
    id: "q-aldosterone",
    subject: "anatomy",
    topic: "urinary",
    levels: ["mbbs"],
    prompt: "Spironolactone causes hyperkalaemia because it antagonises aldosterone at which site?",
    options: [
      "Proximal convoluted tubule",
      "Thick ascending limb of the loop of Henle",
      "Principal cells of the collecting duct",
      "Glomerular mesangium",
    ],
    answer: 2,
    explanation:
      "Aldosterone acts on mineralocorticoid receptors in collecting duct principal cells, increasing ENaC and Na+/K+ ATPase activity so sodium is reabsorbed and potassium secreted. Blocking it retains potassium — hence 'potassium-sparing'. Loop diuretics act on NKCC2 in the thick ascending limb and waste potassium instead.",
  },
  {
    id: "q-right-bronchus",
    subject: "anatomy",
    topic: "respiratory",
    levels: ["nursing", "mbbs"],
    prompt: "Why do aspirated foreign bodies more often enter the right lung?",
    options: [
      "The right lung has greater negative pressure",
      "The right main bronchus is wider, shorter and more vertical",
      "The left bronchus is guarded by the carina",
      "The right lung has three lobes",
    ],
    answer: 1,
    explanation:
      "The right main bronchus leaves the trachea at about 25° from the midline against roughly 45° on the left, and is wider and shorter — so gravity and momentum favour it. The same anatomy means an over-inserted endotracheal tube tends to enter the right bronchus and collapse the left lung.",
  },
  // --------------------------------------------------------- biochemistry
  {
    id: "q-glycolysis-location",
    subject: "biochemistry",
    topic: "carbohydrate-metabolism",
    levels: ["school", "nursing"],
    prompt: "Where in the cell does glycolysis take place, and does it need oxygen?",
    options: [
      "Mitochondria; oxygen required",
      "Cytoplasm; no oxygen required",
      "Nucleus; oxygen required",
      "Cell membrane; no oxygen required",
    ],
    answer: 1,
    explanation:
      "Glycolysis runs in the cytoplasm and needs no oxygen, which is why mature red blood cells — which have no mitochondria — depend on it entirely, and why ischaemic tissue can still make a little ATP while producing lactate.",
  },
  {
    id: "q-lactate-shock",
    subject: "biochemistry",
    topic: "carbohydrate-metabolism",
    levels: ["nursing", "mbbs"],
    prompt: "Why does serum lactate rise in septic shock?",
    options: [
      "The liver stops producing lactate",
      "Tissue hypoperfusion forces anaerobic glycolysis, and pyruvate is converted to lactate",
      "Lactate leaks from damaged red cells",
      "Bacteria secrete lactate directly",
    ],
    answer: 1,
    explanation:
      "When oxygen delivery is inadequate, the electron transport chain cannot reoxidise NADH, so pyruvate is reduced to lactate to regenerate NAD+ and keep glycolysis running. Lactate is therefore a marker of hypoperfusion and is tracked as part of the sepsis bundle — treat the perfusion, not the number.",
  },
  {
    id: "q-thiamine-glucose",
    subject: "biochemistry",
    topic: "vitamins",
    levels: ["nursing", "mbbs"],
    prompt:
      "A malnourished patient with chronic alcohol use needs IV glucose. Why must thiamine be given first or alongside?",
    options: [
      "Glucose destroys thiamine in the bloodstream",
      "Glucose metabolism consumes thiamine, and giving it alone can precipitate Wernicke's encephalopathy",
      "Thiamine is needed to absorb glucose from the gut",
      "Glucose raises the renal clearance of thiamine",
    ],
    answer: 1,
    explanation:
      "Thiamine pyrophosphate is a cofactor for pyruvate dehydrogenase and alpha-ketoglutarate dehydrogenase. A glucose load increases demand for it, and in an already depleted patient that can tip them into Wernicke's encephalopathy — confusion, ophthalmoplegia and ataxia. Give thiamine first or at the same time, never glucose alone.",
  },
  {
    id: "q-km-affinity",
    subject: "biochemistry",
    topic: "enzymes",
    levels: ["mbbs"],
    prompt: "A competitive inhibitor has what effect on an enzyme's kinetics?",
    options: [
      "Vmax falls, Km unchanged",
      "Km rises (apparent), Vmax unchanged",
      "Both Km and Vmax fall",
      "Km falls, Vmax rises",
    ],
    answer: 1,
    explanation:
      "A competitive inhibitor binds the active site and can be out-competed by substrate, so the apparent Km rises while Vmax is still reachable at high substrate. Non-competitive inhibitors bind elsewhere and lower Vmax with Km unchanged; uncompetitive inhibitors lower both. Statins and methotrexate are competitive inhibitors.",
  },
  {
    id: "q-hb-right-shift",
    subject: "biochemistry",
    topic: "proteins",
    levels: ["nursing", "mbbs"],
    prompt:
      "Which set of changes shifts the oxygen-haemoglobin dissociation curve to the right?",
    options: [
      "Alkalosis, hypothermia, low 2,3-BPG",
      "Acidosis, raised CO2, pyrexia, raised 2,3-BPG",
      "Fetal haemoglobin and carbon monoxide",
      "Methaemoglobinaemia and hypocapnia",
    ],
    answer: 1,
    explanation:
      "A right shift means reduced affinity and easier unloading — exactly what exercising or hypoxic tissue needs. It is caused by acidosis, hypercapnia, pyrexia and raised 2,3-BPG (the Bohr effect). Fetal haemoglobin and CO shift the curve left, impairing unloading.",
  },
  // -------------------------------------------------------------- genetics
  {
    id: "q-base-pairing",
    subject: "genetics",
    topic: "molecular-genetics",
    levels: ["school"],
    prompt: "In DNA, which bases pair together?",
    options: ["A with G, C with T", "A with T, C with G", "A with C, G with T", "Any base with any base"],
    answer: 1,
    explanation:
      "Adenine pairs with thymine (two hydrogen bonds) and cytosine with guanine (three). Because the pairing is fixed, each strand carries the information needed to rebuild the other — which is what makes replication, repair and PCR possible.",
  },
  {
    id: "q-x-linked",
    subject: "genetics",
    topic: "inheritance",
    levels: ["nursing", "mbbs"],
    prompt:
      "On a family tree, which single observation most strongly suggests X-linked recessive inheritance?",
    options: [
      "The condition appears in every generation",
      "There is no male-to-male transmission, and affected individuals are mainly male",
      "Both parents are affected",
      "Males and females are affected equally",
    ],
    answer: 1,
    explanation:
      "A father passes his Y to sons and his X to daughters, so an X-linked condition can never go father to son. Combined with a male predominance and transmission through unaffected carrier mothers, absence of male-to-male transmission is the key pedigree clue — seen in haemophilia A and Duchenne muscular dystrophy.",
  },
  {
    id: "q-frameshift",
    subject: "genetics",
    topic: "mutation",
    levels: ["mbbs"],
    prompt:
      "A deletion of four base pairs within a coding exon would most likely produce which effect?",
    options: [
      "A silent mutation with no change in protein",
      "A conservative missense substitution",
      "A frameshift, altering every downstream codon and usually truncating the protein",
      "An in-frame deletion of a single amino acid",
    ],
    answer: 2,
    explanation:
      "Indels that are not a multiple of three shift the reading frame, so every downstream codon changes and a premature stop usually appears. This is the reading-frame rule that distinguishes Duchenne (frameshifting, severe) from Becker muscular dystrophy (in-frame, milder, partially functional dystrophin).",
  },
  {
    id: "q-down-recurrence",
    subject: "genetics",
    topic: "mutation",
    levels: ["mbbs"],
    prompt:
      "A baby is born with Down syndrome. Why must the parents be karyotyped before counselling about recurrence?",
    options: [
      "To confirm the diagnosis in the baby",
      "To identify a Robertsonian translocation carrier, which carries a far higher recurrence risk than non-disjunction",
      "To determine whether the child will need surgery",
      "Karyotyping the parents is not indicated",
    ],
    answer: 1,
    explanation:
      "About 95% of cases are non-disjunction with roughly 1% recurrence. But around 4% are Robertsonian translocations, and if a parent carries one the recurrence risk is 10-15% (maternal) or 1-2% (paternal). The mechanism, not the diagnosis, determines the counselling.",
  },
  // --------------------------------------------------------- biotechnology
  {
    id: "q-pcr-steps",
    subject: "biotechnology",
    topic: "core-techniques",
    levels: ["school", "nursing"],
    prompt: "What are the three repeating steps of a PCR cycle, in order?",
    options: [
      "Annealing, denaturation, extension",
      "Denaturation, annealing, extension",
      "Extension, denaturation, annealing",
      "Denaturation, extension, annealing",
    ],
    answer: 1,
    explanation:
      "Heat to about 95°C separates the strands (denaturation), cooling to 50-65°C lets the primers bind (annealing), then 72°C lets Taq polymerase build the new strands (extension). Each cycle doubles the target, so around 30 cycles give roughly a billion-fold amplification.",
  },
  {
    id: "q-pcr-positive",
    subject: "biotechnology",
    topic: "core-techniques",
    levels: ["nursing", "mbbs"],
    prompt:
      "A patient recovered from a viral illness three weeks ago but still has a positive PCR. What does this most likely mean?",
    options: [
      "The test is faulty and should be repeated",
      "Residual viral genetic material is being detected; it does not prove viable, transmissible virus",
      "The patient has been reinfected",
      "The patient is still highly infectious",
    ],
    answer: 1,
    explanation:
      "PCR detects nucleic acid, not viable organism. Fragments can persist for weeks after recovery and after infectivity has ceased. This is why a positive PCR must be read alongside the clinical picture and the timing, and why test-of-cure is not used for some infections.",
  },
  {
    id: "q-mab-suffix",
    subject: "biotechnology",
    topic: "applications",
    levels: ["mbbs"],
    prompt: "What does the suffix in 'trastuzumab' tell you about the antibody?",
    options: [
      "It is fully murine",
      "It is chimeric",
      "It is humanised",
      "It is a fusion protein, not an antibody",
    ],
    answer: 2,
    explanation:
      "The -zumab stem denotes a humanised antibody. The series runs -omab (murine, most immunogenic), -ximab (chimeric), -zumab (humanised), -umab (fully human), with immunogenicity falling across it. Trastuzumab targets HER2 and requires cardiac monitoring because of dose-dependent cardiotoxicity.",
  },
  {
    id: "q-live-vaccine",
    subject: "biotechnology",
    topic: "applications",
    levels: ["nursing", "mbbs"],
    prompt:
      "Which patient should NOT receive a live attenuated vaccine such as MMR?",
    options: [
      "A child with a mild coryzal illness and no fever",
      "A patient on high-dose immunosuppression",
      "A patient with a family history of egg allergy",
      "An adult who had the vaccine in childhood",
    ],
    answer: 1,
    explanation:
      "Live attenuated vaccines replicate, so significant immunosuppression and pregnancy are contraindications. A mild illness without fever is not a reason to defer, and a family history of allergy is not a contraindication. Where live vaccines cannot be given, inactivated or subunit platforms are used instead.",
  },
  {
    id: "q-crispr-repair",
    subject: "biotechnology",
    topic: "genetic-engineering",
    levels: ["mbbs"],
    prompt:
      "After Cas9 creates a double-strand break, which repair pathway is used to knock a gene out?",
    options: [
      "Homology-directed repair, because it is precise",
      "Non-homologous end joining, because it is error-prone and introduces indels",
      "Mismatch repair",
      "Base excision repair",
    ],
    answer: 1,
    explanation:
      "Non-homologous end joining rejoins the ends imprecisely, producing small insertions or deletions that usually frameshift and disable the gene. Homology-directed repair is precise but needs a donor template and only works in dividing cells (S/G2), which is why knock-outs are far easier to achieve than knock-ins.",
  },
] as const;

export interface QuizFilter {
  level: LearningLevel;
  /** Narrow to one subject. Undefined means every subject. */
  subject?: SubjectId;
  /** Narrow further to one topic within that subject. */
  topic?: TopicId;
}

/** All questions, optionally narrowed by subject and topic. */
export function selectQuestions({ subject, topic }: QuizFilter): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter(
    (q) =>
      (!subject || q.subject === subject) &&
      (!topic || q.topic === topic),
  );
}

/**
 * Deterministic shuffle from a seed.
 *
 * Seeded rather than random so a learner can be given the same paper
 * twice (or share it with a classmate) and so tests are reproducible.
 */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    // xorshift32 — small, fast, and good enough for question order.
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    const j = Math.abs(s) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
