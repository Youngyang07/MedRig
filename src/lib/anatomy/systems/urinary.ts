import type { Topic } from "@/lib/content-types";

export const urinary: Topic = {
  id: "urinary",
  subject: "anatomy",
  name: "Urinary System",
  latin: "Systema urinarium",
  color: "#7e57c2",
  tagline: "Kidneys, ureters, bladder, urethra — filtering and balancing.",
  overview: {
    school:
      "Two kidneys filter your blood, making urine from waste and excess water. Urine travels down the ureters to the bladder, is stored, then leaves through the urethra. The kidneys also help control blood pressure and keep salts in balance.",
    nursing:
      "Kidneys filter about 180 L of plasma a day and return almost all of it, producing roughly 1-2 L of urine. They regulate fluid volume, electrolytes, acid-base balance and blood pressure, activate vitamin D and secrete erythropoietin. Urine output below 0.5 mL/kg/hour is the earliest practical warning of acute kidney injury — which is why fluid balance charts matter more than they look like they do.",
    mbbs:
      "Each kidney has ~1 million nephrons. GFR (~125 mL/min) is set by the balance of Starling forces across the glomerular capillary and autoregulated between mean arterial pressures of ~80-180 mmHg by myogenic and tubuloglomerular feedback. Roughly two-thirds of filtered sodium and water is reabsorbed isotonically in the proximal tubule; the loop of Henle generates the medullary osmotic gradient by countercurrent multiplication, and the collecting duct sets final water excretion under ADH control.",
  },
  entries: [
    {
      id: "kidney",
      organs: {
        female: ["left-kidney", "right-kidney"],
        male: ["left-kidney", "right-kidney"],
      },
      meshNodes: {
        male: [
          "Left kidney",
          "Right kidney",
        ],
        female: [
          "Kidney capsule (left)",
          "Kidney capsule (right)",
          "Outer cortex of kidney (left)",
          "Outer cortex of kidney (right)",
        ],
      },
      name: "Kidney",
      latin: "Ren",
      subject: "anatomy",
      topic: "urinary",
      summary: "Retroperitoneal filter; cortex, medulla and pelvis.",
      description: {
        school:
          "Two bean-shaped organs about 11 cm long, sitting at the back of your abdomen either side of the spine. They filter waste out of your blood and make urine. The right one sits slightly lower because the liver is above it.",
        nursing:
          "Retroperitoneal, extending from about T12 to L3, with the right kidney 1-2 cm lower because of the liver. Outer cortex, inner medulla containing the renal pyramids, draining into minor and major calyces and then the renal pelvis. Each receives about 20-25% of cardiac output, which is why they are so vulnerable to hypotension and to nephrotoxic drugs.",
        mbbs:
          "Surrounded by renal capsule, perinephric fat, renal fascia and paranephric fat. Hilar structures from anterior to posterior: renal Vein, renal Artery, Ureter. Nephrons are cortical or juxtamedullary, the latter with long loops generating the concentrating gradient. The juxtaglomerular apparatus — granular cells plus macula densa — senses perfusion and distal sodium delivery and secretes renin, initiating the renin-angiotensin-aldosterone cascade.",
      },
      function: {
        school: "Filters blood, makes urine, and balances water and salts.",
        nursing:
          "Excretion of nitrogenous waste, regulation of volume, electrolytes and acid-base status, blood pressure control via renin, erythropoietin production, and activation of vitamin D to calcitriol.",
        mbbs:
          "Filtration, reabsorption, secretion and excretion. Endocrine roles: renin (volume and pressure), erythropoietin (hypoxia-sensing in cortical interstitial cells), and 1-alpha-hydroxylation of 25-OH vitamin D.",
      },
      clinical: {
        school: "",
        nursing:
          "Chronic kidney disease causes anaemia (less erythropoietin) and bone disease (less active vitamin D), as well as fluid overload. Monitor urine output, weight, potassium and creatinine; review every drug for renal dosing.",
        mbbs:
          "Prerenal AKI from hypoperfusion is the commonest form and is reversible if treated early. ACE inhibitors block angiotensin II-mediated efferent arteriolar constriction and so drop GFR in renal artery stenosis. The left renal vein crosses anterior to the aorta under the SMA and can be compressed (nutcracker syndrome); the left suprarenal and gonadal veins drain into it, explaining left-sided varicocele with a left renal tumour.",
      },
      mnemonic: "Renal hilum front to back: VAU — Vein, Artery, Ureter.",
      placement: {
        position: [-0.085, 1.0, -0.05],
        size: [0.035, 0.055, 0.03],
        shape: "sphere",
      },
    },
    {
      id: "nephron",
      name: "Nephron",
      latin: "Nephronum",
      subject: "anatomy",
      topic: "urinary",
      summary: "The functional unit — about a million per kidney.",
      description: {
        school:
          "The kidney's tiny working unit. Each one is a filter followed by a long twisty tube. Blood is filtered at the start, then useful things are taken back as the fluid travels along, and what is left becomes urine. Each kidney has about a million.",
        nursing:
          "Glomerulus and Bowman's capsule, proximal convoluted tubule, loop of Henle, distal convoluted tubule and collecting duct. Filtration happens at the glomerulus; reabsorption and secretion along the tubule. Key drug targets map onto segments: loop diuretics act on the thick ascending limb, thiazides on the distal tubule, and spironolactone on the collecting duct — which explains why loop diuretics are the most potent and why spironolactone spares potassium.",
        mbbs:
          "Filtration barrier: fenestrated endothelium, glomerular basement membrane and podocyte foot processes with filtration slits — damage to podocytes causes proteinuria. PCT reabsorbs ~65% of filtered Na+ and water isotonically, plus all glucose (SGLT2) and amino acids. The thick ascending limb's NKCC2 pumps solute without water, making the medulla hypertonic and the tubular fluid dilute. DCT reabsorbs Na+ via NCC under aldosterone; principal cells of the collecting duct insert aquaporin-2 in response to ADH, setting final urine concentration (50-1200 mOsm/kg).",
      },
      function: {
        school: "Filters blood and fine-tunes what gets kept and what is lost.",
        nursing:
          "Produces urine while conserving water, glucose, amino acids and bicarbonate, and excreting urea, creatinine, excess potassium and acid.",
        mbbs:
          "Excretion = filtration - reabsorption + secretion. Countercurrent multiplication in the loop with countercurrent exchange in the vasa recta preserves the medullary gradient that makes concentrated urine possible.",
      },
      clinical: {
        school: "",
        nursing:
          "Diabetes damages the glomerulus, so protein leaks into the urine — which is why urine albumin is screened annually in diabetic patients, long before creatinine rises.",
        mbbs:
          "Nephrotic syndrome (podocyte injury) gives proteinuria >3.5 g/day, hypoalbuminaemia, oedema and hyperlipidaemia; nephritic syndrome gives haematuria, hypertension and red cell casts. SGLT2 inhibitors block proximal glucose reabsorption, lowering the renal threshold and producing glycosuria at normal plasma glucose.",
      },
      mnemonic:
        "Diuretic sites along the nephron, proximal to distal: Acetazolamide, Loops, Thiazides, Spironolactone — 'A Loop That Spirals.'",
      placement: {
        position: [-0.085, 1.0, -0.05],
        size: [0.018, 0.018, 0.018],
        shape: "sphere",
      },
    },
    {
      id: "bladder",
      organs: {
        female: ["urinary-bladder"],
        male: ["urinary-bladder"],
      },
      meshNodes: {
        male: [
          "Urinary bladder",
        ],
        female: [
          "Fundus of urinary bladder base",
          "Fundus of urinary bladder dome",
          "Trigone of urinary bladder",
          "Urinary bladder neck smooth muscle",
        ],
      },
      name: "Urinary Bladder",
      latin: "Vesica urinaria",
      subject: "anatomy",
      topic: "urinary",
      summary: "Distensible reservoir in the pelvis.",
      description: {
        school:
          "A stretchy muscular bag in your pelvis that stores urine until you choose to empty it. Most people feel the first urge at around 300 mL and it can hold roughly 500 mL comfortably.",
        nursing:
          "Lined by transitional epithelium (urothelium) that flattens as it fills, with a smooth muscle wall — the detrusor. First sensation of filling at about 150-300 mL; capacity about 400-600 mL. The internal sphincter is smooth muscle and involuntary, the external sphincter skeletal muscle and voluntary. Empty in adults it is a pelvic organ; when full it rises above the pubic symphysis, which is what makes suprapubic catheterisation and palpable retention possible.",
        mbbs:
          "Trigone, between the two ureteric orifices and the internal urethral orifice, is the only part that is embryologically mesodermal and has a smooth, non-rugose mucosa. Micturition: parasympathetic S2-S4 (pelvic splanchnic nerves) contracts the detrusor and relaxes the internal sphincter; sympathetic L1-L2 (hypogastric) promotes storage; the pudendal nerve (S2-S4) controls the external sphincter voluntarily. Coordination is by the pontine micturition centre.",
      },
      function: {
        school: "Stores urine and empties it when you want.",
        nursing:
          "Low-pressure storage then coordinated voiding. Pressure must stay low during filling, otherwise urine refluxes toward the kidneys.",
        mbbs:
          "Detrusor compliance keeps intravesical pressure low during filling; voiding requires simultaneous detrusor contraction and sphincter relaxation. Loss of that coordination (detrusor-sphincter dyssynergia) raises pressure and risks upper tract damage.",
      },
      clinical: {
        school: "",
        nursing:
          "Acute retention is painful and the bladder is palpable suprapubically — catheterise and decompress. Spinal cord injury above the sacral segments produces a reflex, overactive bladder; injury at or below S2-S4 produces a flaccid one with overflow.",
        mbbs:
          "Because the bladder rises out of the pelvis when full, its superior surface strips peritoneum and allows suprapubic puncture without entering the peritoneal cavity. Cancer arises from urothelium and classically presents with painless macroscopic haematuria. Oblique ureteric passage through the wall forms a flap valve preventing reflux; its failure causes vesicoureteric reflux and recurrent pyelonephritis in children.",
      },
      placement: {
        position: [0.0, 0.84, 0.03],
        size: [0.045, 0.04, 0.035],
        shape: "sphere",
      },
    },
    {
      id: "ureters",
      organs: { female: ["left-ureter", "right-ureter"], male: ["left-ureter", "right-ureter"] },
      name: "Ureters",
      latin: "Ureteres",
      subject: "anatomy",
      topic: "urinary",
      summary: "Muscular tubes carrying urine from renal pelvis to bladder.",
      description: {
        school:
          "Two narrow tubes, about 25 cm long, carrying urine from each kidney down to the bladder. They squeeze it along rather than relying on gravity.",
        nursing:
          "Retroperitoneal, crossing the pelvic brim at the bifurcation of the common iliac vessels. Three natural narrowings — pelviureteric junction, pelvic brim and vesicoureteric junction — are where stones impact. Pain is classic loin-to-groin colic, with the patient restless rather than still.",
        mbbs:
          "Transitional epithelium with smooth muscle generating peristalsis. They enter the bladder obliquely, creating a flap valve that prevents reflux. In the female pelvis the ureter passes beneath the uterine artery; in the male beneath the ductus deferens.",
      },
      function: {
        school: "Carry urine from the kidneys to the bladder.",
        nursing: "Peristaltic transport of urine and prevention of reflux back towards the kidney.",
        mbbs:
          "Intramural oblique course provides a passive antireflux mechanism; its failure causes vesicoureteric reflux and reflux nephropathy in children.",
      },
      clinical: {
        school: "",
        nursing:
          "Colicky loin-to-groin pain with haematuria suggests a stone. Fever with obstruction is an infected obstructed system — an emergency needing urgent drainage, not just antibiotics.",
        mbbs:
          "Ureteric injury is a recognised complication of hysterectomy at the point where the uterine artery crosses it. Stones under 5 mm usually pass spontaneously. Referred pain follows T11-L2, moving from loin to groin and testis or labium as the stone descends.",
      },
      mnemonic: "Water under the bridge — ureter passes under the uterine artery and the ductus deferens.",
    },
    {
      id: "urethra",
      organs: { male: ["urethra"] },
      name: "Urethra",
      latin: "Urethra",
      subject: "anatomy",
      topic: "urinary",
      summary: "Final conduit from bladder to exterior; markedly different by sex.",
      description: {
        school:
          "The tube carrying urine out of the body. It is much shorter in females, which is why urine infections are more common in women.",
        nursing:
          "The female urethra is about 4 cm; the male about 20 cm with prostatic, membranous, bulbar and penile parts. For male catheterisation, the natural curve means gentle steady pressure and never force — resistance at the membranous part is common.",
        mbbs:
          "Internal sphincter is smooth muscle under sympathetic control at the bladder neck; the external sphincter is striated and under pudendal somatic control. The membranous urethra is the narrowest and least distensible point in the male.",
      },
      function: {
        school: "Carries urine out of the body.",
        nursing:
          "Conducts urine from the bladder, with sphincteric control of continence; in males it also conveys semen.",
        mbbs:
          "Continence depends on both sphincters plus pelvic floor support; voiding requires coordinated detrusor contraction with sphincter relaxation.",
      },
      clinical: {
        school: "",
        nursing:
          "Blood at the urethral meatus after pelvic trauma is a contraindication to catheterisation until urethral injury is excluded. Shorter female anatomy explains the much higher incidence of cystitis.",
        mbbs:
          "Pelvic fracture typically ruptures the membranous urethra, giving a high-riding prostate and inability to void. Straddle injury damages the bulbar urethra, with urine extravasating within Colles' fascia into the scrotum and perineum. Stricture after instrumentation causes a poor stream and recurrent infection.",
      },
    },
  ],
};
