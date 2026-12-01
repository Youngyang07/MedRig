import type { Topic } from "@/lib/content-types";

export const senseOrgans: Topic = {
  id: "sense-organs",
  subject: "anatomy",
  name: "Special Senses",
  latin: "Organa sensuum",
  color: "#3f7fd1",
  tagline: "The eye, the ear and the apparatus that protects them.",
  overview: {
    school:
      "Some organs exist only to collect information: eyes for light, ears for sound and balance. Each turns a physical signal into nerve impulses the brain can read.",
    nursing:
      "Sensory loss is a safety issue as much as a medical one — falls, missed warnings, social isolation and poor concordance with treatment all follow from it. Check that glasses and hearing aids are present and working before concluding a patient is confused.",
    mbbs:
      "Each special sense has a receptor organ, a cranial nerve and a cortical destination, and lesions are localised by knowing all three. The visual pathway in particular maps field defects onto precise anatomical sites from retina to occipital cortex.",
  },
  entries: [
    {
      id: "eyes",
      organs: { female: ["left-eye", "right-eye"], male: ["left-eye", "right-eye"] },
      name: "Eyes",
      latin: "Bulbi oculi",
      subject: "anatomy",
      topic: "sense-organs",
      summary: "Three-layered globe focusing light onto the retina.",
      description: {
        school:
          "The eye works like a camera. Light passes through the clear cornea and the lens, which focus it onto the retina at the back. The retina turns light into signals that travel to the brain along the optic nerve.",
        nursing:
          "Three layers: the outer sclera and cornea, the middle vascular uvea (iris, ciliary body, choroid) and the inner retina. Aqueous humour is made by the ciliary body and drains through the trabecular meshwork; obstruction raises intraocular pressure.",
        mbbs:
          "Refraction is mostly corneal, with the lens providing variable accommodation through ciliary muscle contraction and zonular relaxation. Photoreceptors lie outermost in the retina, so light traverses the neural layers first; the fovea is thinned to minimise this.",
      },
      function: {
        school: "Collect light and send pictures to the brain.",
        nursing:
          "Focus light on the retina, adjust for distance and brightness, and convert the image into neural signals.",
        mbbs:
          "Phototransduction via rhodopsin, with rods for scotopic vision and three cone classes for colour; processing begins in the retina through bipolar, horizontal and amacrine cells before the optic nerve.",
      },
      clinical: {
        school: "",
        nursing:
          "Sudden painless loss of vision, a red painful eye with a fixed mid-dilated pupil, or new floaters with flashes all need urgent ophthalmic assessment, not watchful waiting. Diabetic patients need regular retinal screening even when vision feels normal.",
        mbbs:
          "Field defects localise precisely: monocular loss is pre-chiasmal, bitemporal hemianopia is chiasmal, homonymous hemianopia is retrochiasmal, and macular sparing suggests occipital infarction with collateral supply. A relative afferent pupillary defect indicates asymmetrical optic nerve disease.",
      },
      mnemonic: "Aqueous drains at the angle; close the angle and pressure rises fast.",
    },
    {
      id: "lacrimal-apparatus",
      organs: { male: ["left-lacrimal-apparatus", "right-lacrimal-apparatus"] },
      name: "Lacrimal Apparatus",
      latin: "Apparatus lacrimalis",
      subject: "anatomy",
      topic: "sense-organs",
      summary: "Gland, puncta, sac and duct — tear production and drainage.",
      description: {
        school:
          "Tears are made by a small gland above the outer edge of each eye, spread across the surface by blinking, then drain through tiny holes at the inner corner into the nose. That is why crying makes your nose run.",
        nursing:
          "The lacrimal gland sits superolaterally in the orbit. Tears cross the eye, enter the upper and lower puncta, pass through canaliculi into the lacrimal sac, and drain by the nasolacrimal duct into the inferior meatus of the nose.",
        mbbs:
          "Parasympathetic secretomotor supply travels from the superior salivatory nucleus via the greater petrosal nerve and pterygopalatine ganglion. The tear film has mucin, aqueous and lipid layers; meibomian lipid prevents evaporation.",
      },
      function: {
        school: "Make and drain tears to keep the eye wet and clean.",
        nursing:
          "Lubrication, oxygen delivery to the avascular cornea, washing away debris, and antibacterial defence through lysozyme.",
        mbbs:
          "Maintains the smooth optical surface of the cornea — tear film break-up degrades acuity before any structural change is visible.",
      },
      clinical: {
        school: "",
        nursing:
          "A watering eye in a baby is usually a blocked nasolacrimal duct and often resolves by one year. A tender red swelling at the inner canthus suggests dacryocystitis and needs antibiotics.",
        mbbs:
          "Facial nerve palsy proximal to the geniculate ganglion reduces tear production and, with incomplete lid closure, threatens exposure keratopathy — eye protection is part of acute management. Dry eye with dry mouth suggests Sjögren syndrome.",
      },
    },
    {
      id: "external-ear",
      organs: { male: ["external-ear"] },
      name: "External Ear",
      latin: "Auris externa",
      subject: "anatomy",
      topic: "sense-organs",
      summary: "Auricle and external acoustic meatus up to the tympanic membrane.",
      description: {
        school:
          "The part of the ear you can see, plus the tube leading inwards. It gathers sound and funnels it to the eardrum.",
        nursing:
          "The auricle is elastic cartilage covered by thin skin; the canal is cartilaginous laterally and bony medially, ending at the tympanic membrane. Pull the pinna up and back in adults, and down and back in young children, to straighten the canal for otoscopy.",
        mbbs:
          "Sensory supply is shared between the auriculotemporal (V3), great auricular (C2-C3), lesser occipital, facial and vagus nerves — the auricular branch of the vagus explains cough on canal stimulation and referred otalgia from the pharynx and larynx.",
      },
      function: {
        school: "Collects sound and sends it down to the eardrum.",
        nursing:
          "Sound collection and resonance, protection of the tympanic membrane, and cerumen production that is antibacterial and self-clearing.",
        mbbs:
          "Canal resonance amplifies frequencies around 3 kHz, within the speech range, and the pinna's asymmetry provides cues for vertical sound localisation.",
      },
      clinical: {
        school: "",
        nursing:
          "Do not syringe an ear with a suspected perforation or grommets. Otitis externa is painful on moving the pinna; otitis media is not.",
        mbbs:
          "Perichondritis after piercing through cartilage risks permanent deformity. Necrotising otitis externa in a diabetic or immunocompromised patient is a skull-base osteomyelitis, usually Pseudomonas, and is not a minor infection. Referred otalgia with a normal ear demands examination of the pharynx and larynx.",
      },
    },
  ],
};
