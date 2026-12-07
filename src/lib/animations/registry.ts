export interface AnimationDefinition {subject:string;id:string;title:string;entryId:string;scene:string;stages:string[];details:string[];question:string;options:string[];answer:number;representation:"conceptual";reviewStatus:"draft"}
export const ANIMATIONS:AnimationDefinition[]=[
  {
    "subject": "genetics",
    "id": "dna-replication",
    "title": "DNA replication",
    "entryId": "dna-structure",
    "scene": "dna",
    "stages": [
      "Template strands separate",
      "Complementary nucleotides pair",
      "Two semiconservative duplexes"
    ],
    "details": [
      "Helicase separates parental strands; topoisomerases relieve torsional strain.",
      "DNA polymerases extend new strands 5′ to 3′; lagging synthesis is discontinuous.",
      "Each daughter duplex contains one parental and one newly synthesized strand. The scene omits Okazaki fragments."
    ],
    "question": "Which strand direction is synthesized?",
    "options": [
      "3′ to 5′",
      "5′ to 3′"
    ],
    "answer": 1,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "genetics",
    "id": "transcription",
    "title": "Transcription",
    "entryId": "transcription-translation",
    "scene": "rna",
    "stages": [
      "Template DNA",
      "RNA synthesis",
      "RNA transcript released"
    ],
    "details": [
      "RNA polymerase reads the template 3′ to 5′.",
      "Complementary RNA grows 5′ to 3′; U pairs with A.",
      "The RNA product separates; the DNA duplex can re-form."
    ],
    "question": "Which base replaces thymine in RNA?",
    "options": [
      "Uracil",
      "Guanine"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "genetics",
    "id": "translation",
    "title": "Translation",
    "entryId": "transcription-translation",
    "scene": "ribosome",
    "stages": [
      "Codon recognition",
      "Peptide elongation",
      "Polypeptide release"
    ],
    "details": [
      "A ribosome reads mRNA 5′ to 3′ and a matching tRNA recognizes the codon.",
      "Amino acids are linked through peptide bonds; the ribosome advances.",
      "At a stop codon, a release factor promotes release of the polypeptide."
    ],
    "question": "What recognizes a codon during elongation?",
    "options": [
      "tRNA anticodon",
      "DNA helicase"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "biochemistry",
    "id": "enzyme-catalysis",
    "title": "Enzyme catalysis",
    "entryId": "enzyme-kinetics",
    "scene": "enzyme",
    "stages": [
      "Substrate approaches",
      "Enzyme–substrate complex",
      "Chemical conversion",
      "Products released"
    ],
    "details": [
      "A substrate encounters a complementary active site.",
      "Binding positions the substrate and may change enzyme conformation.",
      "The enzyme stabilizes the transition state, lowering activation energy; this generic example represents a cleavage reaction.",
      "Products leave; the enzyme is available for another cycle."
    ],
    "question": "What does an enzyme lower?",
    "options": [
      "Reaction equilibrium constant",
      "Activation energy"
    ],
    "answer": 1,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "biochemistry",
    "id": "electron-transport",
    "title": "Electron transport and ATP synthesis",
    "entryId": "oxidative-phosphorylation",
    "scene": "etc",
    "stages": [
      "Electron entry",
      "Proton pumping",
      "Proton return through ATP synthase"
    ],
    "details": [
      "NADH donates electrons to complex I; complex II supplies electrons via succinate-linked FAD.",
      "Complexes I, III and IV pump protons; oxygen accepts electrons at complex IV. Complex II does not pump.",
      "Protons return toward the matrix through ATP synthase, coupling the gradient to ATP formation."
    ],
    "question": "Which complex does not pump protons?",
    "options": [
      "Complex II",
      "Complex IV"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "biochemistry",
    "id": "haemoglobin-binding",
    "title": "Haemoglobin oxygen binding",
    "entryId": "haemoglobin",
    "scene": "hb",
    "stages": [
      "Low oxygen availability",
      "Oxygen binding",
      "Higher occupancy"
    ],
    "details": [
      "Haemoglobin has four haem groups.",
      "Oxygen binding favors a higher-affinity conformation.",
      "Cooperativity increases affinity at remaining sites; occupancy depends on oxygen partial pressure and other factors."
    ],
    "question": "How many oxygen molecules can one HbA tetramer bind?",
    "options": [
      "Two",
      "Four"
    ],
    "answer": 1,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "biotechnology",
    "id": "pcr-concept",
    "title": "PCR molecular concept",
    "entryId": "pcr",
    "scene": "pcr",
    "stages": [
      "Paired DNA",
      "Strand separation",
      "Complementary strand formation"
    ],
    "details": [
      "A synthetic, abstract DNA duplex represents a target.",
      "Strands separate so complementary recognition can occur.",
      "New DNA can be synthesized using a template; repeated cycles can amplify a target. Priming and experimental settings are not depicted."
    ],
    "question": "What provides the sequence information?",
    "options": [
      "Template DNA",
      "Lipid"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "biotechnology",
    "id": "antibody-binding",
    "title": "Antigen–antibody recognition",
    "entryId": "monoclonal-antibodies",
    "scene": "antibody",
    "stages": [
      "Antibody and antigen",
      "Epitope recognition",
      "Bound complex"
    ],
    "details": [
      "The variable domains form antigen-binding sites.",
      "A compatible epitope associates with a binding site through noncovalent interactions.",
      "Binding is reversible; Fc-mediated effects depend on isotype and context."
    ],
    "question": "Which region directly recognizes antigen?",
    "options": [
      "Fab variable region",
      "Fc region"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "microbiology",
    "id": "phagocytosis",
    "title": "Phagocytosis",
    "entryId": "immune-response",
    "scene": "cell",
    "stages": [
      "Recognition",
      "Engulfment",
      "Intracellular processing"
    ],
    "details": [
      "Phagocytes recognize a target through receptors.",
      "Membrane extension surrounds the target and forms a phagosome.",
      "Phagosome maturation and lysosomal interactions support degradation."
    ],
    "question": "What compartment initially encloses the engulfed target?",
    "options": [
      "Phagosome",
      "Nucleus"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "microbiology",
    "id": "binary-fission",
    "title": "Bacterial binary fission",
    "entryId": "binary-fission",
    "scene": "fission",
    "stages": [
      "Parent cell",
      "Chromosome segregation",
      "Septum and daughter cells"
    ],
    "details": [
      "A schematic bacterial cell contains its chromosome.",
      "Chromosome replication and segregation are coordinated with division.",
      "Envelope remodeling partitions the cell. This is a conceptual scene, not a culture or growth protocol."
    ],
    "question": "What separates daughter cells?",
    "options": [
      "Septum formation",
      "Nuclear envelope"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "anatomy",
    "id": "alveolar-diffusion",
    "title": "Alveolar gas exchange",
    "entryId": "alveoli",
    "scene": "gas",
    "stages": [
      "Air and capillary blood",
      "Oxygen diffusion",
      "Carbon dioxide diffusion"
    ],
    "details": [
      "Alveolar gas and capillary blood are separated by a thin barrier.",
      "Oxygen diffuses toward blood down its partial-pressure gradient.",
      "Carbon dioxide diffuses toward alveolar gas under typical physiological gradients."
    ],
    "question": "What drives diffusion?",
    "options": [
      "Partial-pressure gradient",
      "Active ATP pump"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "mbbs",
    "id": "receptor-binding",
    "title": "Drug–receptor binding",
    "entryId": "pharmacokinetics",
    "scene": "receptor",
    "stages": [
      "Free ligand",
      "Receptor association",
      "Receptor occupancy"
    ],
    "details": [
      "A ligand encounters a receptor.",
      "Complementary interactions can produce reversible binding.",
      "Occupancy is distinct from efficacy; agonists and antagonists can have different effects."
    ],
    "question": "Does receptor occupancy always imply activation?",
    "options": [
      "Yes",
      "No"
    ],
    "answer": 1,
    "representation": "conceptual",
    "reviewStatus": "draft"
  },
  {
    "subject": "nursing",
    "id": "oxygen-transport",
    "title": "Oxygen transport and unloading",
    "entryId": "vital-signs",
    "scene": "hb",
    "stages": [
      "Low oxygen occupancy",
      "Binding at higher PO₂",
      "High occupancy"
    ],
    "details": [
      "Haemoglobin transports most blood oxygen.",
      "Higher oxygen partial pressure favors binding.",
      "Oxygen unloading is favored in tissues with lower PO₂; saturation does not directly measure total oxygen content."
    ],
    "question": "Can normal saturation coexist with low haemoglobin?",
    "options": [
      "Yes",
      "No"
    ],
    "answer": 0,
    "representation": "conceptual",
    "reviewStatus": "draft"
  }
];
export function animationsFor(entryId:string){return ANIMATIONS.filter(a=>a.entryId===entryId)}
export function animationHref(a:AnimationDefinition){return "/animations/"+a.subject+"/"+a.id}
export function advancePhase(phase:number,count:number,delta:number){return Math.max(0,Math.min(count-1,phase+delta))}

ANIMATIONS.push(...[{"subject":"pharmacology","id":"receptor-occupancy","title":"Drug–receptor binding","entryId":"pharmacology-dynamics-lesson","scene":"receptor","stages":["Free ligand","Receptor association","Receptor occupancy"],"details":["Ligands encounter a receptor through molecular motion.","Compatible interactions allow reversible binding.","Occupancy depends on free ligand concentration and affinity; occupancy is not efficacy."],"question":"Does occupancy always imply activation?","options":["Yes","No"],"answer":1,"representation":"conceptual","reviewStatus":"draft"},{"subject":"pharmacy","id":"biologic-antibody","title":"Therapeutic antibody recognition","entryId":"pharmacy-biotech-lesson","scene":"antibody","stages":["Antibody and antigen","Epitope recognition","Bound complex"],"details":["Antibody variable domains recognize molecular features.","Noncovalent interactions support binding to an epitope.","The biological effect depends on target and antibody characteristics."],"question":"Which region recognizes antigen?","options":["Fab variable region","Fc alone"],"answer":0,"representation":"conceptual","reviewStatus":"draft"}] as AnimationDefinition[]);
