import {rooms,next} from '../mechanics/map.js';
import {landscape} from './courtyard.js';
import {scaleLine} from '../hud/hud.js';
const coords=[[97,381],[258,244],[258,509],[427,381],[595,244],[595,509],[758,381],[920,244],[920,509],[1094,381]];
const crest={Fight:'M16 12L42 25L64 11L60 42L40 66L20 42ZM26 34L36 40M54 34L44 40',Elite:'M39 6L68 26L57 60L40 70L23 60L12 26ZM22 28L40 38L58 28M40 38V62',Upgrade:'M40 9Q46 32 61 37Q76 64 40 67Q9 65 17 36L30 44ZM35 63L41 48L49 63',Event:'M11 41Q40 59 69 41Q55 76 40 58Q25 76 11 41ZM40 56Q16 36 40 10Q64 36 40 56',Boss:'M9 18L26 38L40 10L53 38L71 18L60 58H20ZM24 67H56'};
export function chamberMap(r,readOnly=false){
 const edges=rooms.flatMap(n=>next(n.id).map(to=>{
  const [x,y]=coords[n.id],[a,b]=coords[to],visited=r.path.includes(n.id)&&r.path.includes(to),active=n.id===r.room;
  return `<path d="M${x} ${y}C${x+96} ${y} ${a-96} ${b} ${a} ${b}" fill="none" stroke="${visited?'#bd3421':active?'#c26400':'#153a75'}" stroke-width="${visited||active?12:7}" stroke-dasharray="${visited?'none':'14 7'}"/>`;
 }));
 return landscape(true)+`<div class="paper parchment"></div><div class="maptitle">The Porcelain Road</div><div class="acts"><b>I　Kindling</b><b>II　Vitrification</b><b>III　Coronation</b></div>
 <svg class="routes" viewBox="0 0 1200 750">${edges.join('')}</svg>
 ${rooms.map(n=>{
  const [x,y]=coords[n.id], active=next(r.room).includes(n.id), visited=r.path.includes(n.id);
  return `<button data-room="${n.id}" style="left:${x}px;top:${y}px" ${!active||readOnly?'disabled':''} class="room ${active?'open':''} ${visited?'visited':''} ${r.room===n.id?'current':''} ${n.type}">
   <svg viewBox="0 0 80 80"><path d="${crest[n.type]}" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>
   <span>${visited?'✓ ':''}${n.name}<small>${n.type}</small></span></button>`;
 }).join('')}<div class="roadnote">${readOnly?'M · Return to battle':r.room<0?'Enter the Gate　 /　 Forge heat. Temper porcelain. Defeat the Sovereign.':'Choose a gold chamber　 /　 The red path is yours.'}</div>${scaleLine()}`;
}
