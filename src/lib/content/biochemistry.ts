import type { Subject, Topic } from "@/lib/content-types";

const carbohydrateMetabolism: Topic = {
  id: "carbohydrate-metabolism",
  subject: "biochemistry",
  name: "Carbohydrate Metabolism",
  color: "#e0803a",
  tagline: "Glycolysis, the TCA cycle and how a glucose molecule becomes ATP.",
  overview: {
    school:
      "Your cells break glucose down step by step to release energy, which they store in a molecule called ATP. With oxygen available this is very efficient; without oxygen it is fast but wasteful and produces lactate.",
    nursing:
      "Glucose is oxidised through glycolysis, the link reaction and the TCA cycle, with most ATP produced by oxidative phosphorylation on the inner mitochondrial membrane. Tissues differ: the brain uses roughly 120 g of glucose a day and mature red cells can only use glycolysis, which is why hypoglycaemia causes confusion and collapse so quickly and why glucose is given before, or with, thiamine in a malnourished patient.",
    mbbs:
      "Complete oxidation of one glucose yields about 30-32 ATP. Glycolysis is regulated at three irreversible steps — hexokinase/glucokinase, phosphofructokinase-1 and pyruvate kinase — with PFK-1 the main control point, inhibited by ATP and citrate and activated by AMP and fructose-2,6-bisphosphate. Gluconeogenesis bypasses those three steps using pyruvate carboxylase, PEPCK, fructose-1,6-bisphosphatase and glucose-6-phosphatase; the last is absent from muscle, which is why muscle glycogen cannot raise blood glucose.",
  },
  entries: [
    {
      id: "glycolysis",
      name: "Glycolysis",
      subject: "biochemistry",
      topic: "carbohydrate-metabolism",
      summary: "Cytoplasmic pathway splitting glucose into two pyruvate, net 2 ATP.",
      description: {
        school:
          "The first stage of getting energy from glucose. It happens in the cell's cytoplasm, does not need oxygen, and splits one six-carbon glucose into two three-carbon pyruvate molecules. It gives a small amount of ATP straight away.",
        nursing:
          "Ten enzyme steps in the cytoplasm converting one glucose to two pyruvate, with a net gain of 2 ATP and 2 NADH. It needs no oxygen, so it is the only ATP source for red blood cells (which have no mitochondria) and for any tissue that is ischaemic. When oxygen is short, pyruvate is converted to lactate to regenerate NAD+ so glycolysis can continue — the source of the lactate you see rising in shock and sepsis.",
        mbbs:
          "Two phases: an investment phase consuming 2 ATP (hexokinase/glucokinase, PFK-1) and a payoff phase generating 4 ATP and 2 NADH, so net 2 ATP and 2 NADH per glucose. The three irreversible, regulated steps are hexokinase/glucokinase, PFK-1 (rate-limiting; allosterically inhibited by ATP and citrate, activated by AMP and fructose-2,6-bisphosphate) and pyruvate kinase. Hexokinase has a low Km and is product-inhibited; hepatic glucokinase has a high Km and is not, letting the liver take up glucose in proportion to portal concentration after a meal.",
      },
      function: {
        school: "Releases a quick burst of energy from glucose, with or without oxygen.",
        nursing:
          "Supplies ATP anaerobically and feeds pyruvate into the mitochondria when oxygen is available.",
        mbbs:
          "Provides ATP, carbon skeletons and glycolytic intermediates for biosynthesis, and regenerates NAD+ via lactate dehydrogenase when the electron transport chain cannot accept electrons.",
      },
      clinical: {
        school: "",
        nursing:
          "A rising lactate means tissues are not getting enough oxygen — it is one of the earliest objective signs of shock and a core part of the sepsis screen. Treat the cause of the hypoperfusion, not the number.",
        mbbs:
          "Pyruvate kinase deficiency is the commonest glycolytic enzymopathy and causes chronic haemolytic anaemia, because red cells cannot make enough ATP to maintain membrane ion pumps. Type A lactic acidosis reflects hypoperfusion; type B occurs with normal perfusion (metformin, thiamine deficiency, malignancy).",
      },
      mnemonic:
        "The three irreversible steps are the three regulated ones: Hexokinase, PFK-1, Pyruvate kinase — and gluconeogenesis needs a bypass for each.",
    },
    {
      id: "tca-cycle",
      name: "TCA (Krebs) Cycle",
      latin: "Citric acid cycle",
      subject: "biochemistry",
      topic: "carbohydrate-metabolism",
      summary: "Mitochondrial cycle oxidising acetyl-CoA to CO2, generating NADH and FADH2.",
      description: {
        school:
          "A circular series of reactions inside mitochondria. It takes the product of glycolysis, strips away carbon as carbon dioxide, and captures the released energy in carrier molecules that are cashed in for ATP at the next stage.",
        nursing:
          "Acetyl-CoA from pyruvate (or from fat and some amino acids) enters the cycle in the mitochondrial matrix. Each turn releases 2 CO2 and produces 3 NADH, 1 FADH2 and 1 GTP. It requires oxygen indirectly: without it, NADH cannot be reoxidised and the cycle stalls. This is why it is the common final pathway for carbohydrate, fat and protein.",
        mbbs:
          "Eight steps in the matrix. Rate-limiting enzyme is isocitrate dehydrogenase (activated by ADP and Ca2+, inhibited by ATP and NADH); citrate synthase and alpha-ketoglutarate dehydrogenase are also regulated. Per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP, 2 CO2. It is amphibolic — intermediates leave for biosynthesis (citrate for fatty acid synthesis, oxaloacetate and alpha-ketoglutarate for amino acids, succinyl-CoA for haem) and must be replenished by anaplerotic reactions, chiefly pyruvate carboxylase.",
      },
      function: {
        school: "Extracts most of the remaining energy from food molecules.",
        nursing:
          "Generates the NADH and FADH2 that drive ATP synthesis, and supplies building blocks for other pathways.",
        mbbs:
          "Final common oxidative pathway and a biosynthetic hub; its intermediates connect carbohydrate, lipid, amino acid and haem metabolism.",
      },
      clinical: {
        school: "",
        nursing:
          "Three of the enzymes feeding or within the cycle need thiamine (vitamin B1). In thiamine deficiency — classically in chronic alcohol use or hyperemesis — the cycle fails and Wernicke's encephalopathy follows. Give thiamine before or with glucose, never glucose alone.",
        mbbs:
          "Thiamine pyrophosphate is a cofactor for pyruvate dehydrogenase, alpha-ketoglutarate dehydrogenase and transketolase. Arsenic poisoning inhibits lipoic-acid-dependent dehydrogenases. Fumarate hydratase and succinate dehydrogenase mutations are tumour-suppressor defects causing hereditary leiomyomatosis/renal cell cancer and paraganglioma respectively, via pseudohypoxic HIF stabilisation.",
      },
      mnemonic:
        "Citrate Is Krebs' Starting Substrate For Making Oxaloacetate — citrate, isocitrate, α-ketoglutarate, succinyl-CoA, succinate, fumarate, malate, oxaloacetate.",
    },
    {
      id: "oxidative-phosphorylation",
      name: "Oxidative Phosphorylation",
      subject: "biochemistry",
      topic: "carbohydrate-metabolism",
      summary: "Electron transport chain plus ATP synthase — where most ATP is made.",
      description: {
        school:
          "The final stage. Energy carriers made earlier drop off electrons, which pass down a chain of proteins in the mitochondrial membrane. That pumps protons across the membrane, and the protons flowing back through an enzyme spin it like a turbine to make ATP. Oxygen is the final acceptor and becomes water.",
        nursing:
          "Four complexes on the inner mitochondrial membrane pass electrons from NADH and FADH2 to oxygen, pumping protons into the intermembrane space. The resulting gradient drives ATP synthase. This produces the great majority of cellular ATP, and it is why oxygen delivery is the thing you are really protecting when you manage airway, breathing and circulation.",
        mbbs:
          "Complexes I-IV establish a proton-motive force; ATP synthase (complex V) uses it to phosphorylate ADP — Mitchell's chemiosmotic hypothesis. NADH entering at complex I yields ~2.5 ATP, FADH2 at complex II ~1.5. Uncouplers (2,4-dinitrophenol, thermogenin in brown fat) dissipate the gradient, so oxygen consumption continues while ATP yield collapses and energy is released as heat.",
      },
      function: {
        school: "Makes most of the body's ATP, using oxygen.",
        nursing:
          "Couples oxygen consumption to ATP production; it is the reason tissue hypoxia causes organ failure so fast.",
        mbbs:
          "Converts redox energy to phosphate-bond energy with tight respiratory control — ADP availability normally sets the rate.",
      },
      clinical: {
        school: "",
        nursing:
          "Cyanide and carbon monoxide both stop this process. In cyanide poisoning the blood stays oxygen-rich because tissues cannot use it, so the patient is profoundly unwell with a high lactate and often normal oxygen saturations — never let a normal SpO2 reassure you here.",
        mbbs:
          "Cyanide and carbon monoxide inhibit complex IV; rotenone complex I; antimycin A complex III; oligomycin ATP synthase. Mitochondrial DNA is maternally inherited with heteroplasmy and a threshold effect, so disorders such as MELAS and LHON affect high-demand tissues (brain, muscle, optic nerve) most.",
      },
    },
  ],
};

const enzymes: Topic = {
  id: "enzymes",
  subject: "biochemistry",
  name: "Enzymes",
  color: "#cf5c8a",
  tagline: "Biological catalysts — kinetics, inhibition and why drugs target them.",
  overview: {
    school:
      "Enzymes are proteins that speed up chemical reactions in the body without being used up. Each one works on a specific molecule, like a lock and key, and they are sensitive to temperature and pH.",
    nursing:
      "Enzymes lower the activation energy of reactions and are specific for their substrate. Activity depends on temperature, pH and the presence of cofactors — which is why acidosis, hypothermia and electrolyte disturbance all impair cellular function. Many enzymes are also diagnostic: troponin and the transaminases are enzymes or enzyme-associated proteins leaking from damaged cells.",
    mbbs:
      "Catalysis works by transition-state stabilisation. Michaelis-Menten kinetics describe the hyperbolic relation v = Vmax[S]/(Km+[S]); Km is the substrate concentration at half Vmax and is inversely related to affinity. Allosteric enzymes give sigmoid kinetics instead and are the regulatory nodes of most pathways. Enzyme inhibition is the mechanism of a large share of the pharmacopoeia, so distinguishing competitive from non-competitive inhibition is directly clinically useful.",
  },
  entries: [
    {
      id: "enzyme-kinetics",
      name: "Enzyme Kinetics",
      subject: "biochemistry",
      topic: "enzymes",
      summary: "Michaelis-Menten: Km, Vmax and what they actually mean.",
      description: {
        school:
          "As you add more substrate, an enzyme works faster — until every enzyme molecule is busy. After that, adding more substrate makes no difference. That maximum speed is called Vmax.",
        nursing:
          "Reaction rate rises with substrate concentration until the enzyme is saturated at Vmax. Km is the substrate concentration giving half of Vmax, and it is a measure of affinity: a low Km means the enzyme binds its substrate tightly. This matters clinically because enzymes that eliminate drugs can saturate — once they do, a small dose increase can cause a large rise in blood level.",
        mbbs:
          "v = Vmax[S]/(Km + [S]). Km is inversely proportional to affinity and independent of enzyme concentration; Vmax is proportional to total enzyme. The Lineweaver-Burk double-reciprocal plot linearises this, with y-intercept 1/Vmax and x-intercept -1/Km, which is how inhibitor classes are distinguished graphically. Saturation explains zero-order kinetics: phenytoin, ethanol and high-dose aspirin all shift from first-order to zero-order elimination at therapeutic concentrations.",
      },
      function: {
        school: "Describes how fast an enzyme can work.",
        nursing:
          "Predicts how an enzyme responds to substrate load — including drug-metabolising enzymes.",
        mbbs:
          "Provides the quantitative framework for enzyme regulation, inhibitor classification and non-linear pharmacokinetics.",
      },
      clinical: {
        school: "",
        nursing:
          "Phenytoin is the classic example: once its metabolising enzyme is saturated, a small dose rise can tip a patient into toxicity with nystagmus, ataxia and confusion. Levels must be checked, not assumed from the dose.",
        mbbs:
          "Hexokinase (low Km, ~0.1 mM) saturates at normal glucose and so works at a near-constant rate; hepatic glucokinase (high Km, ~10 mM) does not, so hepatic glucose uptake tracks portal glucose. Alcohol dehydrogenase follows zero-order kinetics, giving a fixed elimination rate of roughly one unit per hour regardless of blood level.",
      },
      mnemonic: "Low Km = high affinity. Km is a concentration, not a speed.",
    },
    {
      id: "enzyme-inhibition",
      name: "Enzyme Inhibition",
      subject: "biochemistry",
      topic: "enzymes",
      summary: "Competitive, non-competitive and irreversible — and the drugs that use each.",
      description: {
        school:
          "Some molecules slow enzymes down. Competitive inhibitors look like the real substrate and compete for the same spot; others attach elsewhere and change the enzyme's shape so it works less well. Many medicines work this way.",
        nursing:
          "A competitive inhibitor binds the active site and can be overcome by more substrate; a non-competitive inhibitor binds elsewhere and cannot. Irreversible inhibitors bond permanently, so function only returns when new enzyme is made — which is why aspirin's effect on platelets lasts the platelet's whole 7-10 day lifespan rather than a few hours.",
        mbbs:
          "Competitive inhibition raises apparent Km with Vmax unchanged; non-competitive lowers Vmax with Km unchanged; uncompetitive (inhibitor binds only the ES complex) lowers both. Irreversible inhibitors form covalent adducts. Examples map directly onto therapeutics: statins (competitive, HMG-CoA reductase), methotrexate (competitive, dihydrofolate reductase), aspirin (irreversible, COX), omeprazole (irreversible, H+/K+ ATPase), organophosphates (irreversible, acetylcholinesterase).",
      },
      function: {
        school: "Slows or stops an enzyme — the basis of many drugs and poisons.",
        nursing:
          "Explains both therapeutic effects and antidote strategy, and why some drug effects outlast the drug itself.",
        mbbs:
          "Underpins rational drug design and the kinetic signature used to classify an inhibitor experimentally.",
      },
      clinical: {
        school: "",
        nursing:
          "In organophosphate poisoning the enzyme that clears acetylcholine is blocked, so the patient has excess cholinergic activity: salivation, sweating, small pupils, bradycardia, wheeze. Atropine treats the symptoms; pralidoxime must be given early, before the bond becomes permanent.",
        mbbs:
          "Methanol and ethylene glycol poisoning are treated with fomepizole or ethanol, which competitively inhibit alcohol dehydrogenase and prevent formation of the toxic metabolites. Organophosphate-inhibited acetylcholinesterase undergoes 'ageing' to an irreversible state, which is why pralidoxime must be given before ageing is complete.",
      },
      mnemonic:
        "Competitive raises Km (more substrate wins). Non-competitive lowers Vmax (nothing wins).",
    },
  ],
};

const proteins: Topic = {
  id: "proteins",
  subject: "biochemistry",
  name: "Proteins & Amino Acids",
  color: "#7a6cc4",
  tagline: "Structure, folding, and haemoglobin as the worked example.",
  overview: {
    school:
      "Proteins are long chains of amino acids folded into precise shapes. The shape determines the job — enzymes, antibodies, muscle fibres and oxygen carriers are all proteins.",
    nursing:
      "Twenty amino acids, nine of them essential, link by peptide bonds into chains that fold into a specific three-dimensional shape. Function follows shape, which is why heat, extremes of pH and some drugs denature proteins and destroy their activity. Albumin, clotting factors and haemoglobin are the proteins whose levels you will monitor most often.",
    mbbs:
      "Four structural levels: primary (sequence), secondary (alpha helix, beta sheet, stabilised by backbone hydrogen bonds), tertiary (overall fold, stabilised by hydrophobic interactions, salt bridges and disulphide bonds) and quaternary (subunit assembly). Anfinsen's work established that primary structure determines the native fold; chaperones accelerate it. Misfolding, not loss of synthesis, underlies amyloidoses and prion disease.",
  },
  entries: [
    {
      id: "protein-structure",
      name: "Protein Structure",
      subject: "biochemistry",
      topic: "proteins",
      summary: "Primary to quaternary — sequence determines fold determines function.",
      description: {
        school:
          "Amino acids join in a specific order (primary structure). The chain coils or pleats (secondary), folds into a 3D blob (tertiary), and sometimes several chains join together (quaternary). Change one amino acid and the whole thing can stop working.",
        nursing:
          "Primary structure is the amino acid sequence; secondary is local coiling into alpha helices and beta sheets; tertiary is the overall folded shape; quaternary is the assembly of several chains, as in haemoglobin's four. Denaturation by heat or pH unfolds the protein and abolishes function — the reason a fever above about 41°C is dangerous and why enzymes have narrow pH optima.",
        mbbs:
          "Secondary structure is stabilised by backbone hydrogen bonds; the Ramachandran plot defines permitted phi/psi angles. Tertiary structure is driven by the hydrophobic effect with contributions from salt bridges, hydrogen bonds and disulphide bridges. Collagen is the instructive exception: a triple helix with glycine at every third residue and hydroxyproline requiring vitamin C-dependent prolyl hydroxylase — which is why scurvy produces fragile vessels and poor wound healing.",
      },
      function: {
        school: "The folded shape is what lets a protein do its job.",
        nursing:
          "Determines binding specificity, catalysis and mechanical properties.",
        mbbs:
          "Encodes catalytic geometry, allosteric communication between subunits and ligand specificity.",
      },
      clinical: {
        school: "",
        nursing:
          "Sickle cell disease comes from a single amino acid change in haemoglobin. That one substitution makes the molecule stick together when oxygen is low, deforming the red cell — which is why dehydration, cold, infection and hypoxia all precipitate a crisis.",
        mbbs:
          "In HbS, glutamate is replaced by valine at position 6 of the beta chain; the hydrophobic valine allows polymerisation of deoxyHbS. Osteogenesis imperfecta results from glycine substitutions in collagen, where glycine's small size at every third residue is structurally obligatory. Alzheimer's, Parkinson's and the prion diseases are conformational diseases of misfolding, not of absent protein.",
      },
      mnemonic:
        "Primary = sequence, Secondary = sheets and spirals, Tertiary = three-dimensional, Quaternary = quorum of chains.",
    },
    {
      id: "haemoglobin",
      name: "Haemoglobin",
      subject: "biochemistry",
      topic: "proteins",
      summary: "Allosteric oxygen carrier; the dissociation curve explained.",
      description: {
        school:
          "The red protein in red blood cells that carries oxygen. It picks oxygen up in the lungs where there is plenty, and releases it in tissues where there is little.",
        nursing:
          "A four-subunit protein (two alpha, two beta in adults), each with an iron-containing haem group binding one O2 — four per molecule. Binding is cooperative: the first oxygen makes the next easier, giving the S-shaped dissociation curve. The curve shifts right (releasing oxygen more readily) when tissues are working hard — more CO2, more acid, higher temperature — which is exactly when they need it.",
        mbbs:
          "Cooperative binding reflects the T (taut, low affinity) to R (relaxed, high affinity) transition. Right shift (increased P50, reduced affinity) with raised PCO2, H+, temperature and 2,3-BPG — the Bohr effect; left shift with the opposite and with HbF, which lacks effective 2,3-BPG binding and so draws oxygen across the placenta. Oxygen content = (1.34 x Hb x SaO2) + (0.003 x PaO2), so content depends on haemoglobin mass, not saturation alone.",
      },
      function: {
        school: "Carries oxygen from the lungs to the rest of the body.",
        nursing:
          "Transports oxygen, carries some CO2 as carbamino compounds, and buffers hydrogen ions.",
        mbbs:
          "Allosteric O2 transport, CO2 carriage and the largest non-bicarbonate buffer in blood.",
      },
      clinical: {
        school: "",
        nursing:
          "Carbon monoxide binds haemoglobin far more tightly than oxygen and a standard pulse oximeter cannot tell them apart — so the reading looks normal while the patient is severely hypoxic. Suspect it from the history, give high-flow oxygen, and measure carboxyhaemoglobin.",
        mbbs:
          "CO has roughly 200-250 times the affinity of O2 and also left-shifts the curve for the remaining sites, impairing unloading as well as carriage. Methaemoglobinaemia (Fe3+) causes chocolate-brown blood, saturation stuck near 85% and is treated with methylene blue. Thalassaemias are quantitative globin chain defects; sickle cell is qualitative.",
      },
      mnemonic:
        "Right shift = Release: raised CO2, acid, heat, 2,3-BPG, Exercise. 'CADET, face Right!' — CO2, Acid, 2,3-DPG, Exercise, Temperature.",
    },
  ],
};

const vitamins: Topic = {
  id: "vitamins",
  subject: "biochemistry",
  name: "Vitamins & Cofactors",
  color: "#4fa36b",
  tagline: "What the coenzymes do, and what happens when they run out.",
  overview: {
    school:
      "Vitamins are substances your body needs in small amounts but mostly cannot make. Water-soluble ones are not stored much, so you need them regularly; fat-soluble ones are stored in the liver and fat, so they can build up to toxic levels.",
    nursing:
      "Water-soluble vitamins (B complex and C) are largely unstored and deficiency appears within weeks to months; fat-soluble vitamins (A, D, E, K) are stored and can cause toxicity in excess, and their absorption fails in fat malabsorption. Most B vitamins act as coenzymes, so deficiency presents as failure of the pathways they serve — which is why the symptoms hit high-turnover tissues first: blood, gut and nervous system.",
    mbbs:
      "B vitamins are coenzyme precursors: thiamine to TPP (oxidative decarboxylations, transketolase), riboflavin to FAD, niacin to NAD+, pantothenate to CoA, pyridoxine to PLP (transaminations, decarboxylations), biotin (carboxylations), folate to THF and B12 to methylcobalamin/adenosylcobalamin (one-carbon transfer). Vitamin C is the cofactor for prolyl and lysyl hydroxylase; vitamin K is the cofactor for gamma-carboxylation of factors II, VII, IX, X, protein C and protein S.",
  },
  entries: [
    {
      id: "b12-folate",
      name: "Vitamin B12 & Folate",
      subject: "biochemistry",
      topic: "vitamins",
      summary: "One-carbon metabolism; megaloblastic anaemia and the neurological trap.",
      description: {
        school:
          "Two vitamins needed to make DNA, and so to make new cells. Without them, the body cannot produce red blood cells properly and they come out large and few — a type of anaemia.",
        nursing:
          "Both are needed for DNA synthesis, so deficiency affects rapidly dividing cells first and produces a megaloblastic anaemia with large red cells and hypersegmented neutrophils. The vital difference: B12 deficiency also causes irreversible neurological damage. Giving folate alone corrects the blood picture while the spinal cord disease progresses silently — so always check B12 before treating with folate.",
        mbbs:
          "B12 is absorbed in the terminal ileum bound to intrinsic factor from gastric parietal cells; folate is absorbed in the jejunum. Both feed one-carbon metabolism: methylene-THF is required for thymidylate synthesis, and B12 is the cofactor for methionine synthase, which regenerates THF from methyl-THF — the methyl-folate trap. B12 is additionally the cofactor for methylmalonyl-CoA mutase, so raised methylmalonic acid distinguishes B12 from folate deficiency (homocysteine rises in both).",
      },
      function: {
        school: "Needed to make DNA and healthy red blood cells.",
        nursing:
          "DNA synthesis and, for B12, maintenance of myelin in the spinal cord and peripheral nerves.",
        mbbs:
          "Thymidylate synthesis, methionine regeneration and, for B12 alone, methylmalonyl-CoA isomerisation.",
      },
      clinical: {
        school: "",
        nursing:
          "Patients after gastrectomy or with terminal ileal disease, long-term metformin or vegan diets are at risk. Subacute combined degeneration of the cord causes numbness, loss of position sense and an unsteady gait — ask about it, because the anaemia may be mild or absent.",
        mbbs:
          "Pernicious anaemia is autoimmune destruction of parietal cells with anti-intrinsic-factor antibodies. Subacute combined degeneration affects the dorsal columns and lateral corticospinal tracts. Periconceptual folate reduces neural tube defects; methotrexate, trimethoprim and phenytoin are folate antagonists.",
      },
      mnemonic:
        "Both cause big red cells; only B12 causes neurology. Methylmalonic acid is the B12-specific marker.",
    },
    {
      id: "vitamin-d",
      name: "Vitamin D",
      subject: "biochemistry",
      topic: "vitamins",
      summary: "Skin to liver to kidney; calcium homeostasis and bone disease.",
      description: {
        school:
          "Made in your skin when sunlight hits it, then activated by the liver and kidneys. It helps you absorb calcium from food, so without it bones become soft and weak.",
        nursing:
          "Synthesised in skin from 7-dehydrocholesterol under UVB, then hydroxylated in the liver to 25-OH vitamin D (the storage form you measure) and in the kidney to 1,25-dihydroxy vitamin D (the active form). It raises calcium by increasing gut absorption. Deficiency causes rickets in children and osteomalacia in adults, and is common in people with little sun exposure, darker skin, or malabsorption.",
        mbbs:
          "Hepatic 25-hydroxylase then renal 1-alpha-hydroxylase, the latter stimulated by PTH and low phosphate and inhibited by FGF23. Calcitriol increases intestinal calcium and phosphate absorption, enhances PTH-mediated bone resorption and promotes renal calcium reabsorption. Chronic kidney disease impairs 1-alpha-hydroxylation, producing hypocalcaemia, secondary hyperparathyroidism and renal osteodystrophy — hence the use of active analogues such as alfacalcidol rather than plain cholecalciferol.",
      },
      function: {
        school: "Helps the body absorb calcium and keep bones strong.",
        nursing:
          "Maintains calcium and phosphate for bone mineralisation and neuromuscular function.",
        mbbs:
          "Acts through the nuclear vitamin D receptor to regulate calcium-phosphate homeostasis with PTH and FGF23.",
      },
      clinical: {
        school: "",
        nursing:
          "Rickets in a child shows as bowed legs, delayed walking and a swollen 'rickety rosary' at the costochondral junctions; osteomalacia in an adult causes bone pain and proximal muscle weakness. Patients in chronic kidney disease need the activated form, because their kidneys cannot perform the final step.",
        mbbs:
          "Biochemistry of osteomalacia: low or normal calcium, low phosphate, raised alkaline phosphatase and raised PTH. Distinguish from osteoporosis, where biochemistry is normal and the defect is bone mass, not mineralisation. Excess vitamin D causes hypercalcaemia with nephrocalcinosis.",
      },
    },
  ],
};

export const biochemistry: Subject = {
  id: "biochemistry",
  name: "Biochemistry",
  short: "Biochem",
  kind: "subject",
  color: "#e0803a",
  hasModel: false,
  tagline: "The chemistry of life — metabolism, enzymes, proteins and vitamins.",
  overview: {
    school:
      "Biochemistry is the chemistry happening inside you right now: how food becomes energy, how proteins are built, and why vitamins matter. It explains the 'why' behind a lot of biology you already know.",
    nursing:
      "The molecular basis of the things you measure and correct at the bedside: glucose, lactate, electrolytes, liver enzymes, clotting factors and nutritional deficiencies. Understanding the pathway makes the result interpretable rather than memorised.",
    mbbs:
      "Metabolic pathways and their regulation, enzyme kinetics and inhibition, protein structure-function relationships and micronutrient coenzymes — with the clinical correlates (inborn errors, poisonings, deficiency states) that make each pathway examinable and useful.",
  },
  topics: [carbohydrateMetabolism, enzymes, proteins, vitamins],
};
