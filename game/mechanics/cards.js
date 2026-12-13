export const cards = [
 // An upgrade strengthens one property; a firing can strengthen a different one.
 design('Ember Stroke','forge',1,{hit:7,heat:2},'hit',3,'hit',5),
 design('Blue Slip','quench',1,{block:6,cool:1},'block',4),
 design('Firewheel','kilnfire',1,{hit:5,heat:3,burn:2},'burn',2,'hit',6),
 design('Gold Seam','kintsugi',1,{block:5,thorn:4},'thorn',4,'block',4),
 design('Fault Line','shatter',1,{hit:6,weak:2},'hit',4),
 design('Bellows','temper',0,{heat:1,draw:1,exile:true},'draw',1),
 design('Dragon Breath','forge',2,{hit:12,heat:3,all:true},'hit',4,'burn',4),
 design('Coal Kiss','forge',0,{hit:4,heat:2,exile:true},'hit',4,'hit',4),
 design('Red Lantern','forge',1,{burn:6,heat:2},'burn',3,'burn',4),
 design('Twin Peaks','kilnfire',2,{hit:18,heat:2,draw:1},'hit',6,'draw',1),
 design('Clay Storm','kilnfire',1,{hit:5,heat:1,all:true},'hit',3,'hit',5),
 design('Melt Crown','kilnfire',2,{hit:15,burn:4,heat:3},'hit',6,'hit',9),
 design('Rain Basin','quench',1,{block:12,cool:3,draw:1},'block',5),
 design('Ice Crack','quench',1,{hit:10,cool:2,weak:3},'hit',5),
 design('Mist Veil','quench',0,{block:5,cool:2,exile:true},'block',4),
 design('Water Lily','quench',2,{block:20,cool:4,thorn:6},'thorn',5),
 design('Mended Jar','kintsugi',1,{heal:4,block:6,exile:true},'heal',3),
 design('Gilt Mirror','kintsugi',1,{block:3,thorn:9},'block',4,'thorn',5),
 design('Sun Disc','kintsugi',2,{hit:10,block:10},'block',4,'hit',8),
 design('Kiln Hammer','shatter',2,{hit:16,weak:2,all:true},'hit',4),
 design('Shard Fan','shatter',1,{hit:8,draw:1},'hit',4,'weak',2),
 design('Second Wind','temper',0,{cool:2,spark:1,draw:1,exile:true},'draw',1),
 design('Tea Ritual','temper',1,{block:5,draw:2},'block',4,'spark',1),
 design('Flash Fire','temper',0,{heat:3,spark:1,exile:true},'spark',1)
];
function design(name,school,cost,properties,up,amount,bonus,extra){
 return {name,school,cost,...properties,up,amount,bonus,extra};
}
export function face(card,heat){
 const f={burn:0,spark:0,weak:0,...cards[card.id]};
 if(card.plus){f.name+='+'; f[f.up]+=f.amount;}
 f.fired=!!f.bonus && heat>=6;
 if(f.fired) f[f.bonus]=(f[f.bonus]||0)+f.extra;
 return f;
}
export const starter=[0,0,0,1,1,1,2,2,3,4,5];
export const labels={hit:'Hit',block:'Glaze',heat:'Heat',cool:'Cool',burn:'Burn',weak:'Brittle',thorn:'Riposte',heal:'Heal',draw:'Draw',spark:'Spark'};
