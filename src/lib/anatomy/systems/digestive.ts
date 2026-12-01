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
    {
      id: "oesophagus",
      organs: { male: ["oesophagus"] },
      name: "Oesophagus",
      latin: "Oesophagus",
      subject: "anatomy",
      topic: "digestive",
      summary: "Muscular tube from pharynx to stomach with two sphincters.",
      description: {
        school:
          "A muscular tube about 25 cm long carrying food from the throat to the stomach. Food does not simply fall down it — the muscle squeezes in waves, so you can swallow lying down.",
        nursing:
          "Runs from the cricopharyngeus to the cardia, passing behind the trachea and through the diaphragm at T10. Three natural narrowings — cricopharyngeus, aortic arch and bronchus, and the diaphragmatic hiatus — are where foreign bodies lodge and where corrosive injury is worst.",
        mbbs:
          "Upper third striated muscle, lower third smooth, middle mixed. Upper oesophageal sphincter is cricopharyngeus; the lower sphincter is functional rather than anatomical, maintained by the diaphragmatic crura, the angle of His and intra-abdominal segment length.",
      },
      function: {
        school: "Carries food from the throat to the stomach.",
        nursing:
          "Peristaltic transport with coordinated sphincter relaxation, and prevention of reflux between swallows.",
        mbbs:
          "Primary peristalsis follows the swallow; secondary peristalsis clears residue. Lower sphincter relaxation is vagally mediated via nitric oxide and VIP.",
      },
      clinical: {
        school: "",
        nursing:
          "Progressive difficulty swallowing solids then liquids, with weight loss, needs urgent investigation. Nurse patients with reflux sitting up, and confirm nasogastric tube position by pH and radiography before use — never by auscultation alone.",
        mbbs:
          "Barrett's oesophagus is intestinal metaplasia from chronic reflux and predisposes to adenocarcinoma in the lower third; squamous carcinoma predominates in the upper two-thirds and is linked to smoking and alcohol. Portosystemic anastomosis here produces varices that bleed catastrophically.",
      },
      mnemonic: "Oesophageal constrictions at 15, 25 and 40 cm from the incisors.",
    },
    {
      id: "oral-cavity",
      organs: { female: ["oral-cavity"], male: ["oral-cavity"] },
      name: "Oral Cavity",
      latin: "Cavitas oris",
      subject: "anatomy",
      topic: "digestive",
      summary: "Vestibule and oral cavity proper; where digestion begins.",
      description: {
        school:
          "The mouth, where food is chewed and mixed with saliva. Digestion of starch begins here before anything is swallowed.",
        nursing:
          "Divided into the vestibule, between lips or cheeks and teeth, and the cavity proper inside the dental arches. Mouth care is clinical care: a dry, coated mouth impairs nutrition, speech and comfort, and raises the risk of aspiration pneumonia in dependent patients.",
        mbbs:
          "Bounded by the palate above, the mylohyoid-supported floor below and the oropharyngeal isthmus behind. Sensory supply is maxillary and mandibular divisions of the trigeminal nerve; the mucosa is non-keratinised stratified squamous except where masticatory load keratinises it.",
      },
      function: {
        school: "Chews food and starts digestion.",
        nursing:
          "Mechanical breakdown, bolus formation, taste, salivary amylase digestion of starch, speech and the first line of mucosal immune defence.",
        mbbs:
          "Mastication, initial starch and lipid digestion, and initiation of the voluntary phase of swallowing.",
      },
      clinical: {
        school: "",
        nursing:
          "Any mouth ulcer lasting more than three weeks needs referral. Candidiasis suggests inhaled steroids without rinsing, antibiotics, diabetes or immunosuppression.",
        mbbs:
          "Oral squamous cell carcinoma is linked to tobacco, betel quid, alcohol and HPV. Ludwig's angina is bilateral submandibular space cellulitis that can obstruct the airway and is an emergency.",
      },
    },
    {
      id: "tongue",
      organs: { female: ["tongue"], male: ["tongue"] },
      name: "Tongue",
      latin: "Lingua",
      subject: "anatomy",
      topic: "digestive",
      summary: "Muscular organ of taste, mastication, swallowing and speech.",
      description: {
        school:
          "A muscular organ that moves food around the mouth, carries taste buds, and shapes the sounds of speech.",
        nursing:
          "Anterior two-thirds and posterior third differ in origin, innervation and surface. Inspect it for hydration, coating, colour and movement; deviation on protrusion indicates a hypoglossal problem.",
        mbbs:
          "Four intrinsic and four extrinsic muscles, all supplied by the hypoglossal nerve except palatoglossus (vagus). Sensation: anterior two-thirds general by lingual nerve and taste by chorda tympani; posterior third both by glossopharyngeal.",
      },
      function: {
        school: "Moves food, tastes it, and helps you speak.",
        nursing: "Bolus manipulation, taste, initiation of swallowing, and articulation.",
        mbbs:
          "Genioglossus protrudes the tongue and maintains airway patency — its loss of tone underlies obstructive sleep apnoea and airway obstruction in the unconscious patient.",
      },
      clinical: {
        school: "",
        nursing:
          "In the unconscious patient the tongue falls back and obstructs the airway: the jaw thrust works by pulling genioglossus forward. A beefy red smooth tongue suggests B12 or folate deficiency.",
        mbbs:
          "A hypoglossal lesion causes deviation towards the weak side on protrusion, because the unopposed contralateral genioglossus pushes it across. Referred otalgia from tongue-base pathology travels by the glossopharyngeal nerve.",
      },
      mnemonic: "Tongue deviates towards the lesion; uvula deviates away.",
    },
    {
      id: "palate",
      organs: { female: ["palate"], male: ["palate"] },
      name: "Palate",
      latin: "Palatum",
      subject: "anatomy",
      topic: "digestive",
      summary: "Hard and soft palate separating oral and nasal cavities.",
      description: {
        school:
          "The roof of the mouth. The front part is bony and the back part is soft and muscular, lifting to stop food going up into your nose when you swallow.",
        nursing:
          "The hard palate is formed by the maxillae and palatine bones; the soft palate is a muscular curtain ending in the uvula. Watch it rise symmetrically when the patient says 'ah' — asymmetry indicates a vagal lesion.",
        mbbs:
          "Five muscles: tensor veli palatini (mandibular nerve) and levator veli palatini, palatoglossus, palatopharyngeus and musculus uvulae (pharyngeal plexus). Tensor also opens the auditory tube, which is why cleft palate causes middle-ear effusion.",
      },
      function: {
        school: "Separates mouth from nose and helps with swallowing and speech.",
        nursing:
          "Seals the nasopharynx during swallowing to prevent nasal regurgitation, and contributes to speech resonance.",
        mbbs:
          "Velopharyngeal closure; its failure produces hypernasal speech and nasal regurgitation.",
      },
      clinical: {
        school: "",
        nursing:
          "Cleft palate causes feeding difficulty and needs specialist feeding support and early assessment of hearing.",
        mbbs:
          "A unilateral vagal lesion pulls the uvula away from the affected side. Cleft palate impairs tensor veli palatini function, causing auditory tube dysfunction and recurrent otitis media with effusion.",
      },
    },
    {
      id: "lip",
      organs: { female: ["lip"], male: ["lip"] },
      name: "Lips",
      latin: "Labia oris",
      subject: "anatomy",
      topic: "digestive",
      summary: "Mobile muscular folds forming the oral opening.",
      description: {
        school:
          "The soft folds around the opening of the mouth. They keep food and drink in, and help form sounds when you speak.",
        nursing:
          "Orbicularis oris within a skin-vermilion-mucosa transition. Lips are a quick window on perfusion, hydration and oxygenation — look for central cyanosis here rather than peripherally.",
        mbbs:
          "Motor supply is the facial nerve; sensory supply is infraorbital (V2) above and mental (V3) below. Lymphatic drainage differs by site: the upper lip and lateral lower lip drain to submandibular nodes, the central lower lip to submental nodes.",
      },
      function: {
        school: "Keep food in the mouth and help with speaking.",
        nursing: "Oral competence, suckling in infancy, articulation, and sensory exploration.",
        mbbs:
          "Oral seal is essential for mastication, drinking and bilabial consonants; loss after facial palsy causes drooling and speech difficulty.",
      },
      clinical: {
        school: "",
        nursing:
          "Angular cheilitis suggests iron, B-vitamin deficiency, candidiasis or poorly fitting dentures. Central cyanosis at the lips signals significant hypoxaemia.",
        mbbs:
          "Lower lip carcinoma is commoner and linked to sun exposure; its lymphatic drainage determines nodal clearance. Facial nerve palsy causes loss of the nasolabial fold and oral incompetence on the affected side.",
      },
    },
    {
      id: "teeth-and-gingiva",
      organs: { female: ["teeth-and-gingiva"], male: ["teeth-and-gingiva"] },
      name: "Teeth & Gingiva",
      latin: "Dentes et gingiva",
      subject: "anatomy",
      topic: "digestive",
      summary: "Enamel, dentine, pulp and the supporting periodontium.",
      description: {
        school:
          "Teeth cut and grind food. Each has a hard outer enamel layer, softer dentine beneath and a living pulp in the centre containing nerves and blood vessels. Gums hold them in place.",
        nursing:
          "Twenty deciduous and thirty-two permanent teeth. Oral health affects nutrition, speech, dignity and infection risk; daily mouth care is a core nursing intervention, not cosmetic.",
        mbbs:
          "Enamel is acellular and cannot regenerate; dentine contains tubules transmitting pain; pulp carries the neurovascular supply. The periodontal ligament suspends the tooth and permits slight physiological movement.",
      },
      function: {
        school: "Cut and grind food.",
        nursing: "Mastication, speech articulation and maintenance of facial structure.",
        mbbs:
          "Mechanical reduction of particle size increases the surface area available to digestive enzymes.",
      },
      clinical: {
        school: "",
        nursing:
          "Dental abscess with facial swelling, trismus or difficulty swallowing needs urgent assessment for airway compromise. Chronic periodontal disease is associated with poorer diabetic and cardiovascular outcomes.",
        mbbs:
          "Odontogenic infection spreads along fascial planes: mandibular molars into the submandibular space, risking Ludwig's angina. Viridans streptococci from oral flora cause subacute infective endocarditis on abnormal valves.",
      },
    },
    {
      id: "parotid-glands",
      organs: { female: ["left-parotid-gland", "right-parotid-gland"] },
      name: "Parotid Glands",
      latin: "Glandulae parotideae",
      subject: "anatomy",
      topic: "digestive",
      summary: "Largest salivary glands; serous secretion, facial nerve within.",
      description: {
        school:
          "The largest salivary glands, sitting in front of and below each ear. These are the glands that swell in mumps.",
        nursing:
          "Drain by the parotid duct opening opposite the upper second molar. Swelling lifts the ear lobe. Dehydrated or nil-by-mouth patients are prone to ascending parotitis, which good hydration and mouth care prevent.",
        mbbs:
          "The facial nerve passes through the gland, dividing it into superficial and deep lobes — the central problem of parotid surgery. Parasympathetic secretomotor fibres come from the glossopharyngeal nerve via the otic ganglion and auriculotemporal nerve.",
      },
      function: {
        school: "Make watery saliva.",
        nursing:
          "Serous saliva rich in amylase, delivered during eating to lubricate food and begin starch digestion.",
        mbbs:
          "Supplies roughly a quarter of resting saliva but the majority of stimulated serous output.",
      },
      clinical: {
        school: "",
        nursing:
          "Mumps parotitis is bilateral and viral; a hot, tender, unilateral gland with pus at the duct suggests bacterial parotitis in a dehydrated patient.",
        mbbs:
          "Facial nerve palsy with a parotid mass suggests malignancy until proven otherwise; benign pleomorphic adenoma rarely affects the nerve. Frey syndrome — gustatory sweating — follows aberrant reinnervation after parotidectomy.",
      },
    },
    {
      id: "submandibular-glands",
      organs: {
        female: ["left-submandibular-gland", "right-submandibular-gland"],
        male: ["left-submandibular-gland", "right-submandibular-gland"],
      },
      name: "Submandibular Glands",
      latin: "Glandulae submandibulares",
      subject: "anatomy",
      topic: "digestive",
      summary: "Mixed seromucous glands under the mandible; most resting saliva.",
      description: {
        school:
          "Salivary glands under the jaw. They make most of the saliva you produce when you are not eating.",
        nursing:
          "Palpable below the mandible. Their duct runs forward to open beside the frenulum under the tongue. Pain and swelling that worsen on eating suggest a stone in the duct.",
        mbbs:
          "Wrap around the posterior border of mylohyoid into superficial and deep parts. The submandibular duct runs a long, partly uphill course and carries more viscous, mineral-rich secretion — which is why around 80% of salivary calculi form here.",
      },
      function: {
        school: "Make saliva that keeps the mouth moist.",
        nursing:
          "Mixed serous and mucous saliva providing most unstimulated flow, maintaining oral moisture, buffering and antimicrobial defence.",
        mbbs:
          "Secretomotor supply is the facial nerve via chorda tympani and the submandibular ganglion.",
      },
      clinical: {
        school: "",
        nursing:
          "Mealtime swelling and pain is classic for salivary stones; encourage hydration, citrus stimulation and massage while arranging review.",
        mbbs:
          "The lingual nerve loops under the duct, so it is at risk during stone removal. Xerostomia from drugs, Sjögren syndrome or radiotherapy accelerates dental caries and candidiasis.",
      },
    },
    {
      id: "sublingual-glands",
      organs: {
        female: ["left-sublingual-gland", "right-sublingual-gland"],
        male: ["left-sublingual-gland", "right-sublingual-gland"],
      },
      name: "Sublingual Glands",
      latin: "Glandulae sublinguales",
      subject: "anatomy",
      topic: "digestive",
      summary: "Smallest major salivary glands, in the floor of the mouth.",
      description: {
        school:
          "Small salivary glands under the tongue that add thick, slippery saliva.",
        nursing:
          "Lie in the floor of the mouth beneath the mucosa, draining by many small ducts. The thin mucosa here is also why some drugs are given sublingually for rapid absorption.",
        mbbs:
          "Predominantly mucous, draining via the ducts of Rivinus and sometimes a common duct joining the submandibular duct. Secretomotor supply is the facial nerve via chorda tympani.",
      },
      function: {
        school: "Make thick saliva that lubricates the mouth.",
        nursing: "Mucous secretion for lubrication and mucosal protection.",
        mbbs:
          "Contributes a small proportion of volume but much of the mucin that gives saliva its lubricating properties.",
      },
      clinical: {
        school: "",
        nursing:
          "Sublingual glyceryl trinitrate acts within minutes because venous drainage here bypasses the liver. A bluish swelling in the floor of the mouth may be a ranula.",
        mbbs:
          "Sublingual absorption avoids first-pass hepatic metabolism. A plunging ranula extends through mylohyoid into the neck.",
      },
    },
    {
      id: "duodenum",
      organs: { female: ["duodenum"], male: ["duodenum"] },
      name: "Duodenum",
      latin: "Duodenum",
      subject: "anatomy",
      topic: "digestive",
      summary: "C-shaped first part of small bowel receiving bile and pancreatic juice.",
      description: {
        school:
          "The first and shortest part of the small intestine, curving around the head of the pancreas. Bile and pancreatic juices enter here to continue digestion.",
        nursing:
          "About 25 cm long in four parts, mostly retroperitoneal. Bile and pancreatic secretions enter at the ampulla of Vater in the second part. It is the commonest site of peptic ulceration.",
        mbbs:
          "Superior, descending, horizontal and ascending parts. The junction with jejunum is marked by the suspensory muscle of the duodenum (ligament of Treitz), the landmark dividing upper from lower gastrointestinal bleeding. Blood supply straddles the foregut-midgut boundary, from both coeliac and superior mesenteric territories.",
      },
      function: {
        school: "Mixes food with bile and digestive juices.",
        nursing:
          "Neutralises gastric acid with bicarbonate, receives bile and pancreatic enzymes, and absorbs iron, calcium and folate.",
        mbbs:
          "S cells release secretin in response to acid, driving pancreatic bicarbonate; I cells release CCK in response to fat and protein, driving enzyme secretion and gallbladder contraction.",
      },
      clinical: {
        school: "",
        nursing:
          "Duodenal ulcer pain classically eases with food and recurs a couple of hours later. Melaena with haematemesis indicates upper GI bleeding and needs urgent assessment.",
        mbbs:
          "Posterior duodenal ulcers erode the gastroduodenal artery, causing brisk haemorrhage; anterior ulcers perforate. Coeliac disease is diagnosed on duodenal biopsy showing villous atrophy, crypt hyperplasia and intraepithelial lymphocytosis.",
      },
      mnemonic: "Bleeding above the ligament of Treitz is upper GI; below it is lower.",
    },
    {
      id: "jejunum",
      organs: { female: ["jejunum"], male: ["jejunum"] },
      name: "Jejunum",
      latin: "Jejunum",
      subject: "anatomy",
      topic: "digestive",
      summary: "Proximal two-fifths of mobile small bowel; principal absorptive segment.",
      description: {
        school:
          "The middle section of the small intestine, where most nutrients are absorbed into the blood.",
        nursing:
          "Occupies the upper left abdomen, thicker-walled and wider than ileum, with a richer blood supply. Jejunal feeding is used when the stomach is unsafe to feed into, as in gastroparesis or pancreatitis.",
        mbbs:
          "Distinguished from ileum by larger diameter, thicker wall, prominent plicae circulares, longer vasa recta and fewer arterial arcades. Its mucosa has the tallest villi and greatest absorptive surface.",
      },
      function: {
        school: "Absorbs most of the nutrients from food.",
        nursing:
          "Absorption of carbohydrate, amino acids, fats, water-soluble vitamins and most minerals.",
        mbbs:
          "Brush-border hydrolysis and nutrient-specific transport; sodium-coupled glucose transport is the principle oral rehydration therapy exploits.",
      },
      clinical: {
        school: "",
        nursing:
          "Extensive small bowel resection causes short bowel syndrome with diarrhoea, dehydration and malnutrition requiring specialist nutritional support.",
        mbbs:
          "Coeliac disease affects the proximal small bowel most, so iron and folate deficiency dominate. Superior mesenteric artery occlusion causes pain out of proportion to signs with metabolic acidosis and high lactate.",
      },
    },
    {
      id: "ileum",
      organs: { female: ["ileum"], male: ["ileum"] },
      name: "Ileum",
      latin: "Ileum",
      subject: "anatomy",
      topic: "digestive",
      summary: "Distal small bowel; the only site absorbing B12 and bile salts.",
      description: {
        school:
          "The last part of the small intestine, leading into the large intestine. It absorbs vitamin B12 and recycles bile.",
        nursing:
          "Lies mainly in the lower right abdomen and pelvis. The terminal ileum is uniquely responsible for vitamin B12 and bile salt absorption, so resection or Crohn's disease there causes deficiency that nothing else compensates for.",
        mbbs:
          "Thinner-walled, narrower, with shorter vasa recta, more arcades and abundant Peyer's patches. Ends at the ileocaecal valve.",
      },
      function: {
        school: "Absorbs vitamin B12 and recycles bile.",
        nursing:
          "Completes nutrient absorption, and specifically absorbs B12 bound to intrinsic factor and bile salts for enterohepatic recirculation.",
        mbbs:
          "Enterohepatic circulation recycles bile salts several times per meal; interruption causes bile-salt diarrhoea and fat malabsorption. Peyer's patches sample luminal antigen through M cells.",
      },
      clinical: {
        school: "",
        nursing:
          "Patients after terminal ileal resection need lifelong B12 injections — oral supplementation will not work, because the absorption site has gone.",
        mbbs:
          "Crohn's disease has a predilection for the terminal ileum, producing skip lesions, transmural inflammation and strictures. Meckel's diverticulum follows the rule of 2s and may contain ectopic gastric mucosa causing painless rectal bleeding in a child.",
      },
      mnemonic: "Meckel's rule of 2s: 2% of people, 2 feet from the ileocaecal valve, 2 inches long, often by age 2.",
    },
    {
      id: "caecum",
      organs: { female: ["caecum"], male: ["caecum"] },
      name: "Caecum",
      latin: "Caecum",
      subject: "anatomy",
      topic: "digestive",
      summary: "Blind pouch beginning the large intestine in the right iliac fossa.",
      description: {
        school:
          "A pouch at the start of the large intestine, in the lower right of the abdomen. The appendix hangs from it.",
        nursing:
          "Intraperitoneal and relatively mobile, receiving ileal contents through the ileocaecal valve. Its wide diameter means it is the part of the colon most likely to perforate when pressure rises in large bowel obstruction.",
        mbbs:
          "By Laplace's law, wall tension is greatest where the radius is largest, making the caecum the usual site of perforation in a closed-loop obstruction with a competent ileocaecal valve.",
      },
      function: {
        school: "Receives food waste from the small intestine.",
        nursing: "Receives ileal effluent and begins water and electrolyte reabsorption.",
        mbbs: "Reservoir function and initial absorption of water and electrolytes.",
      },
      clinical: {
        school: "",
        nursing:
          "Right iliac fossa pain has a wide differential — appendicitis, ovarian pathology, ectopic pregnancy, Crohn's disease — so always do a pregnancy test in a woman of reproductive age.",
        mbbs:
          "Caecal volvulus occurs with an abnormally mobile caecum. A caecal diameter above roughly 12 cm on imaging signals impending perforation. Caecal carcinoma presents with iron-deficiency anaemia rather than obstruction, because contents here are still liquid.",
      },
    },
    {
      id: "appendix",
      organs: { female: ["appendix"], male: ["appendix"] },
      name: "Vermiform Appendix",
      latin: "Appendix vermiformis",
      subject: "anatomy",
      topic: "digestive",
      summary: "Blind lymphoid tube from the caecum; variable position, fixed base.",
      description: {
        school:
          "A narrow worm-shaped tube hanging from the start of the large intestine. It can become blocked and infected, which is appendicitis.",
        nursing:
          "The tip position varies — retrocaecal is commonest — which is why signs vary, but the base is constant where the taeniae coli converge. Classic pain starts centrally then localises to the right iliac fossa as the parietal peritoneum becomes involved.",
        mbbs:
          "Contains abundant lymphoid tissue. McBurney's point lies a third of the way from the right anterior superior iliac spine to the umbilicus. A retrocaecal appendix may give few abdominal signs; a pelvic appendix may irritate bladder or rectum.",
      },
      function: {
        school: "Contains immune tissue; not needed for digestion.",
        nursing:
          "Lymphoid tissue with a possible role as a reservoir of commensal gut flora; its removal has no nutritional consequence.",
        mbbs:
          "Gut-associated lymphoid tissue; the 'safe house' hypothesis proposes recolonisation of the colon after diarrhoeal illness.",
      },
      clinical: {
        school: "",
        nursing:
          "Central pain migrating to the right iliac fossa with anorexia, nausea and low-grade fever is classic. Sudden relief of pain followed by worsening generalised pain suggests perforation, not recovery.",
        mbbs:
          "Visceral pain is referred to the T10 dermatome at the umbilicus before somatic localisation. Rovsing's, psoas and obturator signs reflect appendiceal position. Perforation risk rises sharply after 48 hours; in pregnancy the appendix is displaced upward by the gravid uterus.",
      },
      mnemonic: "Taeniae coli converge on the appendix base — follow them to find it.",
    },
    {
      id: "large-intestine",
      organs: { female: ["large-intestine"], male: ["large-intestine"] },
      name: "Large Intestine",
      latin: "Intestinum crassum",
      subject: "anatomy",
      topic: "digestive",
      summary: "Colon from caecum to sigmoid; water reabsorption and storage.",
      description: {
        school:
          "A wide tube framing the abdomen. It absorbs water from the remaining waste and stores it until it is passed.",
        nursing:
          "Ascending, transverse, descending and sigmoid colon, recognised by taeniae coli, haustra and appendices epiploicae. It absorbs 1 to 2 L of water daily; losing this capacity causes severe diarrhoeal dehydration.",
        mbbs:
          "Midgut to the distal transverse colon is supplied by the superior mesenteric artery, hindgut from there by the inferior mesenteric. The splenic flexure is the watershed between them and the classic site of ischaemic colitis.",
      },
      function: {
        school: "Absorbs water and stores waste.",
        nursing:
          "Water and electrolyte reabsorption, bacterial fermentation producing vitamin K and short-chain fatty acids, and storage and propulsion of faeces.",
        mbbs:
          "Aldosterone-sensitive sodium absorption with passive water follow; colonic microbiota ferment resistant starch to butyrate, the preferred fuel of colonocytes.",
      },
      clinical: {
        school: "",
        nursing:
          "A change in bowel habit lasting more than six weeks, rectal bleeding or unexplained iron-deficiency anaemia needs urgent referral. Antibiotic-associated diarrhoea raises the possibility of Clostridioides difficile.",
        mbbs:
          "Left-sided tumours obstruct early because contents are solid; right-sided tumours bleed occultly and present with anaemia. Sigmoid volvulus gives a coffee-bean sign on abdominal radiography. Toxic megacolon complicates severe colitis and contraindicates colonoscopy.",
      },
    },
    {
      id: "rectum",
      organs: { female: ["rectum"], male: ["rectum"] },
      name: "Rectum",
      latin: "Rectum",
      subject: "anatomy",
      topic: "digestive",
      summary: "Terminal 12-15 cm of bowel; storage and the continence mechanism.",
      description: {
        school:
          "The last part of the bowel, where waste is held until it is passed out of the body.",
        nursing:
          "Begins at the level of S3 and ends at the anorectal junction. Distension triggers the urge to defecate. Digital rectal examination assesses tone, masses, prostate and the presence of impacted faeces.",
        mbbs:
          "Upper rectum drains via superior rectal vein to the portal system; lower rectum via middle and inferior rectal veins to the systemic circulation — an important portosystemic anastomosis and a determinant of metastatic spread.",
      },
      function: {
        school: "Stores waste until you go to the toilet.",
        nursing:
          "Faecal storage and the sensory trigger for defecation, with continence maintained by internal and external anal sphincters and puborectalis.",
        mbbs:
          "The rectoanal inhibitory reflex relaxes the internal sphincter on distension; the sampling reflex discriminates flatus from stool. Its absence in Hirschsprung disease is diagnostic.",
      },
      clinical: {
        school: "",
        nursing:
          "Overflow diarrhoea around impacted faeces is easily mistaken for simple diarrhoea; examine before treating. Rectal bleeding should never be attributed to haemorrhoids without excluding other causes.",
        mbbs:
          "Low rectal tumours can metastasise directly to the lungs via systemic venous drainage, bypassing the liver. Above the dentate line lesions are insensate and drain to internal iliac nodes; below it they are painful and drain to inguinal nodes.",
      },
      mnemonic: "Above the dentate line: painless, portal, internal iliac. Below: painful, systemic, inguinal.",
    },
    {
      id: "pancreas",
      organs: { female: ["pancreas"], male: ["pancreas"] },
      name: "Pancreas",
      latin: "Pancreas",
      subject: "anatomy",
      topic: "digestive",
      summary: "Retroperitoneal gland with exocrine and endocrine halves.",
      description: {
        school:
          "A long gland behind the stomach. It makes digestive juices for the intestine and also makes insulin, which controls blood sugar.",
        nursing:
          "Head, neck, body and tail, retroperitoneal except the tail. Exocrine acini produce enzymes; islets of Langerhans produce insulin, glucagon and somatostatin. Pain is epigastric and radiates to the back, often eased by sitting forward.",
        mbbs:
          "The main duct joins the bile duct at the ampulla of Vater, guarded by the sphincter of Oddi. The head is encircled by the duodenum and the uncinate process passes behind the superior mesenteric vessels — which is why pancreatic head tumours obstruct the bile duct early.",
      },
      function: {
        school: "Makes digestive juice and insulin.",
        nursing:
          "Secretes bicarbonate and enzymes for digestion of all three macronutrients, and hormones controlling blood glucose.",
        mbbs:
          "Proteases are secreted as zymogens activated by duodenal enterokinase; premature intrapancreatic activation causes autodigestion. Beta cells sense glucose through GLUT2 and glucokinase.",
      },
      clinical: {
        school: "",
        nursing:
          "In acute pancreatitis keep the patient nil by mouth initially, give generous fluids and strong analgesia, and watch for hypocalcaemia and respiratory deterioration. Gallstones and alcohol cause most cases.",
        mbbs:
          "Painless obstructive jaundice with a palpable gallbladder suggests pancreatic head malignancy (Courvoisier's law). Severity is scored by Glasgow or Ranson criteria, not amylase level. Chronic pancreatitis causes steatorrhoea and diabetes once most of the gland is lost.",
      },
      mnemonic: "Pancreatitis causes: I GET SMASHED — Idiopathic, Gallstones, Ethanol, Trauma, Steroids, Mumps, Autoimmune, Scorpion, Hyperlipidaemia/hypercalcaemia, ERCP, Drugs.",
    },
    {
      id: "gallbladder",
      organs: { female: ["gallbladder"], male: ["gallbladder"] },
      name: "Gallbladder",
      latin: "Vesica biliaris",
      subject: "anatomy",
      topic: "digestive",
      summary: "Pear-shaped bile reservoir under the right lobe of the liver.",
      description: {
        school:
          "A small sac under the liver that stores bile and squeezes it into the intestine when you eat fatty food.",
        nursing:
          "Lies at the tip of the ninth costal cartilage in the midclavicular line. Pain is right upper quadrant, often after a fatty meal, and may radiate to the right shoulder tip through diaphragmatic irritation.",
        mbbs:
          "Fundus, body, neck and cystic duct with its spiral valve. Calot's triangle — cystic duct, common hepatic duct and inferior liver border — contains the cystic artery and is the critical view of safety in cholecystectomy.",
      },
      function: {
        school: "Stores bile and releases it to digest fat.",
        nursing:
          "Concentrates bile up to tenfold and contracts in response to CCK when fat reaches the duodenum.",
        mbbs:
          "Concentration by active sodium and water absorption; CCK-driven contraction with simultaneous relaxation of the sphincter of Oddi.",
      },
      clinical: {
        school: "",
        nursing:
          "Murphy's sign — arrest of inspiration on palpating the right upper quadrant — suggests acute cholecystitis. Jaundice with fever and right upper quadrant pain is cholangitis and is a medical emergency.",
        mbbs:
          "Charcot's triad indicates cholangitis; adding hypotension and confusion gives Reynolds' pentad. Gallstone ileus follows a cholecystoduodenal fistula, with Rigler's triad on imaging. The cystic artery is vulnerable during laparoscopic surgery, as is an aberrant right hepatic artery.",
      },
    },
    {
      id: "biliary-tract",
      organs: { female: ["biliary-tract"], male: ["biliary-tract"] },
      name: "Biliary Tract",
      latin: "Viae biliares",
      subject: "anatomy",
      topic: "digestive",
      summary: "Hepatic, cystic and common bile ducts draining bile to the duodenum.",
      description: {
        school:
          "The system of tubes carrying bile from the liver and gallbladder into the intestine.",
        nursing:
          "Right and left hepatic ducts join as the common hepatic duct, which the cystic duct joins to form the common bile duct. Obstruction causes jaundice with pale stools and dark urine, and itching.",
        mbbs:
          "The common bile duct runs in the free edge of the lesser omentum, anterior to the portal vein and right of the hepatic artery, then behind the duodenum and through the pancreatic head to the ampulla.",
      },
      function: {
        school: "Carries bile to the intestine.",
        nursing:
          "Delivers bile for fat emulsification and absorption of fat-soluble vitamins A, D, E and K, and excretes conjugated bilirubin.",
        mbbs:
          "Conjugated bilirubin excretion and bile-salt delivery; interruption causes conjugated hyperbilirubinaemia with raised alkaline phosphatase and gamma-GT.",
      },
      clinical: {
        school: "",
        nursing:
          "Pale stools and dark urine point to obstruction rather than a liver cause. Prolonged obstruction impairs vitamin K absorption and clotting, so check INR before any procedure.",
        mbbs:
          "Obstructive jaundice gives a conjugated picture with bilirubin in the urine. Ascending cholangitis requires biliary drainage as well as antibiotics. Primary sclerosing cholangitis, associated with ulcerative colitis, gives a beaded appearance on MRCP and predisposes to cholangiocarcinoma.",
      },
    },
    {
      id: "mesentery",
      organs: { male: ["mesentery"] },
      name: "Mesentery",
      latin: "Mesenterium",
      subject: "anatomy",
      topic: "digestive",
      summary: "Peritoneal fold suspending the small bowel and carrying its vessels.",
      description: {
        school:
          "A fan-shaped sheet that holds the small intestine in place and carries its blood vessels and nerves.",
        nursing:
          "Its root runs obliquely from the duodenojejunal flexure to the right iliac fossa, about 15 cm long, fanning out to support several metres of bowel. Traction on it during surgery causes vagally mediated bradycardia and nausea.",
        mbbs:
          "Two layers of peritoneum enclosing jejunal and ileal branches of the superior mesenteric artery, lymphatics, nodes, nerves and fat. Arcades and vasa recta differ between jejunum and ileum, allowing the surgeon to identify the segment.",
      },
      function: {
        school: "Holds the intestines and carries their blood supply.",
        nursing: "Suspends and stabilises the bowel while conducting its blood supply, lymphatics and nerves.",
        mbbs:
          "Conduit for the neurovascular supply and for lymphatic drainage of absorbed fat as chyle via lacteals to the cisterna chyli.",
      },
      clinical: {
        school: "",
        nursing:
          "Sudden severe abdominal pain with minimal tenderness in a patient with atrial fibrillation should raise suspicion of mesenteric ischaemia.",
        mbbs:
          "Malrotation leaves a narrow mesenteric base and predisposes to midgut volvulus in infancy. Mesenteric adenitis mimics appendicitis in children. Embolic occlusion of the superior mesenteric artery classically follows atrial fibrillation.",
      },
    },
    {
      id: "omentum",
      organs: { female: ["omentum"] },
      name: "Greater Omentum",
      latin: "Omentum majus",
      subject: "anatomy",
      topic: "digestive",
      summary: "Fatty apron from the greater curvature overlying the intestines.",
      description: {
        school:
          "A fatty apron hanging down from the stomach over the intestines. It can wrap around an infected area and help wall it off.",
        nursing:
          "Four layers of peritoneum descending from the greater curvature and folding back to the transverse colon. Often called the abdominal policeman for its tendency to migrate to and seal off inflammation.",
        mbbs:
          "Contains milky spots — macrophage-rich lymphoid aggregates — which is the basis of its immune role, and considerable adipose tissue with high metabolic activity.",
      },
      function: {
        school: "Pads the organs and helps contain infection.",
        nursing: "Immune surveillance, fat storage, insulation, and localisation of intra-abdominal inflammation.",
        mbbs:
          "Adheres to inflamed viscera and limits peritoneal contamination; used surgically as a vascularised flap to buttress anastomoses.",
      },
      clinical: {
        school: "",
        nursing:
          "A walled-off appendix abscess often reflects omental containment, which is why some patients present late with a mass rather than peritonitis.",
        mbbs:
          "Omental caking on imaging indicates peritoneal carcinomatosis, commonly ovarian or gastric. Visceral and omental adiposity correlates with insulin resistance more strongly than subcutaneous fat.",
      },
    },
  ],
};
