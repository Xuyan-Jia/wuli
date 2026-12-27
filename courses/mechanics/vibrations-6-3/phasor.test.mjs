import test from 'node:test';
import assert from 'node:assert/strict';
import {phasor} from './phasor.js';
import {response} from './response.js';

test('Every slider setting closes the vector triangle in the correct quadrant',()=>{
  let prev=0;
  for(let i=200;i<=600;i++){
    const w=i/100,{A,u,v,lag}=phasor(w);
    assert.ok(Math.abs(Math.hypot(u,v)-1)<1e-12);
    assert.ok(Math.abs(A*(16-w*w)-Math.cos(lag))<1e-12);
    assert.ok(Math.abs(A*w-Math.sin(lag))<1e-12);
    assert.ok(lag>prev && lag<Math.PI);
    prev=lag;
  }
});
test('At natural frequency the displacement lags by a quarter cycle',()=>{
  const {A,u,v,lag}=phasor(4);
  assert.deepEqual([A,u,v,lag],[.25,0,1,Math.PI/2]);
});
test('The example matches the preceding two-second drive',()=>{
  const {lag,A}=phasor(Math.PI);
  const state=response(0);
  assert.ok(Math.abs(lag-state.lag)<1e-14);
  assert.equal(A,state.A);
});
