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
  }
];
export const CASE_FOR_LESSON:Record<string,string>={"mbbs-y1-sub-13":"oxygen-content-case","mbbs-depth-2":"oxygen-content-case","mbbs-y6-m3-sub2":"oxygen-content-case","mbbs-depth-8":"oxygen-content-case","mbbs-y5-m1-sub3":"screening-evidence-case","mbbs-depth-6":"screening-evidence-case","mbbs-y6-m1-sub1":"handover-case","mbbs-depth-10":"handover-case"};
export function clinicalCaseForLesson(id:string){return CLINICAL_CASES.find(c=>c.id===CASE_FOR_LESSON[id])}
