import {collection,tablet} from '../render/card-view.js';
import {landscape} from '../render/courtyard.js';
import {face,labels} from '../mechanics/cards.js';
import {relics} from '../mechanics/relics.js';
export function workshop(r){
 let content='';
 if(r.mode==='draft')content=`<h1>Choose a technique</h1><p>${r.prize==null?'Keep one card for the journey':`Relic earned: ${relics[r.prize].join(' · ')}`}</p><div class="offers">${r.offers.map((id,i)=>tablet({id},0,`data-choice="${i}"`,i+1)).join('')}</div><button data-choice="-1">Skip · Recover 6 HP</button>`;
 if(r.mode==='forge')content=`<h1>Dragon Kiln</h1><p>Choose one permanent upgrade or rest.</p><div class="forgegrid">${r.deck.map((c,i)=>{
  const a=face(c,0),b=face({...c,plus:true},0);
  return `<button data-choice="${i}" ${c.plus?'disabled':''}>${a.name}<small>${c.plus?'Tempered':`${labels[a.up]} ${a[a.up]} → ${b[b.up]}`}</small></button>`;
 }).join('')}</div><button data-choice="-1">Rest · Recover 18 HP</button>`;
 if(r.mode==='shrine')content=`<h1>Golden Joinery</h1><p>The mender offers one gift. What will you sacrifice?</p><div class="gifts"><button data-choice="0">Restore<small>Recover 24 HP</small></button><button data-choice="1" ${r.hp<=5||r.relics.length===relics.length?'disabled':''}>Bind a relic<small>Pay 5 HP · Random relic</small></button></div><button data-choice="-1">Walk away</button>`;
 return landscape(true)+`<div class="paper"></div><section class="workshop">${content}</section>`;
}
export function modal(r,key){
 const list={draw:r.stack?.slice().reverse(),discard:r.discard,exhaust:r.exhaust,deck:r.deck}[key];
 const guide=`<article class="guide"><h2>Master the kiln</h2><p>Click a foe to lock on. Hover to forecast, click a card or press 1–9 to play. Drag straight onto another foe to aim. E ends your turn.</p>
 <p>Forge to 6 Heat for gold bonuses. At 10, hit every foe for 14 + 3 Burn, then cool to 3. Even 1 Glaze prevents the 6 HP crack. Quench spends Heat.</p>
 <p>Glaze lasts one turn. Riposte counters each blocked strike. Brittle adds 50% strike damage. Burn ticks before attacks and fades by 1 each turn. Charge boosts the next strike. At half HP the Sovereign gains 5 strike damage. Burn cannot raise an already declared strike.</p>
 <p>Draw 5 each turn, reshuffle discards when empty. Exhaust lasts one battle. D / X inspect draw and discard, M opens the road. Esc returns.</p></article>`;
 return `<button data-ui="close">Close　×</button>${list?`<h2>${key} · ${list.length}</h2>${collection(list)}`:guide}`;
}
