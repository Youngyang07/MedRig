import type { Subject, Topic } from "@/lib/content-types";

const coreTechniques: Topic = {
  id: "core-techniques",
  subject: "biotechnology",
  name: "Core Laboratory Techniques",
  color: "#2fa39a",
  tagline: "PCR, electrophoresis and the tools behind every molecular test.",
  overview: {
    school:
      "Modern biology depends on a few key laboratory tricks: copying DNA millions of times, cutting it at precise points, and sorting fragments by size. Between them they make genetic testing, forensics and vaccine design possible.",
    nursing:
      "The techniques behind tests you will order and interpret. PCR amplifies a tiny amount of DNA or RNA into a detectable quantity — the basis of the molecular swabs used for COVID-19, influenza, tuberculosis and HIV viral load. Knowing roughly how it works explains both its sensitivity and its main pitfall: it detects genetic material, which may persist after the organism is no longer viable.",
    mbbs:
      "Amplification (PCR, RT-PCR, qPCR), separation (agarose and polyacrylamide gel electrophoresis), targeted cleavage (restriction endonucleases) and detection (Southern, Northern, Western blotting; ELISA). Sanger sequencing remains the confirmatory standard while next-generation sequencing provides throughput. Understanding sensitivity and specificity at the molecular level explains why a positive PCR is not synonymous with active infection or with infectivity.",
  },
  entries: [
    {
      id: "pcr",
      name: "Polymerase Chain Reaction (PCR)",
      subject: "biotechnology",
      topic: "core-techniques",
      summary: "Thermal cycling to amplify a target sequence exponentially.",
      description: {
        school:
          "A way of making millions of copies of one small piece of DNA. The sample is heated so the strands separate, cooled so short primers stick to the target, then warmed so an enzyme builds new strands. Repeat about 30 times and one copy becomes over a billion.",
        nursing:
          "Three repeating steps: denaturation at about 95°C separates the strands, annealing at 50-65°C lets primers bind the target, and extension at 72°C lets Taq polymerase build new strands. Each cycle doubles the target, so 30 cycles give roughly a billion-fold amplification. RT-PCR adds a first step converting RNA to DNA, which is how RNA viruses such as SARS-CoV-2 and influenza are detected.",
        mbbs:
          "Requires template, a primer pair flanking the target, dNTPs, Mg2+ and a thermostable polymerase (Taq, from Thermus aquaticus). Amplification is exponential (2^n) until reagents limit it. Quantitative PCR measures product in real time with fluorescent probes; the cycle threshold (Ct) is inversely proportional to starting template, which is how viral load is reported. Specificity depends on primer design and annealing temperature — too low and non-specific products appear.",
      },
      function: {
        school: "Makes enough DNA from a tiny sample to be detected and studied.",
        nursing:
          "Detects and quantifies pathogen genetic material, and underpins genetic testing and forensics.",
        mbbs:
          "Provides sensitive, specific, quantifiable detection of nucleic acid targets, and is the input step for cloning, sequencing and mutation analysis.",
      },
      clinical: {
        school: "",
        nursing:
          "PCR detects genetic material, not living organisms — a patient can remain PCR-positive for weeks after recovering and after they stop being infectious. Interpret the result with the clinical picture, and remember that its extreme sensitivity makes contamination a real cause of false positives.",
        mbbs:
          "A low Ct implies high viral load. PCR cannot distinguish viable from non-viable organism, which is why test-of-cure timing matters in TB and C. difficile. It is also the basis of cascade genetic testing, minimal residual disease monitoring in leukaemia, and detection of resistance mutations.",
      },
      mnemonic: "Three steps, three temperatures: Denature hot, Anneal cool, Extend warm.",
    },
    {
      id: "gel-electrophoresis",
      name: "Gel Electrophoresis",
      subject: "biotechnology",
      topic: "core-techniques",
      summary: "Separating nucleic acids or proteins by size in an electric field.",
      description: {
        school:
          "DNA carries a negative charge, so in an electric field it moves towards the positive end. Small pieces travel through the gel faster than big ones, so fragments separate into bands by size.",
        nursing:
          "Samples are loaded into a gel and a current applied; the negatively charged phosphate backbone drives DNA towards the anode, with small fragments migrating furthest. Comparing bands against a size marker identifies fragment lengths. The same principle separates proteins in serum electrophoresis — used to detect the monoclonal band of myeloma.",
        mbbs:
          "Agarose for nucleic acids (resolving roughly 0.1-25 kb), polyacrylamide for smaller fragments and proteins. Migration distance is inversely proportional to the log of fragment length. SDS-PAGE denatures proteins and confers uniform negative charge so separation is by mass alone. Serum protein electrophoresis separates albumin and the alpha-1, alpha-2, beta and gamma globulin fractions; immunofixation then types a paraprotein.",
      },
      function: {
        school: "Sorts DNA or protein fragments by size so they can be seen and measured.",
        nursing:
          "Separates molecules for identification — in genetic testing and in serum protein analysis.",
        mbbs: "Size- or mass-based separation underpinning blotting, fragment analysis and paraprotein detection.",
      },
      clinical: {
        school: "",
        nursing:
          "Serum protein electrophoresis showing a sharp band in the gamma region suggests a paraprotein and raises the possibility of myeloma — worth knowing when you see it requested alongside bone pain, anaemia, renal impairment and hypercalcaemia.",
        mbbs:
          "Haemoglobin electrophoresis separates HbA, HbA2, HbF and HbS, distinguishing sickle trait from disease and identifying beta-thalassaemia trait by a raised HbA2. In myeloma, a monoclonal spike contrasts with the broad polyclonal rise of chronic inflammation.",
      },
    },
  ],
};

const geneticEngineering: Topic = {
  id: "genetic-engineering",
  subject: "biotechnology",
  name: "Genetic Engineering",
  color: "#5f8fd0",
  tagline: "Recombinant DNA, cloning and genome editing.",
  overview: {
    school:
      "Scientists can cut DNA at precise points, paste in a gene from another organism, and put the result into bacteria or cells that then make a useful product — such as human insulin.",
    nursing:
      "Recombinant DNA technology is why insulin, growth hormone, erythropoietin and clotting factors are now made in culture rather than extracted from animals or donors. That shift removed the supply limits and the infection risk — the contaminated pooled factor VIII of the 1980s is the reason recombinant products matter.",
    mbbs:
      "Restriction endonucleases cut at palindromic recognition sites leaving sticky or blunt ends; DNA ligase joins insert to vector; the construct is transformed into a host and selected, usually by antibiotic resistance. Expression systems are chosen for the post-translational modification required — bacteria cannot glycosylate, so glycoproteins need yeast or mammalian cells. CRISPR-Cas9 has replaced earlier nuclease platforms for targeted editing.",
  },
  entries: [
    {
      id: "recombinant-dna",
      name: "Recombinant DNA & Insulin",
      subject: "biotechnology",
      topic: "genetic-engineering",
      summary: "Cut, paste, transform, select — making a human protein in culture.",
      description: {
        school:
          "The human insulin gene is cut out and pasted into a small ring of bacterial DNA called a plasmid. The plasmid is put back into bacteria, which then make human insulin as they grow. It can be purified and used as medicine.",
        nursing:
          "The gene is inserted into a plasmid vector using restriction enzymes and ligase, the plasmid is taken up by host cells, and successfully transformed cells are selected and grown in culture. Recombinant human insulin replaced animal-derived insulin: identical to human insulin, unlimited supply, no animal-protein allergy. Modified analogues (lispro, aspart, glargine) are the same technology with deliberate amino acid changes to alter absorption rate.",
        mbbs:
          "Steps: isolate or synthesise the gene, cut vector and insert with the same restriction enzyme to give complementary sticky ends, ligate, transform the host, and select transformants. Expression host is chosen by need for post-translational modification. Rapid-acting analogues resist hexamer formation so they absorb faster; glargine's isoelectric point shift causes microprecipitation at subcutaneous pH, giving a flat prolonged profile.",
      },
      function: {
        school: "Lets us manufacture human proteins as medicines.",
        nursing:
          "Provides a safe, unlimited supply of therapeutic proteins and allows their properties to be engineered.",
        mbbs:
          "Enables production of therapeutic proteins and the rational engineering of their pharmacokinetics.",
      },
      clinical: {
        school: "",
        nursing:
          "Insulin is a high-risk medicine. Never abbreviate 'units' to 'U' — it has been misread as a zero and caused ten-fold overdoses. Know which analogue a patient is on, because onset and duration differ substantially between them.",
        mbbs:
          "Recombinant products eliminated the HIV and hepatitis C transmission that occurred through pooled plasma-derived factor VIII. Other examples: erythropoietin, growth hormone, hepatitis B vaccine (recombinant HBsAg) and tissue plasminogen activator.",
      },
    },
    {
      id: "crispr",
      name: "CRISPR-Cas9",
      subject: "biotechnology",
      topic: "genetic-engineering",
      summary: "Guide RNA directs a nuclease to a chosen sequence; the cell repairs the cut.",
      description: {
        school:
          "A system borrowed from bacteria that acts like molecular scissors with a satnav. A short guide RNA matches the target DNA sequence, and the Cas9 protein cuts there. The cell's own repair machinery then either disables the gene or inserts a new one.",
        nursing:
          "A guide RNA directs the Cas9 enzyme to a matching DNA sequence, where it makes a double-strand break. The cell repairs it either by joining the ends back together — which usually disrupts the gene — or, if a template is supplied, by copying it in. It has moved from research into licensed therapy: the first approved CRISPR treatment is for sickle cell disease and beta-thalassaemia.",
        mbbs:
          "A single guide RNA of ~20 nucleotides directs Cas9 to a complementary target adjacent to a protospacer adjacent motif (PAM; 5'-NGG for SpCas9). The resulting double-strand break is repaired by non-homologous end joining (error-prone, producing indels that knock the gene out) or homology-directed repair (template-dependent, precise, limited to dividing cells in S/G2). Off-target cleavage is the principal safety concern; base and prime editing avoid the double-strand break entirely.",
      },
      function: {
        school: "Lets scientists edit a specific gene.",
        nursing:
          "Enables targeted correction or disabling of a gene, now in licensed therapeutic use.",
        mbbs:
          "Programmable, sequence-specific genome editing for functional genomics, disease modelling and therapy.",
      },
      clinical: {
        school: "",
        nursing:
          "Exagamglogene autotemcel treats sickle cell disease and transfusion-dependent beta-thalassaemia by editing the patient's own stem cells to switch fetal haemoglobin back on. It requires conditioning chemotherapy, so it is not a simple injection — counselling about fertility and risk is a substantial part of care.",
        mbbs:
          "Editing the BCL11A erythroid enhancer de-represses gamma-globin and raises HbF. Somatic editing affects only the treated individual; germline editing is heritable and is prohibited in most jurisdictions after the 2018 He Jiankui case. Delivery remains the limiting factor for most in vivo targets.",
      },
      mnemonic: "Guide RNA finds it, Cas9 cuts it, the cell repairs it — NHEJ breaks, HDR fixes.",
    },
  ],
};

const applications: Topic = {
  id: "applications",
  subject: "biotechnology",
  name: "Therapeutic Applications",
  color: "#d4803f",
  tagline: "Monoclonal antibodies and modern vaccine platforms.",
  overview: {
    school:
      "Biotechnology produces medicines that work in very targeted ways: antibodies designed to stick to one specific target, and vaccines built from a single piece of a pathogen rather than the whole organism.",
    nursing:
      "Monoclonal antibodies are given for cancer, autoimmune disease and infection, and share a characteristic safety profile — infusion reactions and increased infection risk. Modern vaccines deliver one antigen rather than a whole organism, which makes them safe in immunocompromised patients where live vaccines are contraindicated.",
    mbbs:
      "Monoclonals are named by their construction: -ximab chimeric, -zumab humanised, -umab fully human, with immunogenicity falling across that series. Vaccine platforms include live attenuated, inactivated, subunit/recombinant, conjugate, viral vector and mRNA. Conjugation to a protein carrier converts a T-independent polysaccharide response into a T-dependent one with memory, which is why conjugate vaccines work in infants under two.",
  },
  entries: [
    {
      id: "monoclonal-antibodies",
      name: "Monoclonal Antibodies",
      subject: "biotechnology",
      topic: "applications",
      summary: "Identical antibodies against one epitope; the -mab naming tells you the origin.",
      description: {
        school:
          "Antibodies are proteins that recognise one specific target. Monoclonal antibodies are made in the lab so that every molecule is identical and aimed at the same target — such as a protein on a cancer cell.",
        nursing:
          "All identical and directed at a single epitope. Used across oncology (trastuzumab, rituximab), rheumatology and gastroenterology (infliximab, adalimumab) and infection. Key nursing issues: infusion reactions, which are commonest with the first dose and need observation; and immunosuppression — screen for latent tuberculosis and hepatitis B before starting anti-TNF therapy, because reactivation is a real risk.",
        mbbs:
          "Produced originally by hybridoma technology; now largely recombinant. The suffix encodes origin: -omab murine (most immunogenic), -ximab chimeric, -zumab humanised, -umab fully human. Mechanisms include receptor blockade, ligand neutralisation, antibody-dependent cellular cytotoxicity, complement-dependent cytotoxicity and targeted payload delivery in antibody-drug conjugates. Checkpoint inhibitors (anti-PD-1, anti-CTLA-4) release T-cell inhibition and cause characteristic immune-related adverse events.",
      },
      function: {
        school: "Targets one specific molecule in the body very precisely.",
        nursing:
          "Delivers targeted therapy with fewer off-target effects than cytotoxic chemotherapy, but with its own distinct risks.",
        mbbs:
          "Provides high-specificity modulation of a defined molecular target, with the mechanism determining the toxicity profile.",
      },
      clinical: {
        school: "",
        nursing:
          "Before any anti-TNF agent, screen for latent TB and hepatitis B. During infusions, watch for reaction in the first hour — fever, rash, breathlessness, hypotension. Live vaccines are contraindicated while on these drugs.",
        mbbs:
          "Trastuzumab requires HER2 positivity and causes dose-dependent, usually reversible cardiotoxicity, so monitor ejection fraction. Rituximab (anti-CD20) risks hepatitis B reactivation and, rarely, PML. Immune-related adverse events from checkpoint inhibitors (colitis, hepatitis, thyroiditis, hypophysitis, pneumonitis) are treated with corticosteroids, not by withholding supportive care.",
      },
      mnemonic:
        "Origin by suffix: -Omab mOuse, -Ximab Chimeric, -Zumab humaniZed, -Umab fully hUman.",
    },
    {
      id: "vaccine-platforms",
      name: "Vaccine Platforms",
      subject: "biotechnology",
      topic: "applications",
      summary: "Live, inactivated, subunit, conjugate, vector, mRNA — and who can have which.",
      description: {
        school:
          "Vaccines train the immune system to recognise a germ before you meet it. Some use a weakened version of the germ, some a killed one, and newer ones use just a single piece of it, or the genetic instructions to make that piece.",
        nursing:
          "Live attenuated vaccines (MMR, varicella, BCG, yellow fever) give strong, long-lasting immunity but are contraindicated in pregnancy and significant immunosuppression. Inactivated and subunit vaccines are safe in those groups but usually need boosters. Conjugate vaccines (Hib, pneumococcal, meningococcal) protect infants under two, where plain polysaccharide vaccines do not work.",
        mbbs:
          "Live attenuated replicate and induce robust cellular and humoral immunity; inactivated and subunit are safe but less immunogenic and often need adjuvants. Conjugation to a carrier protein (CRM197, tetanus toxoid) recruits T-cell help, converting a T-independent polysaccharide response into a T-dependent one with class switching and memory — the reason conjugate vaccines work in infants whose marginal zone B cells are immature. mRNA vaccines deliver nucleoside-modified mRNA in lipid nanoparticles for host-cell antigen expression, giving both humoral and CD8 T-cell responses.",
      },
      function: {
        school: "Teach the immune system to fight a germ safely, before real exposure.",
        nursing:
          "Produce protective immunity with memory; platform choice determines who can safely receive it.",
        mbbs:
          "Generate antigen-specific memory, with platform determining the balance of humoral versus cellular immunity and the safety profile.",
      },
      clinical: {
        school: "",
        nursing:
          "Check immune status before giving a live vaccine — pregnancy, high-dose steroids, chemotherapy and biologics are all contraindications. Live vaccines should be given either together on the same day or at least four weeks apart; do not give them a few days apart.",
        mbbs:
          "Anaphylaxis, not a febrile illness, is the true contraindication to most vaccines. Asplenic patients need protection against encapsulated organisms (pneumococcus, meningococcus, Hib). Maternal antibody interferes with measles vaccine response, which is why the first MMR dose is given at 9-12 months rather than earlier.",
      },
      mnemonic:
        "Live vaccines to avoid in pregnancy and immunosuppression: MMR, Varicella, BCG, Yellow fever, oral polio, live typhoid.",
    },
  ],
};

export const biotechnology: Subject = {
  id: "biotechnology",
  name: "Biotechnology",
  short: "Biotech",
  kind: "subject",
  color: "#2fa39a",
  hasModel: false,
  tagline: "The techniques behind modern diagnostics, medicines and vaccines.",
  overview: {
    school:
      "Biotechnology is using living systems and their molecules to make useful things: medicines, vaccines, diagnostic tests and engineered organisms. Much of modern medicine depends on it.",
    nursing:
      "The science behind the tests you order and the biological medicines you give — PCR swabs, recombinant insulin, monoclonal antibodies and modern vaccines. Understanding the platform explains the precautions: why a PCR stays positive after recovery, why anti-TNF therapy needs TB screening, why live vaccines are withheld in immunosuppression.",
    mbbs:
      "Amplification, separation and detection techniques; recombinant DNA and expression systems; CRISPR-based genome editing; and the therapeutic platforms built on them — monoclonal antibodies and the full range of vaccine technologies, with their mechanisms, naming conventions and characteristic adverse effects.",
  },
  topics: [coreTechniques, geneticEngineering, applications],
};
