import type { PhysiologyModule } from "@/lib/content-types";

/**
 * Physiology modules.
 *
 * Anatomy answers "what is this"; physiology answers "what happens, in
 * what order". So each module is a sequence of steps the learner scrubs
 * through, with readouts that change as they go — the same way a lecturer
 * walks a pressure-volume loop one phase at a time rather than showing
 * the finished graph.
 */
export const PHYSIOLOGY_MODULES: readonly PhysiologyModule[] = [
  {
    id: "cardiac-cycle",
    name: "The Cardiac Cycle",
    subject: "anatomy",
    topic: "cardiovascular",
    tagline: "One heartbeat, phase by phase — pressures, volumes and valves.",
    minLevel: "school",
    overview: {
      school:
        "Every heartbeat has two main parts: systole, when the heart muscle squeezes and pushes blood out, and diastole, when it relaxes and fills again. Valves snap shut at the right moments to stop blood flowing backwards — and those closing valves are what makes the 'lub-dub' sound.",
      nursing:
        "At a rate of 75/min the whole cycle takes 0.8 s: atrial systole 0.1 s, ventricular systole 0.3 s, diastole 0.4 s. Note that the ventricle spends more of each cycle filling than ejecting — which is why tachycardia shortens diastole first and compromises both filling and coronary perfusion. S1 is mitral and tricuspid closure at the start of ventricular systole; S2 is aortic and pulmonary closure at its end.",
      mbbs:
        "Seven phases: atrial systole, isovolumetric contraction, rapid ejection, reduced ejection, isovolumetric relaxation, rapid filling and reduced filling (diastasis). Valve events are governed entirely by pressure gradients, not by active valve motion. The pressure-volume loop encloses external stroke work; its width is stroke volume and its upper-left corner tracks the end-systolic pressure-volume relationship, an afterload-independent index of contractility.",
    },
    steps: [
      {
        id: "atrial-systole",
        title: "Atrial systole",
        at: 0.0,
        highlights: ["sa-node", "heart"],
        readouts: { "LV volume": "~110 → 130 mL", "LV pressure": "~5 → 10 mmHg", Valves: "AV open, semilunar shut" },
        detail: {
          school:
            "The two atria squeeze, topping up the ventricles with the last bit of blood before they contract.",
          nursing:
            "The P wave on the ECG precedes this. Atrial contraction adds the final 20-30% of ventricular filling — which is why patients in atrial fibrillation, who lose coordinated atrial contraction, can drop their cardiac output noticeably.",
          mbbs:
            "Follows atrial depolarisation (P wave). Contributes 10-30% of end-diastolic volume at rest, rising in importance with tachycardia or stiff ventricles. Produces the 'a' wave in the jugular venous pulse; loss of it in AF removes the a wave entirely.",
        },
      },
      {
        id: "isovolumetric-contraction",
        title: "Isovolumetric contraction",
        at: 0.16,
        highlights: ["left-ventricle"],
        readouts: { "LV volume": "130 mL (unchanged)", "LV pressure": "10 → 80 mmHg", Valves: "all shut" },
        detail: {
          school:
            "The ventricles start to squeeze, but all four valves are shut, so no blood moves yet — pressure just builds. This is when the first heart sound happens.",
          nursing:
            "Ventricular pressure rises above atrial pressure, slamming the mitral and tricuspid valves shut: that is S1, the 'lub'. No blood leaves yet because aortic pressure is still higher. Volume is unchanged — hence 'isovolumetric'.",
          mbbs:
            "Begins at mitral closure and ends at aortic opening. Pressure rises steeply at constant volume; this phase consumes significant oxygen while performing no external work, which is why afterload reduction is so effective at relieving ischaemia. Corresponds to the QRS-to-early-ST interval.",
        },
      },
      {
        id: "rapid-ejection",
        title: "Rapid ejection",
        at: 0.33,
        highlights: ["left-ventricle", "aorta"],
        readouts: { "LV volume": "130 → 75 mL", "LV pressure": "80 → 120 mmHg", Valves: "semilunar open" },
        detail: {
          school:
            "Pressure beats the aorta's, the exit valves fly open, and most of the blood is pushed out in a rush.",
          nursing:
            "The aortic valve opens once ventricular pressure exceeds aortic diastolic pressure (~80 mmHg). About 70% of the stroke volume leaves in this phase, generating the pulse you palpate.",
          mbbs:
            "Aortic valve opens; ejection is rapid because of the steep ventriculo-aortic gradient and high ventricular dP/dt. Aortic pressure rises to systolic peak while ventricular volume falls toward end-systolic volume.",
        },
      },
      {
        id: "reduced-ejection",
        title: "Reduced ejection",
        at: 0.48,
        highlights: ["left-ventricle", "aorta"],
        readouts: { "LV volume": "75 → 60 mL", "LV pressure": "120 → 100 mmHg", Valves: "semilunar open" },
        detail: {
          school: "The flow slows down as the ventricle starts to relax.",
          nursing:
            "Ejection continues more slowly as repolarisation begins (T wave). End-systolic volume is about 50-60 mL, so roughly 60-70% of what was in the ventricle has been ejected — the ejection fraction.",
          mbbs:
            "Ventricular pressure begins to fall below aortic pressure, yet flow continues briefly by inertia. Ejection fraction = stroke volume / end-diastolic volume, normally 55-70%.",
        },
      },
      {
        id: "isovolumetric-relaxation",
        title: "Isovolumetric relaxation",
        at: 0.62,
        highlights: ["left-ventricle"],
        readouts: { "LV volume": "60 mL (unchanged)", "LV pressure": "100 → 5 mmHg", Valves: "all shut" },
        detail: {
          school:
            "The ventricles relax with all valves shut again. The exit valves snapping closed makes the second heart sound.",
          nursing:
            "Falling ventricular pressure lets aortic and pulmonary valves shut — that is S2, the 'dub'. Coronary filling happens mostly now and through diastole, because during systole the contracting muscle compresses its own vessels.",
          mbbs:
            "Aortic closure produces the incisura (dicrotic notch) on the aortic pressure trace. Pressure falls rapidly at constant volume. Physiological splitting of S2 widens on inspiration because increased venous return delays pulmonary valve closure.",
        },
      },
      {
        id: "rapid-filling",
        title: "Rapid filling",
        at: 0.78,
        highlights: ["heart"],
        readouts: { "LV volume": "60 → 105 mL", "LV pressure": "~5 mmHg", Valves: "AV open" },
        detail: {
          school:
            "The exit valves are shut and the entry valves open, so blood pours in from the atria to refill the ventricles.",
          nursing:
            "Ventricular pressure falls below atrial pressure and the mitral and tricuspid valves open. Most filling is passive and happens here — no atrial contraction needed. An audible third heart sound in this phase can be normal in the young but suggests volume overload in older adults.",
          mbbs:
            "Ventricular pressure falls below atrial, AV valves open and rapid passive filling follows, aided by elastic recoil of the ventricle (diastolic suction). A pathological S3 arises from rapid deceleration of inflow into a dilated, compliant ventricle.",
        },
      },
      {
        id: "diastasis",
        title: "Reduced filling (diastasis)",
        at: 0.92,
        highlights: ["heart"],
        readouts: { "LV volume": "105 → 110 mL", "LV pressure": "~5 mmHg", Valves: "AV open" },
        detail: {
          school: "Filling slows to a trickle as the ventricles reach a comfortable full.",
          nursing:
            "The longest phase at rest and the first to be sacrificed when heart rate rises. This is the physiological reason sustained tachycardia reduces cardiac output rather than increasing it indefinitely.",
          mbbs:
            "Atrial and ventricular pressures nearly equilibrate and filling almost ceases. Diastasis shortens disproportionately with tachycardia, so above ~180/min end-diastolic volume and hence stroke volume fall, and coronary perfusion time falls with them.",
        },
      },
    ],
  },
  {
    id: "gas-exchange",
    name: "Gas Exchange & Breathing Mechanics",
    subject: "anatomy",
    topic: "respiratory",
    tagline: "How pressure gradients move air, and how oxygen crosses into blood.",
    minLevel: "school",
    overview: {
      school:
        "Air moves because of pressure differences. When the diaphragm contracts, the chest gets bigger and the pressure inside drops below the air outside, so air flows in. Breathing out at rest needs no effort — the lungs simply spring back.",
      nursing:
        "Inspiration is active: diaphragm and external intercostals enlarge the thorax, intrapleural pressure falls from about -5 to -8 cmH2O, and air flows in down the gradient. Expiration at rest is passive elastic recoil. Accessory muscle use, tracheal tug and intercostal recession all mean the patient is paying a high metabolic price to breathe — escalate rather than reassure.",
      mbbs:
        "Flow is driven by the alveolar-to-atmospheric pressure difference and opposed by airway resistance and the elastic recoil of lung and chest wall. Intrapleural pressure is subatmospheric throughout quiet breathing because of opposing lung and chest wall recoil; loss of that negative pressure (pneumothorax) collapses the lung. Compliance (ΔV/ΔP) is reduced in fibrosis and increased in emphysema; surfactant raises compliance and prevents alveolar collapse per Laplace's law.",
    },
    steps: [
      {
        id: "inspiration",
        title: "Inspiration",
        at: 0.0,
        highlights: ["diaphragm", "trachea", "lung-right", "lung-left"],
        readouts: { "Intrapleural P": "-5 → -8 cmH2O", "Alveolar P": "0 → -1 cmH2O", Flow: "inward" },
        detail: {
          school:
            "The diaphragm flattens and the ribs lift, making the chest cavity bigger. Pressure inside falls and air rushes in.",
          nursing:
            "Diaphragm contracts and descends 1-2 cm, external intercostals lift and rotate the ribs ('pump handle' and 'bucket handle' movements). Tidal volume is about 500 mL in an adult, of which 150 mL stays in dead space.",
          mbbs:
            "Diaphragmatic descent and rib elevation increase all three thoracic diameters. Intrapleural pressure falls, transpulmonary pressure rises, alveoli expand and alveolar pressure becomes subatmospheric, generating inward flow until alveolar pressure equals atmospheric.",
        },
      },
      {
        id: "diffusion",
        title: "Diffusion at the alveolus",
        at: 0.35,
        highlights: ["alveoli"],
        readouts: { "Alveolar PO2": "~100 mmHg", "Venous PO2": "~40 mmHg", Barrier: "0.2-0.6 μm" },
        detail: {
          school:
            "Inside the tiny air sacs, oxygen moves into the blood and carbon dioxide moves out, simply because each gas moves from where there is more of it to where there is less.",
          nursing:
            "Oxygen diffuses from alveolar air (PO2 ~100 mmHg) into capillary blood (PO2 ~40 mmHg); carbon dioxide diffuses the other way down a much smaller gradient (45 to 40 mmHg) but crosses about 20 times faster because it is far more soluble. That solubility difference is why hypoxia appears before hypercapnia in most lung disease.",
          mbbs:
            "Fick's law: flux is proportional to area x diffusion coefficient x ΔP / thickness. Equilibration occurs within ~0.25 s of the 0.75 s capillary transit, so O2 uptake is normally perfusion-limited, with diffusion reserve lost only in advanced interstitial disease or at altitude.",
        },
      },
      {
        id: "transport",
        title: "Oxygen transport",
        at: 0.62,
        highlights: ["heart", "aorta"],
        readouts: { "SaO2": "~97-98%", "Hb-bound O2": "~98.5% of total", Dissolved: "~1.5%" },
        detail: {
          school:
            "Oxygen does not just float in the blood — it is carried by haemoglobin inside red blood cells, which is what makes blood red.",
          nursing:
            "Each gram of haemoglobin carries 1.34 mL of oxygen; almost all oxygen travels bound to Hb, with very little dissolved. This is why a patient with severe anaemia can have a perfectly normal oxygen saturation and still be dangerously short of oxygen delivery — saturation is a percentage, not an amount.",
          mbbs:
            "Oxygen content = (1.34 x Hb x SaO2) + (0.003 x PaO2). The sigmoid dissociation curve reflects cooperative binding; it shifts right (reduced affinity, enhanced unloading) with raised CO2, H+, temperature and 2,3-DPG — the Bohr effect — and left with the opposite and with fetal haemoglobin.",
        },
      },
      {
        id: "expiration",
        title: "Expiration",
        at: 0.88,
        highlights: ["diaphragm", "lung-right", "lung-left"],
        readouts: { "Intrapleural P": "-8 → -5 cmH2O", "Alveolar P": "0 → +1 cmH2O", Flow: "outward" },
        detail: {
          school:
            "The diaphragm relaxes and the stretched lungs spring back, pushing air out. You do not have to do anything.",
          nursing:
            "Passive at rest, driven by elastic recoil. Forced expiration recruits the abdominal muscles and internal intercostals. A prolonged expiratory phase with wheeze indicates airflow obstruction.",
          mbbs:
            "Elastic recoil raises alveolar pressure above atmospheric. In obstructive disease, dynamic airway compression during forced expiration creates an equal pressure point beyond which further effort does not increase flow — the basis of effort-independent flow limitation and of pursed-lip breathing as a compensatory strategy.",
        },
      },
    ],
  },
  {
    id: "nephron-function",
    name: "Nephron Function",
    subject: "anatomy",
    topic: "urinary",
    tagline: "Filter everything, then take back what you need.",
    minLevel: "nursing",
    overview: {
      school:
        "The kidney works by being wasteful first and careful second: it filters a huge amount of fluid out of the blood, then takes back almost all of it, keeping only what needs to go.",
      nursing:
        "About 180 L is filtered per day and 178-179 L reabsorbed, leaving 1-2 L of urine. Four processes: filtration at the glomerulus, reabsorption and secretion along the tubule, and final excretion. Knowing which segment does what explains where each diuretic acts and which electrolyte it disturbs.",
      mbbs:
        "GFR is set by net filtration pressure across the glomerular capillary and is autoregulated by myogenic and tubuloglomerular feedback. Proximal reabsorption is bulk and isotonic; the loop establishes the medullary gradient by countercurrent multiplication; the distal nephron performs fine, hormonally regulated adjustment of sodium, potassium, acid and water.",
    },
    steps: [
      {
        id: "filtration",
        title: "Glomerular filtration",
        at: 0.0,
        highlights: ["nephron", "kidney"],
        readouts: { GFR: "~125 mL/min", "Filtered/day": "~180 L", Barrier: "excludes cells & most protein" },
        detail: {
          school:
            "Blood is pushed through a very fine sieve. Water and small things pass through; blood cells and large proteins stay behind.",
          nursing:
            "Driven by blood pressure. Normal GFR is about 125 mL/min. Protein or blood in the urine means the filter is damaged — which is why urine dipstick is such a cheap, high-yield test.",
          mbbs:
            "Net filtration pressure = glomerular capillary hydrostatic pressure - (Bowman's hydrostatic + capillary oncotic pressure), roughly 55 - (15 + 30) = 10 mmHg. Filtration is restricted by size and by the negative charge of the GBM, so albumin is largely excluded even though it is small enough to pass.",
        },
      },
      {
        id: "pct",
        title: "Proximal tubule reabsorption",
        at: 0.3,
        highlights: ["nephron"],
        readouts: { "Na+ reabsorbed": "~65%", Glucose: "100% (SGLT2)", Fluid: "isotonic" },
        detail: {
          school: "Most of the useful material — sugar, salts and water — is taken straight back here.",
          nursing:
            "Reabsorbs about two-thirds of filtered sodium and water, and normally all the glucose and amino acids. Glucose appears in urine only once the transport maximum is exceeded, at a blood glucose of roughly 10-11 mmol/L — the reason glycosuria is a late, insensitive sign of diabetes.",
          mbbs:
            "Isotonic bulk reabsorption driven by basolateral Na+/K+ ATPase, with Na+ entry coupled to glucose (SGLT2), amino acids and phosphate, and H+ secretion via NHE3 driving bicarbonate reclamation. SGLT2 inhibitors act here, lowering the renal glucose threshold.",
        },
      },
      {
        id: "loop",
        title: "Loop of Henle — countercurrent multiplication",
        at: 0.55,
        highlights: ["nephron"],
        readouts: { "Medullary osmolality": "up to 1200 mOsm/kg", "Descending limb": "water permeable", "Ascending limb": "solute only" },
        detail: {
          school:
            "A long hairpin loop dips into the salty middle of the kidney. This is the trick that lets you make concentrated urine and save water.",
          nursing:
            "The descending limb loses water; the thick ascending limb pumps out salt without water, making the fluid dilute and the surrounding tissue salty. Loop diuretics block that pump — hence their potency, and hence the potassium, magnesium and calcium losses that follow.",
          mbbs:
            "The thin descending limb is water-permeable and solute-impermeable; the thick ascending limb actively transports Na+, K+ and 2Cl- via NKCC2 while being water-impermeable. Repeated cycling multiplies a small single-effect gradient into a corticopapillary gradient up to 1200 mOsm/kg, preserved by countercurrent exchange in the vasa recta and by urea recycling. Furosemide inhibits NKCC2, abolishing the gradient.",
        },
      },
      {
        id: "collecting-duct",
        title: "Distal tubule & collecting duct — fine tuning",
        at: 0.85,
        highlights: ["nephron", "bladder"],
        readouts: { ADH: "sets water permeability", Aldosterone: "Na+ in, K+ out", "Urine osmolality": "50-1200 mOsm/kg" },
        detail: {
          school:
            "The last stretch decides exactly how much water and salt to keep, depending on what your body needs right then.",
          nursing:
            "ADH from the posterior pituitary makes the collecting duct water-permeable, concentrating urine when you are dry. Aldosterone retains sodium and excretes potassium. This is why dehydration gives small volumes of dark urine, and why spironolactone raises serum potassium.",
          mbbs:
            "ADH binds V2 receptors, raising cAMP and inserting aquaporin-2 into the apical membrane; its absence gives dilute urine (diabetes insipidus). Aldosterone acts on principal cells to increase ENaC and Na+/K+ ATPase activity, driving Na+ reabsorption and K+ secretion; alpha-intercalated cells secrete H+ for acid-base control.",
        },
      },
    ],
  },
  {
    id: "digestion-of-a-meal",
    name: "Digestion of a Meal",
    subject: "anatomy",
    topic: "digestive",
    tagline: "Mouth to rectum — where each nutrient is broken down and absorbed.",
    minLevel: "school",
    overview: {
      school:
        "Food takes about a day to travel from your mouth to the end of your bowel. Along the way it is chewed, churned, mixed with juices from the liver and pancreas, and stripped of everything useful. What is left is mostly water, fibre and bacteria.",
      nursing:
        "Transit is roughly 1 minute in the oesophagus, 2 to 4 hours in the stomach, 3 to 5 hours in the small bowel and 12 to 48 hours in the colon. Knowing where a process happens explains the symptom: vomiting undigested food points high, steatorrhoea points to pancreas or bile, and B12 deficiency points to the terminal ileum.",
      mbbs:
        "Mechanical and chemical digestion proceed in series with regional specialisation. Gastrin, secretin, CCK and GIP coordinate secretion with delivery, and almost all absorption occurs in the small intestine — the colon's contribution is water, electrolytes and bacterial fermentation products.",
    },
    steps: [
      {
        id: "mouth",
        title: "Chewing and swallowing",
        at: 0.0,
        highlights: ["oral-cavity", "tongue", "teeth-and-gingiva", "submandibular-glands"],
        readouts: { Time: "~1 min", Enzyme: "salivary amylase", pH: "~6.8" },
        detail: {
          school:
            "Teeth break food up and saliva makes it slippery. Saliva also starts digesting starch, which is why bread begins to taste sweet if you chew it long enough.",
          nursing:
            "The voluntary phase of swallowing ends when the bolus passes the faucial arches; after that the reflex takes over and the airway closes. An unsafe swallow is the point at which eating becomes an aspiration risk, which is why a swallow assessment precedes oral intake after stroke.",
          mbbs:
            "Salivary alpha-amylase begins starch hydrolysis but is inactivated by gastric acid, so its contribution is modest. The pharyngeal phase is an all-or-nothing brainstem reflex coordinated by the nucleus ambiguus and solitary nucleus.",
        },
      },
      {
        id: "oesophageal-transit",
        title: "Peristalsis down the oesophagus",
        at: 0.12,
        highlights: ["oesophagus", "pharynx"],
        readouts: { Time: "~8 s", Mechanism: "primary peristalsis", Sphincters: "UOS then LOS relax" },
        detail: {
          school:
            "The oesophagus squeezes in a wave behind the food, pushing it down. Gravity is not needed — you could swallow upside down.",
          nursing:
            "The lower oesophageal sphincter relaxes ahead of the bolus and closes behind it. Incompetence here is reflux; failure to relax is achalasia.",
          mbbs:
            "Primary peristalsis follows the swallow; secondary peristalsis is triggered by residual distension. Lower sphincter relaxation is vagally mediated by nitric oxide and VIP from inhibitory myenteric neurons.",
        },
      },
      {
        id: "gastric-phase",
        title: "Churning in the stomach",
        at: 0.28,
        highlights: ["stomach"],
        readouts: { Time: "2-4 h", pH: "1.5-3.5", Enzyme: "pepsin (from pepsinogen)" },
        detail: {
          school:
            "The stomach squeezes food into a thick soup and adds strong acid, which kills most germs and starts breaking down protein.",
          nursing:
            "Acid converts pepsinogen to pepsin and sterilises the meal. Intrinsic factor made here is essential for B12 absorption much further down, in the terminal ileum — which is why gastric surgery causes B12 deficiency.",
          mbbs:
            "Parietal cells secrete H+ via the H+/K+-ATPase, the target of proton pump inhibitors, and intrinsic factor. Gastrin from antral G cells drives secretion; somatostatin from D cells restrains it. Fat and acid in the duodenum slow gastric emptying by enterogastric reflexes.",
        },
      },
      {
        id: "duodenal-mixing",
        title: "Bile and pancreatic juice arrive",
        at: 0.45,
        highlights: ["duodenum", "gallbladder", "biliary-tract", "pancreas", "liver"],
        readouts: { Hormones: "secretin, CCK", pH: "neutralised to ~7", Enzymes: "lipase, protease, amylase" },
        detail: {
          school:
            "In the first part of the small intestine, bile from the gallbladder breaks fat into droplets and juices from the pancreas digest fat, protein and starch.",
          nursing:
            "Acid entering the duodenum triggers secretin, which calls for bicarbonate; fat and protein trigger CCK, which contracts the gallbladder and releases pancreatic enzymes. This is why gallstone pain typically follows a fatty meal.",
          mbbs:
            "S cells release secretin and I cells CCK. Bile salts emulsify fat into micelles, raising the surface area for lipase. Pancreatic proteases arrive as zymogens activated by duodenal enterokinase — premature intrapancreatic activation is the mechanism of pancreatitis.",
        },
      },
      {
        id: "small-bowel-absorption",
        title: "Absorption in the jejunum",
        at: 0.62,
        highlights: ["jejunum", "small-intestine", "mesentery"],
        readouts: { Time: "3-5 h", Surface: "villi and microvilli", Absorbed: "sugars, amino acids, fats" },
        detail: {
          school:
            "Most of the goodness is absorbed here. The lining is folded into millions of tiny fingers, giving a huge surface for nutrients to cross into the blood.",
          nursing:
            "Carbohydrate, protein, fat, water-soluble vitamins and most minerals are absorbed here. Coeliac disease flattens these villi, which is why it causes iron and folate deficiency before anything else.",
          mbbs:
            "Brush-border hydrolysis precedes transport. Sodium-coupled glucose transport via SGLT1 is the principle behind oral rehydration solution. Absorbed long-chain fats enter lacteals as chylomicrons and bypass the portal vein, draining via the thoracic duct.",
        },
      },
      {
        id: "terminal-ileum",
        title: "The terminal ileum's special job",
        at: 0.76,
        highlights: ["ileum", "caecum", "appendix"],
        readouts: { Absorbed: "vitamin B12, bile salts", Recycled: "~95% of bile salts" },
        detail: {
          school:
            "The last part of the small intestine absorbs vitamin B12 and collects the bile so it can be used again.",
          nursing:
            "This is the only place B12 and bile salts are absorbed. After terminal ileal resection or in Crohn's disease, B12 must be given by injection — oral tablets cannot work, because the absorption site is gone.",
          mbbs:
            "B12 bound to intrinsic factor binds cubilin receptors here. Enterohepatic recirculation returns bile salts to the liver several times per meal; interruption causes bile-salt diarrhoea and fat malabsorption with fat-soluble vitamin deficiency.",
        },
      },
      {
        id: "colon",
        title: "Water recovery in the colon",
        at: 0.88,
        highlights: ["large-intestine"],
        readouts: { Time: "12-48 h", Absorbed: "1-2 L water daily", Produced: "short-chain fatty acids, vitamin K" },
        detail: {
          school:
            "The large intestine takes back the water, leaving solid waste. Bacteria living here feed on the fibre and make some vitamins for you.",
          nursing:
            "Losing this water-absorbing capacity is what makes diarrhoeal illness dangerous so quickly, especially in children and older people.",
          mbbs:
            "Aldosterone-sensitive sodium absorption with passive water follow. Colonic flora ferment resistant starch to butyrate, the preferred fuel of colonocytes, and synthesise vitamin K.",
        },
      },
      {
        id: "storage",
        title: "Storage and continence",
        at: 1.0,
        highlights: ["rectum"],
        readouts: { Trigger: "rectal distension", Reflex: "rectoanal inhibitory" },
        detail: {
          school:
            "Waste is stored in the rectum until it is convenient to go to the toilet.",
          nursing:
            "Distension creates the urge to defecate. Overflow diarrhoea around impacted faeces is easily mistaken for simple diarrhoea — examine before treating.",
          mbbs:
            "The rectoanal inhibitory reflex relaxes the internal sphincter on distension while the sampling reflex discriminates flatus from stool; its absence is diagnostic of Hirschsprung disease.",
        },
      },
    ],
  },
  {
    id: "stress-response",
    name: "The Stress Response",
    subject: "anatomy",
    topic: "endocrine",
    tagline: "Two axes, two speeds — adrenaline in seconds, cortisol in minutes.",
    minLevel: "school",
    overview: {
      school:
        "When you are frightened or hurt, your body reacts in two waves. A fast nerve signal releases adrenaline within seconds, giving you a racing heart. A slower hormone signal releases cortisol over minutes, which keeps blood sugar up while the stress lasts.",
      nursing:
        "The sympatho-adrenal response is immediate; the hypothalamic-pituitary-adrenal axis takes minutes to hours. This matters clinically: a patient on long-term steroids has a suppressed HPA axis and cannot mount the second wave, so they need extra steroid cover during illness or surgery.",
      mbbs:
        "Two limbs operate on different timescales. Sympathetic preganglionic fibres stimulate adrenal medullary chromaffin cells directly for catecholamine release within seconds, while CRH drives ACTH and then cortisol over minutes, with negative feedback at both hypothalamus and pituitary.",
    },
    steps: [
      {
        id: "perception",
        title: "The threat is registered",
        at: 0.0,
        highlights: ["brain"],
        readouts: { Timescale: "milliseconds", Structures: "amygdala, hypothalamus" },
        detail: {
          school:
            "The brain recognises danger and sends signals out before you have consciously thought about it.",
          nursing:
            "The response is triggered by perceived threat, not only physical injury — which is why anxiety produces identical physical signs to haemorrhage in the early stages.",
          mbbs:
            "Amygdala output to the paraventricular nucleus and brainstem initiates both limbs simultaneously; the cortical appraisal that follows can amplify or dampen it.",
        },
      },
      {
        id: "sympathetic-surge",
        title: "Adrenaline: the fast wave",
        at: 0.3,
        highlights: ["adrenal-glands", "heart"],
        readouts: { Timescale: "seconds", Hormone: "adrenaline, noradrenaline", Effect: "HR and BP rise" },
        detail: {
          school:
            "Adrenaline makes your heart beat faster and harder, opens your airways and sends more blood to your muscles.",
          nursing:
            "Tachycardia, tachypnoea, pallor, sweating and anxiety. In a bleeding patient these are compensatory and can keep blood pressure normal until a large volume has been lost — which is why a normal blood pressure is not reassurance.",
          mbbs:
            "The adrenal medulla is effectively a sympathetic ganglion without axons; chromaffin cells release catecholamines directly into the circulation. Beta-1 raises rate and contractility, beta-2 dilates bronchi and skeletal muscle vessels, alpha-1 constricts skin and splanchnic beds.",
        },
      },
      {
        id: "hpa-activation",
        title: "The pituitary takes over",
        at: 0.6,
        highlights: ["pituitary-gland"],
        readouts: { Timescale: "minutes", Hormone: "CRH then ACTH", Route: "hypophyseal portal system" },
        detail: {
          school:
            "The brain also signals the pituitary gland, which sends a hormone through the blood telling the adrenal glands to make cortisol.",
          nursing:
            "This second, slower wave sustains the response. It is the limb suppressed by long-term steroid therapy.",
          mbbs:
            "CRH reaches the anterior pituitary through the hypophyseal portal system — a vascular, not neural, route. ACTH is cleaved from POMC, which is why ACTH excess also produces hyperpigmentation through MSH-like fragments.",
        },
      },
      {
        id: "cortisol",
        title: "Cortisol sustains the response",
        at: 0.85,
        highlights: ["adrenal-glands", "liver"],
        readouts: { Timescale: "15-30 min", Hormone: "cortisol", Effect: "glucose up, immunity down" },
        detail: {
          school:
            "Cortisol keeps blood sugar up so your muscles and brain have fuel while the stress continues.",
          nursing:
            "Cortisol raises blood glucose, which is why acutely unwell patients are often hyperglycaemic without being diabetic, and why diabetic patients need more insulin when ill rather than less.",
          mbbs:
            "Cortisol drives hepatic gluconeogenesis, peripheral insulin resistance, proteolysis and lipolysis, and is permissive for catecholamine action on vasculature — which is why adrenal insufficiency causes vasodilatory shock unresponsive to fluids alone.",
        },
      },
      {
        id: "feedback",
        title: "Negative feedback shuts it down",
        at: 1.0,
        highlights: ["pituitary-gland", "brain"],
        readouts: { Mechanism: "cortisol inhibits CRH and ACTH", Risk: "suppression by exogenous steroid" },
        detail: {
          school:
            "Once there is enough cortisol, it tells the brain and pituitary to stop — so the response switches itself off.",
          nursing:
            "Steroid medication acts on the same feedback loop, so the body stops making its own. Never stop long-term steroids abruptly: taper them.",
          mbbs:
            "Cortisol inhibits CRH and ACTH at hypothalamus and pituitary. Exogenous glucocorticoid suppresses the axis within about three weeks, and recovery can take months — the basis of both tapering and perioperative steroid cover.",
        },
      },
    ],
  },
  {
    id: "menstrual-cycle",
    name: "The Menstrual Cycle",
    subject: "anatomy",
    topic: "reproductive",
    tagline: "Twenty-eight days across two organs, driven by four hormones.",
    minLevel: "school",
    overview: {
      school:
        "Roughly once a month the ovary releases an egg, and the lining of the uterus thickens ready for it. If the egg is not fertilised, the lining is shed as a period and the cycle starts again.",
      nursing:
        "Counted from day 1 of bleeding. The follicular phase varies in length between women and between cycles; the luteal phase is reliably about 14 days. That asymmetry is why ovulation cannot be predicted by counting forward from a period, only backward from the next one.",
      mbbs:
        "Two cycles run in parallel: the ovarian cycle (follicular, ovulation, luteal) and the endometrial cycle (menstrual, proliferative, secretory). FSH and LH drive the ovary; oestradiol and progesterone from the ovary drive the endometrium and feed back on the pituitary.",
    },
    steps: [
      {
        id: "menstruation",
        title: "Days 1-5: menstruation",
        at: 0.0,
        highlights: ["uterus"],
        readouts: { Day: "1-5", Hormones: "all low", Endometrium: "shedding" },
        detail: {
          school:
            "The thickened lining of the uterus breaks down and leaves through the vagina. This is a period.",
          nursing:
            "Withdrawal of progesterone causes the lining to shed. Normal loss is about 30 to 40 mL; flooding, clots or soaking through protection hourly is abnormal and worth investigating.",
          mbbs:
            "Progesterone withdrawal triggers spiral arteriole vasoconstriction, ischaemia and shedding of the functional layer. The basal layer is retained and regenerates the endometrium.",
        },
      },
      {
        id: "follicular",
        title: "Days 6-13: follicular phase",
        at: 0.3,
        highlights: ["ovaries"],
        readouts: { Day: "6-13", Hormone: "FSH then rising oestradiol", Ovary: "follicle maturing" },
        detail: {
          school:
            "In the ovary, a follicle containing an egg grows and makes oestrogen, which rebuilds the lining of the uterus.",
          nursing:
            "This is the variable phase. A woman with a 35-day cycle has a longer follicular phase, not a longer luteal one — relevant when dating a pregnancy or timing conception.",
          mbbs:
            "FSH recruits a cohort; the dominant follicle is selected by its greater FSH sensitivity and continues as falling FSH causes the rest to undergo atresia. Granulosa cells aromatise theca-derived androgens to oestradiol.",
        },
      },
      {
        id: "ovulation",
        title: "Day 14: ovulation",
        at: 0.55,
        highlights: ["ovaries", "uterine-tubes"],
        readouts: { Day: "~14", Trigger: "LH surge", Event: "oocyte released" },
        detail: {
          school:
            "The follicle bursts and releases the egg, which is swept into the uterine tube.",
          nursing:
            "Some women feel this as mid-cycle pain. Basal body temperature rises slightly afterwards because of progesterone — a retrospective marker, not a predictive one.",
          mbbs:
            "Rising oestradiol above threshold for about 36 hours flips feedback from negative to positive, producing the LH surge. Ovulation follows roughly 36 hours after surge onset. The oocyte is fertilisable for about 24 hours; sperm survive up to 5 days, which sets the fertile window.",
        },
      },
      {
        id: "luteal",
        title: "Days 15-28: luteal phase",
        at: 0.8,
        highlights: ["ovaries", "uterus"],
        readouts: { Day: "15-28", Hormone: "progesterone", Endometrium: "secretory" },
        detail: {
          school:
            "The empty follicle becomes a small gland making progesterone, which makes the uterine lining ready to receive a fertilised egg.",
          nursing:
            "Reliably about 14 days long. Progesterone raises basal body temperature and thickens cervical mucus, closing the fertile window.",
          mbbs:
            "The corpus luteum secretes progesterone and oestradiol, converting the endometrium to a secretory, receptive state. Implantation occurs around days 20 to 24 if fertilisation has happened.",
        },
      },
      {
        id: "outcome",
        title: "Rescue or regression",
        at: 1.0,
        highlights: ["uterus", "ovaries"],
        readouts: { "If pregnant": "hCG rescues corpus luteum", "If not": "luteolysis, cycle restarts" },
        detail: {
          school:
            "If the egg is fertilised, hormones keep the lining in place. If not, the little gland breaks down and the cycle begins again.",
          nursing:
            "hCG from an implanting embryo is what a pregnancy test detects, which is why tests become positive around the time of the missed period.",
          mbbs:
            "Without hCG the corpus luteum regresses after about 14 days, progesterone falls and menstruation follows. With hCG it is maintained until the luteoplacental shift at weeks 8 to 10, after which the placenta sustains the pregnancy.",
        },
      },
    ],
  },
] as const;

export function getModule(id: string) {
  return PHYSIOLOGY_MODULES.find((m) => m.id === id);
}
