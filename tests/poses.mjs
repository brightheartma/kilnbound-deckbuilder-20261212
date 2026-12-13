import test from 'node:test';
import assert from 'node:assert/strict';
import * as scene from '../game/render/arena.js';
import {available} from '../game/assets/catalog.js';
import {face} from '../game/mechanics/cards.js';

const cue=(id,extras={})=>scene.cardPose({c:face({id},7),blast:0,self:0,shield:0,...extras});
test('pose art is present in the static catalog',()=>{
 for(const name of ['hero_kilnwright_attack','hero_kilnwright_guard','boss_glaze_sovereign_smash'])assert.ok(available.includes(name+'.png'),name);
});
test('pose priority: shielded blast, cooling or protection, attack, rest',()=>{
 assert.equal(typeof scene.cardPose,'function');
 for(const id of [0,2,7,8,19])assert.equal(cue(id),'attack');
 for(const id of [1,13,14,18,21])assert.equal(cue(id),'guard');
 assert.equal(cue(5),'idle');assert.equal(cue(23,{blast:20}),'guard');
 assert.equal(cue(0,{blast:14,self:6}),'attack');
 assert.equal(cue(0,{blast:14}),'guard');
});
test('Sovereign winds up only for offensive intents; other enemies keep their own art',()=>{
 assert.equal(typeof scene.restPose,'function');
 for(const action of ['Strike','Charge'])assert.equal(scene.restPose(3,action),'smash');
 for(const action of ['Guard','Burn'])assert.equal(scene.restPose(3,action),'idle');
 assert.equal(scene.restPose(1,'Charge'),'idle');
});
