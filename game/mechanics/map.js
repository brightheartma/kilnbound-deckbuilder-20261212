export const rooms=[
 ['Gate','Fight',0,1,[0]],
 ['Dragon Kiln','Upgrade',1,1],['Twin Fires','Elite',1,1,[0,1]],
 ['Stone Pass','Fight',2,2,[1,0]],
 ['Gold Shrine','Event',3,2],['Watchtower','Elite',3,2,[2,0]],
 ['Cloud Forge','Upgrade',4,2],
 ['Ember Court','Fight',5,3,[0,2]],['Old Bridge','Event',5,3],
 ['Sovereign','Boss',6,3,[3]]
].map(([name,type,step,act,foes],id)=>({name,type,step,act,foes,id}));
export function next(i){return rooms.filter(n=>n.step===(rooms[i]?.step??-1)+1).map(n=>n.id)}
