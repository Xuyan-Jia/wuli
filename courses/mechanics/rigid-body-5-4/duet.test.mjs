import {sample} from './duet.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('two independent systems obey impulse and work laws',()=>{
  for(let i=0;i<=300;i++){
    const t=i/100,s=sample(t);
    assert.equal(s.p,2*s.v);
    assert.equal(s.L,1.5*s.w);
    assert.ok(Math.abs(s.K-2*s.x)<1e-10);
    assert.ok(Math.abs(s.T-1.5*s.theta)<1e-10);
    assert.ok(Math.abs(s.T-.75*s.w**2)<1e-10);
    assert.ok(Math.abs(s.K-s.v**2)<1e-10);
  }
  for(const k of ['p','L','K','T'])assert.equal(sample(2)[k]/sample(1)[k],['p','L'].includes(k)?2:4);
});
