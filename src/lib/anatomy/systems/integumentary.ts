import type { Topic } from "@/lib/content-types";

export const integumentary: Topic = {
  id: "integumentary",
  subject: "anatomy",
  name: "Skin & Breast",
  latin: "Integumentum commune",
  color: "#c47a63",
  tagline: "The body's largest organ, and the modified gland within it.",
  overview: {
    school:
      "Skin is the body's largest organ. It keeps water in and germs out, senses touch and temperature, and helps you stay at the right temperature. The breast is a gland that develops within it.",
    nursing:
      "Skin integrity is a nursing outcome in its own right. Pressure damage develops over bony prominences within hours of unrelieved loading, and the earliest sign — non-blanching erythema — is visible before any break. Assess hydration, nutrition, moisture, mobility and friction together.",
    mbbs:
      "Epidermis is keratinising stratified squamous epithelium renewing from the basal layer; dermis carries the vasculature, nerves and adnexa. Barrier failure, whether from burns, erythroderma or pemphigus, causes fluid, protein and heat loss and systemic infection risk out of proportion to the visible lesion.",
  },
  entries: [
    {
      id: "skin",
      organs: { female: ["skin"], male: ["skin"] },
      name: "Skin",
      latin: "Cutis",
      subject: "anatomy",
      topic: "integumentary",
      summary: "Epidermis, dermis and hypodermis; barrier, sensor and thermostat.",
      description: {
        school:
          "Skin has an outer waterproof layer that is constantly replaced, a tougher layer underneath holding blood vessels and nerve endings, and a fatty layer below that for insulation and padding.",
        nursing:
          "Epidermis (avascular, nourished by diffusion), dermis (vessels, nerves, hair follicles, sweat and sebaceous glands) and subcutaneous fat. Capillary refill, turgor, temperature, colour and integrity are all read from it at the bedside.",
        mbbs:
          "Epidermal layers from base upward: basale, spinosum, granulosum, lucidum (palms and soles) and corneum. Keratinocyte transit takes roughly four weeks, accelerated to days in psoriasis. Dermal papillary and reticular layers differ in collagen organisation, which determines scarring.",
      },
      function: {
        school: "Keeps water in and germs out, and lets you feel touch.",
        nursing:
          "Barrier, thermoregulation by sweating and cutaneous vasomotor control, sensation, vitamin D synthesis, and immune surveillance by Langerhans cells.",
        mbbs:
          "Physical and immunological barrier, thermoregulatory organ with high-capacity arteriovenous shunting, and the site of 7-dehydrocholesterol conversion to cholecalciferol under UVB.",
      },
      clinical: {
        school: "",
        nursing:
          "Estimate burn extent with the rule of nines and remember burns of the same depth hurt less when deeper, because nerve endings are destroyed. Reposition at-risk patients and document skin assessment; non-blanching erythema is already stage 1 pressure damage.",
        mbbs:
          "Extensive barrier loss causes hypovolaemia, hypothermia and sepsis. A new pigmented lesion assessed by ABCDE criteria — Asymmetry, Border, Colour, Diameter, Evolution — drives urgent referral. Erythroderma is a medical emergency, not a rash.",
      },
      mnemonic: "Epidermis base to surface: Come Let's Get Sun Burnt — Corneum, Lucidum, Granulosum, Spinosum, Basale (read downward).",
    },
    {
      id: "breasts",
      organs: { female: ["left-breast", "right-breast"] },
      name: "Breasts",
      latin: "Mammae",
      subject: "anatomy",
      topic: "integumentary",
      summary: "Modified sweat gland over pectoralis major; lobules, ducts, axillary drainage.",
      description: {
        school:
          "The breast is a gland in the skin over the chest muscle. In females it develops at puberty and can produce milk after childbirth.",
        nursing:
          "Lies over pectoralis major from about rib 2 to rib 6, with an axillary tail. Glandular lobules drain through ducts to the nipple, supported by suspensory ligaments. Most lymph — around 75% — drains to the axillary nodes.",
        mbbs:
          "Fifteen to twenty lobes of tubuloalveolar glandular tissue in a fibrofatty stroma, anchored by the suspensory ligaments of Cooper. Lymphatic drainage is mainly axillary, with medial quadrants draining to internal mammary nodes — relevant to staging and radiotherapy fields.",
      },
      function: {
        school: "Produces milk to feed a baby.",
        nursing:
          "Lactation: prolactin drives milk production and oxytocin drives the let-down reflex in response to suckling.",
        mbbs:
          "Oestrogen promotes ductal growth and progesterone lobuloalveolar development; lactation begins when the progesterone fall after placental delivery releases prolactin from inhibition.",
      },
      clinical: {
        school: "",
        nursing:
          "Any new discrete lump, skin dimpling, nipple inversion or bloody single-duct discharge needs referral regardless of age or sex. Mastitis in a breastfeeding mother is treated with continued feeding or expression plus antibiotics, not by stopping feeds.",
        mbbs:
          "Tethering of Cooper's ligaments by tumour produces skin dimpling; lymphatic obstruction produces peau d'orange. Axillary surgery risks long thoracic nerve injury (winged scapula) and thoracodorsal nerve injury. Men develop breast cancer too, and present later.",
      },
    },
  ],
};
