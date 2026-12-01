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
] as const;

export function getModule(id: string) {
  return PHYSIOLOGY_MODULES.find((m) => m.id === id);
}
