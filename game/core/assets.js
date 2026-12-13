import {available} from '../assets/catalog.js';
export const cast=['enemy_cinder_hound','enemy_ash_golem','enemy_porcelain_sentinel','boss_glaze_sovereign','hero_kilnwright'];
const keys=[...cast,'bg_combat','bg_map',...['forge','quench','kilnfire','kintsugi','shatter','temper'].map(s=>'card_'+s)];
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
function suffix(key){return cast.includes(key)?'png':'jpg'}
export function art(key,fallback){
 const img=loaded.get(key);
 return img?`<img src="${img.getAttribute('src')}" alt="${key}" draggable="false">`:
 `${fallback}<small class="filename">${key}.${suffix(key)}</small>`;
}
