import type { Topic } from "@/lib/content-types";

export const digestive: Topic = {
  id: "digestive",
  subject: "anatomy",
  name: "Digestive System",
  latin: "Systema digestorium",
  color: "#8bc34a",
  tagline: "A 9-metre tube plus glands — breaking food down and absorbing it.",
  overview: {
    school:
      "Food travels through one long tube from mouth to anus, about 9 metres in an adult. Along the way it is broken down mechanically and chemically, nutrients are absorbed in the small intestine, water is reclaimed in the large intestine, and the rest is eliminated.",
    nursing:
      "The alimentary canal (mouth, pharynx, oesophagus, stomach, small and large intestine) plus accessory organs (salivary glands, liver, gallbladder, pancreas). Most absorption happens in the small intestine; most water reabsorption in the colon. This is why small-bowel obstruction causes early vomiting while large-bowel obstruction causes distension and absolute constipation, and why high-output diarrhoea dehydrates so fast.",
    mbbs:
      "Functions are motility, secretion, digestion and absorption, coordinated by the enteric nervous system (myenteric and submucosal plexuses) with extrinsic autonomic modulation and endocrine signalling (gastrin, CCK, secretin, GIP, motilin). The gut wall has four layers throughout — mucosa, submucosa, muscularis externa, serosa/adventitia. Foregut, midgut and hindgut derivatives are defined by their arteries (coeliac, superior mesenteric, inferior mesenteric) and refer visceral pain to the epigastrium, umbilicus and hypogastrium respectively.",
  },
  entries: [
    {
      id: "stomach",
      organs: {
        male: ["stomach"],
      },
      meshNodes: {
        male: [
          "Stomach",
        ],
      },
      name: "Stomach",
      latin: "Gaster",
      subject: "anatomy",
      topic: "digestive",
      summary: "Muscular reservoir that churns food and secretes acid and pepsin.",
      description: {
        school:
          "A stretchy muscular bag in the upper left of your abdomen. It stores a meal, mixes it with strong acid and enzymes, and releases the resulting soup slowly into the small intestine.",
        nursing:
          "Regions: cardia, fundus, body, pylorus. It holds about 1-1.5 L. Parietal cells secrete hydrochloric acid, chief cells secrete pepsinogen, and mucous cells secrete the protective alkaline mucus layer. The pH of around 1.5-3.5 kills most swallowed organisms and activates pepsin. Parietal cells also secrete intrinsic factor, needed for vitamin B12 absorption much further down in the ileum.",
        mbbs:
          "Three muscle layers — outer longitudinal, middle circular, inner oblique — permitting churning rather than simple peristalsis. Acid secretion by the parietal cell H+/K+ ATPase is stimulated by gastrin (G cells), histamine (ECL cells, H2 receptors) and vagal acetylcholine (M3), and inhibited by somatostatin and prostaglandin E2 — the pharmacological map for PPIs, H2 blockers and the ulcerogenic effect of NSAIDs. Arterial supply from all three coeliac branches via the left and right gastric and gastro-omental arteries; the rich anastomosis is why the stomach rarely infarcts.",
      },
      function: {
        school: "Stores food and starts protein digestion.",
        nursing:
          "Reservoir, mechanical mixing, acid sterilisation, protein digestion by pepsin, intrinsic factor secretion, and controlled gastric emptying.",
        mbbs:
          "Receptive relaxation (vagally mediated) accommodates volume without a pressure rise; emptying is regulated by duodenal osmolarity, acidity and fat content via enterogastric reflexes and CCK.",
      },
      clinical: {
        school: "",
        nursing:
          "After total gastrectomy — or in pernicious anaemia, where parietal cells are destroyed — patients cannot absorb vitamin B12 and need lifelong injections, not oral tablets. NSAIDs and Helicobacter pylori are the two dominant causes of peptic ulcer.",
        mbbs:
          "H. pylori and NSAIDs account for most peptic ulceration. A posterior duodenal ulcer may erode the gastroduodenal artery and bleed briskly; an anterior one tends to perforate, giving free gas under the diaphragm. Gastric cancer can spread to the left supraclavicular node (Virchow's node, Troisier's sign).",
      },
      mnemonic:
        "Parietal cells make 2 things starting with different letters — acid (HCl) and Intrinsic factor. Chief cells make the enzyme (pepsinogen).",
      placement: {
        position: [0.06, 1.06, 0.03],
        size: [0.08, 0.07, 0.055],
        rotation: [0, 0, 0.3],
        shape: "sphere",
      },
    },
    {
      id: "liver",
      organs: {
        female: ["liver"],
        male: ["liver"],
      },
      name: "Liver",
      latin: "Hepar",
      subject: "anatomy",
      topic: "digestive",
      summary: "Largest internal organ; metabolic and detoxifying hub.",
      description: {
        school:
          "The largest organ inside your body, about 1.5 kg, sitting under the ribs on the right. It processes everything absorbed from your gut, stores sugar and vitamins, breaks down toxins and makes bile to digest fat. It can regenerate after injury.",
        nursing:
          "Weighs about 1.5 kg, occupying the right hypochondrium and extending into the epigastrium. Four anatomical lobes; receives a dual blood supply — the hepatic artery (oxygen, ~25%) and the portal vein (nutrient-rich gut blood, ~75%). It makes clotting factors, so liver failure causes a rising INR; it conjugates bilirubin, so failure causes jaundice; and it makes albumin, so failure causes oedema and ascites.",
        mbbs:
          "Functionally divided into eight Couinaud segments by the hepatic veins and portal pedicles, which is the basis of segmental resection. The functional unit is the hepatic lobule, with blood flowing from portal triads at the periphery through sinusoids to the central vein — so zone 3 (centrilobular) is the most hypoxia-prone and the first injured in ischaemia and paracetamol toxicity. Portal and systemic circulations anastomose at the lower oesophagus, umbilicus, rectum and retroperitoneum; portal hypertension decompresses through these, producing varices, caput medusae and haemorrhoids.",
      },
      function: {
        school: "Cleans the blood, stores energy, and makes bile.",
        nursing:
          "Carbohydrate, protein and lipid metabolism; synthesis of albumin and clotting factors; bilirubin conjugation; drug metabolism; storage of glycogen, iron and fat-soluble vitamins; bile production.",
        mbbs:
          "First-pass metabolism via cytochrome P450; urea cycle for ammonia disposal (failure causes hepatic encephalopathy); gluconeogenesis and ketogenesis; synthesis of all clotting factors except von Willebrand factor, with factors II, VII, IX and X requiring vitamin K.",
      },
      clinical: {
        school: "",
        nursing:
          "Jaundice, ascites, easy bruising and confusion together point to liver failure. Check INR and ammonia, watch for encephalopathy, and remember that many standard drug doses — paracetamol included — must be reduced.",
        mbbs:
          "Cirrhosis causes portal hypertension and hepatocellular failure. Variceal bleeding arises from the portosystemic anastomosis at the gastro-oesophageal junction. Because the liver has dual blood supply with a shared venous outflow, metastases are common; because hepatocytes regenerate, up to ~70% can be resected.",
      },
      placement: {
        position: [-0.07, 1.08, 0.035],
        size: [0.11, 0.065, 0.075],
        shape: "box",
      },
    },
    {
      id: "small-intestine",
      organs: {
        female: ["small-intestine"],
        male: ["small-intestine"],
      },
      name: "Small Intestine",
      latin: "Intestinum tenue",
      subject: "anatomy",
      topic: "digestive",
      summary: "Duodenum, jejunum, ileum — where nearly all absorption occurs.",
      description: {
        school:
          "A coiled tube about 6 metres long. Its inner surface is covered in folds and tiny finger-like villi, giving it a huge surface area for soaking up nutrients — around 200 square metres in total.",
        nursing:
          "Three parts: duodenum (~25 cm, receives bile and pancreatic juice), jejunum (~2.5 m, most absorption) and ileum (~3.5 m, absorbs bile salts and vitamin B12). Circular folds, villi and microvilli amplify surface area to roughly 200 m². Nearly all nutrient absorption happens here, which is why extensive resection causes short bowel syndrome.",
        mbbs:
          "Duodenum is mostly retroperitoneal and is the junction of foregut and midgut at the major duodenal papilla. Jejunum has thicker walls, larger plicae circulares, less fat in the mesentery and long vasa recta with few arcades; the ileum has the reverse, plus Peyer's patches. Supplied by the superior mesenteric artery; venous drainage is to the portal vein, and lipids bypass it via lacteals into the thoracic duct.",
      },
      function: {
        school: "Absorbs nutrients from digested food into the blood.",
        nursing:
          "Completes digestion with brush-border enzymes and absorbs carbohydrate, protein, fat, vitamins, minerals and most water. Segmentation mixes; peristalsis propels.",
        mbbs:
          "Absorbs via specific transporters (SGLT1, PepT1), with iron absorbed in the duodenum, folate in the jejunum, and B12 and bile salts in the terminal ileum — a distribution that predicts the deficiency pattern of any given resection or disease site.",
      },
      clinical: {
        school: "",
        nursing:
          "Coeliac disease flattens the villi and so reduces absorptive surface, causing diarrhoea, weight loss and anaemia. Terminal ileal disease or resection, as in Crohn's, causes B12 deficiency and bile-salt diarrhoea.",
        mbbs:
          "Meckel's diverticulum follows the rule of 2s: 2% of the population, 2 feet from the ileocaecal valve, 2 inches long, often presenting before age 2, and may contain 2 types of ectopic mucosa. Pain from the midgut refers to the umbilical region, which is why appendicitis typically begins periumbilically before localising to the right iliac fossa as the parietal peritoneum becomes involved.",
      },
      mnemonic: "Meckel's rule of 2s. Absorption sites: iron Duodenum, folate Jejunum, B12 Ileum.",
      placement: {
        position: [0.0, 0.95, 0.04],
        size: [0.1, 0.09, 0.07],
        shape: "sphere",
      },
    },
  ],
};
