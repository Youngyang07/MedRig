import type {SubjectId,TopicId} from "@/lib/content-types";
export interface CurriculumModule {title:string;topicIds:TopicId[];subtopics:string[];related?:{name:string;href:string}[]}
export interface CurriculumYear {year:number;modules:CurriculumModule[];outcome:string;practical:string;assessment:string}
export const CURRICULUM_DESIGN:Record<SubjectId,CurriculumYear[]>={
  "mbbs": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Human structure and development",
          "topicIds": [
            "mbbs-y1-m1"
          ],
          "subtopics": [
            "Anatomical terminology",
            "Embryonic development and congenital anomalies",
            "Upper and lower limb",
            "Thorax, abdomen and pelvis",
            "Head and neck",
            "Histology and tissue organization"
          ],
          "related": [
            {
              "name": "Regional anatomy and histology",
              "href": "/subjects/anatomy#year-1"
            },
            {
              "name": "Histology",
              "href": "/histology"
            }
          ]
        },
        {
          "title": "Cell and molecular medicine",
          "topicIds": [
            "mbbs-y1-m2"
          ],
          "subtopics": [
            "Cell membranes and organelles",
            "DNA replication and repair",
            "Gene expression",
            "Cell cycle and signaling",
            "Mendelian and multifactorial inheritance"
          ],
          "related": [
            {
              "name": "Molecular genetics",
              "href": "/subjects/genetics#year-1"
            }
          ]
        },
        {
          "title": "Physiology and homeostasis",
          "topicIds": [
            "medical-foundations"
          ],
          "subtopics": [
            "Blood and muscle",
            "Cardiovascular and respiratory physiology",
            "Renal fluid regulation",
            "Digestion and endocrine feedback",
            "Neurophysiology"
          ],
          "related": [
            {
              "name": "Organ physiology",
              "href": "/physiology"
            },
            {
              "name": "Organ systems",
              "href": "/subjects/anatomy#year-2"
            }
          ]
        },
        {
          "title": "Medical biochemistry and nutrition",
          "topicIds": [
            "mbbs-y1-m4"
          ],
          "subtopics": [
            "Biomolecule structure",
            "Enzyme kinetics",
            "Carbohydrate and lipid metabolism",
            "Amino acids and nucleotides",
            "Vitamins and nutritional assessment"
          ],
          "related": [
            {
              "name": "Biochemical foundations",
              "href": "/subjects/biochemistry#year-1"
            },
            {
              "name": "Metabolism",
              "href": "/subjects/biochemistry#year-2"
            }
          ]
        },
        {
          "title": "Behavioral science and professionalism",
          "topicIds": [
            "mbbs-y1-m5"
          ],
          "subtopics": [
            "Human development",
            "Social determinants of health",
            "Ethics, consent and confidentiality",
            "Communication and cultural safety",
            "Bhutan healthcare context"
          ]
        },
        {
          "title": "Scientific methods and early clinical foundations",
          "topicIds": [
            "mbbs-y1-m6"
          ],
          "subtopics": [
            "Medical terminology",
            "Observation versus inference",
            "Basic measurement and uncertainty",
            "Literature searching and study design",
            "Infection prevention and patient safety"
          ]
        }
      ],
      "outcome": "Label structures, explain homeostatic feedback and interpret a fictional physiology dataset.",
      "practical": "3D atlas identification, histology comparison, pathway maps and physiological models.",
      "assessment": "Foundational science examination, annotated structure-function portfolio and supervised introductory skills (separate from MedRig)."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "General pathology",
          "topicIds": [
            "clinical-pathology"
          ],
          "subtopics": [
            "Cell injury and death",
            "Inflammation and repair",
            "Hemodynamic disorders",
            "Immune-mediated disease",
            "Neoplasia and molecular pathology"
          ]
        },
        {
          "title": "Systemic pathology",
          "topicIds": [
            "mbbs-y2-m2"
          ],
          "subtopics": [
            "Cardiovascular and respiratory disease mechanisms",
            "Renal and gastrointestinal pathology",
            "Hepatic and endocrine disorders",
            "Neurological and musculoskeletal pathology",
            "Reproductive and hematologic pathology"
          ]
        },
        {
          "title": "Medical microbiology and immunology",
          "topicIds": [
            "mbbs-y2-m3"
          ],
          "subtopics": [
            "Microbial structure and diversity",
            "Host defense",
            "Pathogenesis and transmission concepts",
            "Diagnostic principles",
            "Infection prevention and antimicrobial resistance"
          ],
          "related": [
            {
              "name": "Microbial biology",
              "href": "/subjects/microbiology"
            },
            {
              "name": "Host defenses",
              "href": "/subjects/microbiology#year-3"
            }
          ]
        },
        {
          "title": "General pharmacology",
          "topicIds": [
            "pharmacology-basics"
          ],
          "subtopics": [
            "Receptors and signaling",
            "Absorption, distribution, metabolism and excretion",
            "Pharmacokinetic models",
            "Dose-response and adverse effects",
            "Drug interaction principles"
          ],
          "related": [
            {
              "name": "General pharmacology",
              "href": "/subjects/pharmacology#year-1"
            }
          ]
        },
        {
          "title": "System-based pharmacology",
          "topicIds": [
            "mbbs-y2-m5"
          ],
          "subtopics": [
            "Autonomic and cardiovascular drug mechanisms",
            "Respiratory and renal mechanisms",
            "Endocrine and neural mechanisms",
            "Antimicrobial and anticancer principles",
            "Drug safety"
          ],
          "related": [
            {
              "name": "System pharmacology",
              "href": "/subjects/pharmacology#year-2"
            },
            {
              "name": "System pharmacology and antimicrobials",
              "href": "/subjects/pharmacology#year-3"
            }
          ]
        },
        {
          "title": "Laboratory medicine and legal ethics",
          "topicIds": [
            "mbbs-y2-m6"
          ],
          "subtopics": [
            "Hematology and clinical chemistry",
            "Diagnostic test performance",
            "Histopathology interpretation",
            "Medical law and forensic principles",
            "Research integrity"
          ],
          "related": [
            {
              "name": "Clinical biochemistry",
              "href": "/subjects/biochemistry#year-4"
            },
            {
              "name": "Diagnostic microbiology",
              "href": "/subjects/microbiology#year-4"
            }
          ]
        }
      ],
      "outcome": "Relate a cellular or molecular disturbance to organ dysfunction and evaluate test or drug-mechanism evidence.",
      "practical": "Microscopy schematics, cell injury cases, diagnostic probability and normalized pharmacology labs.",
      "assessment": "Mechanism-based written examination, integrated case and laboratory interpretation portfolio."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Clinical methods",
          "topicIds": [
            "clinical-foundations"
          ],
          "subtopics": [
            "History taking",
            "General and system examination concepts",
            "Clinical documentation",
            "Differential reasoning",
            "Diagnostic uncertainty and communication"
          ]
        },
        {
          "title": "Internal medicine foundations",
          "topicIds": [
            "mbbs-y3-m2"
          ],
          "subtopics": [
            "Cardiovascular and respiratory presentations",
            "Gastrointestinal and hepatic presentations",
            "Renal and endocrine presentations",
            "Hematologic and infectious presentations",
            "Neurological presentations"
          ]
        },
        {
          "title": "General surgery foundations",
          "topicIds": [
            "mbbs-y3-m3"
          ],
          "subtopics": [
            "Surgical anatomy",
            "Inflammation and healing",
            "Perioperative assessment concepts",
            "Surgical infection and safety",
            "Fluid and pain physiology"
          ]
        },
        {
          "title": "Pediatrics and development",
          "topicIds": [
            "mbbs-y3-m4"
          ],
          "subtopics": [
            "Growth and development",
            "Pediatric assessment concepts",
            "Nutrition and prevention",
            "Common childhood illness mechanisms",
            "Safeguarding"
          ]
        },
        {
          "title": "Obstetrics and gynecology foundations",
          "topicIds": [
            "mbbs-y3-m5"
          ],
          "subtopics": [
            "Reproductive physiology",
            "Pregnancy adaptation",
            "Antenatal care concepts",
            "Labor and postpartum physiology",
            "Gynecological disease mechanisms"
          ]
        },
        {
          "title": "Clinical investigations and ethics",
          "topicIds": [
            "mbbs-y3-m6"
          ],
          "subtopics": [
            "ECG and imaging principles",
            "Laboratory patterns",
            "Test selection and uncertainty",
            "Consent and shared decision-making",
            "Interprofessional teamwork"
          ]
        }
      ],
      "outcome": "Formulate and justify a differential explanation for a fictional presentation using history and investigation principles.",
      "practical": "Fictional clinical cases, physiology readouts, anatomy models and structured handover exercises.",
      "assessment": "Case-based exam and simulated station preparation; clinical examination must be assessed by qualified supervisors."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Integrated internal medicine",
          "topicIds": [
            "clinical-medicine"
          ],
          "subtopics": [
            "Cardiology and pulmonology",
            "Nephrology and endocrinology",
            "Gastroenterology and hepatology",
            "Hematology and oncology",
            "Rheumatology and infectious disease"
          ]
        },
        {
          "title": "Surgery and orthopedics",
          "topicIds": [
            "mbbs-y4-m2"
          ],
          "subtopics": [
            "Abdominal and thoracic conditions",
            "Trauma and fracture principles",
            "Surgical oncology",
            "Wound healing and complications",
            "Perioperative patient safety"
          ]
        },
        {
          "title": "Women's and children's health",
          "topicIds": [
            "mbbs-y4-m3"
          ],
          "subtopics": [
            "Maternal complications and neonatal adaptation",
            "Pediatric respiratory and gastrointestinal disease",
            "Developmental disorders",
            "Gynecologic pathology",
            "Adolescent health"
          ]
        },
        {
          "title": "Neurosciences and mental health",
          "topicIds": [
            "mbbs-y4-m4"
          ],
          "subtopics": [
            "Neurological localization",
            "Stroke and seizure mechanisms",
            "Cognitive disorders",
            "Mood and psychotic disorders",
            "Psychosocial assessment"
          ]
        },
        {
          "title": "Special senses and specialty practice",
          "topicIds": [
            "mbbs-y4-m5"
          ],
          "subtopics": [
            "Ophthalmology",
            "Otolaryngology",
            "Dermatology",
            "Urology",
            "Rehabilitation and disability"
          ]
        },
        {
          "title": "Acute care and anesthesiology principles",
          "topicIds": [
            "mbbs-y4-m6"
          ],
          "subtopics": [
            "Recognition of deterioration",
            "Airway, breathing and circulation physiology",
            "Shock mechanisms",
            "Anesthesia principles",
            "Human factors and escalation"
          ]
        }
      ],
      "outcome": "Integrate mechanisms and clinical evidence across specialties while recognizing uncertainty and limits of competence.",
      "practical": "Multisystem fictional cases, 3D anatomy, histology and integrated physiological simulations.",
      "assessment": "Specialty case portfolio, image interpretation and supervised clinical performance assessments outside the platform."
    },
    {
      "year": 5,
      "modules": [
        {
          "title": "Population health and epidemiology",
          "topicIds": [
            "population-health"
          ],
          "subtopics": [
            "Incidence and prevalence",
            "Study designs",
            "Screening and prevention",
            "Outbreak epidemiology concepts",
            "Bias, confounding and causal inference"
          ]
        },
        {
          "title": "Biostatistics and evidence appraisal",
          "topicIds": [
            "mbbs-y5-m2"
          ],
          "subtopics": [
            "Risk measures",
            "Confidence intervals",
            "Diagnostic accuracy",
            "Systematic reviews",
            "Guideline quality and applicability"
          ]
        },
        {
          "title": "Community and family medicine",
          "topicIds": [
            "mbbs-y5-m3"
          ],
          "subtopics": [
            "Primary care",
            "Chronic disease prevention",
            "Maternal-child health",
            "Aging and disability",
            "Rural and remote health"
          ]
        },
        {
          "title": "Health systems and equity",
          "topicIds": [
            "mbbs-y5-m4"
          ],
          "subtopics": [
            "Bhutan healthcare organization and verified local policy",
            "Health economics",
            "Health promotion",
            "Environmental and occupational health",
            "Social and cultural determinants"
          ]
        },
        {
          "title": "Professional practice and public ethics",
          "topicIds": [
            "mbbs-y5-m5"
          ],
          "subtopics": [
            "Confidentiality",
            "Consent and capacity",
            "Safeguarding",
            "Resource stewardship",
            "Quality improvement and patient safety"
          ]
        },
        {
          "title": "Research and scholarly project",
          "topicIds": [
            "mbbs-y5-m6"
          ],
          "subtopics": [
            "Research question and protocol critique",
            "Ethics and consent",
            "Data management",
            "Statistical interpretation",
            "Scientific writing"
          ]
        }
      ],
      "outcome": "Evaluate a research claim, analyze synthetic population data and propose an evidence-informed prevention or quality project.",
      "practical": "Diagnostic probability, relative/absolute risk labs, fictional community datasets and evidence appraisal.",
      "assessment": "Critical appraisal, quantitative exam and mentor-reviewed research or quality-improvement proposal."
    },
    {
      "year": 6,
      "modules": [
        {
          "title": "Transition to supervised clinical practice",
          "topicIds": [
            "clinical-transition"
          ],
          "subtopics": [
            "Structured handover",
            "Documentation and reconciliation concepts",
            "Prioritization and escalation",
            "Team communication",
            "Recognizing limits of competence"
          ]
        },
        {
          "title": "Clinical medicine integration",
          "topicIds": [
            "mbbs-y6-m2"
          ],
          "subtopics": [
            "Multimorbidity",
            "Complex symptom reasoning",
            "Diagnostic uncertainty",
            "Prevention and follow-up concepts",
            "Continuity of care"
          ]
        },
        {
          "title": "Acute care integration",
          "topicIds": [
            "mbbs-y6-m3"
          ],
          "subtopics": [
            "Deterioration scenarios",
            "Shock and respiratory failure mechanisms",
            "Human factors",
            "Safe escalation",
            "Debriefing"
          ]
        },
        {
          "title": "Professional responsibilities",
          "topicIds": [
            "mbbs-y6-m4"
          ],
          "subtopics": [
            "Ethical dilemmas",
            "Patient rights",
            "Cultural humility",
            "Legal responsibilities",
            "Reflective practice"
          ]
        },
        {
          "title": "Interprofessional practice",
          "topicIds": [
            "mbbs-y6-m5"
          ],
          "subtopics": [
            "Nursing and pharmacy collaboration",
            "Rehabilitation",
            "Discharge planning concepts",
            "Community referral pathways",
            "Patient education"
          ]
        },
        {
          "title": "Capstone and readiness portfolio",
          "topicIds": [
            "mbbs-y6-m6"
          ],
          "subtopics": [
            "Integrated case presentation",
            "Evidence appraisal",
            "Scientific communication",
            "Reflection and self-assessment",
            "Supervised practice and logbook requirements"
          ]
        }
      ],
      "outcome": "Justify a safe fictional handover and integrated case analysis, and identify what requires supervised real-world assessment.",
      "practical": "Branching teaching cases, handover exercises, evidence portfolio and interprofessional simulation concepts.",
      "assessment": "Mentor-reviewed capstone and supervised workplace assessments; MedRig cannot deliver or certify an internship."
    }
  ],
  "nursing": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Foundational nursing",
          "topicIds": [
            "fundamentals-of-care"
          ],
          "subtopics": [
            "Nursing roles and professional values",
            "Person-centered assessment",
            "Vital signs and observation",
            "Hygiene, comfort and mobility",
            "Documentation and communication"
          ]
        },
        {
          "title": "Anatomy and physiology",
          "topicIds": [],
          "subtopics": [
            "Cells and tissues",
            "Cardiovascular and respiratory systems",
            "Renal and digestive systems",
            "Neurological and endocrine systems",
            "Reproductive anatomy"
          ],
          "related": [
            {
              "name": "Anatomy and physiology",
              "href": "/subjects/anatomy"
            }
          ]
        },
        {
          "title": "Biochemistry and nutrition",
          "topicIds": [],
          "subtopics": [
            "Nutrients and energy balance",
            "Fluid and electrolyte physiology",
            "Enzymes and metabolism",
            "Nutritional needs",
            "Biochemical measurement limitations"
          ],
          "related": [
            {
              "name": "Biochemistry and nutrition foundations",
              "href": "/subjects/biochemistry"
            }
          ]
        },
        {
          "title": "Microbiology and infection prevention",
          "topicIds": [],
          "subtopics": [
            "Microbial diversity",
            "Transmission concepts",
            "Host immunity",
            "Standard precautions",
            "Safe healthcare environments"
          ],
          "related": [
            {
              "name": "Microbiology",
              "href": "/subjects/microbiology"
            }
          ]
        },
        {
          "title": "Psychology and sociology",
          "topicIds": [],
          "subtopics": [
            "Human development",
            "Communication",
            "Stress and coping",
            "Cultural safety",
            "Health disparities"
          ]
        },
        {
          "title": "Professional and digital foundations",
          "topicIds": [],
          "subtopics": [
            "Ethics and confidentiality",
            "Consent",
            "Health records",
            "Evidence literacy",
            "Bhutan nursing context"
          ]
        }
      ],
      "outcome": "Explain basic assessment observations and demonstrate safe reasoning in fictional care scenarios.",
      "practical": "Anatomy atlas, oxygen capacity data lab, infection prevention scenarios and documentation practice.",
      "assessment": "Knowledge checks and fictional assessment portfolio; supervised fundamentals skills separately."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Adult health nursing",
          "topicIds": [
            "nursing-adult-health"
          ],
          "subtopics": [
            "Cardiovascular and respiratory illness mechanisms",
            "Renal and endocrine disorders",
            "Gastrointestinal and hepatic conditions",
            "Neurological and musculoskeletal conditions",
            "Chronic illness and aging"
          ]
        },
        {
          "title": "Pathophysiology",
          "topicIds": [],
          "subtopics": [
            "Cell injury and inflammation",
            "Infection and immunity",
            "Perfusion and fluid balance",
            "Pain and stress responses",
            "Tissue repair"
          ],
          "related": [
            {
              "name": "General pathology",
              "href": "/subjects/mbbs#topic-clinical-pathology"
            }
          ]
        },
        {
          "title": "Medication science and safety",
          "topicIds": [
            "medication-administration"
          ],
          "subtopics": [
            "Drug mechanisms and disposition",
            "Medication reconciliation",
            "Error prevention",
            "Adverse reactions",
            "Patient education and documentation"
          ],
          "related": [
            {
              "name": "Drug mechanisms",
              "href": "/subjects/pharmacology#year-1"
            }
          ]
        },
        {
          "title": "Perioperative and acute care",
          "topicIds": [],
          "subtopics": [
            "Perioperative principles",
            "Wound care concepts",
            "Deterioration and escalation",
            "Patient safety",
            "Rehabilitation"
          ]
        },
        {
          "title": "Mental health foundations",
          "topicIds": [],
          "subtopics": [
            "Mental health assessment concepts",
            "Therapeutic communication",
            "Common psychiatric conditions",
            "Stigma and recovery",
            "Safeguarding"
          ]
        },
        {
          "title": "Clinical reasoning and teamwork",
          "topicIds": [],
          "subtopics": [
            "Nursing process",
            "Care priorities",
            "Interprofessional communication",
            "Reflective practice",
            "Evidence-based care"
          ]
        }
      ],
      "outcome": "Analyze fictional adult care needs, distinguish observation from interpretation and identify medication discrepancies.",
      "practical": "Fluid assessment scenarios, normalized drug models and structured clinical reasoning exercises.",
      "assessment": "Adult-health case portfolio, medication-safety knowledge assessment and supervised clinical evaluation."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Maternal and newborn nursing",
          "topicIds": [
            "nursing-maternal-child"
          ],
          "subtopics": [
            "Reproductive physiology",
            "Antenatal concepts",
            "Maternal adaptations",
            "Labor and postpartum care concepts",
            "Newborn transition and feeding"
          ]
        },
        {
          "title": "Child and adolescent health",
          "topicIds": [],
          "subtopics": [
            "Developmental milestones",
            "Nutrition and immunization concepts",
            "Pediatric assessment",
            "Common childhood disease mechanisms",
            "Family-centered care"
          ]
        },
        {
          "title": "Mental health nursing",
          "topicIds": [],
          "subtopics": [
            "Mental health conditions",
            "Therapeutic relationships",
            "Trauma-informed principles",
            "Recovery support",
            "Crisis escalation concepts"
          ]
        },
        {
          "title": "Community and public health",
          "topicIds": [],
          "subtopics": [
            "Health promotion",
            "Communicable disease prevention",
            "Maternal-child services",
            "Social determinants",
            "Community assessment"
          ]
        },
        {
          "title": "Research and informatics",
          "topicIds": [],
          "subtopics": [
            "Study design",
            "Data quality",
            "Research ethics",
            "Health information systems",
            "Evidence appraisal"
          ]
        },
        {
          "title": "Specialty nursing foundations",
          "topicIds": [],
          "subtopics": [
            "Oncology and palliative care concepts",
            "Rehabilitation",
            "Disability-inclusive care",
            "Older adult care",
            "Interprofessional teams"
          ]
        }
      ],
      "outcome": "Compare developmental, maternal and mental-health needs in fictional person-centered care situations.",
      "practical": "Maternal-newborn diagrams, developmental scenarios and fictional family care assessments.",
      "assessment": "Case examination, care reasoning portfolio and supervised specialty practice."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Community health and professional communication",
          "topicIds": [
            "nursing-community"
          ],
          "subtopics": [
            "Population assessment",
            "Health education",
            "Rural and remote care",
            "Bhutan health-system context",
            "Health equity"
          ]
        },
        {
          "title": "Leadership and quality improvement",
          "topicIds": [],
          "subtopics": [
            "Teamwork and delegation principles",
            "Human factors",
            "Incident learning",
            "Quality indicators",
            "Change management"
          ]
        },
        {
          "title": "Advanced nursing integration",
          "topicIds": [],
          "subtopics": [
            "Multimorbidity",
            "Chronic disease support",
            "Deterioration and escalation",
            "Care transitions",
            "Palliative and end-of-life principles"
          ]
        },
        {
          "title": "Professional ethics and regulation",
          "topicIds": [],
          "subtopics": [
            "Scope of practice",
            "Patient rights",
            "Consent and confidentiality",
            "Professional accountability",
            "Verified local regulation"
          ]
        },
        {
          "title": "Digital health and evidence-based practice",
          "topicIds": [],
          "subtopics": [
            "Informatics",
            "Data privacy",
            "Clinical documentation",
            "Evidence synthesis",
            "Research dissemination"
          ]
        },
        {
          "title": "Capstone and professional readiness",
          "topicIds": [],
          "subtopics": [
            "Community or quality project",
            "Case portfolio",
            "Reflective learning",
            "Interprofessional communication",
            "Supervised competency evidence"
          ]
        }
      ],
      "outcome": "Evaluate a community or quality problem and create a reasoned, evidence-informed improvement proposal.",
      "practical": "Synthetic public-health data, communication scenarios and quality-improvement exercises.",
      "assessment": "Rubric-scored capstone and supervised clinical competencies assessed by authorized educators."
    }
  ],
  "anatomy": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Anatomical foundations",
          "topicIds": [],
          "subtopics": [
            "Anatomical planes and terminology",
            "Body cavities",
            "Cell organization",
            "Embryonic development",
            "Histology and tissue repair"
          ]
        },
        {
          "title": "Skeletal system",
          "topicIds": [
            "skeletal"
          ],
          "subtopics": [
            "Bone tissue",
            "Axial and appendicular skeleton",
            "Joints and ligaments",
            "Bone remodeling",
            "Regional landmarks"
          ]
        },
        {
          "title": "Muscular system",
          "topicIds": [
            "muscular"
          ],
          "subtopics": [
            "Skeletal muscle organization",
            "Muscle attachments",
            "Movement and biomechanics",
            "Neuromuscular junction",
            "Regional muscle groups"
          ]
        },
        {
          "title": "Integumentary system",
          "topicIds": [
            "integumentary"
          ],
          "subtopics": [
            "Skin layers",
            "Appendages",
            "Barrier function",
            "Thermoregulation",
            "Wound healing"
          ]
        },
        {
          "title": "Regional anatomy I",
          "topicIds": [],
          "subtopics": [
            "Upper limb",
            "Lower limb",
            "Back and vertebral column",
            "Surface anatomy",
            "Neurovascular relationships"
          ]
        },
        {
          "title": "Measurement and practical foundations",
          "topicIds": [],
          "subtopics": [
            "Anatomical variation",
            "Imaging planes",
            "Microscopy interpretation",
            "Quantitative measurements",
            "Safe practical principles"
          ]
        }
      ],
      "outcome": "Identify major structures in three dimensions and explain how tissues support movement and protection.",
      "practical": "3D anatomy labeling, tissue schematics and regional comparisons.",
      "assessment": "Atlas identification and annotated structure-function diagrams."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Cardiovascular system",
          "topicIds": [
            "cardiovascular"
          ],
          "subtopics": [
            "Heart chambers and valves",
            "Coronary and systemic vessels",
            "Electrical conduction",
            "Cardiac cycle",
            "Hemodynamics"
          ]
        },
        {
          "title": "Respiratory system",
          "topicIds": [
            "respiratory"
          ],
          "subtopics": [
            "Airways and lungs",
            "Pleura",
            "Respiratory muscles",
            "Ventilation and perfusion",
            "Gas exchange"
          ]
        },
        {
          "title": "Digestive system",
          "topicIds": [
            "digestive"
          ],
          "subtopics": [
            "Gastrointestinal tract",
            "Liver and biliary system",
            "Pancreas",
            "Digestion and absorption",
            "Motility"
          ]
        },
        {
          "title": "Urinary system",
          "topicIds": [
            "urinary"
          ],
          "subtopics": [
            "Kidneys and urinary tract",
            "Nephron organization",
            "Filtration and transport",
            "Fluid regulation",
            "Acid-base physiology"
          ]
        },
        {
          "title": "Regional anatomy II",
          "topicIds": [],
          "subtopics": [
            "Thoracic spaces",
            "Abdominal organs",
            "Pelvic anatomy",
            "Vascular territories",
            "Visceral innervation"
          ]
        },
        {
          "title": "Organ histology and imaging",
          "topicIds": [],
          "subtopics": [
            "Cardiac and vascular tissues",
            "Lung and renal histology",
            "Gastrointestinal epithelium",
            "Imaging orientation",
            "Structure-function variation"
          ]
        }
      ],
      "outcome": "Explain relationships between organ structure, transport and physiological function.",
      "practical": "Cardiac cycle, alveolar diffusion and renal models with 3D organ visualization.",
      "assessment": "Mechanism exam and organ-system labeling portfolio."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Nervous system",
          "topicIds": [
            "nervous"
          ],
          "subtopics": [
            "Brain and spinal cord",
            "Neuronal signaling",
            "Sensory and motor pathways",
            "Autonomic systems",
            "Peripheral nerve organization"
          ]
        },
        {
          "title": "Sense organs",
          "topicIds": [
            "sense-organs"
          ],
          "subtopics": [
            "Eye and visual pathways",
            "Ear and vestibular system",
            "Olfaction",
            "Taste",
            "Somatosensory receptors"
          ]
        },
        {
          "title": "Endocrine system",
          "topicIds": [
            "endocrine"
          ],
          "subtopics": [
            "Pituitary and hypothalamus",
            "Thyroid and adrenal glands",
            "Pancreatic endocrine cells",
            "Hormone signaling",
            "Feedback loops"
          ]
        },
        {
          "title": "Reproductive system",
          "topicIds": [
            "reproductive"
          ],
          "subtopics": [
            "Male and female anatomy",
            "Gametogenesis",
            "Reproductive cycles",
            "Fertilization and development",
            "Pregnancy physiology"
          ]
        },
        {
          "title": "Lymphatic and immune system",
          "topicIds": [
            "lymphatic"
          ],
          "subtopics": [
            "Lymphatic vessels and nodes",
            "Spleen and thymus",
            "Immune cells",
            "Lymph flow",
            "Barrier and immune function"
          ]
        },
        {
          "title": "Regional anatomy III",
          "topicIds": [],
          "subtopics": [
            "Head and neck",
            "Cranial nerves",
            "Neurovascular territories",
            "Pelvic floor",
            "Clinical imaging relationships"
          ]
        }
      ],
      "outcome": "Trace regulatory pathways and relate neural, endocrine and reproductive anatomy to function.",
      "practical": "Neural and hormone feedback diagrams, labeled anatomy models and sensory comparisons.",
      "assessment": "Integrated system map, anatomy identification and physiological reasoning."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Integrated physiology",
          "topicIds": [
            "integrated-physiology"
          ],
          "subtopics": [
            "Perfusion and gas exchange",
            "Fluid and pressure regulation",
            "Acid-base integration",
            "Exercise and adaptation",
            "Multisystem homeostasis"
          ]
        },
        {
          "title": "Development and aging",
          "topicIds": [],
          "subtopics": [
            "Embryological patterning",
            "Congenital variation",
            "Growth",
            "Physiological aging",
            "Functional reserve"
          ]
        },
        {
          "title": "Clinical anatomy",
          "topicIds": [],
          "subtopics": [
            "Anatomical basis of symptoms",
            "Referred pain",
            "Imaging interpretation principles",
            "Anatomical variants",
            "Applied biomechanics"
          ]
        },
        {
          "title": "Experimental physiology",
          "topicIds": [],
          "subtopics": [
            "Control variables",
            "Signal measurement",
            "Experimental uncertainty",
            "Models and assumptions",
            "Reproducibility"
          ]
        },
        {
          "title": "Advanced histology and pathology correlation",
          "topicIds": [],
          "subtopics": [
            "Tissue architecture",
            "Injury and repair",
            "Structural adaptation",
            "Morphological limitations",
            "Image analysis"
          ]
        },
        {
          "title": "Research capstone",
          "topicIds": [],
          "subtopics": [
            "Literature appraisal",
            "Anatomical annotation",
            "Quantitative model design",
            "Ethical data use",
            "Scientific presentation"
          ]
        }
      ],
      "outcome": "Construct an integrated structure-function model and justify it using evidence and explicit assumptions.",
      "practical": "Integrated physiology simulation, fictional quantitative datasets and annotated atlas portfolio.",
      "assessment": "Research or model capstone, oral explanation and independent practical assessment."
    }
  ],
  "biochemistry": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Chemical foundations",
          "topicIds": [],
          "subtopics": [
            "Atomic bonding",
            "Water and pH",
            "Buffers",
            "Thermodynamics",
            "Chemical equilibrium"
          ]
        },
        {
          "title": "Proteins and amino acids",
          "topicIds": [
            "proteins"
          ],
          "subtopics": [
            "Amino acid properties",
            "Peptide bonds",
            "Protein folding",
            "Structural levels",
            "Hemoglobin and binding"
          ],
          "related": [
            {
              "name": "Molecular Atlas",
              "href": "/molecular-atlas"
            }
          ]
        },
        {
          "title": "Enzymes",
          "topicIds": [
            "enzymes"
          ],
          "subtopics": [
            "Catalysis and activation energy",
            "Michaelis–Menten kinetics",
            "Inhibition",
            "Allosteric control",
            "Enzyme assays"
          ]
        },
        {
          "title": "Vitamins and cofactors",
          "topicIds": [
            "vitamins"
          ],
          "subtopics": [
            "Water-soluble vitamins",
            "Fat-soluble vitamins",
            "Coenzyme roles",
            "Deficiency mechanisms",
            "Nutrient interactions"
          ]
        },
        {
          "title": "Biomolecule chemistry",
          "topicIds": [],
          "subtopics": [
            "Carbohydrate structures",
            "Lipid classes",
            "Nucleotide chemistry",
            "Membranes",
            "Macromolecular interactions"
          ]
        },
        {
          "title": "Quantitative and laboratory foundations",
          "topicIds": [],
          "subtopics": [
            "Concentration and units",
            "Absorbance principles",
            "Calibration",
            "Measurement uncertainty",
            "Scientific integrity"
          ]
        }
      ],
      "outcome": "Explain biomolecule structure and calculate basic enzyme or binding quantities.",
      "practical": "Molecular models, enzyme kinetics, hemoglobin binding and protein folding simulations.",
      "assessment": "Structure annotation, chemistry calculations and synthetic kinetics interpretation."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Carbohydrate metabolism",
          "topicIds": [
            "carbohydrate-metabolism"
          ],
          "subtopics": [
            "Glycolysis",
            "Gluconeogenesis",
            "Glycogen metabolism",
            "Pentose phosphate pathway",
            "TCA cycle and oxidative phosphorylation"
          ]
        },
        {
          "title": "Lipid metabolism",
          "topicIds": [
            "lipid-metabolism"
          ],
          "subtopics": [
            "Fatty acid oxidation",
            "Lipid synthesis",
            "Ketone bodies",
            "Cholesterol",
            "Lipoprotein transport"
          ]
        },
        {
          "title": "Bioenergetics and mitochondrial biology",
          "topicIds": [],
          "subtopics": [
            "ATP coupling",
            "Redox reactions",
            "Electron transport",
            "Chemiosmosis",
            "Reactive oxygen species"
          ]
        },
        {
          "title": "Metabolic regulation",
          "topicIds": [],
          "subtopics": [
            "Allostery and covalent regulation",
            "Insulin and glucagon signaling",
            "Fed and fasting states",
            "Tissue specialization",
            "Energy balance"
          ]
        },
        {
          "title": "Membrane biochemistry",
          "topicIds": [],
          "subtopics": [
            "Lipid bilayers",
            "Transport proteins",
            "Electrochemical gradients",
            "Membrane signaling",
            "Organelle specialization"
          ]
        },
        {
          "title": "Metabolic measurements",
          "topicIds": [],
          "subtopics": [
            "Flux versus concentration",
            "Tracer concepts",
            "Rate models",
            "Synthetic pathway data",
            "Experimental assumptions"
          ]
        }
      ],
      "outcome": "Trace carbon and energy flow and predict qualitative changes in regulated pathways.",
      "practical": "Glycolysis, TCA, electron transport and synthetic metabolic datasets.",
      "assessment": "Pathway reasoning, quantitative energy exercises and mechanism-based cases."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Amino acid and nitrogen metabolism",
          "topicIds": [
            "nitrogen-metabolism"
          ],
          "subtopics": [
            "Transamination",
            "Ammonia transport",
            "Urea cycle",
            "Amino acid carbon skeletons",
            "One-carbon metabolism"
          ]
        },
        {
          "title": "Nucleotide metabolism",
          "topicIds": [
            "nucleotide-metabolism"
          ],
          "subtopics": [
            "Purine and pyrimidine synthesis",
            "Salvage pathways",
            "Degradation",
            "Nucleotide balance",
            "Replication substrates"
          ]
        },
        {
          "title": "Molecular signaling",
          "topicIds": [],
          "subtopics": [
            "Receptors and second messengers",
            "Kinase cascades",
            "Calcium signaling",
            "Phosphorylation",
            "Feedback"
          ]
        },
        {
          "title": "Gene expression biochemistry",
          "topicIds": [],
          "subtopics": [
            "Chromatin",
            "Transcription",
            "RNA processing",
            "Translation",
            "Protein turnover"
          ],
          "related": [
            {
              "name": "Gene expression",
              "href": "/subjects/genetics#year-1"
            }
          ]
        },
        {
          "title": "Organ and tissue metabolism",
          "topicIds": [],
          "subtopics": [
            "Liver",
            "Skeletal muscle",
            "Adipose tissue",
            "Brain",
            "Kidney and interorgan exchange"
          ]
        },
        {
          "title": "Molecular disease mechanisms",
          "topicIds": [],
          "subtopics": [
            "Protein misfolding",
            "Enzyme defects",
            "Mitochondrial disorders",
            "Oxidative stress",
            "Cancer metabolism concepts"
          ]
        }
      ],
      "outcome": "Integrate nitrogen, nucleotide and signaling pathways with cellular and organ-specific processes.",
      "practical": "Pathway diagrams, molecular animation and fictional metabolic disease cases.",
      "assessment": "Integrated biochemical examination and annotated pathway portfolio."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Clinical biochemistry",
          "topicIds": [
            "clinical-biochemistry"
          ],
          "subtopics": [
            "Biochemical measurement interpretation",
            "Liver and kidney marker principles",
            "Glucose and lipid markers",
            "Enzyme activity",
            "Reference intervals and uncertainty"
          ]
        },
        {
          "title": "Analytical biochemistry",
          "topicIds": [],
          "subtopics": [
            "Spectroscopy",
            "Chromatography concepts",
            "Electrophoresis interpretation",
            "Immunoassay principles",
            "Method performance"
          ]
        },
        {
          "title": "Omics and systems biochemistry",
          "topicIds": [],
          "subtopics": [
            "Proteomics",
            "Metabolomics",
            "Network models",
            "Data normalization",
            "Biological variability"
          ]
        },
        {
          "title": "Structural biochemistry",
          "topicIds": [],
          "subtopics": [
            "Protein-ligand interactions",
            "Experimental structural data",
            "Structure prediction limitations",
            "Molecular dynamics concepts",
            "Biophysical measurements"
          ]
        },
        {
          "title": "Research methodology",
          "topicIds": [],
          "subtopics": [
            "Experimental design",
            "Controls and replication",
            "Statistics",
            "Research ethics",
            "Reproducible analysis"
          ]
        },
        {
          "title": "Capstone",
          "topicIds": [],
          "subtopics": [
            "Mechanistic research question",
            "Literature synthesis",
            "Synthetic data analysis",
            "Model evaluation",
            "Scientific report"
          ]
        }
      ],
      "outcome": "Critically evaluate biochemical measurements and construct an evidence-supported metabolic explanation.",
      "practical": "Molecular atlas, synthetic calibration and biochemical interpretation exercises.",
      "assessment": "Research or data-analysis capstone with reproducibility and evidence rubric."
    }
  ],
  "genetics": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Molecular genetics",
          "topicIds": [
            "molecular-genetics"
          ],
          "subtopics": [
            "DNA organization",
            "Replication and repair",
            "Transcription",
            "RNA processing and translation",
            "Gene regulation"
          ]
        },
        {
          "title": "Cell biology",
          "topicIds": [],
          "subtopics": [
            "Chromosomes and chromatin",
            "Cell cycle",
            "Mitosis and meiosis",
            "Organelles",
            "Cell signaling"
          ]
        },
        {
          "title": "Foundational biochemistry",
          "topicIds": [],
          "subtopics": [
            "Nucleotide chemistry",
            "Protein structure",
            "Enzymes",
            "Membranes",
            "Energy metabolism"
          ],
          "related": [
            {
              "name": "Biochemistry",
              "href": "/subjects/biochemistry#year-1"
            }
          ]
        },
        {
          "title": "Inheritance foundations",
          "topicIds": [],
          "subtopics": [
            "Alleles and genotype",
            "Phenotype",
            "Segregation",
            "Independent assortment",
            "Probability"
          ]
        },
        {
          "title": "Molecular measurement concepts",
          "topicIds": [],
          "subtopics": [
            "Sequence alignment principles",
            "DNA and RNA measurement",
            "Experimental controls",
            "Data quality",
            "Interpretation limits"
          ]
        },
        {
          "title": "Quantitative foundations",
          "topicIds": [],
          "subtopics": [
            "Probability",
            "Sampling",
            "Descriptive statistics",
            "Scientific notation",
            "Research ethics"
          ]
        }
      ],
      "outcome": "Explain genetic information flow and use probability to reason about inheritance.",
      "practical": "DNA structure and expression animations, molecular atlas and inheritance models.",
      "assessment": "Molecular mechanism exam and annotated DNA/gene expression diagrams."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Inheritance",
          "topicIds": [
            "inheritance"
          ],
          "subtopics": [
            "Mendelian patterns",
            "Pedigrees",
            "Sex-linked inheritance",
            "Mitochondrial inheritance",
            "Penetrance and expressivity"
          ]
        },
        {
          "title": "Mutation and chromosome variation",
          "topicIds": [
            "mutation"
          ],
          "subtopics": [
            "Point and structural variants",
            "Chromosome number",
            "DNA damage and repair",
            "Aneuploidy",
            "Variant consequences"
          ]
        },
        {
          "title": "Linkage and mapping",
          "topicIds": [],
          "subtopics": [
            "Recombination",
            "Genetic maps",
            "Linkage disequilibrium",
            "Marker concepts",
            "Mapping limitations"
          ]
        },
        {
          "title": "Non-Mendelian and quantitative genetics",
          "topicIds": [],
          "subtopics": [
            "Epistasis",
            "Polygenic traits",
            "Heritability",
            "Gene-environment interaction",
            "Complex phenotypes"
          ]
        },
        {
          "title": "Cytogenetics and development",
          "topicIds": [],
          "subtopics": [
            "Chromosome structure",
            "Karyotype interpretation",
            "Developmental gene regulation",
            "Mosaicism",
            "Imprinting"
          ]
        },
        {
          "title": "Genetic evidence and ethics",
          "topicIds": [],
          "subtopics": [
            "Family history limitations",
            "Consent and privacy",
            "Genetic test interpretation concepts",
            "Bias",
            "Communication"
          ]
        }
      ],
      "outcome": "Analyze fictional pedigrees and distinguish inheritance patterns, chromosomal changes and uncertain evidence.",
      "practical": "Punnett, mutation and trisomy simulations with synthetic pedigree analysis.",
      "assessment": "Problem-based genetics exam and pedigree/cytogenetics portfolio."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Population genetics",
          "topicIds": [
            "population-genetics"
          ],
          "subtopics": [
            "Allele frequencies",
            "Hardy–Weinberg expectations",
            "Selection",
            "Genetic drift",
            "Migration and population structure"
          ]
        },
        {
          "title": "Evolutionary genetics",
          "topicIds": [],
          "subtopics": [
            "Mutation and variation",
            "Adaptation",
            "Neutral theory",
            "Speciation",
            "Phylogenetic inference"
          ]
        },
        {
          "title": "Quantitative genetics",
          "topicIds": [],
          "subtopics": [
            "Trait distributions",
            "Variance components",
            "Heritability interpretation",
            "Association concepts",
            "Environmental effects"
          ]
        },
        {
          "title": "Genomics foundations",
          "topicIds": [],
          "subtopics": [
            "Genome organization",
            "Sequencing concepts",
            "Annotation",
            "Comparative genomics",
            "Data quality"
          ]
        },
        {
          "title": "Statistical and computational methods",
          "topicIds": [],
          "subtopics": [
            "Probability models",
            "Sampling error",
            "Multiple testing",
            "Association limitations",
            "Reproducible computation"
          ]
        },
        {
          "title": "Ethics and population diversity",
          "topicIds": [],
          "subtopics": [
            "Representation in datasets",
            "Ancestry and genetic variation",
            "Privacy",
            "Responsible interpretation",
            "Equity"
          ]
        }
      ],
      "outcome": "Calculate population expectations and evaluate limitations of genetic association and evolutionary models.",
      "practical": "Population-frequency lab, synthetic cohort data and comparative sequence exercises.",
      "assessment": "Quantitative examination and reproducible synthetic population analysis."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Genomics and variant interpretation",
          "topicIds": [
            "genomics-interpretation"
          ],
          "subtopics": [
            "Variant classification principles",
            "Evidence strength",
            "Population frequency",
            "Functional evidence",
            "Uncertainty"
          ]
        },
        {
          "title": "Medical and cancer genetics",
          "topicIds": [],
          "subtopics": [
            "Monogenic disease mechanisms",
            "Complex disease risk",
            "Somatic variants",
            "Pharmacogenomic concepts",
            "Counseling principles"
          ]
        },
        {
          "title": "Advanced genomics",
          "topicIds": [],
          "subtopics": [
            "Transcriptomics",
            "Epigenomics",
            "Single-cell concepts",
            "Genome-wide association",
            "Multi-omics integration"
          ]
        },
        {
          "title": "Bioinformatics",
          "topicIds": [],
          "subtopics": [
            "Sequence comparison",
            "Genome annotation",
            "Reference data",
            "Visualization",
            "Workflow reproducibility"
          ]
        },
        {
          "title": "Genetic ethics and communication",
          "topicIds": [],
          "subtopics": [
            "Informed consent",
            "Incidental findings",
            "Privacy",
            "Non-deterministic risk communication",
            "Equity"
          ]
        },
        {
          "title": "Research capstone",
          "topicIds": [],
          "subtopics": [
            "Question formulation",
            "Literature appraisal",
            "Synthetic or public non-sensitive data",
            "Limitations",
            "Scientific presentation"
          ]
        }
      ],
      "outcome": "Evaluate genomic evidence without overclaiming causation or individual clinical significance.",
      "practical": "Variant-evidence cases, sequence data interpretation and synthetic genomics exercises.",
      "assessment": "Mentor-reviewed genomic evidence capstone and ethical reasoning assessment."
    }
  ],
  "biotechnology": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Core molecular techniques",
          "topicIds": [
            "core-techniques"
          ],
          "subtopics": [
            "PCR concepts",
            "Electrophoresis interpretation",
            "Measurement controls",
            "Signal and noise",
            "Contamination awareness"
          ]
        },
        {
          "title": "Cell and molecular foundations",
          "topicIds": [],
          "subtopics": [
            "Cell organization",
            "DNA and RNA",
            "Gene expression",
            "Proteins",
            "Membranes"
          ],
          "related": [
            {
              "name": "Molecular genetics",
              "href": "/subjects/genetics#year-1"
            }
          ]
        },
        {
          "title": "Chemical and physical foundations",
          "topicIds": [],
          "subtopics": [
            "Chemical equilibrium",
            "Thermodynamics",
            "Kinetics",
            "Molecular interactions",
            "Transport"
          ]
        },
        {
          "title": "Mathematics and computing",
          "topicIds": [],
          "subtopics": [
            "Calculus concepts",
            "Linear models",
            "Probability",
            "Descriptive statistics",
            "Programming foundations"
          ]
        },
        {
          "title": "Measurement and instrumentation",
          "topicIds": [],
          "subtopics": [
            "Absorbance",
            "Fluorescence principles",
            "Calibration",
            "Measurement uncertainty",
            "Data visualization"
          ]
        },
        {
          "title": "Responsible biotechnology",
          "topicIds": [],
          "subtopics": [
            "Laboratory safety principles",
            "Research ethics",
            "Risk assessment",
            "Reproducibility",
            "Scientific communication"
          ]
        },
        {
          "title": "Bioinstrumentation",
          "topicIds": [
            "bioinstrumentation"
          ],
          "subtopics": [
            "Sensors and transducers",
            "Measurement and signal conditioning",
            "UV-visible spectrophotometry",
            "Beer–Lambert law and optical measurement",
            "Fluorescence and microscopy",
            "Calibration, noise and uncertainty",
            "Electrochemical sensing and chromatography concepts"
          ],
          "related": [
            {
              "name": "Synthetic signal calibration",
              "href": "/simulations/biotechnology/signal-calibration"
            }
          ]
        }
      ],
      "outcome": "Explain what molecular measurements reveal and model measurement uncertainty.",
      "practical": "Conceptual molecular animations and fictional calibration or measurement datasets.",
      "assessment": "Foundational science exam and interpretation portfolio; practical work needs authorized supervision."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Genetic engineering",
          "topicIds": [
            "genetic-engineering"
          ],
          "subtopics": [
            "Recombinant DNA concepts",
            "Genome editing mechanisms",
            "Gene expression systems",
            "Design constraints",
            "Off-target and ethical limitations"
          ]
        },
        {
          "title": "Biological engineering principles",
          "topicIds": [],
          "subtopics": [
            "Mass balance concepts",
            "Biomolecular thermodynamics",
            "Transport",
            "Reaction kinetics",
            "System boundaries"
          ]
        },
        {
          "title": "Cellular systems",
          "topicIds": [],
          "subtopics": [
            "Metabolic networks",
            "Gene regulation",
            "Cellular signaling",
            "Cell differentiation",
            "Systems modeling"
          ]
        },
        {
          "title": "Biomolecular design concepts",
          "topicIds": [],
          "subtopics": [
            "Protein structure-function",
            "Binding affinity",
            "Biomaterials",
            "Molecular recognition",
            "Structure prediction limitations"
          ]
        },
        {
          "title": "Computational foundations",
          "topicIds": [],
          "subtopics": [
            "Sequence evidence",
            "Data structures",
            "Mathematical models",
            "Uncertainty",
            "Reproducible analysis"
          ]
        },
        {
          "title": "Responsible design",
          "topicIds": [],
          "subtopics": [
            "Biosafety and bioethics",
            "Dual-use awareness",
            "Environmental impact",
            "Quality by design principles",
            "Risk communication"
          ]
        },
        {
          "title": "Molecular mechanisms",
          "topicIds": [
            "biotech-molecular-mechanisms"
          ],
          "subtopics": [
            "Protein structure and molecular recognition",
            "Ligand binding, affinity and occupancy",
            "Receptor signaling and molecular switches",
            "Enzyme mechanisms and inhibition",
            "Gene expression and regulatory networks",
            "Molecular response and feedback",
            "Structure prediction and experimental evidence"
          ],
          "related": [
            {
              "name": "Molecular atlas",
              "href": "/molecular-atlas"
            },
            {
              "name": "Receptor occupancy",
              "href": "/simulations/pharmacology/pharmacology-dynamics-lesson"
            }
          ]
        }
      ],
      "outcome": "Compare conceptual biotechnology designs and explain physical, biological and ethical constraints.",
      "practical": "Conceptual gene expression and protein-binding visualization; safe synthetic systems analysis.",
      "assessment": "Conceptual design and evidence critique without operational genetic engineering protocols."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Biotechnology applications",
          "topicIds": [
            "applications"
          ],
          "subtopics": [
            "Antibody binding",
            "Vaccine platform concepts",
            "Immunoassay principles",
            "Biologics",
            "Diagnostic technologies"
          ]
        },
        {
          "title": "Bioprocess and quality",
          "topicIds": [
            "bioprocess-quality"
          ],
          "subtopics": [
            "Process systems overview",
            "Quality attributes",
            "Variability",
            "Monitoring concepts",
            "Product consistency"
          ]
        },
        {
          "title": "Biomaterials and tissue engineering",
          "topicIds": [],
          "subtopics": [
            "Material properties",
            "Cell-material interaction",
            "Scaffolds conceptually",
            "Biocompatibility",
            "Regenerative medicine limitations"
          ]
        },
        {
          "title": "Analytical and sensor science",
          "topicIds": [],
          "subtopics": [
            "Signal calibration",
            "Selectivity",
            "Sensitivity",
            "Background noise",
            "Measurement validation"
          ],
          "related": [
            {
              "name": "Synthetic signal calibration",
              "href": "/simulations/biotechnology/signal-calibration"
            }
          ]
        },
        {
          "title": "Regulatory and ethical frameworks",
          "topicIds": [],
          "subtopics": [
            "Quality systems",
            "Documentation",
            "Safety assessment",
            "Intellectual property concepts",
            "Responsible translation"
          ]
        },
        {
          "title": "Engineering data analysis",
          "topicIds": [],
          "subtopics": [
            "Synthetic process data",
            "Statistical comparison",
            "Error propagation",
            "Model validation",
            "Data provenance"
          ]
        },
        {
          "title": "Drug discovery",
          "topicIds": [
            "drug-discovery"
          ],
          "subtopics": [
            "Therapeutic hypotheses and target validation",
            "Target-based and phenotypic discovery",
            "Screening principles and assay interference",
            "Hit-to-lead characterization",
            "Structure–activity relationship interpretation",
            "Computational discovery and docking limitations",
            "Selectivity, exposure and safety evidence"
          ],
          "related": [
            {
              "name": "Pharmacology",
              "href": "/subjects/pharmacology#year-1"
            }
          ]
        }
      ],
      "outcome": "Analyze fictional biotechnological measurement and quality data and justify a conceptual design.",
      "practical": "Signal calibration lab, antibody animation and synthetic quality-data interpretation.",
      "assessment": "Case-based engineering assessment and quality interpretation portfolio."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Bioinformatics",
          "topicIds": [
            "bioinformatics"
          ],
          "subtopics": [
            "Sequence comparison",
            "Annotation",
            "Databases and provenance",
            "Statistical significance",
            "Interpretation limitations"
          ]
        },
        {
          "title": "Advanced biotechnology concepts",
          "topicIds": [],
          "subtopics": [
            "Biopharmaceuticals",
            "Cell and gene therapy concepts",
            "Synthetic biology principles",
            "Agricultural and environmental applications",
            "Responsible innovation"
          ]
        },
        {
          "title": "Systems and computational biology",
          "topicIds": [],
          "subtopics": [
            "Network models",
            "Omics integration",
            "Simulation assumptions",
            "Optimization concepts",
            "Uncertainty"
          ]
        },
        {
          "title": "Research methods",
          "topicIds": [],
          "subtopics": [
            "Experimental design at conceptual level",
            "Literature review",
            "Ethics",
            "Statistics",
            "Reproducibility"
          ]
        },
        {
          "title": "Translation and innovation",
          "topicIds": [],
          "subtopics": [
            "Needs assessment",
            "Risk-benefit reasoning",
            "Quality assurance",
            "Regulatory pathways conceptually",
            "Sustainability"
          ]
        },
        {
          "title": "Capstone",
          "topicIds": [],
          "subtopics": [
            "Research or engineering design question",
            "Synthetic or safe public data",
            "Evidence synthesis",
            "Conceptual model",
            "Scientific presentation"
          ]
        },
        {
          "title": "Translational drug development",
          "topicIds": [
            "translational-drug-development"
          ],
          "subtopics": [
            "Nonclinical evidence and translation",
            "Biomarkers and model limitations",
            "Clinical research and trial phases",
            "Benefit-risk and regulatory review",
            "Post-market safety",
            "Research ethics and reproducibility",
            "Drug discovery evidence capstone"
          ],
          "related": [
            {
              "name": "Clinical evidence data lab",
              "href": "/simulations/mbbs/risk-comparison"
            }
          ]
        }
      ],
      "outcome": "Evaluate evidence and create a responsible conceptual biotechnology research or design project.",
      "practical": "Sequence-evidence exercises, synthetic data modeling and concept visualizations.",
      "assessment": "Mentored research/design capstone with safety, reproducibility and scientific communication rubric."
    }
  ],
  "microbiology": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Bacteriology",
          "topicIds": [
            "bacteriology"
          ],
          "subtopics": [
            "Bacterial envelopes and cell structure",
            "Morphology",
            "Growth and division concepts",
            "Genetic diversity",
            "Metabolism"
          ]
        },
        {
          "title": "Microbial diversity and evolution",
          "topicIds": [],
          "subtopics": [
            "Domains of life",
            "Archaea",
            "Taxonomy",
            "Evolutionary relationships",
            "Microbial ecology"
          ]
        },
        {
          "title": "Cellular and biochemical foundations",
          "topicIds": [],
          "subtopics": [
            "Membranes",
            "Enzymes",
            "Energy metabolism",
            "Genetic information",
            "Cell regulation"
          ],
          "related": [
            {
              "name": "Biochemistry foundations",
              "href": "/subjects/biochemistry#year-1"
            }
          ]
        },
        {
          "title": "Microbial ecology",
          "topicIds": [],
          "subtopics": [
            "Microbiomes",
            "Nutrient cycles",
            "Community interactions",
            "Environmental variation",
            "Ecosystem function"
          ]
        },
        {
          "title": "Microscopy and measurement",
          "topicIds": [],
          "subtopics": [
            "Microscope optics",
            "Image interpretation",
            "Staining concepts",
            "Measurement controls",
            "Limits of identification"
          ]
        },
        {
          "title": "Safety and scientific reasoning",
          "topicIds": [],
          "subtopics": [
            "Biosafety principles",
            "Risk assessment",
            "Aseptic concepts",
            "Research ethics",
            "Safe supervised practical requirements"
          ]
        }
      ],
      "outcome": "Compare microbial structures and functions, and explain why morphology alone is insufficient for identification.",
      "practical": "3D bacterial models, conceptual microscopy and microbial comparison diagrams.",
      "assessment": "Structure-function examination and safe image interpretation portfolio."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Virology",
          "topicIds": [
            "virology"
          ],
          "subtopics": [
            "Viral genome types",
            "Capsids and envelopes",
            "Host dependence",
            "Life cycle concepts",
            "Immune interactions"
          ]
        },
        {
          "title": "Mycology",
          "topicIds": [
            "mycology"
          ],
          "subtopics": [
            "Fungal cell structure",
            "Yeast and mold morphology",
            "Fungal ecology",
            "Host interactions",
            "Antifungal mechanism concepts"
          ]
        },
        {
          "title": "Parasitology",
          "topicIds": [
            "parasitology"
          ],
          "subtopics": [
            "Protozoan diversity",
            "Helminth biology",
            "Life cycle concepts",
            "Host interaction",
            "Epidemiological context"
          ]
        },
        {
          "title": "Microbial genetics",
          "topicIds": [],
          "subtopics": [
            "Genome organization",
            "Variation",
            "Horizontal transfer concepts",
            "Gene regulation",
            "Evolution"
          ]
        },
        {
          "title": "Microbial metabolism",
          "topicIds": [],
          "subtopics": [
            "Aerobic and anaerobic metabolism",
            "Fermentation concepts",
            "Nutrient cycling",
            "Environmental adaptation",
            "Community metabolism"
          ]
        },
        {
          "title": "Comparative microbial biology",
          "topicIds": [],
          "subtopics": [
            "Cellular versus acellular entities",
            "Host specificity concepts",
            "Diversity",
            "Classification limitations",
            "Ecological impact"
          ]
        }
      ],
      "outcome": "Distinguish major microbial groups and compare their biological processes and ecological roles.",
      "practical": "3D viral, fungal and parasite teaching models, life-cycle diagrams and comparative datasets.",
      "assessment": "Comparative biology exam and labeled concept maps."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Host defense and immunity",
          "topicIds": [
            "microbial-immunology"
          ],
          "subtopics": [
            "Innate barriers",
            "Phagocytosis",
            "Adaptive immunity",
            "Antigen recognition",
            "Immunological memory"
          ]
        },
        {
          "title": "Host–microbe relationships",
          "topicIds": [],
          "subtopics": [
            "Colonization and infection distinction",
            "Microbiomes",
            "Inflammation",
            "Immune evasion concepts",
            "Host susceptibility"
          ]
        },
        {
          "title": "Immunopathology",
          "topicIds": [],
          "subtopics": [
            "Hypersensitivity",
            "Autoimmunity",
            "Immunodeficiency",
            "Inflammatory injury",
            "Vaccination principles"
          ]
        },
        {
          "title": "Antimicrobial mechanisms",
          "topicIds": [],
          "subtopics": [
            "Targets and selectivity",
            "Resistance concepts",
            "Susceptibility interpretation",
            "Stewardship",
            "Adverse-effect concepts"
          ],
          "related": [
            {
              "name": "Antimicrobial pharmacology",
              "href": "/subjects/pharmacology#topic-pharmacology-antimicrobial"
            }
          ]
        },
        {
          "title": "Environmental and public microbiology",
          "topicIds": [],
          "subtopics": [
            "Transmission concepts",
            "Water and sanitation",
            "Food safety principles",
            "Environmental monitoring",
            "Population health"
          ]
        },
        {
          "title": "Research literacy",
          "topicIds": [],
          "subtopics": [
            "Study design",
            "Controls",
            "Microbial data bias",
            "Causal interpretation",
            "Safe research ethics"
          ]
        }
      ],
      "outcome": "Explain host defense and analyze conceptual host–microbe relationships with appropriate uncertainty.",
      "practical": "Immune-response and antimicrobial teaching simulations, fictional host-response cases.",
      "assessment": "Immunology and microbial ecology case analysis."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Diagnostic microbiology",
          "topicIds": [
            "diagnostic-microbiology"
          ],
          "subtopics": [
            "Diagnostic accuracy",
            "Sampling limitations",
            "Microscopy interpretation",
            "Molecular test concepts",
            "Susceptibility reporting principles"
          ]
        },
        {
          "title": "Clinical microbiology",
          "topicIds": [
            "clinical-microbiology"
          ],
          "subtopics": [
            "Host–microbe context",
            "Contamination versus colonization versus disease",
            "Diagnostic uncertainty",
            "Infection prevention",
            "Stewardship"
          ]
        },
        {
          "title": "Epidemiology and public health",
          "topicIds": [],
          "subtopics": [
            "Incidence and prevalence",
            "Transmission concepts",
            "Surveillance",
            "Outbreak data interpretation",
            "Health equity"
          ]
        },
        {
          "title": "Microbial genomics and data",
          "topicIds": [],
          "subtopics": [
            "Sequence classification",
            "Phylogenetic evidence",
            "Annotation",
            "Data quality",
            "Reproducibility"
          ]
        },
        {
          "title": "Quality and safety",
          "topicIds": [],
          "subtopics": [
            "Laboratory quality systems",
            "Measurement uncertainty",
            "Responsible reporting",
            "Biosafety",
            "Authorized supervised assessment"
          ]
        },
        {
          "title": "Research capstone",
          "topicIds": [],
          "subtopics": [
            "Literature appraisal",
            "Safe public or synthetic data",
            "Statistical interpretation",
            "Limitations",
            "Scientific presentation"
          ]
        }
      ],
      "outcome": "Evaluate diagnostic and surveillance data without making unsupported individual diagnoses.",
      "practical": "Diagnostic probability lab, synthetic surveillance data and conceptual microscopy.",
      "assessment": "Research/data capstone and supervised laboratory competency assessment separately."
    }
  ],
  "pharmacology": [
    {
      "year": 1,
      "modules": [
        {
          "title": "General pharmacology",
          "topicIds": [
            "pharmacology-general"
          ],
          "subtopics": [
            "Drug targets",
            "Receptor classes",
            "Selectivity",
            "Therapeutic and adverse effects",
            "Evidence limitations"
          ]
        },
        {
          "title": "Pharmacokinetics",
          "topicIds": [
            "pharmacology-kinetics"
          ],
          "subtopics": [
            "Absorption",
            "Distribution",
            "Clearance",
            "Half-life",
            "Model assumptions"
          ]
        },
        {
          "title": "Pharmacodynamics",
          "topicIds": [
            "pharmacology-dynamics"
          ],
          "subtopics": [
            "Affinity and efficacy",
            "Concentration-response",
            "Agonism and antagonism",
            "Allostery",
            "Signal transduction"
          ]
        },
        {
          "title": "Biomedical foundations",
          "topicIds": [],
          "subtopics": [
            "Cell signaling",
            "Physiology",
            "Biochemistry",
            "Molecular targets",
            "Homeostasis"
          ],
          "related": [
            {
              "name": "Cellular and metabolic science",
              "href": "/subjects/biochemistry"
            },
            {
              "name": "Physiology",
              "href": "/physiology"
            }
          ]
        },
        {
          "title": "Quantitative pharmacology",
          "topicIds": [],
          "subtopics": [
            "Concentration units",
            "Binding models",
            "Normalized elimination",
            "Variability",
            "Statistical uncertainty"
          ]
        },
        {
          "title": "Drug safety foundations",
          "topicIds": [],
          "subtopics": [
            "Adverse effects",
            "Interactions",
            "Therapeutic index concepts",
            "Pharmacovigilance",
            "Ethical communication"
          ]
        }
      ],
      "outcome": "Explain drug-target mechanisms and interpret normalized kinetic and dynamic models.",
      "practical": "Receptor occupancy, elimination and molecular binding teaching models.",
      "assessment": "Mechanism examination and quantitative model interpretation."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Autonomic pharmacology",
          "topicIds": [
            "pharmacology-autonomic"
          ],
          "subtopics": [
            "Cholinergic signaling",
            "Adrenergic signaling",
            "Receptor subtypes",
            "Autonomic effects",
            "Selectivity"
          ]
        },
        {
          "title": "Cardiovascular pharmacology",
          "topicIds": [
            "pharmacology-cardiac"
          ],
          "subtopics": [
            "Vascular tone",
            "Cardiac conduction",
            "Contractility",
            "Hemostasis mechanisms",
            "Safety concepts"
          ]
        },
        {
          "title": "Neuropharmacology",
          "topicIds": [
            "pharmacology-neural"
          ],
          "subtopics": [
            "Neurotransmitters",
            "Synaptic targets",
            "Analgesia mechanisms",
            "Psychiatric drug mechanisms",
            "CNS adverse effects"
          ]
        },
        {
          "title": "Endocrine pharmacology",
          "topicIds": [
            "pharmacology-endocrine"
          ],
          "subtopics": [
            "Hormonal signaling",
            "Glucose regulation",
            "Thyroid mechanisms",
            "Steroid receptors",
            "Reproductive hormone concepts"
          ]
        },
        {
          "title": "Integrated signaling",
          "topicIds": [],
          "subtopics": [
            "Ion channels",
            "G protein-coupled receptors",
            "Kinases",
            "Nuclear receptors",
            "Feedback and adaptation"
          ]
        },
        {
          "title": "Evidence and mechanism comparisons",
          "topicIds": [],
          "subtopics": [
            "Drug class comparisons",
            "Target specificity",
            "Context-dependent responses",
            "Experimental design",
            "Limitations"
          ]
        }
      ],
      "outcome": "Compare drug-class mechanisms across regulatory systems and distinguish binding from response.",
      "practical": "Conceptual receptor models and fictional system-based mechanism cases.",
      "assessment": "System pharmacology examination and receptor-mechanism portfolio."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Respiratory pharmacology",
          "topicIds": [
            "pharmacology-respiratory"
          ],
          "subtopics": [
            "Airway smooth muscle",
            "Inflammation targets",
            "Respiratory drug mechanisms",
            "Pulmonary delivery concepts",
            "Adverse effects"
          ]
        },
        {
          "title": "Renal pharmacology",
          "topicIds": [
            "pharmacology-renal"
          ],
          "subtopics": [
            "Nephron transport",
            "Diuretic mechanisms",
            "Fluid regulation",
            "Renal clearance",
            "Electrolyte effects"
          ]
        },
        {
          "title": "Gastrointestinal pharmacology",
          "topicIds": [
            "pharmacology-gi"
          ],
          "subtopics": [
            "Acid secretion",
            "Motility",
            "Nausea signaling",
            "Inflammation",
            "Absorption interactions"
          ]
        },
        {
          "title": "Antimicrobial pharmacology",
          "topicIds": [
            "pharmacology-antimicrobial"
          ],
          "subtopics": [
            "Target classes",
            "Selective toxicity",
            "Resistance mechanisms",
            "Susceptibility concepts",
            "Stewardship"
          ]
        },
        {
          "title": "Immunopharmacology",
          "topicIds": [
            "pharmacology-immune"
          ],
          "subtopics": [
            "Inflammation mediators",
            "Immune modulation",
            "Biologics",
            "Immune adverse effects",
            "Evidence limits"
          ]
        },
        {
          "title": "Oncology and integrated therapeutics",
          "topicIds": [],
          "subtopics": [
            "Cell-cycle targets",
            "Targeted therapies",
            "Hormonal mechanisms",
            "Toxicity concepts",
            "Translational evidence"
          ]
        }
      ],
      "outcome": "Analyze system-specific drug mechanisms and trade-offs without making individual prescribing decisions.",
      "practical": "Organ physiology simulations, receptor models and comparative fictional mechanism cases.",
      "assessment": "Integrated system-mechanism and safety evidence examination."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Toxicology",
          "topicIds": [
            "pharmacology-toxicology"
          ],
          "subtopics": [
            "Exposure-response",
            "Organ toxicity",
            "Bioactivation",
            "Safety signals",
            "Uncertainty"
          ]
        },
        {
          "title": "Clinical pharmacology",
          "topicIds": [
            "pharmacology-clinical"
          ],
          "subtopics": [
            "Clinical study evidence",
            "Interactions",
            "Population variability",
            "Therapeutic monitoring concepts",
            "Medication safety"
          ]
        },
        {
          "title": "Pharmacogenomics",
          "topicIds": [],
          "subtopics": [
            "Genetic variation in metabolism",
            "Target variation",
            "Evidence strength",
            "Population representation",
            "Ethical interpretation"
          ]
        },
        {
          "title": "Drug development",
          "topicIds": [],
          "subtopics": [
            "Target discovery concepts",
            "Preclinical and clinical phases",
            "Trial design",
            "Regulatory review",
            "Postmarketing evidence"
          ]
        },
        {
          "title": "Quantitative and translational science",
          "topicIds": [],
          "subtopics": [
            "Population variability",
            "Model limitations",
            "Biomarkers",
            "Evidence synthesis",
            "Reproducibility"
          ]
        },
        {
          "title": "Research capstone",
          "topicIds": [],
          "subtopics": [
            "Research question",
            "Literature appraisal",
            "Synthetic pharmacology dataset",
            "Statistical analysis",
            "Scientific communication"
          ]
        }
      ],
      "outcome": "Evaluate evidence on drug response, safety and variability with explicit uncertainty.",
      "practical": "Normalized kinetic/dynamic experiments and synthetic safety or trial data.",
      "assessment": "Evidence appraisal and mentored capstone; no prescribing qualification."
    }
  ],
  "pharmacy": [
    {
      "year": 1,
      "modules": [
        {
          "title": "Pharmaceutics",
          "topicIds": [
            "pharmacy-pharmaceutics"
          ],
          "subtopics": [
            "Dosage forms",
            "Excipients",
            "Stability concepts",
            "Drug release",
            "Quality attributes"
          ]
        },
        {
          "title": "Pharmaceutical chemistry",
          "topicIds": [
            "pharmacy-chemistry"
          ],
          "subtopics": [
            "Organic functional groups",
            "Acid-base properties",
            "Molecular interactions",
            "Solubility",
            "Chemical stability"
          ]
        },
        {
          "title": "Physical pharmacy",
          "topicIds": [
            "pharmacy-physical"
          ],
          "subtopics": [
            "Thermodynamics",
            "Phase behavior",
            "Diffusion",
            "Rheology",
            "Dissolution concepts"
          ]
        },
        {
          "title": "Pharmacognosy",
          "topicIds": [
            "pharmacy-natural"
          ],
          "subtopics": [
            "Natural product diversity",
            "Bioactive compounds",
            "Identification concepts",
            "Quality variability",
            "Evidence and safety"
          ]
        },
        {
          "title": "Biomedical foundations",
          "topicIds": [],
          "subtopics": [
            "Anatomy and physiology",
            "Biochemistry",
            "Microbiology",
            "Pharmacology principles",
            "Nutrition"
          ],
          "related": [
            {
              "name": "Anatomy",
              "href": "/subjects/anatomy"
            },
            {
              "name": "Biochemistry",
              "href": "/subjects/biochemistry"
            },
            {
              "name": "Pharmacology",
              "href": "/subjects/pharmacology#year-1"
            }
          ]
        },
        {
          "title": "Mathematics and professional foundations",
          "topicIds": [],
          "subtopics": [
            "Units and concentration",
            "Statistics",
            "Measurement",
            "Documentation",
            "Ethics and patient safety"
          ]
        }
      ],
      "outcome": "Explain relationships between molecular properties, dosage forms and medicine quality.",
      "practical": "Molecular models, release concepts and synthetic property comparisons.",
      "assessment": "Foundational pharmaceutical science examination and supervised practicals separately."
    },
    {
      "year": 2,
      "modules": [
        {
          "title": "Medicinal chemistry",
          "topicIds": [
            "pharmacy-medicinal"
          ],
          "subtopics": [
            "Structure-activity relationships",
            "Drug targets",
            "Physicochemical properties",
            "Stereochemistry",
            "Metabolism concepts"
          ]
        },
        {
          "title": "Pharmaceutical analysis",
          "topicIds": [
            "pharmacy-analysis"
          ],
          "subtopics": [
            "Calibration",
            "Accuracy and precision",
            "Selectivity",
            "Measurement uncertainty",
            "Validation concepts"
          ]
        },
        {
          "title": "Pharmaceutical microbiology",
          "topicIds": [
            "pharmacy-microbiology"
          ],
          "subtopics": [
            "Microbial contamination concepts",
            "Quality risk",
            "Infection prevention",
            "Sterility assurance principles",
            "Safety"
          ]
        },
        {
          "title": "Biopharmaceutics",
          "topicIds": [
            "pharmacy-biopharmaceutics"
          ],
          "subtopics": [
            "Dissolution",
            "Absorption",
            "Bioavailability",
            "Release profiles",
            "Formulation effects"
          ]
        },
        {
          "title": "System pharmacology",
          "topicIds": [],
          "subtopics": [
            "Autonomic and cardiovascular mechanisms",
            "Neural and endocrine mechanisms",
            "Renal and respiratory mechanisms",
            "Antimicrobial concepts",
            "Adverse effects"
          ],
          "related": [
            {
              "name": "System pharmacology",
              "href": "/subjects/pharmacology#year-2"
            }
          ]
        },
        {
          "title": "Quality science",
          "topicIds": [],
          "subtopics": [
            "Sampling principles",
            "Stability",
            "Specifications conceptually",
            "Data integrity",
            "Reproducibility"
          ]
        }
      ],
      "outcome": "Analyze synthetic measurements and explain how formulation properties influence exposure.",
      "practical": "Drug-release, measurement-bias and accuracy/precision labs.",
      "assessment": "Analytical interpretation exam and supervised practical assessment."
    },
    {
      "year": 3,
      "modules": [
        {
          "title": "Industrial pharmacy",
          "topicIds": [
            "pharmacy-industry"
          ],
          "subtopics": [
            "Manufacturing systems overview",
            "Quality management",
            "Process consistency",
            "Stability",
            "Documentation"
          ]
        },
        {
          "title": "Pharmaceutical biotechnology",
          "topicIds": [
            "pharmacy-biotech"
          ],
          "subtopics": [
            "Biologics",
            "Protein stability",
            "Immunogenicity",
            "Analytical characterization concepts",
            "Quality attributes"
          ]
        },
        {
          "title": "Hospital pharmacy",
          "topicIds": [
            "pharmacy-hospital"
          ],
          "subtopics": [
            "Medicine-use systems",
            "Procurement and storage principles",
            "Medication reconciliation",
            "Interprofessional care",
            "Patient safety"
          ]
        },
        {
          "title": "Clinical and pharmaceutical science integration",
          "topicIds": [],
          "subtopics": [
            "Drug disposition",
            "Interactions",
            "Patient variability",
            "Evidence appraisal",
            "Therapeutic monitoring concepts"
          ]
        },
        {
          "title": "Regulatory science",
          "topicIds": [],
          "subtopics": [
            "Quality assurance",
            "Regulatory responsibilities",
            "Risk assessment",
            "Product information",
            "Data integrity"
          ]
        },
        {
          "title": "Research and innovation",
          "topicIds": [],
          "subtopics": [
            "Research design",
            "Statistics",
            "Literature review",
            "Ethical data use",
            "Scientific communication"
          ]
        }
      ],
      "outcome": "Compare pharmaceutical quality systems and analyze fictional medicine-use and product-quality problems.",
      "practical": "Synthetic quality measurements, molecular atlas and medicine-use cases.",
      "assessment": "Quality-system case portfolio and supervised experiential learning assessment."
    },
    {
      "year": 4,
      "modules": [
        {
          "title": "Clinical pharmacy",
          "topicIds": [
            "pharmacy-clinical"
          ],
          "subtopics": [
            "Medication review principles",
            "Reconciliation",
            "Adherence and communication",
            "Evidence appraisal",
            "Monitoring concepts"
          ]
        },
        {
          "title": "Community pharmacy",
          "topicIds": [
            "pharmacy-community"
          ],
          "subtopics": [
            "Health promotion",
            "Patient-centered communication",
            "Referral principles",
            "Medicine information",
            "Public health"
          ]
        },
        {
          "title": "Pharmacy ethics and regulation",
          "topicIds": [
            "pharmacy-ethics"
          ],
          "subtopics": [
            "Professional responsibilities",
            "Consent and confidentiality",
            "Scope of practice",
            "Local regulation",
            "Ethical decision-making"
          ]
        },
        {
          "title": "Pharmacovigilance",
          "topicIds": [
            "pharmacy-safety"
          ],
          "subtopics": [
            "Adverse reaction reporting",
            "Safety signals",
            "Causality limitations",
            "Risk communication",
            "Medication error prevention"
          ]
        },
        {
          "title": "Interprofessional and digital practice",
          "topicIds": [],
          "subtopics": [
            "Team communication",
            "Healthcare information systems",
            "Data privacy",
            "Quality improvement",
            "Safe transitions"
          ]
        },
        {
          "title": "Research and professional capstone",
          "topicIds": [],
          "subtopics": [
            "Clinical or quality question",
            "Literature synthesis",
            "Synthetic data analysis",
            "Reflective portfolio",
            "Supervised experiential evidence"
          ]
        }
      ],
      "outcome": "Evaluate medicine information and construct a safety-focused fictional medication review or quality proposal.",
      "practical": "Fictional reconciliation cases, scientific data labs and evidence appraisal.",
      "assessment": "Mentor-reviewed capstone and authorized experiential assessments; no pharmacist licensure or degree equivalence."
    }
  ]
};
export const curriculumForYear=(subject:SubjectId,year:number)=>CURRICULUM_DESIGN[subject].find(y=>y.year===year);
