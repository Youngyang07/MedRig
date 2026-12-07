import type {Subject,SubjectId,TopicId} from "@/lib/content-types";
export interface StudyYear {year:number;title:string;topics:TopicId[];related:{name:string;href:string}[]}
export const COURSE_YEARS:Record<SubjectId,StudyYear[]>={
  "mbbs": [
    {
      "year": 1,
      "title": "Medical science foundations",
      "topics": [
        "medical-foundations",
        "mbbs-y1-m1",
        "mbbs-y1-m2",
        "mbbs-y1-m4",
        "mbbs-y1-m5",
        "mbbs-y1-m6"
      ],
      "related": [
        {
          "name": "Anatomy & physiology",
          "href": "/subjects/anatomy"
        },
        {
          "name": "Biochemistry",
          "href": "/subjects/biochemistry"
        },
        {
          "name": "Molecular genetics",
          "href": "/subjects/genetics"
        }
      ]
    },
    {
      "year": 2,
      "title": "Disease mechanisms and pharmacology",
      "topics": [
        "clinical-pathology",
        "pharmacology-basics",
        "mbbs-y2-m2",
        "mbbs-y2-m3",
        "mbbs-y2-m5",
        "mbbs-y2-m6"
      ],
      "related": [
        {
          "name": "Microbiology",
          "href": "/subjects/microbiology"
        },
        {
          "name": "Pharmacology",
          "href": "/subjects/pharmacology"
        }
      ]
    },
    {
      "year": 3,
      "title": "Clinical methods and examination",
      "topics": [
        "clinical-foundations",
        "mbbs-y3-m2",
        "mbbs-y3-m3",
        "mbbs-y3-m4",
        "mbbs-y3-m5",
        "mbbs-y3-m6"
      ],
      "related": [
        {
          "name": "Clinical cases",
          "href": "/cases"
        },
        {
          "name": "Physiology",
          "href": "/physiology"
        }
      ]
    },
    {
      "year": 4,
      "title": "Clinical medicine and integrated mechanisms",
      "topics": [
        "clinical-medicine",
        "mbbs-y4-m2",
        "mbbs-y4-m3",
        "mbbs-y4-m4",
        "mbbs-y4-m5",
        "mbbs-y4-m6"
      ],
      "related": [
        {
          "name": "Histology and pathology",
          "href": "/histology"
        },
        {
          "name": "Clinical cases",
          "href": "/cases"
        }
      ]
    },
    {
      "year": 5,
      "title": "Population health and evidence-based medicine",
      "topics": [
        "population-health",
        "mbbs-y5-m2",
        "mbbs-y5-m3",
        "mbbs-y5-m4",
        "mbbs-y5-m5",
        "mbbs-y5-m6"
      ],
      "related": [
        {
          "name": "Scientific data labs",
          "href": "/simulations"
        },
        {
          "name": "Clinical cases",
          "href": "/cases"
        }
      ]
    },
    {
      "year": 6,
      "title": "Clinical integration and professional practice",
      "topics": [
        "clinical-transition",
        "mbbs-y6-m2",
        "mbbs-y6-m3",
        "mbbs-y6-m4",
        "mbbs-y6-m5",
        "mbbs-y6-m6"
      ],
      "related": [
        {
          "name": "Clinical cases",
          "href": "/cases"
        },
        {
          "name": "Review clinical foundations",
          "href": "/subjects/mbbs#topic-clinical-foundations"
        },
        {
          "name": "Assessments",
          "href": "/quiz"
        }
      ]
    }
  ],
  "nursing": [
    {
      "year": 1,
      "title": "Fundamentals and patient assessment",
      "topics": [
        "fundamentals-of-care"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Adult health and medication safety",
      "topics": [
        "nursing-adult-health",
        "medication-administration"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Maternal and newborn health",
      "topics": [
        "nursing-maternal-child"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Community health and professional communication",
      "topics": [
        "nursing-community"
      ],
      "related": []
    }
  ],
  "anatomy": [
    {
      "year": 1,
      "title": "Foundations and movement",
      "topics": [
        "skeletal",
        "muscular",
        "integumentary"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Circulation, respiration and visceral systems",
      "topics": [
        "cardiovascular",
        "respiratory",
        "digestive",
        "urinary"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Neural, endocrine and reproductive regulation",
      "topics": [
        "nervous",
        "sense-organs",
        "endocrine",
        "reproductive",
        "lymphatic"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Integrated physiology and application",
      "topics": [
        "integrated-physiology"
      ],
      "related": [
        {
          "name": "Physiology simulations",
          "href": "/physiology"
        },
        {
          "name": "Histology",
          "href": "/histology"
        }
      ]
    }
  ],
  "biochemistry": [
    {
      "year": 1,
      "title": "Biomolecules, enzymes and cofactors",
      "topics": [
        "proteins",
        "enzymes",
        "vitamins"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Energy metabolism",
      "topics": [
        "carbohydrate-metabolism",
        "lipid-metabolism"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Nitrogen and nucleotide metabolism",
      "topics": [
        "nitrogen-metabolism",
        "nucleotide-metabolism"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Clinical and integrated biochemistry",
      "topics": [
        "clinical-biochemistry"
      ],
      "related": []
    }
  ],
  "genetics": [
    {
      "year": 1,
      "title": "Molecular genetics",
      "topics": [
        "molecular-genetics"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Inheritance and chromosomal variation",
      "topics": [
        "inheritance",
        "mutation"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Population genetics",
      "topics": [
        "population-genetics"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Genomics and evidence interpretation",
      "topics": [
        "genomics-interpretation"
      ],
      "related": []
    }
  ],
  "biotechnology": [
    {
      "year": 1,
      "title": "Core molecular methods and bioinstrumentation",
      "topics": [
        "core-techniques",
        "bioinstrumentation"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Molecular mechanisms and genetic engineering",
      "topics": [
        "genetic-engineering",
        "biotech-molecular-mechanisms"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Biotechnology applications and drug discovery",
      "topics": [
        "applications",
        "bioprocess-quality",
        "drug-discovery"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Bioinformatics and translational drug development",
      "topics": [
        "bioinformatics",
        "translational-drug-development"
      ],
      "related": []
    }
  ],
  "microbiology": [
    {
      "year": 1,
      "title": "Bacteriology and microbial structure",
      "topics": [
        "bacteriology"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Virology, mycology and parasitology",
      "topics": [
        "virology",
        "mycology",
        "parasitology"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Host response and immunity",
      "topics": [
        "microbial-immunology"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Diagnostic and clinical microbiology",
      "topics": [
        "diagnostic-microbiology",
        "clinical-microbiology"
      ],
      "related": []
    }
  ],
  "pharmacology": [
    {
      "year": 1,
      "title": "General principles, kinetics and dynamics",
      "topics": [
        "pharmacology-general",
        "pharmacology-kinetics",
        "pharmacology-dynamics"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Autonomic, cardiovascular, neural and endocrine pharmacology",
      "topics": [
        "pharmacology-autonomic",
        "pharmacology-cardiac",
        "pharmacology-neural",
        "pharmacology-endocrine"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "System pharmacology and antimicrobial principles",
      "topics": [
        "pharmacology-respiratory",
        "pharmacology-renal",
        "pharmacology-gi",
        "pharmacology-antimicrobial",
        "pharmacology-immune"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Toxicology and clinical pharmacology",
      "topics": [
        "pharmacology-toxicology",
        "pharmacology-clinical"
      ],
      "related": []
    }
  ],
  "pharmacy": [
    {
      "year": 1,
      "title": "Pharmaceutical foundations",
      "topics": [
        "pharmacy-pharmaceutics",
        "pharmacy-chemistry",
        "pharmacy-physical",
        "pharmacy-natural"
      ],
      "related": []
    },
    {
      "year": 2,
      "title": "Medicinal chemistry, analysis and biopharmaceutics",
      "topics": [
        "pharmacy-medicinal",
        "pharmacy-analysis",
        "pharmacy-microbiology",
        "pharmacy-biopharmaceutics"
      ],
      "related": []
    },
    {
      "year": 3,
      "title": "Industrial, biotechnology and hospital pharmacy",
      "topics": [
        "pharmacy-industry",
        "pharmacy-biotech",
        "pharmacy-hospital"
      ],
      "related": []
    },
    {
      "year": 4,
      "title": "Clinical and community pharmacy, ethics and safety",
      "topics": [
        "pharmacy-clinical",
        "pharmacy-community",
        "pharmacy-ethics",
        "pharmacy-safety"
      ],
      "related": []
    }
  ]
};
export const yearLabel=(year:number)=>year+(year===1?"st":year===2?"nd":year===3?"rd":"th")+" year";
export function yearOfTopic(subject:SubjectId,topic:TopicId):number{return COURSE_YEARS[subject].find(y=>y.topics.includes(topic))?.year??1}
export function topicsForYear(subject:Subject,year:number){return subject.topics.filter(t=>yearOfTopic(subject.id,t.id)===year)}
export function yearForFragment(subject:Subject,fragment:string):number{
 const year=fragment.match(/^#year-(\d+)$/);
 if(year&&COURSE_YEARS[subject.id].some(y=>y.year===Number(year[1])))return Number(year[1]);
 const topic=subject.topics.find(t=>fragment==="#topic-"+t.id||t.entries.some(e=>fragment==="#entry-"+encodeURIComponent(e.id)));
 return topic?yearOfTopic(subject.id,topic.id):1;
}
