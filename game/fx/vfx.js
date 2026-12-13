import {spot,showCardPose,brace,smash,releasePoses,contactMs,impactPauseMs} from '../render/arena.js';
const canvas=document.querySelector('#effects'),g=canvas.getContext('2d');
const ink='#13223e',gold='#ffac0e',red='#d43217',blue='#1d57ae';
let events=[],aim=null,lock=null,frame=0;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=motionPreference.matches;
motionPreference.addEventListener('change',event=>{
 reduced=event.matches;
 if(reduced){
  releasePoses();
  events=events.filter(e=>e.type!=='chips'&&e.type!=='cinders');
  for(const el of document.querySelectorAll('#scene,.figure'))for(const job of el.getAnimations())job.cancel();
 }
 wake();
});
export function targetRing(r,ids,from){
 lock=ids.length?ids.map(j=>({x:spot(r,j),self:j===-1})):null;
 aim=from;wake();
}
function highlight(unit,now){
 const {x,self}=unit, hue=self?'#31ddff':'#fcb534';
 g.save();g.translate(x,354);
 g.beginPath();g.ellipse(0,0,113,10,0,0,2*Math.PI);
 g.strokeStyle=ink;g.lineWidth=6;g.stroke();g.strokeStyle=self?'#0cbce6':'#367cfd';g.lineWidth=3;g.stroke();
 g.scale(1,.085);g.rotate(reduced?0:now/900);
 g.setLineDash([44,23]);ring(0,0,121,hue,11);g.restore();
 if(!aim)return;
 g.save();g.beginPath();g.rect(0,183,1200,250);
 for(const bar of document.querySelectorAll('.actor .vital,.actor .status:not(:empty)')){
  const bounds=canvas.getBoundingClientRect(),b=bar.getBoundingClientRect(),k=1200/bounds.width;
  g.rect((b.x-bounds.x)*k-2,(b.y-bounds.y)*k-1,b.width*k+4,b.height*k+2);
 }
 g.clip('evenodd');
 const dx=self?1:-1, end=x+dx*61, cy=214, cx=(aim.x+end)/2+dx*68;
 const arc=`M${aim.x} 437 Q${cx} ${cy} ${end} 277`;
 trace(arc,self?blue:red,8,4);trace(arc,hue,3,0);
 g.save();g.translate(end,277);g.rotate(Math.atan2(277-cy,end-cx));
 const arrow=new Path2D('M17 0L-13 -13L-7 0L-13 13Z');g.lineWidth=4;g.strokeStyle=ink;g.stroke(arrow);g.fillStyle=hue;g.fill(arrow);g.restore();g.restore();
}
export function clearFX(){events=[];aim=lock=null;g.clearRect(0,0,1200,750)}
function wake(){if(!frame)frame=requestAnimationFrame(paint)}
function add(type,x,y,text='',duration=820,tint=gold,delay=0){
 if(type==='num')events=events.filter(e=>e.type!=='num'||Math.abs(e.x-x)>45||Math.abs(e.y-y)>25);
 events.push({type,x,y,text,duration,tint,start:performance.now()+delay});wake()}
function trace(d,color,width,edge=3){
 const p=new Path2D(d);g.lineJoin='round';g.lineCap='round';
 if(edge){g.strokeStyle=ink;g.lineWidth=width+edge;g.stroke(p)}
 g.strokeStyle=color;g.lineWidth=width;g.stroke(p);
}
function mark(text,x,y,size,fill){
 g.font=`900 ${size}px Georgia`;g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#100f17';g.fillStyle=fill;g.textAlign='center';g.strokeText(text,x,y);g.fillText(text,x,y);
}
function ring(x,y,r,color,width){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=ink;g.lineWidth=width+3;g.stroke();g.strokeStyle=color;g.lineWidth=width;g.stroke()}

// A glazed face and a cobalt edge turn together as each flake tumbles.
// Derive the flight paths from the flake index, never the deck's random stream.
const flake=new Path2D('M-6 -2L0 -5L6 0L-3 5Z');
function porcelainSpray(t){
 for(let i=0;i<8;i++){
  const side=i%2?1:-1;
  const u=t*(1+(i%3)*.14);
  if(u>=1)continue;
  const dx=side*(12+(74+i*9)*u);
  const dy=142*u*u-(105+(i*31)%93)*u;
  g.save();g.translate(dx,dy);g.rotate(i+side*6*u);
  g.globalAlpha*=Math.min(1,4*(1-u));
  g.lineWidth=3;g.strokeStyle=ink;g.stroke(flake);
  g.fillStyle='#fff7dc';g.fill(flake);
  g.fillStyle=blue;g.fillRect(-3,-2,5,2);
  g.restore();
 }
}
function recoil(figure,loss,delay){
 const distance=Math.min(19,9+Math.round(loss*.7));
 const recoveryMs=350;
 figure.animate([
  {transform:'translateX(0)',filter:'brightness(4)'},
  {transform:'translateX(0)',filter:'brightness(4)',offset:impactPauseMs/recoveryMs,easing:'ease-out'},
  {transform:`translateX(${distance}px) rotate(4deg) scale(.97,.96)`,filter:'none',offset:.4,easing:'ease-in-out'},
  {transform:'translateX(-2px) rotate(-.6deg)',filter:'none',offset:.76,easing:'ease-out'},
  {transform:'translateX(0)',filter:'none'}
 ],{duration:recoveryMs,delay});
}
function hammerBurst(){
 if(reduced)return;
 add('cinders',914,252,'',700);
 document.querySelector('#scene').animate([0,-14,11,-8,5,-2,0].map(v=>({transform:`translate(${v}px,${v*.52}px)`})),325);
}
function cinders(t){
 for(let i=0;i<29;i++){
  const a=2.4*i,dx=Math.cos(a),dy=Math.sin(a),r=45+(94+i%7*10)*Math.sqrt(t);
  const x=r*dx,y=r*dy*.55-21*t;
  trace(`M${x} ${y}l${dx*19} ${dy*12}`,i%3?red:gold,4,3);
  trace(`M${x} ${y}l${dx*8} ${dy*5}`,'#fff7b1',2,0);
 }
}
function slash(t){
 g.rotate(-.12+t*.18);g.scale(1,.83);
 const sword=new Path2D('M-279 74Q-60 71 135 -88Q-20 83 -279 74');
 g.lineWidth=10;g.strokeStyle=ink;g.stroke(sword);g.fillStyle=gold;g.fill(sword);
 trace('M-222 69Q-25 40 117 -73','#fff6ba',5,0);trace('M-157 91Q0 63 97 -42',red,4,2);
 for(let i=0;i<25;i++){
  const a=i*2.4,r=(42+(i*17)%80)*(1+t),x=Math.cos(a)*r,y=Math.sin(a)*r*.67;
  if(i%5===0){g.fillStyle='#33273255';g.beginPath();g.arc(x,y-50*t,9+8*t,0,7);g.fill();}
  else trace(`M${x} ${y}l${16*Math.cos(a)} ${16*Math.sin(a)}`,i%2?red:gold,4);
 }
}
function shield(t){
 // Frame the outstretched palm. Keep the eyes and the held/cracked readout clear.
 g.translate(69,-9);g.scale(.67,.88);
 for(let i=0;i<3;i++){
  const r=67+32*Math.min(1,t*4)+i*10;
  const path=Array.from({length:6},(_,k)=>`${k?'L':'M'}${r*Math.sin(k*Math.PI/3)} ${r*Math.cos(k*Math.PI/3)}`).join('')+'Z';
  if(!i){g.fillStyle='#38bffd26';g.fill(new Path2D(path));}trace(path,i%2?'#a8fcff':blue,i===1?6:3);
 }
 for(let i=0;i<3;i++){
  g.save();g.globalAlpha*=.78;g.translate(-100,108-i*16-18*t);
  g.scale(1,.095);ring(0,0,146+42*t+i*9,'#b6fbff',5);g.restore();
 }
}
// Center on the open space between figures. The hand stays readable through
// the red wash; splintering gold is strongest along the edge of the screen.
function overheat(t,paired){
 const k=Math.min(1,t*4),cx=paired?-156:0;
 const wash=g.createLinearGradient(0,100,0,350);
 wash.addColorStop(0,'#ef451738');wash.addColorStop(.48,'#ad170f25');wash.addColorStop(1,'#bf220c60');
 g.fillStyle=wash;g.fillRect(-600,100,1200,250);
 g.save();g.beginPath();g.rect(-600,-375,1200,750);
 g.rect(-413,-185,135,96);g.rect(270,-185,121,95);
 if(paired)g.rect(-26,-179,112,89);
 g.clip('evenodd');
 ring(cx,-99,70+165*k,gold,10);ring(cx,-99,48+166*k,red,4);
 for(let i=0;i<30;i++){
  const a=i*Math.PI/15,dx=Math.cos(a),dy=Math.sin(a),radius=110+(117+i%5*12)*k;
  trace(`M${cx+radius*dx} ${-99+radius*dy}l${dx*13} ${dy*13}`,i%2?gold:red,4,2);
 }
 for(let i=0;i<18;i++){
  g.save();g.rotate((i+.23)*Math.PI/9);
  let x=730,y=0;
  for(let h=0;h<12;h++){
   const dx=-(47+13*Math.sin(i*33+h))*k,dy=(h%2?1:-1)*(21+17*Math.cos(h*27+i))*k;
   const bend=7*Math.sin(h*3+i*5);
   const path=`M${x} ${y}l${dx*.38} ${dy*.38+bend}l${dx*.62} ${dy*.62-bend}`;
   trace(path,gold,10-h*.73,3.5);trace(path,'#fff1b1',Math.max(1,4-h*.3),0);
   if(h%3===1)trace(`M${x} ${y}l${dx*.6} ${-dy}l-30 ${-dy*.3}`,gold,3);
   x+=dx;y+=dy;
  }g.restore();
 }
 g.restore();
 // A single seal carries both the burst and the reset, above the report.
 g.translate(cx,-98);g.rotate(-.055);if(paired)g.scale(.64,.8);else g.scale(.88,.94);
 g.fillStyle='#a92213';g.strokeStyle=ink;g.lineWidth=10;
 g.fillRect(-204,-59,408,118);g.strokeRect(-204,-59,408,118);
 g.strokeStyle='#ffcb54';g.lineWidth=3;g.strokeRect(-198,-53,396,106);
 mark('OVERHEAT!',0,0,58,'#fff4ce');mark('10 → 3 HEAT',0,41,36,'#ffcd45');
}
function paint(now){
 frame=0;g.clearRect(0,0,1200,750);
 if(lock)for(const unit of lock)highlight(unit,now);
 events=events.filter(e=>now-e.start<e.duration);
 for(const e of events){
  const elapsed=now-e.start;
  if(elapsed<0)continue;
  // The first frame of a slash holds still; ceramic debris releases on contact.
  const delay=e.type==='slash'||e.type==='chips'?impactPauseMs:0;
  if(e.type==='chips'&&elapsed<delay)continue;
  const t=Math.max(0,(elapsed-delay)/Math.max(1,e.duration-delay));g.save();
  if(['slash','shield','chips','cinders'].includes(e.type)){
   g.beginPath();g.rect(0,185,1200,178);g.clip();
  }
  g.translate(e.x,e.y);
  if(e.type==='blast'){// Reserve the rule ribbon, intent badges, vitals and action report.
   g.beginPath();g.rect(-600,-187,1200,176);g.rect(-600,100,1200,249);
   g.rect(-600,-293,64,106);g.rect(536,-293,64,106);g.rect(-600,-11,64,111);g.rect(536,-11,64,111);
   g.rect(-160,-244,86,56);g.rect(-600,-244,160,57);g.rect(440,-244,160,57);g.clip()}
  g.globalAlpha=Math.min(1,(1-t)*3);
  if(e.type==='chips')porcelainSpray(t);
  else if(e.type==='cinders')cinders(t);
  else if(e.type==='slash')slash(reduced ? .42 : t);
  else if(e.type==='shield'){
   // In twin encounters only the leading edge fits left of the blast seal.
   if(e.text==='paired'){g.translate(26,0);g.scale(.32,1);}
   shield(reduced ? .5 : t);
  }
  else if(e.type==='blast')overheat(reduced ? .5 : t,e.text==='paired');
  else mark(e.text,0,reduced?0:-49*Math.sin(t*Math.PI)+t*13,e.text.length>5?28:45,e.tint);
  g.restore();
 }
 if(events.length||lock&&!reduced)wake();
}
export function impact(r,e){
 const pose=showCardPose(e);
 const contact=pose==='attack'&&!reduced&&!e.blast?contactMs:0;
 if(e.shield)add('num',387,306,'+'+e.shield,920,'#88eeff');
 if(e.blast){
  events=[];add('blast',600,375,r.foes.length>1?'paired':'solo',1190);
  if(document.querySelector('.actor.boss'))hammerBurst();
  else if(!reduced)document.querySelector('#scene').animate([0,-12,10,-7,3,0].map(v=>({transform:`translate(${v}px,${v/2}px)`})),315);
 }
 if(pose==='guard')add('shield',spot(r,-1),274,e.blast&&r.foes.length>1?'paired':'',e.blast?1000:690);
 if(e.blast){
  add('num',98,298,e.self?'−'+e.self+' HP':'GLAZE',1190,e.self?'#fff2bc':'#87f8ff');
  if(!e.self)add('num',98,342,'HELD',1190,'#fff2bc');
 }
 for(const h of e.hits){
  const x=spot(r,h.j);
  if(!e.blast&&e.c.hit)add('slash',x-61,274,'',610,gold,contact);
  if(!reduced&&h.loss)add('chips',x,282,'',impactPauseMs+325,gold,contact);
  if(h.loss)add('num',x+129,285,'−'+h.loss,945,'#ffcd56',contact);
  if(e.blast&&h.loss===e.blast&&!e.c.hit)add('num',x+129,327,'AOE',945,'#ffe5a6');
  const node=document.querySelector(`[data-foe="${h.j}"] .figure`);
  if(node?.animate&&!reduced)recoil(node,h.loss,contact);
 }
 if(!e.blast&&e.before!==e.after)add('num',pose==='attack'?502:455,248,(e.after>e.before?'+':'')+(e.after-e.before)+' Heat',900,e.c.cool?'#89eaff':gold);
}
export function receive(result){
 if(result.loss)add('num',145,260,'−'+result.loss,860,'#ffac8d');
 if(result.blocked){brace();add('shield',spot(null,-1),274,'',650);add('num',424,297,'Block '+result.blocked,925,'#9cffff')}
 if(result.beats.some(b=>b.action==='Strike')){
  if(document.querySelector('.actor.boss')){smash();hammerBurst()}
  add('slash',266,272,'',480);
 }
}
