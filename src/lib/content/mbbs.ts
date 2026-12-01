import type { Subject, Topic } from "@/lib/content-types";

const clinicalFoundations: Topic = {
  id: "clinical-foundations",
  subject: "mbbs",
  name: "Clinical Foundations",
  color: "#2c6e9b",
  tagline: "History, examination and the reasoning that connects them.",
  overview: {
    school:
      "Before any scan or blood test, a doctor listens and examines. Most diagnoses are reached from the story the patient tells and what the examination finds.",
    nursing:
      "Structured history and examination, and the clinical reasoning that turns findings into a differential diagnosis. Nursing assessment overlaps heavily — the observations you take are the same data a doctor reasons from, which is why an accurate, specific handover changes decisions.",
    mbbs:
      "The history carries most of the diagnostic weight in general medicine; examination refines the differential and imaging confirms it. Reasoning combines pattern recognition with hypothetico-deductive testing, and the common failure modes are cognitive, not factual — premature closure, anchoring and availability bias.",
  },
  entries: [
    {
      id: "history-taking",
      name: "History Taking",
      subject: "mbbs",
      topic: "clinical-foundations",
      summary: "The structured conversation that yields most diagnoses.",
      description: {
        school:
          "Asking the patient what is wrong, in a careful order: what the problem is, when it started, what makes it better or worse, what else is going on, and what their background is.",
        nursing:
          "A standard sequence: presenting complaint, history of presenting complaint, past medical history, drug history and allergies, family history, social history and systems review. For pain, SOCRATES gives the structure. Record what the patient said, not your interpretation of it — 'crushing central chest pain radiating to the jaw' is data; 'likely cardiac' is a conclusion that may anchor the next clinician.",
        mbbs:
          "The history generates the differential; examination and investigation test it. Open questions first, then focused closed questions — interrupting early narrows the differential prematurely. Red-flag screening is explicit, not incidental: weight loss, night sweats, new neurology, thunderclap onset. Drug history must include over-the-counter and herbal preparations, and the social history is frequently the one that changes management.",
      },
      function: {
        school: "Gathers the information needed to work out what is wrong.",
        nursing:
          "Produces the dataset every later decision rests on, and builds the rapport that makes a patient disclose the difficult parts.",
        mbbs:
          "Generates and ranks the differential diagnosis, and establishes risk factors and the patient's own priorities.",
      },
      clinical: {
        school: "",
        nursing:
          "Ask about allergies every single time, and record the reaction, not just the drug — 'penicillin: rash' and 'penicillin: anaphylaxis' lead to completely different prescribing. Never copy an allergy forward without checking it.",
        mbbs:
          "Premature closure — settling on a diagnosis before the history is complete — is the commonest cognitive cause of diagnostic error. Deliberately ask 'what else could this be?' before investigating. ICE (ideas, concerns, expectations) is not a communication nicety: a patient's concern often names the diagnosis you have not considered.",
      },
      mnemonic:
        "Pain history: SOCRATES — Site, Onset, Character, Radiation, Associations, Time course, Exacerbating/relieving, Severity.",
    },
    {
      id: "clinical-examination",
      name: "Clinical Examination",
      subject: "mbbs",
      topic: "clinical-foundations",
      summary: "Inspection, palpation, percussion, auscultation — in that order.",
      description: {
        school:
          "Looking, feeling, tapping and listening — in that order. Each step gives different information, and doing them in sequence means nothing is missed.",
        nursing:
          "Inspection, palpation, percussion, auscultation, performed in a consistent order so findings are reproducible and omissions are obvious. Always begin at the end of the bed: posture, colour, work of breathing, and what is attached to the patient tell you a great deal before you touch them. Expose adequately, preserve dignity, and warm your hands.",
        mbbs:
          "Order matters physiologically as well as procedurally: palpating the abdomen before auscultating alters bowel sounds. Examination is hypothesis-driven — you are testing the differential the history generated, not performing a ritual. Know the sensitivity and specificity of the signs you elicit; many classical signs have poor inter-observer reliability, and a negative examination rarely excludes disease on its own.",
      },
      function: {
        school: "Finds physical signs that support or rule out possible diagnoses.",
        nursing:
          "Detects deterioration and confirms or challenges what the history suggested.",
        mbbs:
          "Refines pre-test probability before investigation, and identifies signs that change immediate management.",
      },
      clinical: {
        school: "",
        nursing:
          "Examine the abdomen with the patient flat and the area properly exposed, and watch their face rather than your hands — guarding and the wince tell you more than the palpation itself. Always ask where it hurts and examine that quadrant last.",
        mbbs:
          "Auscultate the abdomen before palpating. In suspected peritonitis, percussion tenderness is kinder and at least as informative as rebound. Chaperone for intimate examinations, document that you did, and record the chaperone's name.",
      },
      mnemonic: "Look, feel, tap, listen — except the abdomen, where you listen before you feel.",
    },
  ],
};

const pharmacologyBasics: Topic = {
  id: "pharmacology-basics",
  subject: "mbbs",
  name: "Pharmacology Basics",
  color: "#6b5bb5",
  tagline: "What the body does to a drug, and what the drug does to the body.",
  overview: {
    school:
      "Medicines have to get into the body, travel to where they are needed, do their job, and then be removed. Dose and timing follow from how fast each of those happens.",
    nursing:
      "Pharmacokinetics is absorption, distribution, metabolism and excretion; pharmacodynamics is the effect at the target. Together they explain the dose, the route, the frequency and the monitoring. Renal and hepatic impairment change both, which is why so many drugs need dose adjustment in older or sicker patients.",
    mbbs:
      "ADME determines plasma concentration over time; receptor pharmacology determines effect at that concentration. Half-life sets the dosing interval and the time to steady state (about 4-5 half-lives). First-pass metabolism explains route-dependent bioavailability. Narrow therapeutic index drugs require monitoring because the margin between effect and toxicity is smaller than inter-individual variability.",
  },
  entries: [
    {
      id: "pharmacokinetics",
      name: "Pharmacokinetics (ADME)",
      subject: "mbbs",
      topic: "pharmacology-basics",
      summary: "Absorption, distribution, metabolism, excretion — and what each changes.",
      description: {
        school:
          "A drug is absorbed into the blood, spreads around the body, gets broken down (usually by the liver), and is removed (usually by the kidneys). Problems at any of those steps change how much drug is actually working.",
        nursing:
          "Absorption depends on route — intravenous is immediate and complete, oral is slower and partial. Distribution depends on blood flow and protein binding. Metabolism is mostly hepatic; excretion mostly renal. This is why a patient with kidney injury accumulates renally cleared drugs, and why checking renal function before prescribing is routine rather than cautious.",
        mbbs:
          "Bioavailability is the fraction reaching systemic circulation, reduced orally by first-pass hepatic metabolism. Volume of distribution relates dose to plasma concentration and governs whether a loading dose is needed. Clearance and volume of distribution together set half-life; steady state is reached in 4-5 half-lives regardless of dose. Hepatic metabolism is phase I (cytochrome P450 oxidation) and phase II (conjugation), and P450 induction or inhibition is the mechanism behind most clinically important drug interactions.",
      },
      function: {
        school: "Explains how much drug reaches the target and for how long.",
        nursing:
          "Determines route, dose, frequency, and which patients need adjustment or monitoring.",
        mbbs:
          "Links dose to plasma concentration over time, and so to both effect and toxicity.",
      },
      clinical: {
        school: "",
        nursing:
          "Check renal function before giving renally cleared drugs — gentamicin, vancomycin, digoxin, metformin, DOACs. In a patient with acute kidney injury, yesterday's safe dose can be today's toxic one.",
        mbbs:
          "Enzyme inducers (rifampicin, carbamazepine, phenytoin, St John's wort) reduce the effect of co-administered drugs including the combined oral contraceptive; inhibitors (macrolides, azoles, grapefruit juice) raise levels. Narrow therapeutic index drugs — digoxin, lithium, phenytoin, warfarin, aminoglycosides, theophylline — need level monitoring. Loading doses depend on volume of distribution, maintenance doses on clearance.",
      },
      mnemonic:
        "ADME. Enzyme inducers: 'CRAP GPS' — Carbamazepine, Rifampicin, Alcohol (chronic), Phenytoin, Griseofulvin, Phenobarbitone, Sulphonylureas, St John's wort.",
    },
  ],
};

export const mbbs: Subject = {
  id: "mbbs",
  name: "MBBS",
  short: "MBBS",
  kind: "programme",
  color: "#2c6e9b",
  hasModel: false,
  tagline: "The medical programme — clinical foundations and the sciences behind them.",
  overview: {
    school:
      "MBBS is the undergraduate medical degree. The early years are the science — anatomy, physiology, biochemistry — and the later years are clinical, learning to take a history, examine a patient and reason towards a diagnosis.",
    nursing:
      "The medical course. Worth knowing because you will work alongside it: the preclinical years cover the same anatomy, physiology and biochemistry you study, and the clinical years add examination and diagnostic reasoning. Shared vocabulary makes handover sharper.",
    mbbs:
      "Your programme. The preclinical sciences are covered under their own subjects here — this area holds the clinical material that sits on top of them, and a pathway through the science topics most often examined.",
  },
  topics: [clinicalFoundations, pharmacologyBasics],
  pathway: [
    {
      subject: "anatomy",
      topics: ["cardiovascular", "respiratory", "nervous"],
      note: "Highest-yield systems for preclinical vivas and OSCE surface marking.",
    },
    {
      subject: "biochemistry",
      topics: ["carbohydrate-metabolism", "enzymes"],
      note: "Metabolism and enzyme inhibition underpin most of pharmacology.",
    },
    {
      subject: "genetics",
      topics: ["inheritance", "mutation"],
      note: "Needed for counselling questions and the genetics of common disease.",
    },
  ],
};
