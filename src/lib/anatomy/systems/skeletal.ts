import type { Topic } from "@/lib/content-types";

export const skeletal: Topic = {
  id: "skeletal",
  subject: "anatomy",
  name: "Skeletal System",
  latin: "Systema skeletale",
  color: "#e8e3d3",
  tagline: "206 bones — support, protection, movement, mineral store, blood cells.",
  overview: {
    school:
      "An adult skeleton has 206 bones (babies have about 270, which fuse as they grow). Bones support the body, protect organs like the brain and heart, store calcium, and make blood cells in their marrow. They work with muscles as levers to produce movement.",
    nursing:
      "Divided into the axial skeleton (skull, vertebral column, ribs, sternum — 80 bones) and appendicular skeleton (limbs and girdles — 126 bones). Bone is living, remodelling tissue, not inert scaffolding; it responds to load and to hormones. Weight-bearing exercise and adequate calcium and vitamin D preserve density, which is why immobility is itself a risk factor for fracture.",
    mbbs:
      "Five functions: support, protection, movement, mineral homeostasis and haematopoiesis. Bone remodelling couples osteoblastic formation and osteoclastic resorption under control of PTH (raises serum calcium), calcitriol (increases gut absorption) and calcitonin (opposes resorption). Cortical bone resists bending; trabecular bone resists compression and is aligned along stress trajectories (Wolff's law). Long bones grow in length at the epiphyseal plate by endochondral ossification and in width by periosteal apposition.",
  },
  entries: [
    {
      id: "skull",
      name: "Skull",
      latin: "Cranium",
      subject: "anatomy",
      topic: "skeletal",
      summary: "22 bones: 8 cranial enclosing the brain, 14 facial.",
      description: {
        school:
          "A bony case of 22 bones that protects your brain and shapes your face. Only one of them, the jaw, actually moves. The others are locked together by zig-zag joints called sutures.",
        nursing:
          "Neurocranium (8 bones: frontal, two parietal, two temporal, occipital, sphenoid, ethmoid) encloses the brain; viscerocranium (14 bones) forms the face. Joined by immovable sutures, except the temporomandibular joint. In infants the unfused sutures leave fontanelles — the anterior closes by about 18 months and a sunken or bulging fontanelle is a useful sign of dehydration or raised intracranial pressure.",
        mbbs:
          "Calvaria and base. The base has anterior, middle and posterior cranial fossae transmitting the cranial nerves and vessels through named foramina — cribriform plate (I), optic canal (II), superior orbital fissure (III, IV, V1, VI), foramen rotundum (V2), foramen ovale (V3), internal acoustic meatus (VII, VIII), jugular foramen (IX, X, XI), hypoglossal canal (XII). The pterion, where frontal, parietal, temporal and sphenoid meet, is the thinnest part of the lateral wall and overlies the anterior division of the middle meningeal artery.",
      },
      function: {
        school: "Protects the brain and gives the face its structure.",
        nursing:
          "Protects the brain and sense organs and transmits the cranial nerves and vessels.",
        mbbs:
          "Protection plus a rigid container — the basis of the Monro-Kellie doctrine: because total intracranial volume is fixed, a rising mass is initially compensated by displacing CSF and venous blood, and decompensates abruptly thereafter.",
      },
      clinical: {
        school: "",
        nursing:
          "A blow to the temple can tear the artery beneath the thin bone and cause an extradural haematoma. The classic pattern is a brief loss of consciousness, a lucid interval, then rapid deterioration — so never discharge a head injury on the basis of a normal moment-in-time assessment alone.",
        mbbs:
          "Pterion fracture tears the middle meningeal artery, producing a lens-shaped extradural haematoma that does not cross suture lines. Basal skull fracture signs include CSF rhinorrhoea or otorrhoea, Battle's sign and raccoon eyes. Cribriform plate fracture risks anosmia and meningitis.",
      },
      mnemonic:
        "Cranial foramina and nerves at the pterion region aside, remember the thin spot: 'the pterion is the pressure point.'",
      placement: {
        position: [0.0, 1.67, 0.0],
        size: [0.095, 0.11, 0.105],
        shape: "sphere",
      },
    },
    {
      id: "vertebral-column",
      meshNodes: {
        male: [
          "Eighth thoracic vertebra",
          "Eleventh thoracic vertebra",
          "Fifth cervical vertebra",
          "Fifth lumbar vertebra",
          "Fifth thoracic vertebra",
          "First lumbar vertebra",
          "First thoracic vertebra",
          "Fourth cervical vertebra",
          "Fourth lumbar vertebra",
          "Fourth thoracic vertebra",
          "Intervertebral disk of eighth thoracic vertebra",
          "Intervertebral disk of eleventh thoracic vertebra",
          "Intervertebral disk of fifth cervical vertebra",
          "Intervertebral disk of fifth lumbar vertebra",
          "Intervertebral disk of fifth thoracic vertebra",
          "Intervertebral disk of first lumbar vertebra",
          "Intervertebral disk of first thoracic vertebra",
          "Intervertebral disk of fourth cervical vertebra",
          "Intervertebral disk of fourth lumbar vertebra",
          "Intervertebral disk of fourth thoracic vertebra",
          "Intervertebral disk of ninth thoracic vertebra",
          "Intervertebral disk of second lumbar vertebra",
          "Intervertebral disk of second thoracic vertebra",
          "Intervertebral disk of seventh cervical vertebra",
          "Intervertebral disk of seventh thoracic vertebra",
          "Intervertebral disk of sixth cervical vertebra",
          "Intervertebral disk of sixth thoracic vertebra",
          "Intervertebral disk of tenth thoracic vertebra",
          "Intervertebral disk of third cervical vertebra",
          "Intervertebral disk of third lumbar vertebra",
          "Intervertebral disk of third thoracic vertebra",
          "Ninth thoracic vertebra",
          "Sacrum",
          "Second lumbar vertebra",
          "Second thoracic vertebra",
          "Seventh cervical vertebra",
          "Seventh thoracic vertebra",
          "Sixth cervical vertebra",
          "Sixth thoracic vertebra",
          "Tenth thoracic vertebra",
          "Third cervical vertebra",
          "Third lumbar vertebra",
          "Third thoracic vertebra",
          "Twelfth thoracic vertebra",
        ],
        female: [
          "Cervical vertebra 1",
          "Cervical vertebra 2",
          "Cervical vertebra 3",
          "Cervical vertebra 4",
          "Cervical vertebra 5",
          "Cervical vertebra 6",
          "Cervical vertebra 7",
          "Coccyx",
          "Lumbar vertebra 1",
          "Lumbar vertebra 2",
          "Lumbar vertebra 3",
          "Lumbar vertebra 4",
          "Lumbar vertebra 5",
          "Lumbar vertebra 6",
          "Sacrum",
          "Thoracic vertebra 1",
          "Thoracic vertebra 10",
          "Thoracic vertebra 11",
          "Thoracic vertebra 12",
          "Thoracic vertebra 2",
          "Thoracic vertebra 3",
          "Thoracic vertebra 4",
          "Thoracic vertebra 5",
          "Thoracic vertebra 6",
          "Thoracic vertebra 7",
          "Thoracic vertebra 8",
          "Thoracic vertebra 9",
        ],
      },
      name: "Vertebral Column",
      latin: "Columna vertebralis",
      subject: "anatomy",
      topic: "skeletal",
      summary: "33 vertebrae in five regions, with four curvatures.",
      description: {
        school:
          "Your backbone: a stack of 33 small bones called vertebrae, cushioned by discs. It holds you upright, lets you bend and twist, and shields the spinal cord running through it.",
        nursing:
          "Regions: 7 cervical, 12 thoracic, 5 lumbar, 5 fused sacral, 4 fused coccygeal. Curvatures — cervical and lumbar lordosis, thoracic and sacral kyphosis — act as shock absorbers and keep the centre of gravity over the feet. Intervertebral discs lose water with age, which is why height falls and discs herniate more readily in middle life.",
        mbbs:
          "Primary curves (thoracic, sacral) are present at birth; secondary curves (cervical, lumbar) develop with head control and walking. A typical vertebra has a body, pedicles, laminae, spinous and transverse processes and paired articular facets. Lumbar facets are oriented sagittally, permitting flexion and extension but limiting rotation; thoracic facets are coronal, permitting rotation. The disc comprises a nucleus pulposus within an annulus fibrosus; posterolateral herniation is commonest because the posterior longitudinal ligament reinforces the midline.",
      },
      function: {
        school: "Supports the body, allows bending, and protects the spinal cord.",
        nursing:
          "Axial support, movement, and protection of the cord. Good manual-handling technique keeps the load close and the lumbar lordosis preserved.",
        mbbs:
          "Transmits axial load through vertebral bodies and discs while permitting segmental motion; the curvatures increase resistance to axial compression markedly compared with a straight column.",
      },
      clinical: {
        school: "",
        nursing:
          "A prolapsed lumbar disc typically compresses the nerve root one level below, causing sciatica down the back of the leg. Iliac crests mark roughly L4, the landmark for lumbar puncture.",
        mbbs:
          "L4-L5 and L5-S1 are the commonest levels of herniation; a posterolateral L4-L5 prolapse compresses the L5 root, causing weak dorsiflexion and sensory loss over the dorsum of the foot. Scoliosis is a lateral curvature with vertebral rotation; adolescent idiopathic scoliosis is screened by the forward-bend test.",
      },
      mnemonic: "Vertebrae: 7 neck, 12 thorax, 5 lumbar — breakfast at 7, lunch at 12, dinner at 5.",
      placement: {
        position: [0.0, 1.28, -0.06],
        size: [0.03, 0.62, 0.03],
        shape: "capsule",
      },
    },
    {
      id: "femur",
      meshNodes: {
        male: [
          "Left femur",
          "Right femur",
        ],
        female: [
          "Femur (left)",
          "Femur (right)",
        ],
      },
      name: "Femur",
      latin: "Os femoris",
      subject: "anatomy",
      topic: "skeletal",
      summary: "Longest, strongest bone in the body.",
      description: {
        school:
          "Your thigh bone — the longest and strongest bone you have, roughly a quarter of your height. It joins the hip above and the knee below.",
        nursing:
          "Has a head, neck, greater and lesser trochanters, a shaft and two condyles. The neck is angled about 125° to the shaft, which converts body weight into a bending force — the reason the neck is the classic fracture site in older people after a fall. A shortened, externally rotated leg with hip pain after a fall is the classic presentation.",
        mbbs:
          "Blood supply to the head is mainly from the medial circumflex femoral artery via retinacular vessels running up the neck, with a small contribution through the ligamentum teres. An intracapsular (subcapital) fracture disrupts these retinacular vessels and risks avascular necrosis, so it is usually treated by replacement; an extracapsular (intertrochanteric) fracture spares them and is fixed. Neck-shaft angle ~125°, with ~15° of anteversion.",
      },
      function: {
        school: "Supports your weight and lets you walk and run.",
        nursing:
          "Transmits body weight from pelvis to tibia and provides attachment for the large hip and thigh muscles.",
        mbbs:
          "Withstands compressive loads several times body weight; trabeculae are aligned along principal compressive and tensile stress lines.",
      },
      clinical: {
        school: "",
        nursing:
          "Fractured neck of femur is one of the commonest serious injuries in older adults. It carries high mortality, largely from immobility complications — so early analgesia, early surgery and early mobilisation all matter.",
        mbbs:
          "Intracapsular fractures threaten the retinacular blood supply and hence risk avascular necrosis and non-union; Garden classification guides fixation versus arthroplasty. Shaft fractures can lose 1-1.5 L of blood into the thigh and risk fat embolism.",
      },
      placement: {
        position: [0.09, 0.62, 0.0],
        size: [0.035, 0.42, 0.035],
        shape: "capsule",
      },
    },
  ],
};
