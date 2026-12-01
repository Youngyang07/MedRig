import type { Topic } from "@/lib/content-types";

export const nervous: Topic = {
  id: "nervous",
  subject: "anatomy",
  name: "Nervous System",
  latin: "Systema nervosum",
  color: "#f2a104",
  tagline: "Brain, spinal cord and nerves — sensing, deciding, commanding.",
  overview: {
    school:
      "The nervous system is your body's control and communication network. The brain and spinal cord form the central nervous system; the nerves branching out to the rest of you form the peripheral nervous system. Signals travel as tiny electrical impulses, far faster than hormones.",
    nursing:
      "Central nervous system (brain and spinal cord) plus peripheral nervous system (12 cranial and 31 spinal nerve pairs). The peripheral system divides into somatic (voluntary) and autonomic (involuntary) parts, and the autonomic into sympathetic ('fight or flight') and parasympathetic ('rest and digest'). Neurological observation — level of consciousness, pupils, limb power — detects deterioration earlier than vital signs alone.",
    mbbs:
      "Organised hierarchically and somatotopically. Information is coded as frequency of all-or-none action potentials propagated by saltatory conduction in myelinated fibres (up to ~120 m/s). Grey matter holds cell bodies, white matter myelinated tracts. Clinical localisation rests on knowing which tract decussates where: corticospinal fibres cross at the medullary pyramids, spinothalamic fibres cross within two segments of entry, and the dorsal columns cross in the medulla — the anatomical basis of the dissociated sensory loss patterns in cord lesions.",
  },
  entries: [
    {
      id: "cerebrum",
      meshNodes: {
        male: [
          "White matter of left cerebral hemisphere",
          "White matter of right cerebral hemisphere",
          "Corpus callosum",
        ],
        female: [
          "Corpus callosum (left)",
          "Corpus callosum (right)",
          "White matter of forebrain (left)",
          "White matter of forebrain (right)",
        ],
      },
      name: "Cerebrum",
      latin: "Cerebrum",
      subject: "anatomy",
      topic: "nervous",
      summary: "Largest part of the brain; two hemispheres, four lobes each.",
      description: {
        school:
          "The big wrinkled part of the brain. Its folds let a large surface fit inside the skull. It handles thinking, memory, language, voluntary movement and conscious sensation. The left side generally controls the right side of the body and vice versa.",
        nursing:
          "Two hemispheres joined by the corpus callosum, each with frontal, parietal, temporal and occipital lobes. The outer grey cortex does the processing; the inner white matter carries connections. Motor control is contralateral, so a right-hemisphere stroke weakens the left side of the body and face.",
        mbbs:
          "Cortex arranged in six layers, with primary motor cortex in the precentral gyrus (Brodmann 4) and primary somatosensory cortex in the postcentral gyrus (3, 1, 2), each somatotopically mapped as the motor and sensory homunculus — hand and face disproportionately represented. Broca's area (44, 45) in the dominant inferior frontal gyrus governs expressive speech; Wernicke's area (22) in the superior temporal gyrus governs comprehension. Blood supply: anterior cerebral artery to the medial surface (leg), middle cerebral to the lateral surface (face and arm), posterior cerebral to the occipital lobe.",
      },
      function: {
        school: "Thinking, memory, speech, senses and deliberate movement.",
        nursing:
          "Higher functions plus voluntary motor output and conscious sensory perception. Specific deficits localise the lesion, which is why focused neuro assessment matters.",
        mbbs:
          "Integrates sensory input, plans and executes voluntary movement via the corticospinal tract, and supports language, memory and executive function in distributed networks.",
      },
      clinical: {
        school: "",
        nursing:
          "In stroke, think FAST — Face, Arm, Speech, Time. Face and arm weakness with speech difficulty points to the middle cerebral artery territory; isolated leg weakness points to the anterior cerebral artery. Time to imaging determines whether thrombolysis is possible.",
        mbbs:
          "MCA occlusion causes contralateral face and upper limb hemiplegia with hemisensory loss, and aphasia if dominant. ACA occlusion spares the arm but weakens the leg. Lesions of the internal capsule, where corticospinal fibres are densely packed and supplied by the lenticulostriate branches, produce dense contralateral hemiplegia from a small infarct.",
      },
      mnemonic: "Stroke screening: FAST — Face, Arm, Speech, Time.",
      placement: {
        position: [0.0, 1.66, 0.0],
        size: [0.085, 0.075, 0.095],
        shape: "sphere",
      },
    },
    {
      id: "cerebellum",
      meshNodes: {
        male: [
          "Cerebellum",
        ],
      },
      name: "Cerebellum",
      latin: "Cerebellum",
      subject: "anatomy",
      topic: "nervous",
      summary: "Coordinates movement, balance and motor learning.",
      description: {
        school:
          "The 'little brain' tucked under the back of the cerebrum. It does not start movements, but it smooths and coordinates them and keeps you balanced. Alcohol affects it, which is why intoxication causes staggering and slurred speech.",
        nursing:
          "Two hemispheres and a midline vermis, lying in the posterior cranial fossa below the tentorium cerebelli. It compares intended movement with actual movement and corrects the difference. Damage causes ataxia, intention tremor and unsteady wide-based gait — assess with finger-to-nose, heel-to-shin and Romberg's test.",
        mbbs:
          "Three functional divisions: vestibulocerebellum (flocculonodular lobe — balance and eye movement), spinocerebellum (vermis and paravermis — gait and posture), and cerebrocerebellum (lateral hemispheres — planning and timing of skilled movement). Connected by three peduncles; output arises from the deep nuclei (dentate, interposed, fastigial) via the superior peduncle to the contralateral thalamus. Because its output crosses and the corticospinal tract also crosses, cerebellar signs are ipsilateral to the lesion.",
      },
      function: {
        school: "Keeps movement smooth and the body balanced.",
        nursing:
          "Coordination, balance, posture and motor learning; it also contributes to the precision of speech.",
        mbbs:
          "Acts as a feed-forward comparator, using efference copy and proprioceptive feedback to correct movement in real time and store motor programs.",
      },
      clinical: {
        school: "",
        nursing:
          "Suspect cerebellar pathology with DANISH signs: Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred speech, Hypotonia. A patient who cannot sit unsupported or walk heel-to-toe needs falls precautions immediately.",
        mbbs:
          "Signs are ipsilateral. Posterior fossa mass effect risks tonsillar herniation through the foramen magnum with brainstem compression — a reason lumbar puncture is contraindicated before imaging in suspected raised intracranial pressure. Chronic alcohol use causes anterior vermis degeneration, hence predominantly gait ataxia with preserved arm coordination.",
      },
      mnemonic: "Cerebellar signs: DANISH.",
      placement: {
        position: [0.0, 1.6, -0.055],
        size: [0.05, 0.035, 0.04],
        shape: "sphere",
      },
    },
    {
      id: "spinal-cord",
      organs: {
        female: ["spinal-cord"],
        male: ["spinal-cord"],
      },
      name: "Spinal Cord",
      latin: "Medulla spinalis",
      subject: "anatomy",
      topic: "nervous",
      summary: "The CNS conduit in the vertebral canal; ends at L1-L2 in adults.",
      description: {
        school:
          "A thick cord of nerve tissue running down inside your backbone from the brain to the lower back. It carries messages both ways and handles reflexes on its own, which is why your knee jerks before you have time to think about it.",
        nursing:
          "Runs from the foramen magnum to the level of L1-L2 in adults, ending as the conus medullaris; below that the nerve roots continue as the cauda equina. Gives 31 pairs of spinal nerves. Because the cord ends at L1-L2, lumbar puncture is performed at L3-L4 or L4-L5 — below the cord but within the subarachnoid space.",
        mbbs:
          "Cervical and lumbosacral enlargements correspond to limb innervation. Grey matter is arranged in dorsal (sensory), lateral (autonomic, T1-L2) and ventral (motor) horns. Key tracts: lateral corticospinal (descending motor, crossed in the medulla), dorsal columns (ipsilateral fine touch, vibration, proprioception — cross in the medulla), lateral spinothalamic (contralateral pain and temperature — cross within one to two segments of entry). Blood supply is one anterior and two posterior spinal arteries reinforced segmentally, with a watershed around T4-T6.",
      },
      function: {
        school: "Carries signals between brain and body, and runs reflexes.",
        nursing:
          "Two-way conduction plus reflex integration. Spinal shock after acute injury causes flaccid paralysis, areflexia and hypotension with bradycardia if the lesion is above T6.",
        mbbs:
          "Conducts ascending sensory and descending motor information and mediates monosynaptic (stretch) and polysynaptic (withdrawal) reflexes; also houses sympathetic preganglionic neurons (T1-L2) and sacral parasympathetic outflow (S2-S4).",
      },
      clinical: {
        school: "",
        nursing:
          "Cauda equina syndrome is a surgical emergency: new urinary retention or incontinence, saddle anaesthesia, bilateral leg pain or weakness. Ask about these directly in any patient with severe low back pain, and escalate immediately — delay costs function permanently.",
        mbbs:
          "Hemisection (Brown-Séquard) gives ipsilateral loss of motor function and dorsal column modalities with contralateral loss of pain and temperature, because of the differing decussation levels. Anterior spinal artery occlusion spares dorsal columns. Syringomyelia classically causes a 'cape' distribution of pain and temperature loss by interrupting decussating fibres in the central cord.",
      },
      mnemonic:
        "Cord ends at L1-L2, so tap at L3-L4 — 'the cord stops at one, the needle goes lower.'",
      placement: {
        position: [0.0, 1.3, -0.055],
        size: [0.014, 0.52, 0.014],
        shape: "capsule",
      },
    },
    {
      id: "brain",
      organs: { female: ["brain"], male: ["brain"] },
      name: "Brain",
      latin: "Encephalon",
      subject: "anatomy",
      topic: "nervous",
      summary: "Cerebrum, cerebellum and brainstem as a whole organ.",
      description: {
        school:
          "The whole brain: the large wrinkled cerebrum on top, the smaller cerebellum behind and below, and the brainstem connecting them to the spinal cord. Together they control everything from movement and memory to breathing.",
        nursing:
          "Weighs about 1.4 kg and receives roughly 15% of cardiac output while using around 20% of the body's oxygen, with almost no energy reserve — which is why a few minutes of arrest causes irreversible damage. Enclosed in a rigid skull, so any swelling raises intracranial pressure.",
        mbbs:
          "Cerebrum, diencephalon, cerebellum and brainstem, protected by meninges and suspended in CSF. The Monro-Kellie doctrine holds that the sum of brain, blood and CSF volumes is constant: compensation by CSF and venous displacement is limited, after which pressure rises steeply.",
      },
      function: {
        school: "Controls thought, movement, senses and the body's automatic systems.",
        nursing:
          "Integrates sensory input, generates movement, supports cognition and emotion, and maintains autonomic functions including respiration and circulation through the brainstem.",
        mbbs:
          "Cerebral perfusion pressure equals mean arterial pressure minus intracranial pressure, and autoregulation holds flow constant between roughly 50 and 150 mmHg — a range that is lost in injured brain, making blood pressure control critical.",
      },
      clinical: {
        school: "",
        nursing:
          "Use FAST for suspected stroke and treat it as time-critical. A falling GCS, rising blood pressure with bradycardia and irregular breathing is Cushing's triad, a late and ominous sign of raised intracranial pressure.",
        mbbs:
          "Uncal herniation compresses the oculomotor nerve, giving an ipsilateral fixed dilated pupil, then the midbrain. Extradural haematoma from middle meningeal artery injury classically has a lucid interval and a lens-shaped bleed; subdural haematoma from bridging veins is crescentic and commoner in the elderly and alcohol-dependent.",
      },
      mnemonic: "Cushing's triad: hypertension, bradycardia, irregular respiration — a late sign.",
    },
  ],
};
