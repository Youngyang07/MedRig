import type { Topic } from "@/lib/content-types";

export const muscular: Topic = {
  id: "muscular",
  subject: "anatomy",
  name: "Muscular System",
  latin: "Systema musculare",
  color: "#c2544d",
  tagline: "Over 600 skeletal muscles — movement, posture and heat.",
  overview: {
    school:
      "You have more than 600 skeletal muscles, making up roughly 40% of your body weight. They pull on bones to move you. Muscles can only pull, never push, so they work in opposing pairs — one bends a joint, its partner straightens it.",
    nursing:
      "Three muscle types: skeletal (voluntary, striated), cardiac (involuntary, striated, electrically coupled) and smooth (involuntary, non-striated). Skeletal muscle maintains posture, produces movement and generates most shivering heat. Disuse atrophy begins within days of immobility, which is why early mobilisation and passive movements are part of basic care, not an optional extra.",
    mbbs:
      "Contraction follows the sliding filament mechanism: an action potential triggers T-tubule depolarisation, dihydropyridine receptors activate ryanodine receptors, and Ca2+ release from the sarcoplasmic reticulum binds troponin C, moving tropomyosin off the actin binding sites so myosin heads can cycle. Force depends on sarcomere length (length-tension relationship), velocity (force-velocity relationship) and the number of motor units recruited, which follows the size principle — small, fatigue-resistant units first.",
  },
  entries: [
    {
      id: "biceps-brachii",
      meshNodes: {
        male: [
          "Long head of left biceps brachii",
          "Short head of left biceps brachii",
          "Long head of right biceps brachii",
          "Short head of right biceps brachii",
        ],
      },
      name: "Biceps Brachii",
      latin: "Musculus biceps brachii",
      subject: "anatomy",
      topic: "muscular",
      summary: "Two-headed flexor and supinator of the forearm.",
      description: {
        school:
          "The muscle at the front of your upper arm that bulges when you bend your elbow. It has two heads, which is what 'biceps' means. It bends the elbow and also turns your palm upward.",
        nursing:
          "Two heads: the long head from the supraglenoid tubercle of the scapula, the short head from the coracoid process; both insert via a common tendon into the radial tuberosity, with the bicipital aponeurosis blending into the forearm fascia. Supplied by the musculocutaneous nerve (C5, C6). Its tendon is the landmark for the biceps reflex, which tests C5-C6.",
        mbbs:
          "Flexor of the elbow and the most powerful supinator, especially with the elbow at 90°. Innervated by the musculocutaneous nerve (C5, C6) from the lateral cord of the brachial plexus. The long head tendon traverses the shoulder joint within the capsule but outside the synovial membrane, running in the intertubercular groove — the reason it is a common site of tendinopathy and of rupture presenting as a 'Popeye' deformity.",
      },
      function: {
        school: "Bends your elbow and turns your palm up.",
        nursing:
          "Elbow flexion and forearm supination; the long head also contributes weakly to shoulder flexion and stabilisation.",
        mbbs:
          "Supination is strongest with the elbow flexed because biceps' line of pull on the radial tuberosity is then most favourable — which is why a screwdriver is used with a bent elbow.",
      },
      clinical: {
        school: "",
        nursing:
          "An absent or reduced biceps reflex suggests a problem at the C5-C6 roots or the musculocutaneous nerve. Compare both sides, and note that reflexes are graded relative to the patient's own other side, not an absolute scale.",
        mbbs:
          "Musculocutaneous nerve injury weakens elbow flexion and supination and causes sensory loss over the lateral forearm (lateral cutaneous nerve of the forearm). Brachialis, supplied partly by the radial nerve, preserves some flexion, so complete loss is rare.",
      },
      mnemonic:
        "Reflex levels count up by twos from the ankle: S1 ankle, L3-L4 knee, C5-C6 biceps, C7-C8 triceps.",
      placement: {
        position: [0.21, 1.3, 0.025],
        size: [0.035, 0.14, 0.035],
        shape: "capsule",
      },
    },
    {
      id: "deltoid",
      meshNodes: {
        male: [
          "Acromial part of left deltoid",
          "Clavicular part of left deltoid",
          "Spinal part of left deltoid",
          "Acromial part of right deltoid",
          "Clavicular part of right deltoid",
          "Spinal part of right deltoid",
        ],
      },
      name: "Deltoid",
      latin: "Musculus deltoideus",
      subject: "anatomy",
      topic: "muscular",
      summary: "Triangular shoulder abductor; the standard IM injection site.",
      description: {
        school:
          "The triangular muscle capping your shoulder. It lifts your arm out to the side. It is also where most vaccines are injected.",
        nursing:
          "Three parts — anterior (clavicular), middle (acromial) and posterior (spinal) — arising from the clavicle, acromion and spine of the scapula and inserting on the deltoid tuberosity of the humerus. Supplied by the axillary nerve (C5, C6). The standard intramuscular injection site is the middle third, 2.5-5 cm below the acromion, which keeps the needle clear of the axillary nerve and the circumflex vessels. Maximum volume is about 1 mL in an adult.",
        mbbs:
          "The middle (multipennate) fibres abduct from 15° to 90°, supraspinatus initiating the first 15°; the anterior fibres flex and medially rotate, the posterior fibres extend and laterally rotate. Innervated by the axillary nerve, which passes through the quadrangular space with the posterior circumflex humeral artery, wrapping the surgical neck of the humerus.",
      },
      function: {
        school: "Raises your arm sideways.",
        nursing:
          "Shoulder abduction beyond the first 15°, with flexion and extension contributions from its anterior and posterior parts.",
        mbbs:
          "Prime abductor through mid-range; also stabilises the glenohumeral joint against inferior displacement when carrying loads.",
      },
      clinical: {
        school: "",
        nursing:
          "Inject into the middle third, well below the acromion — too high risks the axillary nerve and the subacromial bursa. After a shoulder dislocation or humeral neck fracture, always test sensation over the lateral shoulder and attempted abduction.",
        mbbs:
          "Axillary nerve injury from surgical neck fracture or anterior shoulder dislocation causes deltoid paralysis with loss of abduction and a patch of anaesthesia over the lateral shoulder (regimental badge area) — a mandatory check before and after reduction.",
      },
      placement: {
        position: [0.2, 1.42, 0.0],
        size: [0.055, 0.07, 0.055],
        shape: "sphere",
      },
    },
    {
      id: "quadriceps",
      name: "Quadriceps Femoris",
      latin: "Musculus quadriceps femoris",
      subject: "anatomy",
      topic: "muscular",
      summary: "Four-part extensor of the knee; the body's bulkiest muscle group.",
      description: {
        school:
          "The big muscle group at the front of your thigh, made of four parts. It straightens your knee — essential for standing up, climbing stairs and kicking.",
        nursing:
          "Four components: rectus femoris (from the anterior inferior iliac spine) plus vastus lateralis, medialis and intermedius (from the femoral shaft). All insert via the quadriceps tendon into the patella and then the tibial tuberosity through the patellar ligament. Supplied by the femoral nerve (L2, L3, L4). The knee jerk tests L3-L4. Vastus lateralis is the preferred IM injection site in infants.",
        mbbs:
          "Only rectus femoris crosses the hip, so it both flexes the hip and extends the knee; the three vasti act on the knee alone. Femoral nerve (L2-L4) supply. The patella acts as a sesamoid that increases the moment arm of the extensor mechanism; vastus medialis obliquus resists lateral patellar tracking, and its relative weakness contributes to patellofemoral pain.",
      },
      function: {
        school: "Straightens your knee.",
        nursing:
          "Knee extension and, via rectus femoris, hip flexion. Essential for the sit-to-stand transfer, so quadriceps strength is a direct determinant of mobility and falls risk.",
        mbbs:
          "Generates knee extension torque and decelerates knee flexion eccentrically during gait and landing.",
      },
      clinical: {
        school: "",
        nursing:
          "Quadriceps wasting happens fast after knee injury or bed rest and directly affects a patient's ability to stand. Vastus lateralis is used for IM injections in infants because the gluteal muscles are not yet well developed.",
        mbbs:
          "An absent knee jerk suggests an L3-L4 or femoral nerve lesion. Quadriceps or patellar tendon rupture abolishes active extension and leaves a palpable gap with a displaced patella; test straight-leg raise against gravity in any knee injury.",
      },
      placement: {
        position: [0.09, 0.68, 0.035],
        size: [0.06, 0.26, 0.055],
        shape: "capsule",
      },
    },
  ],
};
