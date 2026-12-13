import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
const moduleAt = name => new URL('../game/'+name+'.js',import.meta.url);
test('unique ceramic designs and an upgrade for every card', async()=>{
 assert.ok(existsSync(moduleAt('mechanics/cards')), 'card workshop missing');
 const {cards,face}=await import(moduleAt('mechanics/cards'));
 assert.equal(new Set(cards.map(c=>c.name)).size,24);
 for(const [id,c] of cards.entries()){
  const a=face({id},0), b=face({id,plus:true},0);
  assert.ok(b[c.up]>a[c.up],c.name);assert.equal(a.cost,b.cost);
  if(c.bonus) assert.ok(face({id},6)[c.bonus]>face({id},5)[c.bonus]);
 }
});
test('deterministic deal, each relic attainable, every branch reaches the Sovereign',async()=>{
 assert.ok(existsSync(moduleAt('core/state')), 'no run engine');
 const {newRun}=await import(moduleAt('core/state'));
 const {rooms,next}=await import(moduleAt('mechanics/map'));
 assert.deepEqual(newRun(14),newRun(14)); assert.equal(rooms.length,10);
 const seen=new Set();function walk(i){if(i>=0)seen.add(i);if(i===9)return;assert.ok(next(i).length); for(const n of next(i)){assert.ok(n>i);walk(n)}}walk(-1);assert.equal(seen.size,10);
 const pool=new Set(); for(let i=1;i<=200;i++)pool.add(newRun(i).relics[0]);assert.equal(pool.size,8);
});
test('firing threshold, overheat across targets, shield check, preview purity and actual incoming',async()=>{
 assert.ok(existsSync(moduleAt('mechanics/combat')), 'no heat resolution');
 const {newRun}=await import(moduleAt('core/state'));
 const {begin,play,preview,endTurn,forecast}=await import(moduleAt('mechanics/combat'));
 for(const shield of [0,1]){
 const r=newRun(15);r.relics=[];begin(r,[0,1]);r.heat=8;r.glaze=shield;
 const i=r.hand.findIndex(c=>[0,2].includes(c.id));assert.ok(i>=0);
 const old=structuredClone(r), p=preview(r,i,0);assert.deepEqual(r,old);
 const event=play(r,i,0);assert.deepEqual(event,p);assert.equal(r.heat,3);assert.equal(r.hp,shield?70:64);
 assert.equal(old.foes[1].hp-r.foes[1].hp,14);assert.ok(r.foes[1].burn>0);
 assert.equal(r.stats.fired,1);assert.equal(r.stats.safe,shield);
 const hp=r.hp,loss=forecast(r).loss;endTurn(r);assert.equal(hp-r.hp,loss);
 }
});
test('48 faces resolve, conserve cards on reshuffle, cannot draw the resolving card',async()=>{
 const {newRun}=await import(moduleAt('core/state'));
 const {begin,play,endTurn}=await import(moduleAt('mechanics/combat'));
 for(let id=0;id<24;id++)for(const plus of [false,true]){
  const r=newRun(11);r.deck=[{id,plus,uid:0}];begin(r,[3]);r.heat=6;
  const ev=play(r,0,0);assert.ok(ev);assert.equal(r.hand.length,0);
  assert.equal(r.glaze,ev.glaze);assert.equal(r.exhaust.length,Number(!!ev.c.exile));
  endTurn(r);assert.equal(r.hand.length+r.exhaust.length,1);
 }
});
test('branch restrictions, victory, draft, forge, defeat',async()=>{
 assert.ok(existsSync(moduleAt('mechanics/journey')), 'no journey');
 const {newRun}=await import(moduleAt('core/state'));
 const {enter,finish,choose}=await import(moduleAt('mechanics/journey'));
 const r=newRun(3);enter(r,9);assert.equal(r.mode,'map');enter(r,0);r.foes[0].hp=0;finish(r);
 assert.equal(new Set(r.offers).size,3);choose(r,1);assert.equal(r.deck.length,12);enter(r,1);choose(r,0);assert.ok(r.deck[0].plus);
 enter(r,3);r.hp=0;finish(r);assert.equal(r.mode,'defeat');
});
test('Jade Cup shields every cooling card, including Ice Crack and Second Wind',async()=>{
 const {newRun}=await import(moduleAt('core/state'));
 const {begin,play}=await import(moduleAt('mechanics/combat'));
 for(const id of [13,21]){
  const r=newRun(0);r.deck=[{id,uid:0}];r.relics=[1];begin(r,[3]);
  assert.equal(play(r,0,0).shield,3);assert.equal(r.glaze,3);
 }
});
test('Sovereign honors displayed intent if burn triggers enrage, later strikes gain five',async()=>{
 const {newRun}=await import(moduleAt('core/state'));
 const {begin,endTurn}=await import(moduleAt('mechanics/combat'));
 const {intent}=await import(moduleAt('mechanics/enemies'));
 const r=newRun(0);r.relics=[];begin(r,[3]);const boss=r.foes[0];boss.hp=75;boss.burn=1;
 const promised=intent(boss).value;assert.equal(endTurn(r).loss,promised);assert.equal(boss.hp,74);
 boss.beat=0;assert.equal(intent(boss).value,promised+5);
});
