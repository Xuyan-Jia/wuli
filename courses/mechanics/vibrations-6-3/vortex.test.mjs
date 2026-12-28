import test from 'node:test';
import assert from 'node:assert/strict';
import {frequency,lift} from './vortex.js';
test('fixed cylinder at St=0.20 and D=0.20 m',()=>{
  for(const u of [2,4,5,8])assert.equal(frequency(u),u);
});
test('lift reverses after half a cycle and repeats after a full cycle',()=>{
  for(let i=0;i<=100;i++){
    const t=i/100;
    assert.ok(Math.abs(lift(t)+lift(t+.5))<1e-12);
    assert.ok(Math.abs(lift(t)-lift(t+1))<1e-12);
  }
});
