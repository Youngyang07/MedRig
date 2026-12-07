export interface CaseStage{finding:string;question:string;options:string[];answer:number;explanation:string}
export interface ClinicalCase{id:string;title:string;intro:string;stages:CaseStage[]}
export const CLINICAL_CASES:ClinicalCase[]=[
  {
    "id": "oxygen-content-case",
    "title": "Case 1 · Breathlessness with equal saturation",
    "intro": "Two fictional adult teaching profiles have the same arterial saturation but different hemoglobin concentrations. Explore why a single saturation reading cannot establish oxygen delivery.",
    "stages": [
      {
        "finding": "Profile A: Hb 15 g/dL, saturation 98%, PaO₂ 100 mm Hg. Profile B: Hb 8 g/dL, saturation 98%, PaO₂ 100 mm Hg. Each has a hypothetical cardiac output of 5 L/min.",
        "question": "Which interpretation is supported by these synthetic measurements?",
        "options": [
          "Equal saturation proves equal arterial oxygen content.",
          "Profile B has lower calculated oxygen content.",
          "Profile B must have an airway obstruction."
        ],
        "answer": 1,
        "explanation": "Saturation describes a fraction of occupied binding sites. Lower hemoglobin reduces the total hemoglobin-bound oxygen content."
      },
      {
        "finding": "The model gives approximately 20.0 mL O₂/dL for A and 10.8 mL O₂/dL for B. Flow is held constant.",
        "question": "What does the global delivery model predict?",
        "options": [
          "Delivery is lower for B.",
          "Delivery is identical.",
          "Delivery is determined by PaO₂ alone."
        ],
        "answer": 0,
        "explanation": "Multiplying content by flow gives approximately 1,000 versus 540 mL O₂/min. Regional perfusion and extraction are not represented."
      },
      {
        "finding": "No history, examination, cell indices or other observations are supplied.",
        "question": "What conclusion is justified?",
        "options": [
          "The cause of reduced hemoglobin is confirmed.",
          "The model establishes a specific treatment.",
          "The oxygen-carrying mechanism can be explained, but cause and clinical significance need further evidence."
        ],
        "answer": 2,
        "explanation": "Mechanism is not diagnosis. The synthetic profiles do not establish etiology, real physiological compensation or treatment needs."
      }
    ]
  },
  {
    "id": "screening-evidence-case",
    "title": "Case 2 · A positive result in a screening population",
    "intro": "A fictional screening programme applies a test to 2,000 people. Analyze how test performance and prevalence influence interpretation.",
    "stages": [
      {
        "finding": "Assume 5% prevalence, 80% sensitivity and 95% specificity. This gives 100 affected and 1,900 unaffected people.",
        "question": "How many true positives are expected?",
        "options": [
          "80",
          "95",
          "1,900"
        ],
        "answer": 0,
        "explanation": "Sensitivity applies to the affected group: 100 × 0.80 = 80."
      },
      {
        "finding": "The expected false-positive count is 95 (1,900 × 0.05). There are 175 expected positive results.",
        "question": "What is the expected positive predictive value?",
        "options": [
          "80%",
          "95%",
          "About 45.7%"
        ],
        "answer": 2,
        "explanation": "PPV = 80/(80+95), about 45.7%. Specificity and PPV are not interchangeable."
      },
      {
        "finding": "An individual has a positive result in this fictional programme.",
        "question": "What is the most defensible interpretation?",
        "options": [
          "A positive result alone establishes the diagnosis.",
          "The result requires interpretation and appropriate confirmatory evaluation in context.",
          "The result can be ignored because PPV is below 50%."
        ],
        "answer": 1,
        "explanation": "Test results are evidence rather than a diagnosis. The appropriate next clinical assessment depends on the particular test, setting and current guidance."
      }
    ]
  },
  {
    "id": "handover-case",
    "title": "Case 3 · An unresolved medication discrepancy",
    "intro": "A fictional transfer between care teams has inconsistent medication records. Practise evidence-based communication without making a real medication decision.",
    "stages": [
      {
        "finding": "The previous list contains fictional Medicine A and Medicine B. The receiving list contains A and C. No change rationale is documented.",
        "question": "What is established?",
        "options": [
          "B was intentionally discontinued.",
          "C was intentionally started.",
          "There are unresolved differences involving B and C."
        ],
        "answer": 2,
        "explanation": "The records differ. Neither the intent nor the appropriate medication plan can be inferred from the lists alone."
      },
      {
        "finding": "A family member remembers a recent change but cannot confirm which record reflects it.",
        "question": "How should the information be represented?",
        "options": [
          "As an unverified report alongside its source, with clarification needed.",
          "As a confirmed medicine order.",
          "As proof that the previous record is wrong."
        ],
        "answer": 0,
        "explanation": "Record information accurately and distinguish the source's recollection from a verified decision."
      },
      {
        "finding": "The receiving team needs to know what remains unresolved.",
        "question": "Which handover is most appropriate?",
        "options": [
          "Assume the receiver will discover the issue later.",
          "Communicate the discrepancies, sources and uncertainty, and request authorized clarification with explicit responsibility.",
          "Independently change the medication record to resolve the conflict."
        ],
        "answer": 1,
        "explanation": "Safe handover makes uncertainty and responsibility explicit. Reconciliation is not independent prescribing authority."
      }
    ]
  },
  {
    "id": "edema-case",
    "title": "Case · Fluid distribution and edema",
    "intro": "A fictional physiology case exploring capillary exchange without diagnosing or treating a patient.",
    "stages": [
      {
        "finding": "Interstitial fluid volume increases in the model while total body water is held constant.",
        "question": "What can account for the increase?",
        "options": [
          "Redistribution of fluid between compartments",
          "Only a rise in total body water",
          "A confirmed infection"
        ],
        "answer": 0,
        "explanation": "Fluid can redistribute between vascular and interstitial spaces; edema does not prove total water gain."
      },
      {
        "finding": "The model increases venous outflow resistance and upstream capillary pressure.",
        "question": "What is a plausible consequence?",
        "options": [
          "Reduced filtration in every tissue",
          "Increased net filtration when other factors remain fixed",
          "A guaranteed diagnosis of thrombosis"
        ],
        "answer": 1,
        "explanation": "Elevated capillary hydrostatic pressure may favor filtration, but the model does not identify the cause."
      },
      {
        "finding": "Lymphatic return is also reduced in the synthetic model.",
        "question": "How should the combined findings be interpreted?",
        "options": [
          "They establish one clinical diagnosis",
          "They prove a particular treatment is required",
          "Multiple exchange mechanisms may contribute to interstitial accumulation"
        ],
        "answer": 2,
        "explanation": "Edema reflects net filtration and drainage; actual cause requires clinical context."
      }
    ]
  },
  {
    "id": "liver-lab-case",
    "title": "Case · Liver test patterns and uncertainty",
    "intro": "Compare fictional laboratory patterns and distinguish cellular injury from function.",
    "stages": [
      {
        "finding": "A fictional panel has increased aminotransferases. Bilirubin, albumin and other results are not supplied.",
        "question": "Which interpretation is justified?",
        "options": [
          "All hepatic functions are measured",
          "There is evidence compatible with cellular injury, but function is not fully characterized",
          "The cause is confirmed"
        ],
        "answer": 1,
        "explanation": "Aminotransferase activity can reflect cell injury; it does not measure every liver function."
      },
      {
        "finding": "A second fictional panel has increased bilirubin and a different enzyme pattern.",
        "question": "What should the learner distinguish?",
        "options": [
          "Bilirubin handling and bile-related mechanisms from cellular injury",
          "Both panels prove identical disease",
          "An isolated value determines treatment"
        ],
        "answer": 0,
        "explanation": "Markers reflect distinct physiological processes and may overlap across conditions."
      },
      {
        "finding": "History, serial trends and imaging context are absent.",
        "question": "What is the best conclusion?",
        "options": [
          "The cause must be inferred from one marker",
          "The pattern proves stage",
          "Several mechanisms remain possible; additional evidence is needed"
        ],
        "answer": 2,
        "explanation": "Laboratory patterns are not diagnoses or stage determinations."
      }
    ]
  },
  {
    "id": "clinical-jaundice",
    "title": "Case · Jaundice and competing mechanisms",
    "intro": "A fictional presentation illustrates how a symptom and different laboratory measurements relate to bilirubin handling.",
    "stages": [
      {
        "finding": "Yellow sclerae are reported. No laboratory results or prior history are provided.",
        "question": "Which conclusion is supported?",
        "options": [
          "Bile duct obstruction is established.",
          "Bilirubin-related mechanisms warrant consideration; cause remains uncertain.",
          "Liver synthetic failure is established."
        ],
        "answer": 1,
        "explanation": "The observation alone cannot distinguish increased bilirubin production, hepatic processing or bile-flow abnormalities."
      },
      {
        "finding": "A synthetic laboratory panel contains elevated bilirubin but does not supply fractions or other markers.",
        "question": "What would clarify the mechanism?",
        "options": [
          "Treat all bilirubin-related disorders as identical.",
          "Assume every liver function is normal.",
          "Compare bilirubin fractions, associated measurements and clinical context."
        ],
        "answer": 2,
        "explanation": "Different measurements address different physiological processes. No single result establishes the mechanism."
      },
      {
        "finding": "A second fictional panel shows abnormal aminotransferase activity.",
        "question": "Does this directly measure every hepatic function?",
        "options": [
          "No, injury and functional measures are distinct.",
          "Yes, it measures all hepatic functions.",
          "It proves a specific treatment is appropriate."
        ],
        "answer": 0,
        "explanation": "An injury marker cannot alone determine synthetic, excretory or metabolic capacity."
      }
    ]
  },
  {
    "id": "clinical-healing",
    "title": "Case · Tissue repair and functional recovery",
    "intro": "Compare simulated stages of repair, without evaluating an actual wound.",
    "stages": [
      {
        "finding": "A conceptual tissue diagram shows a clot at an injury site.",
        "question": "Which process is illustrated?",
        "options": [
          "Hemostasis",
          "Complete remodeling",
          "Nerve conduction"
        ],
        "answer": 0,
        "explanation": "Platelet and coagulation activity contribute to hemostasis after injury."
      },
      {
        "finding": "A later diagram shows epithelial coverage with disorganized underlying matrix.",
        "question": "What conclusion follows?",
        "options": [
          "All mechanical function is restored.",
          "Surface repair can precede complete matrix remodeling.",
          "Infection is confirmed."
        ],
        "answer": 1,
        "explanation": "Surface continuity and deeper tissue strength are distinct."
      },
      {
        "finding": "A fictional follow-up includes no functional measurements or clinical assessment.",
        "question": "What remains unknown?",
        "options": [
          "Nothing, the diagram proves recovery.",
          "The cause of all future symptoms is established.",
          "The extent of functional recovery and possible complications."
        ],
        "answer": 2,
        "explanation": "A schematic cannot establish individual healing quality or clinical outcome."
      }
    ]
  },
  {
    "id": "shock-comparison",
    "title": "Case · Circulatory failure mechanisms",
    "intro": "Three independent synthetic teaching observations. Compare physiological mechanisms rather than attempting to diagnose or manage an actual patient.",
    "stages": [
      {
        "finding": "A fictional circulation model has arterial oxygen content 18 mL/dL and cardiac output 5 L/min. Output then falls to 3 L/min; content is held constant.",
        "question": "What is the calculated global oxygen delivery after the change?",
        "options": [
          "540 mL/min",
          "54 mL/min",
          "900 mL/min"
        ],
        "answer": 0,
        "explanation": "Convert flow to 30 dL/min, then multiply by 18 mL/dL. The resulting 540 mL/min is a simplified global quantity."
      },
      {
        "finding": "In the same model, flow is reduced but there is no information about circulating volume, ventricular function or outflow resistance.",
        "question": "Can the type of shock be determined from reduced flow alone?",
        "options": [
          "It must be cardiogenic.",
          "It must be hypovolemic.",
          "No; several mechanisms can reduce flow."
        ],
        "answer": 2,
        "explanation": "Volume loss, pump impairment and impeded flow can each reduce output; mixed mechanisms and altered vascular distribution are possible."
      },
      {
        "finding": "A separate fictional record has unchanged saturation but worsening alertness and respiratory effort.",
        "question": "Which interpretation is most defensible?",
        "options": [
          "Stable saturation rules out deterioration.",
          "The concerning changes need qualified assessment; saturation is not a complete physiological assessment.",
          "The observations establish one specific shock mechanism."
        ],
        "answer": 1,
        "explanation": "Saturation alone does not quantify ventilation, perfusion, hemoglobin concentration or neurological function. Actual deterioration needs prompt professional evaluation."
      }
    ]
  },
  {
    "id": "auditory-localization",
    "title": "Case · Sound transmission and sensory transduction",
    "intro": "Follow a sound signal through a fictional auditory system and distinguish mechanical transmission from neural encoding.",
    "stages": [
      {
        "finding": "An educational model represents sound reaching the eardrum and moving the middle-ear ossicles.",
        "question": "What do these structures primarily do?",
        "options": [
          "Generate visual signals.",
          "Transmit mechanical vibration toward the inner ear.",
          "Determine the person's cognitive ability."
        ],
        "answer": 1,
        "explanation": "The tympanic membrane and ossicles participate in mechanical transmission of sound energy."
      },
      {
        "finding": "A second model has preserved middle-ear motion but altered cochlear hair-cell response.",
        "question": "Which mechanism is illustrated?",
        "options": [
          "Altered sensory transduction.",
          "A guaranteed external ear obstruction.",
          "A change in kidney filtration."
        ],
        "answer": 0,
        "explanation": "Cochlear hair cells convert mechanical displacement into electrical signaling. Reduced response can arise at a different stage from conductive impairment."
      },
      {
        "finding": "Two fictional people describe similar hearing difficulty, with no examination or audiometric information.",
        "question": "Can the anatomical site of impairment be determined?",
        "options": [
          "Both must have the same condition.",
          "Both must have a cochlear disorder.",
          "No; similar symptoms can reflect different sites and require appropriate assessment."
        ],
        "answer": 2,
        "explanation": "Symptom similarity does not prove identical mechanisms. Professional assessment and appropriate tests help localize dysfunction."
      }
    ]
  }
];
export const CASE_FOR_LESSON:Record<string,string>={"mbbs-y1-sub-13":"oxygen-content-case","mbbs-depth-2":"oxygen-content-case","mbbs-y6-m3-sub2":"oxygen-content-case","mbbs-depth-8":"oxygen-content-case","mbbs-y5-m1-sub3":"screening-evidence-case","mbbs-depth-6":"screening-evidence-case","mbbs-y6-m1-sub1":"handover-case","mbbs-depth-10":"handover-case","mbbs-core-y2-m1-s3":"edema-case","mbbs-core-y2-m2-s3":"liver-lab-case","mbbs-clin-y3-m2-s2":"clinical-jaundice","mbbs-clin-y4-m1-s3":"clinical-jaundice","mbbs-clin-y3-m3-s2":"clinical-healing","mbbs-clin-y4-m2-s4":"clinical-healing","mbbs-special-y4-m6-s3":"shock-comparison","mbbs-special-y4-m6-s1":"shock-comparison","mbbs-special-y4-m5-s2":"auditory-localization"};
export function clinicalCaseForLesson(id:string){return CLINICAL_CASES.find(c=>c.id===CASE_FOR_LESSON[id])}
