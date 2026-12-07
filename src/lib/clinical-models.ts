// Pure educational calculations. Units are explicit; these are not clinical decision tools.
export function pump(edv:number,esv:number,hr:number){const sv=Math.max(0,edv-esv);return {sv,ef:edv>0?100*sv/edv:0,co:hr*sv/1000}}
export function oxygenDelivery(hb:number,saturation:number,pao2:number,flow:number){const content=1.34*hb*saturation/100+0.003*pao2;return {content,delivery:content*flow*10}}
export function bufferPH(bicarbonate:number,paco2:number){return 6.1+Math.log10(bicarbonate/(0.03*paco2))}
