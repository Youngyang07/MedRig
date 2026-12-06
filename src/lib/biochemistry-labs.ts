export const BIOCHEMISTRY_LABS = [
{id:"glycolysis",topic:"carbohydrate-metabolism",name:"Glycolysis",description:"Track ATP investment, glucose cleavage and pyruvate production."},
{id:"tca-cycle",topic:"carbohydrate-metabolism",name:"Krebs Cycle",description:"Follow carbon oxidation and electron carrier production."},
{id:"oxidative-phosphorylation",topic:"carbohydrate-metabolism",name:"Oxidative Phosphorylation",description:"Explore electron carriers and estimated ATP yield."},
{id:"enzyme-kinetics",topic:"enzymes",name:"Enzyme Kinetics",description:"Adjust substrate, Km and Vmax to explore reaction velocity."},
{id:"enzyme-inhibition",topic:"enzymes",name:"Enzyme Inhibition",description:"Compare competitive and pure noncompetitive inhibition."},
{id:"protein-structure",topic:"proteins",name:"Protein Folding",description:"Explore the four levels of protein structure."},
{id:"haemoglobin",topic:"proteins",name:"Haemoglobin Oxygen Dissociation",description:"Adjust oxygen pressure and P50 to explore saturation."},
{id:"b12-folate",topic:"vitamins",name:"Vitamin B12 & Folate",description:"Compare the consequences of cofactor deficiencies."},
{id:"vitamin-d",topic:"vitamins",name:"Vitamin D Metabolism",description:"Trace activation from skin or diet through liver and kidney."}
] as const;
export type BioLabId=typeof BIOCHEMISTRY_LABS[number]["id"];
export function velocity(s:number,km:number,vmax:number,mode="none",ratio=0){
 const alpha=1+ratio;
 return vmax*s/((mode==="competitive"?km*alpha:km)+s)/(mode==="noncompetitive"?alpha:1);
}
export function saturation(po2:number,p50:number){return 100*po2**2.7/(p50**2.7+po2**2.7);}
export function atpEstimate(nadh:number,fadh:number,coupling:number){return (2.5*nadh+1.5*fadh)*coupling;}
export const GLYCOLYSIS=[
{label:"Glucose",detail:"One six-carbon glucose enters the cytosol.",atp:0,nadh:0,pyruvate:0},
{label:"Investment",detail:"Hexokinase and phosphofructokinase consume two ATP.",atp:-2,nadh:0,pyruvate:0},
{label:"Cleavage",detail:"Fructose-1,6-bisphosphate yields two three-carbon intermediates.",atp:-2,nadh:0,pyruvate:0},
{label:"Oxidation & payoff",detail:"Two NADH and four ATP are produced; two pyruvate emerge.",atp:2,nadh:2,pyruvate:2}
] as const;
export const TCA=[
{label:"Citrate",detail:"Acetyl-CoA combines with oxaloacetate.",nadh:0,fadh:0,gtp:0,co2:0},
{label:"Isocitrate → α-ketoglutarate",detail:"Oxidative decarboxylation.",nadh:1,fadh:0,gtp:0,co2:1},
{label:"Succinyl-CoA",detail:"A second oxidative decarboxylation.",nadh:2,fadh:0,gtp:0,co2:2},
{label:"Succinate",detail:"Substrate-level phosphorylation.",nadh:2,fadh:0,gtp:1,co2:2},
{label:"Fumarate → malate",detail:"Succinate dehydrogenase transfers electrons to FAD.",nadh:2,fadh:1,gtp:1,co2:2},
{label:"Oxaloacetate",detail:"Malate oxidation regenerates oxaloacetate.",nadh:3,fadh:1,gtp:1,co2:2}
] as const;
