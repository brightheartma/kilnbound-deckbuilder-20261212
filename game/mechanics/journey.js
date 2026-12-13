import {next,rooms} from './map.js';
import {begin} from './combat.js';
import {cards} from './cards.js';
import {shuffle} from '../core/rng.js';
import {award} from './relics.js';
export function enter(r,id){
 if(r.mode!=='map'||!next(r.room).includes(id))return;
 r.path.push(id);r.room=id;r.prize=null;
 const n=rooms[id];
 if(n.foes)begin(r,n.foes);else r.mode=n.type==='Event'?'shrine':'forge';
}
export function finish(r){
 if(r.mode!=='combat')return;
 if(!r.hp){r.mode='defeat';return;}
 if(r.foes.some(e=>e.hp))return;
 r.stats.wins++;
 if(r.relics.includes(5))r.hp=Math.min(r.max,r.hp+5);
 if(r.room===9){r.mode='victory';return;}
 if(rooms[r.room].type==='Elite'||r.room===3)r.prize=award(r);
 r.mode='draft';r.offers=shuffle(r,cards.map((_,i)=>i).slice(6)).slice(0,3);
}
export function choose(r,i){
 if(!Number.isInteger(i))return;
 if(r.mode==='draft'){
  if(i===-1)r.hp=Math.min(r.max,r.hp+6);
  else if(r.offers[i]!=null)r.deck.push({id:r.offers[i],uid:r.deck.length});else return;
 }else if(r.mode==='forge'){
  if(i===-1)r.hp=Math.min(r.max,r.hp+18);
  else if(r.deck[i]&&!r.deck[i].plus){r.deck[i].plus=true;r.stats.upgrades++;}else return;
 }else if(r.mode==='shrine'){
  if(i===0)r.hp=Math.min(r.max,r.hp+24);
  else if(i===1&&r.hp>5&&award(r)!=null)r.hp-=5;
  else if(i!==-1)return;
 }else return;
 r.mode='map';
}
