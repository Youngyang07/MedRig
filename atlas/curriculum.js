// Multiple indexes point into one set of lessons.
(() => {
const groups = {
'A. Foundational Medical Sciences':'Human Anatomy|Histology|Embryology|Human Physiology|Medical Biochemistry|Molecular Biology|Medical Genetics|Cell Biology|Medical Biophysics|Medical Nutrition',
'B. Disease Sciences':'General and Systemic Pathology|Haematopathology|Medical Microbiology|Immunology|Parasitology|Virology|Medical Mycology|Bacteriology|Pharmacology and Therapeutics|Toxicology',
'C. Clinical Medicine':'Internal Medicine|Cardiology|Pulmonology|Gastroenterology|Hepatology|Nephrology|Endocrinology|Neurology|Haematology|Rheumatology|Infectious Diseases|Oncology|Geriatric Medicine|Dermatology|Psychiatry',
'D. Surgery and Allied Sciences':'General Surgery|Orthopaedics|Neurosurgery|Urology|Cardiothoracic Surgery|Paediatric Surgery|Plastic and Reconstructive Surgery|Vascular Surgery|Anaesthesiology|Perioperative Medicine',
'E. Maternal and Child Health':'Obstetrics|Gynaecology|Reproductive Medicine|Paediatrics|Neonatology|Adolescent Medicine',
'F. Special Clinical Disciplines':'Ophthalmology|Otorhinolaryngology (ENT)|Dentistry and Oral Health|Radiology and Medical Imaging|Emergency Medicine|Critical Care Medicine|Physical Medicine and Rehabilitation|Palliative Care|Pain Medicine|Sports Medicine',
'G. Community and Population Health':'Community Medicine|Public Health|Epidemiology|Biostatistics|Preventive Medicine|Family Medicine|Primary Healthcare|Occupational Health|Environmental Health|Global Health|Health Economics|Health Systems and Policy|Disaster Medicine|Tropical Medicine|One Health',
'H. Professional and Applied Medicine':'Forensic Medicine|Medical Ethics|Medical Jurisprudence|Communication Skills|Professionalism|Medical Psychology|Behavioural Sciences|Evidence-Based Medicine|Research Methodology|Patient Safety|Healthcare Quality Improvement|Medical Informatics|Digital Health and AI in Medicine',
'I. Clinical Skills and Competencies':'History Taking|Physical Examination|Clinical Reasoning|Differential Diagnosis|Laboratory Interpretation|Imaging Interpretation|Clinical Procedures|Resuscitation|Prescribing Skills|Infection Prevention and Control|OSCE Preparation|Internship Competencies'
};
const systems='Cardiovascular|Respiratory|Nervous system|Musculoskeletal|Gastrointestinal|Renal and urinary|Endocrine|Reproductive|Haematological|Immune and lymphatic|Integumentary|Special senses'.split('|');
const disciplines='Anatomy|Physiology|Biochemistry|Pathology|Pharmacology|Microbiology|Clinical Medicine|Surgery'.split('|');
const lenses=['Normal anatomy','Physiology','Biochemistry','Disease mechanism','Diagnostic investigations','Pharmacology','Clinical management','Surgical principles','Prevention'];
// An integrated case has one teaching passage for each lens, followed by a retrieval question.
const cases=[
['Aortic stenosis','Cardiology|Cardiothoracic Surgery|Physical Examination','The aortic valve sits between the left ventricle and ascending aorta.|Forward flow requires ventricular pressure to exceed aortic pressure.|Working myocardium depends on a continuous supply of oxygen for ATP production.|A narrowed valve raises ventricular outflow resistance and promotes concentric hypertrophy.|Doppler echocardiography relates jet velocity to the pressure gradient.|Medicines may address accompanying conditions; they cannot widen a fixed calcified opening.|Symptoms, ventricular function and stenosis severity inform assessment.|Valve replacement relieves the mechanical obstruction.|Follow-up can detect progression before ventricular function deteriorates.','Why can ventricular systolic pressure exceed aortic systolic pressure substantially?','Accelerating blood through the narrowed opening requires a larger pressure gradient.'],
['Variable airflow obstruction','Pulmonology|Occupational Health|History Taking','Bronchial smooth muscle surrounds conducting airways.|Airway calibre strongly affects resistance to flow.|Beta-2 receptor signalling raises cyclic AMP in airway smooth muscle.|Bronchoconstriction and airway inflammation can produce variable expiratory obstruction.|Spirometry before and after a bronchodilator helps assess variable airflow limitation.|Bronchodilators relax smooth muscle. Inhaled corticosteroids target inflammation.|Symptom pattern, trigger exposure and inhaler technique inform review.|Perioperative assessment includes airway reactivity and current asthma control.|Reducing relevant irritant exposure and checking inhaler technique can reduce exacerbations.','Why can two inhaled medicines have different roles?','One can change airway muscle tone rapidly while another reduces inflammation over time.'],
['Compression of the median nerve','Neurology|Neurosurgery|Physical Medicine and Rehabilitation','The median nerve passes through the carpal tunnel with flexor tendons.|Sensory fibres carry signals from the radial side of the hand.|Ion gradients support conduction along an axon.|Increased tunnel pressure can impair conduction and eventually damage axons.|Symptoms, examination and nerve conduction studies help localise the lesion.|Analgesia can modify pain perception without relieving sustained compression.|Sensory loss and motor weakness guide evaluation of functional impact.|Decompression increases the space available to the nerve.|Reducing sustained wrist flexion can limit symptom provocation.','Why examine thumb opposition as well as sensation?','The median nerve supplies motor fibres to thenar muscles as well as cutaneous sensory fibres.'],
['Fragility fracture','Orthopaedics|Geriatric Medicine|Sports Medicine','Trabecular bone contributes to the structure of vertebrae and the proximal femur.|Bone is continually remodelled by osteoclasts and osteoblasts.|Mineral deposition depends on calcium and phosphate availability.|Loss of bone mass and microarchitecture reduces resistance to load.|Radiographs identify fractures. Bone densitometry estimates bone mineral density.|Antiresorptive drugs reduce osteoclast-mediated bone resorption.|Consider both skeletal fragility and the circumstances of the fall.|Fixation aims to restore alignment and mechanical stability.|Fall-risk reduction and weight-bearing activity address different contributors to risk.','Why assess balance after a fragility fracture?','Fracture risk depends on both bone strength and exposure to falls.'],
['Gallstone obstruction','Gastroenterology|Hepatology|General Surgery','Bile passes from the liver through bile ducts to the duodenum.|Gallbladder contraction delivers concentrated bile after meals.|Bile salts aid micellar transport of dietary lipids.|A stone in the common bile duct can obstruct flow and cause cholestasis.|Ultrasound and liver chemistry help distinguish biliary obstruction from other causes of pain.|Analgesics reduce pain but do not establish duct patency.|Fever and jaundice with obstruction raise concern for infection.|Duct clearance and gallbladder removal address different anatomical problems.|Addressing the gallbladder source can reduce recurrent stone-related events.','Why can a common duct stone produce jaundice?','Conjugated bilirubin cannot drain normally in bile and accumulates in blood.'],
['Ureteric stone','Nephrology|Urology|Radiology and Medical Imaging|Imaging Interpretation','The ureter connects the renal pelvis with the bladder.|Peristaltic waves propel urine toward the bladder.|Crystals can form when urine is supersaturated with stone-forming solutes.|An obstructing stone raises pressure upstream.|Imaging helps locate the stone and assess collecting-system dilatation.|Anti-inflammatory analgesics reduce prostaglandin-mediated pain in suitable patients.|Fever, impaired renal function and obstruction affect urgency.|Drainage relieves obstruction. Stone fragmentation targets the calculus itself.|Urine composition and stone analysis can guide recurrence prevention.','What does hydronephrosis describe?','Dilatation of the collecting system. It is an anatomical finding whose cause still needs evaluation.'],
['Insulin deficiency','Endocrinology|Medical Nutrition|Paediatrics','Pancreatic islets contain insulin-producing beta cells.|Insulin enables coordinated storage of nutrients after meals.|Insulin deficiency promotes lipolysis and hepatic ketone production.|Autoimmune beta-cell loss can cause profound insulin deficiency.|Blood glucose, ketones and acid–base measures answer different diagnostic questions.|Exogenous insulin replaces a missing hormonal signal.|Education links glucose monitoring, meals and activity.|Perioperative fasting changes nutritional intake while basal insulin requirements persist.|Recognising illness-related changes helps prevent metabolic decompensation.','Why can ketones rise even when blood glucose is high?','Low effective insulin permits fat breakdown and hepatic ketogenesis despite abundant circulating glucose.'],
['Tubal implantation','Obstetrics|Gynaecology|Reproductive Medicine|Embryology','The uterine tube lies between the ovary and uterine cavity.|Tubal cilia and muscular activity contribute to embryo transport.|Trophoblastic tissue produces hCG after implantation.|An embryo implanted within a tube can erode adjacent vessels.|Transvaginal ultrasound and serial hCG are interpreted together when pregnancy location is uncertain.|Methotrexate inhibits folate-dependent synthesis in proliferating tissue.|Haemodynamic status is central to assessment of suspected bleeding.|Operative control of bleeding may require removal of the affected tube.|Early localisation in higher-risk pregnancies helps detect ectopic implantation before rupture.','Does a positive pregnancy test establish the implantation site?','No. It detects hCG, which can be produced in an intrauterine or ectopic pregnancy.'],
['Iron deficiency and oxygen delivery','Haematology|Haematopathology|Laboratory Interpretation|Medical Nutrition','Red cells circulate between lung and systemic capillaries.|Oxygen content depends strongly on haemoglobin concentration.|Iron is part of the haem group that binds oxygen.|Iron depletion restricts haemoglobin synthesis and may cause microcytosis.|Ferritin and blood count indices provide complementary evidence. Inflammation can raise ferritin.|Iron replacement supplies substrate for haem synthesis.|Investigate the reason for depletion, including blood loss or inadequate intake.|Persistent occult gastrointestinal blood loss may require investigation of a structural lesion.|Addressing the source of loss reduces recurrence.','Can a person with anaemia have normal oxygen saturation?','Yes. Saturation reports the fraction of available haemoglobin sites occupied, not how much haemoglobin is present.'],
['An enlarged draining lymph node','Immunology|Infectious Diseases|Oncology|Bacteriology|Medical Microbiology','Lymphatic vessels carry tissue fluid and antigen to regional nodes.|Nodes bring antigen-presenting cells into contact with lymphocytes.|Cytokine signals help drive clonal expansion.|Reactive hyperplasia and malignant infiltration can both enlarge a node.|Drainage territory, duration, examination and tissue architecture help distinguish causes.|Antibiotics act on susceptible bacteria; reactive viral enlargement has a different cause.|A persistent unexplained node warrants evaluation in clinical context.|When architecture matters, an excisional biopsy can preserve the organisation of the node.|Vaccination can reduce infections that produce lymph node enlargement.','Why can node size alone fail to identify malignancy?','Both immune cell proliferation during infection and tumour infiltration can increase size.'],
['Loss of the skin barrier','Dermatology|Plastic and Reconstructive Surgery|Histology|Infection Prevention and Control','The epidermis overlies vascular dermis.|Intact skin limits water loss and microbial entry.|Lipids in the stratum corneum help seal spaces between cells.|A deep burn destroys barrier tissue and can damage sensory endings.|Depth, area and location help characterise injury.|Analgesic choices depend on the injury and clinical context.|Barrier loss increases fluid, temperature and infection concerns.|A graft needs a suitable vascular recipient bed for survival.|Scald prevention reduces exposure to hot liquids.','Why can injury depth change sensation as well as healing?','Deeper injury can destroy cutaneous nerve endings and skin appendages needed for regrowth.'],
['Conductive hearing loss','Otorhinolaryngology (ENT)|Paediatrics|Physical Examination','The tympanic membrane and ossicles transmit sound to the oval window.|Middle-ear motion couples airborne sound to cochlear fluid.|Inner-ear hair cells use ion flow to convert motion into a receptor potential.|Middle-ear fluid can reduce transmission while cochlear transduction remains intact.|Audiometry compares air and bone conduction. Tympanometry assesses middle-ear mechanics.|Antibiotic decisions depend on evidence of acute bacterial infection; fluid alone does not establish it.|Duration, hearing impact and language development matter in children.|Ventilation tubes can aerate the middle ear in selected cases.|Hearing surveillance can detect persistent impairment during language development.','Why might bone conduction be better preserved than air conduction?','Bone vibration can stimulate the cochlea while bypassing much of the middle-ear transmission pathway.']
];
const lessons=[];
function add(title,areas,fields,organs,body){lessons.push({title,areas:areas.split('|'),fields:fields.split('|'),organs,body})}
const make=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
function recall(q,a){
 const d=document.createElement('details');d.append(make('summary','Reveal explanation'),make('p',a));return [make('h4',q),d];
}
// Each scene compares two states of the same anatomical relationship.
const caseScenes = [
 ['Valve open','Narrowed opening','The open cusps leave a wide outflow path.','The smaller opening increases the pressure difference needed for ejection.',s=>tube(s?8:26,'Aortic outflow') ],
 ['Relaxed airway','Constricted airway','A wide airway lumen permits airflow.','Smooth muscle contraction reduces the lumen available to air.',s=>ring(s?16:36,'Airway lumen')],
 ['Free nerve','Compressed nerve','The median nerve traverses the tunnel within a confined space.','Compression flattens the nerve and may impair impulse conduction.',s=>oval(120,76,96,48,'#ccd8d2')+oval(120,76,60,s?8:23,'#e8bf60')],
 ['Connected trabeculae','Loss of connectivity','Interconnected struts distribute load through cancellous bone.','Thinning and loss of cross-links leave fewer routes for load transfer.',s=>Array.from({length:6},(_,i)=>line(30+i*30,30,46+i*30,115,'#997041',s?3:9)+(s&&i%2?'':line(39+i*30,72,66+i*30,45,'#997041',s?3:8))).join('')],
 ['Patent bile duct','Duct blocked','Bile drains through an open duct.','A lodged stone can impede drainage and increase upstream pressure.',s=>tube(20,'Bile duct')+(s?oval(135,72,23,19,'#967343'):'')],
 ['Open ureter','Stone in ureter','Urine passes from the collecting system into the ureter.','Outflow obstruction can dilate the collecting system upstream.',s=>tube(13,'Ureter')+oval(40,71,s?32:18,s?40:22,'#87b8ba')+(s?oval(135,72,15,13,'#94704c'):'')],
 ['Insulin available','Insulin deficient','Beta cells release insulin into the circulation.','Loss of beta-cell function reduces the insulin signal received by target tissues.',s=>particles(s?2:13,'Insulin signal','#127d72')],
 ['Intrauterine implantation','Tubal implantation','The model places implantation in the uterine cavity.','Implantation in a uterine tube can threaten the tubal wall and nearby vessels.',s=>line(50,45,110,68,'#ce9297',12)+line(132,68,190,45,'#ce9297',12)+oval(120,85,27,35,'#ce9297')+oval(s?72:118,s?54:80,8,8,'#32615d')],
 ['More haemoglobin','Less haemoglobin','At equal saturation, more haemoglobin carries more oxygen per volume of blood.','A smaller amount of haemoglobin carries less oxygen at the same saturation.',s=>particles(s?5:13,'Haemoglobin per blood volume','#b65d65')],
 ['Resting node','Reactive enlargement','Lymphocytes occupy compartments inside the node.','Immune-cell proliferation can enlarge the node during an immune response.',s=>oval(120,72,s?76:46,s?44:32,'#b6d5ba')+Array.from({length:s?20:6},(_,i)=>oval(95+(i%5)*12,55+Math.floor(i/5)*10,3,3,'#376e52')).join('')],
 ['Intact surface','Barrier defect','A continuous epidermis limits water loss.','A gap in the barrier exposes underlying tissue and increases water loss.',s=>'<rect x="25" y="68" width="190" height="42" fill="#d7ac91"/>'+line(25,63,s?94:215,63,'#945d49',12)+(s?line(150,63,215,63,'#945d49',12):'')],
 ['Air-filled middle ear','Middle-ear fluid','Air in the middle ear allows the tympanic membrane and ossicles to move freely.','Fluid can limit movement and reduce sound transmission to the cochlea.',s=>oval(120,72,65,43,'#dee7e1')+(s?'<path d="M62 88 Q120 143 178 88 Z" fill="#69a4b1"/>':'')+line(85,46,98,91,'#8a6452',4)+line(92,63,140,53,'#99754b',7)]
];
function oval(x,y,rx,ry,fill){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>'}
function line(x,y,u,v,color,width){return '<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+width+'"/>'}
function tube(gap){return '<path d="M15 38 Q100 38 120 '+(72-gap)+' T225 38 M15 106 Q100 106 120 '+(72+gap)+' T225 106" fill="none" stroke="#a86d65" stroke-width="8"/>'}
function ring(r){return oval(120,72,52,52,'#c18c7c')+oval(120,72,r,r,'#fff9ea')}
function particles(n,label,color){return Array.from({length:n},(_,i)=>oval(40+(i%7)*25,50+Math.floor(i/7)*35,8,7,color)).join('')}
function modelPanel(){const el=make('section','');el.className='study-model';return el}
function choices(labels,update){
 const nav=make('div','');nav.className='model-choices';
 labels.forEach((label,i)=>{const btn=make('button',label);btn.type='button';btn.onclick=()=>{for(const b of nav.children)b.setAttribute('aria-pressed',String(b===btn));update(i)};nav.append(btn)});
 nav.firstChild.click();return nav;
}
const caseLandmarks=[
 ['Aortic valve','Anterior cusp of aortic valve'],['Trachea','Trachea'],['Left scaphoid','Left scaphoid'],
 ['Femur (left)','Left femur'],['Gallbladder','Gallbladder'],['Left ureter','Left ureter'],
 ['Body of pancreas','Pancreas'],['Ampulla of uterine tube (left)',null],['Hilum of spleen','Spleen'],
 ['Capsule of lymph node',null],['Skin','Skin'],['Left temporal bone','Left temporal bone']
];
function caseModel(i){
 const [first,second,normal,changed,draw]=caseScenes[i],panel=modelPanel(),figure=make('div',''),caption=make('p','');
 const buttons=choices([first,second],s=>{figure.innerHTML='<svg viewBox="0 0 240 145" aria-hidden="true">'+draw(s)+'</svg>';caption.textContent=s?changed:normal});
 const names=caseLandmarks[i];
 const open=make('button','Inspect a related landmark in 3D');
 open.type='button';open.onclick=()=>{
   const male=byId('male').getAttribute('aria-pressed')==='true'&&names[1];
   document.dispatchEvent(new CustomEvent('medrig-inspect',{detail:{name:names[male?1:0],body:male?'male':'female'}}));
 };
 panel.append(buttons,figure,caption,open);return panel;
}
const phaseLabels = [
 'Disturbance|Sensor|Effector','ATP-driven pump|Ion gradient|Cotransport','Tonicity change|Water flux|Cell volume',
 'Plasma|Haemoglobin|Tissues','Injury|Platelet plug|Fibrin','Antigen|Clonal expansion|Memory',
 'Threshold|Upstroke|Repolarisation','Motor end plate|Calcium release|Cross-bridges','Single unit|Recruitment|Summation',
 'Distension|Local reflex|Propulsion','Acidic chyme|Bicarbonate|Enzymes','Micelles|Enterocyte|Lacteal',
 'Filling|Isovolumetric contraction|Ejection|Relaxation','P wave|AV delay|QRS and T','Pooling|Baroreceptors|Compensation',
 'Expansion|Pressure change|Inflow','Alveolus|Capillary|Diffusion','CO₂ rise|Chemoreceptors|Ventilation',
 'Filtration|Tubular transport|Excretion','Proximal tubule|Loop of Henle|Collecting duct','Buffer|Lungs|Kidneys',
 'TRH|TSH|Feedback','Fed state|Storage|Fasting','Low calcium|Kidney|Intestine','Medulla|Pituitary|Cortex',
 'Follicle|Ovulation|Corpus luteum','GnRH|Leydig cells|Sertoli cells','Placenta|Birth|Suckling',
 'Stretch|Spinal relay|Muscle response','Dorsal column|Medullary crossing|Spinothalamic comparison','Ganglion|Parasympathetic|Sympathetic','Sleep pressure|Sleep cycles|Memory',
 'Focus|Phototransduction|Retinal output','Middle ear|Cochlea|Hair cells','Taste receptors|Brainstem|Olfactory bulb',
 'Muscle demand|Cardiac output|Perfusion','Altitude|Ventilation|Acclimatisation','First breaths|Atrial pressure|Ageing'
];
function processModel(labels,descriptions){
 const panel=modelPanel(),detail=make('p',''),heading=make('strong','');detail.setAttribute('aria-live','polite');
 const nav=choices(labels,(i)=>{heading.textContent='Step '+(i+1)+' of '+labels.length;detail.textContent=descriptions[i]});
 nav.classList.add('model-flow');panel.append(nav,heading,detail);return panel;
}
const comparisons = [
 ['Perpendicular cut|Oblique cut','A straight section can show the full depth of mucosa.|An oblique section can make glands appear elongated or crowded. Check orientation before interpreting architecture.'],
 ['Result alone|Result with history','A positive respiratory nucleic acid test identifies a molecular target.|Symptoms, timing and specimen quality help judge whether that finding explains the current illness.'],
 ['Inspect surface|Inspect microscopy','A scaly patch has several possible causes.|Hyphae in a compatible lesion support a fungal cause. Species identification needs additional evidence.'],
 ['Red-cell loss|Marrow response','Removal of circulating erythrocytes reduces oxygen-carrying capacity.|Inadequate replacement can compound the anaemia even after accounting for red-cell loss.'],
 ['Dissolved oxygen|Bound oxygen','Arterial oxygen partial pressure reflects oxygen dissolved in plasma.|Carbon monoxide binding reduces the haemoglobin available for oxygen transport.'],
 ['Morning stiffness|Activity pattern','Ask how long stiffness lasts after waking and whether joints are swollen.|Ask how symptoms change with movement and rest. Combine both observations with examination.'],
 ['Symptom description|Daily function','Invite the person to describe mood changes and their time course.|Explore changes in sleep, relationships and participation to understand the impact.'],
 ['Observe vomit colour|Trace intestinal flow','Green vomit in a newborn raises concern for bile.|A blockage beyond bile entry can allow bile-stained material to move backwards. This presentation requires urgent assessment.'],
 ['Proximal pulse|Distal pulse','Identify a palpable proximal pulse as a reference.|A weaker pulse further down the same limb helps narrow the level of reduced arterial supply.'],
 ['Drug name only|Reconciled record','A drug name leaves uncertainty about actual exposure.|Confirm dose, route, timing and last use. Document which parts still need confirmation.'],
 ['Wide aperture|Pinhole','Peripheral light rays increase blur when their focal point is displaced from the retina.|A small aperture excludes many peripheral rays, reducing the blur circle.'],
 ['After sugar exposure|Recovery interval','Plaque bacteria metabolise available carbohydrate and produce acid.|Saliva buffers acid between exposures. Frequent exposures shorten recovery intervals.'],
 ['Electrical rhythm|Perfusion evidence','An organised electrical trace shows depolarisation.|An electrical signal alone cannot demonstrate effective mechanical output. Assess circulation in clinical context.'],
 ['Intensity score|Functional goal','A numerical score describes one aspect of pain.|A personally meaningful goal, such as walking to a meal, helps evaluate whether care improves daily life.'],
 ['Absolute difference|Relative difference','Ten events versus five per 100 gives five fewer events per 100.|Relative to the initial ten events, avoiding five is a 50% reduction.'],
 ['Screening test|Follow-up pathway','A positive screen identifies someone who may need confirmation.|Access to confirmation, effective care and potential harms all influence the benefit of a screening programme.'],
 ['Request sent|Receipt confirmed','A timestamp records when the simulated referral left the sender.|Acknowledgement establishes that the receiving team got it. Compare both times to locate a handoff delay.'],
 ['Human cases|Shared environment','Map the time and place of illness among people.|Compare exposures across people, animals and their environment to investigate a shared source.'],
 ['Direct observation|Reported history','Describe the observed location and appearance of a finding.|Attribute the account of what happened to its source. Preserve uncertainty about causation.'],
 ['Development site|New hospital','Performance estimates describe the population and measurements used in evaluation.|Differences in referral patterns, prevalence or missing data can change errors at a new site.'],
 ['Pending result|Assigned follow-up','Listing a pending test identifies unfinished work.|Naming a reviewer, review time and escalation plan makes follow-up actionable.'],
 ['Coding DNA|Translated product','A base substitution can change a DNA codon.|Different codons may specify the same amino acid. Compare their translated products.']
];
const evidencePaths=[
 ['Biopsy|Section plane|Gland profile','Tangential cut|Apparent crowding|Check orientation'],
 ['Sample|Molecular target|Positive result','Time course|Clinical findings|Interpretation'],
 ['Lesion|Surface scale|Sampling site','Skin scraping|Visible hyphae|Fungal evidence'],
 ['Infected cells|Cell loss|Lower haemoglobin','Marrow|Replacement rate|Net cell balance'],
 ['Alveolus|Dissolved oxygen|Partial pressure','Carbon monoxide|Haemoglobin binding|Oxygen carriage'],
 ['Waking|Stiffness duration|Joint swelling','Movement|Pain response|Function'],
 ['Open question|Person’s account|Time course','Daily activity|Participation|Care priorities'],
 ['Observation|Green vomit|Bile present','Bile entry|Distal blockage|Backflow'],
 ['Proximal artery|Pulse present|Reference level','Downstream artery|Weaker pulse|Localisation'],
 ['Drug name|Unknown dose|Exposure unclear','Drug and dose|Last administration|Verified record'],
 ['Wide pupil|Peripheral rays|Larger blur circle','Pinhole|Central rays|Smaller blur circle'],
 ['Sugar|Plaque acid|Mineral loss','Saliva|Buffering|pH recovery'],
 ['Electrical rhythm|Depolarisation|ECG trace','Contraction|Forward flow|Perfusion'],
 ['Pain intensity|Reported score|Symptom burden','Daily activity|Personal goal|Meaningful change'],
 [],
 ['Eligible population|Screening test|Positive screen','Confirmation|Access to care|Patient outcome'],
 ['Referral|Message sent|Send time','Receiving team|Acknowledgement|Delay estimate'],
 ['Human illness|Time and place|Case cluster','Animal exposure|Environment|Shared source'],
 ['Examination|Observed finding|Factual record','Person’s account|Attributed history|Uncertainty'],
 ['Training population|Validation|Measured performance','New population|Different case mix|Re-evaluation'],
 ['Test ordered|Result pending|Outstanding work','Named reviewer|Review time|Escalation plan'],
 ['Coding DNA|Transcription|mRNA codon','Codon|Translation|Amino acid']
];
function observationModel(i){
 const [names,details]=comparisons[i],labels=names.split('|'),passages=details.split('|'),panel=modelPanel(),text=make('p','');
 const flow=make('ol','');flow.className='evidence-flow';
 const controls=choices(labels,j=>{text.textContent=passages[j];flow.replaceChildren(...evidencePaths[i][j].split('|').map(term=>make('li',term)))});
 panel.append(controls,flow,text);return panel;
}
function riskModel(){
 const panel=modelPanel(),risk=make('input',''),label=make('label','Events in the comparison group (per 100) '),out=make('output','');
 risk.type='range';risk.min='0';risk.max='20';risk.value='5';label.append(risk);
 const figure=make('div','');
 function draw(){const n=Number(risk.value);out.textContent=n+' per 100 versus 10 per 100 at baseline. Absolute change '+(n-10)+' percentage points. Relative change '+((n-10)*10)+'%.';
 figure.innerHTML='<svg viewBox="0 0 240 85" aria-hidden="true">'+line(15,25,15+100,25,'#366357',14)+line(15,58,15+n*10,58,'#aa7048',14)+'</svg>'}
 risk.oninput=draw;draw();panel.append(label,figure,out);return panel;
}

cases.forEach(([title,tags,content,q,a],i)=>{
 const fields=disciplines.filter(f=>f!=='Microbiology'||i===9);
 add(title,tags+'|Human Anatomy|Human Physiology|Medical Biochemistry|General and Systemic Pathology|Pharmacology and Therapeutics|Internal Medicine|Clinical Reasoning',fields.join('|'),[systems[i]],()=>{
 const selector=document.createElement('select'),label=make('label','Explore the case '),text=make('p','');label.append(selector);
 lenses.forEach((v,j)=>selector.add(new Option(v,j)));const passages=content.split('|');selector.onchange=()=>text.textContent=passages[selector.selectedIndex];selector.onchange();
 return [caseModel(i),label,text,...recall(q,a)];
 });
});
const notes=[
['Histology|General and Systemic Pathology','Pathology','Gastrointestinal','Architecture and sampling','Why does the orientation of a biopsy matter?','Correct orientation lets the reader compare surface, glands and deeper layers. A tangential section can distort their apparent relationships.'],
['Virology|Bacteriology|Medical Microbiology|Infectious Diseases','Microbiology','Respiratory','Interpreting a respiratory test','Does detecting microbial nucleic acid establish that it caused the symptoms?','Interpret the result alongside symptoms, timing and specimen quality. Detection can persist after illness and may be incidental.'],
['Medical Mycology|Medical Microbiology|Dermatology','Microbiology','Integumentary','Skin scale microscopy','What does seeing fungal hyphae in a skin scraping contribute?','It supports a fungal cause in a compatible lesion. Microscopic appearance alone often cannot identify the species.'],
['Parasitology|Tropical Medicine|Medical Microbiology|Global Health','Microbiology','Haematological','Malaria and red cells','Why can malaria produce anaemia?','Loss of infected and uninfected erythrocytes and impaired erythropoiesis can all contribute. Exposure history helps put laboratory findings in context.'],
['Toxicology|Occupational Health|Environmental Health|Medical Biophysics','Clinical Medicine','Respiratory','Carbon monoxide and oxygen carriage','Why can a normal arterial oxygen partial pressure coexist with impaired oxygen delivery?','Partial pressure reflects dissolved oxygen. Carbon monoxide occupies haemoglobin binding sites and impairs unloading from the remaining sites.'],
['Rheumatology|Differential Diagnosis|History Taking','Clinical Medicine','Musculoskeletal','Characterising joint pain','Which details help distinguish inflammatory from mechanical joint pain?','Ask about prolonged morning stiffness, swelling, activity, rest and functional change. Interpret the pattern with examination rather than using a single symptom.'],
['Psychiatry|Medical Psychology|Behavioural Sciences|Adolescent Medicine|Communication Skills','Clinical Medicine','Nervous system','Exploring functional change','A learner reports persistent low mood. What does asking about daily activities add?','It reveals changes in sleep, concentration, relationships and participation. Open questions allow the person to describe their priorities.'],
['Paediatric Surgery|General Surgery|Neonatology','Surgery','Gastrointestinal','Recognising an obstructive pattern in infancy','Why is green bilious vomiting in a newborn concerning?','Bile can enter vomit when intestinal passage beyond the bile duct opening is obstructed. The finding calls for urgent assessment.'],
['Vascular Surgery|Cardiology|Physical Examination','Surgery','Cardiovascular','Localising reduced limb perfusion','Why compare pulses at more than one level of a limb?','A change between palpable proximal and diminished distal pulses can help localise impaired arterial supply.'],
['Anaesthesiology|Perioperative Medicine|Prescribing Skills|Patient Safety','Pharmacology','Cardiovascular','Preoperative medication reconciliation','What information is lost if a list records only drug names?','Dose, route, timing, indication and last administration affect interpretation. Confirm the list and document unresolved discrepancies.'],
['Ophthalmology|Medical Biophysics','Physiology','Special senses','Localising visual blur','Why can looking through a pinhole improve blur from a refractive error?','A narrow aperture reduces the contribution of peripheral rays, shrinking the blur circle on the retina.'],
['Dentistry and Oral Health|Preventive Medicine','Microbiology','Gastrointestinal','Acid production in dental plaque','How does frequent sugar exposure favour caries?','Plaque bacteria ferment carbohydrate and lower local pH. Repeated acid exposure favours enamel mineral loss.'],
['Emergency Medicine|Critical Care Medicine|Resuscitation|Clinical Procedures','Clinical Medicine','Cardiovascular','Recognising loss of perfusion','Why can organised electrical activity coexist with circulatory arrest?','An electrical rhythm does not guarantee effective mechanical contraction or forward blood flow. Recognition and resuscitation skills require supervised practice.'],
['Palliative Care|Pain Medicine|Family Medicine|Communication Skills','Clinical Medicine','Nervous system','A patient-defined symptom goal','Why ask what pain prevents a person from doing?','Functional impact and individual priorities help define a meaningful goal and evaluate benefit alongside adverse effects.'],
['Community Medicine|Public Health|Epidemiology|Biostatistics|Research Methodology|Evidence-Based Medicine','Clinical Medicine','','Comparing risks','In two comparable groups, an outcome occurs in 10 of 100 versus 5 of 100. What are the absolute and relative reductions?','The absolute reduction is 5 percentage points and the relative reduction is 50%. Study design and uncertainty matter when interpreting causation.'],
['Primary Healthcare|Health Economics|Health Systems and Policy|Preventive Medicine','Clinical Medicine','','Evaluating a screening programme','Why look beyond test accuracy when planning screening?','Benefit also depends on access to confirmation and effective care. False positives, opportunity costs and unequal access can change the balance.'],
['Disaster Medicine|Public Health|Healthcare Quality Improvement','Clinical Medicine','','Learning from a disaster drill','Which observation helps distinguish a staffing problem from a communication failure?','Trace one simulated referral from request to receipt. Record the handoff, timing, available staff and acknowledgement to locate the delay.'],
['One Health|Environmental Health|Infectious Diseases','Microbiology','','Investigating shared exposures','Why compare human, animal and environmental histories in a cluster of illness?','Patterns across these sources can reveal a common exposure or transmission route that human case counts alone cannot identify.'],
['Forensic Medicine|Medical Jurisprudence|Medical Ethics|Professionalism','Clinical Medicine','','Documenting an observation','How should an account distinguish an observed injury from a reported event?','Record the finding objectively, attribute the history to its source and identify uncertainty. Applicable reporting and consent requirements depend on jurisdiction.'],
['Medical Informatics|Digital Health and AI in Medicine|Patient Safety','Clinical Medicine','','Evaluating a diagnostic algorithm','Why can performance change when a model moves to a new hospital?','Case mix, measurement methods and missing data can differ. Evaluate discrimination, calibration and subgroup performance in the intended population.'],
['OSCE Preparation|Internship Competencies|History Taking|Clinical Reasoning','Clinical Medicine','','A concise clinical handover','What makes a pending test actionable at handover?','State why it was ordered, who will review it, when it is expected and how the team should escalate a concerning result.'],
['Cell Biology|Molecular Biology|Medical Genetics','Biochemistry','','From gene to protein','Can changing one base leave the peptide unchanged?','Yes. Multiple codons can specify the same amino acid. Follow a coding-strand example in the protein synthesis activity.']
];
notes.forEach(([areas,field,system,title,q,a],i)=>add(title,areas,field,system?[system]:[],()=>[title==='Comparing risks'?riskModel():observationModel(i),...recall(q,a)]));
const byId=id=>document.getElementById(id);
function launch(section,controls=[]){
 const panel=byId(section);panel.open=true;panel.scrollIntoView({block:'start'});const frame=panel.querySelector('iframe');
 function set(){for(const [id,value] of controls){const select=frame.contentDocument.getElementById(id);select.value=value;select.dispatchEvent(new Event('change'))}}
 if(controls.length){if(frame.contentDocument?.getElementById(controls[0][0]))set();else frame.addEventListener('load',set,{once:true})}
}
function action(text,callback){const btn=make('button',text);btn.type='button';btn.onclick=callback;return [btn]}
const physSystems=[[],[systems[8],systems[9]],[systems[2],systems[3]],[systems[4]],[systems[0]],[systems[1]],[systems[5]],[systems[6]],[systems[7]],[systems[2]],[systems[11]],[systems[0],systems[10]]];
const sourceFrame=byId('physiology').querySelector('iframe');
const data=JSON.parse(new DOMParser().parseFromString(sourceFrame.srcdoc,'text/html').getElementById('physiology-data').textContent);
let sequenceIndex=0;
Object.entries(data).forEach(([group,units],i)=>units.forEach(([title,objective,sequence,q,a])=>{
 const labels=phaseLabels[sequenceIndex++].split('|');
 add(title,'Human Physiology','Physiology',physSystems[i],()=>[make('p',objective),processModel(labels,sequence.split('|')),...recall(q,a),...action('Open step-by-step model',()=>launch('physiology',[['system',group],['process',title]]))]);
}));
for(const [title,areas,field,panel,id,value] of [
 ['Punnett square','Medical Genetics','Biochemistry','science-lab','activity','cross'],['DNA to RNA to protein','Molecular Biology|Medical Genetics','Biochemistry','science-lab','activity','translate'],['Enzyme activity','Medical Biochemistry','Biochemistry','science-lab','activity','enzyme'],['Mitosis','Cell Biology|Histology','Physiology','division','process','Mitosis'],['Meiosis','Cell Biology|Medical Genetics|Reproductive Medicine','Physiology','division','process','Meiosis']]){
 add(title,areas,field,title==='Meiosis'?[systems[7]]:[],()=>action('Open interactive activity',()=>launch(panel,[[id,value]])));
}
for(const [id,title,areas,field,organs,female] of [
 ['heart','Heart and circulation','Human Anatomy|Cardiology','Anatomy',[systems[0]]],
 ['lung','Breathing and gas exchange','Human Anatomy|Pulmonology','Physiology',[systems[1]]],
 ['kidney','Kidneys and urine flow','Human Anatomy|Nephrology','Anatomy',[systems[5]]],
 ['reproductive','Reproductive anatomy','Human Anatomy|Reproductive Medicine','Anatomy',[systems[7]]],
 ['breast','Breast anatomy','Human Anatomy|Obstetrics','Anatomy',[systems[7]],true],
 ['pregnancy','Placenta and cord','Embryology|Obstetrics','Anatomy',[systems[7]],true],
 ['biochemistry','Enzymes in digestion','Medical Biochemistry','Biochemistry',[systems[4]]],
 ['genetics','Reading an inheritance pattern','Medical Genetics','Biochemistry',[systems[1]]],
 ['biotechnology','Recombinant insulin','Molecular Biology|Medical Biochemistry','Biochemistry',[systems[6]]]
]){
 add(title,areas,field,organs,()=>action('Open guided lesson',()=>{
 if(female)byId('female').click();
 byId('nav-study').click();byId('topic').value=id;byId('topic').dispatchEvent(new Event('change'));byId('studio').scrollIntoView();
 }));
}
const browse=byId('curr-mode'),group=byId('curr-group'),filter=byId('curr-filter'),topic=byId('curr-topic');
function options(select,items){select.replaceChildren(...items.map(v=>new Option(v,v)))}
function refresh(){
 const query=byId('curr-search').value.trim().toLowerCase();
 const matches=lessons.filter(l=>(browse.value==='All topics'||(browse.value==='Organ systems'?l.organs:browse.value==='Master disciplines'?l.fields:l.areas).includes(filter.value))&&l.title.toLowerCase().includes(query));
 options(topic,matches.map(l=>l.title));topic.disabled=!matches.length;
 byId('curr-count').textContent=matches.length+' '+(matches.length===1?'topic':'topics');
 function show(){const l=matches[topic.selectedIndex];byId('curr-body').replaceChildren(...(l?[make('h3',l.title),...l.body()]:[make('p',query?'No matching topics.':'No lessons indexed here yet.')]))}topic.onchange=show;show();
}
function filters(){
 const subjects=browse.value==='Subject areas';group.parentElement.hidden=!subjects;filter.parentElement.hidden=browse.value==='All topics';
 options(filter,subjects?groups[group.value].split('|'):browse.value==='Organ systems'?systems:disciplines);refresh();
}
options(group,Object.keys(groups));browse.onchange=filters;group.onchange=filters;filter.onchange=refresh;byId('curr-search').oninput=refresh;filters();
})();
