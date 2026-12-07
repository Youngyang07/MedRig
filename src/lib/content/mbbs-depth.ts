import type {DetailedChapter} from "@/lib/content/detailed-chapters";
export const MBBS_DEPTH_CHAPTERS:DetailedChapter[]=[
  {
    "subject": "mbbs",
    "topic": "medical-foundations",
    "id": "mbbs-depth-1",
    "name": "Cardiac cycle and pressure–volume relationships",
    "objective": "Explain valve timing, stroke volume and the pressure–volume relationship.",
    "foundations": "The two ventricles eject into separate vascular circuits. Ventricular filling occurs when atrial pressure exceeds ventricular pressure and atrioventricular valves are open. Isovolumetric contraction begins after those valves close; the ventricular volume remains approximately constant as pressure rises. Ejection starts when ventricular pressure exceeds pressure in the corresponding great artery. Isovolumetric relaxation follows semilunar valve closure until atrial pressure again exceeds ventricular pressure.",
    "mechanism": "A left ventricular pressure–volume loop plots chamber pressure against volume. Its horizontal width represents stroke volume, not ejection fraction. Preload concerns ventricular filling and myocardial stretch; afterload concerns the load opposing shortening; contractile state describes intrinsic force generation under specified conditions. In a teaching model EDV 120 mL and ESV 50 mL yield stroke volume 70 mL and EF 58.3%. At 75 beats/min this produces 5.25 L/min. These quantities are related but cannot independently identify a clinical syndrome.",
    "application": "Compare two synthetic hearts: EDV 120/ESV 60 mL versus EDV 80/ESV 40 mL. Both eject 50% of their filled volume, but the first ejects 60 mL and the second 40 mL. Explain why equal EF does not prove equal flow.",
    "labels": [
      "Filling",
      "Isovolumetric contraction",
      "Ejection",
      "Isovolumetric relaxation"
    ],
    "question": "Which valves are open during isovolumetric ventricular contraction?",
    "options": [
      "Neither the atrioventricular nor semilunar valves",
      "Only the aortic valve",
      "Both sets",
      "Only the mitral valve"
    ],
    "answer": 0,
    "answerExplanation": "Ventricular pressure rises while the valves are closed, so volume is approximately constant.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §19.3 Cardiac Cycle",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "medical-foundations",
    "id": "mbbs-depth-2",
    "name": "Alveolar diffusion and ventilation–perfusion relationships",
    "objective": "Relate alveolar anatomy and partial-pressure gradients to gas exchange.",
    "foundations": "The respiratory zone includes alveoli lined mainly by thin type I epithelial cells; type II cells produce surfactant and participate in epithelial maintenance. The alveolar-capillary barrier separates gas from blood across epithelial, extracellular and endothelial layers. Surfactant reduces surface tension, influencing stability and mechanical behavior. Ventilation brings gas to alveoli, while perfusion supplies blood to adjacent capillaries.",
    "mechanism": "A simplified diffusion relationship is transfer proportional to surface area and partial-pressure difference, and inversely proportional to barrier thickness. Ventilation–perfusion mismatch occurs when ventilation and blood flow are distributed unequally. A perfused unit with no ventilation behaves as a shunt; a ventilated unit with no perfusion contributes alveolar dead space. Oxygen saturation expresses the fraction of hemoglobin binding sites occupied, not total oxygen content. Carbon dioxide exchange and oxygenation also depend on ventilation, metabolism and circulation.",
    "application": "Compare two fictional alveolar units with equal pressure gradient but one has twice the barrier thickness. Holding other model factors constant, its transfer is half as large. Real lungs are heterogeneous and the model cannot predict a patient's oxygenation.",
    "labels": [
      "Alveolar gas",
      "Epithelial barrier",
      "Capillary blood",
      "Gas transport"
    ],
    "question": "In the simplified diffusion model, doubling barrier thickness changes transfer how?",
    "options": [
      "It doubles",
      "It halves",
      "It becomes independent of pressure",
      "It is always zero"
    ],
    "answer": 1,
    "answerExplanation": "Transfer is inversely proportional to thickness under the stated assumptions.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §22.4 Gas Exchange",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange",
    "activity": "/subjects/anatomy#entry-alveolar-barrier",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-depth-3",
    "name": "Cardiovascular and respiratory disease mechanisms",
    "objective": "Explain cardiovascular and pulmonary mechanisms of tissue injury.",
    "foundations": "Ischemic injury develops when tissue perfusion is insufficient for metabolic demand. In myocardium, insufficient oxygen and substrate delivery can impair ATP-dependent function and cause cell injury. Lung injury may disturb epithelial or endothelial integrity, altering gas exchange. Congestion, inflammation and edema are distinct but interacting pathological processes. Chronic changes in cardiac chamber geometry and wall properties may affect filling or ejection.",
    "mechanism": "Elevated pulmonary vascular pressure can favor movement of fluid into lung interstitium and alveoli. Increased barrier permeability can also produce edema through a different mechanism. Both can impair gas exchange, but the initiating process is not the same. Ventricular dysfunction can alter renal perfusion and neurohormonal regulation, affecting circulating volume. A structural abnormality alone does not establish the magnitude of functional impairment.",
    "application": "In a fictional pair of lung images, one pattern accompanies elevated vascular pressure and another follows barrier injury. Compare the mechanisms; neither image alone establishes cause or clinical diagnosis.",
    "labels": [
      "Myocardial injury",
      "Vascular pressure",
      "Lung barrier",
      "Gas exchange"
    ],
    "question": "Can pulmonary edema arise from increased vascular permeability?",
    "options": [
      "No, only elevated cardiac pressure",
      "Only with normal lungs",
      "Yes",
      "Only when blood flow stops"
    ],
    "answer": 2,
    "answerExplanation": "Hydrostatic and permeability-related mechanisms can both produce edema.",
    "sourceLabel": "MSD Manual Professional, Overview of Heart Failure; public page checked 8 Dec 2026",
    "reference": "https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/overview-of-heart-failure",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y2-m2",
    "id": "mbbs-depth-4",
    "name": "Acid–base pathology: bicarbonate and carbon dioxide",
    "objective": "Distinguish primary metabolic and respiratory disturbances using a simplified buffer model.",
    "foundations": "The bicarbonate–carbon dioxide system links extracellular acid–base balance with respiratory carbon dioxide removal and renal bicarbonate and acid handling. Acidemia and alkalemia describe measured pH, while acidosis and alkalosis describe processes that tend to change pH. Opposing processes may coexist. Metabolic disturbances primarily alter bicarbonate or the metabolic acid burden; respiratory disturbances primarily alter carbon dioxide tension.",
    "mechanism": "At 37 °C, a simplified Henderson–Hasselbalch relationship is pH = 6.1 + log10([HCO3−]/(0.03 × PaCO2)), with bicarbonate in mmol/L and PaCO2 in mm Hg. Ventilation changes carbon dioxide elimination; kidneys regulate bicarbonate and net acid excretion over longer periods. Compensation reduces the pH disturbance but does not identify or correct the initiating pathology. Mixed disturbances require additional evidence and time-course interpretation.",
    "application": "For synthetic bicarbonate 24 and PaCO2 40, the calculated pH is about 7.40. Reduce bicarbonate to 12 at unchanged PaCO2: pH becomes about 7.10. If PaCO2 also falls to 25, calculated pH rises to about 7.30. These are independent teaching inputs, not clinical targets.",
    "labels": [
      "Bicarbonate",
      "Carbon dioxide",
      "Buffer ratio",
      "Calculated pH"
    ],
    "question": "At fixed bicarbonate, decreasing PaCO2 changes calculated pH how?",
    "options": [
      "It decreases",
      "It stays identical",
      "It becomes zero",
      "It increases"
    ],
    "answer": 3,
    "answerExplanation": "Lower carbon dioxide increases the bicarbonate-to-dissolved-CO2 ratio.",
    "sourceLabel": "MSD Manual Professional, Acid-Base Regulation and Metabolic Acidosis; public pages checked 8 Dec 2026",
    "reference": "https://www.msdmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation",
    "activity": "/subjects/anatomy#entry-renal-filtration",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m2",
    "id": "mbbs-depth-5",
    "name": "Renal and endocrine presentations",
    "objective": "Connect renal and endocrine presentations to altered transport and feedback.",
    "foundations": "Renal presentations may involve changes in urine output, fluid distribution, electrolyte handling or biochemical markers. Reduced filtration can arise from perfusion changes, intrinsic renal injury or obstruction. Endocrine presentations may involve altered hormone secretion, receptor responses or regulatory feedback. Similar symptoms, such as fatigue or thirst, can arise from several processes rather than one gland or organ.",
    "mechanism": "The kidney filters plasma water and small solutes and modifies filtrate through selective transport. Hormonal systems influence water and sodium balance; impaired renal function can alter metabolic and endocrine regulation. The relation between a measured concentration and a physiological process depends on production, distribution, clearance and timing. For example, creatinine may lag an acute filtration change, and urine output reflects more than filtration alone.",
    "application": "A fictional case has altered urine output and an uncertain history of fluid losses. Separate perfusion, renal structural and hormonal mechanism hypotheses. Identify observations and time-course data that would discriminate the alternatives; this is not an individual diagnosis.",
    "labels": [
      "Perfusion",
      "Filtration and transport",
      "Hormonal feedback",
      "Observed findings"
    ],
    "question": "Does unchanged urine output alone exclude kidney dysfunction?",
    "options": [
      "No",
      "Yes, always",
      "Yes, when thirst is absent",
      "Urine output directly equals GFR"
    ],
    "answer": 0,
    "answerExplanation": "Urine output depends on tubular handling as well as filtration.",
    "sourceLabel": "MSD Manual Professional, Acute Kidney Injury; public page checked 8 Dec 2026",
    "reference": "https://www.msdmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki",
    "activity": "/subjects/anatomy#entry-renal-filtration",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y3-m6",
    "id": "mbbs-depth-6",
    "name": "Test selection and uncertainty",
    "objective": "Select investigations according to a defined question and explain uncertain results.",
    "foundations": "Investigations should address a clinical question: identifying a structural abnormality, measuring a physiological variable, evaluating a biochemical process or discriminating explanations. Sensitivity and specificity are conditional test characteristics; predictive values also depend on the population and prior probability. A test result is evidence, not a complete diagnosis. Measurement limitations and the consequences of subsequent actions matter.",
    "mechanism": "A two-by-two table separates true positives, false positives, false negatives and true negatives relative to a reference definition. The positive likelihood ratio is sensitivity divided by one minus specificity when the denominator is nonzero. A result may change the relative plausibility of hypotheses but cannot eliminate uncertainty about test quality, spectrum effects or applicability. Tests measuring correlated processes are not necessarily independent pieces of evidence.",
    "application": "In a synthetic population of 1,000 with 10% prevalence, a test with 90% sensitivity and 90% specificity yields 90 true positives and 90 false positives. PPV is 50%. Explain why the same test can give different predictive values in different settings.",
    "labels": [
      "Clinical question",
      "Prior probability",
      "Test performance",
      "Reassessment"
    ],
    "question": "What is the synthetic PPV with 90 true and 90 false positives?",
    "options": [
      "90%",
      "50%",
      "10%",
      "100%"
    ],
    "answer": 1,
    "answerExplanation": "PPV = 90/(90+90) = 0.5.",
    "sourceLabel": "CDC Field Epidemiology Manual, Analyzing and Interpreting Data and Designing Analytic Studies (2024–2025 public chapters)",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html",
    "activity": "/simulations/microbiology/diagnostic-values",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-medicine",
    "id": "mbbs-depth-7",
    "name": "Nephrology and endocrinology",
    "objective": "Explain cardiorenal and endocrine interactions in integrated internal medicine.",
    "foundations": "Cardiac and renal systems interact through blood flow, venous pressure and regulation of fluid and electrolytes. Endocrine signals influence vascular tone, metabolism and renal transport. Reduced cardiac output or elevated venous pressure can affect kidney function; renal dysfunction may in turn change extracellular volume and circulatory load. A normal single marker cannot establish normal function across the coupled system.",
    "mechanism": "Reduced effective arterial perfusion can activate neurohormonal pathways. Increased renal sodium and water retention may affect venous pressures and congestion. Changes in renal clearance affect interpretation of circulating concentrations. Endocrine disturbance can alter energy metabolism, fluid handling or cardiac workload. These relationships are context-dependent; compensatory responses may be useful initially yet become maladaptive. Inference requires time course and independent measurements.",
    "application": "In a fictional diagram, reduced ventricular output coexists with increasing venous pressure and altered renal markers. Draw alternative causal paths linking the observations. Do not infer which pathway dominates or choose a treatment without further data.",
    "labels": [
      "Cardiac output",
      "Renal perfusion and congestion",
      "Volume regulation",
      "System interaction"
    ],
    "question": "Can elevated venous pressure affect renal function even if arterial pressure is maintained?",
    "options": [
      "No",
      "Only if oxygen is absent",
      "Yes",
      "Only if the heart stops"
    ],
    "answer": 2,
    "answerExplanation": "Renal hemodynamics depend on arterial supply and venous outflow, among other factors.",
    "sourceLabel": "MSD Manual Professional, Overview of Heart Failure; public page checked 8 Dec 2026",
    "reference": "https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/overview-of-heart-failure",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "mbbs-y4-m6",
    "id": "mbbs-depth-8",
    "name": "Airway, breathing and circulation physiology",
    "objective": "Distinguish airway patency, ventilation, oxygenation and circulation as separate physiological functions.",
    "foundations": "Airway patency permits movement of gas to and from the lungs. Ventilation refers to movement of gas, with alveolar ventilation excluding gas that does not participate in exchange. Oxygenation concerns transfer of oxygen into blood, while circulation distributes it to tissues. A change in any one function can affect the others but measurements are not interchangeable.",
    "mechanism": "At fixed carbon dioxide production, alveolar carbon dioxide tension varies approximately inversely with alveolar ventilation. Oxygen transfer depends on inspired gas, alveolar ventilation, perfusion and diffusion. Blood oxygen content also depends on hemoglobin, and oxygen delivery depends on cardiac output. Pulse oximetry does not directly measure carbon dioxide or blood flow. Actual acute care requires qualified assessment rather than decisions based on isolated model outputs.",
    "application": "For fictional minute ventilation 6 L/min, compare dead-space ventilation 2 L/min and 3 L/min. Alveolar ventilation is 4 and 3 L/min respectively. Explain why equal total ventilation need not imply equal gas exchange.",
    "labels": [
      "Airway",
      "Alveolar ventilation",
      "Oxygen content",
      "Circulation"
    ],
    "question": "Does normal pulse oximetry prove adequate ventilation?",
    "options": [
      "Yes, always",
      "Only if the patient is awake",
      "It measures carbon dioxide directly",
      "No"
    ],
    "answer": 3,
    "answerExplanation": "Saturation estimates oxygenation; it is not a direct measure of ventilation.",
    "sourceLabel": "Anatomy and Physiology 2e (2022), §22.4 Gas Exchange",
    "reference": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange",
    "activity": "/physiology",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "population-health",
    "id": "mbbs-depth-9",
    "name": "Study designs",
    "objective": "Choose study designs appropriate for frequency, association or causal questions.",
    "foundations": "Cross-sectional studies measure exposures or outcomes at a defined time or interval. Cohort designs compare outcome occurrence among groups defined by exposure or other characteristics. Case-control designs select participants according to outcome status and compare exposure characteristics. Randomized trials assign interventions by chance under a protocol. Each design has distinct denominators, temporal information and possible sources of bias.",
    "mechanism": "A cohort with valid follow-up can estimate risks and compare them by a risk ratio. A conventional case-control study uses an odds ratio because the sample is selected by outcome and does not directly provide population risks. Randomization supports balance of confounders on average, but loss to follow-up, measurement and analysis can still distort results. An observational association is not necessarily causal.",
    "application": "A fictional cohort has 20 events among 100 exposed and 10 among 100 unexposed. Risks are 20% and 10%, with risk ratio 2. A case-control sample with 20 exposed cases and 10 exposed controls would require other cell counts and a different interpretation.",
    "labels": [
      "Research question",
      "Sampling design",
      "Measure of association",
      "Bias and inference"
    ],
    "question": "Which design generally does not directly provide population incidence risks from its outcome-selected sample?",
    "options": [
      "Case-control study",
      "Prospective cohort",
      "Randomized trial with complete follow-up",
      "Population follow-up study"
    ],
    "answer": 0,
    "answerExplanation": "Case-control sampling fixes case/control selection; an odds ratio is generally used.",
    "sourceLabel": "CDC Field Epidemiology Manual, Analyzing and Interpreting Data and Designing Analytic Studies (2024–2025 public chapters)",
    "reference": "https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html",
    "activity": "/simulations/mbbs/risk-comparison",
    "diagramKind": "comparison"
  },
  {
    "subject": "mbbs",
    "topic": "clinical-transition",
    "id": "mbbs-depth-10",
    "name": "Documentation and reconciliation concepts",
    "objective": "Reconcile fictional medication information and preserve traceable documentation.",
    "foundations": "Medication information may differ between a person's account, prior records and a receiving team's list. Reconciliation seeks a reliable description of current use, identifies differences and obtains authorized clarification. A discrepancy is not necessarily an error: a change may have been intended but inadequately communicated. The source, time and uncertainty of information should be documented.",
    "mechanism": "Transitions are vulnerable because information passes between people, settings and systems. Structured comparison helps identify omissions, duplications and contradictory instructions. Clarification should distinguish verified changes from unresolved discrepancies and assign responsibility for review. A learner must not independently change medication on the basis of this exercise. Patient engagement, accessible explanation and closed-loop communication help reduce information loss.",
    "application": "A fictional previous record lists medicine A and medicine B. The receiving record lists A and C. Identify B and C as discrepancies requiring clarification; do not conclude which should be continued or stopped. Document the unresolved items and seek authorized review.",
    "labels": [
      "Information sources",
      "Comparison",
      "Clarification",
      "Documented handover"
    ],
    "question": "What does an unexplained omission in a receiving record establish?",
    "options": [
      "Proof of intentional discontinuation",
      "A discrepancy requiring verification",
      "Proof the old list is correct",
      "Authority to restart medication"
    ],
    "answer": 1,
    "answerExplanation": "An omission alone does not establish intent or the correct medication plan.",
    "sourceLabel": "WHO Medication Without Harm: Policy Brief (2024) and Medication Safety in Transitions of Care (2019)",
    "reference": "https://www.who.int/publications/i/item/9789240062764",
    "activity": "/cases",
    "diagramKind": "comparison"
  }
];
export const MBBS_EXPANDED_SECTIONS:Record<string,{sections:[string,string][];refs:string[]}>={
  "mbbs-y1-sub-13": {
    "sections": [
      [
        "Pressure, flow and vascular resistance",
        "Flow through a vascular segment depends on the pressure difference across it and its effective resistance. For a rigid cylindrical tube with steady laminar flow of a Newtonian fluid, resistance is proportional to length and viscosity and inversely proportional to radius to the fourth power. Real blood vessels are compliant, branching and actively regulated, so the equation is a useful idealization rather than a direct prediction of tissue flow."
      ],
      [
        "Electrical and mechanical coupling",
        "Pacemaker and conducting tissue coordinate atrial and ventricular activation. The atrioventricular node delays conduction, allowing time for ventricular filling. Calcium-dependent excitation–contraction coupling produces force in cardiomyocytes. Electrical depolarization, valve movement and pressure generation are related but not simultaneous measures of the same quantity."
      ],
      [
        "Pulmonary circuit and tissue exchange",
        "Pulmonary and systemic circulations carry equal average flow at steady state, but operate under different pressure conditions. Oxygen enters blood at ventilated alveoli and is carried mainly by hemoglobin. Tissue extraction depends on local perfusion and metabolic need. A reduced arterial oxygen content can therefore compromise delivery even when saturation is unchanged."
      ],
      [
        "Worked problem",
        "At HR 80 and stroke volume 65 mL, output is 5.2 L/min. With arterial content 18 mL/dL, delivery is 52 dL/min × 18 = 936 mL O2/min. If content falls to 12 at fixed flow, delivery falls to 624 mL/min. These are synthetic calculations, not diagnostic ranges."
      ]
    ],
    "refs": [
      "Anatomy and Physiology 2e, §§19.3–19.4, 22.4; foundational physiology."
    ]
  },
  "mbbs-y1-sub-14": {
    "sections": [
      [
        "Filtration barrier",
        "Glomerular capillary endothelium, basement membrane and podocyte processes contribute to selective filtration. The filtrate contains water and many small solutes; most circulating cells and large proteins remain in blood. Filtration depends on hydraulic pressure differences and protein-associated osmotic forces, as well as barrier filtration properties."
      ],
      [
        "Segmental transport",
        "The proximal tubule reclaims substantial fractions of sodium, water and bicarbonate. The descending and ascending loop segments have different permeabilities and transport behavior. The medullary gradient supports regulated water reabsorption downstream. Distal nephron transport is controlled by local and hormonal signals; the collecting duct responds to vasopressin, altering water permeability."
      ],
      [
        "Clearance and interpretation",
        "Renal clearance of a solute is urine concentration × urine flow divided by plasma concentration when units are consistent. Clearance is not identical to GFR for every solute: reabsorption and secretion alter it. Creatinine-based estimates have limitations when concentration is changing rapidly or generation differs."
      ],
      [
        "Worked problem",
        "For a synthetic marker with urine concentration 40 units/mL, urine flow 2 mL/min and plasma concentration 1 unit/mL, clearance is 80 mL/min. If the marker undergoes tubular secretion, clearance can exceed filtration. This model does not determine a patient's renal function."
      ]
    ],
    "refs": [
      "Anatomy and Physiology 2e, §25.5 and chapter review; MSD Manual, Acute Kidney Injury."
    ]
  },
  "mbbs-y2-m2-sub2": {
    "sections": [
      [
        "Functional versus structural changes",
        "A reduction in filtration may initially reflect altered renal hemodynamics rather than irreversible tissue damage. Sustained ischemia or toxic injury can damage tubular epithelial cells, changing transport and tubular flow. Glomerular, interstitial and vascular pathology can produce distinct patterns, but mixed mechanisms are common."
      ],
      [
        "Creatinine kinetics",
        "Serum creatinine concentration is determined by generation, volume of distribution and elimination. Following abrupt loss of filtration it may rise gradually, so a steady-state estimate can misrepresent an evolving condition. Baseline variation, muscle mass and other factors influence the measured concentration."
      ],
      [
        "Renal and gastrointestinal interaction",
        "Gastrointestinal losses may change extracellular fluid volume, electrolyte balance and acid–base status. Reduced effective perfusion can affect renal filtration. Obstruction adds a separate pressure-related mechanism. These possibilities require clinical context, not a single laboratory value."
      ],
      [
        "Interpretation exercise",
        "A fictional subject has a rising creatinine over successive samples. List three mechanism groups—hemodynamic, intrinsic and obstructive—and explain what evidence would help separate them. Do not treat the trend as proof of a specific mechanism."
      ]
    ],
    "refs": [
      "MSD Manual Professional, Acute Kidney Injury (public overview checked 8 Dec 2026)."
    ]
  },
  "mbbs-y4-m1-sub1": {
    "sections": [
      [
        "Hemodynamic phenotype",
        "Heart failure is a syndrome rather than an isolated ejection fraction measurement. Altered ventricular relaxation or stiffness may raise filling pressure even when the proportion ejected is preserved. Reduced contraction can increase residual volume and alter output. Right and left ventricular abnormalities interact through the circulation and septal mechanics."
      ],
      [
        "Congestion and organ crosstalk",
        "High venous and capillary pressures influence fluid exchange. Lung congestion can affect respiratory mechanics and gas transfer; systemic venous congestion can affect abdominal organs and renal hemodynamics. Reduced effective perfusion may stimulate neurohormonal responses that change vascular tone and renal salt handling."
      ],
      [
        "Quantitative interpretation",
        "Stroke volume = EDV − ESV. EF = SV/EDV. Cardiac output = HR × SV. These equations demonstrate why a preserved fraction does not prove normal absolute output. Blood pressure is related to resistance and flow, and cannot independently establish regional perfusion."
      ],
      [
        "Comparative case",
        "Synthetic ventricle A has EDV 150 mL and ESV 90 mL; B has EDV 90 mL and ESV 30 mL. Both eject 60 mL, but EF is 40% versus 66.7%. Neither value alone establishes whether a person has heart failure. Symptoms, filling pressures, structural findings and context are important."
      ]
    ],
    "refs": [
      "MSD Manual Professional, Overview of Heart Failure (public overview checked 8 Dec 2026)."
    ]
  },
  "mbbs-y5-m1-sub3": {
    "sections": [
      [
        "Denominators and conditional probabilities",
        "Sensitivity is TP/(TP+FN); specificity is TN/(TN+FP). Positive predictive value reverses the conditioning to TP/(TP+FP). Negative predictive value is TN/(TN+FN). A population with few true cases can generate many false positives relative to true positives, despite a relatively small false-positive rate."
      ],
      [
        "Test validity and applicability",
        "The reference definition, thresholds, sample quality and spectrum of disease influence observed accuracy. Verification bias may arise when confirmation is more likely for positive than negative tests. Test estimates from selected referral populations may not apply directly to screening populations."
      ],
      [
        "Worked cohort",
        "For 2,000 people, prevalence 5%, sensitivity 80%, specificity 95%: 80 TP, 20 FN, 95 FP and 1,805 TN. PPV = 80/175 = 45.7%; NPV = 1,805/1,825 = 98.9%. Expected counts are model quantities; actual cohorts vary."
      ],
      [
        "Decision relevance",
        "A test's value depends on what follows the result, not just accuracy. False reassurance, unnecessary investigation, access and the availability of effective care may affect outcomes. Individual decisions require the relevant clinical context and current evidence."
      ]
    ],
    "refs": [
      "CDC Field Epidemiology Manual, Conducting a Field Investigation and Analyzing and Interpreting Data."
    ]
  },
  "mbbs-y6-m3-sub2": {
    "sections": [
      [
        "Oxygen tension, saturation and content",
        "Partial pressure represents dissolved gas behavior; saturation describes the fraction of occupied hemoglobin binding sites. Oxygen content incorporates hemoglobin-bound and dissolved oxygen. At equal saturation, two blood samples with different hemoglobin concentrations can have substantially different oxygen content."
      ],
      [
        "Global delivery and extraction",
        "Global delivery = cardiac output × arterial oxygen content with volume-unit conversion. Oxygen consumption equals flow multiplied by the arteriovenous content difference in the steady-state Fick principle. Regional flow, cellular utilization and extraction determine the actual tissue situation; global delivery is not a direct measure of every tissue's adequacy."
      ],
      [
        "Combined mechanisms",
        "Ventilation failure can increase carbon dioxide; gas exchange abnormalities can lower oxygenation; circulatory failure can impair flow; anemia reduces oxygen-carrying capacity. These can coexist. Compensation may maintain one measurement while other variables change. A simulated number cannot determine the urgency or management of a real case."
      ],
      [
        "Worked comparison",
        "At Hb 15 g/dL, saturation 0.98 and PaO2 100 mm Hg, calculated content is about 20.0 mL/dL. At Hb 8 with the same saturation and PaO2 it is about 10.8 mL/dL. At 5 L/min flow, the respective calculated deliveries are about 1,000 and 540 mL/min."
      ]
    ],
    "refs": [
      "Anatomy and Physiology 2e, §22.4; oxygen transport and circulation foundations."
    ]
  },
  "mbbs-special-y4-m6-s3": {
    "sections": [
      [
        "Flow versus pressure",
        "Mean arterial pressure and flow are not equivalent. In a simplified circulation, pressure difference relates to flow and resistance. Increased resistance may maintain pressure despite decreased flow. Local microvascular regulation, venous pressure and vascular compliance further limit this approximation."
      ],
      [
        "Four mechanisms and overlap",
        "Reduced effective circulating volume can impair venous return, while pump impairment can reduce forward flow. Mechanical obstruction may interfere with filling or ejection. Distributive processes alter vascular tone and regional distribution; total output may vary. Multiple processes can occur simultaneously."
      ],
      [
        "Oxygen transport and metabolism",
        "Oxygen delivery depends on flow and arterial content, whereas consumption also depends on extraction. Global measurements cannot quantify every tissue's perfusion. Lactate is influenced by production and clearance and should not be interpreted as a unique measure of one shock mechanism."
      ],
      [
        "Worked model",
        "A synthetic flow of 4 L/min and content 16 mL/dL yield 640 mL/min delivery. At flow 4 and content 10, delivery is 400 mL/min. At flow 2.5 and content 16, delivery is also 400 mL/min. Different mechanisms can generate identical global quantities. No clinical thresholds or treatment targets are implied."
      ]
    ],
    "refs": [
      "MSD Manual Professional: Shock; OpenStax Anatomy and Physiology 2e, cardiovascular and respiratory chapters. Public overview checks, independent review pending."
    ]
  },
  "mbbs-special-y4-m5-s2": {
    "sections": [
      [
        "Mechanical transmission",
        "The tympanic membrane moves in response to pressure variations. The ossicular chain transmits vibration toward the oval window. The middle-ear system helps match acoustic impedance between air and cochlear fluid, allowing more effective energy transfer."
      ],
      [
        "Cochlear mechanics",
        "Pressure waves travel within cochlear fluid and displace the basilar membrane. Mechanical properties vary along its length, contributing to frequency-dependent responses: higher frequencies are represented toward the base and lower frequencies toward the apex."
      ],
      [
        "Hair-cell signaling",
        "Displacement of hair-cell stereocilia changes mechanosensitive channel activity. Changes in membrane potential affect signaling at synapses with auditory nerve fibers. Outer hair cells contribute to mechanical amplification and tuning; inner hair cells provide most afferent auditory signaling."
      ],
      [
        "Interpretation exercise",
        "If a fictional model preserves cochlear response but weakens sound transmission through the middle ear, identify a conductive mechanism. If transmission is intact but neural encoding is altered, identify a sensory or neural mechanism. Actual hearing assessment requires appropriate examination and audiometry."
      ]
    ],
    "refs": [
      "OpenStax Anatomy and Physiology 2e, chapter 14 review and sensory physiology. Foundational teaching notes; independent review pending."
    ]
  }
};
