import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newRun} from '../game/core/state.js';
import {enter,finish,choose} from '../game/mechanics/journey.js';
import {play,endTurn,forecast,preview,costError} from '../game/mechanics/combat.js';
import {face} from '../game/mechanics/cards.js';
import {next} from '../game/mechanics/map.js';
const shots=JSON.parse(readFileSync(new URL('../shots.json',import.meta.url)));
for(const [index,shot] of shots.entries())test('play to '+shot.name,()=>{
 const r=newRun(Number(new URLSearchParams(shot.query).get('seed')));
 let event;
 for(const command of shot.actions){
  const [i,j]=command.slice(1).split(':').map(Number);
  if(command==='e'){
   assert.equal(r.mode,'combat');const projected=forecast(r);assert.deepEqual(endTurn(r),projected);
  }else if(command.startsWith('r')){
   assert.equal(r.mode,'map');assert.ok(next(r.room).includes(i));enter(r,i);
  }else if(command.startsWith('c')){
   assert.ok(['shrine','forge','draft'].includes(r.mode));choose(r,i);assert.equal(r.mode,'map');
  }else{
   assert.ok(r.foes[j].hp);const before=structuredClone(r);const proposed=preview(r,i,j);assert.deepEqual(r,before);
   event=play(r,i,j);assert.ok(event);assert.deepEqual(event,proposed);
  }
  if(r.mode==='combat'){
   const pile=[...r.hand,...r.stack,...r.discard,...r.exhaust];
   assert.equal(pile.length,r.deck.length);assert.deepEqual(new Set(pile.map(c=>c.uid)),new Set(r.deck.map(c=>c.uid)));
  }
  finish(r);
 }
 if(index===0){
  assert.equal(r.mode,'combat');assert.ok(r.turn>1&&r.room>=3&&event.c.hit&&r.foes.filter(e=>e.hp).length===2);
  assert.ok(r.hand.some((c,i)=>face(c,r.heat).fired&&!costError(r,i)));
  assert.ok(r.glaze>0&&event.incoming.blocked>0,'cover must show active protection');
  assert.ok(event.incoming.beats.some(b=>b.action==='Strike'&&b.value>0));
  assert.equal(r.hand.length,5);assert.equal(new Set(r.hand.map(c=>c.id)).size,5);
  assert.ok(!event.blast&&event.after>event.before&&event.hits.some(h=>h.loss>0));
 }
 if(index===1){
  assert.equal(r.room,9);assert.equal(r.mode,'combat');assert.ok(r.foes[0].hp>0);
  assert.ok(event.blast&&r.heat===3&&r.hand.length>0);
  assert.equal(event.self>0,r.glaze===0);
 }
 if(index===2)assert.ok(r.mode==='map'&&next(r.room).length===2);
 if(index===3){
  assert.ok(r.mode==='victory'&&r.hp>0&&r.stats.upgrades&&r.stats.wins>=3);
  assert.ok(r.stats.safe>0,'show a journey that protected against cracking');
 }
});
