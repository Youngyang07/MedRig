import type { Topic } from "@/lib/content-types";

export const reproductive: Topic = {
  id: "reproductive",
  subject: "anatomy",
  name: "Reproductive System",
  latin: "Systema genitale",
  color: "#b45a8f",
  tagline: "Gonads, ducts and the structures of pregnancy.",
  overview: {
    school:
      "The reproductive organs make the cells needed to create a baby, and in females provide the place a baby grows. They are controlled by hormones from the brain and the gonads themselves.",
    nursing:
      "Reproductive assessment is intimate, so consent, chaperoning and privacy are part of the clinical skill, not an add-on. Much of the system is hormonally driven, so symptoms often track the menstrual cycle, pregnancy or the menopause rather than appearing at random.",
    mbbs:
      "Hypothalamic GnRH drives pituitary FSH and LH, which act on the gonads to produce gametes and steroids, with feedback that is negative for most of the cycle and briefly positive before ovulation. Lymphatic drainage splits at the embryological origin: gonads drain to para-aortic nodes, external genitalia to inguinal nodes.",
  },
  entries: [
    {
      id: "uterus",
      organs: { female: ["uterus"] },
      name: "Uterus",
      latin: "Uterus",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Thick-walled muscular organ; fundus, body and cervix.",
      description: {
        school:
          "A hollow, muscular organ about the size and shape of a small upside-down pear, sitting in the pelvis. Its lining builds up and sheds each month, and it stretches enormously during pregnancy.",
        nursing:
          "Fundus, body and cervix, typically anteverted and anteflexed over the bladder. Three layers: endometrium (shed cyclically), myometrium (smooth muscle) and perimetrium. After delivery, a well-contracted uterus feels firm and central — a boggy, high uterus suggests atony and haemorrhage.",
        mbbs:
          "Supported by the uterosacral, transverse cervical (cardinal) and round ligaments, with the levator ani providing the real floor. Blood supply is the uterine artery from the internal iliac, which crosses above the ureter — water under the bridge — the classic site of ureteric injury at hysterectomy.",
      },
      function: {
        school: "Holds and protects a developing baby.",
        nursing:
          "Cyclical preparation of the endometrium, implantation and support of the fetus and placenta, and expulsion of the fetus by coordinated myometrial contraction in labour.",
        mbbs:
          "Oestrogen drives endometrial proliferation, progesterone its secretory transformation; withdrawal of progesterone causes menstruation. Oxytocin receptor density rises sharply at term, underlying labour and postpartum haemostasis by muscular compression of spiral arteries.",
      },
      clinical: {
        school: "",
        nursing:
          "Postpartum haemorrhage is most often uterine atony: rub up a contraction, empty the bladder and give uterotonics while calling for help. Any postmenopausal bleeding needs investigation for endometrial cancer.",
        mbbs:
          "The four Ts of postpartum haemorrhage: Tone, Trauma, Tissue, Thrombin — tone is commonest. Fibroids are oestrogen-dependent and regress after the menopause. Asherman syndrome follows endometrial trauma and presents with amenorrhoea and infertility.",
      },
      mnemonic: "Ureter passes under the uterine artery: water under the bridge.",
    },
    {
      id: "cervix",
      organs: { female: ["cervix"] },
      name: "Cervix",
      latin: "Cervix uteri",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Lower uterine neck opening into the vagina; the screened zone.",
      description: {
        school:
          "The narrow lower end of the uterus that opens into the vagina. It stays tightly closed during pregnancy and opens during labour.",
        nursing:
          "Has an internal os opening to the uterine cavity and an external os opening to the vagina. The transformation zone, where the glandular canal lining meets the squamous vaginal lining, is where cervical screening samples are taken and where almost all cervical cancers arise.",
        mbbs:
          "Endocervical columnar epithelium meets ectocervical stratified squamous epithelium at the squamocolumnar junction, which migrates with hormonal status; the intervening transformation zone undergoes metaplasia and is the site of HPV-driven dysplasia.",
      },
      function: {
        school: "Keeps the uterus closed, then opens to let a baby out.",
        nursing:
          "Mucus plug formation as a barrier to infection, cyclical change in mucus to permit sperm transit around ovulation, and effacement and dilatation in labour.",
        mbbs:
          "Progesterone maintains a viscous plug and cervical competence; prostaglandin-mediated collagen remodelling produces ripening before labour.",
      },
      clinical: {
        school: "",
        nursing:
          "Cervical screening detects pre-cancerous change years before symptoms; HPV vaccination prevents the infection that causes most of it. Post-coital or intermenstrual bleeding warrants examination of the cervix.",
        mbbs:
          "Persistent high-risk HPV, chiefly types 16 and 18, drives CIN through E6 and E7 inactivation of p53 and Rb. Cervical excision procedures increase the risk of preterm birth. Cervical motion tenderness suggests pelvic inflammatory disease.",
      },
    },
    {
      id: "uterine-tubes",
      organs: { female: ["left-uterine-tube", "right-uterine-tube"] },
      name: "Uterine Tubes",
      latin: "Tubae uterinae",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Infundibulum, ampulla, isthmus; site of fertilisation.",
      description: {
        school:
          "Two tubes running from near each ovary to the uterus. The egg is collected by finger-like ends and carried along, and fertilisation usually happens inside the tube.",
        nursing:
          "Four parts from the ovary inward: fimbriated infundibulum, ampulla, isthmus and intramural segment. They are not directly attached to the ovary, so the egg crosses a small peritoneal gap — one reason pelvic infection can spread to the peritoneum.",
        mbbs:
          "Ciliated and secretory epithelium within smooth muscle; ciliary beat and peristalsis move the oocyte. Fertilisation normally occurs in the ampulla, and the conceptus reaches the uterus around day 5 as a blastocyst.",
      },
      function: {
        school: "Carry the egg from the ovary to the uterus.",
        nursing: "Oocyte capture, transport of sperm and oocyte, the site of fertilisation, and nourishment of the early embryo.",
        mbbs:
          "Provides the environment for capacitated sperm to meet the oocyte and for the first cleavage divisions before implantation.",
      },
      clinical: {
        school: "",
        nursing:
          "A woman of reproductive age with abdominal pain and amenorrhoea has an ectopic pregnancy until proven otherwise — do a pregnancy test early. Shoulder-tip pain and collapse suggest rupture.",
        mbbs:
          "The ampulla is the commonest ectopic site; prior pelvic inflammatory disease, tubal surgery and smoking raise risk. Tubal scarring after chlamydial infection is a leading cause of infertility, and perihepatic adhesions give Fitz-Hugh-Curtis syndrome.",
      },
    },
    {
      id: "ovaries",
      organs: { female: ["left-ovary", "right-ovary"] },
      name: "Ovaries",
      latin: "Ovaria",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Paired gonads producing oocytes, oestrogen and progesterone.",
      description: {
        school:
          "Two almond-sized organs in the pelvis that store eggs and release one about once a month. They also make the main female hormones.",
        nursing:
          "Suspended by the suspensory ligament, which carries the ovarian vessels, and the ovarian ligament to the uterus. A girl is born with her lifetime supply of oocytes; the number and quality fall with age, which is the basis of declining fertility.",
        mbbs:
          "Cortex contains follicles at all stages, medulla the vasculature. Ovarian arteries arise from the abdominal aorta and venous drainage is asymmetrical: right to the IVC, left to the left renal vein. Lymphatics follow the arteries to para-aortic nodes, not inguinal.",
      },
      function: {
        school: "Store and release eggs, and make hormones.",
        nursing:
          "Oogenesis and ovulation, oestrogen production by the developing follicle, and progesterone production by the corpus luteum after ovulation.",
        mbbs:
          "FSH drives follicular recruitment; rising oestradiol switches feedback to positive, triggering the LH surge and ovulation. The corpus luteum secretes progesterone and regresses after about 14 days unless rescued by hCG.",
      },
      clinical: {
        school: "",
        nursing:
          "Sudden severe unilateral pelvic pain with vomiting suggests ovarian torsion, a surgical emergency that threatens the ovary's blood supply. Ovarian cancer presents vaguely — bloating, early satiety, urinary frequency — so persistent symptoms deserve investigation.",
        mbbs:
          "Polycystic ovary syndrome is diagnosed on two of three Rotterdam criteria: oligo-ovulation, hyperandrogenism, polycystic morphology. Because ovarian lymph drains to para-aortic nodes, ovarian malignancy spreads transcoelomically and to para-aortic rather than inguinal nodes.",
      },
    },
    {
      id: "vagina",
      organs: { female: ["vagina"] },
      name: "Vagina",
      latin: "Vagina",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Fibromuscular canal from cervix to vestibule; acidic, self-cleaning.",
      description: {
        school:
          "A muscular passage leading from the cervix to the outside of the body. It stretches during childbirth and returns to its usual size afterwards.",
        nursing:
          "Non-keratinised stratified squamous epithelium, normally colonised by lactobacilli producing lactic acid and a pH below 4.5. Douching disturbs this and predisposes to bacterial vaginosis; the vagina is self-cleaning.",
        mbbs:
          "Related anteriorly to the bladder and urethra and posteriorly to the rectum, with the rectouterine pouch of Douglas superiorly — the lowest point of the peritoneal cavity in the erect woman, where fluid and infection collect.",
      },
      function: {
        school: "The passage for menstrual blood and for a baby during birth.",
        nursing:
          "Birth canal, outflow for menstruation, organ of intercourse, and a defended microbial environment.",
        mbbs:
          "Oestrogen maintains epithelial thickness and glycogen content, which lactobacilli ferment to lactic acid; oestrogen deficiency after the menopause causes atrophy and raises pH.",
      },
      clinical: {
        school: "",
        nursing:
          "A fishy-smelling thin grey discharge suggests bacterial vaginosis; thick white discharge with itch suggests candidiasis. Postmenopausal atrophic change causes dryness, dyspareunia and urinary symptoms and responds to topical oestrogen.",
        mbbs:
          "Fluid in the pouch of Douglas can be sampled through the posterior fornix. Obstructed labour risks vesicovaginal fistula. Prolapse reflects failure of levator ani and the cardinal and uterosacral ligaments rather than of the vaginal wall itself.",
      },
    },
    {
      id: "testes",
      organs: { male: ["left-testis", "right-testis"] },
      name: "Testes",
      latin: "Testes",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Scrotal gonads producing sperm and testosterone.",
      description: {
        school:
          "Two oval glands in the scrotum that make sperm and the hormone testosterone. They sit outside the body because sperm need a slightly cooler temperature.",
        nursing:
          "Seminiferous tubules produce sperm; interstitial Leydig cells produce testosterone. The scrotum holds them about 2 to 3 °C below core temperature, aided by the cremaster and dartos muscles and the pampiniform venous plexus.",
        mbbs:
          "Covered by tunica vaginalis, a remnant of the processus vaginalis. Arterial supply is the testicular artery from the abdominal aorta; the right testicular vein drains to the IVC and the left to the left renal vein. Lymph drains to para-aortic nodes, reflecting the embryological origin.",
      },
      function: {
        school: "Make sperm and testosterone.",
        nursing:
          "Spermatogenesis in the seminiferous tubules, supported by Sertoli cells, and androgen production by Leydig cells under LH stimulation.",
        mbbs:
          "FSH acts on Sertoli cells to support spermatogenesis and inhibin feedback; LH acts on Leydig cells to produce testosterone, which is needed locally at high concentration. The blood-testis barrier isolates developing germ cells immunologically.",
      },
      clinical: {
        school: "",
        nursing:
          "Acute severe testicular pain with a high-riding testis and absent cremasteric reflex is torsion — a surgical emergency with a window of about six hours. Never attribute acute scrotal pain in an adolescent to epididymitis without excluding torsion.",
        mbbs:
          "Left varicocele is commoner because the left testicular vein drains at a right angle into the left renal vein; new-onset left varicocele in an older man raises suspicion of renal cell carcinoma. Testicular tumours spread to para-aortic, not inguinal, nodes. Undescended testis raises malignancy risk even after orchidopexy.",
      },
      mnemonic: "Scrotum drains to inguinal nodes, testis to para-aortic — the skin and the gland differ.",
    },
    {
      id: "epididymis",
      organs: { male: ["left-epididymis", "right-epididymis"] },
      name: "Epididymis",
      latin: "Epididymis",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Coiled duct on the posterior testis; sperm maturation and storage.",
      description: {
        school:
          "A tightly coiled tube lying along the back of each testis. Sperm are stored here and finish maturing before they can swim.",
        nursing:
          "Head, body and tail, continuous with the ductus deferens. Sperm leaving the testis cannot yet swim or fertilise; they acquire motility during transit, which takes roughly two weeks.",
        mbbs:
          "Pseudostratified columnar epithelium with stereocilia absorbing luminal fluid and secreting factors for maturation. Uncoiled it measures several metres.",
      },
      function: {
        school: "Stores sperm while they finish developing.",
        nursing: "Maturation, concentration and storage of sperm until ejaculation.",
        mbbs:
          "Confers progressive motility and the capacity for capacitation; the tail acts as the principal reservoir.",
      },
      clinical: {
        school: "",
        nursing:
          "Epididymitis causes gradual-onset pain and swelling with fever, often relieved by elevating the testis — unlike torsion, which is sudden and not relieved. Suspect sexually transmitted organisms in younger men and urinary organisms in older men.",
        mbbs:
          "Prehn's sign is suggestive but never sufficient to exclude torsion; imaging or exploration decides. Epididymal cysts and spermatoceles transilluminate and lie separate from the testis on examination.",
      },
    },
    {
      id: "ductus-deferens",
      organs: { male: ["left-ductus-deferens", "right-ductus-deferens"] },
      name: "Ductus Deferens",
      latin: "Ductus deferens",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Thick muscular tube carrying sperm from epididymis to ejaculatory duct.",
      description: {
        school:
          "A firm tube that carries sperm from the testis up into the body, where it joins the tube that leads out through the penis.",
        nursing:
          "Palpable as a firm cord within the spermatic cord. Runs through the inguinal canal, crosses the pelvic side wall and passes over the ureter to join the seminal vesicle duct and form the ejaculatory duct. This is the structure divided at vasectomy.",
        mbbs:
          "Exceptionally thick smooth muscle gives it its cord-like feel. It crosses superior to the ureter — again water under the bridge — before dilating as the ampulla behind the bladder.",
      },
      function: {
        school: "Carries sperm from the testis towards the urethra.",
        nursing: "Rapid propulsion of sperm by peristaltic muscular contraction at ejaculation.",
        mbbs:
          "Sympathetic contraction via hypogastric nerves delivers sperm to the prostatic urethra during emission.",
      },
      clinical: {
        school: "",
        nursing:
          "Vasectomy is not immediately effective: sperm persist distally, so contraception must continue until a post-procedure semen analysis is clear.",
        mbbs:
          "Congenital bilateral absence of the vas is strongly associated with CFTR mutations and causes obstructive azoospermia, so cystic fibrosis genetics should be considered in these men and their partners.",
      },
    },
    {
      id: "seminal-vesicles",
      organs: { male: ["left-seminal-vesicle", "right-seminal-vesicle"] },
      name: "Seminal Vesicles",
      latin: "Glandulae vesiculosae",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Paired glands behind the bladder; most of the seminal fluid volume.",
      description: {
        school:
          "Two small glands behind the bladder that add a sugary fluid to semen, giving sperm the energy they need to swim.",
        nursing:
          "Lie between the bladder and rectum, above the prostate. They contribute roughly 70% of ejaculate volume — an alkaline, fructose-rich fluid. They do not store sperm, despite the name.",
        mbbs:
          "Each duct joins the ampulla of the ductus deferens to form the ejaculatory duct, which pierces the prostate and opens on the seminal colliculus.",
      },
      function: {
        school: "Make fluid that feeds and carries sperm.",
        nursing:
          "Fructose for sperm energy, alkalinity to buffer vaginal acidity, and prostaglandins affecting cervical mucus and uterine contraction.",
        mbbs:
          "Semenogelin from the vesicles causes coagulation of the ejaculate, later liquefied by prostatic PSA.",
      },
      clinical: {
        school: "",
        nursing: "Haematospermia is usually benign and self-limiting, but persistent cases in older men need urological review.",
        mbbs:
          "Absent fructose in the ejaculate suggests ejaculatory duct obstruction or absent vesicles. Seminal vesicle invasion upstages prostate cancer to T3b and alters management.",
      },
    },
    {
      id: "prostate",
      organs: { male: ["prostate"] },
      name: "Prostate",
      latin: "Prostata",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Walnut-sized gland around the urethra below the bladder.",
      description: {
        school:
          "A gland about the size of a walnut sitting just below the bladder, wrapped around the tube that carries urine out. It adds fluid to semen.",
        nursing:
          "Surrounds the prostatic urethra at the bladder neck and is palpable through the anterior rectal wall. Enlargement obstructs flow, producing hesitancy, poor stream, terminal dribbling and nocturia.",
        mbbs:
          "Zonal anatomy matters: benign hyperplasia arises in the transition zone around the urethra, whereas around 70% of carcinomas arise in the peripheral zone — which is why cancer is felt on rectal examination but often causes no early obstruction.",
      },
      function: {
        school: "Adds fluid to semen.",
        nursing:
          "Produces a thin alkaline secretion containing PSA, zinc and citrate, forming part of the ejaculate.",
        mbbs:
          "PSA liquefies the coagulated ejaculate. Growth is androgen-dependent via dihydrotestosterone, produced by 5-alpha-reductase — the target of finasteride.",
      },
      clinical: {
        school: "",
        nursing:
          "Acute urinary retention is painful and needs catheterisation; chronic retention may be painless with overflow incontinence. PSA rises with infection, instrumentation and recent ejaculation as well as with cancer.",
        mbbs:
          "A hard, irregular, nodular gland with loss of the median sulcus suggests carcinoma. Prostate cancer characteristically metastasises to the axial skeleton via the valveless vertebral venous plexus of Batson, producing osteosclerotic lesions.",
      },
      mnemonic: "Transition zone obstructs, peripheral zone kills.",
    },
    {
      id: "penis",
      organs: { male: ["penis"] },
      name: "Penis",
      latin: "Penis",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Two corpora cavernosa and one corpus spongiosum carrying the urethra.",
      description: {
        school:
          "The organ through which urine and semen leave the body. It contains spongy tissue that fills with blood to produce an erection.",
        nursing:
          "Three erectile columns: paired corpora cavernosa and the midline corpus spongiosum, which surrounds the urethra and expands distally as the glans. Retracted foreskin must always be replaced after catheterisation to avoid paraphimosis.",
        mbbs:
          "Erectile tissue is supplied by the deep and dorsal arteries of the penis from the internal pudendal artery. Buck's fascia determines the pattern of spread in urethral rupture and penile fracture.",
      },
      function: {
        school: "Passes urine and semen out of the body.",
        nursing: "Urinary outflow and delivery of semen; erection and ejaculation are separately controlled.",
        mbbs:
          "Parasympathetic nitric oxide causes cavernosal smooth muscle relaxation and erection; sympathetic activity drives emission and somatic pudendal activity drives ejaculation — point and shoot: Parasympathetic erection, Sympathetic ejaculation.",
      },
      clinical: {
        school: "",
        nursing:
          "Paraphimosis, where a retracted foreskin cannot be replaced, is an emergency causing progressive glans swelling and ischaemia. Priapism lasting over four hours likewise requires urgent urology.",
        mbbs:
          "PDE5 inhibitors potentiate the NO-cGMP pathway and are contraindicated with nitrates because of profound hypotension. Ischaemic priapism is a compartment syndrome of the corpora and risks permanent fibrosis.",
      },
      mnemonic: "Point and Shoot: Parasympathetic erection, Sympathetic ejaculation.",
    },
    {
      id: "placenta",
      organs: { female: ["placenta"] },
      name: "Placenta",
      latin: "Placenta",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Fetomaternal organ of exchange, and an endocrine gland in its own right.",
      description: {
        school:
          "The organ that grows in the uterus during pregnancy. It takes oxygen and food from the mother's blood and passes them to the baby, and carries waste back the other way.",
        nursing:
          "By term it is a disc roughly 20 cm across weighing about 500 g. Maternal and fetal blood come close but do not mix. After delivery it must be examined for completeness: retained tissue causes haemorrhage and infection.",
        mbbs:
          "Fetal chorionic villi bathed in maternal blood within the intervillous space. Trophoblastic remodelling of spiral arteries converts them into low-resistance vessels; failure of this underlies pre-eclampsia and fetal growth restriction.",
      },
      function: {
        school: "Feeds the baby and passes away its waste.",
        nursing:
          "Gas, nutrient and waste exchange, passive immunity by IgG transfer, and production of hCG, progesterone, oestrogen and human placental lactogen.",
        mbbs:
          "Exchange plus endocrine function: hCG maintains the corpus luteum until luteoplacental shift around weeks 8 to 10, after which the placenta sustains the pregnancy itself.",
      },
      clinical: {
        school: "",
        nursing:
          "Painless bright red bleeding in later pregnancy suggests placenta praevia — do not perform a vaginal examination until praevia is excluded. Painful bleeding with a tense, tender uterus suggests abruption, and revealed loss may greatly understate true loss.",
        mbbs:
          "Placenta accreta spectrum follows previous caesarean section and risks massive haemorrhage. Only IgG crosses in quantity, which is why anti-D prophylaxis prevents haemolytic disease, and why maternal IgG gives transient neonatal protection.",
      },
    },
    {
      id: "umbilical-cord",
      organs: { female: ["umbilical-cord"] },
      name: "Umbilical Cord",
      latin: "Funiculus umbilicalis",
      subject: "anatomy",
      topic: "reproductive",
      summary: "Two arteries and one vein in Wharton's jelly, linking fetus to placenta.",
      description: {
        school:
          "The cord joining the baby to the placenta. It carries blood between them, and after birth it is clamped and cut, leaving the navel.",
        nursing:
          "Normally contains three vessels — two arteries and one vein — in protective Wharton's jelly. Note the vessel count at delivery; a two-vessel cord is associated with other anomalies. Keep the stump clean and dry, and treat redness spreading onto the abdominal wall as serious.",
        mbbs:
          "The umbilical vein carries oxygenated blood to the fetus and the arteries carry deoxygenated blood away — the reverse of the usual convention. The vein becomes the ligamentum teres and the ductus venosus the ligamentum venosum.",
      },
      function: {
        school: "Carries blood between the baby and the placenta.",
        nursing: "Delivers oxygen and nutrients to the fetus and returns deoxygenated blood and waste to the placenta.",
        mbbs:
          "Wharton's jelly resists compression and kinking; cord blood gases at delivery give an objective measure of intrapartum hypoxia.",
      },
      clinical: {
        school: "",
        nursing:
          "Cord prolapse is an emergency: relieve pressure on the cord, position the mother head-down or knee-chest, and summon immediate obstetric help. Omphalitis in a neonate can progress rapidly to sepsis.",
        mbbs:
          "A single umbilical artery prompts a search for renal and cardiac anomalies. Delayed cord clamping improves neonatal iron stores. The umbilicus is a watershed of arterial supply, venous and lymphatic drainage, and a portosystemic anastomosis — hence caput medusae in portal hypertension.",
      },
    },
  ],
};
