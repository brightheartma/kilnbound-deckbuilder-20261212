export const enemies=[
 ['Cinder Hound',37,[['Strike',8],['Burn',3],['Strike',11]]],
 ['Ash Golem',54,[['Guard',9],['Charge',7],['Strike',12]]],
 ['Porcelain Sentinel',64,[['Strike',11],['Guard',12],['Burn',4],['Strike',14]]],
 ['The Glaze Sovereign',148,[['Strike',14],['Burn',4],['Charge',8],['Strike',16],['Guard',14]]]
];
export function spawn(id){
 const [name,max]=enemies[id];return {id,name,max,hp:max,shield:0,burn:0,weak:0,power:0,beat:0};
}
export function intent(e){
 const cycle=enemies[e.id][2], [action,value]=cycle[e.beat%cycle.length];
 return {action,value:value+(action==='Strike'?e.power+(e.id===3&&e.hp<=74?5:0):0)};
}
export function strike(e,amount){
 const damage=Math.floor(amount*(e.weak?1.5:1));
 const stop=Math.min(damage,e.shield);e.shield-=stop;
 const lost=Math.min(e.hp,damage-stop); e.hp-=lost; return lost;
}
