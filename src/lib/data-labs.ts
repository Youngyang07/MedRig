import type {SubjectId,TopicId} from "@/lib/content-types";
export interface DataLab {id:string;subject:SubjectId;topic:TopicId;entry:string;name:string;description:string;objective:string;assumptions:string;formula:string;source:string;controls:{label:string;min:number;max:number;step:number;initial:number;suffix:string}[]}
export const DATA_LABS:DataLab[]=[
  {
    "id": "population-frequency",
    "subject": "genetics",
    "topic": "population-genetics",
    "entry": "hardy-weinberg",
    "name": "Population genetics data lab",
    "description": "Explore expected genotype frequencies in an idealized two-allele population.",
    "objective": "Calculate genotype frequencies and distinguish expected frequencies from individual outcomes.",
    "assumptions": "Diploid autosomal locus with two alleles under Hardy–Weinberg assumptions. Not observed population data.",
    "formula": "p² + 2pq + q² = 1; q = 1 − p.",
    "source": "Biology 2e, section 19.1, Population Evolution. 2018. Formula checked 7 Dec 2026.",
    "controls": [
      {
        "label": "Allele A frequency p",
        "min": 0,
        "max": 100,
        "step": 1,
        "initial": 80,
        "suffix": "%"
      }
    ]
  },
  {
    "id": "diagnostic-values",
    "subject": "microbiology",
    "topic": "diagnostic-microbiology",
    "entry": "diagnostic-probability",
    "name": "Diagnostic probability data lab",
    "description": "Investigate how prevalence influences expected predictive values in a fictional cohort.",
    "objective": "Calculate predictive values and distinguish sensitivity, specificity and prevalence.",
    "assumptions": "Fixed test characteristics in a hypothetical cohort of 1,000; expected counts may be fractional. No real test or patient data.",
    "formula": "PPV = TP/(TP+FP); NPV = TN/(TN+FN).",
    "source": "NCBI Bookshelf, Appendix: Test Performance Metrics, NBK98249. Formula checked 7 Dec 2026.",
    "controls": [
      {
        "label": "Prevalence",
        "min": 1,
        "max": 99,
        "step": 1,
        "initial": 10,
        "suffix": "%"
      },
      {
        "label": "Sensitivity",
        "min": 50,
        "max": 100,
        "step": 1,
        "initial": 90,
        "suffix": "%"
      },
      {
        "label": "Specificity",
        "min": 50,
        "max": 100,
        "step": 1,
        "initial": 95,
        "suffix": "%"
      }
    ]
  },
  {
    "id": "risk-comparison",
    "subject": "mbbs",
    "topic": "population-health",
    "entry": "clinical-evidence",
    "name": "Clinical evidence and risk data lab",
    "description": "Compare absolute and relative event risks in a fictional study.",
    "objective": "Calculate risk difference and risk ratio; distinguish effect sizes from proof of causality.",
    "assumptions": "Hypothetical group risks; no sample size, uncertainty interval or evidence about any real intervention.",
    "formula": "Risk reduction = reference risk − comparison risk; risk ratio = comparison/reference.",
    "source": "Cochrane Handbook, chapter 15, Interpreting results and drawing conclusions; NCBI Bookshelf NBK126170. Formulas checked 7 Dec 2026.",
    "controls": [
      {
        "label": "Reference event risk",
        "min": 1,
        "max": 100,
        "step": 1,
        "initial": 20,
        "suffix": "%"
      },
      {
        "label": "Comparison event risk",
        "min": 0,
        "max": 100,
        "step": 1,
        "initial": 10,
        "suffix": "%"
      }
    ]
  },
  {
    "id": "oxygen-capacity",
    "subject": "nursing",
    "topic": "fundamentals-of-care",
    "entry": "oxygen-assessment-concept",
    "name": "Oxygen binding capacity teaching lab",
    "description": "Compare normalized haemoglobin-bound oxygen capacity at different saturation fractions.",
    "objective": "Explain why oxygen saturation alone does not determine total oxygen content.",
    "assumptions": "Relative haemoglobin amount and occupied fraction only; dissolved oxygen, circulation and oxygen delivery are excluded. Not a clinical calculator.",
    "formula": "Relative bound oxygen = relative Hb amount × occupied fraction.",
    "source": "MedRig conceptual proportional model; established haemoglobin binding principles. Independent review pending.",
    "controls": [
      {
        "label": "Relative haemoglobin amount",
        "min": 0,
        "max": 100,
        "step": 5,
        "initial": 75,
        "suffix": "%"
      },
      {
        "label": "Fraction of sites occupied",
        "min": 0,
        "max": 100,
        "step": 5,
        "initial": 95,
        "suffix": "%"
      }
    ]
  },
  {
    "id": "signal-calibration",
    "subject": "biotechnology",
    "topic": "applications",
    "entry": "immunoassay-principles",
    "name": "Synthetic signal calibration lab",
    "description": "Explore the difference between background signal and response in a fictional linear sensor.",
    "objective": "Interpret a linear signal model and distinguish baseline from sensitivity.",
    "assumptions": "Abstract mathematical sensor, no named analyte, real assay, reagent or laboratory protocol. Linear response only.",
    "formula": "Signal = background + slope × relative input.",
    "source": "MedRig original synthetic linear model; independent review pending.",
    "controls": [
      {
        "label": "Relative input",
        "min": 0,
        "max": 100,
        "step": 5,
        "initial": 50,
        "suffix": " units"
      },
      {
        "label": "Response slope",
        "min": 1,
        "max": 5,
        "step": 1,
        "initial": 2,
        "suffix": ""
      },
      {
        "label": "Background",
        "min": 0,
        "max": 50,
        "step": 5,
        "initial": 10,
        "suffix": " units"
      }
    ]
  },
  {
    "id": "measurement-bias",
    "subject": "pharmacy",
    "topic": "pharmacy-analysis",
    "entry": "analytical-validation",
    "name": "Accuracy and precision data lab",
    "description": "Compare synthetic repeated measurements with a reference value.",
    "objective": "Distinguish measurement bias and dispersion in a hypothetical dataset.",
    "assumptions": "Five deterministic fictional observations around a reference of 100 arbitrary units. Not a validated assay or product release test.",
    "formula": "Mean = sum/n; bias = mean − reference; sample SD = √[sum((x−mean)²)/(n−1)].",
    "source": "MedRig original synthetic statistical exercise; independent review pending.",
    "controls": [
      {
        "label": "Measurement bias",
        "min": -20,
        "max": 20,
        "step": 1,
        "initial": 8,
        "suffix": " units"
      },
      {
        "label": "Measurement spread",
        "min": 0,
        "max": 10,
        "step": 1,
        "initial": 2,
        "suffix": " units"
      }
    ]
  }
];
export function dataLabForEntry(id:string){return DATA_LABS.find(l=>l.entry===id)}
export function findDataLab(id:string){return DATA_LABS.find(l=>l.id===id)}
