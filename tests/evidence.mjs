import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const lib=new URL('../evidence.ts',import.meta.url);
test('JPEG parser refuses malformed frames and forged SOF bytes in comments',async()=>{
 assert.ok(existsSync(lib),'JPEG inspection missing');
 const {dimensions}=await import(lib);
 for(const hex of ['ffd8ffd9','ffd8ffe00022ffc000080804000280ffd9','ffd8fffe000bffc000080802800400ffd9','89504e470d0a1a0a','ffd8ffc0000000ffd9'])assert.throws(()=>dimensions(Buffer.from(hex,'hex')));
 const real=readFileSync(new URL('../game/assets/bg_map.jpg',import.meta.url));
 assert.deepEqual(dimensions(real),[1280,720]);assert.throws(()=>dimensions(real.subarray(0,-6)));
});
