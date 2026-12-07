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
  },
  {
    "id": "jhu",
    "name": "Johns Hopkins University",
    "country": "USA",
    "programme": "Genes to Society MD curriculum",
    "role": "Curriculum benchmark",
    "scope": "Integrate genetics, physiology, environment, population risk and organ-system disease.",
    "url": "https://www.hopkinsmedicine.org/som/curriculum/genes-to-society/curriculum",
    "version": "Current public overview; revision date not stated",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "jhu-systems",
    "name": "Johns Hopkins University",
    "country": "USA",
    "programme": "Organ systems foundations",
    "role": "Curriculum benchmark",
    "scope": "Connect cell biology, biochemistry, epidemiology, pathology and pharmacology in each system.",
    "url": "https://www.hopkinsmedicine.org/som/curriculum/genes-to-society/year-one/genes-to-society",
    "version": "Current public course description",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "ucsf",
    "name": "University of California, San Francisco",
    "country": "USA",
    "programme": "Bridges MD curriculum",
    "role": "Curriculum benchmark",
    "scope": "Integrate foundational sciences, clinical learning, inquiry and healthcare improvement.",
    "url": "https://meded.ucsf.edu/current-students/curriculum/bridges-curriculum-overview",
    "version": "Current public overview; launched August 2016",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "ucsd",
    "name": "University of California, San Diego",
    "country": "USA",
    "programme": "Undergraduate biological sciences catalogue",
    "role": "Curriculum benchmark",
    "scope": "Connect molecular, biochemical, cellular, organismal and ecological levels; include microbiology and research.",
    "url": "https://catalog.ucsd.edu/curric/BIOL-ug.html",
    "version": "Current online catalogue; edition not established in retrieved excerpt",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "toronto",
    "name": "University of Toronto",
    "country": "Canada",
    "programme": "MD curriculum",
    "role": "Curriculum benchmark",
    "scope": "Foundations followed by supervised clerkship; integrate science, clinical skills and professional attitudes.",
    "url": "https://md.utoronto.ca/curriculum",
    "version": "Current public programme overview",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "aiims",
    "name": "All India Institute of Medical Sciences, New Delhi",
    "country": "India",
    "programme": "MBBS syllabus listing",
    "role": "Curriculum benchmark",
    "scope": "Use as a historical scope reference only; prioritize current national and institution-specific requirements before detailed alignment.",
    "url": "https://www.aiims.edu/aiims/academic/courses_syllabus.htm",
    "version": "Public listing; latest syllabus revision unconfirmed; older linked syllabus must not be treated as current",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "pgimer",
    "name": "PGIMER Chandigarh",
    "country": "India",
    "programme": "National Institute of Nursing Education programme description",
    "role": "Curriculum benchmark",
    "scope": "Link theoretical nursing education with actual supervised patient care; not an MBBS curriculum benchmark.",
    "url": "https://pgimer.edu.in/PGIMER_PORTAL/PGIMERPORTAL/GlobalPages/JSP/Page_Data.jsp?dep_id=332",
    "version": "Public nursing programme description; revision date not stated",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "jipmer",
    "name": "JIPMER",
    "country": "India",
    "programme": "Official curricula index",
    "role": "Curriculum benchmark",
    "scope": "Map phase-based medicine, nursing and laboratory sciences; verify each syllabus and cohort before detailed implementation.",
    "url": "https://jipmer.edu.in/academics/curriculum",
    "version": "Revised phase-based MBBS entries and 2023 nursing curriculum listed; individual PDFs not audited",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "cmc",
    "name": "Christian Medical College Vellore",
    "country": "India",
    "programme": "Education overview",
    "role": "Curriculum benchmark",
    "scope": "Emphasize patient-centered service, clinical experience and nursing education.",
    "url": "https://www.cmcvellore.edu.in/services/education/",
    "version": "Current public overview; detailed curriculum version not confirmed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "iisc",
    "name": "Indian Institute of Science Bengaluru",
    "country": "India",
    "programme": "BS (Research) Biology major",
    "role": "Curriculum benchmark",
    "scope": "Progressive biological sciences, specialization, research and electives across molecular and cellular disciplines.",
    "url": "https://bs-ug.iisc.ac.in/course-structure/biology",
    "version": "Current public course structure",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "iisc-foundations",
    "name": "Indian Institute of Science Bengaluru",
    "country": "India",
    "programme": "BS (Research) shared curriculum",
    "role": "Curriculum benchmark",
    "scope": "Provide mathematics, physics, chemistry, biology, engineering and environmental science foundations.",
    "url": "https://bs-ug.iisc.ac.in/course-structure/shared-curriculum",
    "version": "Current public course structure",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "sechenov",
    "name": "I.M. Sechenov First Moscow State Medical University",
    "country": "Russia",
    "programme": "General Medicine programme",
    "role": "Curriculum benchmark",
    "scope": "Use six-year programme structure and progression from foundations to professional preparation.",
    "url": "https://international.sechenov.ru/directions/general-medicine/en",
    "version": "2026/27 programme page; not a full course-by-course cohort audit",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "pirogov",
    "name": "Pirogov Russian National Research Medical University",
    "country": "Russia",
    "programme": "General Medicine educational programme documents",
    "role": "Curriculum benchmark",
    "scope": "Include biomedical sciences, clinical specialties and documented practical assessment.",
    "url": "https://rsmu.ru/academics/undergraduate/general-medicine/ld-oop/",
    "version": "2026 programme documents listed; individual plans not audited",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "kazan",
    "name": "Kazan Federal University",
    "country": "Russia",
    "programme": "Life sciences and medicine undergraduate/specialist programmes",
    "role": "Curriculum benchmark",
    "scope": "General medicine and foundational biology as complementary scope references.",
    "url": "https://eng.kpfu.ru/bachelor-specialist-programs/life-sciences-and-medicine-bachelor-programs/",
    "version": "Current English programme listing; detailed plan version not established",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "perm",
    "name": "Perm State Medical University named after E.A. Wagner",
    "country": "Russia",
    "programme": "Educational programme documents",
    "role": "Curriculum benchmark",
    "scope": "Six-year General Medicine and supervised practice plans; nursing as separate programme.",
    "url": "https://www.psma.ru/en/novosti/89-obrazovanie/3276-tablitsa-obrazovanie.html",
    "version": "Official listing dated 13 December 2024; later detailed plan not confirmed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "kursk",
    "name": "Kursk State Medical University",
    "country": "Russia",
    "programme": "General Medicine 31.05.01 programme",
    "role": "Curriculum benchmark",
    "scope": "Map basic sciences, clinical specialties, practical education and assessment.",
    "url": "https://vc.kurskmed.com/sveden/education/programs/lechebnoe-delo-31.05.01.html",
    "version": "Public six-year programme listing; includes 2025 materials and 2026–27 calendar; individual plans not audited",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "nus-med",
    "name": "National University of Singapore",
    "country": "Singapore",
    "programme": "Medicine and nursing undergraduate bulletin",
    "role": "Curriculum benchmark",
    "scope": "Integrated body systems, clinical progression, nursing and common healthcare competencies.",
    "url": "https://www.nus.edu.sg/nusbulletin/ay202627/programmes/yong-loo-lin-school-of-medicine-including-nursing/undergraduate-education/",
    "version": "AY2026/27 bulletin",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "nus-pharm",
    "name": "National University of Singapore",
    "country": "Singapore",
    "programme": "Science undergraduate bulletin",
    "role": "Curriculum benchmark",
    "scope": "Pharmacy, pharmaceutical science and life science foundations; experiential and research learning.",
    "url": "https://www.nus.edu.sg/nusbulletin/ay202627/programmes/faculty-of-science/undergraduate-education/",
    "version": "AY2026/27 bulletin",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "nus-ipe",
    "name": "National University of Singapore",
    "country": "Singapore",
    "programme": "Common Curriculum for Healthcare Professional Education",
    "role": "Curriculum benchmark",
    "scope": "Interprofessional learning across medicine, nursing, pharmacy, dentistry and public health.",
    "url": "https://medicine.nus.edu.sg/prospective-students/bachelor-of-medicine-and-bachelor-of-surgery-mbbs/nus-common-curriculum-for-health-professional-education/",
    "version": "Introduced August 2023; current public description",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "peking",
    "name": "Peking University Health Science Center",
    "country": "China",
    "programme": "Clinical medicine international programme curriculum",
    "role": "Curriculum benchmark",
    "scope": "Natural and medical sciences, clinical specialty courses, clerkship and electives.",
    "url": "https://oic.bjmu.edu.cn/lxby/zyml/d7bc2113cdfb40c7931eb48b62520aaf.htm",
    "version": "Official page published November 2026",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "tsinghua",
    "name": "Tsinghua University",
    "country": "China",
    "programme": "Medical curriculum",
    "role": "Curriculum benchmark",
    "scope": "Natural and social sciences, life sciences, clinical medicine and interdisciplinary research.",
    "url": "https://www.med.tsinghua.edu.cn/en/info/1063/1365.htm",
    "version": "Current public programme overview; revision date not confirmed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "tsinghua-pharm",
    "name": "Tsinghua University",
    "country": "China",
    "programme": "Pharmaceutical sciences undergraduate education",
    "role": "Curriculum benchmark",
    "scope": "Integrate biology, chemistry, engineering, pharmaceutical sciences and data science.",
    "url": "https://www.med.tsinghua.edu.cn/en/info/1059/1385.htm",
    "version": "Current public programme overview",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "zhejiang",
    "name": "Zhejiang University",
    "country": "China",
    "programme": "International medical school curriculum",
    "role": "Curriculum benchmark",
    "scope": "Connect scientific knowledge to clinical specialties and patient communication.",
    "url": "https://ism.zju.edu.cn/Curriculum/list.htm",
    "version": "Public course descriptions; cohort/version not established",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "sjtu",
    "name": "Shanghai Jiao Tong University School of Medicine",
    "country": "China",
    "programme": "International English-taught MBBS training plan",
    "role": "Curriculum benchmark",
    "scope": "Integrate scientific and academic competence, clinical proficiency, ethics and population health.",
    "url": "https://www.shsmu.edu.cn/iso/ENGLISH/Policies/Teaching_Management.htm",
    "version": "2025 six-year MBBS programme listed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "science-tokyo",
    "name": "Institute of Science Tokyo",
    "country": "Japan",
    "programme": "Medical and dental education policies",
    "role": "Curriculum benchmark",
    "scope": "Use programme-level educational policies; verify year-level courses before detailed alignment.",
    "url": "https://www.isct.ac.jp/en/011/education/policy/medical-and-dental-science",
    "version": "Current policy index; detailed Japanese documents not audited",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "yonsei",
    "name": "Yonsei University College of Medicine",
    "country": "South Korea",
    "programme": "Year-by-year curriculum index",
    "role": "Curriculum benchmark",
    "scope": "Use year-based medical curriculum structure as a reference; detailed Korean syllabus review pending.",
    "url": "https://medicine.yonsei.ac.kr/medicine/education/college/grade-curriculum.do",
    "version": "CDP2023 curriculum download listed; later edition not confirmed",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML page or catalogue listing reviewed; no individual linked PDF audit, no formal validation"
  },
  {
    "id": "kgumsb-programmes",
    "name": "Khesar Gyalpo University of Medical Sciences of Bhutan (KGUMSB)",
    "country": "Bhutan",
    "programme": "Programmes Offered",
    "role": "National curriculum scope benchmark",
    "scope": "Official programme list: MBBS five years; BSc Nursing and Midwifery four years; Diploma in Pharmacy three years; in-service Bachelor in Medical Laboratory Science and Bachelor in Public Health two years each. MedRig durations are study pathways, not equivalent qualifications.",
    "url": "https://www.kgumsb.edu.bt/?page_id=20225",
    "version": "Current public programme listing; revision date not stated",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML source verified; detailed curriculum documents not audited; no formal evaluation"
  },
  {
    "id": "kgumsb-mbbs",
    "name": "KGUMSB Faculty of Undergraduate Medicine",
    "country": "Bhutan",
    "programme": "Integrated MBBS curriculum and faculty milestones",
    "role": "National medical education benchmark",
    "scope": "Integrated curriculum approved February 2024; orientation description includes ethics, communication, Bhutanese values and local health system. Full module-by-module syllabus and any separate internship requirements not verified.",
    "url": "https://www.fougm.edu.bt/?page_id=60",
    "version": "February 2024 curriculum approval; public milestone page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML source verified; detailed curriculum documents not audited; no formal evaluation"
  },
  {
    "id": "kgumsb-fnph",
    "name": "KGUMSB Faculty of Nursing and Public Health",
    "country": "Bhutan",
    "programme": "Nursing, public health and allied health education",
    "role": "National nursing and allied health scope benchmark",
    "scope": "Constituent faculty describes diploma, bachelor and specialty certificate programmes; use for local context and programme-level scope, not evidence of detailed course equivalence.",
    "url": "https://www.kgumsb.edu.bt/?page_id=20684",
    "version": "Current public faculty description; revision date not stated",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML source verified; detailed curriculum documents not audited; no formal evaluation"
  },
  {
    "id": "kgumsb-module-qa",
    "name": "KGUMSB Academic Affairs",
    "country": "Bhutan",
    "programme": "Notification on curriculum module requirements",
    "role": "National academic quality benchmark",
    "scope": "Prescribed curriculum module requirements must be fulfilled before examinations at constituent faculties and affiliated institutes. Inform MedRig's future prerequisite and assessment design without claiming institutional compliance.",
    "url": "https://www.kgumsb.edu.bt/?p=242496",
    "version": "30 June 2026 notification",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML source verified; detailed curriculum documents not audited; no formal evaluation"
  },
  {
    "id": "kgumsb-admissions",
    "name": "KGUMSB Admissions",
    "country": "Bhutan",
    "programme": "Admission criteria for July 2026 and July 2027",
    "role": "National programme availability context",
    "scope": "Current intake context; admission criteria do not establish detailed curriculum coverage or authorization of MedRig.",
    "url": "https://www.kgumsb.edu.bt/?page_id=21156",
    "version": "July 2026 and July 2027 intake",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official public HTML source verified; detailed curriculum documents not audited; no formal evaluation"
  },
  {
    "id": "asm-curriculum",
    "name": "American Society for Microbiology",
    "role": "Undergraduate curriculum guidance",
    "scope": "Microbial literacy, conceptual understanding and scientific reasoning; actual practical competence requires supervised work.",
    "url": "https://asm.org/guideline/asm-curriculum-guidelines-for-undergraduate-microb",
    "version": "2024 guidelines",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official overview consulted; full document not audited"
  },
  {
    "id": "asbmb-curriculum",
    "name": "American Society for Biochemistry and Molecular Biology",
    "role": "Undergraduate disciplinary benchmark",
    "scope": "Conceptual understanding, laboratory experience, scientific communication and assessment; no MedRig accreditation.",
    "url": "https://www.asbmb.org/education/accreditation/characteristics",
    "version": "Current public characteristics page",
    "checkedOn": "2026-12-07",
    "reviewScope": "Official page consulted; not a formal accreditation audit"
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
