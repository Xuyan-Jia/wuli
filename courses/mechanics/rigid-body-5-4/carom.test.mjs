import {collision,state} from './carom.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('elastic collision at a rod tip: m = R = v₀ = 1',()=>{
  for(let i=1;i<=1000;i++){
    const q=i/100,J=q/3,{u,v}=collision(q);
    assert.ok(Math.abs(v+J*u-1)<1e-12);
    assert.ok(Math.abs(v*v+J*u*u-1)<1e-12);
    assert.ok(Math.abs(u-v-1)<1e-12);
    assert.equal(Math.sign(v),Math.sign(3-q));
    assert.equal(state(q,-1).x,-1);
    assert.equal(state(q,1).angle,u);
    assert.equal(state(q,1).x,v);
  }
});
