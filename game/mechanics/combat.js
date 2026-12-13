import {face} from './cards.js';
import {shuffle} from '../core/rng.js';
import {spawn,intent,strike} from './enemies.js';

export function begin(r,ids){
 Object.assign(r,{mode:'combat',heat:r.relics.includes(0)?4:2,turn:0,scorch:0,foes:ids.map(spawn),
  stack:shuffle(r,r.deck),hand:[],discard:[],exhaust:[]});
 deal(r);
}
function draw(r,n){
 while(n-->0 && r.hand.length<9){
  if(!r.stack.length){r.stack=shuffle(r,r.discard);r.discard=[];}
  if(!r.stack.length)break;
  r.hand.push(r.stack.pop());
 }
}
function deal(r){
 r.turn++;r.stats.turns++;r.thorn=0;r.glaze=r.relics.includes(4)?3:0;
 r.sparks=3+Number(r.turn===1&&r.relics.includes(7));draw(r,r.relics.includes(6)?6:5);
}
export function costError(r,i){
 if(r.mode!=='combat'||!r.hand[i])return 'Not in hand';
 const c=face(r.hand[i],r.heat);
 if(c.cost>r.sparks)return 'Need '+c.cost+' Sparks';
 if(c.cool>r.heat)return 'Need '+c.cool+' Heat';
 return '';
}
// Direct strikes are single or multi-target. An overheat adds a separate wave;
// never let a splash accidentally multiply the triggering strike.
export function directed(c){return !!(c.hit||c.burn||c.weak)&&!c.all}
function gain(r,c){return (c.block||0)+(c.cool&&r.relics.includes(1)?3:0)}
function targets(r,c,target){
 const alive=r.foes.flatMap((foe,j)=>foe.hp>0?[j]:[]);
 const direct=c.all?alive:directed(c)?[alive.includes(target)?target:alive[0]].filter(Number.isInteger):[];
 const wave=r.heat+(c.heat||0)>=10;
 const affected=[...(wave?alive:direct)];
 if(gain(r,c)||c.heal||c.thorn)affected.push(-1);
 return {direct,affected};
}
export function recipients(r,c,target){return targets(r,c,target).affected}
export function play(r,i,target){
 if(costError(r,i))return null;
 if(!r.foes[target]?.hp)target=r.foes.findIndex(e=>e.hp>0);
 if(target<0)return null;
 const [card]=r.hand.splice(i,1), c=face(card,r.heat), s=r.stats;
 const plan=targets(r,c,target);
 const ev={c,target,affected:plan.affected,before:r.heat,hits:[],shield:0,blast:0,self:0};
 s.played++;if(c.fired)s.fired++;
 r.sparks+=c.spark-c.cost;
 if(c.cool){r.heat-=c.cool;s.cools++;}
 ev.shield=gain(r,c);
 r.glaze+=ev.shield;
 r.thorn+=c.thorn||0;r.hp=Math.min(r.max,r.hp+(c.heal||0));
 r.heat=Math.min(10,r.heat+(c.heat||0));
 if(r.heat===10){
  s.blasts++;ev.blast=r.relics.includes(3)?20:14;r.heat=3;
  if(r.glaze)s.safe++;else{ev.self=Math.min(6,r.hp);r.hp-=ev.self;s.cracks+=ev.self;}
 }
 r.foes.forEach((e,j)=>{
  if(!e.hp)return;
  const direct=plan.direct.includes(j), hp=e.hp;
  if(direct){
   if(c.hit)strike(e,c.hit);
   if(c.burn)e.burn+=c.burn+(r.relics.includes(2)?2:0);
   e.weak+=c.weak;
  }
  if(ev.blast){e.hp=Math.max(0,e.hp-ev.blast);e.burn+=3;}
  if(hp!==e.hp||direct&&(c.hit||c.burn||c.weak))ev.hits.push({j,loss:hp-e.hp,burn:e.burn});
  s.peak=Math.max(s.peak,hp-e.hp);
 });
 draw(r,c.draw||0); (c.exile?r.exhaust:r.discard).push(card);
 ev.after=r.heat;ev.glaze=r.glaze;ev.incoming=forecast(r);return ev;
}
export function preview(r,i,target){return play(structuredClone(r),i,target)}
function retaliation(r){
 const hp=r.hp,blocked=r.stats.blocked,beats=[];
 function suffer(n){const b=Math.min(r.glaze,n);r.glaze-=b;r.stats.blocked+=b;r.hp=Math.max(0,r.hp-n+b);}
 if(r.scorch){suffer(r.scorch);r.scorch--;}
 r.foes.forEach((e,j)=>{
  if(!e.hp||!r.hp)return;
  // Commit the visible intent first. Lethal Burn cancels it; enrage affects later intents.
  const {action,value}=intent(e), old=r.hp,guard=r.glaze;
  e.hp=Math.max(0,e.hp-e.burn);e.burn=Math.max(0,e.burn-1);e.shield=0;
  if(!e.hp){beats.push({j,action:'Burnout',value:0});return;}
  if(action==='Strike'){
   suffer(value);e.power=0;
   if(r.thorn&&guard>0)strike(e,r.thorn);
  }else if(action==='Charge')e.power+=value;
  else if(action==='Guard')e.shield=value;
  else r.scorch+=value;
  beats.push({j,action,value,loss:old-r.hp,blocked:guard-r.glaze});
  e.weak=Math.max(0,e.weak-1);e.beat++;
 });
 return {loss:hp-r.hp,blocked:r.stats.blocked-blocked,beats};
}
export function forecast(r){return retaliation(structuredClone(r))}
export function endTurn(r){
 const result=retaliation(r);r.discard.push(...r.hand);r.hand=[];
 if(r.hp&&r.foes.some(e=>e.hp))deal(r);
 return result;
}
