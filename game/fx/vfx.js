import {spot} from '../render/arena.js';
const canvas=document.querySelector('#effects'),g=canvas.getContext('2d');
const ink='#13223e',gold='#ffac0e',red='#d43217',blue='#1d57ae';
let events=[],aim=null,lock=null,frame=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
export function targetRing(r,j,from){lock={x:spot(r,j)};aim=from;wake()}
export function clearFX(){events=[];aim=lock=null;g.clearRect(0,0,1200,750)}
function wake(){if(!frame)frame=requestAnimationFrame(paint)}
function add(type,x,y,text='',duration=820,tint=gold){
 if(type==='num')events=events.filter(e=>e.type!=='num'||Math.abs(e.x-x)>45||Math.abs(e.y-y)>25);
 events.push({type,x,y,text,duration,tint,start:performance.now()});wake()}
function trace(d,color,width,edge=3){
 const p=new Path2D(d);g.lineJoin='round';g.lineCap='round';
 if(edge){g.strokeStyle=ink;g.lineWidth=width+edge;g.stroke(p)}
 g.strokeStyle=color;g.lineWidth=width;g.stroke(p);
}
function mark(text,x,y,size,fill){
 g.font=`900 ${size}px Georgia`;g.lineJoin='round';g.lineWidth=6;g.strokeStyle=ink;g.fillStyle=fill;g.textAlign='center';g.strokeText(text,x,y);g.fillText(text,x,y);
}
function ring(x,y,r,color,width){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=ink;g.lineWidth=width+3;g.stroke();g.strokeStyle=color;g.lineWidth=width;g.stroke()}
function slash(t){
 g.rotate(-.28+t*.34);
 const sword=new Path2D('M-279 74Q-60 71 135 -88Q-20 83 -279 74');
 g.lineWidth=8;g.strokeStyle=ink;g.stroke(sword);g.fillStyle=gold;g.fill(sword);
 trace('M-222 69Q-25 40 117 -73','#fff6ba',5,0);trace('M-157 91Q0 63 97 -42',red,4,2);
 for(let i=0;i<25;i++){
  const a=i*2.4,r=(42+(i*17)%80)*(1+t),x=Math.cos(a)*r,y=Math.sin(a)*r*.67;
  if(i%5===0){g.fillStyle='#33273255';g.beginPath();g.arc(x,y-50*t,9+8*t,0,7);g.fill();}
  else trace(`M${x} ${y}l${16*Math.cos(a)} ${16*Math.sin(a)}`,i%2?red:gold,4);
 }
}
function shield(t){
 for(let i=0;i<3;i++){
  const r=74+48*Math.min(1,t*4)+i*11;
  const path=Array.from({length:6},(_,k)=>`${k?'L':'M'}${r*Math.sin(k*Math.PI/3)} ${r*Math.cos(k*Math.PI/3)}`).join('')+'Z';
  if(!i){g.fillStyle='#38bffd44';g.fill(new Path2D(path));}trace(path,i%2?'#a8fcff':blue,i===1?7:3);
 }
 for(let i=0;i<4;i++){g.save();g.translate(0,72-i*33-55*t);g.scale(1,.17);ring(0,0,126+i*9,'#b6fbff',5);g.restore()}
}
function overheat(t){
 // A fired vermilion stamp interrupts the hand without covering the forecast.
 g.fillStyle='#9d2919';g.fillRect(-600,101,1200,274);
 g.fillStyle='#cd4323';
 for(let i=0;i<12;i++){
  const x=i*119-707;
  g.beginPath();g.moveTo(0,0);g.lineTo(x,375);g.lineTo(x+52,375);g.closePath();g.fill();
 }
 g.fillStyle=ink;g.fillRect(-222,157,444,133);
 g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(-214,165,428,117);
 mark('KILN RESET',0,213,30,'#ffeab5');mark('10  →  3 HEAT',0,263,44,'#ffc437');
 const k=Math.min(1,t*4);
 ring(0,-67,60+188*k,gold,10);ring(0,-67,46+179*k,red,4);
 g.save();g.beginPath();g.rect(-600,-375,1200,750);g.rect(-237,138,474,174);g.clip('evenodd');
 for(let i=0;i<14;i++){
  g.save();g.rotate(i*2*Math.PI/14);
  let x=740,y=0;
  for(let h=0;h<10;h++){
   const dx=-(48+12*Math.sin(i*33+h))*k,dy=(h%2?1:-1)*(18+19*Math.cos(h*27+i))*k;
   trace(`M${x} ${y}l${dx} ${dy}`,gold,9-h*.58,5);
   if(h%3===1)trace(`M${x} ${y}l${dx*.6} ${-dy}l-30 ${-dy*.3}`,gold,3);
   x+=dx;y+=dy;
  }g.restore();
 }
 g.restore();g.rotate(-.075);g.fillStyle='#a82716';g.strokeStyle=ink;g.lineWidth=9;g.fillRect(-266,-92,532,114);g.strokeRect(-266,-92,532,114);g.strokeStyle=gold;g.lineWidth=3;g.strokeRect(-259,-85,518,100);mark('OVERHEAT!',0,-10,73,'#fff3bd');
}
function paint(now){
 frame=0;g.clearRect(0,0,1200,750);
 if(lock){g.save();g.translate(lock.x,374);g.scale(1,.18);g.rotate(reduced?0:now/950);g.setLineDash([39,28]);ring(0,0,124,blue,6);g.restore()}
 if(aim&&lock){const d=`M${aim.x} ${aim.y} Q${aim.x-68} 174 ${lock.x} 282`;trace(d,red,9,5);trace(d,gold,3,0);ring(lock.x,282,16,red,4)}
 events=events.filter(e=>now-e.start<e.duration);
 for(const e of events){
  const elapsed=now-e.start;
  const t=e.type==='slash'?Math.max(0,(elapsed-55)/(e.duration-55)):Math.max(0,elapsed/e.duration);g.save();g.translate(e.x,e.y);
  if(e.type==='blast'){g.beginPath();g.rect(-600,-375,1200,431);g.rect(-600,100,1200,275);g.clip()}
  g.globalAlpha=Math.min(1,(1-t)*3);
  if(e.type==='slash')slash(t);else if(e.type==='shield')shield(t);else if(e.type==='blast')overheat(t);
  else mark(e.text,0,reduced?0:-49*Math.sin(t*Math.PI)+t*13,e.text.length>5?28:45,e.tint);
  g.restore();
 }
 if(events.length||lock&&!reduced)wake();
}
export function impact(r,e){
 if(e.shield){add('shield',209,288,'',745);add('num',317,275,'+'+e.shield,920,'#88eeff')}
 if(e.blast){
  events=[];add('blast',600,375,'',1190);
  if(!reduced)document.querySelector('#scene').animate([0,-12,10,-7,3,0].map(v=>({transform:`translate(${v}px,${v/2}px)`})),315);
  add('num',120,276,e.self?'−'+e.self+' HP':'SAFE',1190,'#fff2bc');
 }
 for(const h of e.hits){
  const x=spot(r,h.j);
  if(!e.blast&&e.c.hit)add('slash',x,262,'',610);
  if(h.loss)add('num',x+100,274,'−'+h.loss,945,'#ffcd56');
  const node=document.querySelector(`[data-foe="${h.j}"] .figure`);
  if(node&&!reduced)node.animate([{filter:'brightness(4)',transform:'translateX(0)'},{filter:'brightness(4)',transform:'translateX(0)',offset:55/350},{transform:'translateX(19px)',filter:'none',offset:.4},{transform:'translateX(0)'}],350);
 }
 if(!e.blast&&e.before!==e.after)add('num',420,234,(e.after>e.before?'+':'')+(e.after-e.before)+' Heat',900,e.c.cool?'#89eaff':gold);
}
export function receive(result){
 if(result.loss)add('num',145,260,'−'+result.loss,860,'#ffac8d');
 if(result.blocked){add('shield',209,288,'',650);add('num',324,298,'Block '+result.blocked,925,'#9cffff')}
 if(result.beats.some(b=>b.action==='Strike'))add('slash',235,281,'',480);
}
