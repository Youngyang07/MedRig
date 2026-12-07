export const JOURNEYS=[
  {
    "id": "oxygen",
    "title": "From genes to oxygen delivery",
    "description": "Connect a molecular change to the physiology of oxygen transport and patient assessment.",
    "steps": [
      [
        "Explore",
        "DNA and genetic variation",
        "/subjects/genetics#entry-dna-structure"
      ],
      [
        "Understand",
        "Haemoglobin structure and function",
        "/subjects/biochemistry#entry-haemoglobin"
      ],
      [
        "Simulate",
        "Gas exchange and breathing",
        "/physiology/gas-exchange"
      ],
      [
        "Apply",
        "Clinical history and vital signs",
        "/subjects/mbbs#entry-history-taking"
      ],
      [
        "Master",
        "Review your learning",
        "/quiz"
      ]
    ],
    "question": "Which molecule directly carries most oxygen in the blood?",
    "options": [
      "Haemoglobin",
      "DNA",
      "Glucose"
    ],
    "answer": 0,
    "explanation": "Haemoglobin in red blood cells binds oxygen; DNA stores genetic information."
  },
  {
    "id": "infection",
    "title": "From microbes to immunity",
    "description": "Connect microbial structures, host defenses and infection prevention.",
    "steps": [
      [
        "Explore",
        "Bacterial structure",
        "/subjects/microbiology#entry-bacterial-structure"
      ],
      [
        "Understand",
        "Host immune response",
        "/subjects/microbiology#entry-immune-response"
      ],
      [
        "Simulate",
        "Virtual Gram comparison",
        "/subjects/microbiology#entry-gram-comparison"
      ],
      [
        "Apply",
        "Infection prevention and control",
        "/subjects/nursing#entry-infection-prevention"
      ],
      [
        "Master",
        "Review your learning",
        "/quiz"
      ]
    ],
    "question": "Which cell structure is characteristically thick in typical Gram-positive bacteria?",
    "options": [
      "Nuclear membrane",
      "Peptidoglycan layer",
      "Mitochondrial membrane"
    ],
    "answer": 1,
    "explanation": "Typical Gram-positive bacteria have a thick peptidoglycan cell wall."
  },
  {
    "id": "energy",
    "title": "From glucose to cellular energy",
    "description": "Trace the links between metabolism, ATP and organ function.",
    "steps": [
      [
        "Explore",
        "Glycolysis",
        "/subjects/biochemistry#entry-glycolysis"
      ],
      [
        "Understand",
        "Krebs cycle",
        "/subjects/biochemistry#entry-tca-cycle"
      ],
      [
        "Simulate",
        "Oxidative phosphorylation",
        "/subjects/biochemistry#entry-oxidative-phosphorylation"
      ],
      [
        "Apply",
        "Cardiac cycle",
        "/physiology/cardiac-cycle"
      ],
      [
        "Master",
        "Review your learning",
        "/quiz"
      ]
    ],
    "question": "What directly drives mitochondrial ATP synthase?",
    "options": [
      "DNA replication",
      "Peptide bond formation",
      "Proton electrochemical gradient"
    ],
    "answer": 2,
    "explanation": "The proton electrochemical gradient across the inner mitochondrial membrane powers ATP synthesis."
  },
  {
    "id": "molecules",
    "title": "From DNA to biotechnology",
    "description": "Follow genetic information from structure to therapeutic applications.",
    "steps": [
      [
        "Explore",
        "DNA structure",
        "/subjects/genetics#entry-dna-structure"
      ],
      [
        "Understand",
        "Gene expression",
        "/subjects/genetics#entry-transcription-translation"
      ],
      [
        "Simulate",
        "Gene expression model",
        "/simulations/genetics/gene-expression"
      ],
      [
        "Apply",
        "Therapeutic antibodies",
        "/subjects/biotechnology#entry-monoclonal-antibodies"
      ],
      [
        "Master",
        "Review your learning",
        "/quiz"
      ]
    ],
    "question": "What is the usual product of transcription?",
    "options": [
      "RNA",
      "Protein",
      "Lipid"
    ],
    "answer": 0,
    "explanation": "Transcription produces RNA from a DNA template; translation produces a polypeptide."
  }
] as const;
export function completionPercent(done:number,total:number){return total>0?Math.round(Math.min(total,Math.max(0,done))/total*100):0;}
