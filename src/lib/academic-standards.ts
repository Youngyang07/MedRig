import type {SubjectId} from "@/lib/content-types";
export const BENCHMARKS=[
  {
    "id": "mit",
    "name": "MIT Biology major requirements",
    "role": "Curriculum benchmark",
    "scope": "Current undergraduate biology requirements; scientific foundations and depth; not endorsement.",
    "url": "https://biology.mit.edu/undergraduate/biology-major-and-minor-requirements/",
    "version": "Current official page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "mit-bio",
    "name": "MIT Biology catalogue",
    "role": "Curriculum benchmark",
    "scope": "Molecular, cellular and organismal biology, genetics and biochemistry.",
    "url": "https://catalog.mit.edu/schools/science/biology/",
    "version": "2026–27 catalogue context",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "mit-be",
    "name": "MIT Biological Engineering Course 20",
    "role": "Curriculum benchmark",
    "scope": "Core chemistry, physics, calculus, genetics, cell biology, thermodynamics, computing, laboratory measurement, communication and senior design.",
    "url": "https://be.mit.edu/undergraduate-program/major-degree-requirements/",
    "version": "Current official requirements",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "hms",
    "name": "Harvard Medical School Pathways and HST",
    "role": "Curriculum benchmark",
    "scope": "Preclerkship and clerkship progression, examinations and clinical training.",
    "url": "https://medstudenthandbook.hms.harvard.edu/103-course-and-examination-requirements-md-degree-new-pathway-pathways-and-hst",
    "version": "Current handbook page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "harvard",
    "name": "Harvard Molecular and Cellular Biology",
    "role": "Curriculum benchmark",
    "scope": "Progressive science courses, literature appraisal, laboratory research and thesis options.",
    "url": "https://www.mcb.harvard.edu/undergraduate/molecular-and-cellular-biology-mcb/requirements/",
    "version": "Current official requirements",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "stanford",
    "name": "Stanford Teaching Commons",
    "role": "Learning design",
    "scope": "Observable outcomes, action verbs and assessment alignment.",
    "url": "https://teachingcommons.stanford.edu/teaching-guides/foundations-course-design/course-planning/creating-learning-outcomes",
    "version": "Current official page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "stanford-md",
    "name": "Stanford Discovery Curriculum",
    "role": "Curriculum benchmark",
    "scope": "Integrated biomedical and behavioral science, early clinical experience, clerkship and scholarship; not degree equivalence.",
    "url": "https://med.stanford.edu/md/discovery-curriculum.html",
    "version": "Current official description; schematic listed separately",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "stanford-bio",
    "name": "Stanford Biology undergraduate requirements",
    "role": "Curriculum benchmark",
    "scope": "Foundations, chemistry, quantitative prerequisites, lab work, specialized pathways, writing and capstone.",
    "url": "https://biology.stanford.edu/academics/undergraduate-program/undergraduate-major-biology",
    "version": "2026–27 checklists listed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "ace",
    "name": "ACE Learning Evaluations",
    "role": "Potential credit evaluation",
    "scope": "Review for eligible nontraditional learning; institutions decide credit acceptance.",
    "url": "https://www.acenet.edu/Programs-Services/Pages/Credit-Transcripts/Evaluation-Standards.aspx",
    "version": "Current official page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "nccrs",
    "name": "National College Credit Recommendation Service",
    "role": "Potential credit evaluation",
    "scope": "Formal instruction, qualified personnel, assessment and identity assurance for online learning; no evaluation submitted.",
    "url": "https://www.nationalccrs.org/about/process",
    "version": "Current official process",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "whed",
    "name": "WHED / IAU",
    "role": "Institutional information",
    "scope": "Directory of qualifying recognized degree-conferring institutions; not accreditation of courses.",
    "url": "https://whed.net/home.html",
    "version": "Current official criteria",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "usde",
    "name": "U.S. Department of Education",
    "role": "Accreditor recognition",
    "scope": "Recognized agencies and accreditation information; not direct accreditation of MedRig.",
    "url": "https://www.ed.gov/laws-and-policy/higher-education-laws-and-policy/college-accreditation",
    "version": "Current official page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "chea",
    "name": "CHEA",
    "role": "Accreditor recognition",
    "scope": "Directory of recognized accrediting organizations; not direct course approval.",
    "url": "https://www.chea.org/chea-and-usde-recognized-accrediting-organizations",
    "version": "Current recognition chart; 2025 CHEA standards referenced",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "enic",
    "name": "UK ENIC",
    "role": "Qualification comparability",
    "scope": "Comparison of awarded qualifications; not platform accreditation or licensing.",
    "url": "https://www.enic.org.uk/individuals/statement-of-comparability",
    "version": "Current official service",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "nmc",
    "name": "NMC / UGMEB India",
    "role": "Medical curriculum benchmark",
    "scope": "CBME competency-based undergraduate medical education. Regulatory listing reviewed, not an element-by-element review of the complete curriculum.",
    "url": "https://oldnmc.nmc.org.in/rules-regulations-nmc/",
    "version": "CBME revised 12 September 2024",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "lcme",
    "name": "LCME",
    "role": "MD program accreditation",
    "scope": "Eligible medical degree programs; standards and policies, not standalone online study accreditation.",
    "url": "https://lcme.org/publications/",
    "version": "2026–27 cycle; publications change notice 15 April 2026",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "ama",
    "name": "American Medical Association / AAMC",
    "role": "Professional education / LCME sponsorship",
    "scope": "LCME independently sets standards and makes accreditation decisions; AMA sponsorship is not course approval.",
    "url": "https://www.aamc.org/medical-school-accreditation",
    "version": "Current official AAMC explanation",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "coca",
    "name": "Commission on Osteopathic College Accreditation",
    "role": "DO program accreditation",
    "scope": "Standards for new, developing and continuing osteopathic medical colleges. DO-specific requirements not imported as MBBS equivalents.",
    "url": "https://osteopathic.org/accreditation/standards/",
    "version": "2026 standards",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "acgme",
    "name": "ACGME",
    "role": "Postgraduate medical education",
    "scope": "Residency and fellowship requirements; professional transition reference only, not undergraduate accreditation.",
    "url": "https://www.acgme.org/programs-and-institutions/programs/common-program-requirements/",
    "version": "July 1, 2026 requirements; check applicable specialty and effective date",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "wfme",
    "name": "WFME basic medical education",
    "role": "Medical education quality framework",
    "scope": "Principles-based contextual quality framework; not a universal syllabus.",
    "url": "https://wfme.org/standards/bme/",
    "version": "2020 third edition",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "wfme-rec",
    "name": "WFME recognition programme",
    "role": "Accreditor recognition",
    "scope": "Recognition of eligible accreditation agencies rather than individual schools or platforms.",
    "url": "https://wfme.org/recognition/bme-recognition/bme-recognition-criteria/",
    "version": "Criteria effective January 1, 2025",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "wfme-ddl",
    "name": "WFME distributed and distance learning",
    "role": "Digital medical education framework",
    "scope": "Evaluate delivery, educational design, resources, support and assessment alongside basic medical standards.",
    "url": "https://wfme.org/about-wfme/further-projects/distributed-and-distance-learning/",
    "version": "2021 standards",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "edmo",
    "name": "European Digital Media Observatory (EDMO)",
    "role": "Media literacy only",
    "scope": "EU disinformation and media literacy initiative, not a higher education accreditation body. If another EDMO is intended, obtain its legal name.",
    "url": "https://edmo.eu/about-us/edmoeu/our-vision-and-mission/",
    "version": "Current official mission",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "aacn",
    "name": "AACN Essentials",
    "role": "Nursing competency benchmark",
    "scope": "Competency-based nursing education; simulation supplements, does not establish clinical competency.",
    "url": "https://www.aacnnursing.org/essentials",
    "version": "2026 edition announced April 2026",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "ccne",
    "name": "CCNE accreditation standards",
    "role": "Nursing program accreditation",
    "scope": "Baccalaureate and graduate nursing program standards; maintain effective-date distinction.",
    "url": "https://www.aacnnursing.org/ccne-accreditation/accreditation-resources/standards-procedures-guidelines",
    "version": "2024 standards through Dec 31 2026; revised 2026 standards effective Jan 1 2027",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "acpe",
    "name": "ACPE PharmD program accreditation",
    "role": "Pharmacy program benchmark",
    "scope": "Professional pharmacy program accreditation and outcomes; not equivalence to four-year pharmacy learning pathway.",
    "url": "https://www.acpe-accredit.org/program/pharmd-program-accreditation/",
    "version": "Standards effective July 1 2025",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "acpe-international",
    "name": "ACPE International Services",
    "role": "International pharmacy education benchmark",
    "scope": "International evaluation framework, separate from US PharmD accreditation.",
    "url": "https://www.acpe-accredit.org/program/international-services-program/",
    "version": "Current official program page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "bqpca",
    "name": "BQPCA / Higher Education Quality Council Bhutan",
    "role": "Local quality assurance",
    "scope": "Institutional accreditation, qualification recognition and academic quality; consult authority for eligibility.",
    "url": "https://bqpca.education.gov.bt/higher-education-quality-council/",
    "version": "BQF 2023; 2026 institutional accreditation resources listed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  },
  {
    "id": "mhpc",
    "name": "BQPCA / Medical and Health Professionals Council",
    "role": "Professional regulation",
    "scope": "Regulation of health professional education, qualifications and practice in Bhutan.",
    "url": "https://bqpca.education.gov.bt/medical-and-health-professionals-council/",
    "version": "Current official council page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public page / listing; no formal evaluation"
  }
];
export interface CourseOutcome {id:string;level:string;objective:string;evidence:string;href:string|null;status:string}
export const COURSE_OUTCOMES:Record<SubjectId,CourseOutcome[]>={
  "anatomy": [
    {
      "id": "anatomy-CLO-1",
      "level": "Remember",
      "objective": "Identify major anatomical structures and their spatial relationships.",
      "evidence": "Labelled structure identification",
      "href": "/models",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "anatomy-CLO-2",
      "level": "Understand",
      "objective": "Explain how alveolar barrier architecture supports diffusion.",
      "evidence": "Annotated explanation",
      "href": "/subjects/anatomy#entry-alveolar-barrier",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "anatomy-CLO-3",
      "level": "Apply",
      "objective": "Predict the qualitative effect of altered diffusion distance.",
      "evidence": "Gas exchange simulation",
      "href": "/physiology/gas-exchange",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "anatomy-CLO-4",
      "level": "Analyze",
      "objective": "Compare epithelial architectures and relate them to function.",
      "evidence": "Tissue comparison",
      "href": "/histology",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "anatomy-CLO-5",
      "level": "Evaluate",
      "objective": "Justify a structure–function interpretation using a cited anatomical source.",
      "evidence": "Faculty-scored written response",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "anatomy-CLO-6",
      "level": "Create",
      "objective": "Construct an annotated structure–function diagram with source attribution.",
      "evidence": "Faculty-scored diagram",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "mbbs": [
    {
      "id": "mbbs-CLO-1",
      "level": "Remember",
      "objective": "Identify mechanisms of anemia and common biomedical terms.",
      "evidence": "Knowledge check",
      "href": "/subjects/mbbs#entry-mechanism-anemia",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "mbbs-CLO-2",
      "level": "Understand",
      "objective": "Explain how hemoglobin concentration contributes to oxygen content.",
      "evidence": "Mechanistic explanation",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "mbbs-CLO-3",
      "level": "Apply",
      "objective": "Use a fictional case to distinguish saturation from oxygen content.",
      "evidence": "Case question",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "mbbs-CLO-4",
      "level": "Analyze",
      "objective": "Relate a molecular abnormality to cellular and clinical manifestations.",
      "evidence": "Case analysis",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "mbbs-CLO-5",
      "level": "Evaluate",
      "objective": "Appraise competing mechanistic explanations using evidence and limitations.",
      "evidence": "Faculty-scored case analysis",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "mbbs-CLO-6",
      "level": "Create",
      "objective": "Construct an evidence-linked explanation of a fictional disease mechanism.",
      "evidence": "Faculty-scored presentation",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "nursing": [
    {
      "id": "nursing-CLO-1",
      "level": "Remember",
      "objective": "Identify relevant oxygenation observations and measurement limitations.",
      "evidence": "Recall questions",
      "href": "/subjects/nursing#entry-oxygen-assessment-concept",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "nursing-CLO-2",
      "level": "Understand",
      "objective": "Explain why saturation is not hemoglobin concentration.",
      "evidence": "Written explanation",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "nursing-CLO-3",
      "level": "Apply",
      "objective": "Interpret a fictional oxygenation observation without inferring diagnosis.",
      "evidence": "Case question",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "nursing-CLO-4",
      "level": "Analyze",
      "objective": "Differentiate measurement artifacts from physiological explanations in a supplied vignette.",
      "evidence": "Faculty-scored case",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "nursing-CLO-5",
      "level": "Evaluate",
      "objective": "Justify safe escalation and communication in a supervised scenario.",
      "evidence": "Supervised assessment",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "nursing-CLO-6",
      "level": "Create",
      "objective": "Prepare a structured fictional handover using supplied observations.",
      "evidence": "Faculty-scored handover",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "biochemistry": [
    {
      "id": "biochemistry-CLO-1",
      "level": "Remember",
      "objective": "Identify major metabolic intermediates and cofactors.",
      "evidence": "Recall quiz",
      "href": "/quiz",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biochemistry-CLO-2",
      "level": "Understand",
      "objective": "Explain the roles of electron carriers and the proton gradient.",
      "evidence": "Animation and explanation",
      "href": "/animations/biochemistry/electron-transport",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biochemistry-CLO-3",
      "level": "Apply",
      "objective": "Predict enzyme velocity changes using a specified kinetic model.",
      "evidence": "Enzyme simulation",
      "href": "/simulations/biochemistry/enzyme-kinetics",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biochemistry-CLO-4",
      "level": "Analyze",
      "objective": "Compare oxygen binding and protein structure relationships.",
      "evidence": "Structure and case comparison",
      "href": "/subjects/biochemistry#entry-haem-structure",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biochemistry-CLO-5",
      "level": "Evaluate",
      "objective": "Critique the assumptions of a simplified biochemical model.",
      "evidence": "Faculty-scored critique",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "biochemistry-CLO-6",
      "level": "Create",
      "objective": "Construct a balanced pathway map with citations and energy accounting.",
      "evidence": "Faculty-scored pathway map",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "genetics": [
    {
      "id": "genetics-CLO-1",
      "level": "Remember",
      "objective": "Identify complementary bases and chromosome terminology.",
      "evidence": "Labelled diagram",
      "href": "/subjects/genetics#entry-dna-structure",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "genetics-CLO-2",
      "level": "Understand",
      "objective": "Explain transcription and translation directionality.",
      "evidence": "Animation",
      "href": "/animations/genetics/transcription",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "genetics-CLO-3",
      "level": "Apply",
      "objective": "Calculate expected offspring genotype proportions for a simple cross.",
      "evidence": "Punnett simulation",
      "href": "/simulations/genetics/punnett-square",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "genetics-CLO-4",
      "level": "Analyze",
      "objective": "Relate an HBB missense variant to protein and cell effects.",
      "evidence": "Case analysis",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "genetics-CLO-5",
      "level": "Evaluate",
      "objective": "Appraise uncertainty in a hypothetical genetic interpretation.",
      "evidence": "Faculty-scored evidence critique",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "genetics-CLO-6",
      "level": "Create",
      "objective": "Construct an annotated inheritance or gene-expression model.",
      "evidence": "Faculty-scored diagram",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "biotechnology": [
    {
      "id": "biotechnology-CLO-1",
      "level": "Remember",
      "objective": "Identify core molecular methods and their purposes.",
      "evidence": "Quiz",
      "href": "/quiz",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biotechnology-CLO-2",
      "level": "Understand",
      "objective": "Explain conceptual nucleic acid amplification and antigen recognition.",
      "evidence": "Animation",
      "href": "/animations/biotechnology/pcr-concept",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biotechnology-CLO-3",
      "level": "Apply",
      "objective": "Interpret a synthetic conceptual assay result using supplied assumptions.",
      "evidence": "Faculty-scored synthetic exercise",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "biotechnology-CLO-4",
      "level": "Analyze",
      "objective": "Differentiate structural and functional characterization of biologics.",
      "evidence": "Lesson and explanation",
      "href": "/subjects/biotechnology#entry-biologic-structure-quality",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "biotechnology-CLO-5",
      "level": "Evaluate",
      "objective": "Critique a fictional evidence package for biological activity.",
      "evidence": "Faculty-scored critique",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "biotechnology-CLO-6",
      "level": "Create",
      "objective": "Design a high-level, non-operational quality evidence plan for an abstract biologic.",
      "evidence": "Faculty-scored proposal",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "microbiology": [
    {
      "id": "microbiology-CLO-1",
      "level": "Remember",
      "objective": "Identify major microbial structures and terminology.",
      "evidence": "Labelled lesson",
      "href": "/subjects/microbiology",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "microbiology-CLO-2",
      "level": "Understand",
      "objective": "Compare typical Gram-positive and Gram-negative envelope architecture.",
      "evidence": "Comparison diagram",
      "href": "/subjects/microbiology#entry-envelope-selectivity",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "microbiology-CLO-3",
      "level": "Apply",
      "objective": "Interpret supplied synthetic microscopy observations.",
      "evidence": "Faculty-scored interpretation",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "microbiology-CLO-4",
      "level": "Analyze",
      "objective": "Relate envelope features to selective target concepts without inferring susceptibility.",
      "evidence": "Written analysis",
      "href": "/subjects/microbiology#entry-envelope-selectivity",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "microbiology-CLO-5",
      "level": "Evaluate",
      "objective": "Assess limitations of a fictional diagnostic result.",
      "evidence": "Faculty-scored critique",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "microbiology-CLO-6",
      "level": "Create",
      "objective": "Construct a conceptual classification map from supplied nonhazardous teaching examples.",
      "evidence": "Faculty-scored map",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "pharmacology": [
    {
      "id": "pharmacology-CLO-1",
      "level": "Remember",
      "objective": "Define affinity, efficacy and potency.",
      "evidence": "Knowledge check",
      "href": "/subjects/pharmacology#entry-affinity-efficacy",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacology-CLO-2",
      "level": "Understand",
      "objective": "Explain ADME and determinants of half-life.",
      "evidence": "Mechanistic explanation",
      "href": "/subjects/pharmacology#entry-pharmacology-kinetics-lesson",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacology-CLO-3",
      "level": "Apply",
      "objective": "Calculate equilibrium occupancy in an idealized binding model.",
      "evidence": "Receptor simulator",
      "href": "/simulations/pharmacology/pharmacology-dynamics-lesson",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacology-CLO-4",
      "level": "Analyze",
      "objective": "Distinguish equal occupancy from equal functional response.",
      "evidence": "Case analysis",
      "href": "/cases",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacology-CLO-5",
      "level": "Evaluate",
      "objective": "Critique assumptions of a normalized pharmacokinetic model.",
      "evidence": "Faculty-scored critique",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "pharmacology-CLO-6",
      "level": "Create",
      "objective": "Construct a nonclinical comparison of hypothetical concentration–response curves.",
      "evidence": "Faculty-scored graph",
      "href": null,
      "status": "assessment development required"
    }
  ],
  "pharmacy": [
    {
      "id": "pharmacy-CLO-1",
      "level": "Remember",
      "objective": "Identify major dosage-form and quality terms.",
      "evidence": "Recall quiz",
      "href": "/subjects/pharmacy",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacy-CLO-2",
      "level": "Understand",
      "objective": "Distinguish dissolution, absorption and systemic exposure.",
      "evidence": "Explanation",
      "href": "/subjects/pharmacy#entry-release-exposure",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacy-CLO-3",
      "level": "Apply",
      "objective": "Interpret normalized release profiles without recommending a dose.",
      "evidence": "Release simulator",
      "href": "/simulations/pharmacy/pharmacy-biopharmaceutics-lesson",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacy-CLO-4",
      "level": "Analyze",
      "objective": "Differentiate in vitro release from plasma concentration–time measurements.",
      "evidence": "Written comparison",
      "href": "/subjects/pharmacy#entry-release-exposure",
      "status": "learning activity available; mastery unverified"
    },
    {
      "id": "pharmacy-CLO-5",
      "level": "Evaluate",
      "objective": "Critique a fictional medication-quality evidence summary.",
      "evidence": "Faculty-scored review",
      "href": null,
      "status": "assessment development required"
    },
    {
      "id": "pharmacy-CLO-6",
      "level": "Create",
      "objective": "Construct a patient-centered communication plan for a fictional case under supervision.",
      "evidence": "Faculty-scored communication task",
      "href": null,
      "status": "assessment development required"
    }
  ]
};
export const COURSE_BENCHMARKS:Record<SubjectId,string[]>={"anatomy":["harvard","stanford-md","wfme"],"mbbs":["hms","stanford-md","nmc","lcme","wfme"],"nursing":["aacn","mhpc"],"biochemistry":["mit-bio","harvard"],"genetics":["mit","hms"],"biotechnology":["mit-bio","harvard"],"microbiology":["mit-bio","harvard"],"pharmacology":["hms","nmc","acpe"],"pharmacy":["acpe","mhpc"]};
export const REVIEW_REQUIREMENTS=["Versioned course syllabus and prerequisites","Outcome-to-assessment crosswalk and rubrics","Verified references and scientific asset provenance","Documented workload and delivery methods","Qualified independent faculty review and correction log","Assessment validity, integrity and accessibility","Durable learner records and privacy controls","External application and written decision where eligible"];
