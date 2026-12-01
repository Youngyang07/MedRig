import type { Topic } from "@/lib/content-types";

export const endocrine: Topic = {
  id: "endocrine",
  subject: "anatomy",
  name: "Endocrine System",
  latin: "Systema endocrinum",
  color: "#e8a33d",
  tagline: "Ductless glands that signal through the bloodstream.",
  overview: {
    school:
      "Endocrine glands make hormones and release them straight into the blood, which carries them all over the body. Hormones work slowly compared with nerves, but their effects last much longer — they set how fast you grow, how you use food, and how you respond to stress.",
    nursing:
      "Hormones act on distant target tissues, so endocrine disease presents as diffuse, multi-system symptoms rather than one localised sign: tiredness, weight change, mood change, poor healing. Most control is by negative feedback, which is why steroid therapy suppresses the patient's own production and must never be stopped abruptly.",
    mbbs:
      "Hypothalamic releasing hormones drive anterior pituitary trophic hormones, which drive peripheral glands, with negative feedback at both levels. Interpreting endocrine biochemistry means reading the paired hormone values together: a high TSH with a low T4 localises the lesion to the thyroid, a low TSH with a low T4 to the pituitary or hypothalamus.",
  },
  entries: [
    {
      id: "pituitary-gland",
      organs: { male: ["pituitary-gland"] },
      name: "Pituitary Gland",
      latin: "Hypophysis",
      subject: "anatomy",
      topic: "endocrine",
      summary: "Pea-sized gland in the sella turcica; drives other glands.",
      description: {
        school:
          "A gland the size of a pea, hanging from the base of the brain in a small bony hollow. It is often called the master gland because its hormones control several other glands.",
        nursing:
          "Sits in the sella turcica of the sphenoid bone, connected to the hypothalamus by the infundibulum. The anterior lobe makes growth hormone, TSH, ACTH, FSH, LH and prolactin; the posterior lobe stores and releases ADH and oxytocin made in the hypothalamus.",
        mbbs:
          "Adenohypophysis is derived from Rathke's pouch and is supplied by the hypophyseal portal system, not by direct arterial flow — which is why it is vulnerable to hypoperfusion. Neurohypophysis is neural tissue: ADH and oxytocin travel down supraoptic and paraventricular axons and are released from terminals.",
      },
      function: {
        school: "Makes hormones that tell other glands what to do.",
        nursing:
          "Anterior lobe sets thyroid, adrenal cortex and gonadal activity plus growth and lactation. Posterior lobe controls water retention (ADH) and uterine contraction and milk ejection (oxytocin).",
        mbbs:
          "Integrates hypothalamic signals into endocrine output. Pulsatile GnRH drives gonadotrophins — continuous GnRH paradoxically suppresses them, the basis of GnRH-agonist therapy in prostate cancer.",
      },
      clinical: {
        school: "",
        nursing:
          "Because the optic chiasm sits just above, a pituitary tumour classically costs the patient their outer field of vision on both sides. Post-operatively watch urine output closely: sudden polyuria with dilute urine suggests diabetes insipidus.",
        mbbs:
          "Bitemporal hemianopia from chiasmal compression. Pituitary apoplexy is a neurosurgical and endocrine emergency needing steroids before thyroxine. Sheehan syndrome is postpartum infarction after obstetric haemorrhage, typically presenting as failure of lactation then secondary amenorrhoea.",
      },
      mnemonic: "Anterior six: FLAT PiG — FSH, LH, ACTH, TSH, Prolactin, GH.",
    },
    {
      id: "adrenal-glands",
      organs: { male: ["left-adrenal-gland", "right-adrenal-gland"] },
      name: "Adrenal Glands",
      latin: "Glandulae suprarenales",
      subject: "anatomy",
      topic: "endocrine",
      summary: "Caps on each kidney; cortex and medulla, two different organs.",
      description: {
        school:
          "A small gland sits like a cap on top of each kidney. The outer part makes steroid hormones and the inner part makes adrenaline, the hormone behind the fight-or-flight feeling.",
        nursing:
          "Retroperitoneal, on the upper pole of each kidney. The cortex has three zones producing aldosterone, cortisol and androgens; the medulla is modified nervous tissue producing adrenaline and noradrenaline.",
        mbbs:
          "Cortical zones from outside in: glomerulosa (aldosterone, driven by angiotensin II and potassium), fasciculata (cortisol, driven by ACTH), reticularis (adrenal androgens). The medulla is a sympathetic ganglion without axons; chromaffin cells secrete catecholamines directly into the blood.",
      },
      function: {
        school: "Help you handle stress and control salt and water.",
        nursing:
          "Aldosterone retains sodium and excretes potassium; cortisol maintains blood glucose, blood pressure and the stress response; catecholamines give the acute sympathetic surge.",
        mbbs:
          "Cortisol is permissive for catecholamine action on vasculature, which is why adrenal insufficiency causes vasodilatory shock unresponsive to fluids alone.",
      },
      clinical: {
        school: "",
        nursing:
          "Patients on long-term steroids cannot mount a stress response and need increased cover during illness or surgery; abrupt withdrawal can precipitate an Addisonian crisis with hypotension, vomiting and hyponatraemia.",
        mbbs:
          "Primary insufficiency (Addison) gives hyperpigmentation from ACTH precursor excess, hyperkalaemia and hyponatraemia; secondary does not, because aldosterone is preserved. Phaeochromocytoma classically gives episodic headache, sweating and palpitations — alpha blockade must precede beta blockade to avoid unopposed alpha vasoconstriction.",
      },
      mnemonic: "Cortex outside in: GFR — Glomerulosa Salt, Fasciculata Sugar, Reticularis Sex.",
    },
    {
      id: "pineal-gland",
      organs: { female: ["pineal-gland"], male: ["pineal-gland"] },
      name: "Pineal Gland",
      latin: "Glandula pinealis",
      subject: "anatomy",
      topic: "endocrine",
      summary: "Midline epithalamic gland secreting melatonin on a dark signal.",
      description: {
        school:
          "A tiny gland deep in the middle of the brain, shaped a little like a pine cone. It releases melatonin when it gets dark, which is part of how your body knows it is night.",
        nursing:
          "Lies in the epithalamus at the posterior wall of the third ventricle. Secretes melatonin in response to darkness, entraining the sleep-wake cycle — relevant to shift work, intensive care delirium, and the poor sleep of brightly lit wards.",
        mbbs:
          "Retinal light input reaches the suprachiasmatic nucleus, then via the superior cervical ganglion to pinealocytes; noradrenergic stimulation at night drives melatonin synthesis from serotonin. Often calcifies with age, giving a useful midline radiological landmark.",
      },
      function: {
        school: "Helps set your body clock for sleeping and waking.",
        nursing: "Melatonin secretion marks biological night and entrains circadian rhythm.",
        mbbs:
          "Circadian entrainment and seasonal timing; melatonin also has a modest role in the timing of puberty onset.",
      },
      clinical: {
        school: "",
        nursing:
          "Pineal calcification shifting off the midline on imaging suggests a space-occupying lesion.",
        mbbs:
          "A pineal region tumour compressing the tectal plate causes Parinaud syndrome — upgaze palsy, light-near dissociation, convergence-retraction nystagmus — and may obstruct the cerebral aqueduct, producing hydrocephalus.",
      },
    },
  ],
};
