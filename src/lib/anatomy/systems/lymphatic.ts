import type { Topic } from "@/lib/content-types";

export const lymphatic: Topic = {
  id: "lymphatic",
  subject: "anatomy",
  name: "Lymphatic & Immune System",
  latin: "Systema lymphoideum",
  color: "#4fa88b",
  tagline: "Drainage, filtration and the places lymphocytes are trained.",
  overview: {
    school:
      "Fluid constantly leaks out of your blood vessels into the tissues. Lymph vessels collect it, filter it through lymph nodes where white blood cells check it for germs, and return it to the blood. The spleen, thymus and tonsils are part of the same system.",
    nursing:
      "Lymphatics return roughly 3 L of interstitial fluid to the circulation daily; when they fail, the result is non-pitting lymphoedema rather than the pitting oedema of heart failure. Nodes are assessed by site, size, consistency, tenderness and mobility — tender and mobile suggests infection, hard and fixed suggests malignancy.",
    mbbs:
      "Primary lymphoid organs (bone marrow, thymus) generate and select lymphocytes; secondary organs (nodes, spleen, MALT) are where antigen meets them. Lymph from the whole body below the diaphragm and the left upper quadrant drains via the thoracic duct into the left venous angle, which is why Virchow's node signals abdominal malignancy.",
  },
  entries: [
    {
      id: "spleen",
      organs: { female: ["spleen"], male: ["spleen"] },
      name: "Spleen",
      latin: "Splen",
      subject: "anatomy",
      topic: "lymphatic",
      summary: "Left upper quadrant; filters blood and removes old red cells.",
      description: {
        school:
          "A soft purple organ about the size of your fist, tucked under the ribs on the left. It filters blood, clears out worn-out red blood cells and helps fight infection.",
        nursing:
          "Lies under ribs 9 to 11 on the left, so it is not normally palpable; a spleen you can feel is at least twice its normal size. Red pulp filters and recycles red cells, white pulp mounts immune responses against blood-borne organisms.",
        mbbs:
          "Intraperitoneal, related to the stomach, left kidney, splenic flexure, pancreatic tail and diaphragm. Supplied by the splenic artery along the superior pancreatic border; venous drainage joins the superior mesenteric vein to form the portal vein.",
      },
      function: {
        school: "Cleans the blood and helps fight infection.",
        nursing:
          "Removes senescent and abnormal red cells, filters encapsulated bacteria, stores platelets, and houses a large lymphocyte population.",
        mbbs:
          "Clearance of opsonised and encapsulated organisms, antibody production in white pulp, platelet sequestration (up to a third of the mass), and extramedullary haematopoiesis when marrow fails.",
      },
      clinical: {
        school: "",
        nursing:
          "The spleen is the commonest organ injured in blunt abdominal trauma; left upper quadrant pain with shoulder-tip pain and shock suggests rupture. After splenectomy, patients need pneumococcal, meningococcal and Hib vaccination plus prophylactic antibiotics, and must seek care urgently with any fever.",
        mbbs:
          "Asplenic patients are at lifelong risk of overwhelming post-splenectomy infection from encapsulated organisms. Pancreatic tail injury complicates splenectomy because of the close hilar relation. Kehr's sign — referred left shoulder-tip pain — reflects diaphragmatic irritation via C3-C5.",
      },
      mnemonic: "Spleen dimensions 1x3x5x7x9x11: 1 by 3 by 5 inches, 7 oz, under ribs 9-11.",
    },
    {
      id: "thymus",
      organs: { female: ["thymus"], male: ["thymus"] },
      name: "Thymus",
      latin: "Thymus",
      subject: "anatomy",
      topic: "lymphatic",
      summary: "Retrosternal gland where T lymphocytes mature; involutes with age.",
      description: {
        school:
          "A gland behind the breastbone that is large in babies and shrinks as you grow up. It trains the white blood cells called T cells.",
        nursing:
          "Occupies the superior and anterior mediastinum behind the sternum. Largest relative to body size in infancy, then involutes and is largely replaced by fat after puberty — a normal finding, not a disease.",
        mbbs:
          "Cortex and medulla with Hassall's corpuscles. Site of T-cell positive selection for functional TCR-MHC binding and negative selection against self-reactivity, the latter dependent on AIRE-driven expression of peripheral self-antigens.",
      },
      function: {
        school: "Trains the cells that recognise germs.",
        nursing: "Maturation of T lymphocytes before they populate nodes, spleen and tissues.",
        mbbs:
          "Establishes central tolerance. Failure of thymic development, as in DiGeorge syndrome from 22q11.2 deletion, produces T-cell deficiency with hypocalcaemia and conotruncal cardiac defects.",
      },
      clinical: {
        school: "",
        nursing:
          "A thymoma may present with myasthenia gravis — fatiguable weakness worse through the day, with ptosis and swallowing difficulty. Watch respiratory effort, not just limb strength.",
        mbbs:
          "Thymoma is associated with myasthenia gravis, pure red cell aplasia and hypogammaglobulinaemia. Thymectomy can improve myasthenia even without a thymoma. On a paediatric chest film a large thymus gives the normal 'sail sign' and should not be mistaken for consolidation.",
      },
    },
    {
      id: "palatine-tonsils",
      organs: { female: ["left-palatine-tonsil", "right-palatine-tonsil"] },
      name: "Palatine Tonsils",
      latin: "Tonsillae palatinae",
      subject: "anatomy",
      topic: "lymphatic",
      summary: "Lymphoid tissue in the oropharyngeal fauces; part of Waldeyer's ring.",
      description: {
        school:
          "The two lumps of tissue you can see at the back of your throat. They catch germs that come in through the mouth and nose.",
        nursing:
          "Sit in the tonsillar fossa between the palatoglossal and palatopharyngeal arches. Part of Waldeyer's ring with the adenoid and lingual tonsils. Size alone does not indicate infection — look for exudate, asymmetry and systemic features.",
        mbbs:
          "Non-encapsulated mucosa-associated lymphoid tissue with deep crypts increasing antigen contact. Blood supply is mainly the tonsillar branch of the facial artery; the glossopharyngeal nerve supplies sensation, explaining referred otalgia.",
      },
      function: {
        school: "Catch germs entering through the mouth and nose.",
        nursing: "Early immune sampling of inhaled and ingested antigen.",
        mbbs: "Antigen presentation and local IgA production at the entrance to the aerodigestive tract.",
      },
      clinical: {
        school: "",
        nursing:
          "Unilateral swelling with trismus, a muffled voice and uvular deviation suggests quinsy (peritonsillar abscess) rather than simple tonsillitis, and needs urgent review. Post-tonsillectomy bleeding is an airway emergency.",
        mbbs:
          "Avoid amoxicillin when glandular fever is possible: it precipitates a widespread maculopapular rash. Referred ear pain follows glossopharyngeal innervation. The internal carotid artery lies roughly 2 cm posterolateral to the tonsil, the anatomical basis of catastrophic haemorrhage.",
      },
    },
    {
      id: "lymph-node",
      organs: { female: ["lymph-node"] },
      name: "Lymph Node",
      latin: "Nodus lymphoideus",
      subject: "anatomy",
      topic: "lymphatic",
      summary: "Encapsulated filter on a lymphatic vessel; cortex, paracortex, medulla.",
      description: {
        school:
          "Small bean-shaped filters along the lymph vessels. They swell when you have an infection because the cells inside are multiplying to fight it.",
        nursing:
          "Afferent vessels enter around the capsule and a single efferent vessel leaves at the hilum. Describe a node by site, size, consistency, tenderness, mobility and whether it is single or matted; tender mobile nodes suggest reactive infection, hard fixed nodes suggest malignancy.",
        mbbs:
          "Cortex holds B-cell follicles with germinal centres, the paracortex is T-cell dependent, and medullary cords contain plasma cells. Lymphocytes enter from blood through high endothelial venules rather than from afferent lymph.",
      },
      function: {
        school: "Filter lymph and help fight infection.",
        nursing: "Filtration of lymph and the site where an adaptive immune response is generated.",
        mbbs:
          "Antigen presented by dendritic cells arriving via afferent lymph drives clonal expansion, affinity maturation and class switching in germinal centres.",
      },
      clinical: {
        school: "",
        nursing:
          "Persistent painless nodes over 2 cm, especially supraclavicular, with weight loss, fever or night sweats, warrant urgent investigation rather than reassurance.",
        mbbs:
          "Virchow's node in the left supraclavicular fossa receives thoracic duct drainage and signals abdominal malignancy, classically gastric. Nodal spread follows predictable lymphatic territories, which is the basis of sentinel node biopsy in breast cancer and melanoma.",
      },
    },
  ],
};
