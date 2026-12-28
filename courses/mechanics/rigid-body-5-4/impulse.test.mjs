import test from 'node:test';
import assert from 'node:assert/strict';
import {state} from './impulse.js';

test('integrate torque independently across 401 positions including the switch',()=>{
  let speed=1,angle=0;
  for(let i=0;i<=400;i++){
    const {positive,negative,omega,angle:actual}=state(i/100);
    assert.ok(Math.abs(speed-omega)<1e-10);
    assert.ok(Math.abs(speed-1-positive-negative)<1e-10);
    assert.ok(Math.abs(angle-actual)<1e-10);
    const next=speed+(i<200 ? .02 : -.02);
    angle+=(speed+next)*.005;
    speed=next;
  }
  assert.deepEqual([0,2,4].map(t=>state(t).omega),[1,5,1]);
  assert.equal(state(4).angle,12);
});
