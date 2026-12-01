// A guided atlas lesson belongs to the same course wherever it is opened.
const MedRigCourses = {
  mbbs: {
    name: 'MBBS',
    focus: 'Human anatomy, physiology and clinical reasoning.',
    guides: {
      heart: 'Heart and circulation', lung: 'Breathing and gas exchange',
      kidney: 'Kidneys and urine flow', reproductive: 'Reproductive anatomy',
      breast: 'Breast anatomy', pregnancy: 'Placenta and cord'
    }
  },
  biochemistry: {
    name: 'Biochemistry',
    focus: 'Enzyme kinetics, digestion and acid production.',
    guides: {biochemistry: 'Enzymes in digestion'}
  },
  genetics: {
    name: 'Genetics',
    focus: 'Chromosome division, inheritance patterns and probability.',
    guides: {genetics: 'Reading an inheritance pattern'}
  },
  biotechnology: {
    name: 'Biotechnology',
    focus: 'Gene expression, protein synthesis and recombinant medicines.',
    guides: {biotechnology: 'Recombinant insulin'}
  },
  nursing: {
    name: 'Nursing',
    focus: 'Patient assessment, medication safety and clinical handover.',
    guides: {}
  }
};
