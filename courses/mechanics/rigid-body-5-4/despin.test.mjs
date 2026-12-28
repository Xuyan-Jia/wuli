import test from 'node:test';
import assert from 'node:assert/strict';
import {cutoff,motion,torque} from './despin.js';
test('turning angle, axial angular momentum and residual spin',()=>{
  assert.equal(torque,150);
  assert.equal(cutoff,8/3);
  for(const [burn,expected] of [[2,.05],[cutoff,0],[3.5,-.0625]]){
    for(let i=0;i<=600;i++){
      const t=i/100,p=motion(t,burn),h=1e-5;
      assert.ok(Math.abs(2000*p.w+p.gas-400)<1e-10);
      assert.ok(Math.abs((motion(t+h,burn).theta-motion(t-h,burn).theta)/(2*h)-p.w)<1e-6);
      if(t>=burn)assert.ok(!p.on&&Math.abs(p.w-expected)<1e-12);
    }
  }
  assert.ok(Math.abs(motion(6,cutoff).theta-4/15)<1e-12);
});
