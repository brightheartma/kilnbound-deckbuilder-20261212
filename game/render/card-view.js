import {face,labels} from '../mechanics/cards.js';
import {art} from '../core/assets.js';
import {miniature} from './porcelain.js';
import {costError} from '../mechanics/combat.js';
export function tablet(card,heat,attrs='',key='',style=''){
 const c=face(card,heat);
 const rules=Object.entries(labels).filter(([k])=>c[k]).map(([k,label])=>`<span class="${k===c.bonus&&c.fired?'active':''}">${label} <b>${k==='heat'?'+':''}${c[k]}</b></span>`);
 const fine=c.bonus?`${c.fired?'FIRED':'6 HEAT'} +${c.extra} ${labels[c.bonus]}`:'';
 return `<button class="card ${c.fired?'fired':''}" ${attrs} style="${style}">
 <i class="cost">${c.cost}</i><strong>${c.name}</strong>
 <div class="painting">${art('card_'+c.school,miniature(c.school))}</div>
 <div class="rules">${rules.join(' ')}</div><em>${[c.all?'ALL':'',fine,c.exile?'EXHAUST':''].filter(Boolean).join(' · ')||c.school.toUpperCase()}</em>${key?`<kbd>${key}</kbd>`:''}</button>`;
}
export function fan(r){
 const count=r.hand.length, gap=Math.min(162,604/Math.max(1,count-1));
 return `<div class="fan">${r.hand.map((card,i)=>{
  const d=(i-(count-1)/2)*gap;
  return tablet(card,r.heat,`data-play="${i}" aria-disabled="${!!costError(r,i)}"`,i+1,`--x:${d}px;--y:${d*d/8000}px;--turn:${d/46}deg`);
 }).join('')}</div>`;
}
export function collection(list,forge=false){return `<div class="collection">${list.map((card,i)=>tablet(card,0,forge&&!card.plus?`data-choice="${i}"`:'disabled')).join('')}</div>`}
