import test from 'node:test';
import assert from 'node:assert/strict';
import {boat,period} from './buoyancy.js';
test('static balance, hydrostatic restoring force and hull limits',()=>{
  assert.ok(Math.abs(boat(.25).force)<1e-8);
  for(let i=0;i<=400;i++){
    const {y,depth,force}=boat(i/400);
    assert.ok(depth>0&&depth<200/150);
    assert.ok(Math.abs(force-(8000-10000*depth)*9.8)<1e-8);
    assert.ok(y*force<=0);
  }
});
test('period from static draft and release from lower turning point',()=>{
  assert.equal(period.toFixed(2),'1.80');
  assert.equal(boat(0).y,.24);
  assert.equal(boat(.5).y,-.24);
  assert.deepEqual(boat(1),boat(0));
});
