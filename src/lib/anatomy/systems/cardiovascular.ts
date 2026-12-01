import type { Topic } from "@/lib/content-types";

/**
 * Cardiovascular system.
 *
 * Positions place the heart in the middle mediastinum, about two-thirds
 * to the left of the median plane, with the apex at the left fifth
 * intercostal space — the arrangement students are expected to be able
 * to surface-mark, so the model should not contradict it.
 */
export const cardiovascular: Topic = {
  id: "cardiovascular",
  subject: "anatomy",
  name: "Cardiovascular System",
  latin: "Systema cardiovasculare",
  color: "#d7263d",
  tagline: "The pump and the pipes — heart, arteries, veins, capillaries.",
  overview: {
    school:
      "The heart pumps blood through a closed loop of vessels. Arteries carry blood away from the heart, veins bring it back, and capillaries are where oxygen and nutrients actually reach your cells. An adult heart beats about 70 times a minute, every minute, for life.",
    nursing:
      "A four-chambered pump driving two circuits in series: the pulmonary circuit (right heart to lungs) and the systemic circuit (left heart to body). Because the circuits are in series, the output of both ventricles must match over time — which is why left-sided failure eventually congests the lungs and right-sided failure congests the periphery. Cardiac output = stroke volume x heart rate; most of what you monitor at the bedside (pulse, blood pressure, capillary refill, urine output) is an indirect read on that product.",
    mbbs:
      "Two pumps in series separated by the pulmonary and systemic vascular beds. The left ventricle generates systemic pressures (~120/80 mmHg) against a high-resistance bed; the right ventricle generates ~25/8 mmHg against a low-resistance, high-compliance pulmonary bed, which is why its wall is ~3-5 mm against the left ventricle's ~8-12 mm. Flow obeys Q = ΔP / R, with resistance dominated by arteriolar radius (R proportional to 1/r^4, Poiseuille) — the basis of both physiological autoregulation and most antihypertensive pharmacology.",
  },
  entries: [
    {
      id: "heart",
      organs: {
        female: ["heart"],
        male: ["heart"],
      },
      meshNodes: {
        male: [
          "Heart",
        ],
      },
      name: "Heart",
      latin: "Cor",
      subject: "anatomy",
      topic: "cardiovascular",
      summary: "Four-chambered muscular pump in the middle mediastinum.",
      description: {
        school:
          "A muscular organ roughly the size of your closed fist, sitting between your lungs and tilted slightly to the left. It has four chambers: two atria on top that receive blood, and two ventricles below that pump it out.",
        nursing:
          "A fist-sized muscular pump in the middle mediastinum, two-thirds of it left of the median plane. The apex points down-forward-left and is normally felt at the left fifth intercostal space, about 9 cm from the midline — the apex beat you palpate. Four chambers: right atrium and ventricle handle deoxygenated blood to the lungs; left atrium and ventricle handle oxygenated blood to the body. Enclosed in the pericardium, a double-layered sac with 15-50 mL of serous fluid that lets it move without friction.",
        mbbs:
          "A hollow muscular organ in the middle mediastinum, enclosed in the fibrous and serous pericardium. Has an apex (left fifth intercostal space, 9 cm from the midline), a base directed posterosuperiorly and formed mainly by the left atrium, and sternocostal, diaphragmatic and left/right pulmonary surfaces. Myocardium is arranged in spiral and circular layers anchored to the fibrous skeleton — the four fibrous rings that both anchor the valves and electrically insulate atria from ventricles, leaving the AV bundle as the only normal conduction path. Blood supply: left coronary (LAD + circumflex) and right coronary arteries, arising from the aortic sinuses and filling predominantly during diastole, which is why tachycardia worsens ischaemia.",
      },
      function: {
        school:
          "Pumps blood around the body so every cell gets oxygen and food, and waste gets carried away.",
        nursing:
          "Generates the pressure that drives both circuits. Cardiac output is typically 4-6 L/min at rest, rising to 20-25 L/min in a trained adult on exertion. Rate is set by the SA node and modulated by the autonomic nervous system.",
        mbbs:
          "Converts electrical excitation into mechanical work via excitation-contraction coupling. Output is governed by preload (Frank-Starling: increased end-diastolic sarcomere length increases force), afterload, contractility and heart rate. Normal ejection fraction is 55-70%.",
      },
      clinical: {
        school: "",
        nursing:
          "A displaced apex beat suggests cardiac enlargement or mediastinal shift. Muffled heart sounds with distended neck veins and falling blood pressure (Beck's triad) suggest pericardial tamponade — a true emergency. Listen at all four valve areas; do not auscultate through clothing.",
        mbbs:
          "Referred cardiac pain follows T1-T4 sympathetic afferents, hence pain in the left arm and jaw rather than the chest wall alone. The LAD supplies the anterior two-thirds of the interventricular septum and the apex, so its occlusion causes anterior MI with ST elevation in V1-V4. The RCA supplies the SA node in ~60% and the AV node in ~80-90%, so inferior MI often presents with bradyarrhythmia and heart block.",
      },
      mnemonic:
        "Valve auscultation order from superior to inferior: All Physicians Take Money — Aortic, Pulmonary, Tricuspid, Mitral.",
      placement: {
        position: [0.03, 1.24, 0.04],
        size: [0.12, 0.13, 0.09],
        rotation: [0, 0, -0.35],
        shape: "sphere",
      },
    },
    {
      id: "left-ventricle",
      meshNodes: {
        male: [
          "Cavity of left ventricle",
        ],
      },
      name: "Left Ventricle",
      latin: "Ventriculus sinister",
      subject: "anatomy",
      topic: "cardiovascular",
      summary: "Thick-walled chamber that drives the systemic circulation.",
      description: {
        school:
          "The strongest chamber of the heart. It pushes oxygen-rich blood out through the aorta to the whole body, which is why its walls are the thickest.",
        nursing:
          "Receives oxygenated blood from the left atrium through the mitral valve and ejects it into the aorta through the aortic valve. Its wall is about three times thicker than the right ventricle's because it works against systemic resistance. Stroke volume is normally 60-80 mL.",
        mbbs:
          "Wall thickness 8-12 mm, roughly three times the right ventricle. Conical cavity with coarse trabeculae carneae and two large papillary muscles (anterior and posterior) whose chordae tendineae anchor both mitral cusps, preventing prolapse during systole. Generates peak systolic pressures of ~120 mmHg; aortic valve opens once ventricular pressure exceeds aortic diastolic pressure.",
      },
      function: {
        school: "Pumps blood to the entire body except the lungs.",
        nursing:
          "Produces the pressure wave you palpate as the pulse and measure as blood pressure.",
        mbbs:
          "Performs the bulk of cardiac stroke work (pressure-volume area). Because wall stress follows Laplace's law (σ = Pr/2h), a dilated ventricle at the same pressure has higher wall stress and higher oxygen demand — the mechanism behind decompensation in dilated cardiomyopathy.",
      },
      clinical: {
        school: "",
        nursing:
          "When the left ventricle fails, pressure backs up into the lungs: breathlessness lying flat (orthopnoea), waking at night gasping (paroxysmal nocturnal dyspnoea), and fine crackles at the lung bases. Sit the patient up, give oxygen, and escalate.",
        mbbs:
          "Chronic hypertension causes concentric hypertrophy (increased h normalises wall stress but impairs diastolic filling and coronary reserve). Volume overload causes eccentric hypertrophy. Left ventricular failure raises left atrial and pulmonary capillary pressure; above ~25 mmHg, transudation exceeds lymphatic clearance and pulmonary oedema follows.",
      },
      placement: {
        position: [0.0, 1.2, 0.045],
        size: [0.07, 0.085, 0.06],
        rotation: [0, 0, -0.35],
        shape: "sphere",
      },
    },
    {
      id: "aorta",
      organs: {
        female: ["aorta"],
        male: ["aorta"],
      },
      meshNodes: {
        male: [
          "Ascending aorta",
          "Arch of aorta",
          "Descending thoracic aorta",
          "Abdominal aorta",
        ],
        female: [
          "Ascending aorta",
          "Descending aorta a",
          "Descending aorta b",
        ],
      },
      name: "Aorta",
      latin: "Aorta",
      subject: "anatomy",
      topic: "cardiovascular",
      summary: "Largest artery; the trunk of the systemic arterial tree.",
      description: {
        school:
          "The body's biggest artery. It leaves the top of the heart, arches over, and runs down through the chest and abdomen, branching off to supply everything.",
        nursing:
          "About 2.5-3 cm wide at its origin. Divided into ascending aorta, arch, descending thoracic aorta and abdominal aorta, which ends at about L4 by dividing into the two common iliac arteries. Its elastic wall stretches in systole and recoils in diastole, smoothing pulsatile flow into steadier capillary perfusion.",
        mbbs:
          "Ascending aorta arises from the left ventricle at the aortic valve and gives the coronary arteries from its sinuses. The arch gives three branches — brachiocephalic trunk, left common carotid, left subclavian — and crosses the left main bronchus, where the ligamentum arteriosum and the recurrent laryngeal nerve hook around it. The descending thoracic aorta traverses the posterior mediastinum, enters the abdomen through the aortic hiatus at T12, and bifurcates at L4. Abundant elastic lamellae in the media are the structural basis of the Windkessel effect.",
      },
      function: {
        school: "Carries oxygen-rich blood away from the heart to the body.",
        nursing:
          "Distributes the entire cardiac output and converts pulsatile ejection into continuous flow (the Windkessel effect), which is why diastolic pressure does not fall to zero between beats.",
        mbbs:
          "Elastic recoil stores roughly half the stroke volume in systole and releases it in diastole, maintaining diastolic pressure and therefore coronary perfusion. Loss of elasticity with age widens pulse pressure and raises systolic load.",
      },
      clinical: {
        school: "",
        nursing:
          "A pulsatile, expansile abdominal mass may be an abdominal aortic aneurysm — palpate gently, never deeply, and escalate. Tearing chest pain radiating to the back with unequal arm blood pressures suggests aortic dissection.",
        mbbs:
          "Aneurysms are commonest in the infrarenal abdominal aorta; rupture risk rises steeply above 5.5 cm. Dissection is classified by Stanford (A involves the ascending aorta — surgical; B does not — usually medical). Because the left recurrent laryngeal nerve loops under the arch, an arch aneurysm can cause hoarseness. Postductal coarctation produces upper-limb hypertension with weak, delayed femoral pulses (radio-femoral delay) and rib notching from collateral intercostal flow.",
      },
      placement: {
        position: [0.0, 1.33, 0.0],
        size: [0.028, 0.5, 0.028],
        shape: "capsule",
      },
    },
    {
      id: "sa-node",
      name: "Sinoatrial Node",
      latin: "Nodus sinuatrialis",
      subject: "anatomy",
      topic: "cardiovascular",
      summary: "The heart's natural pacemaker, in the right atrial wall.",
      description: {
        school:
          "A small patch of special cells in the top-right of the heart that fires off an electrical signal to start every heartbeat. It sets your pulse without any instruction from the brain.",
        nursing:
          "A crescent of specialised pacemaker cells in the upper right atrial wall, just right of the opening of the superior vena cava. It fires 60-100 times a minute at rest, and that rhythm is what 'sinus rhythm' on an ECG means. The vagus nerve slows it; sympathetic fibres speed it up.",
        mbbs:
          "Located subepicardially at the junction of the superior vena cava and right atrium, at the upper end of the sulcus terminalis. Supplied by the SA nodal artery — from the RCA in ~60%, the left circumflex in ~40%. Its cells have no stable resting potential: a slow inward 'funny' current (I_f, carried by HCN channels) drives spontaneous phase-4 depolarisation to threshold, giving it the fastest intrinsic rate and therefore dominance over the AV node (~40-60/min) and ventricular pacemakers (~20-40/min).",
      },
      function: {
        school: "Starts each heartbeat and sets the rhythm.",
        nursing:
          "Initiates each cardiac cycle and sets heart rate. Impulse spreads across both atria, is delayed at the AV node to allow ventricular filling, then travels down the bundle of His and Purkinje fibres.",
        mbbs:
          "Sets rate via the slope of phase-4 depolarisation. Sympathetic stimulation (β1, cAMP) increases I_f and steepens the slope; vagal acetylcholine (M2) increases I_K,ACh and hyperpolarises, flattening it. This is the target of both β-blockers and ivabradine (a selective I_f inhibitor).",
      },
      clinical: {
        school: "",
        nursing:
          "If the SA node fails or slows too much, a lower pacemaker takes over at a slower rate — the patient may be dizzy, faint or profoundly bradycardic. This is when an artificial pacemaker is considered.",
        mbbs:
          "Sick sinus syndrome causes sinus bradycardia, arrest or tachy-brady alternation. Because the SA nodal artery arises from the RCA in most people, inferior MI commonly produces sinus bradycardia. Carotid sinus massage increases vagal tone and slows SA discharge — the basis of its use in supraventricular tachycardia.",
      },
      mnemonic:
        "Intrinsic pacemaker rates fall as you go down: SA 60-100, AV 40-60, ventricle 20-40.",
      placement: {
        position: [0.075, 1.3, 0.03],
        size: [0.016, 0.016, 0.016],
        shape: "sphere",
      },
    },
  ],
};
