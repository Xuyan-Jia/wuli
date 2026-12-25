import test from 'node:test';
import assert from 'node:assert/strict';
import {observe} from './port.js';

test('work and kinetic energy in three inertial frames',()=>{
  for(const u of [0,4,2.5])for(let i=0;i<=20;i++){
    const t=i/20,s=observe(u,t);
    assert.ok(Math.abs(s.dx-(observe(0,t).dx-u*t))<1e-12);
    assert.ok(Math.abs(s.k1-s.k0-s.work)<1e-12);
    assert.ok(s.end<4-u);
  }
  assert.deepEqual([0,4,2.5].map(u=>observe(u,1).work),[5,-3,0]);
});
test('reversal halfway through the interval',()=>{
  const s=observe(2.5,.5);
  assert.equal(s.end,0);
  assert.equal(s.dx,-.125);
  assert.equal(s.work,-.25);
  assert.equal(observe(2.5,1).work-s.work,.25);
});
