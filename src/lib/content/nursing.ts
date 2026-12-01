import type { Subject, Topic } from "@/lib/content-types";

const fundamentals: Topic = {
  id: "fundamentals-of-care",
  subject: "nursing",
  name: "Fundamentals of Care",
  color: "#1d8a7a",
  tagline: "Observations, early warning scores and infection prevention.",
  overview: {
    school:
      "Nurses watch patients closely and spot when someone is getting worse. Temperature, pulse, breathing rate, blood pressure and oxygen levels are measured regularly because changes in them come before a patient collapses.",
    nursing:
      "Vital signs are the backbone of surveillance, and the respiratory rate is the single most sensitive early indicator of deterioration — and the one most often guessed rather than counted. Track-and-trigger scores (NEWS2) convert observations into an escalation threshold, but a score is a prompt, not a substitute for the judgement that a patient looks unwell.",
    mbbs:
      "Physiological deterioration follows a predictable sequence: respiratory rate rises first, then heart rate, then blood pressure falls as compensation fails — so hypotension is a late sign, particularly in young patients who compensate well. Track-and-trigger systems exist because retrospective reviews of arrests consistently find documented abnormal observations in the preceding hours.",
  },
  entries: [
    {
      id: "vital-signs",
      name: "Vital Signs & Early Warning Scores",
      subject: "nursing",
      topic: "fundamentals-of-care",
      summary: "The six observations, what each means, and when to escalate.",
      description: {
        school:
          "The basic measurements taken for every patient: temperature, pulse, breathing rate, blood pressure, oxygen saturation and level of consciousness. Together they show whether someone is stable or getting worse.",
        nursing:
          "Normal adult ranges: respiratory rate 12-20/min, heart rate 60-100 bpm, systolic BP 100-140 mmHg, temperature 36.1-38.0°C, SpO2 94-98% (88-92% if at risk of CO2 retention). Count respirations for a full minute without telling the patient, because awareness changes the rate. NEWS2 aggregates these into a score that defines escalation: 5 or more, or 3 in any single parameter, warrants urgent review.",
        mbbs:
          "Respiratory rate is the most sensitive single predictor of deterioration and the most frequently inaccurately recorded. Tachycardia and tachypnoea are compensatory; a falling blood pressure indicates failed compensation and a patient much closer to arrest than the number alone suggests. NEWS2 adjusts the SpO2 scale for hypercapnic respiratory failure — using the wrong scale in COPD generates false alarms and erodes response. New confusion scores the same as unresponsiveness, because it is an equally serious sign.",
      },
      function: {
        school: "Shows how a patient is doing and warns when they are getting worse.",
        nursing:
          "Provides objective surveillance and a shared threshold for escalation that does not depend on seniority to act on.",
        mbbs:
          "Quantifies physiological reserve and triggers review before decompensation.",
      },
      clinical: {
        school: "",
        nursing:
          "If the patient looks unwell but the score is low, escalate anyway and say so — the score supports your judgement, it does not overrule it. Document the time, the reading, who you escalated to and what they said. A target SpO2 of 88-92% must be prescribed for patients at risk of CO2 retention; giving high-flow oxygen to them can worsen hypercapnia.",
        mbbs:
          "Sepsis screening is triggered by observations plus suspicion of infection, and the time-critical interventions are oxygen, cultures, antibiotics, fluids, lactate and urine output. A normal temperature does not exclude sepsis — older and immunosuppressed patients may be normothermic or hypothermic, and hypothermia carries a worse prognosis.",
      },
      mnemonic:
        "NEWS2 parameters: respiratory rate, SpO2, oxygen use, blood pressure, pulse, consciousness, temperature. Respiratory rate first — it moves first.",
    },
    {
      id: "infection-prevention",
      name: "Infection Prevention & Control",
      subject: "nursing",
      topic: "fundamentals-of-care",
      summary: "Hand hygiene, standard precautions and the chain of infection.",
      description: {
        school:
          "Germs spread from person to person, mostly on hands. Washing hands properly at the right moments is the single most effective way to stop infections spreading in hospital.",
        nursing:
          "Standard precautions apply to every patient regardless of known status, because infection status is often unknown. Hand hygiene follows the WHO five moments: before touching a patient, before a clean or aseptic procedure, after body fluid exposure risk, after touching a patient, after touching their surroundings. Alcohol gel is faster and more effective for most organisms, but soap and water are required for Clostridioides difficile and norovirus, whose spores alcohol does not kill.",
        mbbs:
          "The chain of infection — agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host — is broken most cheaply at transmission. Transmission-based precautions layer onto standard precautions: contact (C. difficile, MRSA), droplet (influenza, meningococcus), airborne (tuberculosis, measles, varicella — requiring a negative-pressure room and a fitted respirator, not a surgical mask). Antimicrobial stewardship is infection prevention: every unnecessary course selects for resistance and raises C. difficile risk.",
      },
      function: {
        school: "Stops infections spreading between patients and staff.",
        nursing:
          "Protects patients, staff and visitors, and limits outbreaks and resistance.",
        mbbs:
          "Interrupts transmission at the point where intervention is cheapest and most effective.",
      },
      clinical: {
        school: "",
        nursing:
          "Use soap and water, not alcohol gel, for any patient with diarrhoea until C. difficile is excluded — alcohol does not kill the spores. Aprons and gloves are single-patient, single-task items: change them between patients and decontaminate hands after removing them, because gloves are not a substitute for hand hygiene.",
        mbbs:
          "Catheter-associated urinary tract infection and cannula-related bacteraemia are largely preventable: review the need for every device daily and remove it as soon as it is not needed. Airborne precautions require a fit-tested FFP3 respirator; a surgical mask does not protect against airborne transmission.",
      },
      mnemonic: "WHO five moments. Diarrhoea means soap and water — gel does not kill spores.",
    },
  ],
};

const medicationAdministration: Topic = {
  id: "medication-administration",
  subject: "nursing",
  name: "Medication Administration",
  color: "#b4763c",
  tagline: "Safe administration, high-risk drugs and calculation.",
  overview: {
    school:
      "Giving medicines safely means checking the right patient gets the right drug, in the right amount, by the right route, at the right time — and writing down that you gave it.",
    nursing:
      "The rights of administration are a checklist against the commonest error types, not a ritual. Most serious medication incidents involve a small group of high-risk drugs — insulin, anticoagulants, opioids, potassium, chemotherapy — so these carry extra checks. Calculation errors are most dangerous when they produce ten-fold differences, which is why decimal points and unit abbreviations are a safety issue.",
    mbbs:
      "Error occurs at prescribing, dispensing, administration and monitoring. Independent double-checking is evidenced for a narrow set of high-risk drugs; applying it everywhere dilutes attention. Never write a trailing zero (10.0 mg reads as 100 mg) and always write a leading zero (.5 mg reads as 5 mg). 'Units' is never abbreviated to 'U'.",
  },
  entries: [
    {
      id: "safe-administration",
      name: "Safe Administration",
      subject: "nursing",
      topic: "medication-administration",
      summary: "The rights, the high-risk drugs, and the errors each check prevents.",
      description: {
        school:
          "Before giving any medicine, check it is the right patient, the right drug, the right dose, the right route and the right time — then record it.",
        nursing:
          "Right patient (two identifiers, checked against the wristband), right drug, right dose, right route, right time, right documentation, and the patient's right to refuse. Check allergies every administration, not just on admission. Never administer a medication someone else has drawn up and never leave medication unattended at the bedside.",
        mbbs:
          "Each 'right' maps to a documented error mode. Verbal orders are a known hazard and should be read back and transcribed immediately. Look-alike/sound-alike pairs (hydralazine and hydroxyzine; metformin and metronidazole) cause substitution errors, which is why tall-man lettering is used. Reconcile medications at every transition of care — admission, transfer and discharge are the points where omissions and duplications are introduced.",
      },
      function: {
        school: "Makes sure medicines help rather than harm.",
        nursing:
          "Prevents the specific, recurring error types that cause most medication harm.",
        mbbs:
          "Provides a systematic barrier at the last point before the drug reaches the patient.",
      },
      clinical: {
        school: "",
        nursing:
          "Never abbreviate 'units' to 'U' on an insulin prescription — it has been misread as a zero and caused ten-fold overdoses. Concentrated potassium chloride must never be given as a bolus: it causes fatal arrhythmia, and it is stocked and administered under separate controls for exactly that reason.",
        mbbs:
          "High-alert medications requiring independent double-check typically include insulin, heparin and other anticoagulants, concentrated electrolytes, opioids, and chemotherapy. Methotrexate for non-oncology indications is weekly, and inadvertent daily prescribing is a recognised fatal error — always confirm the frequency explicitly.",
      },
      mnemonic:
        "Rights: patient, drug, dose, route, time, documentation, and the right to refuse. Never 'U' for units. Never bolus concentrated potassium.",
    },
  ],
};

export const nursing: Subject = {
  id: "nursing",
  name: "Nursing",
  short: "Nursing",
  kind: "programme",
  color: "#1d8a7a",
  hasModel: false,
  tagline: "The nursing programme — assessment, safe care and the science behind it.",
  overview: {
    school:
      "Nursing is the hands-on care of patients: monitoring how they are, giving treatments safely, preventing infection, and noticing early when someone is getting worse.",
    nursing:
      "Your programme. This area holds the practice material — observation and escalation, infection prevention, medication safety — while the underpinning science lives in its own subjects, written at nursing depth.",
    mbbs:
      "Worth reading alongside your own course. Nursing observation is the surveillance system that detects deterioration before you are called, and knowing what triggers an escalation makes you easier to escalate to.",
  },
  topics: [fundamentals, medicationAdministration],
  pathway: [
    {
      subject: "anatomy",
      topics: ["cardiovascular", "respiratory", "urinary"],
      note: "The systems behind the observations you record and act on.",
    },
    {
      subject: "biochemistry",
      topics: ["carbohydrate-metabolism", "vitamins"],
      note: "Glucose, lactate and nutritional deficiency — the results you chase most often.",
    },
    {
      subject: "biotechnology",
      topics: ["applications"],
      note: "Vaccines and biologic medicines, and the precautions each demands.",
    },
  ],
};
