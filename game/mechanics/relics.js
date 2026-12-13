import {shuffle} from '../core/rng.js';
export const relics=[
 ['Coal Pearl','Begin each fight at 4 Heat instead of 2.'],
 ['Jade Cup','Gain 3 extra Glaze when cooling.'],
 ['Lotus Wick','Each Burn card inflicts 2 more Burn.'],
 ['Drake Bell','Overheat strikes for 20 instead of 14.'],
 ['Moon Tile','Start each turn with 3 Glaze.'],
 ['Gold Needle','Heal 5 after each victory.'],
 ['Wind Chime','Draw a sixth card each turn.'],
 ['Sun Coin','Start each fight with an extra Spark.']
];
export function award(r){
 const id=shuffle(r,relics.map((_,i)=>i).filter(i=>!r.relics.includes(i)))[0];
 if(id!=null)r.relics.push(id);
 return id;
}
