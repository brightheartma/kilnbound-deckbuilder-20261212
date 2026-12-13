import {landscape} from './courtyard.js';
import {portrait} from './porcelain.js';
import {art,poseKey} from '../core/assets.js';
import {intent} from '../mechanics/enemies.js';
import {fan} from './card-view.js';
import {meter,report,scaleLine} from '../hud/hud.js';
export const spot=(r,j)=>j===-1?260:r.foes.length===1?929:630+308*j;
export const impactPauseMs=55;
export const contactMs=108;

// Resolve the gesture from the actual event, never from the seed or hand slot.
export function cardPose({c,blast,self,shield}){
 if((blast&&!self)||shield||c.block||c.cool||c.school==='quench')return 'guard';
 return c.hit||c.burn||c.school==='forge'?'attack':'idle';
}
export function restPose(id,action){
 return id===3&&(action==='Charge'||action==='Strike')?'smash':'idle';
}

// Each rendering owns its transient layers. A fast subsequent play replaces the
// actor; its predecessor's completion handler must never reset the new pose.
const active=new Map();
export function releasePoses(){
 for(const restore of [...active.values()])restore();
}
function perform(actor,pose,duration,frames,trail=false){
 if(!actor)return;
 active.get(actor)?.();
 const figure=actor.querySelector('.figure');
 const base=figure.querySelector('.rest');
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const layer=document.createElement('span');layer.className='gesture';
 layer.innerHTML=art(poseKey(+actor.dataset.skin,pose),base.innerHTML);
 const layers=[layer];
 const jobs=[];
 const animate=(el,steps)=>jobs.push(el.animate(steps,{duration,fill:'both'}));
 actor.dataset.pose=pose;
 if(trail&&!still){
  // Move only contact lighting with the feet; badges and hitboxes stay fixed.
  animate(actor.querySelector('.shadow'),[
   {transform:'none',easing:'ease-out'},
   {transform:'translateX(146px) scaleX(1.16)',offset:contactMs/duration},
   {transform:'translateX(139px) scaleX(1.1)',offset:.65,easing:'ease-in-out'},
   {transform:'none',offset:.9},{transform:'none'}
  ]);
  for(let i=3;i>0;i--){
   const echo=layer.cloneNode(true);echo.className='gesture echo';
   echo.setAttribute('aria-hidden','true');figure.append(echo);layers.push(echo);
   const strength=.86-.14*i;
   const trace=`translateX(${146-74*i}px) scale(${1.03-i*.035},${.99-i*.026}) skewX(-7deg)`;
   animate(echo,[{opacity:0,transform:'translateX(0)'},
    {opacity:strength,transform:trace,offset:.24},
    {opacity:strength,transform:trace,offset:.68},
    {opacity:0,transform:trace,offset:.88},{opacity:0,transform:trace}]);
  }
 }
 figure.append(layer);
 animate(base,[{opacity:0},{opacity:0,offset:.82},{opacity:1}]);
 animate(layer,[{opacity:1},{opacity:1,offset:.82},{opacity:0}]);
 if(!still&&frames)animate(layer,frames);
 function restore(){
  if(active.get(actor)!==restore)return;
  active.delete(actor);actor.dataset.pose=actor.dataset.rest;
  for(const job of jobs)job.cancel();
  for(const el of layers)el.remove();
 }
 active.set(actor,restore);jobs[0].onfinish=restore;
}
export function showCardPose(event){
 const pose=cardPose(event), hero=document.querySelector('[data-unit="-1"]');
 if(pose==='attack'){
  const duration=530;
  const strike='translateX(146px) scale(1.1,.96) skewX(-6deg)';
  perform(hero,pose,duration,[
   {transform:'translateX(-9px) scale(.94,.93)',easing:'cubic-bezier(.2,.75,.24,1)'},
   {transform:strike,offset:contactMs/duration},
   {transform:strike,offset:(contactMs+impactPauseMs)/duration},
   {transform:'translateX(139px) scale(1.06,.98) skewX(-4deg)',offset:.65,easing:'ease-in-out'},
   {transform:'translateX(-4px) scale(.98,1)',offset:.9},{transform:'none'}
  ],true);
 }else if(pose==='guard')brace(event.blast?1050:500);
 if(event.blast)smash(1040);
 return pose;
}
export function brace(duration=510){
 perform(document.querySelector('[data-unit="-1"]'),'guard',duration,[
  {transform:'scale(.93,.9)'},{transform:'translateX(9px) scale(1.045,.99)',offset:.15},
  {transform:'translateX(4px)',offset:.75},{transform:'none'}
 ]);
}
export function smash(duration=500){
 perform(document.querySelector('.actor.boss'),'smash',duration,[
  {transform:'rotate(3deg) scale(.94)'},{transform:'translateX(-18px) rotate(-5deg) scale(1.04,.97)',offset:.2},
  {transform:'translateX(-4px) rotate(-2deg)',offset:.68},{transform:'none'}
 ]);
}
export function windup(foes){
 releasePoses();
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 foes.forEach((foe,j)=>{
  const actor=document.querySelector(`[data-foe="${j}"]`);
  const action=intent(foe).action;
  if(!actor||!['Strike','Charge'].includes(action))return;
  if(foe.id===3)smash(340);
  if(!still)actor.querySelector('.figure').animate([
   {transform:'none'},{transform:'translateX(9px) rotate(4deg)',offset:.54},
   {transform:'translateX(-23px) rotate(-4deg)'}
  ],300);
 });
}
function actor(r,j,target){
 const player=j===-1, e=player?r:r.foes[j], id=player?4:e.id;
 if(!e.hp)return '';
 const move=player?{action:'Glaze',value:r.glaze}:intent(e);
 const rest=restPose(id,move.action);
 const status=player?[r.thorn&&`Riposte ${r.thorn}`,r.scorch&&`Burn ${r.scorch}`]:[e.shield&&`Guard ${e.shield}`,e.burn&&`Burn ${e.burn}`,e.weak&&`Brittle ${e.weak}`,id===3&&e.hp<=74&&'Enraged'];
 return `<button data-unit="${j}" data-skin="${id}" data-rest="${rest}" data-pose="${rest}" class="actor ${target===j?'locked':''} ${id===3?'boss':''}" style="left:${spot(r,j)}px" ${player?'disabled':`data-foe="${j}"`}>
 <span class="intent ${move.action}">${{Strike:'✷',Guard:'⬡',Burn:'♨',Charge:'↑',Glaze:'⬡'}[move.action]} ${move.action} <b>${move.value}</b></span>
 <div class="shadow"></div><div class="figure"><span class="rest">${art(poseKey(id,rest),portrait(id))}</span></div>
 <span class="status">${status.filter(Boolean).join(' · ')}</span>
 <div class="vital"><span>${player?'Kilnwright':e.name}</span> <b>${e.hp}/${e.max}</b><i style="width:${100*e.hp/e.max}%"></i></div></button>`;
}
export function arena(r,target){return `<div class="court">${landscape()}</div>`+`
 <div class="ribbon">KILN HEAT 0–10: Forge heats kiln · Heat ≥ 6 ignites Kiln-Fired bonus · Heat 10 triggers Overheat AOE (cracks unshielded Glaze!)</div>
 ${meter(r)}${actor(r,-1,target)}${r.foes.map((_,j)=>actor(r,j,target)).join('')}
 <div class="tray"></div><output id="forecast">${report(r,null,target)}</output>
 <div class="left"><div class="spark">${r.sparks}<small>SPARKS</small></div><button data-ui="draw">D　Draw ${r.stack.length}</button></div>
 ${fan(r)}<div class="right"><button data-ui="end">End Turn <kbd>E</kbd></button><button data-ui="discard">X　Discard ${r.discard.length}</button><button data-ui="exhaust">Exhaust ${r.exhaust.length}</button></div>${scaleLine()}`}
