import test from 'node:test';
import assert from 'node:assert/strict';
import {gain,loads} from './engineering.js';
import {amplitude} from './peak.js';
test('Normalized screen and bridge responses reproduce the dimensional model',()=>{
  for(const z of [.1,.2,.4])for(let i=0;i<=500;i++){
    const r=i/250;
    assert.ok(Math.abs(gain(r,z)-amplitude(4*r,4*z)/6.25)<1e-12);
  }
});
test('Fixed-frequency damping comparison and near-peak operation',()=>{
  assert.deepEqual([.1,.2,.4].map(z=>gain(1,z)),[5,2.5,1.25]);
  assert.ok(gain(Math.sqrt(.98),.1)>gain(1,.1));
});
test('For two equal harmonics, the sum doubles or cancels over two periods',()=>{
  for(let i=0;i<=400;i++){
    const [a,b,c]=loads(i/200,false);
    assert.equal(c,2*a);assert.equal(a,b);
    assert.equal(loads(i/200,true)[2],0);
  }
});
