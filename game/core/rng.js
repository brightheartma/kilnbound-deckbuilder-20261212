export function roll(run,n){
 let x=run.rng=(run.rng+0x6d2b79f5)>>>0;
 x=Math.imul(x^x>>>15,x|1);
 x^=x+Math.imul(x^x>>>7,x|61);
 return Math.floor(((x^x>>>14)>>>0)/4294967296*n);
}
export function shuffle(run,list){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){const j=roll(run,i+1); [a[i],a[j]]=[a[j],a[i]];}
 return a;
}
