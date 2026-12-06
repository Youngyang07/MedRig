export const GENETICS_LABS = [
  {id:"dna-structure",topic:"molecular-genetics",name:"DNA Structure",description:"Build a complementary DNA strand."},
  {id:"dna-replication",topic:"molecular-genetics",name:"DNA Replication",description:"Follow semi-conservative replication step by step."},
  {id:"gene-expression",topic:"molecular-genetics",name:"Transcription & Translation",description:"Convert a DNA template into RNA and a peptide."},
  {id:"punnett-square",topic:"inheritance",name:"Mendelian Inheritance",description:"Change parental genotypes and calculate offspring probabilities."},
  {id:"mutation-types",topic:"mutation",name:"Mutation Simulator",description:"Compare synonymous, missense, nonsense and frameshift examples."},
  {id:"trisomy-21",topic:"mutation",name:"Chromosome Segregation & Trisomy 21",description:"Compare normal meiosis and chromosome 21 nondisjunction."},
] as const;
export type GeneticsLabId = typeof GENETICS_LABS[number]["id"];

export function cleanDNA(sequence:string):string {
  return sequence.toUpperCase().replace(/[^ATCG]/g,"").slice(0,36);
}
export function complement(sequence:string,rna=false):string {
  const pairs:Record<string,string> = {A:rna?"U":"T",T:"A",C:"G",G:"C"};
  return cleanDNA(sequence).split("").map(base=>pairs[base]).join("");
}
const bases="UCAG";
const code="FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
export function translate(rna:string):string[] {
  const output:string[]=[];
  for(let i=0;i+2<rna.length;i+=3){
    const a=bases.indexOf(rna[i]),b=bases.indexOf(rna[i+1]),c=bases.indexOf(rna[i+2]);
    if(a<0||b<0||c<0) break;
    const amino=code[a*16+b*4+c];
    output.push(amino);
    if(amino==="*") break;
  }
  return output;
}
export function cross(first:string,second:string):string[]{
  return first.split("").flatMap(a=>second.split("").map(b=>[a,b].sort().join("")));
}
export function chromosomeGametes(mode:"normal"|"I"|"II"):number[]{
  return mode==="I"?[2,2,0,0]:mode==="II"?[2,0,1,1]:[1,1,1,1];
}
export const MUTATIONS = [
 {name:"Original",sequence:"ATGGAGTTTTAA",detail:"Reference coding DNA."},
 {name:"Synonymous",sequence:"ATGGAATTTTAA",detail:"GAG changes to GAA; both encode glutamate."},
 {name:"Missense",sequence:"ATGGTGTTTTAA",detail:"GAG changes to GTG; glutamate becomes valine."},
 {name:"Nonsense",sequence:"ATGTAGTTTTAA",detail:"TAG creates a premature stop codon."},
 {name:"Frameshift",sequence:"ATGAGTTTTAA",detail:"One base is deleted; downstream codons are regrouped."},
] as const;
