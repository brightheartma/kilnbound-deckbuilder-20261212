import {starter} from '../mechanics/cards.js';
import {award} from '../mechanics/relics.js';
export function newRun(seed){
 const r={seed,rng:seed>>>0,mode:'map',path:[],room:-1,hp:70,max:70,deck:starter.map((id,uid)=>({id,uid})),relics:[],
 stats:{turns:0,wins:0,played:0,fired:0,blasts:0,safe:0,cracks:0,blocked:0,cools:0,upgrades:0,peak:0}};
 award(r);return r;
}
