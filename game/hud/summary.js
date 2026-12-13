import {inventory} from './hud.js';
import {landscape} from '../render/courtyard.js';
import {rooms} from '../mechanics/map.js';
import {art,cast} from '../core/assets.js';
import {portrait} from '../render/porcelain.js';
export function ending(r){
 const s=r.stats,won=r.mode==='victory';
 const score=s.wins*120+s.safe*45+s.fired*8+s.blocked+r.hp*2+(won?400:0);
 const grade=won?(score>=1230?'S':score>=1000?'A':'B'):s.wins>=3?'C':'D';
 return landscape(true)+`<div class="paper"></div><section class="ending ${won?'':'lost'}">
 <div class="stamp">${grade}<small>${score} PTS</small></div>
 <article><h1>${won?'Kiln Master':'Vessel Broken'}</h1><h3>${won?'VICTORY':'DEFEAT'}　 /　${rooms[r.room].name}　 ·　 Seed ${r.seed}</h3>
 <div class="numbers">${[[s.wins,'Fights won'],[s.turns,'Turns'],[s.played,'Cards played'],[s.fired,'Kiln-Fired'],[s.blocked,'Blocked'],[s.blasts,'Overheats']].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('')}</div>
 <p>${s.safe} shielded blasts　·　${s.cracks} HP lost to cracks　·　${s.cools} ${s.cools===1?'quench':'quenches'}</p>
 <p>${s.upgrades} upgrades　·　${s.peak} peak hit　·　${r.deck.length} cards</p>
 <div>${inventory(r)}</div></article><div class="master">${art(cast[won?4:3],portrait(won?4:3))}</div>
 <button class="primary" data-ui="restart">New Journey　↻</button></section>`;
}
