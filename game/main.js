import {newRun} from './core/state.js';
import {mount} from './core/assets.js';
import {enter,choose,finish} from './mechanics/journey.js';
import {face} from './mechanics/cards.js';
import {play,endTurn,costError,recipients,directed} from './mechanics/combat.js';
import {arena} from './render/arena.js';
import {chamberMap} from './render/map-view.js';
import {top,report,outcome} from './hud/hud.js';
import {workshop,modal} from './hud/workshop.js';
import {ending} from './hud/summary.js';
import {sound,muted,toggle} from './audio/synth.js';
import {targetRing,clearFX,impact,receive} from './fx/vfx.js';
const stage=document.querySelector('main'),scene=document.querySelector('#scene'),overlay=document.querySelector('#overlay');
const randomSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
const supplied=new URLSearchParams(location.search).get('seed');
let run=newRun(supplied!==null&&/^\d+$/.test(supplied)&&Number(supplied)<=0xffffffff?Number(supplied):randomSeed());
let target=0,drag=null,panel='',busy=false,notice='',hover=null;
function resize(){stage.style.setProperty('--scale',Math.min(innerWidth/1200,innerHeight/750))}
function write(line){const el=document.querySelector('#forecast');if(el)el.textContent=line}
function lock(ms,done){busy=true;stage.dataset.busy='1';setTimeout(()=>{busy=false;stage.dataset.busy='0';done?.()},ms)}
function draw(){
 hover=null;stage.dataset.aim='idle';
 const mode=run.mode;stage.dataset.mode=mode;stage.dataset.room=run.room;stage.dataset.turn=run.turn||0;
 if(mode==='combat'&&!run.foes[target]?.hp)target=run.foes.findIndex(e=>e.hp);
 if(mode!=='combat'||panel||target<0)clearFX();
 scene.innerHTML=top(run,muted)+(panel==='map'?chamberMap(run,true):mode==='map'?chamberMap(run):mode==='combat'?arena(run,target):['victory','defeat'].includes(mode)?ending(run):workshop(run));
 overlay.hidden=!panel||panel==='map';overlay.innerHTML=overlay.hidden?'':modal(run,panel);
 if(mode==='combat'&&!panel&&target>=0){aimAt(null,null);write(notice||report(run,null,target))}
}
function resolve(ms){
 const over=!run.hp||!run.foes.some(e=>e.hp);
 lock(over?Math.max(ms,910):ms,()=>{if(over){finish(run);notice='';draw()}});
}
function cast(i,j=target){
 if(busy||panel||run.mode!=='combat')return;
 const event=play(run,i,j);if(!event){write(costError(run,i));return}
 target=j;notice=outcome(event);draw();impact(run,event);
 sound(event.blast?'crack':event.shield?'quench':event.hits.length?'forge':'deal');
 resolve(event.blast?1060:event.c.hit?280:250);
}
function close(){panel='';draw()}
function command(key){
 if(busy||drag)return;
 if(key==='mute'){toggle();draw();return}
 if(key==='close'||key===panel){close();return}
 if(key==='restart'&&['victory','defeat'].includes(run.mode)){run=newRun(randomSeed());target=0;notice='';close();return}
 if(['deck','help'].includes(key)||key==='map'&&run.mode!=='map'||run.mode==='combat'&&['draw','discard','exhaust'].includes(key)){panel=key;draw();return}
 if(key!=='end'||run.mode!=='combat'||panel||drag)return;
 lock(300,()=>{
  const event=endTurn(run);notice=`Turn resolved　·　${event.blocked} blocked　·　${event.loss} HP lost`;
  draw();receive(event);sound(event.loss?'forge':event.blocked?'quench':'deal');resolve(530);
 });
 for(const el of scene.querySelectorAll('[data-foe] .figure'))el.animate([{transform:'translateX(0)'},{transform:'translateX(14px)'},{transform:'translateX(-22px)'}],300);
}
function aimAt(i,from){
 hover=i==null?null:{i,from};
 const c=i==null?null:face(run.hand[i],run.heat);
 const ids=c?recipients(run,c,target):target>=0?[target]:[];
 stage.dataset.aim=c?ids.length?ids.join(','):'resources':'idle';
 scene.querySelectorAll('[data-unit]').forEach(b=>b.classList.toggle('locked',ids.includes(+b.dataset.unit)));
 targetRing(run,ids,from);
 if(c)write(report(run,i,target));
}
function select(j){
 if(!run.foes[j]?.hp)return;
 const focus=drag||hover;
 if(focus&&!directed(face(run.hand[focus.i],run.heat)))return;
 target=j;aimAt(focus?.i,focus?.from);if(!focus)write(report(run,null,j));
}
function pick(i){choose(run,i);notice='';sound('deal');draw()}
stage.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||busy||drag||b.disabled)return;
 const d=b.dataset;
 if(d.ui)return command(d.ui);
 if(panel)return;
 if(d.foe!=null)select(+d.foe);
 if(d.room!=null){target=0;notice='';enter(run,+d.room);sound('deal');draw()}
 if(d.choice!=null)pick(+d.choice);
 if(d.play!=null&&ev.detail===0)cast(+d.play);
});
function point(ev){const box=stage.getBoundingClientRect();return {x:(ev.clientX-box.left)*1200/box.width,y:(ev.clientY-box.top)*750/box.height}}
stage.addEventListener('pointerdown',ev=>{
 const b=ev.target.closest('[data-play]');if(!b||ev.button!==0||panel||busy||drag)return;
 const i=+b.dataset.play,from=point(ev);drag={i,from,id:ev.pointerId,b};
 b.classList.add('aiming');stage.setPointerCapture(ev.pointerId);aimAt(i,from);
});
stage.addEventListener('pointermove',ev=>{
 if(panel||busy||run.mode!=='combat')return;
 if(drag&&ev.pointerId!==drag.id)return;
 if(drag){const enemy=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-foe]');if(enemy&&directed(face(run.hand[drag.i],run.heat)))select(+enemy.dataset.foe);return}
 const card=ev.target.closest('[data-play]');
 if(card)aimAt(+card.dataset.play,point(ev));
 else if(stage.dataset.aim!=='idle'){aimAt(null,null);write(report(run,null,target))}
});
function release(){if(drag){drag.b.classList.remove('aiming');drag=null;aimAt(null,null);write(report(run,null,target))}}
stage.addEventListener('pointerup',ev=>{
 if(!drag||drag.id!==ev.pointerId)return;
 const {i,from}=drag,at=point(ev),enemy=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-foe]');release();
 if(enemy||Math.hypot(at.x-from.x,at.y-from.y)<14||at.y>135&&at.y<425&&at.x>0&&at.x<1200)cast(i,enemy&&directed(face(run.hand[i],run.heat))?+enemy.dataset.foe:target);
});
stage.addEventListener('pointercancel',ev=>{if(drag?.id===ev.pointerId)release()});window.addEventListener('blur',release);
stage.addEventListener('pointerleave',()=>{
 if(!drag&&!busy&&!panel&&run.mode==='combat'){aimAt(null,null);write(report(run,null,target))}
});
window.addEventListener('keydown',ev=>{
 if(ev.repeat||busy||ev.ctrlKey||ev.altKey||ev.metaKey)return;
 const k=ev.key.toLowerCase();if(k==='escape'){release();close();return}if(drag)return;
 const cmd={m:'map',d:'draw',x:'discard',e:'end','?':'help'}[k];if(cmd)return command(cmd);
 if(panel)return;
 if(k==='tab'&&run.mode==='combat'){ev.preventDefault();select((target+1)%run.foes.length)}
 if(/^[1-9]$/.test(k)){
  if(run.mode==='combat'&&run.hand[+k-1])cast(+k-1);
  else if(run.mode==='draft'&&+k<=3)pick(+k-1);
 }
});
window.addEventListener('resize',resize);resize();await mount();draw();
