import type { LearningLevel, QuizQuestion, SystemId } from "@/lib/anatomy/types";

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
  // ---------------------------------------------------------------- school
  {
    id: "q-heart-chambers",
    system: "cardiovascular",
    levels: ["school"],
    prompt: "How many chambers does the human heart have?",
    options: ["Two", "Three", "Four", "Six"],
    answer: 2,
    explanation:
      "Four: two atria that receive blood and two ventricles that pump it out. Fish have two and most reptiles three, so four chambers is a mammalian and avian feature that fully separates oxygenated from deoxygenated blood.",
  },
  {
    id: "q-lobes",
    system: "respiratory",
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
    system: "respiratory",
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
    system: "skeletal",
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
    system: "muscular",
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
    system: "nervous",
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
    system: "digestive",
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
    system: "nervous",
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
    system: "respiratory",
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
    system: "skeletal",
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
    system: "nervous",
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
    system: "cardiovascular",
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
    system: "skeletal",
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
    system: "urinary",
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
    system: "respiratory",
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
] as const;

export interface QuizFilter {
  level: LearningLevel;
  system?: SystemId;
}

/** Questions appropriate for a level, optionally narrowed to one system. */
export function selectQuestions({ level, system }: QuizFilter): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter(
    (q) => q.levels.includes(level) && (!system || q.system === system),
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
