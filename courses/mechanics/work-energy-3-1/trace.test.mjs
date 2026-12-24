import test from 'node:test';
import assert from 'node:assert/strict';
import {stateAt} from './trace.js';

test('P05: check the slider against independent kinetic energy differences',()=>{
  const initial=stateAt(1);
  assert.equal(initial.y,16);
  assert.equal(stateAt(2).y,32);
  assert.equal(stateAt(1.5).work,325);
  assert.equal(stateAt(2).work,1200);
  for(let i=100;i<=200;i++){
    const t=i/100, {vx,vy,fx,work}=stateAt(t);
    const deltaK=5*(vx**2+vy**2-initial.vx**2-initial.vy**2);
    assert.ok(Math.abs(work-deltaK)<1e-9);
    const h=1e-5, a=stateAt(t-h), b=stateAt(t+h);
    assert.ok(Math.abs((b.x-a.x)/(2*h)-vx)<1e-7);
    assert.ok(Math.abs((b.y-a.y)/(2*h)-vy)<1e-7);
    assert.ok(Math.abs(10*(b.vx-a.vx)/(2*h)-fx)<1e-7);
  }
});
