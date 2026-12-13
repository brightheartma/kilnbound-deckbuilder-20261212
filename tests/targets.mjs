import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun} from '../game/core/state.js';
import {face} from '../game/mechanics/cards.js';
import * as combat from '../game/mechanics/combat.js';

test('aim matches actual recipients, not the previous enemy lock',()=>{
 assert.equal(typeof combat.recipients,'function');
 const r=newRun(10); r.relics=[];combat.begin(r,[1,2]);
 const aim=id=>combat.recipients(r,face({id},r.heat),1);
 for(const id of [1,3,12,14,15,16,17,22])assert.deepEqual(aim(id),[-1]);
 for(const id of [5,21,23])assert.deepEqual(aim(id),[]);
 assert.deepEqual(aim(18),[1,-1]);assert.deepEqual(aim(13),[1]);
 r.relics=[1];assert.deepEqual(aim(13),[1,-1]);assert.deepEqual(aim(21),[-1]);
 assert.deepEqual(aim(6),[0,1]);r.foes[1].hp=0;
 assert.deepEqual(aim(6),[0]);assert.deepEqual(aim(0),[0]);
});
test('overheat warns on every live foe even for a pure heat source',()=>{
 const r=newRun(10);combat.begin(r,[1,2]);r.heat=9;
 assert.equal(typeof combat.recipients,'function');
 assert.deepEqual(combat.recipients(r,face({id:5},9),0),[0,1]);
});
