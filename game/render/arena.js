import {landscape} from './courtyard.js';
import {portrait} from './porcelain.js';
import {art,cast} from '../core/assets.js';
import {intent} from '../mechanics/enemies.js';
import {fan} from './card-view.js';
import {meter,report,scaleLine} from '../hud/hud.js';
export const spot=(r,j)=>j===-1?260:r.foes.length===1?929:630+308*j;

// Move the painting, not its button: the hit area, intent and aim point stay fixed.
export const impactPauseMs=55;
const strideMs=250;
export function advanceKilnwright(run, target){
 // A killing blow may already have removed the foe's DOM node. Use its slot,
 // not its element, and never move a stale actor after leaving combat.
 if(run.mode!=='combat'||!run.foes[target])return;
 const figure=document.querySelector('main[data-mode="combat"] [data-unit="-1"] .figure');
 if(!figure?.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const reach=Math.min(15,Math.round((spot(run,target)-spot(run,-1))*.03));
 figure.animate([
  {transform:'translateX(0)',easing:'ease-out'},
  {transform:`translateX(${reach}px) rotate(1.6deg)`,offset:impactPauseMs/strideMs,easing:'ease-in-out'},
  {transform:'translateX(-1px) rotate(-.4deg)',offset:.78,easing:'ease-out'},
  {transform:'translateX(0)'}
 ],{duration:strideMs});
}

function actor(r,j,target){
 const player=j===-1, e=player?r:r.foes[j], id=player?4:e.id;
 if(!e.hp)return '';
 const move=player?{action:'Glaze',value:r.glaze}:intent(e);
 const status=player?[r.thorn&&`Riposte ${r.thorn}`,r.scorch&&`Burn ${r.scorch}`]:[e.shield&&`Guard ${e.shield}`,e.burn&&`Burn ${e.burn}`,e.weak&&`Brittle ${e.weak}`,id===3&&e.hp<=74&&'Enraged'];
 return `<button data-unit="${j}" data-skin="${id}" class="actor ${target===j?'locked':''} ${id===3?'boss':''}" style="left:${spot(r,j)}px" ${player?'disabled':`data-foe="${j}"`}>
 <span class="intent ${move.action}">${{Strike:'✷',Guard:'⬡',Burn:'♨',Charge:'↑',Glaze:'⬡'}[move.action]} ${move.action} <b>${move.value}</b></span>
 <div class="shadow"></div><div class="figure">${art(cast[id],portrait(id))}</div>
 <span class="status">${status.filter(Boolean).join(' · ')}</span>
 <div class="vital"><span>${player?'Kilnwright':e.name}</span> <b>${e.hp}/${e.max}</b><i style="width:${100*e.hp/e.max}%"></i></div></button>`;
}
export function arena(r,target){return `<div class="court">${landscape()}</div>`+`
 <div class="ribbon">KILN HEAT 0–10: Forge heats kiln · Heat ≥ 6 ignites Kiln-Fired bonus · Heat 10 triggers Overheat AOE (cracks unshielded Glaze!)</div>
 ${meter(r)}${actor(r,-1,target)}${r.foes.map((_,j)=>actor(r,j,target)).join('')}
 <div class="tray"></div><output id="forecast">${report(r,null,target)}</output>
 <div class="left"><div class="spark">${r.sparks}<small>SPARKS</small></div><button data-ui="draw">D　Draw ${r.stack.length}</button></div>
 ${fan(r)}<div class="right"><button data-ui="end">End Turn <kbd>E</kbd></button><button data-ui="discard">X　Discard ${r.discard.length}</button><button data-ui="exhaust">Exhaust ${r.exhaust.length}</button></div>${scaleLine()}`}
