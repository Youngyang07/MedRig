import test from 'node:test';
import assert from 'node:assert/strict';
import model from '../anatomy/model.js';
test('section clips a crossing triangle without mutating source',()=>{
const p={bounds:[[0,0,0],[1,1,1]],xyz:new Float32Array([0,0,0,1,0,0,0,1,0]),normal:new Int16Array([0,0,32767,0,0,32767,0,0,32767]),faces:new Uint32Array([0,1,2]),vertexCount:3,indexCount:3};
const c=model.clipSurface(p,0,.5);assert.equal(c.indexCount,6);assert.ok(c.xyz.every((v,i)=>i%3!==0||v<=.50001));assert.equal(p.indexCount,3);assert.equal(model.clipSurface(p,0,2),p);assert.equal(model.clipSurface(p,0,-1),null);
});
