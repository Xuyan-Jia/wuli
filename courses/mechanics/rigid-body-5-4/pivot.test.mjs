import {torque} from './pivot.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('oriented area, force magnitude and torque across a full turn',()=>{
  for(let i=0;i<=360;i++){
    const {dx,dy,moment}=torque(i);
    assert.ok(Math.abs(Math.hypot(dx,dy)-176)<1e-10);
    assert.ok(Math.abs(moment+310*dy/(155*176/3))<1e-10);
    assert.ok(Math.abs(moment+torque(360-i).moment)<1e-10);
  }
  assert.deepEqual([0,90,180,270,360].map(i=>torque(i).moment),[0,6,0,-6,0]);
});
