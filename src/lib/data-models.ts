export function genotype(p:number){const q=1-p;return [p*p,2*p*q,q*q]}
export function diagnostic(p:number,sensitivity:number,specificity:number,n=1000){const tp=n*p*sensitivity,fn=n*p*(1-sensitivity),fp=n*(1-p)*(1-specificity),tn=n*(1-p)*specificity;return {tp,fn,fp,tn,ppv:tp+fp>0?tp/(tp+fp):null,npv:tn+fn>0?tn/(tn+fn):null}}
export function risk(a:number,b:number){return {difference:a-b,ratio:a>0?b/a:null}}
export function oxygen(h:number,s:number){return h*s}
export function signal(x:number,m:number,b:number){return b+m*x}
export function measurements(bias:number,spread:number){const values=[-2,-1,0,1,2].map(i=>100+bias+i*spread);const mean=values.reduce((s,v)=>s+v,0)/values.length;return {values,mean,bias:mean-100,sd:Math.sqrt(values.reduce((s,v)=>s+(v-mean)**2,0)/(values.length-1))}}
