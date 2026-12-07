import type {SubjectId} from "@/lib/content-types";
export const BENCHMARKS=[
  {
    "id": "mit",
    "name": "MIT OpenCourseWare — Genetics",
    "role": "Curriculum benchmark",
    "scope": "Molecular genetics and biological reasoning; not endorsement.",
    "url": "https://ocw.mit.edu/courses/7-03-genetics-fall-2004/"
  },
  {
    "id": "mit-bio",
    "name": "MIT Biology catalogue",
    "role": "Curriculum benchmark",
    "scope": "Biochemistry, genetics and molecular biology coverage.",
    "url": "https://catalog.mit.edu/schools/science/biology/"
  },
  {
    "id": "hms",
    "name": "Harvard Medical School — Genetics Fundamentals",
    "role": "Curriculum benchmark",
    "scope": "Biomedical mechanisms and clinical applications.",
    "url": "https://learn.hms.harvard.edu/programs/genetics-fundamentals"
  },
  {
    "id": "harvard",
    "name": "Harvard MCB course catalogue",
    "role": "Curriculum benchmark",
    "scope": "Molecular and cellular biology, biochemistry and microscopy.",
    "url": "https://www.mcb.harvard.edu/undergraduate/molecular-and-cellular-biology-mcb/courses/"
  },
  {
    "id": "stanford",
    "name": "Stanford Teaching Commons",
    "role": "Learning design",
    "scope": "Observable learning outcomes and Bloom's taxonomy.",
    "url": "https://teachingcommons.stanford.edu/teaching-guides/foundations-course-design/course-planning/creating-learning-outcomes"
  },
  {
    "id": "stanford-md",
    "name": "Stanford MD learning outcomes",
    "role": "Curriculum benchmark",
    "scope": "Medical competencies and discovery; no equivalence to MD.",
    "url": "https://bulletin.stanford.edu/programs/graduate/medicine/doctor-of-medicine/learning-outcomes"
  },
  {
    "id": "ace",
    "name": "ACE Learning Evaluations",
    "role": "Potential credit evaluation",
    "scope": "External review of eligible nontraditional courses; credit recommendations are not accreditation or guaranteed transfer.",
    "url": "https://www.acenet.edu/Programs-Services/Pages/Credit-Transcripts/Evaluation-Standards.aspx"
  },
  {
    "id": "nccrs",
    "name": "NCCRS",
    "role": "Potential credit evaluation",
    "scope": "Independent course evaluation; receiving institutions decide whether to award credit.",
    "url": "https://www.nationalccrs.org/about/process"
  },
  {
    "id": "whed",
    "name": "WHED / IAU",
    "role": "Institutional information",
    "scope": "Directory of recognized institutions, not course accreditation.",
    "url": "https://iau.global/whed"
  },
  {
    "id": "usde",
    "name": "U.S. Department of Education",
    "role": "Accreditor recognition",
    "scope": "DAPIP lists recognized accreditation information; department does not accredit this platform.",
    "url": "https://ope.ed.gov/dapip/"
  },
  {
    "id": "chea",
    "name": "CHEA",
    "role": "Accreditor recognition",
    "scope": "Recognizes accrediting organizations; not a course approval pathway.",
    "url": "https://www.chea.org/search-accreditors-results-table?field_accreditor_type=All"
  },
  {
    "id": "enic",
    "name": "UK ENIC",
    "role": "Qualification comparability",
    "scope": "Evaluates qualifications, not standalone learning-platform approval.",
    "url": "https://www.enic.org.uk/individuals/statement-of-comparability"
  },
  {
    "id": "nmc",
    "name": "NMC / UGMEB India",
    "role": "Medical curriculum benchmark",
    "scope": "Undergraduate medical education competencies and assessment; not MBBS recognition for MedRig.",
    "url": "https://nmc.org.in/page/information-desk-for-colleges-ug-curriculum"
  },
  {
    "id": "lcme",
    "name": "LCME / AAMC",
    "role": "Medical program accreditation",
    "scope": "Eligible MD programs; AMA and AAMC co-sponsor LCME, which decides independently.",
    "url": "https://www.aamc.org/medical-school-accreditation"
  },
  {
    "id": "coca",
    "name": "COCA",
    "role": "Osteopathic program accreditation",
    "scope": "Colleges of osteopathic medicine; not standalone course accreditation.",
    "url": "https://osteopathic.org/accreditation/"
  },
  {
    "id": "acgme",
    "name": "ACGME",
    "role": "Graduate medical education",
    "scope": "Residency and fellowship accreditation; not undergraduate course accreditation.",
    "url": "https://www.acgme.org/about/physician-education/"
  },
  {
    "id": "wfme",
    "name": "WFME",
    "role": "Medical education standards",
    "scope": "Benchmarks across medical training; recognition applies to accrediting agencies, not MedRig.",
    "url": "https://wfme.org/standards/"
  },
  {
    "id": "wfme-rec",
    "name": "WFME recognition programme",
    "role": "Accreditor recognition",
    "scope": "WFME recognizes eligible accrediting agencies, not individual medical schools.",
    "url": "https://wfme.org/recognition/bme-recognition/"
  },
  {
    "id": "edmo",
    "name": "EDMO (European Digital Media Observatory)",
    "role": "Media literacy reference only",
    "scope": "Not a higher education accreditor; another organization with this acronym would require identification.",
    "url": "https://edmo.eu/about-us/edmoeu/"
  },
  {
    "id": "aacn",
    "name": "AACN Essentials",
    "role": "Nursing competency benchmark",
    "scope": "Observable nursing competencies; supervised performance requires qualified assessment.",
    "url": "https://www.aacnnursing.org/essentials/tool-kit/domains-concepts"
  },
  {
    "id": "acpe",
    "name": "ACPE",
    "role": "Pharmacy degree benchmark",
    "scope": "Professional PharmD program accreditation; no standalone MedRig degree equivalence.",
    "url": "https://www.acpe-accredit.org/program/pharmd-program-accreditation/"
  },
  {
    "id": "bqpca",
    "name": "BQPCA / HEQC Bhutan",
    "role": "Local quality assurance",
    "scope": "Consult for applicable institutional and qualification requirements in Bhutan.",
    "url": "https://bqpca.education.gov.bt/higher-education-quality-council/"
  },
  {
    "id": "mhpc",
    "name": "BQPCA / Medical and Health Professionals Council",
    "role": "Professional regulation",
    "scope": "Consult regarding regulated health-professional education and practice.",
    "url": "https://bqpca.education.gov.bt/medical-and-health-professionals-council/"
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
