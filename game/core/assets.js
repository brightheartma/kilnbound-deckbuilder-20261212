import {available} from '../assets/catalog.js';
export const cast=['enemy_cinder_hound','enemy_ash_golem','enemy_porcelain_sentinel','boss_glaze_sovereign','hero_kilnwright'];
const actions={attack:'hero_kilnwright_attack',guard:'hero_kilnwright_guard',smash:'boss_glaze_sovereign_smash'};
const sprites=[...cast,...Object.values(actions)];
const keys=[...sprites,'bg_combat','bg_map',...['forge','quench','kilnfire','kintsugi','shatter','temper'].map(s=>'card_'+s)];
const loaded=new Map();
export async function mount(){
 await Promise.all(keys.map(async key=>{
  for(const ext of new Set([suffix(key),'png','jpg','webp'])){
   const name=key+'.'+ext;if(!available.includes(name))continue;
   const image=new Image();image.src='./assets/'+name;
   try{await image.decode();loaded.set(key,image);break;}catch{/* keep painted fallback */}
  }
 }));
}
function suffix(key){return sprites.includes(key)?'png':'jpg'}
// Missing optional poses fall back to the same actor, never a broken URL.
export function poseKey(id,pose){
 const key=actions[pose];
 return loaded.has(key)?key:cast[id];
}
export function art(key,fallback){
 const img=loaded.get(key);
 return img?`<img src="${img.getAttribute('src')}" alt="${key}" draggable="false">`:
 `${fallback}<small class="filename">${key}.${suffix(key)}</small>`;
}
