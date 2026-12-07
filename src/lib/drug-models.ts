export function occupancy(l:number,k:number){return l/(k+l)}
export function remaining(t:number,half:number){return Math.pow(2,-t/half)}
export function released(t:number,k:number){return 1-Math.exp(-k*t)}
