import {rooms} from '../mechanics/map.js';
import {cards} from '../mechanics/cards.js';
import {relics} from '../mechanics/relics.js';
import {forecast,preview,costError} from '../mechanics/combat.js';
export function inventory(r){return r.relics.map(id=>`<span class="keepsake" tabindex="0" data-tip="${relics[id][1]}"><b>${'◉◒✤♢◈✧♧☀'[id]}</b> ${relics[id][0]}</span>`).join('')}
export function top(r,mute){return `<header><strong>KILNBOUND</strong><b class="life">♥ ${r.hp} / ${r.max}</b><button data-ui="deck">Deck ${r.deck.length}</button><div class="relics">${inventory(r)}</div><button data-ui="map">M · Map</button><button data-ui="help">?</button><button data-ui="mute">${mute?'Muted':'Sound'}</button></header>`}
export function scaleLine(){return `<footer>${cards.length} Cards　·　${relics.length} Relics　·　4 Foes　·　3-Act Kiln Map</footer>`}
export function meter(r){return `<section class="meter"><span>ACT ${['I','II','III'][rooms[r.room].act-1]}　/　TURN ${r.turn}</span><div class="gauge">${Array.from({length:10},(_,i)=>`<i class="${r.heat>i?'lit':''}">${i===5?'6':i===9?'10':''}</i>`).join('')}</div><strong>${r.heat} <small>/ 10 HEAT</small></strong><b>${r.heat>=6?'KILN-FIRED':'KINDLING'}</b></section>`}
function danger(f){return `Glaze blocks ${f.blocked} · ${f.loss} HP at risk`}
export function report(r,i,target){
 if(i==null)return `Target: ${r.foes[target]?.name}　 /　${danger(forecast(r))}`;
 const error=costError(r,i);if(error)return error+'　 /　'+danger(forecast(r));
 return outcome(preview(r,i,target));
}
export function outcome(e){
 const lead=`Heat ${e.before} → ${e.blast?'10 → 3':e.after}`;
 if(e.blast)return `${lead}　OVERHEAT!　${e.blast} AOE + 3 Burn　·　${e.self?'−'+e.self+' HP · no Glaze':'Glaze prevents cracking'}`;
 const hit=e.hits.length?e.hits.map(h=>h.loss).join(' + ')+' damage'+(e.shield?` · +${e.shield} Glaze`:''):
  e.shield?`Glaze ${e.glaze}`:[e.c.draw&&`Draw ${e.c.draw}`,e.c.spark&&`+${e.c.spark} Spark`].filter(Boolean).join(' · ');
 return `${e.c.name}　 /　${lead}　·　${hit}　·　${danger(e.incoming)}`;
}
