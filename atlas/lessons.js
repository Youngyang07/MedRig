const MRStudy = (() => {
  const base='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
  const book={
    heart:'19-1-heart-anatomy',lung:'22-4-gas-exchange',kidney:'25-5-physiology-of-urine-formation',
    female:'27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system',
    male:'27-1-anatomy-and-physiology-of-the-testicular-reproductive-system',
    breast:'28-6-lactation',placenta:'28-2-embryonic-development'
  };
  const root=(title,view,anchors,intro,levels,reading)=>({title,view,anchors,intro,levels,reading:base+reading});
  const female=root('Reproductive anatomy','reproductive',
    ['Left ovary','Fimbriae of uterine tube (left)','Body of uterus','Cervix','Vagina'],
    'Find the ovary beside the fringed end of the uterine tube. Follow the tube toward the uterus, then turn the model to see where the cervix meets the vagina.',[
    ['Start at the ovary and follow the route an oocyte can take.','Which structure releases an oocyte?','Ovary','Cervix','Vagina','Ovulation releases an oocyte from an ovarian follicle.'],
    ['Compare the fimbriae with the opening of the uterine tube.','Which part helps guide the released oocyte into the tube?','Fimbriae','Cervix','Broad ligament','The fimbriae lie near the ovary and help direct the oocyte toward the tubal opening.'],
    ['Inspect the ampulla and then the narrower isthmus on the same side.','Where does fertilization usually occur?','Ampulla of the uterine tube','Cervical canal','Uterine fundus','The ampulla is the usual site of fertilization.'],
    ['Follow the vagina superiorly until you reach the neck of the uterus.','Which structure projects into the upper vagina?','Cervix','Ovary','Fimbriae','The cervix is the inferior portion of the uterus and projects into the vagina.']
  ],book.female);
  const male=root('Reproductive anatomy','reproductive',
    ['Left testis','Left epididymis','Left deferent duct','Left seminal vesicle','Prostate'],
    'Locate a testis and its epididymis. Follow the deferent duct toward the seminal vesicle, then find the prostate on the midline.',[
    ['Begin at the testis and locate the adjoining epididymis.','Where are sperm produced?','Seminiferous tubules in the testis','Prostate','Seminal vesicle','Spermatogenesis takes place in the seminiferous tubules.'],
    ['Trace the duct carrying sperm away from the epididymis.','What follows the epididymis along this pathway?','Deferent duct','Ureter','Seminal vesicle','The deferent duct transports sperm from the epididymis toward the ejaculatory duct.'],
    ['Find the seminal vesicle next to the terminal deferent duct.','Which two ducts join to form an ejaculatory duct?','Deferent duct and seminal vesicle duct','Ureter and urethra','Epididymal duct and ureter','The duct of the seminal vesicle joins the terminal deferent duct.'],
    ['Use the midline prostate as a landmark at the bladder outlet.','Which tube passes through the prostate?','Urethra','Ureter','Epididymal duct','The prostatic urethra runs through the prostate.']
  ],book.male);
  const mammary=root('Breast anatomy','breast',
    ['Mammary lobes (left)','Main lactiferous ducts (left)','Nipple (left)','Suspensory ligaments (left)'],
    'Isolate the mammary lobes, ducts and nipple in turn. Restore the surrounding structures to see how the glandular tissue sits within the breast.',[
    ['Follow the route from glandular tissue to the surface.','Which structure carries milk toward the nipple?','Lactiferous ducts','Suspensory ligaments','Adipose tissue','Milk passes through the duct system to openings on the nipple.'],
    ['Examine how the lobes are arranged around the duct system.','Which microscopic units produce milk?','Secretory alveoli','Lactiferous ducts','Suspensory ligaments','Milk-secreting cells line the alveoli within glandular lobules.'],
    ['Distinguish milk synthesis from the mechanical process of milk ejection.','What contracts during oxytocin-mediated milk ejection?','Myoepithelial cells','Adipocytes','Ductal epithelial tight junctions','Myoepithelial cells contract around the secretory units and move milk into the ducts.'],
    ['Identify the nipple and follow the ducts inward toward the lobes.','Which hormone primarily stimulates milk production?','Prolactin','Oxytocin','Progesterone','Prolactin supports milk synthesis. Oxytocin triggers milk ejection.']
  ],book.breast);
  const placental=root('Placenta and cord','pregnancy',
    ['Chorionic plate','Basal plate','Umbilical cord','Umbilical artery 1','Umbilical vein'],
    'Rotate the pregnancy reference to compare the two placental surfaces. Isolate the cord and its vessels to follow the fetal circulation.',[
    ['Find the umbilical cord where it meets the placental surface.','Which structure connects the fetus to the placenta?','Umbilical cord','Cervix','Uterine tube','The cord carries the vessels between the fetus and placenta.'],
    ['Trace the direction of blood flow from the placenta back to the fetus.','Which vessel returns oxygenated blood to the fetus?','Umbilical vein','Umbilical artery','Uterine vein','The umbilical vein returns blood enriched with oxygen and nutrients.'],
    ['Compare the fetal chorionic plate with the basal plate on the maternal side.','Where is fetal blood closest to maternal blood for exchange?','Capillaries of chorionic villi','Lumen of the umbilical cord','Amniotic cavity','Fetal capillaries run inside villi bathed by maternal blood in the intervillous space.'],
    ['Isolate each named umbilical vessel and count the arteries and veins.','How many vessels are typically in an umbilical cord?','Two arteries and one vein','Two veins and one artery','One artery and one vein','Two arteries carry blood toward the placenta and one vein carries blood back to the fetus.']
  ],book.placenta);
  function library(sex){
    const legacy=JSON.parse(document.getElementById('core-lessons').textContent);
    const settings=[
      ['heart','Heart and circulation','cardiac',sex==='female'?['Right ventricle','Left ventricle','Mitral valve','Aortic valve']:['Cavity of right ventricle','Cavity of left ventricle','Anterior leaflet of mitral valve','Anterior cusp of aortic valve']],
      ['lung','Breathing and gas exchange','respiratory',['Trachea','Left main bronchus',sex==='female'?'Right main bronchus':'Right main bronchus proper']],
      ['kidney','Kidneys and urine flow','urinary',sex==='female'?['Kidney capsule (left)','Renal pelvis (left)','Left ureter','Trigone of urinary bladder']:['Left kidney','Left ureter','Urinary bladder','Urethra']]
    ];
    const topics={survey:{title:'Structure study'}};
    settings.forEach(([id,title,view,anchors],i)=>{
      const [name,heading,route,structure,process,levels]=legacy[i];
      topics[id]={title,heading,view,anchors,route,intro:structure+' '+process,levels,reading:base+book[id]};
    });
    topics.reproductive=sex==='female'?female:male;
    if(sex==='female'){topics.breast=mammary;topics.pregnancy=placental}
    const pancreas = sex === 'female'
      ? ['Body of pancreas', 'Head of pancreas', 'Tail of pancreas']
      : ['Pancreas', 'Pancreatic duct'];
    topics.biochemistry = {
      title: 'Biochemistry', heading: 'How enzymes speed up digestion',
      view: 'digestive', anchors: pancreas,
      intro: 'Locate the pancreas. Its digestive cells release pancreatic amylase into the small intestine, where this enzyme breaks starch into smaller carbohydrates. A substrate binds briefly at the active site. After products leave, the enzyme can act again.',
      reading: 'https://openstax.org/books/biology-2e/pages/6-5-enzymes',
      levels: [
        ['Sketch amylase before and after it acts on starch.', 'Which molecule is the substrate in this example?', 'Starch', 'Amylase', 'Water vapour', 'Starch binds to the active site and is broken down.'],
        ['Imagine adding more starch while keeping the amount of enzyme fixed.', 'Why can the reaction rate approach a maximum?', 'Nearly all active sites are occupied', 'The substrate turns into enzyme', 'The equilibrium constant increases', 'At high substrate concentration, the rate is limited by how quickly occupied enzymes complete each cycle.'],
        ['Compare the energy profiles of the same reaction with and without amylase.', 'Which quantity does the enzyme lower?', 'Activation energy', 'Overall free energy change', 'Free energy of the products', 'The enzyme provides a lower-energy route to the transition state. The reactants and products have the same free energies as before.'],
        ['Practise explaining digestion to someone who has never heard the word enzyme.', 'Which description best explains pancreatic amylase?', 'It helps break down starch in the small intestine', 'It carries glucose in the blood', 'It stores starch in the pancreas', 'Amylase acts on food after it enters the digestive tract.']
      ]
    };
    topics.genetics = {
      title: 'Genetics', heading: 'Reading an inheritance pattern',
      view: 'respiratory', anchors: topics.lung.anchors,
      intro: 'Follow the trachea to a main bronchus. Cystic fibrosis is an inherited condition that can affect airway mucus. To explore recessive inheritance, use a simplified example with two carriers, each with genotype Aa. Each parent passes on one allele.',
      reading: 'https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits',
      levels: [
        ['Write A and a across the top and side of a two-by-two square. Combine one letter from each parent in each box.', 'Which genotype has two recessive alleles?', 'aa', 'Aa', 'AA', 'Both copies are a in the aa genotype.'],
        ['Count all four equally likely boxes in the carrier cross.', 'What fraction of offspring are expected to be carriers?', 'One half', 'One quarter', 'Three quarters', 'Two boxes contain Aa, one contains AA, and one contains aa.'],
        ['Assume complete penetrance. Cross out the aa box after learning that a child is unaffected.', 'Among unaffected children of these two carriers, what fraction are expected to be carriers?', 'Two thirds', 'One half', 'One quarter', 'Three equally likely boxes remain. Two contain Aa and one contains AA.'],
        ['Explain to a family why the four boxes represent probabilities for each pregnancy.', 'After one affected child, what is the chance of aa in the next pregnancy in this model?', 'One quarter', 'One half', 'Zero', 'Each pregnancy is an independent event with the same parental genotypes.']
      ]
    };
    topics.biotechnology = {
      title: 'Biotechnology', heading: 'How cells make recombinant insulin',
      view: 'digestive', anchors: pancreas,
      intro: 'Find the pancreas, where beta cells make insulin. Biotechnology uses the relationship between a gene and its protein product. In recombinant insulin manufacture, production cells use genetic instructions for an insulin precursor. The protein is processed and purified for use as medicine.',
      reading: 'https://www.genome.gov/genetics-glossary/Recombinant-DNA-Technology',
      levels: [
        ['Draw the path from genetic instructions to a protein product.', 'What kind of molecule is insulin?', 'A protein hormone', 'A DNA molecule', 'A sugar', 'Insulin is made of amino acid chains.'],
        ['Identify the information carrier and the product in recombinant protein manufacture.', 'What does a ribosome read to build a protein chain?', 'Messenger RNA', 'The finished insulin molecule', 'A glucose molecule', 'The ribosome translates the sequence of codons in messenger RNA.'],
        ['Consider a sample with the expected quantity of protein. Explain what that measurement establishes.', 'Which additional measurement most directly assesses insulin function?', 'Activity in an insulin-responsive assay', 'Total sample volume', 'Number of DNA copies alone', 'A functional assay measures a biological response. Protein quantity alone cannot establish activity.'],
        ['Explain what the word recombinant tells a patient about insulin manufacture.', 'What is the active ingredient in recombinant human insulin?', 'The insulin protein', 'The production cells', 'The DNA used in manufacture', 'The cells are used in production. The purified hormone supplies the insulin activity.']
      ]
    };
    return topics;
  }
  return {library};
})();
