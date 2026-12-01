import type { Subject, Topic } from "@/lib/content-types";

const molecular: Topic = {
  id: "molecular-genetics",
  subject: "genetics",
  name: "Molecular Genetics",
  color: "#3f7fd0",
  tagline: "DNA structure, replication, transcription and translation.",
  overview: {
    school:
      "DNA is the instruction manual for building and running a body. It is copied before a cell divides, and sections of it are read to make proteins. The flow is DNA to RNA to protein.",
    nursing:
      "The central dogma: DNA is replicated, transcribed to mRNA and translated into protein. It matters clinically because so many drugs act here — most antibiotics target bacterial transcription or translation, and most cytotoxic chemotherapy targets replication in dividing cells, which is exactly why it also damages marrow, gut lining and hair follicles.",
    mbbs:
      "Replication is semi-conservative and bidirectional from origins, with leading-strand continuous and lagging-strand discontinuous (Okazaki fragment) synthesis. Transcription by RNA polymerase II yields pre-mRNA, processed by 5' capping, 3' polyadenylation and splicing. Translation proceeds on ribosomes with the genetic code degenerate, non-overlapping and near-universal. Selective toxicity in antimicrobials rests on the structural differences between the 70S prokaryotic and 80S eukaryotic ribosome.",
  },
  entries: [
    {
      id: "dna-structure",
      name: "DNA Structure",
      subject: "genetics",
      topic: "molecular-genetics",
      summary: "Antiparallel double helix; base pairing and why it matters.",
      description: {
        school:
          "Two strands twisted into a double helix, like a spiral ladder. The rungs are pairs of bases: A always pairs with T, and C always pairs with G. Because of this rule, each strand carries the information needed to rebuild the other.",
        nursing:
          "A double helix of two antiparallel strands with a sugar-phosphate backbone and paired bases inside. A-T pairs share two hydrogen bonds, G-C pairs three, so GC-rich regions are more stable and need more heat to separate. Complementary base pairing is what makes both faithful copying and laboratory techniques such as PCR possible.",
        mbbs:
          "Right-handed B-DNA, 10 base pairs per turn, with 5'-to-3' and 3'-to-5' antiparallel strands joined by phosphodiester bonds. Purines (A, G) pair with pyrimidines (C, T, U) — Chargaff's rules. Human nuclear genome: ~3.1 x 10^9 bp, around 20,000 protein-coding genes, packaged with histones into nucleosomes and then chromatin. Euchromatin is transcriptionally active; heterochromatin is condensed and largely silent.",
      },
      function: {
        school: "Stores the genetic instructions and allows them to be copied.",
        nursing:
          "Stores heritable information and permits accurate replication and repair.",
        mbbs:
          "Information storage with chemically enforced fidelity; the double-stranded form provides a template for repair of either strand.",
      },
      clinical: {
        school: "",
        nursing:
          "Because base pairing is predictable, laboratories can design short DNA probes that find one specific sequence — the basis of the PCR tests used for tuberculosis, HIV viral load and many viral swabs.",
        mbbs:
          "Intercalating agents (doxorubicin) and alkylating agents (cyclophosphamide) damage DNA directly. Defective repair causes disease: xeroderma pigmentosum (nucleotide excision repair), Lynch syndrome (mismatch repair), and BRCA1/2 loss (homologous recombination) — the last exploited therapeutically by PARP inhibitors through synthetic lethality.",
      },
      mnemonic: "Pure silver: PURines are A and G. C-G has 3 bonds, A-T has 2 — 'CG is stronger'.",
    },
    {
      id: "transcription-translation",
      name: "Transcription & Translation",
      subject: "genetics",
      topic: "molecular-genetics",
      summary: "DNA to mRNA to protein, and the drugs that interrupt each step.",
      description: {
        school:
          "To make a protein, the cell first copies a gene into a messenger molecule called mRNA (transcription). The mRNA then travels to a ribosome, which reads it three letters at a time and joins up the matching amino acids (translation).",
        nursing:
          "Transcription copies a gene into mRNA in the nucleus; translation reads that mRNA at the ribosome in codons of three bases, each specifying an amino acid. Many antibiotics work here: rifampicin blocks bacterial transcription, while macrolides, tetracyclines and aminoglycosides block bacterial translation. They are safe for us because bacterial ribosomes differ from ours.",
        mbbs:
          "RNA polymerase II transcribes mRNA; the pre-mRNA is capped, polyadenylated and spliced by the spliceosome, with alternative splicing expanding proteomic diversity well beyond gene count. Translation has initiation, elongation and termination phases on the 80S ribosome. Selective antimicrobial toxicity: rifampicin inhibits bacterial DNA-dependent RNA polymerase; aminoglycosides and tetracyclines target the 30S subunit; macrolides, clindamycin and chloramphenicol the 50S.",
      },
      function: {
        school: "Turns the DNA instructions into actual working proteins.",
        nursing: "Expresses genes as protein, and is regulated so each cell makes only what it needs.",
        mbbs:
          "Gene expression with regulation at initiation, splicing, mRNA stability and translation — the layer at which most cell identity is established.",
      },
      clinical: {
        school: "",
        nursing:
          "Rifampicin turns urine, tears and sweat orange — warn patients, and warn contact-lens wearers that soft lenses stain permanently. It is also a strong enzyme inducer, so it reduces the effectiveness of the combined oral contraceptive pill.",
        mbbs:
          "Beta-thalassaemia is frequently caused by splice-site mutations. Antisense oligonucleotides (nusinersen in spinal muscular atrophy) and mRNA vaccines both act at this level. Diphtheria toxin and Pseudomonas exotoxin A ADP-ribosylate eukaryotic elongation factor 2, halting host translation.",
      },
      mnemonic:
        "Buy AT 30, CELL at 50 — Aminoglycosides and Tetracyclines hit 30S; Chloramphenicol, Erythromycin (macrolides), Lincosamides (clindamycin) hit 50S.",
    },
  ],
};

const inheritance: Topic = {
  id: "inheritance",
  subject: "genetics",
  name: "Inheritance Patterns",
  color: "#8e5fc0",
  tagline: "Mendelian patterns, pedigrees and the arithmetic of genetic risk.",
  overview: {
    school:
      "You inherit one copy of each gene from each parent. Some versions are dominant and show up even with one copy; others are recessive and need both copies. This is why some conditions skip generations.",
    nursing:
      "Autosomal dominant conditions appear in every generation and affect both sexes; autosomal recessive conditions often appear in only one generation, with carrier parents; X-linked recessive conditions affect mainly males, passed through unaffected carrier mothers. Being able to read a family tree lets you identify who should be offered testing or referral.",
    mbbs:
      "Mendelian patterns with their modifiers: penetrance (proportion of genotypes expressing the phenotype), expressivity (severity among those affected), anticipation (earlier, more severe onset through generations in triplet repeat disorders) and imprinting (parent-of-origin effect, as in Prader-Willi and Angelman). Non-Mendelian patterns include mitochondrial (maternal, heteroplasmic) and polygenic/multifactorial inheritance.",
  },
  entries: [
    {
      id: "mendelian-patterns",
      name: "Mendelian Inheritance",
      subject: "genetics",
      topic: "inheritance",
      summary: "Dominant, recessive, X-linked — and the recurrence risks each implies.",
      description: {
        school:
          "A dominant condition needs only one faulty copy, so an affected parent has a 1 in 2 chance of passing it on. A recessive condition needs two faulty copies, so two carrier parents have a 1 in 4 chance of an affected child.",
        nursing:
          "Autosomal dominant: affected parent, 50% risk per pregnancy, seen in every generation, males and females equally (Huntington's, Marfan, familial hypercholesterolaemia). Autosomal recessive: two carriers, 25% affected and 50% carriers per pregnancy, often no family history (cystic fibrosis, sickle cell, thalassaemia). X-linked recessive: affected males, carrier females, no male-to-male transmission (haemophilia A, Duchenne).",
        mbbs:
          "Recurrence risks follow directly from the pattern, but penetrance and expressivity modify observed segregation. Consanguinity raises autosomal recessive risk. Hardy-Weinberg (p² + 2pq + q² = 1) gives carrier frequency from disease incidence: for an X-linked recessive disorder, male incidence equals q directly. Mitochondrial disorders are transmitted only by mothers and show heteroplasmy with a threshold effect.",
      },
      function: {
        school: "Explains how traits and conditions pass from parents to children.",
        nursing:
          "Lets you predict recurrence risk and identify relatives who should be offered screening.",
        mbbs:
          "Provides the quantitative basis for genetic counselling and cascade testing.",
      },
      clinical: {
        school: "",
        nursing:
          "No male-to-male transmission is the single most useful clue to X-linked inheritance on a pedigree — an affected father gives his X to all his daughters and his Y to all his sons. Genetic information affects relatives as well as the patient, so counselling and consent matter.",
        mbbs:
          "Huntington's shows anticipation via CAG repeat expansion, greater with paternal transmission. Prader-Willi and Angelman arise from the same 15q11-13 deletion but differ by parental origin through imprinting. Germline mosaicism explains recurrence in apparently de novo dominant disorders such as osteogenesis imperfecta and Duchenne.",
      },
      mnemonic:
        "No male-to-male transmission = X-linked. Every generation = dominant. Skips generations = recessive.",
    },
  ],
};

const mutation: Topic = {
  id: "mutation",
  subject: "genetics",
  name: "Mutation & Chromosomal Disorders",
  color: "#c0504d",
  tagline: "What goes wrong at base and chromosome level, and what it causes.",
  overview: {
    school:
      "A mutation is a change in the DNA sequence. Some have no effect, some change one amino acid, and some stop a protein being made at all. Whole chromosomes can also be gained or lost.",
    nursing:
      "Point mutations change a single base; frameshifts from insertions or deletions shift the reading frame and usually destroy the protein entirely. At chromosome level, an extra or missing chromosome (aneuploidy) causes syndromes such as Down syndrome (trisomy 21). Risk of aneuploidy rises with maternal age, which is the basis of antenatal screening.",
    mbbs:
      "Point mutations are silent, missense (conservative or non-conservative) or nonsense; frameshifts arise from insertions or deletions not in multiples of three. Trinucleotide repeat expansions cause anticipation. Chromosomal abnormalities are numerical (aneuploidy from non-disjunction) or structural (translocation, deletion, inversion). Robertsonian translocation is the cause of inherited Down syndrome, distinguishing a 1% recurrence risk from the parent-carrier risk of up to 10-15%.",
  },
  entries: [
    {
      id: "mutation-types",
      name: "Types of Mutation",
      subject: "genetics",
      topic: "mutation",
      summary: "Silent, missense, nonsense, frameshift — in rising order of damage.",
      description: {
        school:
          "Changing one DNA letter may change nothing, may swap one amino acid, or may cut the protein short. Adding or removing letters is worse, because it shifts how the whole rest of the message is read.",
        nursing:
          "Silent mutations change the base but not the amino acid. Missense changes one amino acid — sometimes harmless, sometimes catastrophic, as in sickle cell. Nonsense creates a premature stop codon and truncates the protein. Frameshift from an insertion or deletion shifts the reading frame and almost always destroys function.",
        mbbs:
          "Silent mutations exploit code degeneracy, usually at the third base (wobble). Missense severity depends on whether the substitution is conservative. Nonsense mutations trigger nonsense-mediated decay. Frameshifts occur when indels are not a multiple of three. Splice-site mutations cause exon skipping or intron retention. In Duchenne versus Becker muscular dystrophy, frameshifting deletions give the severe phenotype while in-frame deletions preserve a partially functional dystrophin — the reading-frame rule.",
      },
      function: {
        school: "Mutations are the source of genetic variation — and of genetic disease.",
        nursing: "Explains why two people with 'the same condition' can be affected very differently.",
        mbbs:
          "Determines genotype-phenotype correlation and increasingly guides mutation-specific therapy.",
      },
      clinical: {
        school: "",
        nursing:
          "Two patients with cystic fibrosis may have different mutations and need different drugs — modulator therapies are chosen by genotype, not by diagnosis alone. Always check which mutation a patient carries before assuming a treatment applies.",
        mbbs:
          "CFTR mutations are grouped into classes I-VI; ivacaftor treats gating (class III) mutations such as G551D, while F508del (class II, misfolding) requires correctors. Ataluren targets nonsense mutations by promoting read-through. The reading-frame rule in DMD/BMD underlies exon-skipping therapy.",
      },
      mnemonic:
        "Silent = same, Missense = modified, Nonsense = none (stop), Frameshift = failure.",
    },
    {
      id: "down-syndrome",
      name: "Trisomy 21 (Down Syndrome)",
      subject: "genetics",
      topic: "mutation",
      summary: "Commonest autosomal aneuploidy; three mechanisms with different risks.",
      description: {
        school:
          "Caused by having three copies of chromosome 21 instead of two. It causes characteristic facial features, learning difficulty and often heart problems.",
        nursing:
          "Incidence is about 1 in 700 live births and rises with maternal age. Features include hypotonia, upslanting palpebral fissures, a single palmar crease and a flat nasal bridge. Around 40-50% have a congenital heart defect — most often an atrioventricular septal defect — so every baby needs an echocardiogram. Also screen for hypothyroidism, hearing and vision problems, and atlantoaxial instability before sport or anaesthesia.",
        mbbs:
          "Three mechanisms: non-disjunction (~95%, maternal age-related, recurrence ~1%), Robertsonian translocation (~4%, usually 14;21 — if a parent carries it, recurrence is 10-15% maternal or 1-2% paternal, so parental karyotyping is essential), and mosaicism (~1%, milder phenotype). Associated with duodenal atresia (double-bubble sign), Hirschsprung disease, a 10-20 fold increased risk of acute leukaemia, and early-onset Alzheimer's disease from APP triplication on chromosome 21.",
      },
      function: {
        school: "",
        nursing:
          "Understanding the associated conditions drives the surveillance a patient needs across their life.",
        mbbs:
          "Mechanism determines recurrence risk, which is the single most important thing to establish for the family.",
      },
      clinical: {
        school: "",
        nursing:
          "Communicate with the person first, not the diagnosis, and adjust for their level of understanding rather than assuming it. Practically: check thyroid function annually, and flag atlantoaxial instability to anaesthetists before airway manipulation.",
        mbbs:
          "Combined first-trimester screening (nuchal translucency, free beta-hCG, PAPP-A) at 11-14 weeks; cell-free fetal DNA has high sensitivity but is a screening, not diagnostic, test — a positive result requires CVS or amniocentesis to confirm. Always karyotype the parents when a translocation is found.",
      },
    },
  ],
};

export const genetics: Subject = {
  id: "genetics",
  name: "Genetics",
  short: "Genetics",
  kind: "subject",
  color: "#3f7fd0",
  hasModel: false,
  tagline: "From the double helix to the family tree — and what goes wrong.",
  overview: {
    school:
      "Genetics is how information is stored in DNA, copied, read, and passed from parents to children. It explains family resemblance, inherited conditions, and a lot of modern medicine.",
    nursing:
      "The molecular and inheritance basis of conditions you will meet daily: cystic fibrosis, sickle cell, haemophilia, Down syndrome. Being able to read a pedigree and explain a recurrence risk in plain language is a practical nursing skill, not a theoretical one.",
    mbbs:
      "Molecular genetics (replication, transcription, translation and their pharmacological targets), Mendelian and non-Mendelian inheritance with penetrance, imprinting and anticipation, and mutation at base and chromosome level — with the genotype-phenotype correlations that now drive targeted therapy.",
  },
  topics: [molecular, inheritance, mutation],
};
